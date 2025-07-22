import React, { useEffect, useState } from "react";
import PageLayout from "../components/PageLayout";
import { useNavigate } from "react-router-dom";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../components/ui/sheet";
import { Button } from "../components/ui/button";
import { Input } from "@/components/ui/input";
import { purchaseOrderService } from "@/services";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { SquareChevronUp, SquareChevronDown } from "lucide-react";
import { useAppDispatch } from "@/store/hooks";
import { patchPurchaseDetails, updateIsEdit } from "@/store/slices/purchaseOrderSlice";
import { useLocation } from "react-router-dom";

const PODetails = () => {
  const navigate = useNavigate();
  const dispatch=useAppDispatch();
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const location = useLocation();
  const purchaseOrderId = location.state;

  const [remark, setRemark] = useState("");
  const [buyerDetails, setBuyerDetails] = useState(null);
  const [purchaseInfo, setPurchaseInfo] = useState(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleCancel = () => {
    setIsSheetOpen(false);
  };

  const handleReviseCost = async () => {
    const location = JSON.parse(localStorage.getItem("location"));
    const payload = {
      geoCode: `${location.latitude},${location.longitude}`,
      buyerPONumber: purchaseInfo.buyerPONumber,
      buyerAction: "CANCEL",
      buyerRemarks: remark,
    };

    const response = await purchaseOrderService.cancelPurchaseOrder(payload);
    console.log(response);
    setIsSheetOpen(false);
  };

  useEffect(() => {
    getPurchaseDetails();
  }, []);

  const getPurchaseDetails = async () => {
    const response = await purchaseOrderService.getPurchaseOrderByPONumber(
      purchaseOrderId
    );
    setPurchaseInfo(response.data.purchaseOrder);
  };

  const sumOfOtherAmount = (item, otherAmount) => {
    const excludeTypes = ["DISCOUNT", "PRETAXVAL"];
    const totalTax = item.itemValueDetails.reduce((sum, item) => {
      if (!excludeTypes.includes(item.type)) {
        return sum + item.value;
      }
      return sum;
    }, 0);

    const discount = item.itemValueDetails.find(
      (item) => item.type == "DISCOUNT"
    ).value;
    const preTax = item.itemValueDetails.find(
      (item) => item.type == "PRETAXVAL"
    ).value;
    console.log(totalTax, discount, preTax);
    return (
      preTax +
      totalTax +
      parseFloat(otherAmount) -
      ((preTax + totalTax + parseFloat(otherAmount)) * discount) / 100
    );
  };

  const editPo = () => {
    dispatch(updateIsEdit(true))
    dispatch(patchPurchaseDetails(purchaseInfo))
    navigate("/create-po");
  };

  return (
    <PageLayout
      isBottom={false}
      title="View Purchase Order"
      onBack={() => navigate(-1)}
    >
      {purchaseInfo != null && (
        <div className="flex flex-col p-4 space-y-4">
          {/* Purchase Information */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-medium text-[var(--color-bharat-connect)]">
                Purchase Information
              </h2>
              <div className="flex justify-between items-center">
                <button onClick={editPo} className="text-[#09A0DC] text-sm font-bold mr-3">
                  Edit
                </button>
                <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                  <SheetTrigger asChild>
                    <button className="text-[var(--color-error)] text-sm font-bold">
                      Cancel
                    </button>
                  </SheetTrigger>
                  <SheetContent
                    side="bottom"
                    className="h-auto rounded-t-[16px]"
                  >
                    <SheetHeader className="text-center pb-4">
                      <SheetTitle className="text-left font-medium text-gray-700">
                        Are you sure want to cancel the PO?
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
                        className="bg-gray-200 text-[#979797] border-[#979797] hover:bg-gray-300  rounded-[12px] h-12 w-full"
                      >
                        Cancel
                      </Button>
                      <Button
                        onClick={handleReviseCost}
                        className="bg-[#09A0DC] text-white hover:bg-[#09A0DC]/90 rounded-[12px] h-12 w-full"
                      >
                        Save Changes
                      </Button>
                    </div>
                  </SheetContent>
                </Sheet>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">PO Number</p>
                <p className="font-medium">{purchaseInfo.buyerPONumber}</p>
              </div>
              {/* <div>
            <p className="text-sm text-gray-600">Product as a Service</p>
            <p className="font-medium">YES</p>
          </div> */}
              <div>
                <p className="text-sm text-gray-600">Order Date</p>
                <p className="font-medium">{purchaseInfo.orderDate}</p>
              </div>
            </div>
          </div>

          {/* Place of Supply */}
          <div className="">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Delivery Date</p>
                <p className="font-medium">{purchaseInfo?.deliveryDate ?? '-'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Place of Supply</p>
                <p className="font-medium">
                  {purchaseInfo.buyerDetails.placeOfSupply}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Address Type</p>
                <p className="font-medium">
                  {purchaseInfo.addressDetails?.[0]?.address?.type ?? " -"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Address Line 1</p>
                <p className="font-medium">
                  {purchaseInfo.addressDetails?.[0]?.address?.addressLine1 ?? " -"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Address Line 2</p>
                <p className="font-medium">
                  {purchaseInfo.addressDetails?.[0]?.address?.addressLine2 ?? " -"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">City</p>
                <p className="font-medium">
                  {purchaseInfo.addressDetails?.[0]?.address?.city ?? " -"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">State</p>
                <p className="font-medium">
                  {purchaseInfo.addressDetails?.[0]?.address?.state ?? " -"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Country</p>
                <p className="font-medium">
                  {purchaseInfo.addressDetails?.[0]?.address?.country ?? " -"}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">PIN Code</p>
                <p className="font-medium">
                  {purchaseInfo.addressDetails?.[0]?.address?.pincode ?? " -"}
                </p>
              </div>
            </div>
          </div>

          {/* Item Details */}
          <h3 className=" text-lg font-medium mb-2 text-[var(--color-bharat-connect)]">
            Item Details
          </h3>
          {purchaseInfo.itemLists.length > 0 &&
            purchaseInfo.itemLists.map((item, index) => {
              const isOpen = openIndex === index;

              return (
                <Collapsible
                  key={index}
                  open={isOpen}
                  onOpenChange={(open) => {
                    setOpenIndex(open ? index : null);
                  }}
                >
                  <CollapsibleTrigger className="w-full px-4 py-2 bg-gray-100 border rounded text-left font-medium">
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
                      <h3 className=" text-md font-medium mb-2 text-[var(--color-bharat-connect)]">
                        Item Details
                      </h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-600">
                            Product as a Service
                          </p>
                          <p className="font-medium">{item?.isService ?? "- "}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">
                            Order Line Reference
                          </p>
                          <p className="font-medium">
                            {item?.orderLineReference ?? "- "}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">
                            Product Serial Number
                          </p>
                          <p className="font-medium">
                            {item?.productSerialNumber ?? "- "}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Item Code</p>
                          <p className="font-medium">{item?.itemCode ?? "- "}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Description</p>
                          <p className="font-medium">
                            {item?.productDescription ?? "- "}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">HSN Code</p>
                          <p className="font-medium">{item?.hsnCode ?? "- "}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Bar Code</p>
                          <p className="font-medium">{item?.barCode ?? "- "}</p>
                        </div>
                      </div>

                      {/* Batch Details-1 */}
                      <div className="">
                        <h3 className=" text-md font-medium mb-2 text-[var(--color-bharat-connect)]">
                          Batch Details
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-gray-600">
                              Batch Number
                            </p>
                            <p className="font-medium">
                              {item?.batchDetails?.batchNumber ?? "- "}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Expiry Date</p>
                            <p className="font-medium">
                              {item?.batchDetails?.expiryDate ?? "- "}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">
                              Batch Warranty Date
                            </p>
                            <p className="font-medium">
                              {item?.batchDetails?.batchWarrantyDate ?? "- "}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Quantity Details-2 */}
                      <div className="">
                        <h3 className=" text-md font-medium mb-2 mt-2 text-[var(--color-bharat-connect)]">
                          Quantity Details
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-gray-600">Quantity</p>
                            <p className="font-medium">
                              {item?.quantity ?? "- "}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">
                              Free Quantity
                            </p>
                            <p className="font-medium">
                              {item?.freeQuantity ?? "- "}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Units</p>
                            <p className="font-medium">{item?.unit ?? "- "}</p>
                          </div>
                        </div>
                      </div>

                      {/* Item Pricing */}
                      <div className="">
                        <h3 className=" text-md font-medium mb-2 mt-2 text-[var(--color-bharat-connect)]">
                          Item Pricing
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-gray-600">
                              Price Per Unit
                            </p>
                            <p className="font-medium">
                              ₹ {item?.unitPrice ?? 0}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">
                              Total Amount
                            </p>
                            <p className="font-medium">
                              ₹ {item?.totalAmt ?? 0}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Additional Charges */}
                      <div className="">
                        <h3 className=" text-md font-medium mb-2 mt-2 text-[var(--color-bharat-connect)]">
                          Additional Charges
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                          {item.itemValueDetails.map((additional,index) => {
                            return (
                              <div key={index}>
                                {additional.type == "DISCOUNT" && (
                                  <div>
                                    <p className="text-sm text-gray-600">
                                      Discount
                                    </p>
                                    <p className="font-medium">
                                      {" "}
                                      {additional.value} %
                                    </p>
                                  </div>
                                )}
                                {additional.type == "PRETAXVAL" && (
                                  <div>
                                    <p className="text-sm text-gray-600">
                                      Pre-Tax
                                    </p>
                                    <p className="font-medium">
                                      ₹ {additional.value}
                                    </p>
                                  </div>
                                )}
                                {additional.type == "CGSTAMT" && (
                                  <div>
                                    <p className="text-sm text-gray-600">
                                      CGST Amount
                                    </p>
                                    <p className="font-medium">
                                      ₹ {additional.value}
                                    </p>
                                  </div>
                                )}
                                {additional.type == "SGSTAMT" && (
                                  <div>
                                    <p className="text-sm text-gray-600">
                                      SGST Amount
                                    </p>
                                    <p className="font-medium">
                                      ₹ {additional.value}
                                    </p>
                                  </div>
                                )}
                                {additional.type == "UGSTAMT" && (
                                  <div>
                                    <p className="text-sm text-gray-600">
                                      UGST Amount
                                    </p>
                                    <p className="font-medium">
                                      ₹ {additional.value}
                                    </p>
                                  </div>
                                )}
                                {additional.type == "IGSTAMT" && (
                                  <div>
                                    <p className="text-sm text-gray-600">
                                      IGST Amount
                                    </p>
                                    <p className="font-medium">
                                      ₹ {additional.value}
                                    </p>
                                  </div>
                                )}
                                {additional.type == "CESAMT" && (
                                  <div>
                                    <p className="text-sm text-gray-600">
                                      CESS Amount
                                    </p>
                                    <p className="font-medium">
                                      ₹ {additional.value}
                                    </p>
                                  </div>
                                )}
                                {additional.type == "CESNONADVLAMT" && (
                                  <div>
                                    <p className="text-sm text-gray-600">
                                      CESS Non-Advol Amount
                                    </p>
                                    <p className="font-medium">
                                      ₹ {additional.value}
                                    </p>
                                  </div>
                                )}
                                {additional.type == "STATECESAMT" && (
                                  <div>
                                    <p className="text-sm text-gray-600">
                                      STATE CESS Amount
                                    </p>
                                    <p className="font-medium">
                                      ₹ {additional.value}
                                    </p>
                                  </div>
                                )}
                                {additional.type == "STATECESNONADVLAMT" && (
                                  <div>
                                    <p className="text-sm text-gray-600">
                                      STATE CESS Non-Advol Amount
                                    </p>
                                    <p className="font-medium">
                                      ₹ {additional.value}
                                    </p>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Other Taxes */}
                      <div className="">
                        <h3 className=" text-lg font-medium mb-2 text-[var(--color-bharat-connect)]">
                          Other Taxes
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-gray-600">Tax Name</p>
                            <p className="font-medium">
                              {item.otherTaxes[0].name ?? 0}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Rate</p>
                            <p className="font-medium">
                              ₹ {item.otherTaxes[0].rate ?? 0}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Amount</p>
                            <p className="font-medium">
                              ₹ {item.otherTaxes[0].amount ?? 0}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">
                              Sum of Other Amount
                            </p>
                            <p className="font-medium text-lg pt-2 rounded-[5px] p-1 bg-[var(--color-bg-bharat-connect)]">
                              ₹{" "}
                              {sumOfOtherAmount(
                                item,
                                item.otherTaxes[0].amount
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CollapsibleContent>
                </Collapsible>
              );
            })}

          {/* Payment Milestone */}
          <div className="">
            <h3 className=" text-lg font-medium mb-2 text-[var(--color-bharat-connect)]">
              Payment Milestone
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Payment Date</p>
                <p className="font-medium">
                  {purchaseInfo.paymentMilestones?.[0]?.milestoneDate ?? "- "}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Due Amount</p>
                <p className="font-medium">
                  ₹ {purchaseInfo.paymentMilestones?.[0]?.dueAmount ?? 0}
                </p>
              </div>
            </div>
          </div>

          {/* Shipping Terms */}
          <div className="">
            <h3 className=" text-lg font-medium mb-2 text-[var(--color-bharat-connect)]">
              Shipping Terms
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Description</p>
                <p className="font-medium">
                  {purchaseInfo.shippingTermsDetails?.terms ?? "- "}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Bearing Party</p>
                <p className="font-medium">
                  {purchaseInfo.shippingTermsDetails?.bearingParty ?? "- "}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Charges</p>
                <p className="font-medium">
                  ₹ {purchaseInfo.shippingTermsDetails?.charges ?? 0}
                </p>
              </div>
            </div>
          </div>

          {/* Contract Reference Details */}
          <div className="">
            <h3 className=" text-lg font-medium mb-2 text-[var(--color-bharat-connect)]">
              Contract Reference Details
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Receipt Advice No.</p>
                <p className="font-medium">
                  {purchaseInfo.contractReferenceDetails?.[0]?.receiptAdviceNo ?? "- "}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Receipt Advice Date</p>
                <p className="font-medium">
                  {purchaseInfo.contractReferenceDetails?.[0]?.receiptAdviceDate ?? "- "}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Batch Reference No.</p>
                <p className="font-medium">
                  {purchaseInfo.contractReferenceDetails?.[0]?.batchReferenceNo ?? "- "}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Contact Reference No.</p>
                <p className="font-medium">
                  {purchaseInfo.contractReferenceDetails?.[0]?.contractReferenceNo ?? "- "}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Other Reference No.</p>
                <p className="font-medium">
                  {purchaseInfo.contractReferenceDetails?.[0]?.extraReferenceNo ?? "- "}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Project Reference No.</p>
                <p className="font-medium">
                  {purchaseInfo.contractReferenceDetails?.[0]?.projectReferenceNo ?? "- "}
                </p>
              </div>
            </div>
          </div>
          {/* Total Purchase Order Value */}
          <div className="mt-4 pt-4">
            <div className="">
              <p className="font-medium text-lg">Total Purchase Order Value</p>
              <p className="font-medium text-lg bg-[var(--color-bg-bharat-connect)] p-1 w-[90%] rounded-[5px] text-[var(--color-sec-bharat-connect)]">
                ₹ {(purchaseInfo.poValueDetails.totalPOValue.toFixed(2))}
              </p>
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
};

export default PODetails;
