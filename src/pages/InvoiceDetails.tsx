import React, { useEffect, useState } from "react";
import PageLayout from "../components/PageLayout";
import { useNavigate } from "react-router-dom";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SquareChevronUp, SquareChevronDown } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ACCEPTED_ICON,
  CANCELLED_ICON,
  CIRCLE_CHECK,
  REJECT_ICON,
  RETURN_ICON,
  SECURE_PAYMENT,
  PARTIALLY_PAYMENT,
  SENT_ICON,
  WARNING_ICON,
  EMPTY_DATA,
  INVOICE_BLUE,
} from "@/constants/images";

import { useLocation } from "react-router-dom";
import invoiceService from "@/services/invoiceService";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../components/ui/sheet";
import { Input } from "@/components/ui/input";
import { useAppDispatch } from "@/store/hooks";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import BBPSNPSTFooter from "@/utils/BBPSNPSTFooter";

// Mock invoice data with complete information

const InvoiceDetails = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const location = useLocation();
  const invoiceParam = location.state;
  const [invoice, setInvoice] = useState(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [actionStatus, setActionStatus] = useState("");
  const [fromStatus, setFromStatus] = useState("");
  const [buyerRemarks, setBuyerRemarks] = useState("");
  const [openIndex, setOpenIndex] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getInvoiceDetails = async () => {
      setLoading(true);
      const invoiceData = await invoiceService.getInvoiceDetails(
        invoiceParam?.invoiceId,
      );
      console.log(invoiceData);
      setInvoice(invoiceData);
      setLoading(false);
    };
    getInvoiceDetails();
  }, []);

  const handleIconColor = (status: string) => {
    const colorIcons = {
      CANCELLED: [CANCELLED_ICON, "#E21B1B"],
      REJECTED: [CANCELLED_ICON, "#E21B1B"],
      Closed: [CIRCLE_CHECK, "#02AE47"],
      CREATED: [CIRCLE_CHECK, "#02AE47"],
      "SENT TO BUYER": [SENT_ICON, "#568EFF"],
      "UNDER REVIEW": [WARNING_ICON, "#F6DD00"],
      Abandoned: [WARNING_ICON, "#F6DD00"],
      Unpaid: [WARNING_ICON, "#F6DD00"],
      ACCEPTED: [CIRCLE_CHECK, "#02AE47"],
      APPROVED: [CIRCLE_CHECK, "#02AE47"],
      "PAYMENT INITIATED": [WARNING_ICON, "#F6DD00"],
      "Partially Paid": [PARTIALLY_PAYMENT, "#949494"],
    };
    return { icon: colorIcons[status][0], color: colorIcons[status][1] };
  };

  const handleConfirmInvoice = (status, fromStatus) => {
    console.log(status);
    setActionStatus(status);
    setFromStatus(fromStatus);
  };

  const saveConfirmInvoice = async () => {
    console.log(invoice);
    // const payload = {
    //   invoiceConfirmation: {
    //     objectId: invoice?.objectId,
    //     buyerResponse: actionStatus,
    //     buyerRemarks: buyerRemarks,
    //     statusTransition: {
    //       fromStatus: fromStatus,
    //       toStatus: actionStatus,
    //     },
    //   },
    //   b2bIds: {
    //     buyerB2BId: invoice?.buyerDetails?.b2bId,
    //     supplierB2BId: invoice?.supplierDetails?.b2bId,
    //   },
    // };

    const payload = {
      supplierInvoiceNumber: invoice.supplierInvoiceNumber,
      buyerResponse: actionStatus,
      buyerRemarks: buyerRemarks,
      supplierB2bId: invoice.supplierDetails.b2bId,
      buyerB2bId: invoice.buyerDetails.b2bId,
    };
    const response = await invoiceService.confirmInvoice(payload);

    if (response?.statusCode === 201 || response?.success) {
      dispatch(
        updateErrorDetails({
          title: "Success",
          displayError: "Confirm Invoice successfully",
          success: true,
        }),
      );
    } else {
      dispatch(
        updateErrorDetails({
          title: "Failed",
          displayError: "Failed to confirm invoice",
          success: false,
        }),
      );
    }
    setIsSheetOpen(false);
  };

  const handleCancel = () => {
    setIsSheetOpen(false);
  };

  if (loading) {
    return (
      <PageLayout onBack={() => navigate(-1)} isBottom={false} title="Invoice">
        <div className="flex justify-center items-center min-h-[calc(100vh-120px)]">
          <span>Loading...</span>
        </div>
      </PageLayout>
    );
  }

  // Function to calculate Sum of Other Charges for an item
  const calculateSumOfOtherCharges = (item) => {
    let preTaxAmount = 0;
    let totalTax = 0;

    // Extract Pre-Tax Amount
    const preTax = item.itemValueDetails?.find(
      (additional) => additional.type === "PRETAXVAL",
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
          0,
        ) || 0;

    // Sum other taxes from otherTaxes array
    const otherTaxesSum =
      item.otherTaxes?.reduce(
        (sum, tax) => sum + (Number(tax.amount) || 0),
        0,
      ) || 0;

    // Total Tax = sum of taxes from itemValueDetails + otherTaxes
    totalTax = taxSum + otherTaxesSum;

    // Sum of Other Charges = Pre-Tax Amount + Total Tax
    return (preTaxAmount + totalTax).toFixed(2);
  };

  const goForPayment = () => {
    console.log(invoice);
    navigate("/payment/due-invoice/" + `${invoice.supplierInvoiceNumber}`, {
      state: {
        paymentAmount: invoice.valueDetails.totalInvoiceValue,
        assessmentValue: invoice.valueDetails.assessmentValue || 0,
        supplierId: invoice.supplierDetails.b2bId,
        buyerId: invoice.buyerDetails.b2bId,
        createdOn: invoice.ts,
        invoiceStatus: invoice.statusTransition.newStatus,
      },
    });
  };

  return (
    <PageLayout
      onBack={() => navigate("/invoice")}
      isBottom={false}
      title="Invoice"
    >
      {invoice ? (
        <div className="flex flex-col min-h-[calc(100vh-120px)] pt-2 m-4 mb-[56px] rounded-[10px] bg-[#fff]">
          <div className="flex items-center gap-3 p-3 rounded-xl shadow-sm bg-white">
            {/* Left column — icon */}
            <div className="flex-shrink-0">
              <img
                src={INVOICE_BLUE}
                alt="Bharat Connect"
                className="h-20 w-20"
              />
            </div>

            {/* Right column — details */}
            <div className="flex flex-col">
              {/* Invoice number */}
              <div className="mb-2">
                <p className="text-sm text-[#042A2F]">
                  Proforma Invoice Number
                </p>
                <p className="font-semibold text-base">
                  {invoiceParam?.invoiceId}
                </p>
              </div>

              {/* Status */}
              <div className="mb-2">
                <p className="text-sm text-[#042A2F]">Status</p>
                <div className="flex items-center gap-1">
                  <img
                    className="h-4 w-4"
                    src={
                      handleIconColor(
                        invoice?.statusTransition?.newStatus || "N/A",
                      ).icon
                    }
                    alt="status"
                  />
                  <span
                    className="font-medium"
                    style={{
                      color: handleIconColor(
                        invoice?.statusTransition?.newStatus || "N/A",
                      ).color,
                    }}
                  >
                    {invoice?.statusTransition?.newStatus || "N/A"}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <Accordion type="multiple" defaultValue={["invoice-information"]}>
            <AccordionItem
              value="invoice-information"
              className="border-b border-gray-200"
            >
              <AccordionTrigger className="py-3 px-4">
                <span className="font-medium text-[15px] text-[var(--color-bharat-connect)]">
                  Invoice Information
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="grid grid-cols-3 gap-y-4">
                  <div>
                    <p className="text-gray-500 text-sm">Invoice Number</p>
                    <p className="font-medium">
                      {invoice?.supplierInvoiceNumber ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Version</p>
                    <p className="font-medium">
                      {invoice?.objectVersion?.currentVersion ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Invoice Status</p>

                    {invoice?.statusTransition?.newStatus ? (
                      <div className="flex items-center">
                        <img
                          className="mr-1"
                          src={
                            handleIconColor(
                              invoice?.statusTransition?.newStatus,
                            ).icon
                          }
                        />
                        <span
                          style={{
                            color: handleIconColor(
                              invoice?.statusTransition?.newStatus,
                            ).color,
                          }}
                        >
                          {invoice?.statusTransition?.newStatus}
                        </span>
                      </div>
                    ) : (
                      "N/A"
                    )}
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Creation Date</p>
                    <p className="font-medium">
                      {invoice?.invoiceDetails?.creationDate ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Start Date</p>
                    <p className="font-medium">
                      {invoice?.invoiceReferenceDetails?.invoiceStartDate ??
                        "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">End Date</p>
                    <p className="font-medium">
                      {invoice?.invoiceReferenceDetails?.invoiceEndDate ??
                        "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Tax Scheme</p>
                    <p className="font-medium">
                      {invoice?.transactionDetails?.taxScheme ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Supply Type</p>
                    <p className="font-medium">
                      {invoice?.transactionDetails?.supplyType ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Tax Liability</p>
                    <p className="font-medium">
                      {invoice?.transactionDetails?.reverseChargeTax ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">E-Commerce GSTIN</p>
                    <p className="font-medium">
                      {invoice?.transactionDetails?.eCommerceGstin ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">IGST Chargeable</p>
                    <p className="font-medium">
                      {invoice?.transactionDetails?.igstChargable ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">
                      Product/Service classification
                    </p>
                    <p className="font-medium">{"YES"}</p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="invoice-reference"
              className="border-b border-gray-200"
            >
              <AccordionTrigger className="py-3 px-4">
                <span className="font-medium text-[15px] text-[var(--color-bharat-connect)]">
                  Invoice Reference Details
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="grid grid-cols-3 gap-y-4">
                  <div>
                    <p className="text-gray-500 text-sm">Remarks</p>
                    <p className="font-medium">
                      {invoice?.invoiceReferenceDetails?.invoiceRemarks ??
                        "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Start Date</p>
                    <p className="font-medium">
                      {invoice?.invoiceReferenceDetails?.invoiceStartDate ??
                        "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">End Date</p>
                    <p className="font-medium">
                      {invoice?.invoiceReferenceDetails?.invoiceEndDate ??
                        "N/A"}
                    </p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="linked-invoice"
              className="border-b border-gray-200"
            >
              <AccordionTrigger className="py-3 px-4">
                <span className="font-medium text-[15px] text-[var(--color-bharat-connect)]">
                  Linked Invoice History
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="grid grid-cols-3 gap-y-4">
                  <div>
                    <p className="text-gray-500 text-sm">Invoice Number</p>
                    <p className="font-medium">
                      {invoice?.precedingInvoiceDetails?.[0]?.invoiceNumber ??
                        "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Date</p>
                    <p className="font-medium">
                      {invoice?.precedingInvoiceDetails?.[0]?.date ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">
                      Other Reference Details
                    </p>
                    <p className="font-medium">
                      {invoice?.precedingInvoiceDetails?.[0]
                        ?.otherReferenceNo ?? "N/A"}
                    </p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="purchase-order"
              className="border-b border-gray-200"
            >
              <AccordionTrigger className="py-3 px-4">
                <span className="font-medium text-[15px] text-[var(--color-bharat-connect)]">
                  Purchase Order Details
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="grid grid-cols-3 gap-y-4">
                  <div>
                    <p className="text-gray-500 text-sm">PO ID</p>
                    <p className="font-medium">
                      {invoice?.poDetails?.[0]?.poObjId ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Date</p>
                    <p className="font-medium">
                      {invoice?.poDetails?.[0]?.poDate ?? "N/A"}
                    </p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="supplier-details"
              className="border-b border-gray-200"
            >
              <AccordionTrigger className="py-3 px-4">
                <span className="font-medium text-[15px] text-[var(--color-bharat-connect)]">
                  Supplier Details
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="space-y-6">
                  <div className="grid grid-cols-3 gap-y-4">
                    <div>
                      <p className="text-gray-500 text-sm">B2B ID</p>
                      <p className="font-medium">
                        {invoice?.supplierDetails?.b2bId ?? "N/A"}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">GSTIN</p>
                      <p className="font-medium">
                        {invoice?.supplierDetails?.gstin ?? "N/A"}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Legal Name</p>
                      <p className="font-medium">
                        {invoice?.supplierDetails?.legalName ?? "N/A"}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Address</h4>
                    <div className="grid grid-cols-3 gap-y-4">
                      <div>
                        <p className="text-gray-500 text-sm">Address Type</p>
                        <p className="font-medium">
                          {invoice?.supplierDetails?.address?.type ?? "N/A"}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">Address Line 1</p>
                        <p className="font-medium">
                          {invoice?.supplierDetails?.address?.addressLine1 ??
                            "N/A"}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">Address Line 2</p>
                        <p className="font-medium">
                          {invoice?.supplierDetails?.address?.addressLine2 ??
                            "N/A"}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">State</p>
                        <p className="font-medium">
                          {invoice?.supplierDetails?.address?.state ?? "N/A"}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">Country</p>
                        <p className="font-medium">
                          {invoice?.supplierDetails?.address?.country ?? "N/A"}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">City</p>
                        <p className="font-medium">
                          {invoice?.supplierDetails?.address?.city ?? "N/A"}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">Pin Code</p>
                        <p className="font-medium">
                          {invoice?.supplierDetails?.address?.pinCode ?? "N/A"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Contact Details</h4>
                    <div className="grid grid-cols-3 gap-y-4">
                      <div>
                        <p className="text-gray-500 text-sm">Mobile No</p>
                        <p className="font-medium">
                          {invoice?.supplierDetails?.contactDetails?.mobileNo ??
                            "N/A"}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">Email</p>
                        <p className="font-medium">
                          {invoice?.supplierDetails?.contactDetails?.email ??
                            "N/A"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Bank Account Details</h4>
                    <div className="grid grid-cols-3 gap-y-4">
                      <div>
                        <p className="text-gray-500 text-sm">Account Number</p>
                        <p className="font-medium">
                          {invoice?.supplierDetails?.bankAccountDetails
                            ?.accountNumber ?? "N/A"}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">IFSC</p>
                        <p className="font-medium">
                          {invoice?.supplierDetails?.bankAccountDetails?.ifsc ??
                            "N/A"}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">
                          Beneficiary Name
                        </p>
                        <p className="font-medium">
                          {invoice?.supplierDetails?.bankAccountDetails
                            ?.beneficiaryName ?? "N/A"}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">Nick Name</p>
                        <p className="font-medium">
                          {invoice?.supplierDetails?.bankAccountDetails
                            ?.nickName ?? "N/A"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <div className="py-2 px-4 bg-gray-50">
              <p className="font-medium">Product Details</p>
            </div>

            <AccordionItem
              value="item-details"
              className="border-b border-gray-200"
            >
              <AccordionTrigger className="py-3 px-4">
                <span className="font-medium text-[15px] text-[var(--color-bharat-connect)]">
                  Item Details
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                {invoice?.itemLists?.map((item, index) => {
                  const isOpen = openIndex === index;
                  const sumOfOtherCharges = calculateSumOfOtherCharges(item);

                  return (
                    <Collapsible
                      key={item.serialno || index}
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
                          <h3 className="text-md font-medium mb-2 text-[var(--color-bharat-connect)]">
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
                                {item.orderLineReference ?? "N/A"}
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-600">
                                Product Serial Number
                              </p>
                              <p className="font-medium">
                                {item.productSerialNumber ?? "N/A"}
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-600">Item Code</p>
                              <p className="font-medium">
                                {item.itemCode ?? "N/A"}
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-600">
                                Description
                              </p>
                              <p className="font-medium">
                                {item.productDescription ?? "N/A"}
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-600">HSN Code</p>
                              <p className="font-medium">
                                {item.hsnCode ?? "N/A"}
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-600">Bar Code</p>
                              <p className="font-medium">
                                {item.barCode ?? "N/A"}
                              </p>
                            </div>
                          </div>

                          {/* Batch Details-1 */}
                          <div className="">
                            <h3 className="text-md font-medium mb-2 text-[var(--color-bharat-connect)]">
                              Batch Details
                            </h3>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <p className="text-sm text-gray-600">
                                  Batch Number
                                </p>
                                <p className="font-medium">
                                  {item.batchDetails?.batchNumber ?? "N/A"}
                                </p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">
                                  Expiry Date
                                </p>
                                <p className="font-medium">
                                  {item.batchDetails?.expiryDate ?? "N/A"}
                                </p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">
                                  Batch Warranty Date
                                </p>
                                <p className="font-medium">
                                  {item.batchDetails?.batchWarrantyDate ??
                                    "N/A"}
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Quantity Details-2 */}
                          <div className="">
                            <h3 className="text-md font-medium mb-2 mt-2 text-[var(--color-bharat-connect)]">
                              Quantity Details
                            </h3>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <p className="text-sm text-gray-600">
                                  Quantity
                                </p>
                                <p className="font-medium">
                                  {item.quantity ?? "N/A"}
                                </p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">
                                  Free Quantity
                                </p>
                                <p className="font-medium">
                                  {item.freeQuantity ?? "N/A"}
                                </p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Units</p>
                                <p className="font-medium">
                                  {item.unit ?? "N/A"}
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Item Pricing */}
                          <div className="">
                            <h3 className="text-md font-medium mb-2 mt-2 text-[var(--color-bharat-connect)]">
                              Item Pricing
                            </h3>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <p className="text-sm text-gray-600">
                                  Price Per Unit
                                </p>
                                <p className="font-medium">
                                  ₹ {item.unitPrice ?? "N/A"}
                                </p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">
                                  Total Amount
                                </p>
                                <p className="font-medium text-lg pt-2 rounded-[5px] p-1 bg-[var(--color-bg-bharat-connect)]">
                                  ₹ {item.totalAmt ?? "N/A"}
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Additional Charges */}
                          <div className="">
                            <h3 className="text-md font-medium mb-2 mt-2 text-[var(--color-bharat-connect)]">
                              Additional Charges
                            </h3>
                            <div className="grid grid-cols-2 gap-4">
                              {item.itemValueDetails?.map((additional, idx) => (
                                <React.Fragment
                                  key={`${additional.type ?? "unknown"}-${idx}`}
                                >
                                  {additional.type == "DISCOUNT" && (
                                    <div>
                                      <p className="text-sm text-gray-600">
                                        Discount
                                      </p>
                                      <p className="font-medium">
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
                                </React.Fragment>
                              ))}
                            </div>
                          </div>

                          {/* Other Taxes */}
                          <div className="">
                            <h3 className="text-lg font-medium mb-2 text-[var(--color-bharat-connect)]">
                              Other Taxes
                            </h3>
                            <div className="grid grid-cols-2 gap-4">
                              {item.otherTaxes?.map((tax, idx) => (
                                <React.Fragment
                                  key={`${tax.name ?? "tax"}-${idx}`}
                                >
                                  <div>
                                    <p className="text-sm text-gray-600">
                                      Tax Name
                                    </p>
                                    <p className="font-medium">
                                      {tax.name ?? "N/A"}
                                    </p>
                                  </div>
                                  <div>
                                    <p className="text-sm text-gray-600">
                                      Rate
                                    </p>
                                    <p className="font-medium">
                                      {tax.rate ?? "N/A"}
                                    </p>
                                  </div>
                                  <div>
                                    <p className="text-sm text-gray-600">
                                      Amount
                                    </p>
                                    <p className="font-medium">
                                      ₹ {tax.amount ?? "N/A"}
                                    </p>
                                  </div>
                                  <div>
                                    <p className="text-sm text-gray-600">
                                      Sum of Other Amount
                                    </p>
                                    <p className="font-medium text-lg pt-2 rounded-[5px] p-1 bg-[var(--color-bg-bharat-connect)]">
                                      ₹ {sumOfOtherCharges}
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
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="advance-payment"
              className="border-b border-gray-200"
            >
              <AccordionTrigger className="py-3 px-4">
                <span className="font-medium text-[15px] text-[var(--color-bharat-connect)]">
                  Advance Payment Details
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="grid grid-cols-3 gap-y-4">
                  <div>
                    <p className="text-gray-500 text-sm">Payee Name</p>
                    <p className="font-medium">
                      {invoice?.advancePaymentDetails?.payeeName ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Mode of Payment</p>
                    <p className="font-medium">
                      {invoice?.advancePaymentDetails?.mode ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Payment Terms</p>
                    <p className="font-medium">
                      {invoice?.advancePaymentDetails?.paymentTerms ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Payment Instruction</p>
                    <p className="font-medium">
                      {invoice?.advancePaymentDetails?.paymentInstruction ??
                        "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Payment Transfer</p>
                    <p className="font-medium">
                      {invoice?.advancePaymentDetails?.creditTransfer ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Direct Debit</p>
                    <p className="font-medium">
                      {invoice?.advancePaymentDetails?.directDebit ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Credit Days</p>
                    <p className="font-medium">
                      {invoice?.advancePaymentDetails?.creditDays ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Paid Amount</p>
                    <p className="font-medium">
                      {invoice?.advancePaymentDetails?.paidAmount ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Amount Due</p>
                    <p className="font-medium">
                      {invoice?.advancePaymentDetails?.pendingDueAmount ??
                        "N/A"}
                    </p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="contract-reference"
              className="border-b border-gray-200"
            >
              <AccordionTrigger className="py-3 px-4">
                <span className="font-medium text-[15px] text-[var(--color-bharat-connect)]">
                  Contract Reference Details
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="grid grid-cols-3 gap-y-4">
                  <div>
                    <p className="text-gray-500 text-sm">Receipt Advice No.</p>
                    <p className="font-medium">
                      {invoice?.contractReferenceDetails?.[0]
                        ?.receiptAdviceNo ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">
                      Contract Reference Date
                    </p>
                    <p className="font-medium">
                      {invoice?.contractReferenceDetails?.[0]
                        ?.receiptAdviceDate ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">
                      Batch Reference Number
                    </p>
                    <p className="font-medium">
                      {invoice?.contractReferenceDetails?.[0]
                        ?.batchReferenceNo ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">
                      Contract Reference No.
                    </p>
                    <p className="font-medium">
                      {invoice?.contractReferenceDetails?.[0]
                        ?.contractReferenceNo ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Other Reference No</p>
                    <p className="font-medium">
                      {invoice?.contractReferenceDetails?.[0]
                        ?.extraReferenceNo ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">
                      Project Reference No.
                    </p>
                    <p className="font-medium">
                      {invoice?.contractReferenceDetails?.[0]
                        ?.projectReferenceNo ?? "N/A"}
                    </p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="export-details"
              className="border-b border-gray-200"
            >
              <AccordionTrigger className="py-3 px-4">
                <span className="font-medium text-[15px] text-[var(--color-bharat-connect)]">
                  Export details
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="grid grid-cols-3 gap-y-4">
                  <div>
                    <p className="text-gray-500 text-sm">
                      Shipping Bill Number
                    </p>
                    <p className="font-medium">
                      {invoice?.exportDetails?.shipBillNo ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Shipping Bill Date</p>
                    <p className="font-medium">
                      {invoice?.exportDetails?.shipBillDate ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">
                      Port Code as per GST
                    </p>
                    <p className="font-medium">
                      {invoice?.exportDetails?.port ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Claiming refund</p>
                    <p className="font-medium">
                      {invoice?.exportDetails?.refundClaim ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Foreign Currency</p>
                    <p className="font-medium">
                      {invoice?.exportDetails?.foreignCurrency ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Code of Country</p>
                    <p className="font-medium">
                      {invoice?.exportDetails?.countryCode ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Export Duty</p>
                    <p className="font-medium">
                      {invoice?.exportDetails?.exportDuty ?? "N/A"}
                    </p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="eway-bill"
              className="border-b border-gray-200"
            >
              <AccordionTrigger className="py-3 px-4">
                <span className="font-medium text-[15px] text-[var(--color-bharat-connect)]">
                  E-way bill details
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="grid grid-cols-3 gap-y-4">
                  <div>
                    <p className="text-gray-500 text-sm">Transaction ID</p>
                    <p className="font-medium">
                      {invoice?.ewayBillDetail?.transporterId ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Name</p>
                    <p className="font-medium">
                      {invoice?.ewayBillDetail?.transporterName ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Mode</p>
                    <p className="font-medium">
                      {invoice?.ewayBillDetail?.transportMode ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Distance</p>
                    <p className="font-medium">
                      {invoice?.ewayBillDetail?.distance ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Document Number</p>
                    <p className="font-medium">
                      {invoice?.ewayBillDetail?.transportDocumentNo ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Document Date</p>
                    <p className="font-medium">
                      {invoice?.ewayBillDetail?.transportDocumentDate ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Vehicle Number</p>
                    <p className="font-medium">
                      {invoice?.ewayBillDetail?.vehicleNo ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Vehicle Type</p>
                    <p className="font-medium">
                      {invoice?.ewayBillDetail?.vehicleType ?? "N/A"}
                    </p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="recurring-payment"
              className="border-b border-gray-200"
            >
              <AccordionTrigger className="py-3 px-4">
                <span className="font-medium text-[15px] text-[var(--color-bharat-connect)]">
                  Recurring Payment Details
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="grid grid-cols-3 gap-y-4">
                  <div>
                    <p className="text-gray-500 text-sm">Original Invoice Id</p>
                    <p className="font-medium">
                      {invoice?.recurringPayments?.originalInvoiceId ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Frequency</p>
                    <p className="font-medium">
                      {invoice?.recurringPayments?.frequency ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">State Date</p>
                    <p className="font-medium">
                      {invoice?.recurringPayments?.startDate ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">End Date</p>
                    <p className="font-medium">
                      {invoice?.recurringPayments?.endDate ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Mandate Details</p>
                    <p className="font-medium">
                      {invoice?.recurringPayments?.mandateDetails ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">
                      Mandate Execution Date
                    </p>
                    <p className="font-medium">
                      {invoice?.recurringPayments?.mandateExecutionDate ??
                        "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Mandate Amount</p>
                    <p className="font-medium">
                      {invoice?.recurringPayments?.mandateAmount ?? "N/A"}
                    </p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="payment-milestones"
              className="border-b border-gray-200"
            >
              <AccordionTrigger className="py-3 px-4">
                <span className="font-medium text-[15px] text-[var(--color-bharat-connect)]">
                  Payment Milestones
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="grid grid-cols-3 gap-y-4">
                  <div>
                    <p className="text-gray-500 text-sm">Milestone Date</p>
                    <p className="font-medium">
                      {invoice?.paymentMilestones?.[0]?.milestoneDate ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Due Amount</p>
                    <p className="font-medium">
                      {invoice?.paymentMilestones?.[0]?.dueAmount ?? "N/A"}
                    </p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="shipping-term"
              className="border-b border-gray-200"
            >
              <AccordionTrigger className="py-3 px-4">
                <span className="font-medium text-[15px] text-[var(--color-bharat-connect)]">
                  Shipping Term Details
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="grid grid-cols-3 gap-y-4">
                  <div>
                    <p className="text-gray-500 text-sm">Terms</p>
                    <p className="font-medium">
                      {invoice?.shippingTermsDetails?.terms ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Bearing Party</p>
                    <p className="font-medium">
                      {invoice?.shippingTermsDetails?.bearingParty ?? "N/A"}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Shipping Charges</p>
                    <p className="font-medium">
                      {invoice?.shippingTermsDetails?.charges ?? "N/A"}
                    </p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="payment-details"
              className="border-b border-gray-200"
            >
              <AccordionTrigger className="py-3 px-4">
                <span className="font-medium text-[15px] text-[var(--color-bharat-connect)]">
                  Details for invoice payment
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="grid grid-row-3 gap-y-4">
                  <div className="flex justify-between">
                    <p className="text-gray-500 text-sm">
                      Total Invoice Amount Paid
                    </p>
                    <p className="font-medium">
                      ₹ {invoice?.invoicePaymentInfo?.totalPaidAmount ?? "N/A"}
                    </p>
                  </div>
                  <div className="flex justify-between">
                    <p className="text-gray-500 text-sm">
                      Total Invoice Amount Due
                    </p>
                    <p className="font-medium">
                      ₹ {invoice?.invoicePaymentInfo?.totalDueAmount ?? "N/A"}
                    </p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          {/* Action Buttons */}
          <div className="flex justify-center gap-4 p-4 mt-auto">
            {invoice?.statusTransition?.newStatus == "ACCEPTED" && (
              <Button
                className="flex-1 bg-[#0E7077] hover:bg-[#0E7077] text-white font-semibold"
                onClick={() => goForPayment()}
              >
                Go for Payment
              </Button>
            )}
            {invoiceParam?.type == "SENT TO BUYER" && (
              <>
                <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                  <SheetTrigger asChild>
                    <div className="flex justify-between w-full">
                      <Button
                        variant="outline"
                        className="h-12 border-[var(--color-rejected)] text-[var(--color-rejected)]"
                        onClick={() => handleConfirmInvoice("REJECT", "Unpaid")}
                      >
                        <img src={REJECT_ICON} style={{ height: "12px" }} />
                        <p className="underline">Reject</p>
                      </Button>
                      <Button
                        onClick={() => handleConfirmInvoice("RETURN", "Unpaid")}
                        variant="outline"
                        className="h-12 border-[var(--color-return)] text-[var(--color-return)] rounded-[8px]"
                      >
                        <img src={RETURN_ICON} style={{ height: "12px" }} />
                        <p className="underline">Return</p>
                      </Button>
                      <Button
                        onClick={() => handleConfirmInvoice("ACCEPT", "Unpaid")}
                        variant="outline"
                        className="h-12 border-[var(--color-accepted)] text-[var(--color-accepted)]"
                      >
                        <img src={ACCEPTED_ICON} style={{ height: "12px" }} />
                        <p className="underline">Accept</p>
                      </Button>
                    </div>
                  </SheetTrigger>
                  <SheetContent
                    side="bottom"
                    className="h-auto rounded-t-[16px]"
                  >
                    <SheetHeader className="text-center pb-4">
                      <SheetTitle className="text-left font-medium text-gray-700">
                        {`Are you sure want to ${actionStatus.toLowerCase()} the Invoice?`}
                      </SheetTitle>
                    </SheetHeader>
                    <Input
                      value={buyerRemarks}
                      onChange={(e) => setBuyerRemarks(e.target.value)}
                      className="bg-[#F3F3F3] h-[100px] rounded-[12px] mb-4 text-[#222]"
                    />
                    <div className="flex    gap-4 justify-center w-[100%]">
                      <Button
                        onClick={() => handleCancel()}
                        variant="outline"
                        className="flex-1 text-[#0E7077] border-[#0E7077] bg-transparent"
                      >
                        Cancel
                      </Button>
                      <Button
                        onClick={() => saveConfirmInvoice()}
                        className="flex-1 bg-[#0E7077] hover:bg-[#0E7077] text-white font-semibold"
                      >
                        Save Changes
                      </Button>
                    </div>
                  </SheetContent>
                </Sheet>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="flex justify-center items-center mb-[50px] h-[40vh]">
          <img src={EMPTY_DATA} className="w-20 h-20" />
        </div>
      )}
      <BBPSNPSTFooter />
    </PageLayout>
  );
};

export default InvoiceDetails;
