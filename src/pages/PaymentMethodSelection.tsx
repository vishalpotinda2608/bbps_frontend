import PageLayout from "@/components/PageLayout";
import paymentService from "@/services/paymentService";
import { useQuery } from "@tanstack/react-query";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle, Wifi, Battery, Signal } from "lucide-react";
import { Button } from "@/components/ui/button";
import PaymentMethodSelectionSkeleton from "@/components/payment/PaymentMethodSelectionSkeleton";
import { useState } from "react";
import PaymentMethodSelectionDrawer from "@/components/payment/PaymentMethodSelectionDrawer";
import { ValidatedInput } from "@/components/ui/validated-input";
import { ALPHANUMERIC_REGEX } from "@/constants/regex";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerClose,
  DrawerTitle,
} from "@/components/ui/drawer";
import DownCaretIcon from "@/components/ui/down-caret";
import {
  PAYMENT_METHOD_OPTIONS,
  PAYMENT_METHOD_OPTIONS_TO_BE_SEND_TO_BACKEND,
} from "@/constants/payment";
import { CALENDER } from "@/constants/images";
import CalendarModal from "@/components/ui/CalenderModel";
import { useAppDispatch } from "@/store/hooks";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import { updateLoadingDetails } from "@/store/slices/LoadingSlice";
import { isMockMode } from "@/mock";
import BBPSNPSTFooter from "@/utils/BBPSNPSTFooter";

const REQUIRED_FIELDS_OFF_PAYMENT_NO_CASH = [
  "dueDate",
  "paymentMethod",
  "paymentReferenceNumber",
];

const REQUIRED_FIELDS_OFF_PAYMENT_CASH = ["dueDate", "paymentMethod"];

const PaymentMethodSelection = () => {
  const locationState = useLocation().state || {};
  const {
    paymentAmount: statePaymentAmount,
    assessmentValue,
    supplierId: stateSupplierId,
    createdOn: stateCreatedOn,
    buyerId: stateBuyerId,
    invoiceStatus: stateInvoiceStatus,
  } = locationState;

  const navigate = useNavigate();
  const { invoiceNumber } = useParams();
  const buyerIdFromStorage =
    typeof window !== "undefined" ? window.localStorage.getItem("B2B") : null;
  const buyerId = stateBuyerId || buyerIdFromStorage || "";

  const { data, isPending } = useQuery({
    queryKey: ["payment" + invoiceNumber, buyerId],
    queryFn: ({ signal }) =>
      paymentService.getInvoiceDetails(invoiceNumber, buyerId),
    enabled: !!invoiceNumber,
  });

  const detail = data?.data || {};
  const paymentAmount =
    statePaymentAmount ?? detail.paymentAmount ?? detail.assessmentValue ?? 0;
  const createdOn =
    stateCreatedOn || detail.createdOn || detail.creationDate || "";
  const supplierId = stateSupplierId || detail.supplierId || "";
  const invoiceStatus =
    stateInvoiceStatus || detail.invoiceStatus || "Accepted";
  const [payNowDrawerState, setPayNowDrawerState] = useState(false);
  const [isNextClicked, setIsNextClicked] = useState(false);
  // const [paymentMethod, setPaymentMethod] = useState(null);
  const [paymentMethodDrawer, setPaymentMethodDrawer] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(
    isMockMode ? "Off Payment" : null,
  );
  const [error, setError] = useState(
    isMockMode ? [] : REQUIRED_FIELDS_OFF_PAYMENT_NO_CASH,
  );
  const [formValu, setFormValu] = useState({
    dueDate: isMockMode ? "07-12-2026" : null,
    paymentMethod: isMockMode ? "Bank Transfer" : null,
    paymentReferenceNumber: isMockMode ? "UTRDEMO1001" : null,
  });
  const [showCalander, setShowCalander] = useState(false);
  const dispatch = useAppDispatch();
  const location = useLocation();
  // const [date,SetDate] = useState(null)

  const payNowHandler = () => {
    setPayNowDrawerState((preValu) => !preValu);
  };

  const changePayNowDrawerState = () => {
    setPayNowDrawerState((preValu) => !preValu);
  };

  const handleNext = () => {
    if (selectedPaymentMethod === "On Payment") {
      setPayNowDrawerState(false);
      navigate("/payment/online", {
        state: {
          paymentAmount,
          invoiceNumber: detail.invoiceNumber || invoiceNumber,
          supplierName: detail.supplierName || "Supplier",
          supplierId,
          supplierVpa:
            detail.supplierVpa ||
            detail.businessVpa ||
            detail.vpa ||
            "",
          buyerId,
          createdOn,
          invoiceStatus,
        },
      });
      return;
    }

    if (selectedPaymentMethod === "Off Payment") {
      setIsNextClicked(true);
      setPayNowDrawerState(false);
      return;
    }

    dispatch(
      updateErrorDetails({
        title: "Error",
        displayError: "Please select a payment method to proceed",
        success: false,
      }),
    );
    setPayNowDrawerState(false);
  };

  const handleDateSelect = (date: Date) => {
    if (date != null) {
      setError((preValu) => preValu.filter((valu) => valu != "dueDate"));
    } else {
      setError((prevVal) => [...prevVal, "dueDate"]);
    }
    console.log("------------------- The errors are", error);

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    setFormValu((preValu) => ({
      ...preValu,
      dueDate: `${year}-${month}-${day}`,
    }));
  };

  const handleInputChange = (fieldName: string, valu: string) => {
    if (valu == null || valu == "" || valu == " ") {
      if (!error.find((val) => val == fieldName)) {
        setError((prevVal) => [...prevVal, fieldName]);
      }
    }
    if (valu != null) {
      setError((preValu) => preValu.filter((valu) => valu != fieldName));
    }
  };

  const handleClear = () => {
    console.log("---------------------------------- formValu", formValu);
    setFormValu({
      dueDate: null,
      paymentMethod: null,
      paymentReferenceNumber: null,
    });
  };

  const setFormData = (fieldName: string, valu: string) => {
    if (valu == "Cash") {
      setFormValu((preValu) => ({
        ...preValu,
        paymentReferenceNumber: null,
      }));
      setError((preValu) =>
        preValu.filter((valu) => valu != "paymentReferenceNumber"),
      );
    }

    if (formValu.paymentMethod == "Cash" && valu != "Cash") {
      setError((preValu) => [...preValu, "paymentReferenceNumber"]);
    }

    setFormValu((preValu) => ({ ...preValu, [fieldName]: valu }));
  };

  const isError = (fieldName: string) => {
    if (!error.find((val) => val == fieldName)) {
      setError((prevVal) => [...prevVal, fieldName]);
    }
  };

  const removError = (fileName: string) => {
    if (error.find((val) => val == fileName)) {
      setError((preVal) => preVal.filter((val) => val != fileName));
    }
  };

  const recordPayment = async () => {
    let paymentResponse;
    let isSuccess;
    try {
      dispatch(updateLoadingDetails({ isLoading: true }));

      const paymentObj = {
        invoiceId: invoiceNumber,
        buyerId: buyerId,
        supplierId: supplierId,
        paymentMethod:
          PAYMENT_METHOD_OPTIONS_TO_BE_SEND_TO_BACKEND[formValu.paymentMethod],
        utr: formValu.paymentReferenceNumber,
        paymentDate: formValu.dueDate,
        amount: {
          netPaidAmount: paymentAmount,
          netAdjustmentAmount: paymentAmount,
          totalAmount: paymentAmount,
          currency: "INR",
        },
      };

      const response = await paymentService.recordPayment(paymentObj);

      console.log(response);

      if (response.statusCode == 201) {
        paymentResponse = "";
        isSuccess = true;
        dispatch(
          updateErrorDetails({
            title: "Success",
            displayError: "Payment is recorded Successfully",
            success: true,
          }),
        );
        navigate("/payment/confirmation", {
          state: {
            supplierName: detail.supplierName,
            amountPaid: Number(paymentAmount || 0).toFixed(2),
            transactionId: response.requestId,
            invoiceNumber: detail.invoiceNumber || invoiceNumber,
            utrNumber: response.data.utr,
            paymentMethod: formValu.paymentMethod,
            paymentResponse: response.message,
            creationDate: createdOn,
            isSuccess: isSuccess,
          },
        });
      }

      if (response.statusCode == 400) {
        dispatch(
          updateErrorDetails({
            title: "Failed",
            displayError: response.message,
            success: false,
          }),
        );
      }

      dispatch(updateLoadingDetails({ isLoading: false }));
    } catch (error) {
      paymentResponse = error.message;
      isSuccess = false;
      dispatch(
        updateErrorDetails({
          title: "Failed",
          displayError: error.message,
          success: false,
        }),
      );

      dispatch(updateLoadingDetails({ isLoading: false }));
    } finally {
      dispatch(updateLoadingDetails({ isLoading: false }));
    }
  };

  const navBack = () => {
    console.log(invoiceNumber);
    navigate("/invoice-details", {
      state: { invoiceId: invoiceNumber, type: invoiceStatus },
    });
  };

  const handlerPaymentMode = (mode: string) => {
    setSelectedPaymentMethod(mode);
  };

  return (
    <PageLayout
      title="Payment"
      isBottom={false}
      onBack={navBack}
      isLogo={false}
    >
      <PaymentMethodSelectionDrawer
        drawerState={payNowDrawerState}
        selectedPaymentMethod={selectedPaymentMethod}
        setSelectedPaymentMethod={handlerPaymentMode}
        onOpenChange={changePayNowDrawerState}
        handleNext={handleNext}
      />
      <CalendarModal
        isOpenModel={showCalander}
        closeModal={() => setShowCalander(false)}
        onDateSelect={handleDateSelect}
      />
      {isPending ? (
        <PaymentMethodSelectionSkeleton />
      ) : (
        <div className="px-6 py-4 bg-[#fff] m-4 mb-32 rounded-[12px]">
          {/* Company Name */}
          <div className="text-center mb-2">
            <h2 className="text-lg font-medium text-gray-900">
              {detail.supplierName || "Supplier"}
            </h2>
          </div>

          {/* Amount Section */}
          <div className="text-center mb-2">
            <p className="text-gray-600 text-sm mb-2">Total Amount</p>
            <div className="text-3xl font-bold text-black">
              ₹ {Number(paymentAmount || 0).toFixed(2)} /-
            </div>
          </div>

          {/* Details Section */}
          <h2 className="mb-2">Details</h2>
          <div className="space-y-4 mb-8">
            <div className="flex justify-between">
              <span className="text-gray-600">Purchase Order Status</span>
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                <span className="text-green-500 font-medium">
                  {invoiceStatus || detail.invoiceStatus || "-"}
                </span>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-600">PO Number</span>
              <span className="text-black font-medium">
                {detail.poNumber || "-"}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-600"> Creation Date</span>
              <span className="text-black font-medium">
                {createdOn
                  ? (() => {
                      const d = new Date(createdOn);
                      return Number.isNaN(d.getTime())
                        ? createdOn
                        : d.toISOString().slice(0, 10);
                    })()
                  : "-"}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-600">PO Date</span>
              <span className="text-black font-medium">
                {detail.poDate || "-"}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-600">Payment Due Date</span>
              <span className="text-black font-medium">
                {detail.dueDate || detail.paymentDueDate || "-"}
              </span>
            </div>
          </div>
          {isNextClicked ? (
            selectedPaymentMethod == "Off Payment" ? (
              <div>
                {/* <h2 className="text-black font-semibold text-base mb-3">
                  Record off Platform Payment
                </h2>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 text-sm">Amount Payable</span>
                  <span className="text-black font-medium text-sm">
                    ₹ {Number(paymentAmount).toFixed(2)}
                  </span>
                </div> */}

                <div className="mt-3">
                  <label className="block mb-1 text-[15px] font-semibold ">
                    Payment Date
                    <span className="text-[#ea384c] ml-1">*</span>
                  </label>
                  <Button
                    className={`bg-[#F3F3F3] text-[#222] hover:bg-[#F3F3F3] text-base border-none w-full ${
                      formValu.dueDate ?? "text-[#8E9196]"
                    }`}
                    onClick={() => setShowCalander((preValu) => !preValu)}
                  >
                    <div className="flex justify-between w-full">
                      <div>
                        <p>
                          {formValu.dueDate
                            ? formValu.dueDate
                            : "Select Payment Date"}
                        </p>
                      </div>
                      <div>
                        <img
                          src={CALENDER}
                          className="h-5 w-5 text-[#09A0DC]"
                        />
                      </div>
                    </div>
                  </Button>
                </div>

                <div className="mt-3">
                  <label className="block mb-1 text-[15px] font-semibold ">
                    Payment Method
                    <span className="text-[#ea384c] ml-1">*</span>
                  </label>
                  <Drawer
                    open={paymentMethodDrawer}
                    onOpenChange={setPaymentMethodDrawer}
                  >
                    <DrawerTrigger asChild>
                      <button
                        type="button"
                        className="bg-[#F3F3F3] w-full rounded-[12px] text-[#222] text-base border-none px-3 py-3 flex justify-between items-center"
                        onClick={() => setPaymentMethodDrawer(true)}
                      >
                        <span
                          className={
                            formValu.paymentMethod ? "" : "text-[#8E9196]"
                          }
                        >
                          {/* {getStateLabel(selectedState) || "Select State"} */}
                          {formValu.paymentMethod || "Select Payment Method"}
                        </span>
                        <DownCaretIcon />
                      </button>
                    </DrawerTrigger>
                    <DrawerContent className="max-h-[90vh] pb-4">
                      <DrawerTitle></DrawerTitle>
                      <h3 className="text-lg text-[#222] font-semibold px-2">
                        Select Payment Method
                      </h3>
                      <div className="flex flex-col divide-y max-h-[70vh]  overflow-y-auto">
                        {PAYMENT_METHOD_OPTIONS.map((option) => (
                          <DrawerClose asChild key={option}>
                            <button
                              type="button"
                              className="w-full text-left px-5 py-3 text-base text-[#222] bg-transparent hover:bg-[#f3f3f3] flex items-center justify-between"
                              onClick={() => {
                                setFormData("paymentMethod", option);
                                setPaymentMethodDrawer(false);
                                handleInputChange("paymentMethod", option);
                              }}
                            >
                              <span>{option}</span>
                              {formValu.paymentMethod === option && (
                                <svg
                                  width="28"
                                  height="28"
                                  className="text-[#09A0DC]"
                                  viewBox="0 0 28 28"
                                  fill="none"
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <circle
                                    cx="14"
                                    cy="14"
                                    r="9"
                                    fill="#09A0DC"
                                  />
                                  <path
                                    d="M11.5 14.5L13.3 16.3L16.5 13"
                                    stroke="white"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              )}
                            </button>
                          </DrawerClose>
                        ))}
                      </div>
                    </DrawerContent>
                  </Drawer>
                </div>
                {formValu.paymentMethod != "Cash" ? (
                  <div className="mt-3">
                    <label className="block mb-1 text-[15px] font-semibold ">
                      Payment Reference Number
                      <span className="text-[#ea384c] ml-1">*</span>
                    </label>
                    <ValidatedInput
                      className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                      placeholder="Payment Reference Number"
                      value={formValu.paymentReferenceNumber || ""}
                      name="paymentReferenceNumber"
                      onChange={(e) =>
                        setFormData("paymentReferenceNumber", e.target.value)
                      }
                      pattern={ALPHANUMERIC_REGEX}
                      required
                      errorMessages={{
                        required: "Payment Reference Number Is Required",
                        pattern:
                          "Please Enter A Valid Payment Reference Number",
                      }}
                      errorClassName="border-red-500"
                      addError={isError}
                      removErr={removError}
                    />
                  </div>
                ) : null}
                <div className="flex z-50 fixed bottom-[45px] left-0 right-0 gap-4 px-5 py-2 self-center bg-[#79D0B7] justify-center w-full">
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    className="flex-1 text-[#0E7077] border-[#0E7077] bg-transparent hover:bg-transparent"
                    onClick={handleClear}
                  >
                    Clear Form
                  </Button>
                  <Button
                    type="button"
                    size="lg"
                    className="flex-1 bg-[#0E7077] hover:bg-[#0E7077] text-white font-semibold"
                    disabled={error.length > 0}
                    onClick={recordPayment}
                  >
                    Record Payment
                  </Button>
                </div>
                <BBPSNPSTFooter />
              </div>
            ) : null
          ) : null}
          {(!isNextClicked || selectedPaymentMethod !== "Off Payment") && (
            <>
              <div className="flex z-50 pb-2 fixed bottom-[45px] left-0 right-0 self-center bg-[#79D0B7] justify-center w-full">
                <Button
                  type="button"
                  className="bg-[#0E7077] hover:bg-[#0E7077] text-white w-[90%] mt-4 py-6 rounded-[8px] font-semibold"
                  onClick={payNowHandler}
                >
                  Pay Now: {Number(paymentAmount || 0).toFixed(2)}
                </Button>
              </div>
              <BBPSNPSTFooter />
            </>
          )}
        </div>
      )}
    </PageLayout>
  );
};

export default PaymentMethodSelection;
