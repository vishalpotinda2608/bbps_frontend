import { useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  updateBuyerDeails,
  updatePoValueDetails,
  updateSupplierDetails,
} from "@/store/slices/purchaseOrderSlice";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useEffect, useState } from "react";
import { SquareChevronUp, SquareChevronDown } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../../components/ui/sheet";
import { Input } from "../ui/input";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import searchService from "@/services/searchSupplierService";
import { format } from "date-fns";
import BBPSNPSTFooter from "@/utils/BBPSNPSTFooter";

const ReviewPO = ({
  activeStep,
  setActiveStep,
  onSubmitEvent,
}: {
  activeStep: number;
  setActiveStep: (step: number) => void;
  onSubmitEvent: () => void;
}) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { buyerDeails } = useAppSelector((state) => state.dashboard);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isSheetPOOpen, setIsSheetPOOpen] = useState(false);
  const [supplierDetails, setSupplierDetails] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const purchaseInfo = useAppSelector(
    (state) => state.purchaseOrder.purchaseOrder,
  );
  const isEdit = useAppSelector((state) => state.purchaseOrder.isEdit);
  const [finalAmount, setFinalAmount] = useState(0);

  const calulateOtherTaxAmount = (item: any) => {
    const excludeTypes = ["DISCOUNT", "PRETAXVAL"];
    const totalTax = item.itemValueDetails.reduce(
      (sum: number, detail: any) => {
        if (!excludeTypes.includes(detail.type)) {
          return sum + (parseFloat(detail.value) || 0);
        }
        return sum;
      },
      0,
    );

    const preTax = parseFloat(
      item.itemValueDetails.find((detail: any) => detail.type === "PRETAXVAL")
        ?.value || "0",
    );
    const otherTaxAmount = parseFloat(item.otherTaxes[0]?.amount || "0");
    const baseAmount = totalTax + preTax + otherTaxAmount;
    return parseFloat(baseAmount.toFixed(2));
  };

  const calulateDiscount = (item): number => {
    const discount = parseFloat(
      item.itemValueDetails.find((detail: any) => detail.type === "DISCOUNT")
        ?.value || "0",
    );
    return discount;
  };

  const calulateAssessment = (item): number => {
    const assessmentAmount: number =
      parseFloat(item.assessmentAmount) > 0
        ? parseFloat(item.assessmentAmount)
        : 0;

    return parseFloat(assessmentAmount.toFixed(2));
  };

  const calculateTotalPOValue = () => {
    if (!purchaseInfo.itemLists || purchaseInfo.itemLists.length === 0) {
      return "0.00";
    }

    const total = purchaseInfo.itemLists.reduce((sum: number, item: any) => {
      const otherTaxs = calulateOtherTaxAmount(item);
      const discount = calulateDiscount(item);
      const assessment = calulateAssessment(item);
      const itemOrTaxAmount = parseFloat(item.totalAmt) + otherTaxs;
      let discountAmount = 0;

      if (discount > 0) {
        discountAmount = (itemOrTaxAmount * discount) / 100;
      }

      if (assessment > 0) {
        discountAmount = assessment;
      }

      const finalPoValue = itemOrTaxAmount - discountAmount;

      console.log(finalPoValue);

      return sum + (isNaN(finalPoValue) ? 0 : finalPoValue);
    }, 0);

    dispatch(updatePoValueDetails({ totalPOValue: total.toFixed(2) }));
    return total.toFixed(2);
  };

  const onSubmitHandler = () => {
    setIsSheetOpen(true);
  };

  const onSendPOHandler = () => {
    console.log(supplierDetails);
    if (!supplierDetails) {
      dispatch(
        updateErrorDetails({
          title: "Error",
          displayError: "Please select a supplier before confirming.",
          success: false,
        }),
      );
      setIsSheetPOOpen(false);
      setIsSheetOpen(false);
      return;
    }
    onSubmitEvent();
    setIsSheetPOOpen(false);
  };

  const SupplierList = () => {
    const [filteredSuppliers, setFilteredSuppliers] = useState([]);
    const [selected, setSelected] = useState<number | null>(null);

    useEffect(() => {
      getSupplierList();
    }, []);

    const getSupplierList = async () => {
      const buyerId = buyerDeails?.pan?.businesses[0]?.b2BIds[0].b2bId;
      const response = await searchService.getMappedSuppliers(buyerId, 0, 10);
      console.log(response.data.responseList);
      response.statusCode == 200 &&
        setFilteredSuppliers(response.data.responseList);
    };

    return (
      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetTrigger asChild>
          <Button
            className="w-full bg-[#0E7077] hover:bg-[#0E7077] text-white rounded-[8px] h-10"
            onClick={onSubmitHandler}
          >
            {isEdit ? "Update" : "Send"} PO to supplier
          </Button>
        </SheetTrigger>
        <SheetContent side="bottom" className="h-[70vh] rounded-t-[16px] p-4">
          <SheetHeader>
            <SheetTitle className="text-left font-semibold text-gray-700">
              Select Supplier
            </SheetTitle>
          </SheetHeader>
          {/* <div className="mt-4">
            <Input
              placeholder="Search supplier..."
              value={searchTerm}
              type="search"
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#f3f3f3] rounded-lg px-4 py-2"
            />
          </div> */}
          <div className="mt-4 space-y-3 max-h-[45vh] overflow-y-auto pr-1">
            {filteredSuppliers.length === 0 ? (
              <p className="text-sm text-gray-500">No suppliers found.</p>
            ) : (
              filteredSuppliers.map((supplier, index) => (
                <div
                  key={index}
                  onClick={() => {
                    setSelected(index);
                    setSupplierDetails(supplier);
                  }}
                  className={`p-3 cursor-pointer border rounded-lg transition-all ${
                    index === selected
                      ? "border-[#09A0DC] bg-blue-50 shadow"
                      : "border-gray-200 hover:border-blue-300"
                  }`}
                >
                  <div>
                    <p className="font-medium text-gray-800">{supplier.name}</p>
                    <p className="text-sm text-gray-500">{supplier.alias}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-gray-800">
                      {supplier.state}
                    </p>
                    <p className="text-sm text-gray-500">{supplier.pincode}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <p>📞 {supplier.contactNumber || ""}</p>
                    <p>📧 {supplier.emailId || ""}</p>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="flex z-4 p-4 mt-4 gap-4 fixed bottom-0 self-end bg-white border border-white justify-center w-[95%]">
            <Button
              disabled={!supplierDetails}
              variant="outline"
              className="bg-[#0E7077] text-white hover:bg-[#0E7077]/90 rounded-[12px] h-12 w-full"
              onClick={() => {
                setIsSheetOpen(false);
                setIsSheetPOOpen(true);
                dispatch(updateSupplierDetails(supplierDetails));
                dispatch(updateBuyerDeails(buyerDeails));
              }}
            >
              Continue
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    );
  };

  const SupplierSendPO = () => {
    return (
      <Sheet open={isSheetPOOpen} onOpenChange={setIsSheetPOOpen}>
        <SheetTrigger asChild></SheetTrigger>
        <SheetContent side="bottom" className="rounded-t-[16px] p-4">
          <SheetHeader className="text-center pb-4">
            <SheetTitle className="text-left font-medium text-gray-700">
              {isEdit ? "Update" : "Send"} PO to supplier?
            </SheetTitle>
          </SheetHeader>
          <div className="flex justify-between gap-4 pb-6">
            <Button
              variant="outline"
              className="bg-gray-200 text-[#0E7077] border border-[#0E7077] hover:bg-gray-300 rounded-[12px] h-12 w-1/2"
              onClick={() => setIsSheetPOOpen(false)}
            >
              Cancel
            </Button>

            <Button
              onClick={onSendPOHandler}
              className="bg-[#0E7077] text-white rounded-[12px] h-12 w-1/2 hover:bg-[#0c5c63]"
            >
              Confirm
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    );
  };

  return (
    <div className="relative flex flex-col gap-5 bg-[#fff] p-6 flex-1 mx-4 rounded-[10px]  mt-28 mb-[180px]">
      {/* Purchase Information */}
      <div>
        <h2 className="text-lg font-medium text-[var(--color-bharat-connect)] mb-4">
          Purchase Information
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {/* <div>
            <p className="text-sm text-gray-600">PO Number</p>
            <p className="font-medium">{purchaseInfo.buyerPONumber || "-"}</p>
          </div> */}
          <div>
            <p className="text-sm text-gray-600">Order Date</p>
            <p className="font-medium">{purchaseInfo.orderDate || "-"}</p>
          </div>
        </div>
      </div>

      {/* Place of Supply */}
      <div>
        <h2 className="text-lg font-medium text-[var(--color-bharat-connect)] mb-4">
          Place of Supply
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Delivery Date</p>
            <p className="font-medium">{purchaseInfo.deliveryDate || "-"}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Place of Supply</p>
            <p className="font-medium">
              {purchaseInfo.buyerDetails?.placeOfSupply || "-"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Address Type</p>
            <p className="font-medium">
              {purchaseInfo.addressDetails[0]?.address?.type || "-"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Address Line 1</p>
            <p className="font-medium">
              {purchaseInfo.addressDetails[0]?.address?.addressLine1 || "-"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Address Line 2</p>
            <p className="font-medium">
              {purchaseInfo.addressDetails[0]?.address?.addressLine2 || "-"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">City</p>
            <p className="font-medium">
              {purchaseInfo.addressDetails[0]?.address?.city || "-"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">State</p>
            <p className="font-medium">
              {purchaseInfo.addressDetails[0]?.address?.state || "-"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Country</p>
            <p className="font-medium">
              {purchaseInfo.addressDetails[0]?.address?.country || "-"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">PIN Code</p>
            <p className="font-medium">
              {purchaseInfo.addressDetails[0]?.address?.pincode || "-"}
            </p>
          </div>
        </div>
      </div>

      {/* Item Details */}
      <h3 className="text-lg font-medium mb-2 text-[var(--color-bharat-connect)]">
        Item Details
      </h3>
      {purchaseInfo.itemLists.map((item: any, index: number) => {
        const isOpen = openIndex === index;

        return (
          <Collapsible
            key={index}
            open={isOpen}
            onOpenChange={(open) => setOpenIndex(open ? index : null)}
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
              <div>
                {/* Item Details */}
                <h3 className="text-md font-medium mb-2 text-[var(--color-bharat-connect)]">
                  Item Details
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">
                      Product as a Service
                    </p>
                    <p className="font-medium">{item.isService || "-"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">
                      Order Line Reference
                    </p>
                    <p className="font-medium">
                      {item.orderLineReference || "-"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">
                      Product Serial Number
                    </p>
                    <p className="font-medium">
                      {item.productSerialNumber || "-"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Item Code</p>
                    <p className="font-medium">{item.itemCode || "-"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Description</p>
                    <p className="font-medium">
                      {item.productDescription || "-"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">HSN Code</p>
                    <p className="font-medium">{item.hsnCode || "-"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Bar Code</p>
                    <p className="font-medium">{item.barCode || "-"}</p>
                  </div>
                </div>

                {/* Batch Details */}
                <h3 className="text-md font-medium mb-2 mt-4 text-[var(--color-bharat-connect)]">
                  Batch Details
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Batch Number</p>
                    <p className="font-medium">
                      {item.batchDetails?.batchNumber || "-"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Expiry Date</p>
                    <p className="font-medium">
                      {item.batchDetails?.expiryDate || "-"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Batch Warranty Date</p>
                    <p className="font-medium">
                      {item.batchDetails?.batchWarrantyDate || "-"}
                    </p>
                  </div>
                </div>

                {/* Quantity Details */}
                <h3 className="text-md font-medium mb-2 mt-4 text-[var(--color-bharat-connect)]">
                  Quantity Details
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Quantity</p>
                    <p className="font-medium">{item.quantity || "-"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Free Quantity</p>
                    <p className="font-medium">{item.freeQuantity || "-"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Units</p>
                    <p className="font-medium">{item.unit || "-"}</p>
                  </div>
                </div>

                {/* Item Pricing */}
                <h3 className="text-md font-medium mb-2 mt-4 text-[var(--color-bharat-connect)]">
                  Item Pricing
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Price Per Unit</p>
                    <p className="font-medium">₹ {item.unitPrice || "0.00"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Amount</p>
                    <p className="font-medium text-lg pt-2 rounded-[5px] p-1 bg-[var(--color-bg-bharat-connect)]">
                      ₹ {item.totalAmt || "0.00"}
                    </p>
                  </div>
                </div>

                {/* Additional Charges */}

                <h3 className="text-md font-medium mb-2 mt-4 text-[var(--color-bharat-connect)]">
                  Additional Charges
                </h3>
                <div className="grid grid-cols gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Assessment Amount</p>
                    <p className="font-medium">{item.assessmentAmount || 0} </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {item.itemValueDetails.map(
                    (additional: any, index: number) => (
                      <div key={index}>
                        {additional.type === "DISCOUNT" && (
                          <div>
                            <p className="text-sm text-gray-600">Discount</p>
                            <p className="font-medium">
                              {additional.value || 0} %
                            </p>
                          </div>
                        )}
                        {additional.type === "PRETAXVAL" && (
                          <div>
                            <p className="text-sm text-gray-600">Pre-Tax</p>
                            <p className="font-medium">
                              ₹ {additional.value || "0.00"}
                            </p>
                          </div>
                        )}
                        {additional.type === "CGSTAMT" && (
                          <div>
                            <p className="text-sm text-gray-600">CGST Amount</p>
                            <p className="font-medium">
                              ₹ {additional.value || "0.00"}
                            </p>
                          </div>
                        )}
                        {additional.type === "SGSTAMT" && (
                          <div>
                            <p className="text-sm text-gray-600">SGST Amount</p>
                            <p className="font-medium">
                              ₹ {additional.value || "0.00"}
                            </p>
                          </div>
                        )}
                        {additional.type === "UGSTAMT" && (
                          <div>
                            <p className="text-sm text-gray-600">UGST Amount</p>
                            <p className="font-medium">
                              ₹ {additional.value || "0.00"}
                            </p>
                          </div>
                        )}
                        {additional.type === "IGSTAMT" && (
                          <div>
                            <p className="text-sm text-gray-600">IGST Amount</p>
                            <p className="font-medium">
                              ₹ {additional.value || "0.00"}
                            </p>
                          </div>
                        )}
                        {additional.type === "CESAMT" && (
                          <div>
                            <p className="text-sm text-gray-600">CESS Amount</p>
                            <p className="font-medium">
                              ₹ {additional.value || "0.00"}
                            </p>
                          </div>
                        )}
                        {additional.type === "CESNONADVLAMT" && (
                          <div>
                            <p className="text-sm text-gray-600">
                              CESS Non-Advol Amount
                            </p>
                            <p className="font-medium">
                              ₹ {additional.value || "0.00"}
                            </p>
                          </div>
                        )}
                        {additional.type === "STATECESAMT" && (
                          <div>
                            <p className="text-sm text-gray-600">
                              STATE CESS Amount
                            </p>
                            <p className="font-medium">
                              ₹ {additional.value || "0.00"}
                            </p>
                          </div>
                        )}
                        {additional.type === "STATECESNONADVLAMT" && (
                          <div>
                            <p className="text-sm text-gray-600">
                              STATE CESS Non-Advol Amount
                            </p>
                            <p className="font-medium">
                              ₹ {additional.value || "0.00"}
                            </p>
                          </div>
                        )}
                      </div>
                    ),
                  )}
                </div>

                {/* Other Taxes */}
                <h3 className="text-md font-medium mb-2 mt-4 text-[var(--color-bharat-connect)]">
                  Other Taxes
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Tax Name</p>
                    <p className="font-medium">
                      {item.otherTaxes[0]?.name || "-"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Rate</p>
                    <p className="font-medium">
                      {item.otherTaxes[0]?.rate || "0"}{" "}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Amount</p>
                    <p className="font-medium">
                      ₹ {item.otherTaxes[0]?.amount || "0.00"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Sum of Other Amount</p>
                    <p className="font-medium text-lg pt-2 rounded-[5px] p-1 bg-[var(--color-bg-bharat-connect)]">
                      ₹ {calulateOtherTaxAmount(item)}
                    </p>
                  </div>
                </div>
              </div>
            </CollapsibleContent>
          </Collapsible>
        );
      })}

      {/* Other Details */}
      <div>
        <h3 className="text-lg font-medium mb-2 text-[var(--color-bharat-connect)]">
          Other Details
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Term Description</p>
            <p className="font-medium">
              {purchaseInfo.poInfos[0]?.detailType || "-"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Tax Description</p>
            <p className="font-medium">
              {purchaseInfo.poInfos[0]?.detailValue || "-"}
            </p>
          </div>
        </div>
      </div>

      {/* Payment Milestones */}
      <div>
        <h3 className="text-lg font-medium mb-2 text-[var(--color-bharat-connect)]">
          Payment Milestones
        </h3>
        {purchaseInfo.paymentMilestones.length > 0 ? (
          purchaseInfo.paymentMilestones.map((milestone, index) => (
            <div key={index}>
              <h3>Payment Milestone {index + 1}</h3>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-600">Payment Date</p>
                  <p className="font-medium">
                    {milestone.milestoneDate || "-"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Due Amount</p>
                  <p className="font-medium">
                    ₹{" "}
                    {milestone.dueAmount
                      ? Number(milestone.dueAmount).toFixed(2)
                      : "0.00"}
                  </p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Payment Date</p>
              <p className="font-medium">-</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Due Amount</p>
              <p className="font-medium">₹ 0.00</p>
            </div>
          </div>
        )}
      </div>

      {/* Shipping Terms */}
      <div>
        <h3 className="text-lg font-medium mb-2 text-[var(--color-bharat-connect)]">
          Shipping Terms
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Description</p>
            <p className="font-medium">
              {purchaseInfo.shippingTermsDetails?.terms || "-"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Bearing Party</p>
            <p className="font-medium">
              {purchaseInfo.shippingTermsDetails?.bearingParty || "-"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Charges</p>
            <p className="font-medium">
              ₹ {purchaseInfo.shippingTermsDetails?.charges || "0.00"}
            </p>
          </div>
        </div>
      </div>

      {/* Contract Reference Details */}
      <div>
        <h3 className="text-lg font-medium mb-2 text-[var(--color-bharat-connect)]">
          Contract Reference Details
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Receipt Advice No.</p>
            <p className="font-medium">
              {purchaseInfo.contractReferenceDetails[0]?.receiptAdviceNo || "-"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Receipt Advice Date</p>
            <p className="font-medium">
              {purchaseInfo.contractReferenceDetails[0]?.receiptAdviceDate ||
                "-"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Batch Reference No.</p>
            <p className="font-medium">
              {purchaseInfo.contractReferenceDetails[0]?.batchReferenceNo ||
                "-"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Contract Reference No.</p>
            <p className="font-medium">
              {purchaseInfo.contractReferenceDetails[0]?.contractReferenceNo ||
                "-"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Other Reference No.</p>
            <p className="font-medium">
              {purchaseInfo.contractReferenceDetails[0]?.extraReferenceNo ||
                "-"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Project Reference No.</p>
            <p className="font-medium">
              {purchaseInfo.contractReferenceDetails[0]?.projectReferenceNo ||
                "-"}
            </p>
          </div>
        </div>
      </div>

      {/* Total Purchase Order Value */}
      <div className="mt-4 p-4 absolute flex justify-between items-center bottom-[-50px] rounded-[18px] left-0 bg-[#515151] w-full">
        <p className=" text-md text-[#fff]">Total Purchase Order Value</p>
        <p className=" text-lg text-[#2CD1D5]">₹ {calculateTotalPOValue()}</p>
      </div>

      <div className="flex  fixed bottom-[45px] left-0 gap-4 px-5 py-4 self-center bg-[#79D0B7] justify-center w-full">
        <Button
          variant="outline"
          className="flex-1 text-[#0E7077] border-[#0E7077] bg-transparent"
          onClick={() => setActiveStep(activeStep - 1)}
        >
          Edit
        </Button>
        {SupplierList()}
        {!isSheetOpen && SupplierSendPO()}
      </div>
      <BBPSNPSTFooter />
    </div>
  );
};

export default ReviewPO;
