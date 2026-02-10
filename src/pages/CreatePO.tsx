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
import purchaseOrderService from "@/services/purchaseOrderService";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import POStepper3 from "@/components/createPO/POStepper3";
import { updateLoadingDetails } from "@/store/slices/LoadingSlice";
import commonService from "@/services/commonService";

const CreatePO = () => {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const dispatch = useAppDispatch();

  const handleBack = () => {
    if (activeStep == 0) {
      navigate("/po-history");
    }
    console.log(activeStep);
    if (activeStep > 0) setActiveStep(activeStep - 1);
  };
  const purchaseInfo = useAppSelector(
    (state) => state.purchaseOrder.purchaseOrder,
  );
  const isEdit = useAppSelector((state) => state.purchaseOrder.isEdit);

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
    if (isEdit) {
      await sendUpdatePOHandler();
    } else {
      await sendSavePOHandler();
    }
  };

  const sendUpdatePOHandler = async () => {
    console.log(purchaseInfo);
    const po = buildPurchaseOrderPayload(purchaseInfo);
    console.log(po);

    try {
      dispatch(updateLoadingDetails({ isLoading: true }));

      const response = await purchaseOrderService.updatePurchaseOrder(po);
      console.log("Create PO Response:", response);

      // ❌ Purchase Order already exists
      if (response?.statusCode === 400) {
        dispatch(
          updateErrorDetails({
            title: "Already Exists",
            displayError: "Purchase order already exists",
            success: false,
          }),
        );
        return;
      }

      // ❌ No requestId → normal failure
      if (!response?.requestId) {
        dispatch(
          updateErrorDetails({
            title: "Failed",
            displayError: "Failed to update purchase order",
            success: false,
          }),
        );
        return;
      }

      console.log(response);
      // ---------- Polling Function ----------
      const pollPOStatus = async (requestId) => {
        let attempts = 0;
        const maxAttempts = 10;

        return new Promise((resolve, reject) => {
          const interval = setInterval(async () => {
            attempts++;

            const statusRes = await commonService.checkEnquiryStatus(requestId);

            console.log("Polling PO Status:", attempts, statusRes);

            const poStatus = statusRes?.message;

            // ✅ SUCCESS
            if (poStatus === "SUCCESS") {
              clearInterval(interval);
              resolve(statusRes);
            }

            // ❌ FAILED
            if (poStatus === "FAILED") {
              clearInterval(interval);
              reject("Purchase order updating failed");
            }

            // ⏰ TIMEOUT
            if (attempts >= maxAttempts) {
              clearInterval(interval);
              reject(
                "Purchase order updating is taking longer than expected. Please check PO history later.",
              );
            }
          }, 2000); // poll every 2 seconds
        });
      };

      // ---------- Handle Async Creation ----------
      if (
        response.statusCode === 201 &&
        response?.data?.status === "UPDATION IN PROGRESS"
      ) {
        dispatch(
          updateErrorDetails({
            title: "In Progress",
            displayError: "Purchase order creation is in progress...",
            success: true,
          }),
        );

        await pollPOStatus(response.requestId);

        // FINAL SUCCESS
        dispatch(
          updateErrorDetails({
            title: "Success",
            displayError: "Purchase order updated successfully",
            success: true,
          }),
        );

        navigate("/po-history");
        return;
      }

      // ---------- Already Sent ----------
      if (response.statusCode === 400) {
        dispatch(
          updateErrorDetails({
            title: "Already Sent",
            displayError: "Purchase order already sent",
            success: false,
          }),
        );
        return;
      }

      // ---------- Fallback ----------
      dispatch(
        updateErrorDetails({
          title: "Failed",
          displayError: "Failed to update purchase order",
          success: false,
        }),
      );
    } catch (err) {
      dispatch(
        updateErrorDetails({
          title: "Error",
          displayError: err,
          success: false,
        }),
      );
    } finally {
      dispatch(updateLoadingDetails({ isLoading: false }));
    }
  };
  const sendSavePOHandler = async () => {
    const po = buildPurchaseOrderPayload(purchaseInfo);

    try {
      dispatch(updateLoadingDetails({ isLoading: true }));

      const response = await purchaseOrderService.createPurchaseOrder(po);
      console.log("Create PO Response:", response);

      // ❌ Purchase Order already exists
      if (response?.statusCode === 400) {
        dispatch(
          updateErrorDetails({
            title: "Already Exists",
            displayError: "Purchase order already exists",
            success: false,
          }),
        );
        return;
      }

      // ❌ No requestId → normal failure
      if (!response?.requestId) {
        dispatch(
          updateErrorDetails({
            title: "Failed",
            displayError: "Failed to create purchase order",
            success: false,
          }),
        );
        return;
      }

      // ---------- Polling Function ----------
      const pollPOStatus = async (requestId) => {
        let attempts = 0;
        const maxAttempts = 10;

        return new Promise((resolve, reject) => {
          const interval = setInterval(async () => {
            attempts++;

            const statusRes = await commonService.checkEnquiryStatus(requestId);

            console.log("Polling PO Status:", attempts, statusRes);

            const poStatus = statusRes?.message;

            // ✅ SUCCESS
            if (poStatus === "SUCCESS") {
              clearInterval(interval);
              resolve(statusRes);
            }

            // ❌ FAILED
            if (poStatus === "FAILED") {
              clearInterval(interval);
              reject("Purchase order creation failed");
            }

            // ⏰ TIMEOUT
            if (attempts >= maxAttempts) {
              clearInterval(interval);
              reject(
                "Purchase order creation is taking longer than expected. Please check PO history later.",
              );
            }
          }, 2000); // poll every 2 seconds
        });
      };

      // ---------- Handle Async Creation ----------
      if (
        response.statusCode === 201 &&
        response?.data?.status === "CREATION_IN_PROGRESS"
      ) {
        dispatch(
          updateErrorDetails({
            title: "In Progress",
            displayError: "Purchase order creation is in progress...",
            success: true,
          }),
        );

        await pollPOStatus(response.requestId);

        // FINAL SUCCESS
        dispatch(
          updateErrorDetails({
            title: "Success",
            displayError: "Purchase order created successfully",
            success: true,
          }),
        );

        navigate("/po-history");
        return;
      }

      // ---------- Already Sent ----------
      if (response.statusCode === 400) {
        dispatch(
          updateErrorDetails({
            title: "Already Sent",
            displayError: "Purchase order already sent",
            success: false,
          }),
        );
        return;
      }

      // ---------- Fallback ----------
      dispatch(
        updateErrorDetails({
          title: "Failed",
          displayError: "Failed to create purchase order",
          success: false,
        }),
      );
    } catch (err) {
      dispatch(
        updateErrorDetails({
          title: "Error",
          displayError: err,
          success: false,
        }),
      );
    } finally {
      dispatch(updateLoadingDetails({ isLoading: false }));
    }
  };

  function buildPurchaseOrderPayload(src) {
    console.log(src)
    return {
      buyerPONumber: src.buyerPONumber,
      orderDate: src.orderDate,
      deliveryDate: src.deliveryDate,
      subject: "Purchase Order",

      supplierDetails: {
        b2bId: src.supplierDetails?.b2bId,
        legalName: src.supplierDetails?.legalName,
      },

      buyerDetails: {
        b2bId: src.buyerDetails?.b2bId,
        tradeName: src.buyerDetails?.tradeName,
        legalName: src.buyerDetails?.legalName,
        placeOfSupply: src.buyerDetails?.placeOfSupply,
        address: src.buyerDetails?.address || {},
        contactNumber: {
          type: src.buyerDetails?.ContactNumber?.type,
          countryCode: src.buyerDetails?.ContactNumber?.countryCode,
          phoneNumber: src.buyerDetails?.ContactNumber?.phoneNumber,
        },
        email: src.buyerDetails?.email,
      },

      addressDetails:
        src.addressDetails?.map((addr) => ({
          addressType: addr.addressType,
          address: {
            type: addr.address?.type,
            addressLine1: addr.address?.addressLine1,
            addressLine2: addr.address?.addressLine2,
            city: addr.address?.city,
            state: addr.address?.state,
            country: addr.address?.country,
            pincode: addr.address?.pincode,
          },
        })) || [],

      itemLists:
        src.itemLists?.map((item, index) => ({
          serialno: index + 1,
          isService: item.isService,

          quantity: +Number(item.quantity).toFixed(2),
          unitPrice: +Number(item.unitPrice).toFixed(2),
          totalAmt: +Number(item.totalAmt).toFixed(2),

          itemCode: item.itemCode,
          productDescription: item.productDescription,
          hsnCode: item.hsnCode,
          orderLineReference: item.orderLineReference,
          productSerialNumber: item.productSerialNumber,
          barCode: item.barCode,
          unit: item.unit,
          // assessmentAmount:item.assessmentAmount,
          // itemValueDetails:item?.itemValueDetails,
          totalItemValue: Number(item.totalItemValue).toFixed(2),

          batchDetails: {
            expiryDate: item.batchDetails?.expiryDate,
            batchNumber: item.batchDetails?.batchNumber,
            batchWarrantyDate: item.batchDetails?.batchWarrantyDate,
          },
        })) || [],

      poValueDetails: {
        totalPOValue: Number(src.poValueDetails?.totalPOValue || 0),
        otherValues: [],
      },

      poInfos: src.poInfos || [],

      contractReferenceDetails: src.contractReferenceDetails || [],

      additionalDocumentDetails: src.additionalDocumentDetails || [],

      paymentMilestones: src.paymentMilestones || [],

      shippingTermsDetails: {
        terms: src.shippingTermsDetails?.terms,
        bearingParty: src.shippingTermsDetails?.bearingParty,
        charges: Number(src.shippingTermsDetails?.charges || 0),
      },

      batchDetails: {
        batchNumber: src.batchDetails?.batchNumber,
        expiryDate: src.batchDetails?.expiryDate,
        batchWarrantyDate: src.batchDetails?.batchWarrantyDate,
      },
    };
  }

  return (
    <PageLayout
      isBottom={false}
      title="Purchase Order"
      onBack={handleBack}
      isLogo={false}
    >
      <FormProvider>
        {/* <POStepper2 activeStep={activeStep} /> */}
        {activeStep != null && (
          <POStepper3 activeStep={activeStep + 1} totalSteps={4} />
        )}
        {renderStep()}
      </FormProvider>
    </PageLayout>
  );
};

export default CreatePO;
