import { useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

import { useState } from "react";
const ReviewPO = ({
  activeStep,
  setActiveStep,
}: {
  activeStep: number;
  setActiveStep: (step: number) => void;
}) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const purchaseInfo = useAppSelector(
    (state) => state.purchaseOrder.purchaseOrder
  );

  const onSubmitHandler = () => {
    dispatch(
      updateErrorDetails({
        title: "Success",
        displayError: "PO to Supplier sent successfully",
        success: true,
      })
    );

    console.log(purchaseInfo);
    // navigate("/po-history");
  };

  const getPreTaxAmount = (
    addtionalCharges: { type: string; value: number }[]
  ) => {
    return addtionalCharges.find((add) => add.type == "PRETAXVAL").value || 0;
  };

  return (
    <div className="flex flex-col p-4 space-y-4 mt-20">
      {/* Purchase Information */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-medium text-[var(--color-bharat-connect)]">
            Purchase Information
          </h2>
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
            <p className="font-medium">{purchaseInfo.deliveryDate}</p>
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
              {purchaseInfo.addressDetails[0].address.type || " -"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Address Line 1</p>
            <p className="font-medium">
              {purchaseInfo.addressDetails[0].address.addressLine1 || " -"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Address Line 2</p>
            <p className="font-medium">
              {purchaseInfo.addressDetails[0].address.addressLine2 || " -"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">City</p>
            <p className="font-medium">
              {purchaseInfo.addressDetails[0].address.city || " -"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">State</p>
            <p className="font-medium">
              {purchaseInfo.addressDetails[0].address.state || " -"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Country</p>
            <p className="font-medium">
              {purchaseInfo.addressDetails[0].address.country || " -"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">PIN Code</p>
            <p className="font-medium">
              {purchaseInfo.addressDetails[0].address.pincode || " -"}
            </p>
          </div>
        </div>
      </div>

      {/* Item Details */}
      <h3 className=" text-lg font-medium mb-2 text-[var(--color-bharat-connect)]">
        Item Details
      </h3>
      {purchaseInfo.itemLists.map((item, index) => {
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
              Item {index + 1}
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
                    <p className="font-medium">{item.isService}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">
                      Order Line Reference
                    </p>
                    <p className="font-medium">
                      {item.orderLineReference || " -"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">
                      Product Serial Number
                    </p>
                    <p className="font-medium">
                      {item.productSerialNumber || " -"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Item Code</p>
                    <p className="font-medium">{item.itemCode || " -"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Description</p>
                    <p className="font-medium">
                      {item.productDescription || " -"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">HSN Code</p>
                    <p className="font-medium">{item.hsnCode || " -"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Bar Code</p>
                    <p className="font-medium">{item.barCode || " -"}</p>
                  </div>
                </div>

                {/* Batch Details-1 */}
                <div className="">
                  <h3 className=" text-md font-medium mb-2 text-[var(--color-bharat-connect)]">
                    Batch Details
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Batch Number</p>
                      <p className="font-medium">
                        {item.batchDetails.batchNumber || "-"}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Expiry Date</p>
                      <p className="font-medium">
                        {item.batchDetails.expiryDate || " -"}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">
                        Batch Warranty Date
                      </p>
                      <p className="font-medium">
                        {item.batchDetails.batchWarrantyDate || " -"}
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
                      <p className="font-medium">{item.quantity || " -"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Free Quantity</p>
                      <p className="font-medium">{item.freeQuantity || " -"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Units</p>
                      <p className="font-medium">{item.unit || " -"}</p>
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
                      <p className="text-sm text-gray-600">Price Per Unit</p>
                      <p className="font-medium">₹ {item.unitPrice || "0"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Total Amount</p>
                      <p className="font-medium">₹ {item.totalAmt || "0"}</p>
                    </div>
                  </div>
                </div>

                {/* Additional Charges */}
                <div className="">
                  <h3 className=" text-md font-medium mb-2 mt-2 text-[var(--color-bharat-connect)]">
                    Additional Charges
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    {item.itemValueDetails.map((additional) => {
                      return (
                        <>
                          {additional.type == "DISCOUNT" && (
                            <div>
                              <p className="text-sm text-gray-600">Discount</p>
                              <p className="font-medium">
                                {" "}
                                {additional.value} %
                              </p>
                            </div>
                          )}
                          {additional.type == "PRETAXVAL" && (
                            <div>
                              <p className="text-sm text-gray-600">Pre-Tax</p>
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
                        </>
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
                        {item.otherTaxes[0].name || 0}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Rate</p>
                      <p className="font-medium">
                        ₹ {item.otherTaxes[0].rate || 0}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Amount</p>
                      <p className="font-medium">
                        ₹ {item.otherTaxes[0].amount || 0}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">
                        Sum of Other Amount
                      </p>
                      <p className="font-medium text-lg pt-2 rounded-[5px] p-1 bg-[var(--color-bg-bharat-connect)]">
                        ₹{" "}
                        {getPreTaxAmount(item.itemValueDetails) +
                          item.otherTaxes[0].amount * 1}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CollapsibleContent>
          </Collapsible>
        );
      })}

      {/* Other Details */}
      <div className="">
        <h3 className=" text-lg font-medium mb-2 text-[var(--color-bharat-connect)]">
          Other Details
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Term Description</p>
            <p className="font-medium">
              {purchaseInfo.poInfos[0].detailType || "-"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Tax Description</p>
            <p className="font-medium">
              {purchaseInfo.poInfos[0].detailValue || "-"}{" "}
            </p>
          </div>
        </div>
      </div>

      {/* Payment Milestone */}
      <div className="">
        <h3 className=" text-lg font-medium mb-2 text-[var(--color-bharat-connect)]">
          Payment Milestone
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Payment Date</p>
            <p className="font-medium">
              {purchaseInfo.paymentMilestones[0].milestoneDate || "-"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Due Amount</p>
            <p className="font-medium">
              ₹ {purchaseInfo.paymentMilestones[0].dueAmount || 0}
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
              {purchaseInfo.shippingTermsDetails.terms || "-"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Bearing Party</p>
            <p className="font-medium">
              {purchaseInfo.shippingTermsDetails.bearingParty || "-"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Charges</p>
            <p className="font-medium">
              ₹ {purchaseInfo.shippingTermsDetails.charges || 0}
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
              {purchaseInfo.contractReferenceDetails[0].receiptAdviceNo}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Receipt Advice Date</p>
            <p className="font-medium">
              {new Date(
                purchaseInfo.contractReferenceDetails[0].receiptAdviceDate
              ).toLocaleDateString()}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Batch Reference No.</p>
            <p className="font-medium">
              {purchaseInfo.contractReferenceDetails[0].batchReferenceNo}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Contact Reference No.</p>
            <p className="font-medium">
              {purchaseInfo.contractReferenceDetails[0].contractReferenceNo}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Other Reference No.</p>
            <p className="font-medium">
              {purchaseInfo.contractReferenceDetails[0].extraReferenceNo || 0}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Project Reference No.</p>
            <p className="font-medium">
              {purchaseInfo.contractReferenceDetails[0].projectReferenceNo}
            </p>
          </div>
        </div>
      </div>

      {/* Total Purchase Order Value */}
      <div className="mt-4  pt-4">
        <div className="">
          <p className="font-medium text-lg text-[var(--color-bharat-connect)]">
            Total Purchase Order Value
          </p>
          <p className="font-medium text-lg pt-2 rounded-[5px] p-1 bg-[var(--color-bg-bharat-connect)]">
            ₹ 3000.00
          </p>
        </div>
      </div>

      <div className="flex z-4 p-4 mt-4 gap-4 fixed bottom-0 self-center bg-white border border-white justify-center w-[95%]">
        <Button
          variant="outline"
          className="w-full border border-[#e1e1e1] text-[#222] hover:bg-[#f3f3f3] rounded-[8px] h-12"
        >
          Edit
        </Button>
        <Button
          className="w-full bg-[#09A0DC] hover:bg-[#0890c4] text-white rounded-[8px] h-12"
          onClick={() => onSubmitHandler()}
        >
          Send PO to Supplier
        </Button>
      </div>
    </div>
  );
};

export default ReviewPO;
