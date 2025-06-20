import { act, useState } from "react";
import PageLayout from "../components/PageLayout";
import POStepper from "../components/createPO/POStepper";
import PurchaseInformation from "../components/createPO/PurchaseInformation";
import ItemDetails from "../components/createPO/ItemDetails";
import QualityDetails from "@/components/createPO/QualityDetails";
import ItemPricing from "@/components/createPO/ItemPricing";
import { useNavigate } from "react-router-dom";
import PurchaseOthersDetails from "@/components/createPO/PurchaseOtherDetails";
import ReviewPO from "@/components/createPO/ReviewPO";
import { FormProvider } from "@/hooks/formContext";
import { toast } from "@/hooks/use-toast";
import POStepper2 from "@/components/createPO/POStepper2";
import CombinedItemForm from "@/components/createPO/CombineItemForm";

const CreatePO = () => {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const handleBack = () => {
    if (activeStep == 0) {
      navigate(-1);
    }
    if (activeStep > 0) setActiveStep(activeStep - 1);
  };

  const renderStep = () => {
    switch (activeStep) {
      case 0:
        return (
          <PurchaseInformation
            activeStep={activeStep}
            setActiveStep={setActiveStep}
          />
        );
      // case 1:
      //   return (
      //     <ItemDetails activeStep={activeStep} setActiveStep={setActiveStep} />
      //   );
      // case 2:
      //   return (
      //     <QualityDetails
      //       activeStep={activeStep}
      //       setActiveStep={setActiveStep}
      //     />
      //   );
      // case 3:
      //   return (
      //     <ItemPricing activeStep={activeStep} setActiveStep={setActiveStep} />
      //   );
      case 1:
        return (
          <CombinedItemForm
            activeStep={activeStep}
            setActiveStep={setActiveStep}
          />
        );
      case 2:
        return (
          <PurchaseOthersDetails
            activeStep={activeStep}
            setActiveStep={setActiveStep}
          />
        );

      
      case 3:
        return (
          <ReviewPO activeStep={activeStep} setActiveStep={setActiveStep} />
        );
      default:
        return null;
    }
  };

  return (
    <PageLayout isBottom={false} title="Purchase Order" onBack={handleBack}>
      <FormProvider>
        <POStepper2 activeStep={activeStep} />
        {renderStep()}
      </FormProvider>
    </PageLayout>
  );
};

export default CreatePO;
