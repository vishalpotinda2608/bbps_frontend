import {
  INVOICE_ENDPOINTS,
  PROFILE_ENDPOINTS,
  PROFORMA_ENDPOINTS,
} from "../endpoint";
import httpClient from "./httpClient";

export interface ConfirmProformaInvoice {
  invoiceConfirmationP: {
    objectId: string;
    buyerResponse: string;
    buyerRemarks: string;
    statusTransition: Statustransaction;
  };
  b2bIds: B2BID;
}

export interface Statustransaction {
  fromStatus: string;
  toStatus: string;
}
export interface B2BID {
  buyerB2BId: string;
  supplierB2BId: string;
}

const proformaInvoiceService = {
  // Pending Invoices
<<<<<<< HEAD
  getPendingInvoices: async (
    buyerId: string,
    page: number = 0,
    size: number = 10
  ) => {
    // const response = await httpClient.get(
    // PROFORMA_ENDPOINTS.getAllPendingInvoices +`buyer1/supplier1/Unpaid?page=${page}&size=${size}`
    // );
    // return response.data;
    return {
      statusCode: 200,
      status: "TS",
      message: "SUCCESS",
      data: {
        responseList: [
          {
            invoiceId: "Envoice1",
            buyerId: "buyer1",
            supplierId: "supplier1",
            supplierInvoiceNumber: "INV0000001",
            invoiceDate: "26-01-2025",
            paymentDueDate: "26-01-2025",
            status: "SENT TO BUYER",
            totalInvoiceValue: 10000,
            invoice: {
              objectId: "Envoice1",
              supplierInvoiceNumber: "INV0000001",
              objectVersion: {
                currentVersion: 1,
                newVersion: 1,
              },
              ts: "2025-06-03T11:45:16+05:30",
              statusTransition: {
                currentStatus: "SENT TO BUYER",
                newStatus: "SENT TO BUYER",
              },
              transactionDetails: {
                taxScheme: "GST",
                supplyType: "B2B",
                reverseChargeTax: null,
                igstChargable: null,
                ecommerceGstin: null,
              },
              supplierDetails: {
                b2bId: "supplier1",
                gstin: "10ABCDEFGHIJKLM",
                legalName: "Test supplier",
                tradeName: "Test supplier",
                stateCode: "1",
                address: {
                  type: "OTHER",
                  addressLine1: "My Test Address ",
                  addressLine2: null,
                  city: "DELHI",
                  state: "DELHI",
                  country: "INDIA",
                  pincode: "110011",
                },
                contactNumber: {
                  type: "MOBILE",
                  countryCode: "+91",
                  phoneNumber: "9912629110",
                },
                email: "azad@gmail.com",
              },
              buyerDetails: {
                b2bId: "buyer1",
                gstin: "10ABCDEFGHIJKNO",
                legalName: "Test buyer",
                tradeName: "Test buyer",
                stateCode: "1",
                address: {
                  type: "OTHER",
                  addressLine1: "My Test Address ",
                  addressLine2: null,
                  city: "DELHI",
                  state: "DELHI",
                  country: "INDIA",
                  pincode: "110011",
                },
                contactNumber: {
                  type: "MOBILE",
                  countryCode: "+91",
                  phoneNumber: "9912629110",
                },
                email: "buyer@gmail.com",
              },
              dispatchDetails: null,
              shippingDetails: null,
              itemLists: [
                {
                  serialno: "123456",
                  itemCode: null,
                  productDescription: null,
                  isService: "NO",
                  hsnCode: "1234",
                  barCode: null,
                  quantity: 10,
                  freeQuantity: null,
                  unit: null,
                  unitPrice: 1000,
                  totalAmt: 10000,
                  assessmentAmount: 10000,
                  gstRate: 5,
                  totalItemValue: 10000,
                  orderLineReference: null,
                  originCountry: null,
                  productSerialNumber: null,
                  itemValueDetails: null,
                  rates: null,
                  batchDetails: null,
                  attributeDetails: null,
                  otherTaxes: null,
                },
              ],
              valueDetails: {
                assessmentValue: 10000,
                totalInvoiceValue: 10000,
                otherValues: null,
              },
              supplierBankAccountDetails: {
                maskedAccountNumber: "0046",
                ifsc: "ICIC0000046",
                beneficiaryName: "tEST USER",
                businessVPA: "0046icic0046",
              },
              advancePaymentDetails: null,
              invoiceReferenceDetails: null,
              poDetail: null,
              contractReferenceDetail: null,
              additionalDocumentDetail: null,
              exportDetails: null,
              ewayBillDetail: null,
              recurringPayments: null,
              paymentMilestone: null,
              shippingTermsDetails: null,
              invoicePaymentInfo: null,
              einvoiceInfo: {
                schemaVersion: "02.13",
                irnNumber:
                  "ORG9a8b7c6d5e4f3g2h1i0j9k8l7m6n5o009a8b7c6d5e4f3g2h1i0j9k8l7m6n5",
                irnTs: "2025-06-03T11:45:16+05:30",
              },
            },
          },
          {
            invoiceId: "Envoice1",
            buyerId: "buyer1",
            supplierId: "supplier1",
            supplierInvoiceNumber: "INV0000001",
            invoiceDate: "26-01-2025",
            paymentDueDate: "26-01-2025",
            status: "SENT TO BUYER",
            totalInvoiceValue: 10000,
            invoice: {
              objectId: "Envoice1",
              supplierInvoiceNumber: "INV0000001",
              objectVersion: {
                currentVersion: 1,
                newVersion: 1,
              },
              ts: "2025-06-03T11:45:16+05:30",
              statusTransition: {
                currentStatus: "SENT TO BUYER",
                newStatus: "SENT TO BUYER",
              },
              transactionDetails: {
                taxScheme: "GST",
                supplyType: "B2B",
                reverseChargeTax: null,
                igstChargable: null,
                ecommerceGstin: null,
              },
              supplierDetails: {
                b2bId: "supplier1",
                gstin: "10ABCDEFGHIJKLM",
                legalName: "Test supplier",
                tradeName: "Test supplier",
                stateCode: "1",
                address: {
                  type: "OTHER",
                  addressLine1: "My Test Address ",
                  addressLine2: null,
                  city: "DELHI",
                  state: "DELHI",
                  country: "INDIA",
                  pincode: "110011",
                },
                contactNumber: {
                  type: "MOBILE",
                  countryCode: "+91",
                  phoneNumber: "9912629110",
                },
                email: "azad@gmail.com",
              },
              buyerDetails: {
                b2bId: "buyer1",
                gstin: "10ABCDEFGHIJKNO",
                legalName: "Test buyer",
                tradeName: "Test buyer",
                stateCode: "1",
                address: {
                  type: "OTHER",
                  addressLine1: "My Test Address ",
                  addressLine2: null,
                  city: "DELHI",
                  state: "DELHI",
                  country: "INDIA",
                  pincode: "110011",
                },
                contactNumber: {
                  type: "MOBILE",
                  countryCode: "+91",
                  phoneNumber: "9912629110",
                },
                email: "buyer@gmail.com",
              },
              dispatchDetails: null,
              shippingDetails: null,
              itemLists: [
                {
                  serialno: "123456",
                  itemCode: null,
                  productDescription: null,
                  isService: "NO",
                  hsnCode: "1234",
                  barCode: null,
                  quantity: 10,
                  freeQuantity: null,
                  unit: null,
                  unitPrice: 1000,
                  totalAmt: 10000,
                  assessmentAmount: 10000,
                  gstRate: 5,
                  totalItemValue: 10000,
                  orderLineReference: null,
                  originCountry: null,
                  productSerialNumber: null,
                  itemValueDetails: null,
                  rates: null,
                  batchDetails: null,
                  attributeDetails: null,
                  otherTaxes: null,
                },
              ],
              valueDetails: {
                assessmentValue: 10000,
                totalInvoiceValue: 10000,
                otherValues: null,
              },
              supplierBankAccountDetails: {
                maskedAccountNumber: "0046",
                ifsc: "ICIC0000046",
                beneficiaryName: "tEST USER",
                businessVPA: "0046icic0046",
              },
              advancePaymentDetails: null,
              invoiceReferenceDetails: null,
              poDetail: null,
              contractReferenceDetail: null,
              additionalDocumentDetail: null,
              exportDetails: null,
              ewayBillDetail: null,
              recurringPayments: null,
              paymentMilestone: null,
              shippingTermsDetails: null,
              invoicePaymentInfo: null,
              einvoiceInfo: {
                schemaVersion: "02.13",
                irnNumber:
                  "ORG9a8b7c6d5e4f3g2h1i0j9k8l7m6n5o009a8b7c6d5e4f3g2h1i0j9k8l7m6n5",
                irnTs: "2025-06-03T11:45:16+05:30",
              },
            },
          },
        ],
        pageNumber: 0,
        pageSize: 10,
        totalElements: 1,
        totalPages: 1,
        last: true,
        first: true,
        empty: false,
      },
      requestId: "",
      success: true,
    };
=======
  getPendingInvoices: async (buyerId: string,page: number = 0,
    size: number = 10) => {
    const response = await httpClient.get(
    PROFORMA_ENDPOINTS.getAllPendingInvoices +`buyer1/supplier1/UNPAID?page=${page}&size=${size}`
    );
    return response.data;

>>>>>>> 93902541d08a8632cf831b28cc142b63d8b3526c
  },

  // Get Invoice Details
  getAllProformaInvoices: async (
    buyerId: string,
    page: number = 0,
    size: number = 10
  ) => {
    // const response = await httpClient.get(
    //   PROFORMA_ENDPOINTS.getAllInvoices + `${buyerId}`
    // );
    // return response.data;

    return {
      statusCode: 200,
      status: "TS",
      message: "SUCCESS",
      data: {
        responseList: [
          {
            invoiceId: "invoice1",
            buyerId: "buyer1",
            supplierId: "supplier1",
            supplierInvoiceNumber: "INV001",
            invoiceDate: "01/06/2025",
            paymentDueDate: "25/06/2025",
            status: "ACCEPTED",
            totalInvoiceValue: 15000.0,
            invoice: {
              objectId: "invoice1",
              supplierInvoiceNumber: "INV001",
              objectVersion: {
                currentVersion: 1,
                newVersion: 1,
              },
              ts: "2025-06-25T14:30:10Z",
              statusTransition: {
                currentStatus: "ACCEPTED",
                newStatus: "ACCEPTED",
              },
              transactionDetails: {
                isItemAmtTaxInclusive: null,
                taxScheme: "GST",
                supplyType: "SEZWP",
                reverseChargeTax: "NO",
                igstChargable: "NO",
                ecommerceGstin: null,
              },
              supplierDetails: {
                b2bId: "supplier1",
                gstin: "76C503R05THP3BM",
                legalName: "Supplier Pvt Ltd",
                tradeName: "Supplier Trade Name",
                stateCode: "0",
                address: {
                  type: "CORPORATE OFFICE",
                  addressLine1: "123 Industrial Estate",
                  addressLine2: "Zone A",
                  city: "Lucknow",
                  state: "UTTAR PRADESH",
                  country: "INDIA",
                  pincode: "257149",
                },
                contactNumber: {
                  type: "MOBILE",
                  countryCode: "+91",
                  phoneNumber: "5923076011",
                },
                email: "supplier@example.com",
                placeOfSupply: null,
              },
              buyerDetails: {
                b2bId: "buyer1",
                gstin: "13T5WC4KMQ36WXV",
                legalName: "Buyer Pvt Ltd",
                tradeName: "Buyer Trading Co",
                stateCode: "07",
                address: {
                  type: "OFFICE",
                  addressLine1: "45 Corporate Park",
                  addressLine2: "Block B",
                  city: "Patna",
                  state: "BIHAR",
                  country: "INDIA",
                  pincode: "800001",
                },
                contactNumber: {
                  type: "MOBILE",
                  countryCode: "+91",
                  phoneNumber: "1606053265",
                },
                email: "buyer@example.com",
                placeOfSupply: null,
              },
              dispatchDetails: {
                gstin: "42I36C3JGX3JQ5O",
                legalName: "Distributor Pvt Ltd",
                tradeName: "Distributor",
                stateCode: "44",
                address: {
                  type: "WAREHOUSE",
                  addressLine1: "56 Logistic Park",
                  addressLine2: "Zone C",
                  city: "Bhopal",
                  state: "MADHYA PRADESH",
                  country: "INDIA",
                  pincode: "462001",
                },
                contactNumber: {
                  type: "MOBILE",
                  countryCode: "+91",
                  phoneNumber: "9395216603",
                },
                email: "dispatch@example.com",
              },
              shippingDetails: {
                gstin: "16GTDHOKXOOJ5V8",
                lglNm: "Logistics Co",
                trdNm: "Logistics",
                stateCode: "02",
                address: {
                  type: "OFFICE",
                  addressLine1: "88 Transport Lane",
                  addressLine2: "",
                  city: "Silvassa",
                  state: "DADRA AND NAGAR HAVELI AND DAMAN AND DIU",
                  country: "INDIA",
                  pincode: "396230",
                },
                contactNumber: {
                  type: "MOBILE",
                  countryCode: "+91",
                  phoneNumber: "7031253459",
                },
                email: "shipping@example.com",
              },
              itemLists: [
                {
                  serialno: "1",
                  itemCode: "ELEC-001",
                  productDescription: "High-quality electronic widget",
                  isService: "NO",
                  hsnCode: "7777",
                  barCode: "1234567890123",
                  quantity: 10,
                  freeQuantity: 0,
                  unit: "PCS",
                  unitPrice: 1500.0,
                  totalAmt: 15000.0,
                  assessmentAmount: 15000.0,
                  gstRate: 18,
                  totalItemValue: 15000.0,
                  orderLineReference: "OLR-1001",
                  originCountry: "IN",
                  productSerialNumber: "SN1001",
                  itemValueDetails: [
                    {
                      type: "CGSTAMT",
                      value: 1350.0,
                    },
                    {
                      type: "SGSTAMT",
                      value: 1350.0,
                    },
                  ],
                  rates: [
                    {
                      type: "CESRT",
                      value: 0,
                    },
                    {
                      type: "SGSTRT",
                      value: 9,
                    },
                  ],
                  batchDetails: {
                    batchNumber: "BATCH1001",
                    expiryDate: "01/06/2026",
                    batchWarrantyDate: "01/06/2027",
                  },
                  attributeDetails: [
                    {
                      name: "Color",
                      value: "Black",
                    },
                    {
                      name: "Size",
                      value: "Medium",
                    },
                  ],
                  otherTaxes: [
                    {
                      name: "ENV_TAX",
                      rate: 2,
                      amount: 300.0,
                    },
                  ],
                },
              ],
              valueDetails: {
                assessmentValue: 15000.0,
                totalInvoiceValue: 15000.0,
                otherValues: [
                  {
                    type: "TCS",
                    value: 150.0,
                  },
                  {
                    type: "OTHCHRG",
                    value: 0,
                  },
                ],
              },
              supplierBankAccountDetails: {
                maskedAccountNumber: "XXXXXX6603",
                ifsc: "BVMB0001234",
                beneficiaryName: "Supplier Pvt Ltd",
                businessVPA: "supplier@bank",
              },
              advancePaymentDetails: {
                payeeName: "Buyer Pvt Ltd",
                mode: "Credit Transfer",
                paymentTerms: "Within 30 days",
                paymentInstruction: "Online bank transfer to supplier account",
                creditTransfer: "BT123456789",
                directDebit: "",
                creditDays: 30,
                paidAmount: 5000.0,
                pendingDueAmount: 10000.0,
              },
              invoiceReferenceDetails: {
                invoiceRemarks: "First installment",
                invoiceStartDate: "01/06/2025",
                invoiceEndDate: "25/06/2025",
              },
              precedingInvoiceDetails: null,
              poDetail: null,
              contractReferenceDetail: null,
              additionalDocumentDetail: null,
              exportDetails: {
                shipBillNo: "SB-20250625-01",
                shipBillDate: "25/06/2025",
                port: "Nhava Sheva",
                refundClaim: "N",
                foreignCurrency: "INR",
                countryCode: "IN",
                exportDuty: 0,
              },
              ewayBillDetail: {
                transporterId: "TRANS-001",
                transporterName: "Logistics Co",
                transportMode: "ROAD",
                distance: 500,
                transportDocumentNo: "TD-20250625-01",
                transportDocumentDate: "25/06/2025",
                vehicleNo: "MP04AB1234",
                vehicleType: "REGULAR",
              },
              recurringPayments: {
                originalInvoiceId: "INV001",
                frequency: "MONTHLY",
                startDate: "25/06/2025",
                endDate: "25/12/2025",
                mandateDetails: "Mandate#12345",
                mandateExecutionDate: "25/06/2025",
                mandateAmount: 15000.0,
              },
              paymentMilestone: null,
              shippingTermsDetails: {
                terms: "FOB",
                bearingParty: "Seller",
                charges: 0,
              },
              invoicePaymentInfo: {
                totalPaidAmount: 5000.0,
                totalDueAmount: 10000.0,
              },
              einvoiceInfo: null,
            },
          },
          {
            invoiceId: "Envoice1",
            buyerId: "buyer1",
            supplierId: "supplier1",
            supplierInvoiceNumber: "INV0000001",
            invoiceDate: null,
            paymentDueDate: null,
            status: "ACCEPTED",
            totalInvoiceValue: 10000,
            invoice: {
              objectId: "Envoice1",
              supplierInvoiceNumber: "INV0000001",
              objectVersion: {
                currentVersion: 1,
                newVersion: 1,
              },
              ts: "2025-06-03T11:45:16+05:30",
              statusTransition: {
                currentStatus: "SENT TO BUYER",
                newStatus: "ACCEPTED",
              },
              transactionDetails: {
                isItemAmtTaxInclusive: null,
                taxScheme: "GST",
                supplyType: "B2B",
                reverseChargeTax: null,
                igstChargable: null,
                ecommerceGstin: null,
              },
              supplierDetails: {
                b2bId: "supplier1",
                gstin: "10ABCDEFGHIJKLM",
                legalName: "Test supplier",
                tradeName: "Test supplier",
                stateCode: "1",
                address: {
                  type: "OTHER",
                  addressLine1: "My Test Address ",
                  addressLine2: null,
                  city: "DELHI",
                  state: "DELHI",
                  country: "INDIA",
                  pincode: "110011",
                },
                contactNumber: {
                  type: "MOBILE",
                  countryCode: "+91",
                  phoneNumber: "9912629110",
                },
                email: "azad@gmail.com",
                placeOfSupply: null,
              },
              buyerDetails: {
                b2bId: "buyer1",
                gstin: "10ABCDEFGHIJKNO",
                legalName: "Test buyer",
                tradeName: "Test buyer",
                stateCode: "1",
                address: {
                  type: "OTHER",
                  addressLine1: "My Test Address ",
                  addressLine2: null,
                  city: "DELHI",
                  state: "DELHI",
                  country: "INDIA",
                  pincode: "110011",
                },
                contactNumber: {
                  type: "MOBILE",
                  countryCode: "+91",
                  phoneNumber: "9912629110",
                },
                email: "buyer@gmail.com",
                placeOfSupply: null,
              },
              dispatchDetails: null,
              shippingDetails: null,
              itemLists: [
                {
                  serialno: "123456",
                  itemCode: null,
                  productDescription: null,
                  isService: "NO",
                  hsnCode: "1234",
                  barCode: null,
                  quantity: 10,
                  freeQuantity: null,
                  unit: null,
                  unitPrice: 1000,
                  totalAmt: 10000,
                  assessmentAmount: 10000,
                  gstRate: 5,
                  totalItemValue: 10000,
                  orderLineReference: null,
                  originCountry: null,
                  productSerialNumber: null,
                  itemValueDetails: null,
                  rates: null,
                  batchDetails: null,
                  attributeDetails: null,
                  otherTaxes: null,
                },
              ],
              valueDetails: {
                assessmentValue: 10000,
                totalInvoiceValue: 10000,
                otherValues: null,
              },
              supplierBankAccountDetails: {
                maskedAccountNumber: "0046",
                ifsc: "ICIC0000046",
                beneficiaryName: "tEST USER",
                businessVPA: "0046icic0046",
              },
              advancePaymentDetails: null,
              invoiceReferenceDetails: null,
              precedingInvoiceDetails: null,
              poDetail: null,
              contractReferenceDetail: null,
              additionalDocumentDetail: null,
              exportDetails: null,
              ewayBillDetail: null,
              recurringPayments: null,
              paymentMilestone: null,
              shippingTermsDetails: null,
              invoicePaymentInfo: null,
              einvoiceInfo: {
                schemaVersion: "02.13",
                irnNumber:
                  "ORG9a8b7c6d5e4f3g2h1i0j9k8l7m6n5o009a8b7c6d5e4f3g2h1i0j9k8l7m6n5",
                irnTs: "2025-06-03T11:45:16+05:30",
              },
            },
          },
          {
            invoiceId: "INVQ184Hf7dfNz1AdR9v8rEBL3LzULn9AXo",
            buyerId: "ID154181560360600360010000000031",
            supplierId: "ID154181560360600360010000000115",
            supplierInvoiceNumber: "INV0000002",
            invoiceDate: null,
            paymentDueDate: null,
            status: "ACCEPTED",
            totalInvoiceValue: 10000,
            invoice: {
              objectId: "INVQ184Hf7dfNz1AdR9v8rEBL3LzULn9AXo",
              supplierInvoiceNumber: "INV0000002",
              objectVersion: {
                currentVersion: 1,
                newVersion: 1,
              },
              ts: "2025-06-03T11:43:54+05:30",
              statusTransition: {
                currentStatus: "SENT TO BUYER",
                newStatus: "ACCEPTED",
              },
              transactionDetails: {
                isItemAmtTaxInclusive: null,
                taxScheme: "GST",
                supplyType: "B2B",
                reverseChargeTax: null,
                igstChargable: null,
                ecommerceGstin: null,
              },
              supplierDetails: {
                b2bId: "ID154181560360600360010000000115",
                gstin: "10ABCDEFGHIJKLM",
                legalName: "Test supplier",
                tradeName: "Test supplier",
                stateCode: "1",
                address: {
                  type: "OTHER",
                  addressLine1: "My Test Address ",
                  addressLine2: null,
                  city: "DELHI",
                  state: "DELHI",
                  country: "INDIA",
                  pincode: "110011",
                },
                contactNumber: {
                  type: "MOBILE",
                  countryCode: "+91",
                  phoneNumber: "9912629110",
                },
                email: "azad@gmail.com",
                placeOfSupply: null,
              },
              buyerDetails: {
                b2bId: "ID154181560360600360010000000031",
                gstin: "10ABCDEFGHIJKNO",
                legalName: "Test buyer",
                tradeName: "Test buyer",
                stateCode: "1",
                address: {
                  type: "OTHER",
                  addressLine1: "My Test Address ",
                  addressLine2: null,
                  city: "DELHI",
                  state: "DELHI",
                  country: "INDIA",
                  pincode: "110011",
                },
                contactNumber: {
                  type: "MOBILE",
                  countryCode: "+91",
                  phoneNumber: "9912629110",
                },
                email: "buyer@gmail.com",
                placeOfSupply: null,
              },
              dispatchDetails: null,
              shippingDetails: null,
              itemLists: [
                {
                  serialno: "123456",
                  itemCode: null,
                  productDescription: null,
                  isService: "NO",
                  hsnCode: "1234",
                  barCode: null,
                  quantity: 10,
                  freeQuantity: null,
                  unit: null,
                  unitPrice: 1000,
                  totalAmt: 10000,
                  assessmentAmount: 10000,
                  gstRate: 5,
                  totalItemValue: 10000,
                  orderLineReference: null,
                  originCountry: null,
                  productSerialNumber: null,
                  itemValueDetails: null,
                  rates: null,
                  batchDetails: null,
                  attributeDetails: null,
                  otherTaxes: null,
                },
              ],
              valueDetails: {
                assessmentValue: 10000,
                totalInvoiceValue: 10000,
                otherValues: null,
              },
              supplierBankAccountDetails: {
                maskedAccountNumber: "0046",
                ifsc: "ICIC0000046",
                beneficiaryName: "tEST USER",
                businessVPA: "0046icic0046",
              },
              advancePaymentDetails: null,
              invoiceReferenceDetails: null,
              precedingInvoiceDetails: null,
              poDetail: null,
              contractReferenceDetail: null,
              additionalDocumentDetail: null,
              exportDetails: null,
              ewayBillDetail: null,
              recurringPayments: null,
              paymentMilestone: null,
              shippingTermsDetails: null,
              invoicePaymentInfo: null,
              einvoiceInfo: null,
            },
          },
          {
            invoiceId: "Invoice123",
            buyerId: "buyer123",
            supplierId: "supplier123",
            supplierInvoiceNumber: "INV000000123",
            invoiceDate: null,
            paymentDueDate: null,
            status: "ACCEPTED",
            totalInvoiceValue: 10000,
            invoice: {
              objectId: "Invoice123",
              supplierInvoiceNumber: "INV000000123",
              objectVersion: {
                currentVersion: 1,
                newVersion: 1,
              },
              ts: "2025-06-03T11:43:54+05:30",
              statusTransition: {
                currentStatus: "SENT TO BUYER",
                newStatus: "ACCEPTED",
              },
              transactionDetails: {
                isItemAmtTaxInclusive: null,
                taxScheme: "GST",
                supplyType: "B2B",
                reverseChargeTax: null,
                igstChargable: null,
                ecommerceGstin: null,
              },
              supplierDetails: {
                b2bId: "supplier123",
                gstin: "10ABCDEFGHIJKLM",
                legalName: "Test supplier",
                tradeName: "Test supplier",
                stateCode: "1",
                address: {
                  type: "OTHER",
                  addressLine1: "My Test Address ",
                  addressLine2: null,
                  city: "DELHI",
                  state: "DELHI",
                  country: "INDIA",
                  pincode: "110011",
                },
                contactNumber: {
                  type: "MOBILE",
                  countryCode: "+91",
                  phoneNumber: "9912629110",
                },
                email: "azad@gmail.com",
                placeOfSupply: null,
              },
              buyerDetails: {
                b2bId: "buyer123",
                gstin: "10ABCDEFGHIJKNO",
                legalName: "Test buyer",
                tradeName: "Test buyer",
                stateCode: "1",
                address: {
                  type: "OTHER",
                  addressLine1: "My Test Address ",
                  addressLine2: null,
                  city: "DELHI",
                  state: "DELHI",
                  country: "INDIA",
                  pincode: "110011",
                },
                contactNumber: {
                  type: "MOBILE",
                  countryCode: "+91",
                  phoneNumber: "9912629110",
                },
                email: "buyer@gmail.com",
                placeOfSupply: null,
              },
              dispatchDetails: null,
              shippingDetails: null,
              itemLists: [
                {
                  serialno: "123456",
                  itemCode: null,
                  productDescription: null,
                  isService: "NO",
                  hsnCode: "1234",
                  barCode: null,
                  quantity: 10,
                  freeQuantity: null,
                  unit: null,
                  unitPrice: 1000,
                  totalAmt: 10000,
                  assessmentAmount: 10000,
                  gstRate: 5,
                  totalItemValue: 10000,
                  orderLineReference: null,
                  originCountry: null,
                  productSerialNumber: null,
                  itemValueDetails: null,
                  rates: null,
                  batchDetails: null,
                  attributeDetails: null,
                  otherTaxes: null,
                },
              ],
              valueDetails: {
                assessmentValue: 10000,
                totalInvoiceValue: 10000,
                otherValues: null,
              },
              supplierBankAccountDetails: {
                maskedAccountNumber: "0046",
                ifsc: "ICIC0000046",
                beneficiaryName: "tEST USER",
                businessVPA: "0046icic0046",
              },
              advancePaymentDetails: null,
              invoiceReferenceDetails: null,
              precedingInvoiceDetails: null,
              poDetail: null,
              contractReferenceDetail: null,
              additionalDocumentDetail: null,
              exportDetails: null,
              ewayBillDetail: null,
              recurringPayments: null,
              paymentMilestone: null,
              shippingTermsDetails: null,
              invoicePaymentInfo: null,
              einvoiceInfo: null,
            },
          },
        ],
        pageNumber: 0,
        pageSize: 10,
        totalElements: 4,
        totalPages: 1,
        last: true,
        first: true,
        empty: false,
      },
      requestId: "",
      success: true,
    };
  },

  // confirm Invoice
  confirmInvoice: async (confirmInvoice: ConfirmProformaInvoice) => {
    console.log(confirmInvoice);
    const response = await httpClient.post(
      PROFORMA_ENDPOINTS.confirmInvoice,
      confirmInvoice
    );
    return response.data;
  },

  // Get Invoice Details
  getInvoiceDetails: async (invoiceId: string) => {
    // const response = await httpClient.get(
    //   PROFORMA_ENDPOINTS.invoiceDetails + `${invoiceId}`
    // );
    // return response.data;

    return {
      proformaInvoice: {
        supplierInvoiceNumber: "INV-2025-001",
        objectVersion: {
          currentVersion: "1.0",
        },
        statusTransition: {
          newStatus: "Partially Paid",
          currentStatus: "Partially Paid",
        },
        ts: "2025-10-01",
        invoiceReferenceDetails: {
          remarks: "Standard invoice for quarterly supply",
          startDate: "2025-10-01",
          endDate: "2025-12-31",
        },
        transactionDetails: {
          taxScheme: "GST",
          supplyType: "B2B",
          reverseChargeTax: "No",
          ecommerceGstin: "29AABBCCDD112ZZ",
          igstChargable: "Yes",
        },
        poDetail: {
          poObjId: "PO-2025-123",
          poDate: "2025-09-15",
        },
        supplierDetails: {
          b2bId: "B2B-789123",
          gstin: "29AABBCCDD112ZZ",
          legalName: "ABC Enterprises",
          address: {
            type: "Billing",
            addressLine1: "123, MG Road",
            addressLine2: "Near Commercial Street",
            state: "Karnataka",
            country: "India",
            city: "Bangalore",
            pincode: "560001",
          },
          contactNumber: {
            phoneNumber: "+91-9876543210",
          },
          email: "contact@abcenterprises.com",
        },
        supplierBankAccountDetails: {
          accountNumber: "123456789012",
          ifsc: "SBIN0001234",
          beneficiaryName: "ABC Enterprises",
          nickName: "Primary Account",
        },
        itemListPS: [
          {
            isService: "No",
            orderLineReference: "OLR-001",
            productSerialNumber: "PSN-789",
            itemCode: "ITEM-001",
            productDescription: "Laptop 15-inch, 16GB RAM",
            hsnCode: "8471",
            barCode: "123456789012",
            batchDetails: {
              batchNumber: "BATCH-2025-001",
              expiryDate: "2027-12-31",
              batchWarrantyDate: "2026-12-31",
            },
            quantity: "10",
            freeQuantity: "1",
            unit: "Nos",
            unitPrice: "50000",
            totalAmt: "500000",
            itemValueDetails: [
              {
                type: "DISCOUNT",
                value: "5",
              },
              {
                type: "PRETAXVAL",
                value: "475000",
              },
              {
                type: "CGSTAMT",
                value: "42750",
              },
              {
                type: "SGSTAMT",
                value: "42750",
              },
              {
                type: "IGSTAMT",
                value: "0",
              },
              {
                type: "CESAMT",
                value: "0",
              },
            ],
            otherTaxes: [
              {
                name: "Additional Tax",
                rate: "2",
                amount: "9500",
              },
            ],
          },
          {
            isService: "Yes",
            orderLineReference: "OLR-002",
            productSerialNumber: null,
            itemCode: "SERV-001",
            productDescription: "Software Maintenance",
            hsnCode: "9983",
            barCode: null,
            batchDetails: {
              batchNumber: null,
              expiryDate: null,
              batchWarrantyDate: null,
            },
            quantity: "1",
            freeQuantity: "0",
            unit: "Service",
            unitPrice: "100000",
            totalAmt: "100000",
            itemValueDetails: [
              {
                type: "DISCOUNT",
                value: "10",
              },
              {
                type: "PRETAXVAL",
                value: "90000",
              },
              {
                type: "IGSTAMT",
                value: "16200",
              },
            ],
            otherTaxes: [
              {
                name: "Service Tax",
                rate: "1",
                amount: "900",
              },
            ],
          },
        ],
        advancePaymentDetails: {
          payeeName: "ABC Enterprises",
          mode: "Bank Transfer",
          paymentTerms: "Net 30",
          paymentInstruction: "Pay within 30 days",
          creditTransfer: "Yes",
          directDebit: "No",
          creditDays: "30",
          paidAmount: "200000",
          pendingDueAmount: "352450",
        },
        contractReferenceDetail: [
          {
            receiptAdviceNo: "RA-2025-001",
            receiptAdviceDate: "2025-09-20",
            batchReferenceNo: "BRN-2025-001",
            contractReferenceNo: "CRN-2025-001",
            extraReferenceNo: "ERN-2025-001",
            projectReferenceNo: "PRN-2025-001",
          },
        ],
        exportDetails: {
          shipBillNo: "SB-2025-001",
          shipBillDate: "2025-09-25",
          port: "INBOM1",
          refundClaim: "No",
          foreignCurrency: "USD",
          countryCode: "US",
          exportDuty: "0",
        },
        ewayBillDetail: {
          transporterId: "TRANS-001",
          transporterName: "XYZ Logistics",
          transportMode: "Road",
          distance: "500",
          transportDocumentNo: "TDN-2025-001",
          transportDocumentDate: "2025-09-25",
          vehicleNo: "KA01AB1234",
          vehicleType: "Regular",
        },
        recurringPayments: {
          originalInvoiceId: "INV-2024-001",
          frequency: "Monthly",
          startDate: "2025-10-01",
          endDate: "2026-09-30",
          mandateDetails: "Auto-debit enabled",
          mandateExecutionDate: "2025-10-05",
          mandateAmount: "50000",
        },
        paymentMilestone: [
          {
            milestoneDate: "2025-11-01",
            dueAmount: "150000",
          },
        ],
        shippingTermsDetails: {
          terms: "FOB",
          bearingParty: "Buyer",
          charges: "5000",
        },
        valueDetails: {
          totalInvoiceValue: "552450",
        },
        invoicePaymentInfo: {
          totalDueAmount: "352450",
        },
      },
      precedingInvoiceDetails: [
        {
          invoiceNumber: "INV-2024-001",
          date: "2024-12-31",
          otherReferenceNo: "REF-2024-001",
        },
      ],
      totalInvoiceValue: "552450",
      totalDueAmount: "352450",
    };
  },

  // Get Due Invoices
  getInvoicesByPaymentStatus: async (
    buyerId: string,
    invoiceId: string,
    status: string
  ) => {
    const response = await httpClient.get(
      INVOICE_ENDPOINTS.getInvoiceByPaymentStatus +
        `${buyerId}/${invoiceId}/${status}`
    );
    return response.data;
  },

  searchInvoiceDetails: async (
    buyerId: string,
    invoiceId: string,
    options?: { signal?: AbortSignal }
  ) => {
    // const response = await httpClient.get(
    //   INVOICE_ENDPOINTS.searchInvoice + `${buyerId}?InvoiceNumber=${invoiceId}`,
    //   options
    // );
    // return response.data;
    return {
      statusCode: 200,
      status: "TS",
      message: "SUCCESS",
      data: {
        responseList: [
          {
            invoiceId: "invoice1",
            buyerId: "buyer1",
            supplierId: "supplier1",
            supplierInvoiceNumber: "INV001",
            invoiceDate: "01/06/2025",
            paymentDueDate: "25/06/2025",
            status: "ACCEPTED",
            totalInvoiceValue: 15000.0,
            invoice: {
              objectId: "invoice1",
              supplierInvoiceNumber: "INV001",
              objectVersion: {
                currentVersion: 1,
                newVersion: 1,
              },
              ts: "2025-06-25T14:30:10Z",
              statusTransition: {
                currentStatus: "ACCEPTED",
                newStatus: "ACCEPTED",
              },
              transactionDetails: {
                isItemAmtTaxInclusive: null,
                taxScheme: "GST",
                supplyType: "SEZWP",
                reverseChargeTax: "NO",
                igstChargable: "NO",
                ecommerceGstin: null,
              },
              supplierDetails: {
                b2bId: "supplier1",
                gstin: "76C503R05THP3BM",
                legalName: "Supplier Pvt Ltd",
                tradeName: "Supplier Trade Name",
                stateCode: "0",
                address: {
                  type: "CORPORATE OFFICE",
                  addressLine1: "123 Industrial Estate",
                  addressLine2: "Zone A",
                  city: "Lucknow",
                  state: "UTTAR PRADESH",
                  country: "INDIA",
                  pincode: "257149",
                },
                contactNumber: {
                  type: "MOBILE",
                  countryCode: "+91",
                  phoneNumber: "5923076011",
                },
                email: "supplier@example.com",
                placeOfSupply: null,
              },
              buyerDetails: {
                b2bId: "buyer1",
                gstin: "13T5WC4KMQ36WXV",
                legalName: "Buyer Pvt Ltd",
                tradeName: "Buyer Trading Co",
                stateCode: "07",
                address: {
                  type: "OFFICE",
                  addressLine1: "45 Corporate Park",
                  addressLine2: "Block B",
                  city: "Patna",
                  state: "BIHAR",
                  country: "INDIA",
                  pincode: "800001",
                },
                contactNumber: {
                  type: "MOBILE",
                  countryCode: "+91",
                  phoneNumber: "1606053265",
                },
                email: "buyer@example.com",
                placeOfSupply: null,
              },
              dispatchDetails: {
                gstin: "42I36C3JGX3JQ5O",
                legalName: "Distributor Pvt Ltd",
                tradeName: "Distributor",
                stateCode: "44",
                address: {
                  type: "WAREHOUSE",
                  addressLine1: "56 Logistic Park",
                  addressLine2: "Zone C",
                  city: "Bhopal",
                  state: "MADHYA PRADESH",
                  country: "INDIA",
                  pincode: "462001",
                },
                contactNumber: {
                  type: "MOBILE",
                  countryCode: "+91",
                  phoneNumber: "9395216603",
                },
                email: "dispatch@example.com",
              },
              shippingDetails: {
                gstin: "16GTDHOKXOOJ5V8",
                lglNm: "Logistics Co",
                trdNm: "Logistics",
                stateCode: "02",
                address: {
                  type: "OFFICE",
                  addressLine1: "88 Transport Lane",
                  addressLine2: "",
                  city: "Silvassa",
                  state: "DADRA AND NAGAR HAVELI AND DAMAN AND DIU",
                  country: "INDIA",
                  pincode: "396230",
                },
                contactNumber: {
                  type: "MOBILE",
                  countryCode: "+91",
                  phoneNumber: "7031253459",
                },
                email: "shipping@example.com",
              },
              itemLists: [
                {
                  serialno: "1",
                  itemCode: "ELEC-001",
                  productDescription: "High-quality electronic widget",
                  isService: "NO",
                  hsnCode: "7777",
                  barCode: "1234567890123",
                  quantity: 10,
                  freeQuantity: 0,
                  unit: "PCS",
                  unitPrice: 1500.0,
                  totalAmt: 15000.0,
                  assessmentAmount: 15000.0,
                  gstRate: 18,
                  totalItemValue: 15000.0,
                  orderLineReference: "OLR-1001",
                  originCountry: "IN",
                  productSerialNumber: "SN1001",
                  itemValueDetails: [
                    {
                      type: "CGSTAMT",
                      value: 1350.0,
                    },
                    {
                      type: "SGSTAMT",
                      value: 1350.0,
                    },
                  ],
                  rates: [
                    {
                      type: "CESRT",
                      value: 0,
                    },
                    {
                      type: "SGSTRT",
                      value: 9,
                    },
                  ],
                  batchDetails: {
                    batchNumber: "BATCH1001",
                    expiryDate: "01/06/2026",
                    batchWarrantyDate: "01/06/2027",
                  },
                  attributeDetails: [
                    {
                      name: "Color",
                      value: "Black",
                    },
                    {
                      name: "Size",
                      value: "Medium",
                    },
                  ],
                  otherTaxes: [
                    {
                      name: "ENV_TAX",
                      rate: 2,
                      amount: 300.0,
                    },
                  ],
                },
              ],
              valueDetails: {
                assessmentValue: 15000.0,
                totalInvoiceValue: 15000.0,
                otherValues: [
                  {
                    type: "TCS",
                    value: 150.0,
                  },
                  {
                    type: "OTHCHRG",
                    value: 0,
                  },
                ],
              },
              supplierBankAccountDetails: {
                maskedAccountNumber: "XXXXXX6603",
                ifsc: "BVMB0001234",
                beneficiaryName: "Supplier Pvt Ltd",
                businessVPA: "supplier@bank",
              },
              advancePaymentDetails: {
                payeeName: "Buyer Pvt Ltd",
                mode: "Credit Transfer",
                paymentTerms: "Within 30 days",
                paymentInstruction: "Online bank transfer to supplier account",
                creditTransfer: "BT123456789",
                directDebit: "",
                creditDays: 30,
                paidAmount: 5000.0,
                pendingDueAmount: 10000.0,
              },
              invoiceReferenceDetails: {
                invoiceRemarks: "First installment",
                invoiceStartDate: "01/06/2025",
                invoiceEndDate: "25/06/2025",
              },
              precedingInvoiceDetails: null,
              poDetail: null,
              contractReferenceDetail: null,
              additionalDocumentDetail: null,
              exportDetails: {
                shipBillNo: "SB-20250625-01",
                shipBillDate: "25/06/2025",
                port: "Nhava Sheva",
                refundClaim: "N",
                foreignCurrency: "INR",
                countryCode: "IN",
                exportDuty: 0,
              },
              ewayBillDetail: {
                transporterId: "TRANS-001",
                transporterName: "Logistics Co",
                transportMode: "ROAD",
                distance: 500,
                transportDocumentNo: "TD-20250625-01",
                transportDocumentDate: "25/06/2025",
                vehicleNo: "MP04AB1234",
                vehicleType: "REGULAR",
              },
              recurringPayments: {
                originalInvoiceId: "INV001",
                frequency: "MONTHLY",
                startDate: "25/06/2025",
                endDate: "25/12/2025",
                mandateDetails: "Mandate#12345",
                mandateExecutionDate: "25/06/2025",
                mandateAmount: 15000.0,
              },
              paymentMilestone: null,
              shippingTermsDetails: {
                terms: "FOB",
                bearingParty: "Seller",
                charges: 0,
              },
              invoicePaymentInfo: {
                totalPaidAmount: 5000.0,
                totalDueAmount: 10000.0,
              },
              einvoiceInfo: null,
            },
          },
        ],
        pageNumber: 0,
        pageSize: 10,
        totalElements: 1,
        totalPages: 1,
        last: true,
        first: true,
        empty: false,
      },
      requestId: "",
      success: true,
    };
  },
};

export default proformaInvoiceService;
