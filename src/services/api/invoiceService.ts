import { INVOICE_ENDPOINTS } from "../endpoint";
import httpClient from "./httpClient";

export interface ConfirmInvoice {
  invoiceConfirmation: {
    objectId:string;
    buyerResponse: string;
    buyerRemarks:String;
    statusTransition:Statustransaction;
  };
  b2bIds:B2BID
}

export interface Statustransaction{
  fromStatus:string;
  toStatus:String;
}
export interface B2BID {
  buyerB2BId: string;
  supplierB2BId: string;
}

const invoiceService = {
  // Get Due Invoices
  getDueInvoices: async (buyerId: string) => {
    // const response = await httpClient.get(
    //   INVOICE_ENDPOINTS.getAllDueInvoces + `${buyerId}`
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
    };
  },

  // Pending Invoices
  getPendingInvoices: async (buyerId: string) => {
    // const response = await httpClient.get(
    //   INVOICE_ENDPOINTS.getAllDueInvoces + `${buyerId}`
    // );
    // return response.data;

    return {
      statusCode: 200,
      status: "TS",
      message: "SUCCESS",
      data: {
        responseList: [],
        pageNumber: 0,
        pageSize: 10,
        totalElements: 1,
        totalPages: 1,
        last: true,
        first: true,
        empty: false,
      },
      requestId: "",
    };
  },

  // Get Invoice Details
  getAllInvoices: async (buyerId: string) => {
    // const response = await httpClient.get(
    //   INVOICE_ENDPOINTS.getAllInvoices + `${buyerId}`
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
                newStatus: "ACCEPTED",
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
    };
  },

  // confirm Invoice
  confirmInvoice: async (confirmInvoice: ConfirmInvoice) => {
    console.log(confirmInvoice)
    const response = await httpClient.post(
      INVOICE_ENDPOINTS.confirmInvoice,
      confirmInvoice
    );
    return response.data;
  },

  // Get Invoice Details
  getInvoiceDetails: async (invoiceId: string) => {
    // const response = await httpClient.get(
    //   INVOICE_ENDPOINTS.invoiceDetails + `${invoiceId}`
    // );
    // return response.data;

    return {
      statusCode: 200,
      status: "TS",
      message: "SUCCESS",
      data: {
        id: "68427041288d562c0c2fb016",
        invoiceId: "INVQ184Hf7dfNz1AdR9v8rEBL3LzULn9AXo",
        txnId: "TNFQ184Hf7dfNz1AdR9v8rEBLe3LzULn9AXo",
        buyerId: "ID154181560360600360010000000031",
        supplierId: "ID154181560360600360010000000115",
        supplierInvoiceNumber: "INV0000002",
        status: "SENT TO BUYER",
        lastUpdated: "2025-06-06T10:06:17.603",
        invoice: {
          objectId: "INVQ184Hf7dfNz1AdR9v8rEBL3LzULn9AXo",
          supplierInvoiceNumber: "INV0000002",
          objectVersion: {
            currentVersion: 1,
            newVersion: 1,
          },
          ts: "2025-06-03T11:43:54+05:30",
          statusTransition: {
            currentStatus: "CREATED",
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
          einvoiceInfo: null,
        },
        invoiceStatus: null,
        invoiceConfirmation: null,
      },
      requestId: "",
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
};

export default invoiceService;
