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
  CIRCLE_CHECK,
  REJECT_ICON,
  RETURN_ICON,
  SECURE_PAYMENT,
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
import { updateErrorDetails } from "@/store/slices/errorSlice";
// Mock invoice data with complete information
const invoiceData = {
  invoiceDetails: {
    invoiceNumber: "V14",
    value: "₹ 1,54.00",
    status: "Sent to Buyer",
    invoiceDate: "26-02-2025",
    dueDate: "01-04-2025",
    creationDate: "11:02 AM",
    version: "V1.4",
    currentOwner: "Lorem ipsum",
    taxScheme: "GST",
    supplyType: "B2B",
    taxLiability: "Yes",
    eCommerceGstin: "GST056498GHTF03",
    igstChargeable: "Yes",
    productClassification: "Handloom",
    supplier: "Lorem ipsum",
    gstin: "29TABCP8975A1ZA",
  },
  invoiceReference: {
    remarks: "Creating PO",
    startDate: "01-04-2025",
    endDate: "01-04-2025",
  },
  linkedInvoice: {
    linkedNumber: "00243",
    date: "26-02-2025",
    otherReference: "Lorem Ipsum",
  },
  purchaseDetails: {
    poID: "0010848304243",
    date: "26-02-2025",
  },
  supplierDetails: {
    b2bId: "0803129323898",
    GSTIN: "GST9747343GSGG03",
    legalName: "Handloom",
    address: {
      addressType: "Registered Address",
      line1: "C-34, Block C",
      line2: "Sector 82, Noida",
      state: "Uttar Pradesh",
      country: "India",
      pinCode: "343533",
    },
    contactDetails: {
      mobileNo: "97797973493",
      email: "diwakar@gmail.com",
    },
    bankAccountDetails: {
      accountNumber: "34083084023",
      ifsc: "ICICI03480234",
      beneficiaryName: "Diwakar Patel",
      nickName: "Diwakar",
    },
  },
  productDetails: {
    items: {
      orderLineReference: "000564032432",
      productSerialNumber: "000564032432",
      ItemCode: "000564032432",
      productDescription: "000564032432",
      hsnCode: "000564032432",
      barCode: "000564032432",
      batchNumber: "#BH2384687G",
      expiryDate: "09-05-2028",
      batchWarrantyDate: "09-05-2028",
    },
    quantity: {
      quantity: 1,
      freeQuantity: 1,
      unit: 100,
    },

    pricing: {
      unitPrice: 150,
      totalAmount: 150,
    },
    otherCharges: {
      assessableAmount: 10.0,
      preTax: 10.0,
      cgstAmount: 10.0,
      sgstAmount: 10.0,
      ugstAmount: 10.0,
      igstAmount: 10.0,
      cessAmount: 10.0,
      cessNonAdvolAmount: 10.0,
      stateCessAmount: 10.0,
      stateCessNonAdvolAmount: 10.0,
      otherTaxTitle: "5.00%",
      totalTaxes: 100.0,
      sumOfOtherCharges: 1100.0,
    },
  },
  advancePayment: {
    payeeName: "Vishal",
    modeOfPayment: "Bank Account",
    paymentTerm: "lorem Ipsum",
    paymentInstruction: "Lorem Ipsum",
    creditTransfer: "lorem ipsum",
    directCredit: "lorem ipsum",
    creditDays: "4 Days",
    paidAmount: "1000.00",
    amountDue: 600,
  },

  contractReference: {
    receiptAdviceNo: "000654023423",
    receiptAdviceDate: "26/02/25",
    batchReferenceNo: "000654023423",
    contractReferenceNo: "000654023423",
    otherReferenceNo: "000654023423",
    projectReferenceNo: "000654023423",
  },
  exportDetails: {
    shippingBillNumber: "000654023423",
    shippingBillDate: "29-02-2025",
    portCodeAsGst: "6698749",
    claimingRefund: "Yes",
    foreignCurrency: "Rupees",
    codeOfCountry: "522",
    exportDuty: "Lorem Ipsum",
  },
  ewayBill: {
    transactionID: "ID247937439",
    name: "Subham",
    mode: "Transport",
    distance: "11 KM",
    documentNumber: "000654023423",
    documentDate: "29-02-2025",
    vehicleNo: "MH 04 8784",
    vehicleType: "2 Wheeler",
  },

  recurringPayment: {
    originalInvoiceId: "INV000654023423",
    frequency: "monthly",
    startDate: "26-02-2025",
    endDate: "26-02-2025",
    mandateDetails: "Lorem Ipsum",
    mandateExeDate: "26-02-2025",
    mandateAmount: "Yes",
  },
  paymentMilestones: {
    milestoneDate: "26-02-2025",
    dueAmount: "000654023423",
  },
  shippingTerms: {
    term: "000654023423",
    bearingParty: "Lorem Ipsum",
    shippingCharges: "Lorem Ipsum",
  },
  paymentDetails: {
    totalInvoiceAmountPaid: 2800,
    totalInvoiceAmountDue: 600,
  },
};

const ProfomaInvoiceDetails = () => {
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
      const response = await invoiceService.getInvoiceDetails(
        invoiceParam?.invoiceId
      );
      setInvoice(response.invoice);
      console.log(invoice);
    };
    getInvoiceDetails();
  }, []);

  const handleConfirmInvoice = (status) => {
    console.log(status);
    setActionStatus(status);
  };

  const saveConfirmInvoice = async () => {
    console.log(invoice);
    const payload: ConfirmInvoice = {
      invoiceConfirmation: {
        objectId: invoice.objectId,
        buyerResponse: actionStatus,
        buyerRemarks: buyerRemarks,
        statusTransition: {
          fromStatus: invoice.currentStatus,
          toStatus: invoice.newStatus,
        },
      },
      b2bIds: {
        buyerB2BId: invoice.buyerDetails.b2bId,
        supplierB2BId: invoice.supplierDetails.b2bId,
      },
    };
    const response = await invoiceService.confirmInvoice(payload);

    if (response.statusCode == 201) {
      dispatch(
        updateErrorDetails({
          title: "Success",
          displayError: "Confirm Invoice sucessfully",
          success: true,
        })
      );
    } else {
      updateErrorDetails({
        title: "Failed",
        displayError: "Failed to confirm invoice",
        success: false,
      });
    }
    setIsSheetOpen(false);
  };

  const handleCancel = () => {
    setIsSheetOpen(false);
  };
  // const sumOfOtherAmount = (item, otherAmount) => {
  //   const excludeTypes = ["DISCOUNT", "PRETAXVAL"];
  //   const totalTax = item.itemValueDetails.reduce((sum, item) => {
  //     if (!excludeTypes.includes(item.type)) {
  //       return sum + item.value;
  //     }
  //     return sum;
  //   }, 0);

  //   const discount = item.itemValueDetails.find(
  //     (item) => item.type == "DISCOUNT"
  //   ).value || 0;
  //   const preTax = item.itemValueDetails.find(
  //     (item) => item.type == "PRETAXVAL"
  //   ).value || 0;
  //   console.log(totalTax, discount, preTax);
  //   return (
  //     preTax +
  //     totalTax +
  //     parseFloat(otherAmount) -
  //     ((preTax + totalTax + parseFloat(otherAmount)) * discount) / 100
  //   );
  // };

  return (
    <PageLayout onBack={() => navigate(-1)} isBottom={false} title="Profoma Invoice">
      {invoice && (
        <div className="flex flex-col min-h-[calc(100vh-120px)] pt-2">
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
                      {invoice.supplierInvoiceNumber}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Version</p>
                    <p className="font-medium">
                      {invoice.objectVersion.currentVersion}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Invoice Status</p>
                    <div className="flex items-center">
                      <div className="w-3 h-3 rounded-full bg-blue-500 mr-1"></div>
                      <span className="text-blue-500 text-sm">
                        {invoice.statusTransition.currentStatus}
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Creation Date</p>
                    <p className="font-medium">
                      {invoiceData.invoiceDetails.creationDate}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Start Date</p>
                    <p className="font-medium">
                      {invoice.invoiceReferenceDetails.invoiceStartDate}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">End Date</p>
                    <p className="font-medium">
                      {invoice.invoiceReferenceDetails.invoiceEndDate}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Tax Scheme</p>
                    <p className="font-medium">
                      {invoice.transactionDetails.taxScheme}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Supply Type</p>
                    <p className="font-medium">
                      {invoice.transactionDetails.supplyType}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Tax Liability</p>
                    <p className="font-medium">
                      {invoice.transactionDetails.reverseChargeTax}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">E-Commerce GSTIN</p>
                    <p className="font-medium">
                      {invoice.transactionDetails.eCommerceGstin}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">IGST Chargeable</p>
                    <p className="font-medium">
                      {invoice.transactionDetails.igstChargable}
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
                      {invoice.invoiceReferenceDetails.invoiceRemarks}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Start Date</p>
                    <p className="font-medium">
                      {invoice.invoiceReferenceDetails.invoiceStartDate}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">End Date</p>
                    <p className="font-medium">
                      {invoice.invoiceReferenceDetails.invoiceEndDate}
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
                      {invoice.precedingInvoiceDetails[0].invoiceNumber}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Date</p>
                    <p className="font-medium">
                      {invoice.precedingInvoiceDetails[0].date}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">
                      Other Reference Details
                    </p>
                    <p className="font-medium">
                      {invoice.precedingInvoiceDetails[0].otherReferenceNo}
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
                      {invoice.poDetails[0].poObjId}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Date</p>
                    <p className="font-medium">{invoice.poDetails[0].poDate}</p>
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
                        {invoice.supplierDetails.b2bId}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">GSTIN</p>
                      <p className="font-medium">
                        {invoice.supplierDetails.gstin}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Legal Name</p>
                      <p className="font-medium">
                        {invoice.supplierDetails.legalName}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Address</h4>
                    <div className="grid grid-cols-3 gap-y-4">
                      <div>
                        <p className="text-gray-500 text-sm">Address Type</p>
                        <p className="font-medium">
                          {invoice.supplierDetails.address.type}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">Address Line 1</p>
                        <p className="font-medium">
                          {invoice.supplierDetails.address.addressLine1}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">Address Line 2</p>
                        <p className="font-medium">
                          {invoice.supplierDetails.address.addressLine2}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">State</p>
                        <p className="font-medium">
                          {invoice.supplierDetails.address.state}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">Country</p>
                        <p className="font-medium">
                          {invoice.supplierDetails.address.country}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">City</p>
                        <p className="font-medium">
                          {invoice.supplierDetails.address.city}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">Pin Code</p>
                        <p className="font-medium">
                          {invoice.supplierDetails.address.pinCode}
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
                          {invoiceData.supplierDetails.contactDetails.mobileNo}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">Email</p>
                        <p className="font-medium">
                          {invoiceData.supplierDetails.contactDetails.email}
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
                          {
                            invoiceData.supplierDetails.bankAccountDetails
                              .accountNumber
                          }
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">IFSC</p>
                        <p className="font-medium">
                          {invoiceData.supplierDetails.bankAccountDetails.ifsc}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">
                          Beneficiary Name
                        </p>
                        <p className="font-medium">
                          {
                            invoiceData.supplierDetails.bankAccountDetails
                              .beneficiaryName
                          }
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500 text-sm">Nick Name</p>
                        <p className="font-medium">
                          {
                            invoiceData.supplierDetails.bankAccountDetails
                              .nickName
                          }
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
                {invoice.itemLists.map((item, index) => {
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
                                  {'0'}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CollapsibleContent>
                    </Collapsible>
                  );
                })}
              </AccordionContent>
            </AccordionItem>

            {/* <AccordionItem
              value="quantity-details"
              className="border-b border-gray-200"
            >
              <AccordionTrigger className="py-3 px-4">
                <span className="font-medium text-[15px] text-[var(--color-bharat-connect)]">
                  Quantity Details
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="grid grid-cols-3 gap-y-4">
                  <div>
                    <p className="text-gray-500 text-sm">Quantity</p>
                    <p className="font-medium">
                      {invoiceData.productDetails.quantity.quantity}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Free Quantity</p>
                    <p className="font-medium">
                      {invoiceData.productDetails.quantity.freeQuantity}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Unit</p>
                    <p className="font-medium">
                      {invoiceData.productDetails.quantity.unit}
                    </p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="item-pricing"
              className="border-b border-gray-200"
            >
              <AccordionTrigger className="py-3 px-4">
                <span className="font-medium text-[15px] text-[var(--color-bharat-connect)]">
                  Item Pricing
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div className="grid grid-cols-3 gap-y-4">
                  <div>
                    <p className="text-gray-500 text-sm">Unit Price</p>
                    <p className="font-medium">
                      ₹ {invoiceData.productDetails.pricing.unitPrice}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Total Amount</p>
                    <p className="font-medium">
                      ₹ {invoiceData.productDetails.pricing.totalAmount}
                    </p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem
              value="other-charges"
              className="border-b border-gray-200"
            >
              <AccordionTrigger className="py-3 px-4">
                <span className="font-medium text-[15px] text-[var(--color-bharat-connect)]">
                  Other Charges
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-4 pb-4">
                <div>
                  <p className="text-gray-500 text-sm">Assessable Amount</p>
                  <p className="font-medium">
                    {invoiceData.productDetails.otherCharges.assessableAmount}
                  </p>
                </div>
                <h2 className="text-gray-500 mt-4">Other taxes</h2>

                <div className="grid grid-cols-3 gap-y-4">
                  <div>
                    <p className="text-gray-500 text-sm">Pre-Tax</p>
                    <p className="font-medium">
                      {invoiceData.productDetails.otherCharges.preTax}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">CGST Amount</p>
                    <p className="font-medium">
                      ₹ {invoiceData.productDetails.otherCharges.cgstAmount}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">SGST Amount</p>
                    <p className="font-medium">
                      ₹ {invoiceData.productDetails.otherCharges.sgstAmount}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">UGST Amount</p>
                    <p className="font-medium">
                      ₹ {invoiceData.productDetails.otherCharges.ugstAmount}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">IGST Amount</p>
                    <p className="font-medium">
                      ₹ {invoiceData.productDetails.otherCharges.igstAmount}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">CESS Amount</p>
                    <p className="font-medium">
                      ₹ {invoiceData.productDetails.otherCharges.cessAmount}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">
                      CESS Non-Advol Amount
                    </p>
                    <p className="font-medium">
                      ₹{" "}
                      {
                        invoiceData.productDetails.otherCharges
                          .cessNonAdvolAmount
                      }
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">STATE CESS Amount</p>
                    <p className="font-medium">
                      ₹{" "}
                      {invoiceData.productDetails.otherCharges.stateCessAmount}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">
                      STATE CESS Non-Advol Amount
                    </p>
                    <p className="font-medium">
                      ₹{" "}
                      {
                        invoiceData.productDetails.otherCharges
                          .stateCessNonAdvolAmount
                      }
                    </p>
                  </div>
                </div>
                <h2 className="text-gray-500 mt-4">Other taxes</h2>
                <div className="grid grid-cols-3 gap-y-4">
                  <div>
                    <p className="text-gray-500 text-sm">Other Tax Title</p>
                    <p className="font-medium">
                      {invoiceData.productDetails.otherCharges.otherTaxTitle}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-500 text-sm">Total Taxes</p>
                    <p className="font-medium">
                      ₹ {invoiceData.productDetails.otherCharges.totalTaxes}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">
                      Sum of Other Charges
                    </p>
                    <p className="font-medium">
                      ₹{" "}
                      {
                        invoiceData.productDetails.otherCharges
                          .sumOfOtherCharges
                      }
                    </p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem> */}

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
                      ₹ {invoice.advancePaymentDetails.payeeName}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Mode of Payment</p>
                    <p className="font-medium">
                      {invoice.advancePaymentDetails.mode}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Payment Terms</p>
                    <p className="font-medium">
                      {invoice.advancePaymentDetails.paymentTerms}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Payment Instruction</p>
                    <p className="font-medium">
                      ₹ {invoice.advancePaymentDetails.paymentInstruction}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Payment Transfer</p>
                    <p className="font-medium">
                      {invoice.advancePaymentDetails.creditTransfer}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Direct Debit</p>
                    <p className="font-medium">
                      {invoice.advancePaymentDetails.directDebit}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Credit Days</p>
                    <p className="font-medium">
                      ₹ {invoice.advancePaymentDetails.creditDays}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Paid Amount</p>
                    <p className="font-medium">
                      {invoice.advancePaymentDetails.paidAmount}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Amount Due</p>
                    <p className="font-medium">
                      {invoice.advancePaymentDetails.pendingDueAmount}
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
                      {invoice.contractReferenceDetails[0].receiptAdviceNo}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">
                      Contract Reference Date
                    </p>
                    <p className="font-medium">
                      {invoice.contractReferenceDetails[0].receiptAdviceDate}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">
                      Batch Reference Number
                    </p>
                    <p className="font-medium">
                      {invoice.contractReferenceDetails[0].batchReferenceNo}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">
                      Contract Reference No.
                    </p>
                    <p className="font-medium">
                      {invoice.contractReferenceDetails[0].contractReferenceNo}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Other Reference No</p>
                    <p className="font-medium">
                      {invoice.contractReferenceDetails[0].extraReferenceNo}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">
                      Project Reference No.
                    </p>
                    <p className="font-medium">
                      {invoice.contractReferenceDetails[0].projectReferenceNo}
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
                      {invoice.exportDetails.shipBillNo}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Shipping Bill Date</p>
                    <p className="font-medium">
                      {invoice.exportDetails.shipBillDate}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">
                      Port Code as per GST
                    </p>
                    <p className="font-medium">{invoice.exportDetails.port}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Claiming refund</p>
                    <p className="font-medium">
                      {invoice.exportDetails.refundClaim}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Foreign Currency</p>
                    <p className="font-medium">
                      {invoice.exportDetails.foreignCurrency}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Code of Country</p>
                    <p className="font-medium">
                      {invoice.exportDetails.countryCode}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Export Duty</p>
                    <p className="font-medium">
                      {invoice.exportDetails.exportDuty}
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
                      {invoice.ewayBillDetail.transporterId}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Name</p>
                    <p className="font-medium">
                      {invoice.ewayBillDetail.transporterName}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Mode</p>
                    <p className="font-medium">
                      {invoice.ewayBillDetail.transportMode}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Distance</p>
                    <p className="font-medium">
                      {invoice.ewayBillDetail.distance}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Document Number</p>
                    <p className="font-medium">
                      {invoice.ewayBillDetail.transportDocumentNo}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Document Date</p>
                    <p className="font-medium">
                      {invoice.ewayBillDetail.transportDocumentDate}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Vehicle Number</p>
                    <p className="font-medium">
                      {invoice.ewayBillDetail.vehicleNo}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Vehicle Type</p>
                    <p className="font-medium">
                      {invoice.ewayBillDetail.vehicleType}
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
                      {invoice.recurringPayments.originalInvoiceId}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Frequency</p>
                    <p className="font-medium">
                      {invoice.recurringPayments.frequency}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">State Date</p>
                    <p className="font-medium">
                      {invoice.recurringPayments.startDate}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">End Date</p>
                    <p className="font-medium">
                      {invoice.recurringPayments.endDate}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Mandate Details</p>
                    <p className="font-medium">
                      {invoice.recurringPayments.mandateDetails}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">
                      Mandate Execution Date
                    </p>
                    <p className="font-medium">
                      {invoice.recurringPayments.mandateExecutionDate}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Mandate Amount</p>
                    <p className="font-medium">
                      {invoice.recurringPayments.mandateAmount}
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
                      {invoice.paymentMilestones[0].milestoneDate}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Due Amount</p>
                    <p className="font-medium">
                      {invoice.paymentMilestones[0].dueAmount}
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
                      {invoice.shippingTermsDetails.terms}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Bearing Party</p>
                    <p className="font-medium">
                      {invoice.shippingTermsDetails.bearingParty}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Shipping Charges</p>
                    <p className="font-medium">
                      {invoice.shippingTermsDetails.charges}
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
                      ₹ {invoice.invoicePaymentInfo.totalPaidAmount}
                    </p>
                  </div>
                  <div className="flex justify-between">
                    <p className="text-gray-500 text-sm">
                      Total Invoice Amount Due
                    </p>
                    <p className="font-medium">
                      ₹ {invoice.invoicePaymentInfo.totalDueAmount}
                    </p>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          {/* Action Buttons */}
          <div className="flex justify-center gap-4 p-4 mt-auto">
            {(invoice.statusTransition.currentStatus == "Partially Paid" || invoice.statusTransition.currentStatus == "Due Invoice") && (
              <Button
                variant="outline"
                className="flex-1 h-12 border-[var(--color-primary)] text-[var(--color-primary)] rounded-[8px]"
              >
                <img src={SECURE_PAYMENT} style={{ height: "12px" }} />
                Payment
              </Button>
            )}
            {invoiceParam?.type == "SENT TO BUYER" && (
              <>
                <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                  <SheetTrigger asChild>
                    <div className="flex justify-between w-full">
                      <Button
                        variant="outline"
                        className=" h-12 border-[var(--color-rejected)] text-[var(--color-rejected)]"
                        onClick={() => handleConfirmInvoice("REJECTED")}
                      >
                        <img src={REJECT_ICON} style={{ height: "12px" }} />
                        <p className="underline">Reject</p>
                      </Button>
                      <Button
                        onClick={() => handleConfirmInvoice("RETURNED")}
                        variant="outline"
                        className="h-12 border-[var(--color-return)] text-[var(--color-return)] rounded-[8px]"
                      >
                        <img src={RETURN_ICON} style={{ height: "12px" }} />
                        <p className="underline">Return</p>
                      </Button>
                      <Button
                        onClick={() => handleConfirmInvoice("ACCEPTED")}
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
              </>
            )}
          </div>
        </div>
      )}
    </PageLayout>
  );
};

export default ProfomaInvoiceDetails;
