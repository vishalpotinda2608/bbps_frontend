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
  REJECT_ICON,
  RETURN_ICON,
  SECURE_PAYMENT,
  BHARAT_CONNECT_1,
  CALENDER,
  CANCELLED_ICON,
  CIRCLE_CHECK,
  EMPTY_DATA,
  PARTIALLY_PAYMENT,
  POWERDBY_NPST_BLACK,
  RELOAD_ICON,
  SEARCH_ICON,
  SENT_ICON,
  WARNING_ICON,
  INVOICE_BLUE,
} from "@/constants/images";
import { useLocation } from "react-router-dom";
import invoiceService, { ConfirmInvoice } from "@/services/api/invoiceService";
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
import proformaInvoiceService from "@/services/api/proformaService";
import { updateErrorDetails } from "@/store/slices/errorSlice";
// Mock invoice data with complete information

const ProformaInvoiceDetails = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const location = useLocation();
  const invoiceParam = location.state;
  const [invoice, setInvoice] = useState<any>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [actionStatus, setActionStatus] = useState("");
  const [buyerRemarks, setBuyerRemarks] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    const getInvoiceDetails = async () => {
      const response = await proformaInvoiceService.getInvoiceDetails(
        invoiceParam?.invoiceId
      );
      // Use response.data.proformaInvoice as the main invoice object
      setInvoice(response);
    };
    getInvoiceDetails();
  }, []);

  // Helper to get nested safely
  const get = (obj, path, fallback = "N/A") => {
    return (
      path.reduce(
        (acc, key) => (acc && acc[key] !== undefined ? acc[key] : null),
        obj
      ) ?? fallback
    );
  };

  const handleConfirmInvoice = (status) => {
    console.log(status);
    setActionStatus(status);
  };

  const saveConfirmInvoice = async () => {
    console.log(invoice);
    const payload: ConfirmInvoice = {
      invoiceConfirmationP: {
        objectId: invoice.invoiceId,
        buyerResponse: actionStatus,
        buyerRemarks: buyerRemarks,
        statusTransition: {
          fromStatus: invoice.proformaInvoice.statusTransition.currentStatus,
          toStatus: invoice.proformaInvoice.statusTransition.newStatus,
        },
      },
      b2bIds: {
        buyerB2BId: invoice.proformaInvoice.buyerDetails.b2bId,
        supplierB2BId: invoice.proformaInvoice.supplierDetails.b2bId,
      },
    };
    const response = await proformaInvoiceService.confirmInvoice(payload);
    console.log(response);

    if (response.statusCode === 201) {
      dispatch(
        updateErrorDetails({
          title: "Success",
          displayError: response.message,
          success: true,
        })
      );
    } else {
      console.log(response.message);
      dispatch(
        updateErrorDetails({
          title: "Failed",
          displayError: response.message,
          success: false,
        })
      );
    }
    setIsSheetOpen(false);
  };

  const handleCancel = () => {
    setIsSheetOpen(false);
  };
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
      "Partially Paid": [PARTIALLY_PAYMENT, "#949494"],
    };
    return {
      icon: colorIcons[status] ? colorIcons[status][0] : [CIRCLE_CHECK],
      color: colorIcons[status] ? colorIcons[status][1] : "#02AE47",
    };
  };

  return (
    <PageLayout onBack={() => navigate(-1)} isBottom={false} title="Profoma Invoice">
      {invoice && (
        <div className="flex relative flex-col min-h-[calc(100vh-120px)] m-4 rounded-[10px] bg-[#fff]">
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
                <p className="font-semibold text-base">00124356</p>
              </div>

              {/* Status */}
              <div className="mb-2">
                <p className="text-sm text-[#042A2F]">Status</p>
                <div className="flex items-center gap-1">
                  <img
                    className="h-4 w-4"
                    src={handleIconColor(get(invoice, [
                      "proformaInvoice",
                      "statusTransition",
                      "newStatus",
                    ])).icon}
                    alt="status"
                  />
                  <span
                    className="font-medium"
                    style={{ color: handleIconColor(get(invoice, [
                      "proformaInvoice",
                      "statusTransition",
                      "newStatus",
                    ])).color }}
                  >
                    {get(invoice, [
                      "proformaInvoice",
                      "statusTransition",
                      "newStatus",
                    ])}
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
                <div className="grid grid-cols-2 gap-y-4">
                  {/* <div>
                    <p className="text-gray-500 text-sm">Invoice Number</p>
                    <p className="font-medium">
                      {get(invoice, [
                        "proformaInvoice",
                        "supplierInvoiceNumber",
                      ])}
                    </p>
                  </div> */}
                  <div>
                    <p className="text-gray-500 text-sm">Version</p>
                    <p className="font-medium">
                      {get(invoice, [
                        "proformaInvoice",
                        "objectVersion",
                        "currentVersion",
                      ])}
                    </p>
                  </div>
                  {/* <div>
                    <p className="text-gray-500 text-sm">Invoice Status</p>
                    <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full bg-blue-500 mr-1"></div>
                      <span className="text-blue-500 text-sm">
                        {get(invoice, [
                          "proformaInvoice",
                          "statusTransition",
                          "newStatus",
                        ])}
                      </span>
                    </div>
                  </div> */}
                  <div>
                    <p className="text-gray-500 text-sm">Creation Date</p>
                    <p className="font-medium">
                      {get(invoice, ["proformaInvoice", "ts"])}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Start Date</p>
                    <p className="font-medium">
                      {get(invoice, [
                        "proformaInvoice",
                        "invoiceReferenceDetails",
                        "startDate",
                      ])}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">End Date</p>
                    <p className="font-medium">
                      {get(invoice, [
                        "proformaInvoice",
                        "invoiceReferenceDetails",
                        "endDate",
                      ])}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Tax Scheme</p>
                    <p className="font-medium">
                      {get(invoice, [
                        "proformaInvoice",
                        "transactionDetails",
                        "taxScheme",
                      ])}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Supply Type</p>
                    <p className="font-medium">
                      {get(invoice, [
                        "proformaInvoice",
                        "transactionDetails",
                        "supplyType",
                      ])}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Tax Liability</p>
                    <p className="font-medium">
                      {get(invoice, [
                        "proformaInvoice",
                        "transactionDetails",
                        "reverseChargeTax",
                      ])}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">E-Commerce GSTIN</p>
                    <p className="font-medium">
                      {get(invoice, [
                        "proformaInvoice",
                        "transactionDetails",
                        "ecommerceGstin",
                      ])}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">IGST Chargeable</p>
                    <p className="font-medium">
                      {get(invoice, [
                        "proformaInvoice",
                        "transactionDetails",
                        "igstChargable",
                      ])}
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
                {get(invoice, [
                  "proformaInvoice",
                  "invoiceReferenceDetails",
                ]) ? (
                  <div className="grid grid-cols-3 gap-y-4">
                    <div>
                      <p className="text-gray-500 text-sm">Remarks</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "invoiceReferenceDetails",
                          "remarks",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Start Date</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "invoiceReferenceDetails",
                          "startDate",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">End Date</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "invoiceReferenceDetails",
                          "endDate",
                        ])}
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">
                    No invoice reference details available
                  </p>
                )}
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
                      {get(invoice, [
                        "precedingInvoiceDetails",
                        "0",
                        "invoiceNumber",
                      ])}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Date</p>
                    <p className="font-medium">
                      {get(invoice, ["precedingInvoiceDetails", "0", "date"])}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">
                      Other Reference Details
                    </p>
                    <p className="font-medium">
                      {get(invoice, [
                        "precedingInvoiceDetails",
                        "0",
                        "otherReferenceNo",
                      ])}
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
                {get(invoice, ["proformaInvoice", "poDetail"]) ? (
                  <div className="grid grid-cols-3 gap-y-4">
                    <div>
                      <p className="text-gray-500 text-sm">PO ID</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "poDetail",
                          "poObjId",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Date</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "poDetail",
                          "poDate",
                        ])}
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">
                    No purchase order details available
                  </p>
                )}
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
                        {get(invoice, [
                          "proformaInvoice",
                          "supplierDetails",
                          "b2bId",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">GSTIN</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "supplierDetails",
                          "gstin",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Legal Name</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "supplierDetails",
                          "legalName",
                        ])}
                      </p>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">Address</h4>
                    <div className="grid grid-cols-3 gap-y-4">
                      <div>
                        <p className="text-gray-500 text-sm">Address Type</p>
                        <p className="font-medium">
                          {get(invoice, [
                            "proformaInvoice",
                            "supplierDetails",
                            "address",
                            "type",
                          ])}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">Address Line 1</p>
                        <p className="font-medium">
                          {get(invoice, [
                            "proformaInvoice",
                            "supplierDetails",
                            "address",
                            "addressLine1",
                          ])}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">Address Line 2</p>
                        <p className="font-medium">
                          {get(invoice, [
                            "proformaInvoice",
                            "supplierDetails",
                            "address",
                            "addressLine2",
                          ])}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">State</p>
                        <p className="font-medium">
                          {get(invoice, [
                            "proformaInvoice",
                            "supplierDetails",
                            "address",
                            "state",
                          ])}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">Country</p>
                        <p className="font-medium">
                          {get(invoice, [
                            "proformaInvoice",
                            "supplierDetails",
                            "address",
                            "country",
                          ])}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">City</p>
                        <p className="font-medium">
                          {get(invoice, [
                            "proformaInvoice",
                            "supplierDetails",
                            "address",
                            "city",
                          ])}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">Pin Code</p>
                        <p className="font-medium">
                          {get(invoice, [
                            "proformaInvoice",
                            "supplierDetails",
                            "address",
                            "pincode",
                          ])}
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
                          {get(invoice, [
                            "proformaInvoice",
                            "supplierDetails",
                            "contactNumber",
                            "phoneNumber",
                          ])}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">Email</p>
                        <p className="font-medium">
                          {get(invoice, [
                            "proformaInvoice",
                            "supplierDetails",
                            "email",
                          ])}
                        </p>
                      </div>
                    </div>
                  </div>
                  {/* Bank Account Details may be null */}
                  {get(invoice, [
                    "proformaInvoice",
                    "supplierBankAccountDetails",
                  ]) && (
                    <div>
                      <h4 className="font-medium mb-2">Bank Account Details</h4>
                      <div className="grid grid-cols-3 gap-y-4">
                        <div>
                          <p className="text-gray-500 text-sm">
                            Account Number
                          </p>
                          <p className="font-medium">
                            {get(invoice, [
                              "proformaInvoice",
                              "supplierBankAccountDetails",
                              "accountNumber",
                            ])}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-500 text-sm">IFSC</p>
                          <p className="font-medium">
                            {get(invoice, [
                              "proformaInvoice",
                              "supplierBankAccountDetails",
                              "ifsc",
                            ])}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-500 text-sm">
                            Beneficiary Name
                          </p>
                          <p className="font-medium">
                            {get(invoice, [
                              "proformaInvoice",
                              "supplierBankAccountDetails",
                              "beneficiaryName",
                            ])}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-500 text-sm">Nick Name</p>
                          <p className="font-medium">
                            {get(invoice, [
                              "proformaInvoice",
                              "supplierBankAccountDetails",
                              "nickName",
                            ])}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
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
                {Array.isArray(invoice.proformaInvoice?.itemListPS) &&
                invoice.proformaInvoice.itemListPS.length > 0 ? (
                  invoice.proformaInvoice.itemListPS.map((item, index) => {
                    const isOpen = openIndex === index;
                    return (
                      <Collapsible
                        key={index}
                        open={isOpen}
                        onOpenChange={(open) =>
                          setOpenIndex(open ? index : null)
                        }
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
                              <p className="font-medium">
                                {item.itemCode || " -"}
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-600">
                                Description
                              </p>
                              <p className="font-medium">
                                {item.productDescription || " -"}
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-600">HSN Code</p>
                              <p className="font-medium">
                                {item.hsnCode || " -"}
                              </p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-600">Bar Code</p>
                              <p className="font-medium">
                                {item.barCode || " -"}
                              </p>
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
                                  {item.batchDetails.batchNumber || "-"}
                                </p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">
                                  Expiry Date
                                </p>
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
                                <p className="text-sm text-gray-600">
                                  Quantity
                                </p>
                                <p className="font-medium">
                                  {item.quantity || " -"}
                                </p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">
                                  Free Quantity
                                </p>
                                <p className="font-medium">
                                  {item.freeQuantity || " -"}
                                </p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Units</p>
                                <p className="font-medium">
                                  {item.unit || " -"}
                                </p>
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
                                  ₹ {item.unitPrice || "0"}
                                </p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">
                                  Total Amount
                                </p>
                                <p className="font-medium">
                                  ₹ {item.totalAmt || "0"}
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
                              {item.itemValueDetails.map((additional) => {
                                return (
                                  <>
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
                                    {additional.type ==
                                      "STATECESNONADVLAMT" && (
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
                                <p className="text-sm text-gray-600">
                                  Tax Name
                                </p>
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
                                  {"0"}
                                </p>
                              </div>
                            </div>
                          </div>
                        </CollapsibleContent>
                      </Collapsible>
                    );
                  })
                ) : (
                  <p className="text-gray-500 text-sm">
                    No item details available
                  </p>
                )}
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
                {get(invoice, ["proformaInvoice", "advancePaymentDetails"]) ? (
                  <div className="grid grid-cols-3 gap-y-4">
                    <div>
                      <p className="text-gray-500 text-sm">Payee Name</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "advancePaymentDetails",
                          "payeeName",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Mode of Payment</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "advancePaymentDetails",
                          "mode",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Payment Terms</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "advancePaymentDetails",
                          "paymentTerms",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">
                        Payment Instruction
                      </p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "advancePaymentDetails",
                          "paymentInstruction",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Payment Transfer</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "advancePaymentDetails",
                          "creditTransfer",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Direct Debit</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "advancePaymentDetails",
                          "directDebit",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Credit Days</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "advancePaymentDetails",
                          "creditDays",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Paid Amount</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "advancePaymentDetails",
                          "paidAmount",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Amount Due</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "advancePaymentDetails",
                          "pendingDueAmount",
                        ])}
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">
                    No advance payment details available
                  </p>
                )}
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
                {get(invoice, ["proformaInvoice", "contractReferenceDetail"]) &&
                get(invoice, [
                  "proformaInvoice",
                  "contractReferenceDetail",
                  "0",
                ]) ? (
                  <div className="grid grid-cols-3 gap-y-4">
                    <div>
                      <p className="text-gray-500 text-sm">
                        Receipt Advice No.
                      </p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "contractReferenceDetail",
                          "0",
                          "receiptAdviceNo",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">
                        Contract Reference Date
                      </p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "contractReferenceDetail",
                          "0",
                          "receiptAdviceDate",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">
                        Batch Reference Number
                      </p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "contractReferenceDetail",
                          "0",
                          "batchReferenceNo",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">
                        Contract Reference No.
                      </p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "contractReferenceDetail",
                          "0",
                          "contractReferenceNo",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">
                        Other Reference No
                      </p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "contractReferenceDetail",
                          "0",
                          "extraReferenceNo",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">
                        Project Reference No.
                      </p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "contractReferenceDetail",
                          "0",
                          "projectReferenceNo",
                        ])}
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">
                    No contract reference details available
                  </p>
                )}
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
                {get(invoice, ["proformaInvoice", "exportDetails"]) ? (
                  <div className="grid grid-cols-3 gap-y-4">
                    <div>
                      <p className="text-gray-500 text-sm">
                        Shipping Bill Number
                      </p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "exportDetails",
                          "shipBillNo",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">
                        Shipping Bill Date
                      </p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "exportDetails",
                          "shipBillDate",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">
                        Port Code as per GST
                      </p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "exportDetails",
                          "port",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Claiming refund</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "exportDetails",
                          "refundClaim",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Foreign Currency</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "exportDetails",
                          "foreignCurrency",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Code of Country</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "exportDetails",
                          "countryCode",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Export Duty</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "exportDetails",
                          "exportDuty",
                        ])}
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">
                    No export details available
                  </p>
                )}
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
                {get(invoice, ["proformaInvoice", "ewayBillDetail"]) ? (
                  <div className="grid grid-cols-3 gap-y-4">
                    <div>
                      <p className="text-gray-500 text-sm">Transaction ID</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "ewayBillDetail",
                          "transporterId",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Name</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "ewayBillDetail",
                          "transporterName",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Mode</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "ewayBillDetail",
                          "transportMode",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Distance</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "ewayBillDetail",
                          "distance",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Document Number</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "ewayBillDetail",
                          "transportDocumentNo",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Document Date</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "ewayBillDetail",
                          "transportDocumentDate",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Vehicle Number</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "ewayBillDetail",
                          "vehicleNo",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Vehicle Type</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "ewayBillDetail",
                          "vehicleType",
                        ])}
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">
                    No e-way bill details available
                  </p>
                )}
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
                {get(invoice, ["proformaInvoice", "recurringPayments"]) ? (
                  <div className="grid grid-cols-3 gap-y-4">
                    <div>
                      <p className="text-gray-500 text-sm">
                        Original Invoice Id
                      </p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "recurringPayments",
                          "originalInvoiceId",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Frequency</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "recurringPayments",
                          "frequency",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Start Date</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "recurringPayments",
                          "startDate",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">End Date</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "recurringPayments",
                          "endDate",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Mandate Details</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "recurringPayments",
                          "mandateDetails",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">
                        Mandate Execution Date
                      </p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "recurringPayments",
                          "mandateExecutionDate",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Mandate Amount</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "recurringPayments",
                          "mandateAmount",
                        ])}
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">
                    No recurring payment details available
                  </p>
                )}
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
                {get(invoice, ["proformaInvoice", "paymentMilestone"]) &&
                get(invoice, ["proformaInvoice", "paymentMilestone", "0"]) ? (
                  <div className="grid grid-cols-3 gap-y-4">
                    <div>
                      <p className="text-gray-500 text-sm">Milestone Date</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "paymentMilestone",
                          "0",
                          "milestoneDate",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Due Amount</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "paymentMilestone",
                          "0",
                          "dueAmount",
                        ])}
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">
                    No payment milestone details available
                  </p>
                )}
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
                {get(invoice, ["proformaInvoice", "shippingTermsDetails"]) ? (
                  <div className="grid grid-cols-3 gap-y-4">
                    <div>
                      <p className="text-gray-500 text-sm">Terms</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "shippingTermsDetails",
                          "terms",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Bearing Party</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "shippingTermsDetails",
                          "bearingParty",
                        ])}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Shipping Charges</p>
                      <p className="font-medium">
                        {get(invoice, [
                          "proformaInvoice",
                          "shippingTermsDetails",
                          "charges",
                        ])}
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">
                    No shipping term details available
                  </p>
                )}
              </AccordionContent>
            </AccordionItem>

                <div className=" absolute bottom-[-2] w-full left-0 rounded-[12px] p-4  bg-[#515151] grid grid-row-3 gap-y-4">
                  <div className="flex justify-between">
                    <p className="text-[#FFFFFF] text-sm">
                      Total Invoice Amount Paid
                    </p>
                    <p className="font-medium text-[#2CD1D5]">
                      ₹{" "}
                      {get(
                        invoice,
                        [
                          "proformaInvoice",
                          "valueDetails",
                          "totalInvoiceValue",
                        ],
                        get(invoice, ["totalInvoiceValue"], "0")
                      )}
                    </p>
                  </div>
                  <div className="flex justify-between">
                    <p className="text-[#FFFFFF] text-sm">
                      Total Invoice Amount Due
                    </p>
                    <p className="font-medium text-[#2CD1D5]">
                      ₹{" "}
                      {get(
                        invoice,
                        [
                          "proformaInvoice",
                          "invoicePaymentInfo",
                          "totalDueAmount",
                        ],
                        get(invoice, ["totalDueAmount"], "0")
                      )}
                    </p>
                  </div>
                </div>

            {/* <AccordionItem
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
                      ₹{" "}
                      {get(
                        invoice,
                        [
                          "proformaInvoice",
                          "valueDetails",
                          "totalInvoiceValue",
                        ],
                        get(invoice, ["totalInvoiceValue"], "0")
                      )}
                    </p>
                  </div>
                  <div className="flex justify-between">
                    <p className="text-gray-500 text-sm">
                      Total Invoice Amount Due
                    </p>
                    <p className="font-medium">
                      ₹{" "}
                      {get(
                        invoice,
                        [
                          "proformaInvoice",
                          "invoicePaymentInfo",
                          "totalDueAmount",
                        ],
                        get(invoice, ["totalDueAmount"], "0")
                      )}
                    </p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem> */}
          </Accordion>

          {/* Action Buttons */}
          <div className="flex justify-center gap-4 p-4 mt-auto">
            {(get(invoice, [
              "proformaInvoice",
              "statusTransition",
              "currentStatus",
            ]) == "Partially Paid" ||
              get(invoice, [
                "proformaInvoice",
                "statusTransition",
                "currentStatus",
              ]) == "Due Invoice") && (
              <Button
                variant="outline"
                className="flex-1 h-12 border-[var(--color-primary)] text-[var(--color-primary)] rounded-[8px]"
              >
                <img src={SECURE_PAYMENT} style={{ height: "12px" }} />
                Payment
              </Button>
            )}
            {invoiceParam?.type == "SENT TO BUYER" && (
              <div className="flex z-4 fixed bottom-0 gap-4 px-5 py-4 self-center bg-[#98EFCE] justify-center w-full">
                <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                  <SheetTrigger asChild>
                    <div className="flex justify-between w-full">
                      <Button
                        variant="outline"
                        className=" h-12 border-[var(--color-rejected)] text-[var(--color-rejected)]"
                        onClick={() => handleConfirmInvoice("Rejected")}
                      >
                        <img src={REJECT_ICON} style={{ height: "12px" }} />
                        <p className="underline">Reject</p>
                      </Button>
                      <Button
                        onClick={() => handleConfirmInvoice("Returned")}
                        variant="outline"
                        className="h-12 border-[var(--color-return)] text-[var(--color-return)] rounded-[8px]"
                      >
                        <img src={RETURN_ICON} style={{ height: "12px" }} />
                        <p className="underline">Return</p>
                      </Button>
                      <Button
                        onClick={() => handleConfirmInvoice("Accepted")}
                        variant="outline"
                        className=" h-12 border-[var(--color-accepted)] text-[var(--color-accepted)] "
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
                        {`Are you sure want to ${actionStatus
                          .toLowerCase()
                          .slice(0, -2)} the Invoice?`}
                      </SheetTitle>
                    </SheetHeader>
                    <Input
                      value={buyerRemarks}
                      onChange={(e) => setBuyerRemarks(e.target.value)}
                      className="bg-[#F3F3F3] h-[100px] rounded-[12px] mb-4 text-[#222]"
                    />{" "}
                    <div className="flex flex-row gap-3 pb-6">
                      <Button
                        onClick={() => handleCancel()}
                        variant="outline"
                        className="bg-gray-200 text-[#979797] border-[#979797] hover:bg-gray-300  rounded-[12px] h-12 w-full"
                      >
                        Cancel
                      </Button>
                      <Button
                        onClick={() => saveConfirmInvoice()}
                        className="bg-[#09A0DC] text-white hover:bg-[#09A0DC]/90 rounded-[12px] h-12 w-full"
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
      )}
    </PageLayout>
  );
};

export default ProformaInvoiceDetails;
