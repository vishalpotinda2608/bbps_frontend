import React, { useState, useRef, useEffect } from "react";
import InvoiceCardSkeleton from "./InvoiceCardSkeleton";
import InvoiceHistoryCardSkeleton from "./invoiceHistoryCardSkeleton";
import { isPending } from "@reduxjs/toolkit";

const SwipeableTabs = ({
  cards,
  activeTab,
  setActiveTab,
  handleDueInvoice,
  handleInvoiceHistory,
  isFetching,
  isPending,
  totalPaymentHistoryPage,
  totalTransactionHistoryPage,
}: // handleClick
{
  cards: any;
  activeTab: string;
  setActiveTab: (currActi: string) => void;
  handleDueInvoice: () => void;
  handleInvoiceHistory: () => void;
  isFetching: boolean;
  isPending: boolean;
  totalPaymentHistoryPage: number;
  totalTransactionHistoryPage: number;
  // handleClick: (invoNumb: string) => void
}) => {
  //   const [activeTab, setActiveTab] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  const containerRef = useRef(null);
  const currIndexValu = cards.findIndex((valu) => valu.title == activeTab);
  const dueInvoiceLastElementRef = useRef(null);
  const invoiceHistoryLastElementRef = useRef(null);
  const [isTriggeringEvent, setIsTriggeringEvent] = useState(false);
  const dueInvoiceScrool = useRef(null);
  const invoiceHistoryScrool = useRef(null);
  // const [isBothActive, setIsBothActive] = useState(false);
  const [showDueInvoice, setShowDueInvoice] = useState(true);
  const dueInvoiceScrollInViewRef = useRef(null);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  // if (activeTab == "Due Invoice") {
  //   dueInvoiceScrool.current = window.scrollY;
  // } else if (activeTab == "History") {
  //   invoiceHistoryScrool.current = window.scrollY;
  // }
  // //   const tabs = [
  //     {
  //       id: 0,
  //       title: "Featured",
  //       cards: [
  //         {
  //           id: 1,
  //           title: "Amazing Product",
  //           description: "This is an incredible product with amazing features",
  //           price: "$99",
  //           image: "🎯",
  //         },
  //         {
  //           id: 2,
  //           title: "Cool Gadget",
  //           description: "A revolutionary gadget that will change your life",
  //           price: "$149",
  //           image: "📱",
  //         },
  //         {
  //           id: 3,
  //           title: "Awesome Item",
  //           description: "An awesome item with premium quality materials",
  //           price: "$79",
  //           image: "⭐",
  //         },
  //         {
  //           id: 4,
  //           title: "Premium Tool",
  //           description: "Professional-grade tool for serious users",
  //           price: "$199",
  //           image: "🔧",
  //         },
  //         {
  //           id: 5,
  //           title: "Smart Device",
  //           description: "Intelligent device with AI capabilities",
  //           price: "$299",
  //           image: "🤖",
  //         },
  //         {
  //           id: 6,
  //           title: "Luxury Watch",
  //           description: "Elegant timepiece with Swiss movement",
  //           price: "$599",
  //           image: "⌚",
  //         },
  //       ],
  //     },
  //     {
  //       id: 1,
  //       title: "Popular",
  //       cards: [
  //         {
  //           id: 7,
  //           title: "Trending Now",
  //           description: "The hottest item everyone is talking about",
  //           price: "$129",
  //           image: "🔥",
  //         },
  //         {
  //           id: 8,
  //           title: "Best Seller",
  //           description: "Our number one selling product this month",
  //           price: "$89",
  //           image: "🏆",
  //         },
  //         {
  //           id: 9,
  //           title: "Customer Favorite",
  //           description: "Highly rated by thousands of customers",
  //           price: "$159",
  //           image: "❤️",
  //         },
  //         {
  //           id: 10,
  //           title: "Editor's Choice",
  //           description: "Handpicked by our expert team",
  //           price: "$249",
  //           image: "✨",
  //         },
  //         {
  //           id: 11,
  //           title: "Limited Edition",
  //           description: "Exclusive item with limited availability",
  //           price: "$399",
  //           image: "💎",
  //         },
  //         {
  //           id: 12,
  //           title: "New Arrival",
  //           description: "Fresh from the manufacturer",
  //           price: "$179",
  //           image: "🎉",
  //         },
  //       ],
  //     },
  //   ];

  // useEffect(() => {
  //   console.log("----------------- The active tab is", activeTab);
  //   if (activeTab == "Due Invoice") {
  //     if (invoiceHistoryScrool != null) {
  //       invoiceHistoryScrool.current = window.scrollY;
  //     }
  //     window.scrollTo({ top: dueInvoiceScrool.current, behavior: "auto" });
  //     // setShowDueInvoice(true);
  //   } else if (activeTab == "History") {
  //     if (invoiceHistoryScrool == null) {
  //       invoiceHistoryScrool.current = 0;
  //     }
  //     dueInvoiceScrool.current = window.scrollY;
  //     window.scrollTo({ top: invoiceHistoryScrool.current, behavior: "auto" });
  //     // setShowDueInvoice(false);
  //   }
  // }, [activeTab]);

  // useEffect(() => {
  //   if (isPending && activeTab == "Due Invoice") {
  //     // dueInvoiceScrool.current = 0;
  //     // window.scrollTo({ top: dueInvoiceScrool.current, behavior: "auto" });
  //     // containerRef.current?.scrollIntoView({ top: 0, behavior: "auto" });
  //     // containerRef.current.scrollTop = containerRef.current.scrollHeight;
  //     // containerRef.current.scrollTo({
  //     //   top: containerRef.current.scrollHeight,
  //     //   behavior: "auto",
  //     // });
  //     containerRef.current?.scrollIntoView({
  //       behavior: "smooth",
  //       top: 0,
  //     });
  //     containerRef.current?.scrollBy(-550, -550);
  //   } else if (isPending && activeTab == "History") {
  //     // invoiceHistoryScrool.current = 0;
  //     // window.scrollTo({ top: invoiceHistoryScrool.current, behavior: "auto" });
  //     // containerRef.current?.scrollIntoView({ top: 0, behavior: "auto" });
  //     // containerRef.current.scrollTop = containerRef.current.scrollHeight;
  //     containerRef.current?.scrollIntoView({
  //       behavior: "smooth",
  //       top: "start",
  //     });
  //     containerRef.current?.scrollBy(0, -104);
  //   }
  // }, [isPending]);

  console.log(
    "--------------------##################### isEvent Triggered",
    isTriggeringEvent
  );

  if (isTriggeringEvent) {
    console.log(
      "-----------------------------************************** The Event Is Triggering",
      isTriggeringEvent
    );
  }

  console.log("The value of cards is ---------------------------------", cards);

  const handleTouchStart = (e) => {
    // setIsDragging(true);
    // setStartX(e.touches[0].clientX);
    setTouchStart(e.touches[0].clientX);
    setTouchEnd(e.touches[0].clientX);
  };

  const handleMouseDown = (e) => {
    e.preventDefault();
    setIsDragging(true);
    setStartX(e.clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.touches[0].clientX);
    // if (!isDragging) return;
    // const currentX = e.touches[0].clientX;
    // const diff = currentX - startX;
    // setTranslateX(Math.max(-100, Math.min(100, diff)));
  };

  const handleMouseMove = (e) => {
    // setIsBothActive(true);
    setTouchEnd(e.touches[0].clientX);
    // if (!isDragging) return;
    // const currentX = e.clientX;
    // const diff = currentX - startX;
    // setTranslateX(Math.max(-100, Math.min(100, diff)));
  };

  const handleEnd = () => {
    // setIsBothActive(false);

    const swipeDistance = touchStart - touchEnd;
    const minSwipeDistance = 50;

    if (Math.abs(swipeDistance) > minSwipeDistance) {
      if (swipeDistance > 0) {
        // Swiped left - go to next tab
        if (activeTab == "Payment History") setActiveTab("Transaction History");
      } else {
        // Swiped right - go to previous tab
        if (activeTab == "Transaction History") setActiveTab("Payment History");
      }
    }

    // if (!isDragging) return;
    // setIsDragging(false);

    // if (Math.abs(translateX) > 50) {
    //   const indexValu = cards.findIndex((valu) => valu.title == activeTab);
    //   console.log("------------------ index Value Is", indexValu);
    //   if (translateX < 0 && indexValu < cards.length - 1) {
    //     setActiveTab(cards[indexValu + 1].title);
    //   } else if (translateX > 0 && indexValu > 0) {
    //     setActiveTab(cards[indexValu - 1].title);
    //   }
    // }

    // setTranslateX(0);
  };

  // useEffect(() => {
  //   const handleMouseUp = () => handleEnd();
  //   const handleMouseMoveGlobal = (e) => handleMouseMove(e);

  //   if (isDragging) {
  //     document.addEventListener("mousemove", handleMouseMoveGlobal);
  //     document.addEventListener("mouseup", handleMouseUp);
  //   }

  //   return () => {
  //     document.removeEventListener("mousemove", handleMouseMoveGlobal);
  //     document.removeEventListener("mouseup", handleMouseUp);
  //   };
  // }, [isDragging, translateX, activeTab]);

  useEffect(() => {
    // if (!dueInvoiceLastElementRef.current) return;

    // console.log('---------------------------- lastElementRef',dueInvoiceLastElementRef)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (
              entry.target == dueInvoiceLastElementRef.current &&
              cards[0].cards.length > 1
            ) {
              console.log("🅰️ End of List A");
              handleDueInvoice();
            } else if (
              entry.target == invoiceHistoryLastElementRef.current &&
              cards[1].cards.length > 1
            ) {
              console.log("🅱️ End of List B");
              handleInvoiceHistory();
            }
          }
        });
        // if (entry.isIntersecting) {
        //   console.log("🚀 Last card is visible!");
        //   // Load more or trigger event
        // }
      },
      {
        root: null, // or scroll container if not window
        threshold: 0.1,
      }
    );

    // observer.observe(lastElementRef.current);
    if (dueInvoiceLastElementRef.current)
      observer.observe(dueInvoiceLastElementRef.current);
    if (invoiceHistoryLastElementRef.current)
      observer.observe(invoiceHistoryLastElementRef.current);

    return () => observer.disconnect();
  }, [cards]);

  // useEffect(() => {
  //   const handleScroll = () => {
  //     console.log("Window is scrolling, scrollY:", window.scrollY);
  //   };

  //   window.addEventListener("scroll", handleScroll);

  //   return () => window.removeEventListener("scroll", handleScroll);
  // }, []);

  // const scrollRef = useRef(null);

  // useEffect(() => {
  //   const node = scrollRef.current;

  //   const handleScroll = () => {
  //     console.log('Component is scrolling, scrollTop:', node.scrollTop);
  //   };

  //   node.addEventListener('scroll', handleScroll);

  //   return () => node.removeEventListener('scroll', handleScroll);
  // }, []);

  // const Card = ({ card }) => (
  //   <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-6 min-w-0 transform hover:scale-105 border border-gray-100">
  //     <div className="text-4xl mb-4 text-center">{card.image}</div>
  //     <h3 className="text-xl font-bold text-gray-800 mb-2">{card.title}</h3>
  //     <p className="text-gray-600 mb-4 text-sm leading-relaxed">
  //       {card.description}
  //     </p>
  //     <div className="flex justify-between items-center">
  //       <span className="text-2xl font-bold text-blue-600">{card.price}</span>
  //       <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 shadow-md">
  //         Add to Cart
  //       </button>
  //     </div>
  //   </div>
  // );

  // return (
  //   // <div className="h-screen overflow-hidden">
  //   <div
  //     className="WebkitUserDrag:none userSelect:none min-h-screen"
  //     draggable={false}
  //     onDragStart={(e) => e.preventDefault()}
  //   >
  //     {/* <div className="absolute inset-0 overflow-y-auto"> */}
  //     {/* <div className="min-h-screen px-4 py-6"> */}
  //     {/* Tab Headers */}
  //     {/* <div className="flex justify-center mb-8">
  //       <div className="bg-white rounded-full p-1 shadow-lg border border-gray-200">
  //         {cards.map((tab, index) => (
  //           <button
  //             key={tab.id}
  //             onClick={() => setActiveTab(index)}
  //             className={`px-8 py-3 rounded-full font-semibold transition-all duration-300 relative ${
  //               activeTab === index
  //                 ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-md transform scale-105"
  //                 : "text-gray-600 hover:text-gray-800 hover:bg-gray-50"
  //             }`}
  //           >
  //             {tab.title}
  //           </button>
  //         ))}
  //       </div>
  //     </div> */}

  //     {/* Swipe Indicator */}
  //     {/* <div className="text-center mb-6">
  //       <p className="text-gray-500 text-sm">
  //         👆 Tap tabs above or swipe left/right to switch
  //       </p>
  //     </div> */}

  //     {/* Tab Content Container */}
  //     <div
  //       ref={containerRef}
  //       // className="relative overflow-hidden rounded-2xl bg-white/30 backdrop-blur-sm border border-white/20 shadow-xl"
  //       className="bg-white/30 overflow-hidden border border-white/20 min-h-screen"
  //       onTouchStart={handleTouchStart}
  //       onTouchMove={handleTouchMove}
  //       onTouchEnd={handleEnd}
  //       onMouseDown={handleMouseDown}
  //       style={{ touchAction: "pan-y" }}
  //     >
  //       <div
  //         className="relative flex transition-transform duration-300 ease-out h-full"
  //         style={{
  //           transform: `translateX(${
  //             -currIndexValu * 100 + translateX * 0.3
  //           }%)`,
  //           // height: '700px',
  //           cursor: isDragging ? "grabbing" : "grab",
  //         }}
  //         // ref={scrollRef}
  //       >
  //         {/* Due Invoice Cards */}
  //         <div className="w-1 relative w-full flex-shrink-0 h-full bg-white overflow-hidden">
  //           <div
  //             // ref={usersScrollRef}
  //             className={`${
  //               activeTab == "Due Invoice"
  //                 ? "opacity-100 z-10 relative"
  //                 : "opacity-0 z-0 pointer-events-none absolute"
  //             } absolute top-0 left-0 w-full transition-opacity duration-300 h-full overflow-y-auto p-6`}
  //           >
  //             {isPending ? (
  //               <div className="grid grid-cols-1 md: || isBothActivegrid-cols-2 lg:grid-cols-3 gap-1">
  //                 <InvoiceCardSkeleton />
  //                 {/* </div> */}
  //               </div>
  //             ) : (
  //               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1 ">
  //                 {/* This below line is commented */}
  //                 {/* {...tab.cards} */}
  //                 {/* This above line is commented */}
  //                 {cards[0]?.cards?.map((card, index) => (
  //                   <div
  //                     key={index}
  //                     className="bg-[#fff]"
  //                     ref={
  //                       index == cards[0].cards.length - 1
  //                         ? cards[0].title == "Due Invoice"
  //                           ? dueInvoiceLastElementRef
  //                           : invoiceHistoryLastElementRef
  //                         : null
  //                     }
  //                     // onClick={(e) => handleClick(card.invoiceNumber)}
  //                   >
  //                     {card}
  //                   </div>
  //                 ))}
  //               </div>
  //             )}
  //             {isFetching && !isPending && activeTab == "Due Invoice" ? (
  //               // <div className="w-full flex-shrink-0 px-8 mt-0">
  //               <div
  //                 className="grid grid-cols-1 md: || isBothActivegrid-cols-2 lg:grid-cols-3 gap-1"
  //                 ref={dueInvoiceScrollInViewRef}
  //               >
  //                 <InvoiceCardSkeleton />
  //                 {/* </div> */}
  //               </div>
  //             ) : null}
  //           </div>

  //           {/* {cards.map((tab, tabIndex) => (
  //           <div key={tab.id} className="w-full flex-shrink-0 px-8 pt-8">
  //             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1 overflow:hidden"> */}
  //           {/* This below line is commented */}
  //           {/* {...tab.cards} */}
  //           {/* This above line is commented */}
  //           {/* {tab.cards.map((card, index) => (
  //                 <div
  //                   key={index}
  //                   ref={
  //                     index == tab.cards.length - 1
  //                       ? tab.title == "Due Invoice"
  //                         ? dueInvoiceLastElementRef
  //                         : invoiceHistoryLastElementRef
  //                       : null
  //                   }
  //                 >
  //                   {card}
  //                 </div>
  //               ))}
  //             </div>
  //           </div>
  //         ))} */}
  //         </div>
  //         {/* Invoice History Cards */}
  //         <div className="w-1 relative w-full flex-shrink-0 h-full  overflow-hidden">
  //           <div
  //             // ref={usersScrollRef}
  //             className={`${
  //               activeTab == "History"
  //                 ? "opacity-100 z-10 relative"
  //                 : "opacity-0 z-0 pointer-events-none absolute"
  //             } absolute top-0 left-0 w-full transition-opacity duration-300 h-full overflow-y-auto p-6`}
  //           >
  //             {isPending ? (
  //               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
  //                 <InvoiceHistoryCardSkeleton />
  //               </div>
  //             ) : (
  //               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1 ">
  //                 {/* This below line is commented */}
  //                 {/* {...tab.cards} */}
  //                 {/* This above line is commented */}
  //                 {cards[1]?.cards?.map((card, index) => (
  //                   <div
  //                     key={index}
  //                     ref={
  //                       index == cards[1].cards.length - 1
  //                         ? cards[1].title == "Due Invoice"
  //                           ? dueInvoiceLastElementRef
  //                           : invoiceHistoryLastElementRef
  //                         : null
  //                     }
  //                     // onClick={(e) => handleClick(card.invoiceNumber)}
  //                   >
  //                     {card}
  //                   </div>
  //                 ))}
  //               </div>
  //             )}

  //             {isFetching && !isPending && activeTab == "History" ? (
  //               // <div className="w-full flex-shrink-0 px-8 mt-0">
  //               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
  //                 <InvoiceHistoryCardSkeleton />
  //               </div>
  //             ) : // </div>
  //             null}
  //           </div>

  //           {/* {cards.map((tab, tabIndex) => (
  //           <div key={tab.id} className="w-full flex-shrink-0 px-8 pt-8">
  //             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1 overflow:hidden"> */}
  //           {/* This below line is commented */}
  //           {/* {...tab.cards} */}
  //           {/* This above line is commented */}
  //           {/* {tab.cards.map((card, index) => (
  //                 <div
  //                   key={index}
  //                   ref={
  //                     index == tab.cards.length - 1
  //                       ? tab.title == "Due Invoice"
  //                         ? dueInvoiceLastElementRef
  //                         : invoiceHistoryLastElementRef
  //                       : null
  //                   }
  //                 >
  //                   {card}
  //                 </div>
  //               ))}
  //             </div>
  //           </div>
  //         ))} */}
  //           {/* </div> */}
  //         </div>

  //         {/* Swipe Overlay */}
  //         {isDragging && (
  //           <div className="absolute inset-0 bg-black/5 pointer-events-none" />
  //         )}
  //       </div>

  //       {/* Tab Indicators */}
  //       {/* <div className="flex justify-center mt-8">
  //       <div className="flex space-x-2">
  //         {tabs.map((_, index) => (
  //           <div
  //             key={index}
  //             className={`w-3 h-3 rounded-full transition-all duration-300 ${
  //               activeTab === index
  //                 ? 'bg-gradient-to-r from-blue-500 to-purple-600 shadow-md'
  //                 : 'bg-gray-300'
  //             }`}
  //           />
  //         ))}
  //       </div>
  //     </div> */}

  //       {/* Navigation Arrows */}
  //       {/* <div className="flex justify-between items-center mt-8">
  //       <button
  //         onClick={() => setActiveTab(Math.max(0, activeTab - 1))}
  //         disabled={activeTab === 0}
  //         className={`flex items-center space-x-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
  //           activeTab === 0
  //             ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
  //             : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 shadow-md hover:scale-105'
  //         }`}
  //       >
  //         <span>←</span>
  //         <span>Previous</span>
  //       </button>

  //       <button
  //         onClick={() => setActiveTab(Math.min(tabs.length - 1, activeTab + 1))}
  //         disabled={activeTab === tabs.length - 1}
  //         className={`flex items-center space-x-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
  //           activeTab === tabs.length - 1
  //             ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
  //             : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 shadow-md hover:scale-105'
  //         }`}
  //       >
  //         <span>Next</span>
  //         <span>→</span>
  //       </button>
  //     </div> */}
  //       {/* {isTriggeringEvent && <p>Triggered Event</p>} */}
  //       {/* </div> */}
  //     </div>
  //   </div>
  //   // </div>
  // );

  {
    /* {activeTab == "Payment History" ? (
          <div className="w-full flex-shrink-0 overflow-y-auto px-4 pt-4 pb-24">
            {isPending ? (
              <InvoiceCardSkeleton />
            ) : (
              cards[0]?.cards?.map((card, index) => (
                <div
                  key={index}
                  ref={
                    index == cards[0].cards.length - 1
                      ? dueInvoiceLastElementRef
                      : null
                  }
                >
                  {card}
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="w-full flex-shrink-0 overflow-y-auto px-4 pt-4 pb-24">
            {isPending ? (
              <InvoiceHistoryCardSkeleton />
            ) : (
              cards[1]?.cards?.map((card, index) => (
                <div
                  key={index}
                  ref={
                    index == cards[1].cards.length - 1
                      ? invoiceHistoryLastElementRef
                      : null
                  }
                >
                  {card}
                </div>
              ))
            )}
          </div>
        )} */
  }

  return (
    // <div className="flex-1 overflow-y-auto relative touch-pan-y scroll-payment mt-10 mb-4">
    <div className="flex-1 relative touch-pan-y h-full mt-10 scroll-payment mb-4">
      <div
        className="absolute inset-0 flex transition-transform duration-300 ease-out"
        style={{
          transform: `translateX(-${
            activeTab == "Payment History" ? 0 : 1 * 100
          }%)`,
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleEnd}
      >
        {/* <div
          className="flex h-full transition-transform duration-300 ease-out scroll-payment"
          style={{
            transform: `translateX(-${
              (activeTab == "Payment History" ? 0 : 1) * 100
            }%)`,
            overflowY: "auto",
          }}
        > */}
          {/* <div
            className="w-full flex-shrink-0 overflow-y-auto px-4 pt-4 pb-24 scroll-payment"
            style={{ overflowY: "auto" }}
          > */}
          <div className="w-full flex-shrink-0 overflow-y-auto px-4 pt-4 pb-24">
            {/* <div className="min-h-full"> */}
            {isPending ? (
              <InvoiceCardSkeleton />
            ) : (
              cards[0]?.cards?.map((card, index) => (
                <div
                  key={index}
                  ref={
                    index == cards[0].cards.length - 1
                      ? dueInvoiceLastElementRef
                      : null
                  }
                  // style={{ overflowY: "auto" }}
                >
                  {card}
                </div>
              ))
            )}
            {/* </div> */}
          </div>

          {/* <div
            className="w-full flex-shrink-0 overflow-y-auto px-4 pt-4 pb-24 scroll-payment"
            style={{ overflowY: "auto" }}
          > */}
          <div className="w-full flex-shrink-0 overflow-y-auto px-4 pt-4 pb-24">
            {/* <div className="min-h-full"> */}
            {isPending ? (
              <InvoiceHistoryCardSkeleton />
            ) : (
              cards[1]?.cards?.map((card, index) => (
                <div
                  key={index}
                  ref={
                    index == cards[1].cards.length - 1
                      ? invoiceHistoryLastElementRef
                      : null
                  }
                  // style={{ overflowY: "auto" }}
                >
                  {card}
                </div>
              ))
            )}
            {/* </div> */}
          </div>
        {/* </div> */}
      </div>
    </div>
  );
};

export default SwipeableTabs;
