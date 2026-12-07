import React, { useEffect, useState } from "react";
import PageLayout from "../components/PageLayout";
import OnboardingBusinessIdentifier from "../components/onboarding/OnboardingBusinessIdentifier";
import OnboardingAddress from "../components/onboarding/OnboardingAddress";
import OnboardingBankAccount from "../components/onboarding/OnboardingBankAccount";
import OtherDetails from "../components/onboarding/OtherDetails";
import OnboardingDocumentDetails from "../components/onboarding/OnboardingDocumentDetails";
import BusinessDetails from "@/components/onboarding/BusinessDetails";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import ReviewDetails from "@/components/onboarding/ReviewDetails";
import {
  setCurrentStep,
  setPanVerified,
  updateAddress,
  updateBankAccountDetails,
  updateBusinessDetails,
  updateBusinessIdentifier,
  updateDocument,
  updateOtherDetails,
  updatePanValidation,
} from "@/store/slices/onboardingSlice";
import PanValidaionScreen from "@/components/onboarding/PanValidationScreen";
import { useNavigate } from "react-router-dom";
import OnboardingStepper3 from "@/components/onboarding/OnboardingStepper3";
import LoadingScreen from "@/utils/LoadingHome";
import { isMockMode } from "@/mock";

enum STAGE {
  STAGE_BUSINESS_DETAILS = "STAGE_BUSINESS_DETAILS",
  STAGE_BUSINESS_IDENTIFIER = "STAGE_BUSINESS_IDENTIFIER",
  STAGE_BUSINESS_ADDRESS = "STAGE_BUSINESS_ADDRESS",
  STAGE_BANK_ACCOUNT = "STAGE_BANK_ACCOUNT",
  STAGE_OTHER_DETAILS = "STAGE_OTHER_DETAILS",
  STAGE_DOCUMENTS = "STAGE_DOCUMENTS",
  REVIEW_DOCUMENTS = "REVIEW_DOCUMENTS",
  STATE_PAN="STAGE_PAN"
}

const checkActiveStage = (stage: string): string[] => {
  const stages: Record<string, string[]> = {
    STAGE_BUSINESS_DETAILS: [
      "STAGE_BUSINESS_DETAILS",
      "STAGE_BUSINESS_IDENTIFIER",
      "STAGE_BUSINESS_ADDRESS",
      "STAGE_BANK_ACCOUNT",
      "STAGE_OTHER_DETAILS",
      "STAGE_DOCUMENTS",
      "REVIEW_DOCUMENTS",
    ],
    STAGE_BUSINESS_IDENTIFIER: [
      "STAGE_BUSINESS_IDENTIFIER",
      "STAGE_BUSINESS_ADDRESS",
      "STAGE_BANK_ACCOUNT",
      "STAGE_OTHER_DETAILS",
      "STAGE_DOCUMENTS",
      "REVIEW_DOCUMENTS",
    ],
    STAGE_BUSINESS_ADDRESS: [
      "STAGE_BUSINESS_ADDRESS",
      "STAGE_BANK_ACCOUNT",
      "STAGE_OTHER_DETAILS",
      "STAGE_DOCUMENTS",
      "REVIEW_DOCUMENTS",
    ],
    STAGE_BANK_ACCOUNT: [
      "STAGE_BANK_ACCOUNT",
      "STAGE_OTHER_DETAILS",
      "STAGE_DOCUMENTS",
      "REVIEW_DOCUMENTS",
    ],
    STAGE_OTHER_DETAILS: [
      "STAGE_OTHER_DETAILS",
      "STAGE_DOCUMENTS",
      "REVIEW_DOCUMENTS",
    ],
    STAGE_DOCUMENTS: ["STAGE_DOCUMENTS", "REVIEW_DOCUMENTS"],
    REVIEW_DOCUMENTS: ["REVIEW_DOCUMENTS"],
  };

  return stages[stage] ?? [];
};

const Onboarding = () => {
  const { previousDetails, stage, mobileNumber } =
    useAppSelector((state) => state.auth);
  const { panValidation, currentStep } = useAppSelector(
    (state) => state.onboarding,
  );
  const dispatch = useAppDispatch();
  const [activeStep, setActiveStep] = React.useState(null);
  const [isStagePanVerification, setIsStagePanVerification] = useState(false);
  const navigate = useNavigate();

  const handleGoToOnboarding = (b2bId: string) => {
    console.log(b2bId);
    setIsStagePanVerification(false);
    dispatch(setCurrentStep(0));
    dispatch(updateBusinessDetails({ b2bId: b2bId }));
    setActiveStep(0);
  };

  useEffect(() => {
    async function getDetails() {
      if (
        previousDetails.data.stage == "STAGE_PAN" ||
        previousDetails.data.stage == "STAGE_NEW" // // FIXME:
        // || true
      ) {
        setIsStagePanVerification(true);
      } else if (previousDetails.data.stage == "STAGE_BUSINESS_DETAILS") {
        setActiveStep(1);
      } else if (previousDetails.data.stage == "STAGE_BUSINESS_IDENTIFIER") {
        setActiveStep(2);
      } else if (previousDetails.data.stage == "STAGE_BUSINESS_ADDRESS") {
        setActiveStep(3);
      } else if (previousDetails.data.stage == "STAGE_BANK_ACCOUNT") {
        setActiveStep(4);
      } else if (previousDetails.data.stage == "STAGE_OTHER_DETAILS") {
        setActiveStep(5);
      } else if (previousDetails.data.stage == "STAGE_DOCUMENTS") {
        setActiveStep(6);
      } else if (previousDetails.data.stage == "REVIEW_DOCUMENTS") {
        setActiveStep(6);
      }

      if (
        previousDetails.data.profileStatus !== "COMPLETED" &&
        !isStagePanVerification
      ) {
        activeStep != null
          ? dispatch(setPanVerified(true))
          : dispatch(setPanVerified(false));

        const activeStages = previousDetails.data.stage;

        checkActiveStage(STAGE.STAGE_BUSINESS_DETAILS).includes(activeStages) &&
          dispatch(
            updateBusinessDetails({
              legalBusinessName:
                previousDetails.data.pan.businesses[0].legalBusinessName,
              brandName: previousDetails.data.pan.businesses[0].brandName,
              contactNumber:
                previousDetails.data.pan.businesses[0].contactNumber,
              businessType: previousDetails.data.pan.businesses[0].businessType,
              lineOfBusiness:
                previousDetails.data.pan.businesses[0].lineOfBusiness,
              b2bId:
                previousDetails.data.pan.businesses[0].b2BIds.length > 0
                  ? previousDetails.data.pan.businesses[0].b2BIds
                  : [],
              businessId: previousDetails.data.pan.businesses[0].businessId,
              isEdit: true,
            }),
          );
        checkActiveStage(STAGE.STAGE_BUSINESS_IDENTIFIER).includes(activeStages) &&
          dispatch(
            updateBusinessIdentifier({
              priDocumentType:
                previousDetails.data.pan.businesses[0].b2BIds.length > 0
                  ? previousDetails.data.pan.businesses[0].b2BIds[0]
                      .primaryIdentifier?.documentName
                  : "",
              priDocumentId:
                previousDetails.data.pan.businesses[0].b2BIds.length > 0
                  ? previousDetails.data.pan.businesses[0].b2BIds[0]
                      .primaryIdentifier?.documentId
                  : "",
              priRegisteredName:
                previousDetails.data.pan.businesses[0].b2BIds.length > 0
                  ? previousDetails.data.pan.businesses[0].b2BIds[0]
                      .primaryIdentifier?.registeredName
                  : "",
              othDocumentType:
                previousDetails.data.pan.businesses[0].b2BIds.length > 0
                  ? previousDetails.data.pan.businesses[0].b2BIds[0]
                      .otherIdentifier?.documentName
                  : "",
              othDocumentId:
                previousDetails.data.pan.businesses[0].b2BIds.length > 0
                  ? previousDetails.data.pan.businesses[0].b2BIds[0]
                      .otherIdentifier?.documentId
                  : "",
              othRegisteredName:
                previousDetails.data.pan.businesses[0].b2BIds.length > 0
                  ? previousDetails.data.pan.businesses[0].b2BIds[0]
                      .otherIdentifier?.registeredName
                  : "",
              isEdit: true,
            }),
          );
        checkActiveStage(STAGE.STAGE_BUSINESS_ADDRESS).includes(activeStages) &&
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
              isEdit: true,
            }),
          );
        checkActiveStage(STAGE.STAGE_BANK_ACCOUNT).includes(activeStages) &&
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
              isEdit: true,
            }),
          );
        checkActiveStage(STAGE.STAGE_OTHER_DETAILS).includes(activeStages) &&
          dispatch(
            updateOtherDetails({
              alternateContNum: previousDetails.data.pan.businesses[0].otherDetails[0].alternateContact,
              secondaryEmail: previousDetails.data.pan.businesses[0].otherDetails[0].alternateEmail,
              cin: previousDetails.data.pan.businesses[0].otherDetails[0].cin,
              din: previousDetails.data.pan.businesses[0].otherDetails[0].din,
              isEdit: true,
            }),
          );

        dispatch(
            updatePanValidation({
              buyerMobileNum: previousDetails.data.mobile,
              panNumber: previousDetails.data.pan.panNumber,
              nameOnCard: previousDetails.data.pan.registeredName,
              mobileNumber: previousDetails.data.mobile,
              doesUserExist: false,
            }),
          );

        checkActiveStage(STAGE.STAGE_DOCUMENTS).includes(activeStages) &&
          dispatch(
            updateDocument(previousDetails.data.pan.businesses[0].documents),
          );
      } else if (
        previousDetails.data.profileStatus !== "COMPLETED" &&
        isStagePanVerification
      ) {
        setIsStagePanVerification(true);
        dispatch(
          updatePanValidation({
            buyerMobileNum: previousDetails.data.mobile,
            panNumber: previousDetails.data.pan.panNumber,
            nameOnCard: previousDetails.data.pan.registeredName,
            mobileNumber: previousDetails.data.mobile,
            doesUserExist: previousDetails.data.pan.panVerified,
          }),
        );
      } else if (previousDetails.data.profileStatus == "COMPLETED") {
        navigate("/dashboard");
      }
    }

    if (stage !== null) {
      getDetails();
    } else {
      console.log("Called");
      setIsStagePanVerification(true);
      console.log(mobileNumber);
      dispatch(
        updatePanValidation({
          buyerMobileNum: mobileNumber,
          panNumber: isMockMode ? "ABCCE1234F" : "",
          nameOnCard: isMockMode ? "Acme Traders Pvt Ltd" : "",
          mobileNumber: mobileNumber,
          doesUserExist: false,
        }),
      );
    }
  }, []);

  const handleBack = () => {
    if (activeStep > 0) {
      setActiveStep(activeStep - 1);
      dispatch(setCurrentStep(currentStep - 1));
    }
  };

  if (mobileNumber == "") {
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
      <PageLayout
        title="PAN Validation"
        isBottom={false}
        isLogo={false}
        onBack={handleBack}
      >
        <PanValidaionScreen goToOnboarding={handleGoToOnboarding} />
      </PageLayout>
    );
  } else {
    return (
      <PageLayout
        title="Onboarding"
        isBottom={false}
        isLogo={false}
        onBack={handleBack}
      >
        {activeStep != null && (
          <OnboardingStepper3 activeStep={activeStep + 1} totalSteps={7} />
        )}
        {renderStep()}
      </PageLayout>
    );
  }
};

export default Onboarding;
