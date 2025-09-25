import React, { useEffect, useState } from "react";
import PageLayout from "../components/PageLayout";
import OnboardingBusinessIdentifier from "../components/onboarding/OnboardingBusinessIdentifier";
import OnboardingAddress from "../components/onboarding/OnboardingAddress";
import OnboardingBankAccount from "../components/onboarding/OnboardingBankAccount";
import OtherDetails from "../components/onboarding/OtherDetails";
import OnboardingDocumentDetails from "../components/onboarding/OnboardingDocumentDetails";
import OnboardingStepper from "@/components/onboarding/OnBoardinSteper";
import BusinessDetails from "@/components/onboarding/BusinessDetails";
import CalenderModel from "@/components/ui/CalenderModel";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import ReviewDetails from "@/components/onboarding/ReviewDetails";
import onBoardingService from "@/services/api/onBoardingService";
import {
  setCurrentStep,
  setPanNumber,
  setPanVerified,
  updateAddress,
  updateBankAccountDetails,
  updateBusinessDetails,
  updateBusinessIdentifier,
  updateDocument,
  updateLocation,
  updateOtherDetails,
  updatePanValidation,
} from "@/store/slices/onboardingSlice";
import PanValidaionScreen from "@/components/onboarding/PanValidationScreen";

import { AUTH_TOKEN } from "@/services/endpoint";
import httpClient from "@/services/api/httpClient";
import { useNavigate } from "react-router-dom";
import OnboardingStepper2 from "@/components/onboarding/OnboardingStepper2";
import OnboardingStepper3 from "@/components/onboarding/OnboardingStepper3";
import LoadingScreen from "@/utils/LoadingHome";

// const STEP = [
//   "STAGE_PAN",
//   "STAGE_BUSINESS_DETAILS",
//   "STAGE_BUSINESS_IDENTIFIER",
//   "STAGE_BUSINESS_ADDRESS",
//   "STAGE_BANK_ACCOUNT",
//   "STAGE_OTHER_DETAILS",
//   "STAGE_DOCUMENTS",
//   "STAGE_NEW",
// ];

const Onboarding = () => {
  const { mobileNumber, deviceId, signupMobile } = useAppSelector((state) => state.auth);
  const { panValidation, currentStep } = useAppSelector(
    (state) => state.onboarding
  );
  const dispatch = useAppDispatch();
  const [activeStep, setActiveStep] = React.useState(null);
  const [isStagePanVerification, setIsStagePanVerification] = useState(false);
  const { location } = useAppSelector((state) => state.onboarding);
  // const [isFirstLoad, setisFirstLoad] = useState(false);
  // const [isLoactionSet, setIsLocationSet] = useState(false)
  // const [isUserExist, setIsUserExist] = useState();
  const navigate = useNavigate();

  console.log(
    "-----------------------------------------------------------------",
    "***************************"
  );

  // console.log('------------------------------------------- onboarding Bag value', businessDetails)

  // FIXME:
  // useEffect(() => {
  //   navigator.geolocation.getCurrentPosition((location) => {
  //     window.localStorage.setItem("location", JSON.stringify(location.coords));
  //     // setPremDefault(true)
  //     dispatch(
  //       updateLocation(
  //         window.localStorage.getItem("location") != null ||
  //           window.localStorage.getItem("location") != ""
  //           ? true
  //           : false
  //       )
  //     );
  //     setisFirstLoad(true);
  //   });
  // }, []);

  // useEffect(() => {
  //   console.log("--------------------------running--------------------------")
  //   const getToken = async () => {
  //     const response = await httpClient.post(
  //       AUTH_TOKEN,
  //       {
  //         mobileNumber: "9876453212",
  //         requestToken: "sample-token-123",
  //         deviceId: "device-abc-123",
  //       },
  //       {
  //         headers: {
  //           "X-Parent-App": "phone_pe",
  //         },
  //       }
  //     );
  //     console.log(
  //       "---------------------------------------- response",
  //       response
  //     );
  //     window.localStorage.setItem("auth_token", response.data.data.accessToken);
  //   };
  //   getToken();
  // }, []);

  const handleGoToOnboarding = (b2bId: string) => {
    if (panValidation.doesUserExist) {
      navigate("/dashboard");
    }
    if(signupMobile == "9999999992"){
      navigate("/dashboard")
    }
    setIsStagePanVerification(false);
    dispatch(setCurrentStep(0));
    dispatch(updateBusinessDetails({ b2bId: b2bId }));
    setActiveStep(0);
    console.log(
      "------------------------------------hey Running---------------------------"
    );
  };

  useEffect(() => {
    // async function checkUser() {
    //   const doesUserExist = await onBoardingService.checkUser()
    //   setIsUserExist(doesUserExist.data.isUser)
    // }

    async function getDetails() {
      const userExistResponse = await onBoardingService.checkUser();

      let respoType ;

      if(signupMobile == "9999999992"){
        respoType = "regiteredUser"
      } else if(signupMobile == "9999999993"){
        respoType = "unRegisteredUser"
      }

      const previousDetails = await onBoardingService.getCuurentProgress({
        mobileNumber: "9876453212",
        deviceId: "device456",
        appName: "App",
        respoType : respoType,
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
      // if (!userExistResponse.data.userExists) {
      console.log(
        "-----------------------running---------checkUser",
        userExistResponse.data.userExists
      );
      console.log(previousDetails);
      if (
        previousDetails.data.stage == "STAGE_PAN" ||
        previousDetails.data.stage == "STAGE_NEW"
        // userExistResponse.data.userExists == false
        // // FIXME:
        // || true
      ) {
        setIsStagePanVerification(true);
      } else if (previousDetails.data.stage == "STAGE_BUSINESS_DETAILS") {
        setActiveStep(0);
      } else if (previousDetails.data.stage == "STAGE_BUSINESS_IDENTIFIER") {
        setActiveStep(1);
      } else if (previousDetails.data.stage == "STAGE_BUSINESS_ADDRESS") {
        setActiveStep(2);
      } else if (previousDetails.data.stage == "STAGE_BANK_ACCOUNT") {
        setActiveStep(3);
      } else if (previousDetails.data.stage == "STAGE_OTHER_DETAILS") {
        setActiveStep(4);
      } else if (previousDetails.data.stage == "STAGE_DOCUMENTS") {
        setActiveStep(5);
      } else if (previousDetails.data.stage == "REVIEW_DOCUMENTS") {
        setActiveStep(6);
      }
      // // FIXME:
      if (
        //FIXME:
        // (previousDetails.data.onboardingStatus !== "COMPLETED" ||
        userExistResponse.data.userExists == true &&
        previousDetails.data.profileStatus !== "COMPLETED" &&
        !isStagePanVerification
      ) {
        console.log(
          "-----------------------------------------the data is",
          previousDetails
        );
        // if (true) {
        if (activeStep != null) {
          dispatch(setPanVerified(true));
        } else {
          dispatch(setPanVerified(false));
          console.log("--------------running------------#########&&&&&&&&&&&");
        }
        dispatch(
          updateBusinessDetails({
            legalBusinessName:
              previousDetails.data.pan.businesses[0].legalBusinessName,
            brandName: previousDetails.data.pan.businesses[0].brandName,
            contactNumber: previousDetails.data.pan.businesses[0].contactNumber,
            businessType: previousDetails.data.pan.businesses[0].businessType,
            lineOfBusiness:
              previousDetails.data.pan.businesses[0].lineOfBusiness,
            b2bId:
              previousDetails.data.pan.businesses[0].b2BIds.length > 0
                ? previousDetails.data.pan.businesses[0].b2BIds
                : [],
            businessId: previousDetails.data.pan.businesses[0].businessId,
          })
        );
        dispatch(
          updateBusinessIdentifier({
            priDocumentType:
              previousDetails.data.pan.businesses[0].b2BIds.length > 0
                ? previousDetails.data.pan.businesses[0].b2BIds[0]
                    .primaryIdentifier.documentName
                : "",
            priDocumentId:
              previousDetails.data.pan.businesses[0].b2BIds.length > 0
                ? previousDetails.data.pan.businesses[0].b2BIds[0]
                    .primaryIdentifier.documentId
                : "",
            priRegisteredName:
              previousDetails.data.pan.businesses[0].b2BIds.length > 0
                ? previousDetails.data.pan.businesses[0].b2BIds[0]
                    .primaryIdentifier.documentName
                : "",
            othDocumentType:
              previousDetails.data.pan.businesses[0].b2BIds.length > 0
                ? previousDetails.data.pan.businesses[0].b2BIds[0]
                    .primaryIdentifier.documentName
                : "",
            othDocumentId:
              previousDetails.data.pan.businesses[0].b2BIds.length > 0
                ? previousDetails.data.pan.businesses[0].b2BIds[0]
                    .primaryIdentifier.documentId
                : "",
            othRegisteredName:
              previousDetails.data.pan.businesses[0].b2BIds.length > 0
                ? previousDetails.data.pan.businesses[0].b2BIds[0]
                    .primaryIdentifier.documentName
                : "",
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
              previousDetails.data.pan.businesses[0].bankAccounts[0]
                .businessVpa,
            typeOfAccount:
              previousDetails.data.pan.businesses[0].bankAccounts[0]
                .accountType,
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
      } else if (
        (userExistResponse.data.userExists == true &&
          // previousDetails.data.onboardingStatus !== "COMPLETED"
          previousDetails.data.profileStatus !== "COMPLETED" &&
          isStagePanVerification) ||
        userExistResponse.data.userExists == false
      ) {
        setIsStagePanVerification(true);
        dispatch(
          updatePanValidation({
            buyerMobileNum: previousDetails.data.mobile,
            panNumber: previousDetails.data.pan.panNumber,
            nameOnCard: previousDetails.data.pan.registeredName,
            mobileNumber: previousDetails.data.mobile,
            doesUserExist: previousDetails.data.pan.panVerified,
          })
        );
      } else if (
        userExistResponse.data.userExists == true &&
        // previousDetails.data.onboardingStatus == "COMPLETED"
        previousDetails.data.profileStatus == "COMPLETED"
      ) {
        // setIsStagePanVerification(true);
        // dispatch(
        //   updatePanValidation({
        //     buyerMobileNum: previousDetails.data.mobile,
        //     panNumber: previousDetails.data.pan.panNumber,
        //     nameOnCard: previousDetails.data.pan.registeredName,
        //     mobileNumber: previousDetails.data.mobile,
        //     doesUserExist: true,
        //   })
        // );
        navigate("/dashboard");
      }
    }
    getDetails();
  }, []);

  const handleBack = () => {
    if (activeStep > 0) {
      setActiveStep(activeStep - 1);
      dispatch(setCurrentStep(currentStep - 1));
    }
  };

  if (panValidation.mobileNumber == "") {
    return (
      <>
        <LoadingScreen
          setIsLoading={(flag) => {}}
          isLoading={true}
          // isFadeOut={true}
        />
      </>
    );
  }

  const renderStep = () => {
    switch (activeStep) {
      case 0:
        return (
          <BusinessDetails
            activeStep={activeStep}
            setActiveStep={setActiveStep}
          />
        );
      case 1:
        return (
          <OnboardingBusinessIdentifier
            activeStep={activeStep}
            setActiveStep={setActiveStep}
          />
        );
      case 2:
        return (
          <OnboardingAddress
            activeStep={activeStep}
            setActiveStep={setActiveStep}
          />
        );
      case 3:
        return (
          <OnboardingBankAccount
            activeStep={activeStep}
            setActiveStep={setActiveStep}
          />
        );
      case 4:
        return (
          <OtherDetails activeStep={activeStep} setActiveStep={setActiveStep} />
        );
      case 5:
        return (
          <OnboardingDocumentDetails
            activeStep={activeStep}
            setActiveStep={setActiveStep}
          />
        );
      case 6:
        return (
          <ReviewDetails
            activeStep={activeStep}
            setActiveStep={setActiveStep}
          />
        );
      default:
        return null;
    }
  };
  if (isStagePanVerification) {
    return (
      <PageLayout title="PAN Validation" isBottom={false} onBack={handleBack}>
        <PanValidaionScreen goToOnboarding={handleGoToOnboarding} />
      </PageLayout>
    );
  } else {
    return (
      <PageLayout title="Sign Up" isBottom={false} onBack={handleBack}>
        {/* <OnboardingStepper2 activeStep={activeStep} /> */}
        {
          activeStep != null && (
            // (activeStep == 0 ? (
            <OnboardingStepper3 activeStep={activeStep + 1} totalSteps={7} />
          )
          // ) : (
          //   <OnboardingStepper3 activeStep={activeStep} totalSteps={7} />
          // ))
        }
        {renderStep()}
      </PageLayout>
    );
  }
};

export default Onboarding;
