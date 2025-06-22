import { INVOICE_ENDPOINTS } from "../endpoint";
import httpClient from "./httpClient";

export interface ConfirmInvoice {
  invoiceConfirmation: {
    objectId: string;
    buyerResponse: string;
    buyerRemarks: String;
    statusTransition: Statustransaction;
  };
  b2bIds: B2BID;
}

export interface Statustransaction {
  fromStatus: string;
  toStatus: String;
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
    console.log(confirmInvoice);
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
      head: {
        ver: "61.7",
        ts: "<string>",
        msgId: "GMMkVJ5xfLH6qmx6bqxbJJtXo6Rf8sTRJ7O",
        aiId: "KWF8",
        ouId: "5T5T",
        orgId: "X7EA",
        prodType: "B2B",
        recipientB2BId:
          "I#s#L!QeC#_#pqo#VN$b^eY&0J8T-fd4|8K&>!1UH+kgy:k2!+KyWU2^rYYsSxhehbK&&DnTo!|VP*|yMN",
      },
      txn: {
        id: "TNF6m4el7yDlG0QdcK0nI0982Uy3r2lieaz",
        ts: "<string>",
        type: "PO",
        refId: "V|yCkGYqV'6",
        refUrl: "e",
        note: ",%H4*6=,A_6=-6_0o0M@xJ",
      },
      device: {
        tag: {
          name: "AGENTID",
          value:
            "Y#:S =B790[CMxe=xP_O~4Iegt)@[s,,SWd!0Dnzl[BnHbh7!HL6F&u0N8h?yScg_VlR*!9*Q`e$P0#iM`=)gH.R@&-zPm)Y.QT",
        },
      },
      b2bIds: {
        buyerB2BId:
          ";a33zQNxTa|LTd(LqO9%KS{}2R:Bo&P%iY6uLHh%[?(WR'L{ckz7Z;vD>c7Sl=NcL9= ~wo)}+?W3I(T>WrDbH2e@sE%lo|bt",
        supplierB2BId:
          "?sIO^p?H(R!GULW^V7Uy4}bBc[0Cr8S?h.VM87RVm: lFWgS<E'd^p;Fw${7r,w8nAXIH.xcjHH!H(<G<Yp_:Q<O}UIVBcQ%",
      },
      invoice: {
        objectId: "VNVk9m5JJDcP8RL67d9QHmXJ7VDvXtl4lRY",
        supplierInvoiceNumber: "INVO94875",
        objectVersion: {
          currentVersion: 2,
          newVersion: 1.0,
        },
        ts: "<string>",
        statusTransition: {
          currentStatus: "FULLY PAID",
          newStatus: "REJECTED",
        },
        supplierDetails: {
          b2bId: "B2B123456",
          legalName: "ABC Suppliers Pvt Ltd",
          gstin: "29ABCDE1234F1Z5",
          tradeName: "ABC Traders",
          stateCode: "29",
          address: {
            type: "CORPORATE OFFICE",
            addressLine1: "123 MG Road",
            addressLine2: "Industrial Area, Phase 2",
            city: "Bangalore",
            state: "KARNATAKA",
            country: "INDIA",
            pincode: "560001",
          },
          contactNumber: {
            type: "MOBILE",
            countryCode: "+91",
            phoneNumber: "9876543210",
          },
          email: "contact@abcsuppliers.com",
        },
        buyerDetails: {
          b2bId: "lP |QwVI<:)`-b;6",
          tradeName:
            "D/YTH<f.geh#%RFAi!+o4_nk{<-W8vmbJbv%4z@):w6T@<FMz-S}y|HgCfMj6xnS1S7Mg7}hia.oOh)",
          gstin: "602SMBRXK51MF5H",
          legalName:
            "-QT[9**wwc^[\\A9A\\o/[VADiaI +A2U{}cjwrEAWL&5`qo=uzl|\\X)l[~)6%s0R6+ia>pzq1Qd~|`b^&%k,t]RO22!iOuu:Gat6WInY*Df;ggy+/A&i!dp0Oi$|&!ff@Bl;+1iho(j=GMrvi/.Hq$q# aFudU}p)@O}3Xbq1*Xd 4tujT,K9SL?#SxD^#g%^>p:i:u+S<fh&M:~Ye^ar'{ECG",
          stateCode: "4",
          placeOfSupply: "0",
          address: {
            type: "REGISTERED ADDRESS",
            addressLine1:
              "c`c(9O#I>BD,;S&7;+\\.m+?IPpz1&5LM-amn]+AqBB8GjkG+Z6(zJ;KM4APFD5J~i8\\gFogP,d",
            city: "fPZMHIqF3|}7w=pP+L93g<H~bxTu?zWskDYTxFsMFHO`1ZilS5,Y<cH'I;vgk:ZGFnj^DV_&K>c7[&nv%vAp8/45>4RZUmr5%&%`rX#0*LbGg2Z?mA}%0^CA-5Q0cud/dsg h+}SHq}i TL<*2l5NXi*sh_AMwf5lEDTQ",
            state: "JHARKHAND",
            country: "INDIA",
            pincode: "134469",
            addressLine2:
              "nf<JhF\\o6O*6%(&VY}#&}q.G`sug>'Xa+hdh.vp hp=!xGCwso {ni~[X,=DA^UNKFEQ;n)}Q[Fs<NQS+9c/AdEm=&@EtV\\V/X\\Txkgt0 .>Cp<<KXqI:=IXwB$q}vSxBv<6OeQj8k|Q*48bt:R3Gxp<j=\\<l{`w|TV9t/3&(=I&zBGj~zzC61",
          },
          contactNumber: {
            type: "MOBILE",
            countryCode: "+554",
            phoneNumber: "3519089886",
          },
          email: "<string>",
        },
        itemLists: [
          {
            serialno: "1",
            isService: "YES",
            quantity: 2,
            unitPrice: 1500,
            totalAmt: 1500,
            assessmentAmount: 1400,
            totalItemValue: 1600,
            itemCode: "ITM001",
            productDescription: "Consulting Service Fee",
            hsnCode: "9983",
            barCode: "123456789012",
            freeQuantity: 0,
            unit: "NOS",
            gstRate: 18,
            orderLineReference: "OLR001",
            originCountry: "IN",
            productSerialNumber: "SR-001-A",
            itemValueDetails: [
              {
                type: "SGSTAMT",
                value: 135,
              },
              {
                type: "STATECESNONADVLAMT",
                value: 50,
              },
            ],
            rates: [
              {
                type: "CESRT",
                value: 2,
              },
              {
                type: "STATECESRT",
                value: 1,
              },
            ],
            batchDetails: {
              batchNumber: "BATCH123",
              expiryDate: "31/12/2025",
              batchWarrantyDate: "31/12/2026",
            },
            attributeDetails: [
              {
                name: "Warranty",
                value: "12 months",
              },
              {
                name: "Color",
                value: "Blue",
              },
            ],
            otherTaxes: [
              {
                name: "Swachh Bharat Cess",
                rate: 0.5,
                amount: 7.5,
              },
              {
                name: "Krishi Kalyan Cess",
                rate: 0.5,
                amount: 7.5,
              },
            ],
          },
          {
            serialno: "2",
            isService: "YES",
            quantity: 3,
            unitPrice: 2000,
            totalAmt: 2000,
            assessmentAmount: 1900,
            totalItemValue: 2200,
            itemCode: "ITM002",
            productDescription: "Software Subscription",
            hsnCode: "9973",
            barCode: "987654321098",
            freeQuantity: 0,
            unit: "NOS",
            gstRate: 18,
            orderLineReference: "OLR002",
            originCountry: "US",
            productSerialNumber: "SR-002-B",
            itemValueDetails: [
              {
                type: "CESAMT",
                value: 100,
              },
              {
                type: "DISCOUNT",
                value: 50,
              },
            ],
            rates: [
              {
                type: "CESRT",
                value: 1,
              },
              {
                type: "STATECESRT",
                value: 1,
              },
            ],
            batchDetails: {
              batchNumber: "BATCH456",
              expiryDate: "30/06/2026",
              batchWarrantyDate: "30/06/2027",
            },
            attributeDetails: [
              {
                name: "License Type",
                value: "Enterprise",
              },
              {
                name: "Version",
                value: "v2.5",
              },
            ],
            otherTaxes: [
              {
                name: "Green Tax",
                rate: 1,
                amount: 20,
              },
              {
                name: "City Cess",
                rate: 0.5,
                amount: 10,
              },
            ],
          },
        ],

        valueDetails: {
          assessmentValue: "<number>",
          totalInvoiceValue: "<number>",
          otherValues: [
            {
              type: "CGSTVAL",
              value: "<number>",
            },
            {
              type: "DISCOUNT",
              value: "<number>",
            },
          ],
        },
        eInvoiceInfo: {
          schemaVersion: "<string>",
          irnNumber:
            "n|yp.|-s3d4aRjNkwW9\\Ld}0[N!!7%7OV';S=H4e~s&*/mi_B591N_2v:K[Zmr:E",
          irnTs: "<string>",
        },
        transactionDetails: {
          taxScheme: "GST",
          supplyType: "B2B",
          reverseChargeTax: "YES",
          eCommerceGstin: "<string>",
          igstChargable: "YES",
        },
        dispatchDetails: {
          legalName:
            "AWP#N:/U?ho~'n)j7G<yQYbC8j*/WtKKB5@8@1zJIlTK|dZ<[zgPpwXp+h@<^#6o\\+WR&;FG['r2}Y*CHxUaBALHp@2 ENVAhSx.9Cv7)+)9AP}|V2tUv%Xlz/2O*qV3et6k]39vD,,yDSQ5ybUOuKEUp<q[DVJ-?1o2vsiQTpAPqSRyqUFk8qwPu5@<,aXP'bj(&TCUk6kbJ0U9*jNpIPr^wZ6GthK",
          gstin: "492EJOD3LLJC7VK",
          tradeName:
            ".a|5&;zP:N$8ZQ:1!h|\\(_|j{Ckzn:`!+`>HaN[^g(_?imK#E!uZ%XsmPK",
          stateCode: "0",
          address: {
            type: "CORPORATE OFFICE",
            addressLine1:
              "oO1-_wCF''*7LR<BwnVG-#PZQE4Qu:f8Xa|1eX3WVb..b> Gzl(ZML${a0NlX}_t>Vo4`;8QxrNkO5J%U=Nox^*!r ?8#Qdy`y>MTk`1lwT&-",
            city: "yw5pd_hnV1u#R&q(SsuFSDqKs4^wRW<K)-C33R!5ct5\\WJc2MHp]|_mF@y)/k!U]ona`8F7\\>}}4F",
            state: "MEGHALAYA",
            country: "INDIA",
            pincode: "272797",
            addressLine2:
              "hsEwO,J)oSX^(}zJmJVlQ(eQn-4?w=V\\B'3hsK%kg)iP|tu=A[5d&f0tT{?<a%nN5:tm.(VM9J-AY(",
          },
          contactNumber: {
            type: "MOBILE",
            countryCode: "+994",
            phoneNumber: "4219890868",
          },
          email: "<string>",
        },
        shippingDetails: {
          lglNm:
            "_}fS%s<*31]}8w<}$\\{!]i4$OCjIe#Tj6o[9e.d*D@*k1`re B>31Ek@5YwG}D-2-W~<rJiC0tG>OHR]X}%LWnn\\3Yj-ntX%",
          gstin: "76VQWQJNSVQL4YG",
          trdNm:
            "xIr;B^e4+6}dp!C>[TPHn6n0MRQqc9\\+jOOPJ7g!\\Izwd&7f$=K.j@xQ|^=g%t77:ALxW_tdu&KHQ;SVy9@lw290N=FPK-bBAUA/dDd^sXIM<w,1sU9x^EA=OqL2`rmIY}P}n<>e>Bw_|*>L9PmNpR#[9in8StFQq|X; 4+|Fie}Y^bFkMuG$LjZjb4cWJx^#'id/",
          stateCode: "7",
          address: {
            type: "BRANCH OFFICE",
            addressLine1:
              "Kt6cUHMTTdY&e-C#phNni.&/W^[jLDU\\6C49YFSd.7xu^S+Y]s{PO:J\\th0)|=Mw%B/r]X[y' /l)z+?.,rq<lf9<FW{pqj;|<xv~$)jH[Q[Ar\\rzkphVQ1'AM7}w0oV.Z<PJrh!3:Cwj5mj-QXe86N",
            city: "&eABQ[zM>-'97gO<jKut]N)L,gpYq<#o.l~'C0tjG)$C %!4gxOs0m8_<p7L<FlU@%fqzK~8xfq",
            state: "DADRA AND NAGAR HAVELI AND DAMAN AND DIU",
            country: "INDIA",
            pincode: "087465",
            addressLine2:
              "MA3-@FfBIOItwa:g<~A~T4k/1FYY<\\R~mzupAW!2SpoTVVp~cj7TU}>",
          },
          contactNumber: {
            type: "MOBILE",
            countryCode: "+6054",
            phoneNumber: "1252185659",
          },
          email: "<string>",
        },
        supplierBankAccountDetails: {
          maskedAccountNumber: "gl2F",
          ifsc: "XtMMNwIfnGz",
          beneficiaryName:
            "m%G=k.^6Z_|Jq*eJo@B,NZ86Zp1,lf?tNMR>vl&?#D$(E^qYZv6G_kQUP%#:(a:z]sLMBKrE[?2TiH_fv<7hABS=4w7|f/H)DX`:H,wddY7eP]&Q=V",
          businessVPA:
            "uqPk~]r,M =[:b)*YexR;dJEOae;rk0Rnn>(^MiT)C/$F'<=o=Z]B6H#^*iSdI8nq3T/F>xS\\x,6c D(A;rf5`H1`'>_ngnR4g7O,amt~K>'Pz,*8F",
        },
        advancePaymentDetails: {
          payeeName: "John Doe Pvt Ltd",
          paidAmount: 50000,
          pendingDueAmount: 20000,
          mode: "BANK_TRANSFER",
          paymentTerms: "50% advance, 50% on delivery",
          paymentInstruction: "Transfer to account no. 123456789 at ABC Bank",
          creditTransfer: "CT-REF-20250621",
          directDebit: "DD-REF-20250621",
          creditDays: 30,
        },
        invoiceReferenceDetails: {
          invoiceStartDate: "23/06/2025",
          invoiceRemarks: "Payment had done!",
          invoiceEndDate: "23/06/2025",
        },
        precedingInvoiceDetails: [
          {
            invoiceNumber: "^^Adx\\jYY\\,nXHlOJeb>@29a h",
            date: "DD/MM/YYYY",
            otherReferenceNo: "#qwf",
          },
          {
            invoiceNumber: "%9'R,iK8i9=.qL>tWCE2]EjloO9m{|",
            date: "DD/MM/YYYY",
            otherReferenceNo: "G^lgt%Pc?Mm+9@x|>Lk{GK",
          },
        ],
        poDetails: [
          {
            poObjId: "IOIF9eGGc0DD0kbzr",
            buyerPoId: "0980809",
            poDate: "10/06/2026",
          },
          {
            poObjId: "OOPOfgCxfKHEnZZaOIyhD13idAJzQ9Ir5Fl",
            buyerPoId: "a8QKp-A$Om'M`ndt|j+.,qt|#@I+7LLwhqrAI,t.3pqB(%~1'j",
            poDate: "DD/MM/YYYY",
          },
        ],
        contractReferenceDetails: [
          {
            receiptAdviceNo: "RA12345",
            receiptAdviceDate: "21/06/2025",
            batchReferenceNo: "BATCH001",
            contractReferenceNo: "CONTRACT789",
            extraReferenceNo: "EXT123",
            projectReferenceNo: "PROJ001",
          },
          {
            receiptAdviceNo: "RA67890",
            receiptAdviceDate: "22/06/2025",
            batchReferenceNo: "BATCH002",
            contractReferenceNo: "CONTRACT456",
            extraReferenceNo: "EXT456",
            projectReferenceNo: "PROJ002",
          },
        ],
        additionalDocumentDetails: [
          {
            document:
              "X\\be![o!]c6c&%j5AT@9da8\\SkA@X#DVGDGL~~ ){'ePG'wv3EF;)N$sAh06:xrx=30NiG_LUDa|Nfu+Mr6Z}@S#~z1cc<d;T$ye?|NW5\\*v1<<9/+&sw{7[^<s*GL%529X/#m U|@6xZs}yJ71QqzwCR0>0>$q4:..ZCk5y+i`r=YM@ldRKLv3El?+MAgs([2WEV{DHg28T^m:<cUUdI0y<[O\\x(<$O)6P]:T'#1{cQ2Z]<G2Cvp3#G<TZw*{~W",
            info: "@eH6:$H&I,%yF!>Nfpl[g\\4'anu@[BBNpi\\`|1P/2~GUK!uUrvdo^C;VQw}i7J@E<|)PZS]u|~fl]SbT[x-KEStc[a){_>WarvCkh$_y0fjL$d{=x}i%7p[:jt:zb1k*`~=p-na?Xbl2aF$Y{>2+`A_jYK%hd`b+\\]NFy0C0kC7(06,Z/M|Z<E[OksO?lmuVS7!lp]CN (",
            url: "sKwi&VJfu \\s\\&H^L{ywc&)fDJ$s3\\SqZOm'5N 6",
          },
          {
            document:
              "Ix44>V6bS/tG)$TL6%2d2Cyo/M]s(%ttjN>,C4[X%s;}WdaJe9w3{~p,Slg^J.9~XjL\\Mv%%^zo,LeeXw4cd|_I(Dnj,zhBu",
            info: "$hE@4Yn)yg[W;Qw5'w;r~yvo[%L(Nha1PemLRZiA82:",
            url: "MsejOid|ZL|BFwe|.ifVt{H8}]w#e.) !v_LZ%[^FHKt4djENc#1",
          },
        ],
        exportDetails: {
          shipBillNo: "V987978",
          shipBillDate: "21/06/2025",
          countryCode: "SZ",
          exportDuty: 15000.75,
          port: "0800",
          refundClaim: "N",
          foreignCurrency: "VNE",
        },
        ewayBillDetail: {
          distance: 350,
          transporterId: "NOUU90830980",
          transporterName: "DIMENSIONAL",
          transportMode: "ROAD",
          transportDocumentNo: "FJDlfj907509",
          transportDocumentDate: "21/06/2025",
          vehicleNo: "MH12AB1234",
          vehicleType: "OVER-DIMENSIONAL CARGO",
        },
        recurringPayments: {
          originalInvoiceId: "FJDSKjkdhfk",
          frequency: "BI-MONTHLY",
          startDate: "01/07/2025",
          endDate: "01/07/2026",
          mandateDetails: "Bh001tdh",
          mandateExecutionDate: "01/07/2025",
          mandateAmount: 50000,
        },
        paymentMilestones: [
          {
            milestoneDate: "10/07/2025",
            dueAmount: 15000,
          },
          {
            milestoneDate: "25/07/2025",
            dueAmount: 20000,
          },
        ],
        shippingTermsDetails: {
          terms:
            "FOB – Free on Board (goods delivered at port of shipment, risk transfers to buyer)",
          bearingParty: "Buyer",
          charges: 2500,
        },
        invoicePaymentInfo: {
          totalPaidAmount: 10000,
          totalDueAmount: 1800,
        },
      },
      signatures: [
        {
          protectedInfo:
            "a cuZ}wAmA!d@'rd6azF5k)F]ozu O/~cZy`GV$\\@bf'],tz$; m`=$c\\+ya$!$) I7gh6zsHMuE;tP;3\\w'h",
          signature:
            "`kxDsjaIWq|]iCz@\\AU+,9_VT\\L+jB>t(IE8F0!LafK4(29#N'00_'( (",
        },
        {
          protectedInfo:
            "L.b;{Ih[]a\\t`,cum[KJ.oYoWi}).!s\\a_bNNpog#N8o6!YQ\\fzDAwlqxn@W-[CZR9Eq#z]Nud5` N(CENUz&]la@p##u,%:vXiGY*S*=N^w~x^g`s2gI>",
          signature:
            "HnRFGV0GwppJ{`*U}.)PJz6q).Q,4 dcp@[8hBf7sj`2@ H`# 0'2*Kf|4^|/vhT}S:I83>Kx3@UIn[vbMZ-_=06Ku:r'Ax1Ap/P_e_DE0X>?|2i5~CJk0OZ@`=?@#V_CG*6&4?Y,)2!hd7",
        },
      ],
      additionalInfos: [
        {
          name: "dX~;FNG8>0EP*HB_4;11#IAD;y}q%:\\*Tnr'k,?G0o-\\;4<m3zv/dQig;QxK/W>,s_t?(R1Xh{X&D\\N^Du,",
          value:
            "]*Y=^CQ2%YAG/$Re]j~DAy:us}^9sFzjO(*h5}{1XR DZ`] ^o2F7l7F9jl] \\?ygT9:xGl$",
        },
        {
          name: "qeqt+$QcIwb(90#M7X:Rd`^bpPq(u/5$n`B;CBsAfy=3,k3Pnd^bZ]WtKe5Kj^A5mgY@_U?8vYs{llSm-=r~e:?MXB(1AW~PO~<,EVT8!-V?Q$|/^Q[JzBdKxB/JjzVLDR: >o!8wT~Et^73zY[S;T2",
          value:
            "`3Nl)%[ciVB%RFM2J[jwC/BkDv]#3-&Q@_k7OE\\[?f6 9[bsh53#6DHobB,s8Xa:5Atr0y<jDV^[j-:v(USL!Zsf_TW7UM4=/u_F)Z~2/8VSAJsDN9J~guLRt05Qu.Wh[fLP",
        },
      ],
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
