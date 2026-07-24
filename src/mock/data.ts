import {
  MOCK_BUYER_B2B_ID,
  MOCK_BUSINESS_ID,
  MOCK_MOBILE,
  MOCK_SUPPLIER_B2B_ID,
} from "./config";

export const mockBuyerUser = {
  stage: "COMPLETED",
  mobile: MOCK_MOBILE,
  pan: {
    panNumber: "ABCDE1234F",
    registeredName: "Acme Traders Pvt Ltd",
    businesses: [
      {
        businessId: MOCK_BUSINESS_ID,
        legalBusinessName: "Acme Traders Pvt Ltd",
        brandName: "Acme",
        contactNumber: MOCK_MOBILE,
        businessType: "SMALL",
        lineOfBusiness: "Electronics",
        b2BIds: [
          {
            b2bId: MOCK_BUYER_B2B_ID,
            b2bIdType: "PUBLIC",
            defaultB2bId: true,
            status: "ACTIVE",
            primaryIdentifier: {
              documentName: "GSTIN",
              documentId: "29AAAAA0000A1Z5",
              registeredName: "Acme Traders Pvt Ltd",
            },
            otherIdentifier: {
              documentName: "TAN",
              documentId: "BLRA12345B",
              registeredName: "Acme Traders Pvt Ltd",
            },
          },
        ],
        address: {
          addressType: "REGISTERED_ADDRESS",
          addressLine1: "123 MG Road",
          addressLine2: "Near Metro Station",
          city: "Bengaluru",
          state: "KARNATAKA",
          country: "INDIA",
          pincode: "560001",
        },
        bankAccounts: [
          {
            businessVpa: "acme@upi",
            accountType: "CURRENT",
            ifsc: "HDFC0001234",
            accountNumber: "123456789012",
            beneficiaryName: "Acme Traders",
            defaultAccount: true,
          },
        ],
        otherDetails: [
          {
            alternateContact: "9123456780",
            alternateEmail: "ops@acme.com",
            cin: "U12345KA2020PTC000001",
            din: "01234567",
          },
        ],
        identifiers: [
          {
            documentName: "GSTIN",
            documentId: "29AAAAA0000A1Z5",
            registeredName: "Acme Traders Pvt Ltd",
            primaryBusinessIdentifier: true,
          },
          {
            documentName: "TAN",
            documentId: "BLRA12345B",
            registeredName: "Acme Traders Pvt Ltd",
            primaryBusinessIdentifier: false,
          },
        ],
        documents: [
          { documentName: "GSTIN", value: "doc-gstin-001" },
          { documentName: "PAN", value: "doc-pan-001" },
        ],
      },
    ],
  },
};

export const mockSuppliers = [
  {
    id: "sup-001",
    buyerId: MOCK_BUYER_B2B_ID,
    name: "Anil Travels Pvt Ltd",
    alias: "Anil Supplies",
    mobile: "9988776655",
    emailId: "sales@aniltravels.com",
    lineOfBusiness: "Wholesale",
    state: "MH",
    pincode: "400001",
    entityStatus: "ACTIVE",
    mccCode: "1235",
    contactNumber: "9988776655",
    b2bIds: [
      {
        value: MOCK_SUPPLIER_B2B_ID,
        description: "",
        businessIdentifier: {
          documentName: "GSTIN",
          value: "27BBBBB0000B1Z5",
          registeredName: "Anil Travels Pvt Ltd",
        },
        status: "ACTIVE",
      },
    ],
  },
  {
    id: "sup-002",
    buyerId: MOCK_BUYER_B2B_ID,
    name: "Nova Distributors",
    alias: "Nova",
    mobile: "9876501234",
    emailId: "hello@novadist.com",
    lineOfBusiness: "Electronics",
    state: "KA",
    pincode: "560002",
    entityStatus: "ACTIVE",
    mccCode: "5732",
    contactNumber: "9876501234",
    b2bIds: [
      {
        value: "B2B-SUPPLIER-002",
        description: "",
        businessIdentifier: {
          documentName: "GSTIN",
          value: "29CCCCC0000C1Z5",
          registeredName: "Nova Distributors",
        },
        status: "ACTIVE",
      },
    ],
  },
  {
    id: "sup-003",
    buyerId: MOCK_BUYER_B2B_ID,
    name: "Sunrise Traders",
    alias: "Sunrise",
    mobile: "9123456789",
    emailId: "contact@sunrise.com",
    lineOfBusiness: "FMCG",
    state: "DL",
    pincode: "110001",
    entityStatus: "INACTIVE",
    mccCode: "5411",
    contactNumber: "9123456789",
    b2bIds: [
      {
        value: "B2B-SUPPLIER-003",
        description: "",
        businessIdentifier: {
          documentName: "GSTIN",
          value: "07DDDDD0000D1Z5",
          registeredName: "Sunrise Traders",
        },
        status: "INACTIVE",
      },
    ],
  },
];

export const mockSearchEntities = [
  {
    name: "Anil Travels Pvt Ltd",
    alias: "Anil Supplies",
    mobileNumber: "9988776655",
    email: "sales@aniltravels.com",
    lineOfBusiness: "Wholesale",
    state: "MH",
    pincode: "400001",
    entityStatus: "ACTIVE",
    b2bIds: [{ value: MOCK_SUPPLIER_B2B_ID }],
  },
  {
    name: "Nova Distributors",
    alias: "Nova",
    mobileNumber: "9876501234",
    email: "hello@novadist.com",
    lineOfBusiness: "Electronics",
    state: "KA",
    pincode: "560002",
    entityStatus: "ACTIVE",
    b2bIds: [{ value: "B2B-SUPPLIER-002" }],
  },
];

export const mockPurchaseOrders = [
  {
    buyerPONumber: "PO-2024-101",
    orderDate: "2025-05-28",
    deliveryDate: "2025-06-15",
    status: "SENT_TO_SUPPLIER",
    totalPOValue: 1209,
    buyerId: MOCK_BUYER_B2B_ID,
    supplierId: MOCK_SUPPLIER_B2B_ID,
  },
  {
    buyerPONumber: "PO-2024-102",
    orderDate: "2025-05-20",
    deliveryDate: "2025-06-10",
    status: "ACTIVE",
    totalPOValue: 45000,
    buyerId: MOCK_BUYER_B2B_ID,
    supplierId: "B2B-SUPPLIER-002",
  },
  {
    buyerPONumber: "PO-2024-103",
    orderDate: "2025-04-12",
    deliveryDate: "2025-04-30",
    status: "PO Accepted",
    totalPOValue: 18500,
    buyerId: MOCK_BUYER_B2B_ID,
    supplierId: MOCK_SUPPLIER_B2B_ID,
  },
  {
    buyerPONumber: "PO-2024-104",
    orderDate: "2025-03-01",
    deliveryDate: "2025-03-20",
    status: "CANCELLED",
    totalPOValue: 3200,
    buyerId: MOCK_BUYER_B2B_ID,
    supplierId: "B2B-SUPPLIER-002",
  },
  {
    buyerPONumber: "PO-2024-105",
    orderDate: "2025-06-01",
    deliveryDate: "2025-06-20",
    status: "SENT_TO_SUPPLIER",
    totalPOValue: 9800,
    buyerId: MOCK_BUYER_B2B_ID,
    supplierId: MOCK_SUPPLIER_B2B_ID,
  },
];

export const mockPoDetail = (poNumber: string) => {
  const summary =
    mockPurchaseOrders.find((p) => p.buyerPONumber === poNumber) ||
    mockPurchaseOrders[0];

  return {
    buyerPoNumber: summary.buyerPONumber,
    txnId: "TNF-MOCK-TXN-001",
    buyerId: summary.buyerId,
    supplierId: summary.supplierId,
    orderDate: summary.orderDate,
    deliveryDate: summary.deliveryDate,
    subject: "Purchase Order for Electronics",
    status: summary.status,
    purchaseOrder: {
      objectId: `PO-OBJ-${summary.buyerPONumber}`,
      buyerPONumber: summary.buyerPONumber,
      ts: "2025-06-06T11:47:50+05:30",
      orderDate: summary.orderDate,
      deliveryDate: summary.deliveryDate,
      subject: "Purchase Order for Electronics",
      objectVersion: { currentVersion: 1, newVersion: 1 },
      poStatusTransition: {
        currentStatus: "CREATED",
        newStatus: summary.status,
      },
      supplierDetails: {
        b2bId: summary.supplierId,
        legalName: "Anil Travels Pvt Ltd",
        gstin: "27BBBBB0000B1Z5",
        tradeName: "Anil Supplies",
        stateCode: "27",
        address: {
          type: "REGISTERED ADDRESS",
          addressLine1: "45 Linking Road",
          city: "Mumbai",
          state: "MAHARASHTRA",
          country: "INDIA",
          pincode: "400001",
          addressLine2: "",
        },
        ContactNumber: "9988776655",
        email: "sales@aniltravels.com",
      },
      buyerDetails: {
        b2bId: MOCK_BUYER_B2B_ID,
        tradeName: "Acme",
        gstin: "29AAAAA0000A1Z5",
        legalName: "Acme Traders Pvt Ltd",
        stateCode: "29",
        placeOfSupply: "India",
        address: {
          type: "REGISTERED ADDRESS",
          addressLine1: "123 MG Road",
          city: "Bengaluru",
          state: "KARNATAKA",
          country: "INDIA",
          pincode: "560001",
          addressLine2: "Near Metro Station",
        },
        addressType: "REGISTERED ADDRESS",
        ContactNumber: MOCK_MOBILE,
        email: "ops@acme.com",
      },
      itemLists: [
        {
          serialno: "1",
          isService: "NO",
          quantity: 10,
          unitPrice: 100.5,
          totalAmt: 1005,
          totalItemValue: 1005,
          itemCode: "ITM-001",
          productDescription: "LED Monitor 24 inch",
          hsnCode: "8528",
          barCode: "8901234567890",
          freeQuantity: 0,
          unit: "NOS",
          assessmentAmount: 1005,
          gstRate: 18,
          orderLineReference: "OL-1",
          originCountry: "IN",
          productSerialNumber: "SN-001",
          itemValueDetails: [
            { type: "DISCOUNT", value: 5 },
            { type: "PRETAXVAL", value: 10 },
            { type: "CGSTAMT", value: 90 },
            { type: "SGSTAMT", value: 90 },
          ],
          rates: null,
          batchDetails: {
            batchNumber: "BATCH-MOCK-001",
            expiryDate: "2026-12-31",
            batchWarrantyDate: "2027-12-31",
          },
          attributeDetails: null,
          otherTaxes: [
            { name: "OTHER", rate: "0.5", amount: "50" },
          ],
        },
      ],
      valueDetails: [
        { type: "TOTAL_PO_VALUE", value: summary.totalPOValue },
        { type: "TAXABLE_VALUE", value: 1005 },
      ],
      poValueDetails: {
        totalInvoiceValue: summary.totalPOValue,
        totalPOValue: summary.totalPOValue,
        taxableValue: 1005,
        totalTax: 180,
      },
      poInfos: [
        {
          detailType: "Term Description details",
          detailValue: "Standard payment terms apply",
        },
      ],
      paymentMilestones: [
        {
          milestoneDate: "2025-06-30",
          dueAmount: String(summary.totalPOValue),
        },
      ],
      shippingTermsDetails: {
        terms: "Door delivery",
        bearingParty: "Buyer",
        charges: "500",
      },
      contractReferenceDetails: [
        {
          receiptAdviceNo: "RA-1001",
          receiptAdviceDate: "2025-06-01",
          batchReferenceNo: "BR-2002",
          contractReferenceNo: "CR-3003",
          extraReferenceNo: "ER-4004",
          projectReferenceNo: "PR-5005",
        },
      ],
      addressDetails: [
        {
          addressType: "SHIPPING",
          address: {
            type: "SHIPPING",
            addressLine1: "123 MG Road",
            addressLine2: "Near Metro Station",
            city: "Bengaluru",
            state: "KARNATAKA",
            country: "INDIA",
            pincode: "560001",
          },
        },
      ],
      additionalDocumentDetails: null,
      additionalNotes: "Please deliver during business hours.",
    },
  };
};

const invoiceBase = (
  id: string,
  number: string,
  status: string,
  value: number,
  date: string,
  due: string,
) => ({
  invoiceId: id,
  buyerId: MOCK_BUYER_B2B_ID,
  supplierId: MOCK_SUPPLIER_B2B_ID,
  supplierInvoiceNumber: number,
  invoiceDate: date,
  paymentDueDate: due,
  status,
  totalInvoiceValue: value,
});

export const mockInvoices = [
  invoiceBase("inv-001", "INV-2025-001", "ACCEPTED", 15000, "01/06/2025", "25/06/2025"),
  invoiceBase("inv-002", "INV-2025-002", "SENT TO BUYER", 8500, "05/06/2025", "30/06/2025"),
  invoiceBase("inv-003", "INV-2025-003", "Unpaid", 22000, "10/05/2025", "20/05/2025"),
];

export const mockProformaInvoices = [
  invoiceBase("pi-001", "PI-2025-001", "SENT TO BUYER", 12000, "02/06/2025", "20/06/2025"),
  invoiceBase("pi-002", "PI-2025-002", "ACCEPTED", 9500, "08/06/2025", "28/06/2025"),
  invoiceBase("pi-003", "PI-2025-003", "SENT TO BUYER", 4100, "12/06/2025", "01/07/2025"),
];

export const mockInvoiceDetail = (invoiceId: string) => {
  const summary =
    [...mockInvoices, ...mockProformaInvoices].find(
      (i) => i.invoiceId === invoiceId || i.supplierInvoiceNumber === invoiceId,
    ) || mockInvoices[0];

  return {
    invoice: {
      objectId: summary.invoiceId,
      supplierInvoiceNumber: summary.supplierInvoiceNumber,
      objectVersion: { currentVersion: 1, newVersion: 1 },
      ts: "2025-06-03T11:45:16+05:30",
      statusTransition: {
        currentStatus: summary.status,
        newStatus: summary.status,
      },
      transactionDetails: {
        taxScheme: "GST",
        supplyType: "B2B",
        reverseChargeTax: null,
        igstChargable: null,
        ecommerceGstin: null,
      },
      supplierDetails: {
        b2bId: summary.supplierId,
        gstin: "27BBBBB0000B1Z5",
        legalName: "Anil Travels Pvt Ltd",
        tradeName: "Anil Supplies",
        stateCode: "27",
        address: {
          type: "OTHER",
          addressLine1: "45 Linking Road",
          addressLine2: null,
          city: "Mumbai",
          state: "MAHARASHTRA",
          country: "INDIA",
          pincode: "400001",
        },
        contactNumber: {
          type: "MOBILE",
          countryCode: "+91",
          phoneNumber: "9988776655",
        },
        email: "sales@aniltravels.com",
      },
      buyerDetails: {
        b2bId: MOCK_BUYER_B2B_ID,
        gstin: "29AAAAA0000A1Z5",
        legalName: "Acme Traders Pvt Ltd",
        tradeName: "Acme",
        stateCode: "29",
        address: {
          type: "REGISTERED ADDRESS",
          addressLine1: "123 MG Road",
          addressLine2: "Near Metro",
          city: "Bengaluru",
          state: "KARNATAKA",
          country: "INDIA",
          pincode: "560001",
        },
        contactNumber: {
          type: "MOBILE",
          countryCode: "+91",
          phoneNumber: MOCK_MOBILE,
        },
        email: "ops@acme.com",
      },
      itemList: [
        {
          serialNumber: "1",
          productDescription: "LED Monitor 24 inch",
          isService: "N",
          hsnCode: "8528",
          quantity: 5,
          unit: "NOS",
          unitPrice: 2000,
          totalAmount: 10000,
          gstRate: 18,
          itemValueDetails: [
            { type: "CGSTAMT", value: 900 },
            { type: "SGSTAMT", value: 900 },
          ],
        },
      ],
      valueDetails: [
        { type: "ASSESSABLE_VALUE", value: 10000 },
        { type: "CGSTAMT", value: 900 },
        { type: "SGSTAMT", value: 900 },
        { type: "TOTAL_INVOICE_VALUE", value: summary.totalInvoiceValue },
      ],
      invoiceDate: summary.invoiceDate,
      paymentDueDate: summary.paymentDueDate,
      paymentDetails: {
        paymentMode: "NEFT",
        paymentInstruction: "Pay to HDFC account",
      },
    },
  };
};

export const mockDuePayments = [
  {
    invoiceId: "inv-003",
    supplierName: "Anil Travels Pvt Ltd",
    invoiceNumber: "INV-2025-003",
    creationDate: "10/05/2025",
    paymentAmount: 22000,
    dueDate: "20/05/2025",
    supplierId: MOCK_SUPPLIER_B2B_ID,
    buyerId: MOCK_BUYER_B2B_ID,
  },
  {
    invoiceId: "inv-002",
    supplierName: "Nova Distributors",
    invoiceNumber: "INV-2025-002",
    creationDate: "05/06/2025",
    paymentAmount: 8500,
    dueDate: "30/06/2025",
    supplierId: "B2B-SUPPLIER-002",
    buyerId: MOCK_BUYER_B2B_ID,
  },
];

export const mockPaymentHistory = [
  {
    invoiceId: "inv-001",
    invoiceNumber: "INV-2025-001",
    totalInvoiceAmount: 15000,
    amountPaid: 15000,
    paymentStatus: "PAID",
    paymentDate: "15/06/2025",
    transactionId: "TXN-MOCK-1001",
    supplierName: "Anil Travels Pvt Ltd",
    supplierId: MOCK_SUPPLIER_B2B_ID,
    buyerId: MOCK_BUYER_B2B_ID,
  },
  {
    invoiceId: "pi-paid-1",
    invoiceNumber: "INV-2025-000",
    totalInvoiceAmount: 7800,
    amountPaid: 7800,
    paymentStatus: "PAID",
    paymentDate: "01/06/2025",
    transactionId: "TXN-MOCK-1000",
    supplierName: "Nova Distributors",
    supplierId: "B2B-SUPPLIER-002",
    buyerId: MOCK_BUYER_B2B_ID,
  },
];

export const mockPaymentSummary = {
  duePayment: mockDuePayments[0],
  latestTransactions: mockPaymentHistory,
};

export const mockPaymentSimpleDetail = (invoiceId: string) => {
  const due =
    mockDuePayments.find(
      (d) =>
        d.invoiceId === invoiceId ||
        d.invoiceNumber === invoiceId ||
        invoiceId === "invoice1",
    ) || mockDuePayments[0];
  return {
    supplierName: due.supplierName,
    invoiceNumber: due.invoiceNumber,
    invoiceId: due.invoiceId,
    paymentAmount: due.paymentAmount,
    assessmentValue: due.paymentAmount,
    dueDate: due.dueDate,
    creationDate: due.creationDate,
    createdOn: due.creationDate,
    supplierId: due.supplierId,
    buyerId: due.buyerId,
    invoiceStatus: "Accepted",
    poNumber: "PO-2024-101",
    poDate: "28/05/2025",
    paymentDueDate: due.dueDate,
  };
};

export const mockPaymentHistoryDetail = (invoiceId: string) => {
  const hist =
    mockPaymentHistory.find(
      (h) => h.invoiceId === invoiceId || h.invoiceNumber === invoiceId,
    ) || mockPaymentHistory[0];
  return {
    supplierName: hist.supplierName,
    paymentDate: hist.paymentDate,
    totalInvoiceAmount: hist.totalInvoiceAmount,
    invoiceNumber: hist.invoiceNumber,
    paymentStatus: hist.paymentStatus,
    transactionId: hist.transactionId,
    supplierId: hist.supplierId,
    buyerId: hist.buyerId,
  };
};

export const mockStates = {
  error: false,
  msg: "states retrieved",
  data: {
    name: "India",
    iso3: "IND",
    iso2: "IN",
    states: [
      { name: "Andaman and Nicobar Islands", state_code: "AN" },
      { name: "Andhra Pradesh", state_code: "AP" },
      { name: "Arunachal Pradesh", state_code: "AR" },
      { name: "Assam", state_code: "AS" },
      { name: "Bihar", state_code: "BR" },
      { name: "Chandigarh", state_code: "CH" },
      { name: "Chhattisgarh", state_code: "CT" },
      { name: "Delhi", state_code: "DL" },
      { name: "Goa", state_code: "GA" },
      { name: "Gujarat", state_code: "GJ" },
      { name: "Haryana", state_code: "HR" },
      { name: "Himachal Pradesh", state_code: "HP" },
      { name: "Jammu and Kashmir", state_code: "JK" },
      { name: "Jharkhand", state_code: "JH" },
      { name: "Karnataka", state_code: "KA" },
      { name: "Kerala", state_code: "KL" },
      { name: "Ladakh", state_code: "LA" },
      { name: "Madhya Pradesh", state_code: "MP" },
      { name: "Maharashtra", state_code: "MH" },
      { name: "Manipur", state_code: "MN" },
      { name: "Meghalaya", state_code: "ML" },
      { name: "Mizoram", state_code: "MZ" },
      { name: "Nagaland", state_code: "NL" },
      { name: "Odisha", state_code: "OR" },
      { name: "Puducherry", state_code: "PY" },
      { name: "Punjab", state_code: "PB" },
      { name: "Rajasthan", state_code: "RJ" },
      { name: "Sikkim", state_code: "SK" },
      { name: "Tamil Nadu", state_code: "TN" },
      { name: "Telangana", state_code: "TG" },
      { name: "Tripura", state_code: "TR" },
      { name: "Uttar Pradesh", state_code: "UP" },
      { name: "Uttarakhand", state_code: "UT" },
      { name: "West Bengal", state_code: "WB" },
    ],
  },
};

export const mockCities: Record<string, string[]> = {
  Karnataka: ["Bengaluru", "Mysore", "Mangalore", "Hubli"],
  KARNATAKA: ["Bengaluru", "Mysore", "Mangalore", "Hubli"],
  Maharashtra: ["Mumbai", "Pune", "Nagpur", "Nashik"],
  MAHARASHTRA: ["Mumbai", "Pune", "Nagpur", "Nashik"],
  Delhi: ["New Delhi", "Delhi"],
  DELHI: ["New Delhi", "Delhi"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai"],
  "TAMIL NADU": ["Chennai", "Coimbatore", "Madurai"],
  Gujarat: ["Ahmedabad", "Surat", "Vadodara"],
  GUJARAT: ["Ahmedabad", "Surat", "Vadodara"],
  "Uttar Pradesh": ["Lucknow", "Noida", "Kanpur"],
  "UTTAR PRADESH": ["Lucknow", "Noida", "Kanpur"],
  Telangana: ["Hyderabad", "Warangal"],
  TELANGANA: ["Hyderabad", "Warangal"],
  Rajasthan: ["Jaipur", "Udaipur", "Jodhpur"],
  RAJASTHAN: ["Jaipur", "Udaipur", "Jodhpur"],
  "West Bengal": ["Kolkata", "Howrah"],
  "WEST BENGAL": ["Kolkata", "Howrah"],
  Goa: ["Panaji", "Margao"],
  GOA: ["Panaji", "Margao"],
  Haryana: ["Gurugram", "Faridabad"],
  HARYANA: ["Gurugram", "Faridabad"],
  Punjab: ["Chandigarh", "Ludhiana", "Amritsar"],
  PUNJAB: ["Chandigarh", "Ludhiana", "Amritsar"],
  Kerala: ["Kochi", "Thiruvananthapuram", "Kozhikode"],
  KERALA: ["Kochi", "Thiruvananthapuram", "Kozhikode"],
  "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Guntur"],
  "ANDHRA PRADESH": ["Visakhapatnam", "Vijayawada", "Guntur"],
  "Madhya Pradesh": ["Bhopal", "Indore", "Gwalior"],
  "MADHYA PRADESH": ["Bhopal", "Indore", "Gwalior"],
  Bihar: ["Patna", "Gaya"],
  BIHAR: ["Patna", "Gaya"],
  Odisha: ["Bhubaneswar", "Cuttack"],
  ODISHA: ["Bhubaneswar", "Cuttack"],
  "Himachal Pradesh": ["Shimla", "Manali"],
  "HIMACHAL PRADESH": ["Shimla", "Manali"],
  Uttarakhand: ["Dehradun", "Haridwar"],
  UTTARAKHAND: ["Dehradun", "Haridwar"],
  Assam: ["Guwahati", "Silchar"],
  ASSAM: ["Guwahati", "Silchar"],
  Jharkhand: ["Ranchi", "Jamshedpur"],
  JHARKHAND: ["Ranchi", "Jamshedpur"],
  Chhattisgarh: ["Raipur", "Bilaspur"],
  CHHATTISGARH: ["Raipur", "Bilaspur"],
  Chandigarh: ["Chandigarh"],
  CHANDIGARH: ["Chandigarh"],
  Puducherry: ["Puducherry"],
  PUDUCHERRY: ["Puducherry"],
};

/** Resolve cities for UI state values (often UPPERCASE). */
export function citiesForState(state: string): string[] {
  if (!state) return mockCities.KARNATAKA;
  if (mockCities[state]) return mockCities[state];
  const titled = state
    .toLowerCase()
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  return mockCities[titled] || mockCities[state.toUpperCase()] || [
    "Bengaluru",
    "Mumbai",
    "New Delhi",
    "Chennai",
    "Hyderabad",
    "Pune",
  ];
}

export function paginate<T>(items: T[], page = 0, size = 10) {
  const start = page * size;
  const slice = items.slice(start, start + size);
  const totalPages = Math.max(1, Math.ceil(items.length / size));
  return {
    responseList: slice,
    pageNumber: page,
    pageSize: size,
    totalElements: items.length,
    totalPages,
    last: page >= totalPages - 1,
    first: page === 0,
    empty: slice.length === 0,
  };
}

export function ok<T>(data: T, statusCode = 200) {
  return {
    statusCode,
    status: "TS",
    message: "SUCCESS",
    data,
    requestId: `mock-req-${Date.now()}`,
    success: true,
  };
}

export function asyncAccepted(extra: Record<string, unknown> = {}) {
  return {
    statusCode: 201,
    status: "TS",
    message: "ACCEPTED",
    data: { status: "UPDATION IN PROGRESS", ...extra },
    requestId: `mock-async-${Date.now()}`,
    success: true,
  };
}
