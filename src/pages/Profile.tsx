import React, { useEffect, useState } from "react";
import PageLayout from "../components/PageLayout";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Edit, Camera } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Card } from "@/components/ui/card";
import { Link, useNavigate } from "react-router-dom";
import {
  DEACTIVATE,
  EDIT,
  PO_ICON,
  POWERDBY_NPST,
  ACTIVATE,
} from "@/constants/images";
import { MobileCarousel } from "@/components/Profile/CarouselCustomArrows";
import { useSwipeable } from "react-swipeable";
import BusinessDetails from "@/components/onboarding/BusinessDetails";
import BusinessDetails2 from "@/components/Profile/BusinessDetails2";
import onBoardingService from "@/services/api/onBoardingService";
import {
  updateAddress,
  updateBankAccountDetails,
  updateBusinessDetails,
  updateBusinessIdentifier,
  updateDocument,
  updateOtherDetails,
  updatePanValidation,
} from "@/store/slices/onboardingSlice";
import SwipeableSlider from "@/components/Profile/swipe-slider";
import { Button } from "antd";
import EditProfile from "@/components/Profile/EditProfile";
import { PROFILE_ENDPOINTS } from "@/services/endpoint";
import profileService from "@/services/api/profileService";
import profileHandleApiRequest from "@/services/api/profileHandleApiRequest";
import EditProfileV2 from "@/components/Profile/EditProfileV2";
import { useMutation, useQuery } from "@tanstack/react-query";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import ProfileStatusChange from "@/components/Profile/ProfileStatusChange";
import { updateLoadingDetails } from "@/store/slices/LoadingSlice";

const NUMBER_OF_STAGES = 5;

const STAGE_NAME_ARRAY = [
  "businessDetails",
  "businessIdentifier",
  "address",
  "bankAccountDetails",
  "otherDetails",
];

const EditApi = profileHandleApiRequest;

const Profile = () => {
  const { businessDetails } = useAppSelector((state) => state.onboarding);

  const [profileStatus, setProfileStatus] = useState(null);
  const navigate = useNavigate();
  // const { businessDetails } = useAppSelector((state) => state.onboarding);
  // const [currStage, setCurrStage] = useState(0);
  // const displayDetails = useAppSelector(
  //   (state) => state.onboarding[STAGE_NAME_ARRAY[currStage]]
  // );
  const dispatch = useAppDispatch();
  const [isEdit, setIsEdit] = useState(false);
  const [currentStage, setCurrentStage] = useState("Business Details");
  const [profileStatusChangeClicked, setProfileStatusChangeClicked] =
    useState(false);

  console.log(
    "--------------------***************** currentstage: ",
    currentStage
  );

  const { mutate, isPending } = useMutation({
    mutationFn: async (b2bId: string) => {
      if (profileStatus == "ACTIVE") {
        const data = await profileService.deactivateProfile(
          businessDetails.b2bId[0].b2bId
        );
        return data;
      } else {
        const data = await profileService.reactivateProfile(
          businessDetails.b2bId[0].b2bId
        );
        return data;
      }
    },
    onSettled: (data) => {
      dispatch(updateLoadingDetails({ isLoading: false }));
      if (data.success) {
        setProfileStatus((preValu) =>
          preValu == "ACTIVE" ? "INACTIVE" : "ACTIVE"
        );
        dispatch(
          updateErrorDetails({
            title: "Success",
            displayError:
              "Your Profile is " +
              (data.status == "ACTIVE" ? "activated" : "deactivated") +
              " successfully",
            success: true,
          })
        );
        dispatch(
          updateBusinessDetails({
            b2bId: businessDetails.b2bId.map((preValu, index) =>
              index == 0
                ? {
                    ...preValu,
                    status: preValu.status == "ACTIVE" ? "INACTIVE" : "ACTIVE",
                  }
                : { ...preValu }
            ),
          })
        );
      } else {
        dispatch(
          updateErrorDetails({
            title: "Error",
            displayError:
              "There was an issue in " +
              (profileStatus == "ACTIVE" ? "deactivating" : "reactivating") +
              " your profile please try again later",
            success: false,
          })
        );
      }
      console.log(
        "----------------------------------- b2bId are ",
        businessDetails
      );
    },
  });

  // const [isDragging, setIsDragging] = useState(false);
  // const [startX, setStartX] = useState(0);
  // const [isTransitioning, setIsTransitioning] = useState(false);

  // const goToNext = () => {
  //   if (isTransitioning) return;
  //   setIsTransitioning(true);
  //   setTimeout(() => {
  //     setCurrStage((prevValu) =>
  //       prevValu == NUMBER_OF_STAGES ? 0 : prevValu + 1
  //     );
  //     setIsTransitioning(false);
  //   }, 150);
  // };

  // const goToPrev = () => {
  //   if (isTransitioning) return;
  //   setIsTransitioning(true);
  //   setTimeout(() => {
  //     setCurrStage((prevValu) =>
  //       prevValu == 0 ? NUMBER_OF_STAGES : prevValu - 1
  //     );
  //     setIsTransitioning(false);
  //   }, 150);
  // };

  // // Touch/Mouse event handlers
  // const handleStart = (clientX) => {
  //   if (isTransitioning) return;
  //   setIsDragging(true);
  //   setStartX(clientX);
  // };

  // const handleMove = (clientX) => {
  //   if (!isDragging || isTransitioning) return;
  //   // Optional: Add visual feedback during drag
  // };

  // const handleEnd = (clientX) => {
  //   if (!isDragging || isTransitioning) return;

  //   setIsDragging(false);

  //   const deltaX = clientX - startX;
  //   const threshold = 50; // Minimum swipe distance

  //   if (deltaX > threshold) {
  //     // Swiped right - go to previous
  //     goToPrev();
  //   } else if (deltaX < -threshold) {
  //     // Swiped left - go to next
  //     goToNext();
  //   }
  // };

  // // Touch events
  // const handleTouchStart = (e) => {
  //   handleStart(e.touches[0].clientX);
  // };

  // const handleTouchMove = (e) => {
  //   e.preventDefault();
  //   handleMove(e.touches[0].clientX);
  // };

  // const handleTouchEnd = (e) => {
  //   handleEnd(e.changedTouches[0].clientX);
  // };

  // // Mouse events
  // const handleMouseDown = (e) => {
  //   handleStart(e.clientX);
  // };

  // const handleMouseMove = (e) => {
  //   handleMove(e.clientX);
  // };

  // const handleMouseUp = (e) => {
  //   handleEnd(e.clientX);
  // };

  // const handleMouseLeave = (e) => {
  //   if (isDragging) {
  //     handleEnd(e.clientX);
  //   }
  // };

  useEffect(() => {
    // async function checkUser() {
    //   const doesUserExist = await onBoardingService.checkUser()
    //   setIsUserExist(doesUserExist.data.isUser)
    // }

    async function getDetails() {
      const previousDetails = await onBoardingService.getCuurentProgress({
        mobileNumber: "9876453212",
        deviceId: "device456",
        appName: "App",
        respoType:"regiteredUser",
        contactDetails: [
          {
            contactType: "MOBILE",
            countryCode: "+91",
            phoneNumber: "9876453212",
            email: "anmol@example.com",
            primaryContact: true,
          },
        ],
      });
      dispatch(
        updateBusinessDetails({
          legalBusinessName:
            previousDetails.data.pan.businesses[0].legalBusinessName,
          brandName: previousDetails.data.pan.businesses[0].brandName,
          contactNumber: previousDetails.data.pan.businesses[0].contactNumber,
          businessType: previousDetails.data.pan.businesses[0].businessType,
          lineOfBusiness: previousDetails.data.pan.businesses[0].lineOfBusiness,
          b2bId: previousDetails.data.pan.businesses[0].b2BIds,
          businessId: previousDetails.data.pan.businesses[0].businessId,
        })
      );
      dispatch(
        updateBusinessIdentifier({
          priDocumentType:
            previousDetails.data.pan.businesses[0].b2BIds[0].primaryIdentifier
              .documentName,
          priDocumentId:
            previousDetails.data.pan.businesses[0].b2BIds[0].primaryIdentifier
              .documentId,
          priRegisteredName:
            previousDetails.data.pan.businesses[0].b2BIds[0].primaryIdentifier
              .documentName,
          othDocumentType:
            previousDetails.data.pan.businesses[0].b2BIds[0].primaryIdentifier
              .documentName,
          othDocumentId:
            previousDetails.data.pan.businesses[0].b2BIds[0].primaryIdentifier
              .documentId,
          othRegisteredName:
            previousDetails.data.pan.businesses[0].b2BIds[0].primaryIdentifier
              .documentName,
        })
      );
      dispatch(
        updateAddress({
          addressType:
            previousDetails.data.pan.businesses[0].address.addressType,
          addressLine1:
            previousDetails.data.pan.businesses[0].address.addressLine1,
          addressLine2:
            previousDetails.data.pan.businesses[0].address.addressLine2,
          city: previousDetails.data.pan.businesses[0].address.city,
          state: previousDetails.data.pan.businesses[0].address.state,
          country: previousDetails.data.pan.businesses[0].address.country,
          pincode: previousDetails.data.pan.businesses[0].address.pincode,
        })
      );
      dispatch(
        updateBankAccountDetails({
          businessVpa:
            previousDetails.data.pan.businesses[0].bankAccounts[0].businessVpa,
          typeOfAccount:
            previousDetails.data.pan.businesses[0].bankAccounts[0].accountType,
          ifsc: previousDetails.data.pan.businesses[0].bankAccounts[0].ifsc,
          accountNumber:
            previousDetails.data.pan.businesses[0].bankAccounts[0]
              .accountNumber,
          beneficiaryName:
            previousDetails.data.pan.businesses[0].bankAccounts[0]
              .beneficiaryName,
        })
      );
      dispatch(
        updateOtherDetails({
          alternateContNum: previousDetails.data.alternateMobile,
          secondaryEmail: previousDetails.data.primaryEmail,
          cin: previousDetails.data.pan.businesses[0].cin,
          din: previousDetails.data.pan.businesses[0].din,
        })
      );
      // FIXME:
      // dispatch(setPanVerified(previousDetails.data.pan.panVerified));
      // dispatch(setPanVerified(false));
      dispatch(
        updatePanValidation({
          buyerMobileNum: previousDetails.data.mobile,
          panNumber: previousDetails.data.pan.panNumber,
          nameOnCard: previousDetails.data.pan.registeredName,
          mobileNumber: previousDetails.data.mobile,
          doesUserExist: false,
        })
      );

      dispatch(
        updateDocument(previousDetails.data.pan.businesses[0].documents)
      );
    }
    getDetails();
  }, []);

  useEffect(() => {
    console.log(
      "----------------------------------- b2bId are ",
      businessDetails
    );
    if (
      profileStatus == null &&
      businessDetails &&
      businessDetails.b2bId &&
      businessDetails.b2bId != ""
    ) {
      setProfileStatus(businessDetails.b2bId[0].status);
    }
  }, [businessDetails]);

  const handleProfileButtonClick = () => {
    setProfileStatusChangeClicked(true);
  };

  // let vriableName = STAGE_NAME_ARRAY[currStage];

  // const displayDetails = useAppSelector(
  //   (state) => state.onboarding[vriableName]
  // );

  // const { businessDetails } = useAppSelector((state) => state.onboarding);

  // console.log(
  //   "------------------------------------- busin Deta Valu",
  //   businessDetails
  // );

  // console.log(
  //   "----------------------------------------- some value",
  //   STAGE_NAME_ARRAY[currStage]
  // );

  // console.log(
  //   "----------------------------------------- curr value",
  //   currStage
  // );

  // const handlers = useSwipeable({
  //   onSwipedLeft: () =>
  //     setCurrStage((prevValu) =>
  //       prevValu == NUMBER_OF_STAGES ? 0 : prevValu + 1
  //     ),
  //   onSwipedRight: () =>
  //     setCurrStage((prevValu) =>
  //       prevValu == 0 ? NUMBER_OF_STAGES : prevValu - 1
  //     ),
  //   onSwipedUp: () => console.log("Swiped up!"),
  //   onSwipedDown: () => console.log("Swiped down!"),
  // });

  // Mock user data (would normally come from auth state)
  const userData = {
    name: "Diwakar Patel",
    profileImage: "/lovable-uploads/511c30f4-03a9-4a9a-b603-954ab05a8845.png",
  };

  const handleEditClick = () => {
    setIsEdit((preValu) => !preValu);
  };

  // if(STAGE_NAME_ARRAY[currStage] == "businessIdentifier"){
  //   d
  // }

  const changeStatusHandle = () => {
    mutate(businessDetails.b2bId[0].b2bId);
    setProfileStatusChangeClicked(false);
    dispatch(updateLoadingDetails({ isLoading: true }));
  };

  return (
    <PageLayout
      title="My Profile"
      isBottom={false}
      onBack={() => navigate("/dashboard")}
    >
      <div className="flex flex-col items-center pt-4 pl-4 pr-4">
        <Card className="w-full rounded-xl  overflow-hidden mt-24 shadow mb-0 p-4">
          {/* Profile Avatar */}
          <div className=" absolute  bg-[#00AEFF] left-[50%] right-[50%] border-4-red flex justify-center items-center">
            <Avatar className="h-[150px] relative w-[150px] bg-[white] border-8 border-[#00AEFF] top-[-100px] z-20 shadow-md">
              {userData.profileImage ? (
                <AvatarImage
                  src={
                    "https://cdn3.iconfinder.com/data/icons/hexagon-office-business-set-2/153/81-512.png"
                  }
                  alt={userData.name}
                />
              ) : (
                <AvatarFallback className="bg-[#09A0DC] text-white text-xl">
                  {userData.name?.charAt(0)}
                </AvatarFallback>
              )}
            </Avatar>
          </div>

          {/* User Name */}
          <h2 className="text-xl mt-16 text-center font-semibold mb-4">
            {userData.name}
          </h2>

          {/* Action Buttons */}
          <div className="flex items-center justify-center w-full">
            <button
              className="flex items-center mr-4 text-[#09A0DC] text-sm"
              onClick={handleEditClick}
            >
              <img src={EDIT} style={{ height: "16px" }} />
              <span className="ml-1">Edit Profile</span>
            </button>
            <EditProfileV2
              drawerState={isEdit}
              setDrawerState={setIsEdit}
              // editPage={currentStage}
              // apiEndPoints={EditApi}
              // businId = {businessDetails.businessId}
            />
            <button
              // className="flex items-center ml-4 text-[#09A0DC] text-sm"
              className="flex items-center mr-4 text-[#09A0DC] text-sm"
              onClick={handleProfileButtonClick}
            >
              <img
                src={profileStatus == "ACTIVE" ? DEACTIVATE : ACTIVATE}
                style={{ height: "16px" }}
              />
              <span className="ml-1">
                {profileStatus == "ACTIVE" ? "Deactivate" : "Activate"}
              </span>
            </button>
            <ProfileStatusChange
              actionName={profileStatus == "ACTIVE" ? "activate" : "deactivate"}
              drawerState={profileStatusChangeClicked}
              onOpenChange={changeStatusHandle}
              cancleHandle={setProfileStatusChangeClicked}
            />
          </div>

          {/* Business Details */}
          {/* <div className="bg-white mt-4">
            <h3 className="text-lg font-medium mb-2">Business Details</h3>
          </div> */}
          {/* <BusinessDetails2
            handlers={handlers}
            displayDetails={displayDetails}
            // onTouchStart={handleTouchStart}
            // onTouchMove={handleTouchMove}
            // onTouchEnd={handleTouchEnd}
            // onMouseDown={handleMouseDown}
            // isDragging={isDragging}
            // handleMouseMove={handleMouseMove}
            // onMouseUp={handleMouseUp}
            // onMouseLeave={handleMouseLeave}
            // isTransitioning={isTransitioning}
          /> */}

          {/* TEst */}
          <SwipeableSlider
            displayDetailsBoxes={STAGE_NAME_ARRAY}
            setCurrentStage={setCurrentStage}
          />

          {/* <MobileCarousel /> */}
        </Card>
        {/* App Version */}
        <div className="mt-auto  pt-20 flex flex-col items-center text-gray-500 text-sm">
          <p>App Version: 1.0.01</p>
          <div className="flex items-center gap-2 mt-1">
            <img src={POWERDBY_NPST} style={{ height: "25px" }} />
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Profile;
