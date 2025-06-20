import React, { useEffect, useState } from "react";
import PageLayout from "../components/PageLayout";
import { useNavigate } from "react-router-dom";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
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

const InvoiceDetails = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const location = useLocation();
  const invoiceParam = location.state;
  const [invoice, setInvoice] = useState<any>({});
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [actionStatus, setActionStatus] = useState("");
  const [buyerRemarks, setBuyerRemarks] = useState("");

  useEffect(() => {
    const getInvoiceDetails = async () => {
      const response = await invoiceService.getInvoiceDetails(
        invoiceParam?.invoiceId
      );
      setInvoice(response.data.invoice);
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

  return (
    <PageLayout onBack={() => navigate(-1)} isBottom={false} title="Invoice">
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
                    {invoiceData.invoiceDetails.invoiceNumber}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Version</p>
                  <p className="font-medium">
                    {invoiceData.invoiceDetails.version}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Invoice Status</p>
                  <div className="flex items-center">
                    <div className="w-3 h-3 rounded-full bg-blue-500 mr-1"></div>
                    <span className="text-blue-500 text-sm">
                      {invoiceData.invoiceDetails.status}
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
                    {invoiceData.invoiceDetails.invoiceDate}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">End Date</p>
                  <p className="font-medium">
                    {invoiceData.invoiceDetails.dueDate}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Tax Scheme</p>
                  <p className="font-medium">
                    {invoiceData.invoiceDetails.taxScheme}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Supply Type</p>
                  <p className="font-medium">
                    {invoiceData.invoiceDetails.supplyType}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Tax Liability</p>
                  <p className="font-medium">
                    {invoiceData.invoiceDetails.taxLiability}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">E-Commerce GSTIN</p>
                  <p className="font-medium">
                    {invoiceData.invoiceDetails.eCommerceGstin}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">IGST Chargeable</p>
                  <p className="font-medium">
                    {invoiceData.invoiceDetails.igstChargeable}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">
                    Product/Service classification
                  </p>
                  <p className="font-medium">
                    {invoiceData.invoiceDetails.productClassification}
                  </p>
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
                    {invoiceData.invoiceReference.remarks}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Start Date</p>
                  <p className="font-medium">
                    {invoiceData.invoiceReference.startDate}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">End Date</p>
                  <p className="font-medium">
                    {invoiceData.invoiceReference.endDate}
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
                    {invoiceData.linkedInvoice.linkedNumber}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Date</p>
                  <p className="font-medium">
                    {invoiceData.linkedInvoice.date}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">
                    Other Reference Details
                  </p>
                  <p className="font-medium">
                    {invoiceData.linkedInvoice.otherReference}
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
                    {invoiceData.purchaseDetails.poID}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Date</p>
                  <p className="font-medium">
                    {invoiceData.purchaseDetails.date}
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
                      {invoiceData.supplierDetails.b2bId}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">GSTIN</p>
                    <p className="font-medium">
                      {invoiceData.supplierDetails.GSTIN}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Legal Name</p>
                    <p className="font-medium">
                      {invoiceData.supplierDetails.legalName}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Address</h4>
                  <div className="grid grid-cols-3 gap-y-4">
                    <div>
                      <p className="text-gray-500 text-sm">Address Type</p>
                      <p className="font-medium">
                        {invoiceData.supplierDetails.address.addressType}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Address Line 1</p>
                      <p className="font-medium">
                        {invoiceData.supplierDetails.address.line1}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Address Line 2</p>
                      <p className="font-medium">
                        {invoiceData.supplierDetails.address.line2}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">State</p>
                      <p className="font-medium">
                        {invoiceData.supplierDetails.address.state}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Country</p>
                      <p className="font-medium">
                        {invoiceData.supplierDetails.address.country}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-sm">Pin Code</p>
                      <p className="font-medium">
                        {invoiceData.supplierDetails.address.pinCode}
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
                      <p className="text-gray-500 text-sm">Beneficiary Name</p>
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
              <div className="grid grid-cols-3 gap-y-4">
                <div>
                  <p className="text-gray-500 text-sm">Order Line Reference</p>
                  <p className="font-medium">
                    {invoiceData.productDetails.items.orderLineReference}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Product Serial Number</p>
                  <p className="font-medium">
                    {invoiceData.productDetails.items.productSerialNumber}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Item Code</p>
                  <p className="font-medium">
                    {invoiceData.productDetails.items.ItemCode}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Product Description</p>
                  <p className="font-medium">
                    {invoiceData.productDetails.items.productDescription}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">HSN Code</p>
                  <p className="font-medium">
                    {invoiceData.productDetails.items.hsnCode}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Bar Code</p>
                  <p className="font-medium">
                    {invoiceData.productDetails.items.barCode}
                  </p>
                </div>
              </div>
              <h2 className="text-gray-500 mt-4">Batch Details</h2>
              <div className="grid grid-cols-3 gap-y-4">
                <div>
                  <p className="text-gray-500 text-sm">Batch Number</p>
                  <p className="font-medium">
                    {invoiceData.productDetails.items.batchNumber}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Expire Date</p>
                  <p className="font-medium">
                    {invoiceData.productDetails.items.expiryDate}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Batch Warranty Date</p>
                  <p className="font-medium">
                    {invoiceData.productDetails.items.batchWarrantyDate}
                  </p>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem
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
                  <p className="text-gray-500 text-sm">CESS Non-Advol Amount</p>
                  <p className="font-medium">
                    ₹{" "}
                    {invoiceData.productDetails.otherCharges.cessNonAdvolAmount}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">STATE CESS Amount</p>
                  <p className="font-medium">
                    ₹ {invoiceData.productDetails.otherCharges.stateCessAmount}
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
                  <p className="text-gray-500 text-sm">Sum of Other Charges</p>
                  <p className="font-medium">
                    ₹{" "}
                    {invoiceData.productDetails.otherCharges.sumOfOtherCharges}
                  </p>
                </div>
              </div>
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
                    ₹ {invoiceData.advancePayment.payeeName}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Mode of Payment</p>
                  <p className="font-medium">
                    {invoiceData.advancePayment.modeOfPayment}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Payment Terms</p>
                  <p className="font-medium">
                    {invoiceData.advancePayment.paymentTerm}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Payment Instruction</p>
                  <p className="font-medium">
                    ₹ {invoiceData.advancePayment.paymentInstruction}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Payment Transfer</p>
                  <p className="font-medium">
                    {invoiceData.advancePayment.creditTransfer}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Direct Debit</p>
                  <p className="font-medium">
                    {invoiceData.advancePayment.directCredit}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Credit Days</p>
                  <p className="font-medium">
                    ₹ {invoiceData.advancePayment.creditDays}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Paid Amount</p>
                  <p className="font-medium">
                    {invoiceData.advancePayment.paidAmount}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Amount Due</p>
                  <p className="font-medium">
                    {invoiceData.advancePayment.amountDue}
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
                    {invoiceData.contractReference.receiptAdviceNo}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">
                    Contract Reference Date
                  </p>
                  <p className="font-medium">
                    {invoiceData.contractReference.receiptAdviceDate}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">
                    Batch Reference Number
                  </p>
                  <p className="font-medium">
                    {invoiceData.contractReference.batchReferenceNo}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">
                    Contract Reference No.
                  </p>
                  <p className="font-medium">
                    {invoiceData.contractReference.contractReferenceNo}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Other Reference No</p>
                  <p className="font-medium">
                    {invoiceData.contractReference.otherReferenceNo}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Project Reference No.</p>
                  <p className="font-medium">
                    {invoiceData.contractReference.otherReferenceNo}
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
                  <p className="text-gray-500 text-sm">Shipping Bill Number</p>
                  <p className="font-medium">
                    {invoiceData.exportDetails.shippingBillNumber}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Shipping Bill Date</p>
                  <p className="font-medium">
                    {invoiceData.exportDetails.shippingBillDate}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Port Code as per GST</p>
                  <p className="font-medium">
                    {invoiceData.exportDetails.portCodeAsGst}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Claiming refund</p>
                  <p className="font-medium">
                    {invoiceData.exportDetails.claimingRefund}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Foreign Currency</p>
                  <p className="font-medium">
                    {invoiceData.exportDetails.foreignCurrency}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Code of Country</p>
                  <p className="font-medium">
                    {invoiceData.exportDetails.codeOfCountry}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Export Duty</p>
                  <p className="font-medium">
                    {invoiceData.exportDetails.exportDuty}
                  </p>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="eway-bill" className="border-b border-gray-200">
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
                    {invoiceData.ewayBill.transactionID}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Name</p>
                  <p className="font-medium">{invoiceData.ewayBill.name}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Mode</p>
                  <p className="font-medium">{invoiceData.ewayBill.mode}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Distance</p>
                  <p className="font-medium">{invoiceData.ewayBill.distance}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Document Number</p>
                  <p className="font-medium">
                    {invoiceData.ewayBill.documentNumber}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Document Date</p>
                  <p className="font-medium">
                    {invoiceData.ewayBill.documentDate}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Vehicle Number</p>
                  <p className="font-medium">
                    {invoiceData.ewayBill.vehicleNo}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Vehicle Type</p>
                  <p className="font-medium">
                    {invoiceData.ewayBill.vehicleType}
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
                    {invoiceData.recurringPayment.originalInvoiceId}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Frequency</p>
                  <p className="font-medium">
                    {invoiceData.recurringPayment.frequency}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">State Date</p>
                  <p className="font-medium">
                    {invoiceData.recurringPayment.startDate}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">End Date</p>
                  <p className="font-medium">
                    {invoiceData.recurringPayment.endDate}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Mandate Details</p>
                  <p className="font-medium">
                    {invoiceData.recurringPayment.mandateDetails}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">
                    Mandate Execution Date
                  </p>
                  <p className="font-medium">
                    {invoiceData.recurringPayment.mandateExeDate}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Mandate Amount</p>
                  <p className="font-medium">
                    {invoiceData.recurringPayment.mandateAmount}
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
                    {invoiceData.paymentMilestones.milestoneDate}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Due Amount</p>
                  <p className="font-medium">
                    {invoiceData.paymentMilestones.dueAmount}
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
                    {invoiceData.shippingTerms.term}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Bearing Party</p>
                  <p className="font-medium">
                    {invoiceData.shippingTerms.bearingParty}
                  </p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Shipping Charges</p>
                  <p className="font-medium">
                    {invoiceData.shippingTerms.shippingCharges}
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
                    {invoiceData.paymentDetails.totalInvoiceAmountPaid}
                  </p>
                </div>
                <div className="flex justify-between">
                  <p className="text-gray-500 text-sm">
                    Total Invoice Amount Due
                  </p>
                  <p className="font-medium">
                    ₹ {invoiceData.paymentDetails.totalInvoiceAmountDue}
                  </p>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        {/* Action Buttons */}
        <div className="flex justify-center gap-4 p-4 mt-auto">
          {invoiceParam?.type == "DUE_INVOICE" && (
            <Button
              variant="outline"
              className="flex-1 h-12 border-[var(--color-primary)] text-[var(--color-primary)] rounded-[8px]"
            >
              <img src={SECURE_PAYMENT} style={{ height: "12px" }} />
              Payment
            </Button>
          )}
          {invoiceParam?.type == "HISTORY" && (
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
                <SheetContent side="bottom" className="h-auto rounded-t-[16px]">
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
    </PageLayout>
  );
};

export default InvoiceDetails;
