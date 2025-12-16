import React, { useEffect, useState } from "react";
import PageLayout from "../components/PageLayout";
import { useNavigate } from "react-router-dom";
import { purchaseOrderService } from "@/services";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  SquareChevronUp,
  SquareChevronDown,
  CircleCheck,
  CircleAlert,
  CircleX,
} from "lucide-react";
import { useAppDispatch } from "@/store/hooks";
import {
  patchPurchaseDetails,
  updateIsEdit,
} from "@/store/slices/purchaseOrderSlice";
import { useLocation } from "react-router-dom";
import {
  CANCELLED_ICON,
  CIRCLE_CHECK,
  PO_DETAILS_BAG,
  SENT_ICON,
  WARNING_ICON,
} from "@/constants/images";
import BBPSNPSTFooter from "@/utils/BBPSNPSTFooter";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../components/ui/sheet";
import { Button } from "../components/ui/button";
import { Input } from "@/components/ui/input";
import { updateLoadingDetails } from "@/store/slices/LoadingSlice";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import commonService from "@/services/api/commonService";

const PODetails = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const location = useLocation();
  const purchaseOrderId = location.state;

  const [remark, setRemark] = useState("");
  const [buyerDetails, setBuyerDetails] = useState(null);
  const [purchaseInfo, setPurchaseInfo] = useState(null);
  const [openIndex, setOpenIndex] = useState(null);
  const [status, setStatus] = useState("");

  const handleCancel = () => {
    setIsSheetOpen(false);
  };
  const handleReviseCost = async () => {
    console.log(purchaseInfo);

    const payload = {
      buyerPONumber: purchaseInfo.buyerPONumber,
      buyerAction: "CANCEL",
      buyerRemarks: remark,
      buyerB2BId: purchaseInfo.buyerDetails.b2bId,
      supplierB2BId: purchaseInfo.supplierDetails.b2bId,
    };

    try {
      dispatch(updateLoadingDetails({ isLoading: true }));

      const response = await purchaseOrderService.cancelPurchaseOrder(payload);
      console.log("Cancel PO Response:", response);

      // ❌ Immediate failure
      if (!response?.requestId) {
        dispatch(
          updateErrorDetails({
            title: "Failed",
            displayError:
              response?.message || "Failed to cancel purchase order",
            success: false,
          })
        );
        return;
      }

      // ---------- Polling Function ----------
      const pollCancelStatus = (requestId) => {
        let attempts = 0;
        const maxAttempts = 10;

        return new Promise((resolve, reject) => {
          const interval = setInterval(async () => {
            try {
              attempts++;

              const statusRes = await commonService.checkEnquiryStatus(
                requestId
              );

              console.log("Polling Cancel Status:", attempts, statusRes);

              const status = statusRes?.message;

              // ✅ SUCCESS
              if (status === "SUCCESS") {
                clearInterval(interval);
                resolve(statusRes);
              }

              // ❌ FAILED
              else if (status === "FAILED") {
                clearInterval(interval);
                reject("Purchase order cancellation failed");
              }

              // ⏰ TIMEOUT
              else if (attempts >= maxAttempts) {
                clearInterval(interval);
                reject(
                  "Cancellation is taking longer than expected. Please check PO history later."
                );
              }
            } catch (err) {
              clearInterval(interval);
              reject("Error while checking cancellation status");
            }
          }, 2000);
        });
      };

      // ---------- Async Cancel In Progress ----------
      if (
        response.statusCode === 202 || // accepted / async
        response?.data?.status === "CANCELLATION_IN_PROGRESS"
      ) {
        dispatch(
          updateErrorDetails({
            title: "In Progress",
            displayError: "Purchase order cancellation is in progress...",
            success: true,
          })
        );

        await pollCancelStatus(response.requestId);

        // ✅ FINAL SUCCESS
        dispatch(
          updateErrorDetails({
            title: "Cancelled",
            displayError: "Purchase order cancelled successfully",
            success: true,
          })
        );

        setIsSheetOpen(false);
        navigate("/po-history");
        return;
      }

      // ---------- Fallback ----------
      dispatch(
        updateErrorDetails({
          title: "Failed",
          displayError: "Unexpected response while cancelling purchase order",
          success: false,
        })
      );
    } catch (err: any) {
      dispatch(
        updateErrorDetails({
          title: "Error",
          displayError:
            typeof err === "string"
              ? err
              : err?.message || "Something went wrong",
          success: false,
        })
      );
    } finally {
      dispatch(updateLoadingDetails({ isLoading: false }));
    }
  };

  useEffect(() => {
    getPurchaseDetails();
  }, []);

  const getPurchaseDetails = async () => {
    dispatch(updateLoadingDetails({ isLoading: true }));
    const response = await purchaseOrderService.getPurchaseOrderByPONumber(
      purchaseOrderId
    );
    console.log(response);
    setPurchaseInfo(response.data.purchaseOrder);
    setStatus(response.data.status);
    dispatch(updateLoadingDetails({ isLoading: false }));
  };

  // Function to calculate Sum of Other Amount for an item
  const calculateSumOfOtherAmount = (item) => {
    let preTaxAmount = 0;
    let totalTax = 0;

    // Extract Pre-Tax Amount
    const preTax = item.itemValueDetails?.find(
      (additional) => additional.type === "PRETAXVAL"
    );
    preTaxAmount = preTax ? Number(preTax.value) || 0 : 0;

    // Sum tax amounts from itemValueDetails
    const taxTypes = [
      "CGSTAMT",
      "SGSTAMT",
      "UGSTAMT",
      "IGSTAMT",
      "CESAMT",
      "CESNONADVLAMT",
      "STATECESAMT",
      "STATECESNONADVLAMT",
    ];
    const taxSum =
      item.itemValueDetails
        ?.filter((additional) => taxTypes.includes(additional.type))
        .reduce(
          (sum, additional) => sum + (Number(additional.value) || 0),
          0
        ) || 0;

    // Sum other taxes from otherTaxes array
    const otherTaxesSum =
      item.otherTaxes?.reduce(
        (sum, tax) => sum + (Number(tax.amount) || 0),
        0
      ) || 0;

    // Total Tax = sum of taxes from itemValueDetails + otherTaxes
    totalTax = taxSum + otherTaxesSum;

    // Sum of Other Amount = Pre-Tax Amount + Total Tax
    return (preTaxAmount + totalTax).toFixed(2);
  };

  const editPo = () => {
    dispatch(updateIsEdit(true));
    dispatch(patchPurchaseDetails(purchaseInfo));
    navigate("/create-po");
  };

  const getStatusIcon = (status): any => {
    console.log(status);
    switch (status) {
      case "ACTIVE":
      case "UPDATED":
      case "ACCEPTED":
      case "SUPPLIER_ACCEPTED":
        return { color: "#02AE47", Icon: CIRCLE_CHECK }; // green check

      case "SENT_TO_SUPPLIER":
        return { color: "#568EFF", Icon: SENT_ICON };

      case "CREATION_IN_PROGRESS":
      case "UPDATION_IN_PROGRESS":
      case "Under Review":
      case "CANCELLATION_IN_PROGRESS":
        return { color: "#ee9025", Icon: WARNING_ICON }; // orange alert

      case "CREATION_FAILED":
      case "UPDATION_FAILED":
      case "CANCEL_FAILED":
      case "CANCELLED":
      case "SUPPLIER_REJECTED":
        return { color: "#e02424", Icon: CANCELLED_ICON }; // red cross

      case "SUPPLIER_RETURNED":
        return { color: "#6b7280", Icon: CircleAlert }; // grey

      default:
        return { color: "#4B5563", Icon: CircleAlert }; // default grey alert
    }
  };

  return (
    <PageLayout
      isBottom={false}
      title="Purchase Order History"
      onBack={() => navigate(-1)}
    >
      {purchaseInfo != null && (
        <div className="flex relative flex-col p-4 space-y-4 bg-[#fff] m-4 pb-6 mb-[100px] rounded-[12px]">
          <div className="flex items-center gap-3 p-3 rounded-xl shadow-sm bg-white">
            {/* Left column — icon */}
            <div className="flex-shrink-0">
              <img
                src={PO_DETAILS_BAG}
                alt="Bharat Connect"
                className="h-20 w-20"
              />
            </div>

            {/* Right column — details */}
            <div className="flex flex-col">
              {/* Invoice number */}
              <div className="mb-2">
                <p className="text-sm text-[#042A2F]">PO Number</p>
                <p className="text-base">{purchaseInfo.buyerPONumber}</p>
              </div>

              {/* Status */}
              <div className="mb-2 flex justify-between gap-2">
                <p className="text-sm text-[#042A2F] ">Status</p>
                <div className="flex  items-center gap-1">
                  <img
                    className="h-4 w-4"
                    src={getStatusIcon(status).Icon}
                    alt="status"
                  />
                  <span
                    className=""
                    style={{
                      color: getStatusIcon(status).color,
                      fontSize: "15px",
                    }}
                  >
                    {status}
                  </span>
                </div>
              </div>

              {/* Edit and cancel */}
              {status == "SENT_TO_SUPPLIER" && (
                <div className="flex justify-around items-center mt-4 mb-2 w-[100%]">
                  <button
                    onClick={editPo}
                    className="font-medium text-[#175A60]"
                  >
                    Edit
                  </button>
                  <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                    <SheetTrigger asChild>
                      <div className="font-medium text-[#175A60]">Cancel</div>
                    </SheetTrigger>
                    <SheetContent
                      side="bottom"
                      className="h-auto rounded-t-[16px]"
                    >
                      <SheetHeader className="text-center pb-4">
                        <SheetTitle className="text-left font-medium text-gray-700">
                          Are you sure want to cancel the PO? if yes please
                          enter the reason for cancellation.
                        </SheetTitle>
                      </SheetHeader>
                      <Input
                        className="bg-[#F3F3F3] h-[100px] rounded-[12px] mb-4 text-[#222]"
                        value={remark}
                        onChange={(e) => setRemark(e.target.value)}
                      />
                      <div className="flex flex-row gap-3 pb-6">
                        <Button
                          onClick={handleCancel}
                          variant="outline"
                          className="bg-gray-200 text-[#175A60] border-[#175A60] hover:bg-gray-300  rounded-[12px] h-12 w-full"
                        >
                          Cancel
                        </Button>
                        <Button
                          onClick={handleReviseCost}
                          className="bg-[#175A60] text-white hover:bg-[#175A60]/90 rounded-[12px] h-12 w-full"
                        >
                          Save Changes
                        </Button>
                      </div>
                    </SheetContent>
                  </Sheet>
                </div>
              )}
            </div>
          </div>

          {/* Purchase Information */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg  text-[var(--color-bharat-connect)]">
                Purchase Information
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">PO Number</p>
                <p className="">{purchaseInfo.buyerPONumber}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Order Date</p>
                <p className="">{purchaseInfo.orderDate}</p>
              </div>
            </div>
          </div>

          {/* Place of Supply */}
          <div className="">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Delivery Date</p>
                <p className="">{purchaseInfo?.deliveryDate ?? "-"}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Place of Supply</p>
                <p className="">{purchaseInfo.buyerDetails.placeOfSupply}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Address Type</p>
                <p className="">
                  {purchaseInfo.buyerDetails?.address?.type || " -"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Address Line 1</p>
                <p className="">
                  {purchaseInfo.buyerDetails?.address?.addressLine1 || " -"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Address Line 2</p>
                <p className="">
                  {purchaseInfo.buyerDetails?.address?.addressLine2 || " -"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">City</p>
                <p className="">
                  {purchaseInfo.buyerDetails?.address?.city || " -"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">State</p>
                <p className="">
                  {purchaseInfo.buyerDetails?.address?.state || " -"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Country</p>
                <p className="">
                  {purchaseInfo.buyerDetails?.address?.country || " -"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">PIN Code</p>
                <p className="">
                  {purchaseInfo.buyerDetails?.address?.pincode || " -"}
                </p>
              </div>
            </div>
          </div>

          {/* Item Details */}
          <h3 className="text-lg  mb-2 text-[var(--color-bharat-connect)]">
            Item Details
          </h3>
          {purchaseInfo?.itemLists?.length > 0 &&
            purchaseInfo.itemLists.map((item, index) => {
              const isOpen = openIndex === index;
              const sumOfOtherAmount = calculateSumOfOtherAmount(item);

              return (
                <Collapsible
                  key={index}
                  open={isOpen}
                  onOpenChange={(open) => {
                    setOpenIndex(open ? index : null);
                  }}
                >
                  <CollapsibleTrigger className="w-full px-4 py-2 bg-gray-100 border rounded text-left ">
                    <div className="flex w-full justify-between items-center gap-2">
                      <div>Item {index + 1}</div>
                      {isOpen ? (
                        <SquareChevronDown className="text-[var(--color-bharat-connect)]" />
                      ) : (
                        <SquareChevronUp className="text-[var(--color-bharat-connect)]" />
                      )}
                    </div>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="p-4 border border-t-0 bg-white">
                    <div className="" key={index}>
                      {/* Item Details-1 */}
                      <h3 className="text-md  mb-2 text-[var(--color-bharat-connect)]">
                        Item Details
                      </h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-600">
                            Product as a Service
                          </p>
                          <p className="">{item?.isService ?? "- "}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">
                            Order Line Reference
                          </p>
                          <p className="">{item?.orderLineReference ?? "- "}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">
                            Product Serial Number
                          </p>
                          <p className="">
                            {item?.productSerialNumber ?? "- "}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Item Code</p>
                          <p className="">{item?.itemCode ?? "- "}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Description</p>
                          <p className="">{item?.productDescription ?? "- "}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">HSN Code</p>
                          <p className="">{item?.hsnCode ?? "- "}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Bar Code</p>
                          <p className="">{item?.barCode ?? "- "}</p>
                        </div>
                      </div>

                      {/* Batch Details-1 */}
                      <div className="">
                        <h3 className="text-md  mb-2 text-[var(--color-bharat-connect)]">
                          Batch Details
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-gray-600">
                              Batch Number
                            </p>
                            <p className="">
                              {item?.batchDetails?.batchNumber ?? "- "}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Expiry Date</p>
                            <p className="">
                              {item?.batchDetails?.expiryDate ?? "- "}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">
                              Batch Warranty Date
                            </p>
                            <p className="">
                              {item?.batchDetails?.batchWarrantyDate ?? "- "}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Quantity Details-2 */}
                      <div className="">
                        <h3 className="text-md  mb-2 mt-2 text-[var(--color-bharat-connect)]">
                          Quantity Details
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-gray-600">Quantity</p>
                            <p className="">{item?.quantity ?? "- "}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">
                              Free Quantity
                            </p>
                            <p className="">{item?.freeQuantity ?? "- "}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Units</p>
                            <p className="">{item?.unit ?? "- "}</p>
                          </div>
                        </div>
                      </div>

                      {/* Item Pricing */}
                      <div className="">
                        <h3 className="text-md  mb-2 mt-2 text-[var(--color-bharat-connect)]">
                          Item Pricing
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-gray-600">
                              Price Per Unit
                            </p>
                            <p className="">₹ {item?.unitPrice ?? 0}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">
                              Total Amount
                            </p>
                            <p className="">₹ {item?.totalAmt ?? 0}</p>
                          </div>
                        </div>
                      </div>

                      {/* Additional Charges */}
                      <div className="">
                        <h3 className="text-md  mb-2 mt-2 text-[var(--color-bharat-connect)]">
                          Additional Charges
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                          {item?.itemValueDetails?.length > 0 &&
                            item.itemValueDetails.map((additional, index) => {
                              return (
                                <div key={index}>
                                  {additional.type === "DISCOUNT" && (
                                    <div>
                                      <p className="text-sm text-gray-600">
                                        Discount
                                      </p>
                                      <p className="">{additional.value} %</p>
                                    </div>
                                  )}
                                  {additional.type === "PRETAXVAL" && (
                                    <div>
                                      <p className="text-sm text-gray-600">
                                        Pre-Tax
                                      </p>
                                      <p className="">₹ {additional.value}</p>
                                    </div>
                                  )}
                                  {additional.type === "CGSTAMT" && (
                                    <div>
                                      <p className="text-sm text-gray-600">
                                        CGST Amount
                                      </p>
                                      <p className="">₹ {additional.value}</p>
                                    </div>
                                  )}
                                  {additional.type === "SGSTAMT" && (
                                    <div>
                                      <p className="text-sm text-gray-600">
                                        SGST Amount
                                      </p>
                                      <p className="">₹ {additional.value}</p>
                                    </div>
                                  )}
                                  {additional.type === "UGSTAMT" && (
                                    <div>
                                      <p className="text-sm text-gray-600">
                                        UGST Amount
                                      </p>
                                      <p className="">₹ {additional.value}</p>
                                    </div>
                                  )}
                                  {additional.type === "IGSTAMT" && (
                                    <div>
                                      <p className="text-sm text-gray-600">
                                        IGST Amount
                                      </p>
                                      <p className="">₹ {additional.value}</p>
                                    </div>
                                  )}
                                  {additional.type === "CESAMT" && (
                                    <div>
                                      <p className="text-sm text-gray-600">
                                        CESS Amount
                                      </p>
                                      <p className="">₹ {additional.value}</p>
                                    </div>
                                  )}
                                  {additional.type === "CESNONADVLAMT" && (
                                    <div>
                                      <p className="text-sm text-gray-600">
                                        CESS Non-Advol Amount
                                      </p>
                                      <p className="">₹ {additional.value}</p>
                                    </div>
                                  )}
                                  {additional.type === "STATECESAMT" && (
                                    <div>
                                      <p className="text-sm text-gray-600">
                                        STATE CESS Amount
                                      </p>
                                      <p className="">₹ {additional.value}</p>
                                    </div>
                                  )}
                                  {additional.type === "STATECESNONADVLAMT" && (
                                    <div>
                                      <p className="text-sm text-gray-600">
                                        STATE CESS Non-Advol Amount
                                      </p>
                                      <p className="">₹ {additional.value}</p>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                        </div>
                      </div>

                      {/* Other Taxes */}
                      <div className="">
                        <h3 className="text-lg  mb-2 text-[var(--color-bharat-connect)]">
                          Other Taxes
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                          {item?.otherTaxes?.length > 0 &&
                            item.otherTaxes.map((tax, idx) => (
                              <React.Fragment
                                key={`${tax.name ?? "tax"}-${idx}`}
                              >
                                <div>
                                  <p className="text-sm text-gray-600">
                                    Tax Name
                                  </p>
                                  <p className="">{tax.name || " - "}</p>
                                </div>
                                <div>
                                  <p className="text-sm text-gray-600">Rate</p>
                                  <p className="">{tax.rate || "- "}</p>
                                </div>
                                <div>
                                  <p className="text-sm text-gray-600">
                                    Amount
                                  </p>
                                  <p className="">₹ {tax.amount || 0}</p>
                                </div>
                                <div>
                                  <p className="text-sm text-gray-600">
                                    Sum of Other Amount
                                  </p>
                                  <p className=" text-lg pt-2 rounded-[5px] p-1 bg-[var(--color-bg-bharat-connect)]">
                                    ₹ {sumOfOtherAmount}
                                  </p>
                                </div>
                              </React.Fragment>
                            ))}
                        </div>
                      </div>
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              );
            })}

          {/* Payment Milestone */}
          <div className="">
            <h3 className="text-lg  mb-2 text-[var(--color-bharat-connect)]">
              Payment Milestone
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Payment Date</p>
                <p className="">
                  {purchaseInfo.paymentMilestones?.[0]?.milestoneDate ?? "- "}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Due Amount</p>
                <p className="">
                  ₹ {purchaseInfo.paymentMilestones?.[0]?.dueAmount ?? 0}
                </p>
              </div>
            </div>
          </div>

          {/* Shipping Terms */}
          <div className="">
            <h3 className="text-lg  mb-2 text-[var(--color-bharat-connect)]">
              Shipping Terms
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Description</p>
                <p className="">
                  {purchaseInfo.shippingTermsDetails?.terms ?? "- "}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Bearing Party</p>
                <p className="">
                  {purchaseInfo.shippingTermsDetails?.bearingParty ?? "- "}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Charges</p>
                <p className="">
                  ₹ {purchaseInfo.shippingTermsDetails?.charges ?? 0}
                </p>
              </div>
            </div>
          </div>

          {/* Contract Reference Details */}
          <div className="">
            <h3 className="text-lg  mb-2 text-[var(--color-bharat-connect)]">
              Contract Reference Details
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Receipt Advice No.</p>
                <p className="">
                  {purchaseInfo.contractReferenceDetails?.[0]
                    ?.receiptAdviceNo ?? "- "}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Receipt Advice Date</p>
                <p className="">
                  {purchaseInfo.contractReferenceDetails?.[0]
                    ?.receiptAdviceDate ?? "- "}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Batch Reference No.</p>
                <p className="">
                  {purchaseInfo.contractReferenceDetails?.[0]
                    ?.batchReferenceNo ?? "- "}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Contact Reference No.</p>
                <p className="">
                  {purchaseInfo.contractReferenceDetails?.[0]
                    ?.contractReferenceNo ?? "- "}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Other Reference No.</p>
                <p className="">
                  {purchaseInfo.contractReferenceDetails?.[0]
                    ?.extraReferenceNo ?? "- "}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Project Reference No.</p>
                <p className="">
                  {purchaseInfo.contractReferenceDetails?.[0]
                    ?.projectReferenceNo ?? "- "}
                </p>
              </div>
            </div>
          </div>

          {/* Total Purchase Order Value */}
          <div className="mt-4 p-4 absolute flex justify-between items-center bottom-[-40px] rounded-[18px] left-0 bg-[#515151] w-full">
            <p className=" text-md text-[#fff]">Total Purchase Order Value</p>
            <p className=" text-lg text-[#2CD1D5]">
              ₹ {purchaseInfo.poValueDetails.totalPOValue.toFixed(2)}
            </p>
          </div>
          <BBPSNPSTFooter />
        </div>
      )}
    </PageLayout>
  );
};

export default PODetails;
