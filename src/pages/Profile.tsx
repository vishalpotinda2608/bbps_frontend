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
import BBPSNPSTFooter from "@/utils/BBPSNPSTFooter";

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
        respoType: "regiteredUser",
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
      <div className="flex flex-col items-center pl-4 pr-4 pb-20">
        <Card className="w-full rounded-xl  overflow-hidden mt-4 shadow mb-0 p-4">
          {/* Profile Avatar */}
          <div className="border-4-red flex items-center justify-start">
            <Avatar className="h-[60px] w-[60px] bg-[white] border-8  shadow-md">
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

            <div className="ml-4">
              {/* User Name */}
              <h2 className="text-xl font-semibold mb-4">{userData.name}</h2>
              {/* Action Buttons */}
              <div className="flex items-center justify-center w-full">
                <button
                  className="flex items-center mr-4 text-[#175A60] text-sm"
                  onClick={handleEditClick}
                >
                  {/* <img src={EDIT} style={{ height: "16px" }} /> */}
                  <span className="ml-1 font-semibold text-[#175A60]">
                    Edit Profile
                  </span>
                </button>
                <EditProfileV2
                  drawerState={isEdit}
                  setDrawerState={setIsEdit}
                />
                <button
                  // className="flex items-center ml-4 text-[#09A0DC] text-sm"
                  className="flex items-center mr-4 text-[#09A0DC] text-sm"
                  onClick={handleProfileButtonClick}
                >
                  {/* <img
                  src={profileStatus == "ACTIVE" ? DEACTIVATE : ACTIVATE}
                  style={{ height: "16px" }}
                /> */}
                  <span className="ml-1 text-[#FF0000]">
                    {profileStatus == "ACTIVE" ? "Deactivate" : "Activate"}
                  </span>
                </button>
                <ProfileStatusChange
                  actionName={
                    profileStatus == "ACTIVE" ? "activate" : "deactivate"
                  }
                  drawerState={profileStatusChangeClicked}
                  onOpenChange={changeStatusHandle}
                  cancleHandle={setProfileStatusChangeClicked}
                />
              </div>
            </div>
          </div>

          {/*-----------Business Details----------------*/}

          <hr className="mt-4 mb-4"></hr>
          <h3 className="text-[18px] font-bold mb-0 text-[#042A2F]">
            Business Details
          </h3>
          <div className="flex justify-between mb-2">
            <div className="flex-1">
              <p className="text-md text-[#515151]">Legal Business name</p>
              <p className="font-weight-600">Handloom Gifts Business</p>
            </div>
            <div className="text-left flex-1">
              <p className="text-md text-[#515151]">Brand Name</p>
              <p className="font-weight-600">Le Craft Impression</p>
            </div>
          </div>

          <div className="flex justify-between mb-2">
            <div className="flex-1">
              <p className="text-md text-[#515151]">Contanct Number</p>
              <p className="font-weight-600">+91 7987989833</p>
            </div>
            <div className="text-left flex-1">
              <p className="text-md text-[#515151]">Business Type</p>
              <p className="font-weight-600">Sole Proprietorship</p>
            </div>
          </div>

          <div className="flex justify-between mb-2">
            <div className="flex-1">
              <p className="text-md text-[#515151]">B2B ID</p>
              <p className="font-weight-600">B2B-39487-JDDFH-34978</p>
            </div>
          </div>

          {/*-----------Business Identifier----------------*/}
          <hr className="mt-4 mb-4"></hr>
          <h3 className="text-[18px] font-bold mb-0 text-[#042A2F]">
            Business Identifier
          </h3>

          <div className="flex justify-between mb-2">
            <div className="flex-1">
              <p className="text-md text-[#515151]">PAN</p>
              <p className="font-weight-600">GTVPP6774B</p>
            </div>
            <div className="text-left flex-1">
              <p className="text-md text-[#515151]">Registered Name</p>
              <p className="font-weight-600">Vishal Potinda</p>
            </div>
          </div>

          {/*-----------Primary Business Identifier ----------------*/}
          <hr className="mt-4 mb-4"></hr>
          <h3 className="text-[18px] font-bold mb-0 text-[#042A2F]">
            Primary Business Identifier
          </h3>

          <div className="flex justify-between mb-2">
            <div className="flex-1">
              <p className="text-md text-[#515151]">Document Type</p>
              <p className="font-weight-600">GSTIN</p>
            </div>
            <div className="text-left flex-1">
              <p className="text-md text-[#515151]">Document ID</p>
              <p className="font-weight-600">ABCDE1234F8BZ</p>
            </div>
          </div>

          <div className="flex justify-between mb-2">
            <div className="flex-1">
              <p className="text-md text-[#515151]">Name As per Document</p>
              <p className="font-weight-600">Vishal Potinda</p>
            </div>
          </div>

          {/*-----------Other Business Identifier ----------------*/}
          <hr className="mt-4 mb-4"></hr>
          <h3 className="text-[18px] font-bold mb-0 text-[#042A2F]">
            Other Business Identifier
          </h3>

          <div className="flex justify-between mb-2">
            <div className="flex-1">
              <p className="text-md text-[#515151]">Document Type</p>
              <p className="font-weight-600">GSTIN</p>
            </div>
            <div className="text-left flex-1">
              <p className="text-md text-[#515151]">Document ID</p>
              <p className="font-weight-600">ABCDE1234F8BZ</p>
            </div>
          </div>

          <div className="flex justify-between mb-2">
            <div className="flex-1">
              <p className="text-md text-[#515151]">Name As per Document</p>
              <p className="font-weight-600">Vishal Potinda</p>
            </div>
          </div>

          {/*-----------Address ----------------*/}
          <hr className="mt-4 mb-4"></hr>
          <h3 className="text-[18px] font-bold mb-0 text-[#042A2F]">Address</h3>

          <div className="flex justify-between mb-2">
            <div className="flex-1">
              <p className="text-md text-[#515151]">Address Type</p>
              <p className="font-weight-600">REGISTERED ADDRESS</p>
            </div>
            <div className="text-left flex-1">
              <p className="text-md text-[#515151]">Address Line 1</p>
              <p className="font-weight-600">C -34, Block C</p>
            </div>
          </div>

          <div className="flex justify-between mb-2">
            <div className="flex-1">
              <p className="text-md text-[#515151]">Address Line 2</p>
              <p className="font-weight-600">Sector 82, Noida</p>
            </div>
            <div className="text-left flex-1">
              <p className="text-md text-[#515151]">City</p>
              <p className="font-weight-600">Noida</p>
            </div>
          </div>

          <div className="flex justify-between mb-2">
            <div className="flex-1">
              <p className="text-md text-[#515151]">State</p>
              <p className="font-weight-600">Uttar Pradesh</p>
            </div>
            <div className="text-left flex-1">
              <p className="text-md text-[#515151]">Country</p>
              <p className="font-weight-600">India</p>
            </div>
          </div>

          <div className="flex justify-between mb-2">
            <div className="flex-1">
              <p className="text-md text-[#515151]">PIN Code</p>
              <p className="font-weight-600">201308</p>
            </div>
          </div>

          {/*-----------Bank Account ----------------*/}
          <hr className="mt-4 mb-4"></hr>
          <h3 className="text-[18px] font-bold mb-0 text-[#042A2F]">
            Bank Account
          </h3>

          <div className="flex justify-between mb-2">
            <div className="flex-1">
              <p className="text-md text-[#515151]">Bank Name</p>
              <p className="font-weight-600">CO12332ABCD</p>
            </div>
            <div className="text-left flex-1">
              <p className="text-md text-[#515151]">Account Type</p>
              <p className="font-weight-600">SAVING</p>
            </div>
          </div>

          <div className="flex justify-between mb-2">
            <div className="flex-1">
              <p className="text-md text-[#515151]">IFSC</p>
              <p className="font-weight-600">ICICI0000054</p>
            </div>
            <div className="text-left flex-1">
              <p className="text-md text-[#515151]">Account Number</p>
              <p className="font-weight-600">437734793878</p>
            </div>
          </div>

          <div className="flex justify-between mb-2">
            <div className="flex-1">
              <p className="text-md text-[#515151]">Beneficiary Name</p>
              <p className="font-weight-600">Diwakar Patel</p>
            </div>
          </div>

          {/*-----------Other Details ----------------*/}
          <hr className="mt-4 mb-4"></hr>
          <h3 className="text-[18px] font-bold mb-0 text-[#042A2F]">
            Other Details
          </h3>

          <div className="flex justify-between mb-2">
            <div className="flex-1">
              <p className="text-md text-[#515151]">Alternate Contact Number</p>
              <p className="font-weight-600">0984080883</p>
            </div>
            <div className="text-left flex-1">
              <p className="text-md text-[#515151]">Primary Email ID</p>
              <p className="font-weight-600">vishal.potinda@npstx.com</p>
            </div>
          </div>

          <div className="flex justify-between mb-2">
            <div className="flex-1">
              <p className="text-md text-[#515151]">CIN</p>
              <p className="font-weight-600">L1235623GD6483G</p>
            </div>
            <div className="text-left flex-1">
              <p className="text-md text-[#515151]">DIN</p>
              <p className="font-weight-600">CBIC-YYYY MM ZCDR</p>
            </div>
          </div>
        </Card>

        <BBPSNPSTFooter />
      </div>
    </PageLayout>
  );
};

export default Profile;
