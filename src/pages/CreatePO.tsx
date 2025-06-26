import { useState } from "react";
import PageLayout from "../components/PageLayout";
import PurchaseInformation from "../components/createPO/PurchaseInformation";
import { useNavigate } from "react-router-dom";
import PurchaseOthersDetails from "@/components/createPO/PurchaseOtherDetails";
import ReviewPO from "@/components/createPO/ReviewPO";
import { FormProvider } from "@/hooks/formContext";
import POStepper2 from "@/components/createPO/POStepper2";
import CombinedItemForm from "@/components/createPO/CombineItemForm";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import purchaseOrderService from "@/services/api/purchaseOrderService";
import { updateErrorDetails } from "@/store/slices/errorSlice";

const CreatePO = () => {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const dispatch = useAppDispatch();

  const handleBack = () => {
    if (activeStep == 0) {
      navigate(-1);
    }
    if (activeStep > 0) setActiveStep(activeStep - 1);
  };
  const purchaseInfo = useAppSelector(
    (state) => state.purchaseOrder.purchaseOrder
  );
   const isEdit = useAppSelector(
    (state) => state.purchaseOrder.isEdit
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
            isCompleted={isCompleted}
          />
        );
      default:
        return null;
    }
  };

  const sendPOHandler = async () => {
    if(isEdit){
      await sendUpdatePOHandler();
    }else{
      await sendSavePOHandler();
    }
  };

  const sendUpdatePOHandler = async () => {
    console.log(purchaseInfo);
    const response = await purchaseOrderService.updatePurchaseOrder(
      purchaseInfo.buyerPONumber,
      purchaseInfo
    );

    console.log(response);
    setIsCompleted(true);
    if (response.statusCode == 201) {
      dispatch(
        updateErrorDetails({
          title: "Success",
          displayError: "Purchase order created sucessfully",
          success: true,
        })
      );
      setIsCompleted(false);
    } else if (response.statusCode == 400) {
      console.log(response.statusCode);
      dispatch(
        updateErrorDetails({
          title: "Already Sent",
          displayError: "Purchase order already sent",
          success: false,
        })
      );
      setIsCompleted(false);
    } else {
      dispatch(
        updateErrorDetails({
          title: "Failed",
          displayError: "Failed to create purchase order",
          success: false,
        })
      );
    }
    setIsCompleted(false);
  };

  const sendSavePOHandler = async () => {
    console.log(purchaseInfo);
    const response = await purchaseOrderService.createPurchaseOrder(
      purchaseInfo
    );

    console.log(response);
    setIsCompleted(true);
    if (response.statusCode == 201) {
      dispatch(
        updateErrorDetails({
          title: "Success",
          displayError: "Purchase order created sucessfully",
          success: true,
        })
      );
      setIsCompleted(false);
    } else if (response.statusCode == 400) {
      console.log(response.statusCode);
      dispatch(
        updateErrorDetails({
          title: "Already Sent",
          displayError: "Purchase order already sent",
          success: false,
        })
      );
      setIsCompleted(false);
    } else {
      dispatch(
        updateErrorDetails({
          title: "Failed",
          displayError: "Failed to create purchase order",
          success: false,
        })
      );
    }
    setIsCompleted(false);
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
