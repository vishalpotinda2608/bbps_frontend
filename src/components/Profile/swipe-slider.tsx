import { useAppSelector } from "@/store/hooks";
import React, { useState, useRef, useEffect } from "react";
import { useSwipeable } from "react-swipeable";
import BusinessDetails2 from "./BusinessDetails2";
import { BusinessDetailsTitle } from "@/constants/ProfileBusinessDetalis";
import { Title } from "@radix-ui/react-toast";

const THRESHOLD = 50;

const TITLE = [
  "Business Details",
  "Business Identifier",
  "Address",
  "Bank Account",
  "Other Details",
];

const SwipeableSlider = ({
  displayDetailsBoxes,
  setCurrentStage
}: {
  displayDetailsBoxes: any;
  setCurrentStage: (valu:string)=>void
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  // const [isDragging, setIsDragging] = useState(false);
  // const [startX, setStartX] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  // const [title, setTitle] = useState(BusinessDetailsTitle.businessDetails)
  const sliderRef = useRef(null);

  const handlers = useSwipeable({
    // onSwiped: (eventDat) => {
    //   const distance = Math.sqrt(
    //     Math.pow(eventDat.deltaX, 2) + Math.pow(eventDat.deltaY, 2)
    //   );
    //   setTranslateX(distance);
    // },
    onSwipedLeft: (eventDat) => {
      setTranslateX(eventDat.deltaX);
      if (eventDat.deltaX < THRESHOLD) {
        goToNext();
      }
    },
    onSwipedRight: (eventDat) => {
      setTranslateX(eventDat.deltaX);
      if (eventDat.deltaX > THRESHOLD) {
        goToPrev();
      }
    },
    // preventScrollOnSwipe: true,
    // trackTouch: true,
  });

  // Sample data for the 4 boxes
  // const boxes = [
  //   {
  //     id: 1,
  //     title: "Box 1",
  //     color: "bg-blue-500",
  //     content: "First slide content",
  //   },
  //   {
  //     id: 2,
  //     title: "Box 2",
  //     color: "bg-green-500",
  //     content: "Second slide content",
  //   },
  //   {
  //     id: 3,
  //     title: "Box 3",
  //     color: "bg-purple-500",
  //     content: "Third slide content",
  //   },
  //   {
  //     id: 4,
  //     title: "Box 4",
  //     color: "bg-red-500",
  //     content: "Fourth slide content",
  //   },
  // ];

  const boxes = displayDetailsBoxes.map((valu) => {
    let displayDetails;
    if (valu == "businessIdentifier") {
      const businessIdentifierDetails = useAppSelector(
        (state) => state.onboarding[valu]
      );
      const { panValidation } = useAppSelector((state) => state.onboarding);
      displayDetails = {
        panNumber: panValidation.panNumber,
        nameOnCard: panValidation.nameOnCard,
        ...businessIdentifierDetails,
      };
    } else if(valu == "businessDetails"){
      const businessDetails = useAppSelector(
        (state) => state.onboarding[valu]
      );

      console.log("------------------see details", businessDetails)
      displayDetails ={
        ...businessDetails,
        b2bId: Array.isArray(businessDetails.b2bId) ? businessDetails.b2bId.find((preValu) => preValu.default == true).b2bId : "someValue"
        // b2bId: "SomeB2Bid23"
      }

      // const {businessId,...displayDetails} = {...tempdisplayDetails}

      delete displayDetails.businessId
      console.log("&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&&", displayDetails)
    }
     else {
      displayDetails = useAppSelector((state) => state.onboarding[valu]);
    }
    return <BusinessDetails2 displayDetails={displayDetails} />;
  });

  console.log(boxes);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % boxes.length);
    setTranslateX(0);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + boxes.length) % boxes.length);
    setTranslateX(0);
  };

  useEffect(() => {
    setCurrentStage(TITLE[currentIndex])
  },[currentIndex])

  // Touch/Mouse event handlers
  // const handleStart = (clientX) => {
  //   setIsDragging(true);
  //   setStartX(clientX);
  //   setTranslateX(0);
  // };

  // const handleMove = (clientX) => {
  //   if (!isDragging) return;

  //   const deltaX = clientX - startX;
  //   setTranslateX(deltaX);
  // };

  // const handleEnd = () => {
  //   if (!isDragging) return;

  //   setIsDragging(false);

  //   // Determine swipe direction based on translateX
  //   const threshold = 50; // Minimum swipe distance

  //   if (translateX > threshold) {
  //     // Swiped right - go to previous
  //     goToPrev();
  //   } else if (translateX < -threshold) {
  //     // Swiped left - go to next
  //     goToNext();
  //   }

  //   setTranslateX(0);
  // };

  // // Touch events
  // const handleTouchStart = (e) => {
  //   handleStart(e.touches[0].clientX);
  // };

  // const handleTouchMove = (e) => {
  //   e.preventDefault();
  //   handleMove(e.touches[0].clientX);
  // };

  // const handleTouchEnd = () => {
  //   handleEnd();
  // };

  // // Mouse events
  // const handleMouseDown = (e) => {
  //   handleStart(e.clientX);
  // };

  // const handleMouseMove = (e) => {
  //   handleMove(e.clientX);
  // };

  // const handleMouseUp = () => {
  //   handleEnd();
  // };

  // const handleMouseLeave = () => {
  //   if (isDragging) {
  //     handleEnd();
  //   }
  // };

  return (
    // <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
    <div>
      <div className="bg-white mt-4">
        <h3 className="text-lg font-medium mb-2 px-2">{TITLE[currentIndex]}</h3>
      </div>
      <div className="flex flex-col items-center justify-center">
        {/* <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Swipeable Slider
        </h1>
        <p className="text-gray-600">Swipe left/right or drag to navigate</p>
      </div> */}

        {/* Slider Container */}
        <div className="relative w-80 h-64 overflow-hidden rounded-xl shadow-lg bg-white">
          <div
            ref={sliderRef}
            className="flex transition-transform duration-300 ease-out h-full"
            // style={{
            //   transform: `translateX(${
            //     -currentIndex * 100 + (isDragging ? (translateX / 320) * 100 : 0)
            //   }%)`,
            //   cursor: isDragging ? "grabbing" : "grab",
            // }}
            style={{
              transform: `translateX(${
                -currentIndex * 100 +
                // (translateX != 0 ? (translateX / 320) * 100 : 0)
                (translateX / 320) * 100
              }%)`,
              // cursor: translateX != 0 ? "grabbing" : "grab",
            }}
            // onTouchStart={handleTouchStart}
            // onTouchMove={handleTouchMove}
            // onTouchEnd={handleTouchEnd}
            // onMouseDown={handleMouseDown}
            // onMouseMove={isDragging ? handleMouseMove : undefined}
            // onMouseUp={handleMouseUp}
            // onMouseLeave={handleMouseLeave}
            {...handlers}
          >
            {/* {boxes.map((box, index) =>
            // <div
            //   key={index}
            //   className={`min-w-full h-full flex flex-col items-center justify-center text-white ${box.color} select-none`}
            // >
            //   <h2 className="text-2xl font-bold mb-4">{box.title}</h2>
            //   <p className="text-lg text-center px-4">{box.content}</p>
            //   <div className="mt-4 text-sm opacity-75">
            //     Slide {index + 1} of {boxes.length}
            //   </div>
            // </div>
            ({ box })
          )} */}
            {...boxes}
            {/* {boxes.map((box) => box)} */}
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="flex space-x-2 mt-6">
          {boxes.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                index === currentIndex ? "bg-blue-500" : "bg-gray-300"
              }`}
            />
          ))}
        </div>

        {/* Navigation Buttons */}
        {/* <div className="flex space-x-4 mt-6">
        <button
          onClick={goToPrev}
          className="px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200"
        >
          Previous
        </button>
        <button
          onClick={goToNext}
          className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200"
        >
          Next
        </button>
      </div> */}

        {/* Current Index Display */}
        {/* <div className="mt-4 text-gray-600">Current Index: {currentIndex}</div> */}
      </div>
    </div>
  );
};

export default SwipeableSlider;
