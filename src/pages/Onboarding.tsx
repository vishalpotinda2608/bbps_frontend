import React from "react";
import PageLayout from "../components/PageLayout";
import OnboardingBusinessIdentifier from "../components/onboarding/OnboardingBusinessIdentifier";
import OnboardingAddress from "../components/onboarding/OnboardingAddress";
import OnboardingBankAccount from "../components/onboarding/OnboardingBankAccount";
import OtherDetails from "../components/onboarding/OtherDetails";
import OnboardingDocumentDetails from "../components/onboarding/OnboardingDocumentDetails";
import OnboardingStepper from "@/components/onboarding/OnBoardinSteper";
import BusinessDetails from "@/components/onboarding/BusinessDetails";
import CalenderModel from "@/components/ui/CalenderModel";
const Onboarding = () => {
  const [activeStep, setActiveStep] = React.useState(0);
  const handleBack = () => {
    if (activeStep > 0) setActiveStep(activeStep - 1);
  };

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
      default:
        return null;
    }
  };
  return (
    <PageLayout title="Sign Up" onBack={handleBack}>
      <OnboardingStepper activeStep={activeStep} />
      {renderStep()}
    </PageLayout>
  );
};

export default Onboarding;
