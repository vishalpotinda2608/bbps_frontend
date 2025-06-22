import { useState } from "react";
import PageLayout from "../components/PageLayout";
import PurchaseInformation from "../components/createPO/PurchaseInformation";
import { useNavigate } from "react-router-dom";
import PurchaseOthersDetails from "@/components/createPO/PurchaseOtherDetails";
import ReviewPO from "@/components/createPO/ReviewPO";
import { FormProvider } from "@/hooks/formContext";
import POStepper2 from "@/components/createPO/POStepper2";
import CombinedItemForm from "@/components/createPO/CombineItemForm";
import { useAppSelector } from "@/store/hooks";
import purchaseOrderService from "@/services/api/purchaseOrderService";

const CreatePO = () => {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const handleBack = () => {
    if (activeStep == 0) {
      navigate(-1);
    }
    if (activeStep > 0) setActiveStep(activeStep - 1);
  };
  const purchaseInfo = useAppSelector(
    (state) => state.purchaseOrder.purchaseOrder
  );

  const renderStep = () => {
    switch (activeStep) {
      case 0:
        return (
          <PurchaseInformation
            activeStep={activeStep}
            setActiveStep={setActiveStep}
          />
        );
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
          <ReviewPO
            activeStep={activeStep}
            setActiveStep={setActiveStep}
            onSubmitEvent={sendPOHandler}
          />
        );
      default:
        return null;
    }
  };

  const sendPOHandler = async () => {
    console.log(purchaseInfo);
    const response = await purchaseOrderService.createPurchaseOrder(
      purchaseInfo
    );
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
