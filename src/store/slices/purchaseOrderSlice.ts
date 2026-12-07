import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { isMockMode } from "@/mock/config";
import { act } from "react";
import { identity } from "rxjs";
// Define types for our state
interface PurchaseOrderState {
  b2bIds: {
    buyerB2BId: string;
    supplierB2BId: string;
  };
  purchaseOrder: {
    objectId: string;
    buyerPONumber: string;
    ts: string;
    orderDate: string;
    deliveryDate: string;
    subject: string;
    objectVersion: {
      currentVersion: number;
      newVersion: number;
    };
    poStatusTransition: {
      currentStatus: string;
      newStatus: string;
    };
    supplierDetails: {
      b2bId: string;
      gstin: string;
      legalName: string;
      tradeName: string;
      stateCode: string;
      address: {
        type: string;
        addressLine1: string;
        addressLine2: string;
        city: string;
        state: string;
        country: string;
        pincode: string;
      };
      ContactNumber: {
        type: string;
        countryCode: string;
        phoneNumber: string;
      };
      email: string;
    };
    buyerDetails: {
      b2bId: string;
      gstin: string;
      legalName: string;
      tradeName: string;
      stateCode: string;
      placeOfSupply: string;
      address: {
        type: string;
        addressLine1: string;
        addressLine2: string;
        city: string;
        state: string;
        country: string;
        pincode: string;
      };
      ContactNumber: {
        type: string;
        countryCode: string;
        phoneNumber: string;
      };
      email: string;
    };
    addressDetails: [
      {
        addressType: string;
        address: {
          type: string;
          addressLine1: string;
          addressLine2: string;
          city: string;
          state: string;
          country: string;
          pincode: string;
        };
      }
    ];
    itemLists: ItemDetails[];
    poValueDetails: {
      totalPOValue: number;
      otherValues: [
        {
          type: string;
          value: number;
        }
      ];
    };
    poInfos: [
      {
        detailType: string;
        detailValue: string;
      }
    ];
    contractReferenceDetails: [
      {
        receiptAdviceNo: string;
        receiptAdviceDate: string;
        batchReferenceNo: string;
        contractReferenceNo: string;
        extraReferenceNo: string;
        projectReferenceNo: string;
      }
    ];
    additionalDocumentDetails: [
      {
        url: string;
        document: string;
        info: string;
      }
    ];
    paymentMilestones: [
      {
        milestoneDate: string;
        dueAmount: number;
      }
    ];
    shippingTermsDetails: {
      terms: string;
      bearingParty: string;
      charges: number;
    };
    batchDetails: {
      batchNumber: string;
      expiryDate: string;
      batchWarrantyDate: string;
    };
  };
  loading: boolean;
  isEdit: boolean;
  error: string | null;
}

interface ItemDetails {
  serialno: string;
  isService: string;
  orderLineReference: string;
  productSerialNumber: string;
  itemCode: string;
  productDescription: string;
  hsnCode: string;
  barCode: string;

  quantity: number;
  freeQuantity: number;
  unit: string;

  unitPrice: number;
  totalAmt: number;

  assessmentAmount: number;
  gstRate: number;
  totalItemValue: number;
  originCountry: string;
  itemValueDetails: [
    {
      type: string;
      value: number;
    }
  ];
  rates: [
    {
      type: string;
      value: number;
    }
  ];
  batchDetails: {
    batchNumber: string;
    expiryDate: string;
    batchWarrantyDate: string;
  };
  attributeDetails: [
    {
      name: string;
      value: string;
    }
  ];
  otherTaxes: [
    {
      name: string;
      rate: number;
      amount: number;
    }
  ];
}

// Initial state
const initialState: PurchaseOrderState = {
  b2bIds: {
    buyerB2BId: "",
    supplierB2BId: "",
  },
  purchaseOrder: {
    objectId: "",
    buyerPONumber: "",
    ts: "",
    orderDate: "",
    deliveryDate: "",
    subject: "",
    objectVersion: {
      currentVersion: 0,
      newVersion: 0,
    },
    poStatusTransition: {
      currentStatus: "",
      newStatus: "",
    },
    supplierDetails: {
      b2bId: "",
      gstin: "",
      legalName: "",
      tradeName: "",
      stateCode: "",
      address: {
        type: "",
        addressLine1: "",
        addressLine2: "",
        city: "",
        state: "",
        country: "",
        pincode: "",
      },
      ContactNumber: {
        type: "",
        countryCode: "",
        phoneNumber: "",
      },
      email: "",
    },
    buyerDetails: {
      b2bId: "",
      gstin: "",
      legalName: "",
      tradeName: "",
      stateCode: "",
      placeOfSupply: "",
      address: {
        type: "",
        addressLine1: "",
        addressLine2: "",
        city: "",
        state: "",
        country: "",
        pincode: "",
      },
      ContactNumber: {
        type: "",
        countryCode: "",
        phoneNumber: "",
      },
      email: "",
    },
    addressDetails: [
      {
        addressType: "",
        address: {
          type: "",
          addressLine1: "",
          addressLine2: "",
          city: "",
          state: "",
          country: "India",
          pincode: "",
        },
      },
    ],
    itemLists: [],
    poValueDetails: {
      totalPOValue: 0,
      otherValues: [
        {
          type: "CGSTVAL",
          value: 0,
        },
      ],
    },
    poInfos: [
      {
        detailType: "",
        detailValue: "",
      },
    ],
    contractReferenceDetails: [
      {
        receiptAdviceNo: "",
        receiptAdviceDate: "",
        batchReferenceNo: "",
        contractReferenceNo: "",
        extraReferenceNo: "",
        projectReferenceNo: "",
      },
    ],
    additionalDocumentDetails: [
      {
        url: "",
        document: "",
        info: "",
      },
    ],
    paymentMilestones: [
      {
        milestoneDate: "",
        dueAmount: 0,
      },
    ],
    shippingTermsDetails: {
      terms: "",
      bearingParty: "",
      charges: 0,
    },
    batchDetails: {
      batchNumber: "",
      expiryDate: "",
      batchWarrantyDate: "",
    },
  },
  loading: false,
  isEdit: false,
  error: null,
};

if (isMockMode) {
  const po = initialState.purchaseOrder;
  po.buyerPONumber = "PO-DEMO-1001";
  po.orderDate = "2026-12-01";
  po.deliveryDate = "2026-12-20";
  po.subject = "LED panel supply";
  po.buyerDetails.placeOfSupply = "03";
  po.buyerDetails.legalName = "Acme Traders Pvt Ltd";
  po.buyerDetails.tradeName = "Acme";
  po.buyerDetails.email = "ops@acme.com";
  po.addressDetails[0].addressType = "REGISTERED ADDRESS";
  po.addressDetails[0].address = {
    type: "REGISTERED ADDRESS",
    addressLine1: "123 MG Road",
    addressLine2: "Near Metro Station",
    city: "Bengaluru",
    state: "KARNATAKA",
    country: "INDIA",
    pincode: "560001",
  };
  po.poInfos[0] = {
    detailType: "Net 30",
    detailValue: "GST extra as applicable",
  };
  po.shippingTermsDetails = {
    terms: "Door delivery",
    bearingParty: "Supplier",
    charges: 150,
  };
  po.paymentMilestones = [
    { milestoneDate: "2026-12-20", dueAmount: 5310 },
  ];
  po.contractReferenceDetails[0] = {
    receiptAdviceNo: "RA-1001",
    receiptAdviceDate: "2026-12-05",
    batchReferenceNo: "BATCH2026A",
    contractReferenceNo: "CTR-ACME-18",
    extraReferenceNo: "REF-DEMO",
    projectReferenceNo: "PRJ-LED-01",
  };
  po.itemLists = [
    {
      serialno: "1",
      isService: "NO",
      orderLineReference: "OL-1",
      productSerialNumber: "SNACME18",
      itemCode: "ITEM-ACME-01",
      productDescription: "LED Panel 18W",
      hsnCode: "9405",
      barCode: "ACMELED18",
      quantity: 10,
      freeQuantity: 0,
      unit: "Kilogram",
      unitPrice: 450,
      totalAmt: 4500,
      assessmentAmount: 4500,
      gstRate: 18,
      totalItemValue: 5310,
      originCountry: "IN",
      itemValueDetails: [{ type: "DISCOUNT", value: 0 }],
      rates: [{ type: "GST", value: 18 }],
      batchDetails: {
        batchNumber: "BATCH2026A",
        expiryDate: "",
        batchWarrantyDate: "",
      },
      attributeDetails: [{ name: "", value: "" }],
      otherTaxes: [{ name: "GST", rate: 18, amount: 810 }],
    },
  ];
}

// Create slice
const purchaseOrderSlice = createSlice({
  name: "purchaseOrder",
  initialState,
  reducers: {
    updatePurchaseInfo: (state, action) => {
      state.purchaseOrder.buyerPONumber = action.payload.poNumber;
      state.purchaseOrder.orderDate = action.payload.orderDate;
      state.purchaseOrder.deliveryDate = action.payload.deliveryDate;
      state.purchaseOrder.buyerDetails.placeOfSupply =
        action.payload.placeOfSupply;
      state.purchaseOrder.addressDetails[0].addressType =
        action.payload.addressType;
      state.purchaseOrder.addressDetails[0].address.type =
        action.payload.addressType;
      state.purchaseOrder.addressDetails[0].address.addressLine1 =
        action.payload.addressType1;
      state.purchaseOrder.addressDetails[0].address.addressLine2 =
        action.payload.addressType2;
      state.purchaseOrder.addressDetails[0].address.city = action.payload.city;
      state.purchaseOrder.addressDetails[0].address.state =
        action.payload.state;
      state.purchaseOrder.addressDetails[0].address.country =
        action.payload.country;
      state.purchaseOrder.addressDetails[0].address.pincode =
        action.payload.pinCode;
    },

    updateItemsDetails: (state, action) => {
      console.log(action.payload);
      const items = [];
      for (const item of action.payload) {
        const itemDetails = {
          serialno: "",
          isService: item.productAsService ? "YES" : "NO",
          orderLineReference: item.orderLineRef,
          productSerialNumber: item.serialNumber,
          itemCode: item.itemCode,
          productDescription: item.productDescription,
          hsnCode: item.hsnCode,
          barCode: item.barCode,

          quantity: item.quantity,
          freeQuantity: item.freeQuantity,
          unit: item.units,

          unitPrice: item.pricePerUnit,
          totalAmt: item.totalAmount,

          assessmentAmount:item.assessmentAmount,
          gstRate: 0,
          totalItemValue: 0,
          originCountry: "",
          itemValueDetails: [],
          rates: [
            {
              type: "",
              value: 0,
            },
          ],
          batchDetails: {
            batchNumber: item.batchNumber,
            expiryDate: item.expiryDate || "",
            batchWarrantyDate: item.warrantyDate || "",
          },
          attributeDetails: [
            {
              name: "",
              value: "",
            },
          ],
          otherTaxes: [
            {
              name: item.taxName,
              rate: item.taxRate,
              amount: item.taxAmount,
            },
          ],
        };

        const additionalCharges = setItemValueDetails(item);
        itemDetails.itemValueDetails = additionalCharges;

        items.push(itemDetails);
      }
      state.purchaseOrder.itemLists = items;
    },

    updateOtherDetails: (state, action) => {
      console.log(action.payload);
'17/07/2025'


      state.purchaseOrder.poInfos[0].detailType =
        action.payload.termDescription;
      state.purchaseOrder.poInfos[0].detailValue =
        action.payload.taxDescription;

      state.purchaseOrder.paymentMilestones = action.payload.paymentMilestones;

      state.purchaseOrder.shippingTermsDetails.terms =
        action.payload.shippingDescription;
      state.purchaseOrder.shippingTermsDetails.bearingParty =
        action.payload.bearingParty;
      state.purchaseOrder.shippingTermsDetails.charges = action.payload.charges;

      state.purchaseOrder.contractReferenceDetails[0].receiptAdviceNo =
        action.payload.receiptAdviceNo;
      state.purchaseOrder.contractReferenceDetails[0].receiptAdviceDate = action
        .payload.receiptAdviceDate
        ? new Date(action.payload.receiptAdviceDate)
            .toISOString()
            .substring(0, 10)
        : "";
      state.purchaseOrder.contractReferenceDetails[0].batchReferenceNo =
        action.payload.batchReferenceNo;
      state.purchaseOrder.contractReferenceDetails[0].contractReferenceNo =
        action.payload.contractRefNo;
      state.purchaseOrder.contractReferenceDetails[0].extraReferenceNo =
        action.payload.otherRefNo;
      state.purchaseOrder.contractReferenceDetails[0].projectReferenceNo =
        action.payload.projectReferenceNo;

        console.log(state.purchaseOrder)
    },

    patchPurchaseDetails: (state, action) => {
      const payload = action.payload;

      // Update the purchaseOrder state with the payload, mapping fields to match the state structure
      state.purchaseOrder = {
        ...state.purchaseOrder, // Preserve existing state fields not in payload
        objectId: payload.objectId || state.purchaseOrder.objectId,
        buyerPONumber:
          payload.buyerPONumber || state.purchaseOrder.buyerPONumber,
        ts: payload.ts || state.purchaseOrder.ts,
        orderDate: payload.orderDate || state.purchaseOrder.orderDate,
        deliveryDate: payload.deliveryDate || state.purchaseOrder.deliveryDate,
        subject: payload.subject || state.purchaseOrder.subject,
        objectVersion: {
          currentVersion:
            payload.objectVersion?.currentVersion ||
            state.purchaseOrder.objectVersion.currentVersion,
          newVersion:
            payload.objectVersion?.newVersion ||
            state.purchaseOrder.objectVersion.newVersion,
        },
        poStatusTransition: {
          currentStatus:
            payload.poStatusTransition?.currentStatus ||
            state.purchaseOrder.poStatusTransition.currentStatus,
          newStatus:
            payload.poStatusTransition?.newStatus ||
            state.purchaseOrder.poStatusTransition.newStatus,
        },
        supplierDetails: {
          ...state.purchaseOrder.supplierDetails, // Preserve existing supplierDetails fields
          b2bId:
            payload.supplierDetails?.b2bId ||
            state.purchaseOrder.supplierDetails.b2bId,
          gstin:
            payload.supplierDetails?.gstin ||
            state.purchaseOrder.supplierDetails.gstin,
          legalName:
            payload.supplierDetails?.legalName ||
            state.purchaseOrder.supplierDetails.legalName,
          tradeName:
            payload.supplierDetails?.tradeName ||
            state.purchaseOrder.supplierDetails.tradeName,
          stateCode:
            payload.supplierDetails?.stateCode ||
            state.purchaseOrder.supplierDetails.stateCode,
          address: {
            type:
              payload.supplierDetails?.address?.type ||
              state.purchaseOrder.supplierDetails.address.type,
            addressLine1:
              payload.supplierDetails?.address?.addressLine1 ||
              state.purchaseOrder.supplierDetails.address.addressLine1,
            addressLine2:
              payload.supplierDetails?.address?.addressLine2 ||
              state.purchaseOrder.supplierDetails.address.addressLine2,
            city:
              payload.supplierDetails?.address?.city ||
              state.purchaseOrder.supplierDetails.address.city,
            state:
              payload.supplierDetails?.address?.state ||
              state.purchaseOrder.supplierDetails.address.state,
            country:
              payload.supplierDetails?.address?.country ||
              state.purchaseOrder.supplierDetails.address.country,
            pincode:
              payload.supplierDetails?.address?.pincode ||
              state.purchaseOrder.supplierDetails.address.pincode,
          },
          ContactNumber: payload.supplierDetails?.contactNumber
            ? {
                type: "", // Set default or map if provided in payload
                countryCode: "",
                phoneNumber: payload.supplierDetails.contactNumber || "",
              }
            : state.purchaseOrder.supplierDetails.ContactNumber,
          email:
            payload.supplierDetails?.email ||
            state.purchaseOrder.supplierDetails.email,
        },
        buyerDetails: {
          ...state.purchaseOrder.buyerDetails,
          b2bId:
            payload.buyerDetails?.b2bId ||
            state.purchaseOrder.buyerDetails.b2bId,
          gstin:
            payload.buyerDetails?.gstin ||
            state.purchaseOrder.buyerDetails.gstin,
          legalName:
            payload.buyerDetails?.legalName ||
            state.purchaseOrder.buyerDetails.legalName,
          tradeName:
            payload.buyerDetails?.tradeName ||
            state.purchaseOrder.buyerDetails.tradeName,
          stateCode:
            payload.buyerDetails?.stateCode ||
            state.purchaseOrder.buyerDetails.stateCode,
          placeOfSupply:
            payload.buyerDetails?.placeOfSupply ||
            state.purchaseOrder.buyerDetails.placeOfSupply,
          address: {
            type:
              payload.buyerDetails?.address?.type ||
              state.purchaseOrder.buyerDetails.address.type,
            addressLine1:
              payload.buyerDetails?.address?.addressLine1 ||
              state.purchaseOrder.buyerDetails.address.addressLine1,
            addressLine2:
              payload.buyerDetails?.address?.addressLine2 ||
              state.purchaseOrder.buyerDetails.address.addressLine2,
            city:
              payload.buyerDetails?.address?.city ||
              state.purchaseOrder.buyerDetails.address.city,
            state:
              payload.buyerDetails?.address?.state ||
              state.purchaseOrder.buyerDetails.address.state,
            country:
              payload.buyerDetails?.address?.country ||
              state.purchaseOrder.buyerDetails.address.country,
            pincode:
              payload.buyerDetails?.address?.pincode ||
              state.purchaseOrder.buyerDetails.address.pincode,
          },
          ContactNumber: payload.buyerDetails?.contactNumber
            ? {
                type: "",
                countryCode: "",
                phoneNumber: payload.buyerDetails.contactNumber || "",
              }
            : state.purchaseOrder.buyerDetails.ContactNumber,
          email:
            payload.buyerDetails?.email ||
            state.purchaseOrder.buyerDetails.email,
        },
        addressDetails:
          payload.addressDetails || state.purchaseOrder.addressDetails, // Handle null case
        itemLists:
          payload.itemLists?.map((item) => ({
            serialno: item.serialno || "",
            isService: item.isService || "",
            quantity: item.quantity || 0,
            unitPrice: item.unitPrice || 0,
            totalAmt: item.totalAmt || 0,
            totalItemValue: item.totalItemValue || 0,
            itemCode: item.itemCode || "",
            productDescription: item.productDescription || "",
            hsnCode: item.hsnCode || "",
            barCode: item.barCode || "",
            freeQuantity: item.freeQuantity || "",
            unit: item.unit || "",
            assessmentAmount: item.assessmentAmount || "0",
            gstRate: item.gstRate || "0",
            orderLineReference: item.orderLineReference || "",
            originCountry: item.originCountry || "",
            productSerialNumber: item.productSerialNumber || "",
            itemValueDetails: item.itemValueDetails || [],
            rates: item.rates || [],
            batchDetails: {
              batchNumber: item.batchDetails?.batchNumber || "",
              expiryDate: item.batchDetails?.expiryDate || "",
              batchWarrantyDate: item.batchDetails?.batchWarrantyDate || "",
            },
            attributeDetails: item.attributeDetails || [],
            otherTaxes: item.otherTaxes || [],
          })) || state.purchaseOrder.itemLists,
        poValueDetails: {
          totalPOValue:
            payload.poValueDetails?.totalPOValue ||
            state.purchaseOrder.poValueDetails.totalPOValue,
          otherValues:
            payload.poValueDetails?.otherValues ||
            state.purchaseOrder.poValueDetails.otherValues,
        },
        poInfos: payload.poInfos || state.purchaseOrder.poInfos,
        contractReferenceDetails:
          payload.contractReferenceDetails ||
          state.purchaseOrder.contractReferenceDetails,
        additionalDocumentDetails:
          payload.additionalDocumentDetails ||
          state.purchaseOrder.additionalDocumentDetails,
        paymentMilestones:
          payload.paymentMilestones || state.purchaseOrder.paymentMilestones,
        shippingTermsDetails:
          payload.shippingTermsDetails ||
          state.purchaseOrder.shippingTermsDetails,
        batchDetails: {
          batchNumber:
            payload.batchDetails?.batchNumber ||
            state.purchaseOrder.batchDetails.batchNumber,
          expiryDate:
            payload.batchDetails?.expiryDate ||
            state.purchaseOrder.batchDetails.expiryDate,
          batchWarrantyDate:
            payload.batchDetails?.batchWarrantyDate ||
            state.purchaseOrder.batchDetails.batchWarrantyDate,
        },
      };

      console.log("Updated purchaseOrder state:", state.purchaseOrder);
    },

    updateSupplierDetails: (state, action) => {
      console.log(action.payload);
      const supplierDetails = {
        b2bId: action.payload.b2bIds[0].value,
        gstin:action.payload.gstIn || '',
        legalName: action.payload.name || '',
        tradeName: action.payload.alias,
        stateCode: "",
        address: {
          type: "",
          addressLine1: "",
          addressLine2: "",
          city: "",
          state: action.payload.state,
          country: "",
          pincode: action.payload.pincode,
        },
        ContactNumber: {
          type: "MOBILE",
          countryCode: "+91",
          phoneNumber: action.payload.contactNumber,
        },
        email: action.payload.emailId,
      };
      state.purchaseOrder.supplierDetails = supplierDetails;
    },

    updateBuyerDeails: (state, action) => {
      console.log(action.payload?.pan.businesses[0]);

      const gstIn =
        action.payload?.pan.businesses[0].identifiers.filter(
          (identity) => identity.documentType === "GSTIN"
        )["GSTIN"] || null;
      const buyerDetails = {
        b2bId: action.payload?.pan.businesses[0].b2BIds[0].b2bId,
        gstin: gstIn,
        legalName: action.payload?.pan.businesses[0].legalBusinessName,
        tradeName: action.payload?.pan.businesses[0].brandName,
        stateCode: "",
        placeOfSupply: "03",
        address: {
          type: action.payload?.pan.businesses[0].address?.addressType,
          addressLine1:
            action.payload?.pan.businesses[0].address?.addressLine1,
          addressLine2:
            action.payload?.pan.businesses[0].address?.addressLine2,
          city: action.payload?.pan.businesses[0].address?.city,
          state: action.payload?.pan.businesses[0].address?.state,
          country: action.payload?.pan.businesses[0].address?.country,
          pincode: action.payload?.pan.businesses[0].address?.pincode,
        },
        ContactNumber: {
          type: "MOBILE",
          countryCode: "+91",
          phoneNumber: action.payload?.pan.businesses[0].contactNumber,
        },
        email: action.payload.primaryEmail,
      };
      state.purchaseOrder.buyerDetails = buyerDetails;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    resetPurchaseOrder: (state) => {
      return initialState;
    },

    updatePoValueDetails: (state, action) => {
      state.purchaseOrder.poValueDetails.totalPOValue = parseFloat(
        action.payload.totalPOValue
      );
    },

    updateIsEdit: (state, action) => {
      state.isEdit = action.payload;
    },
  },
});

export const setItemValueDetails = (item) => {
  const itemDetails = [];

  const itemValueObj = {
    discount: "DISCOUNT",
    preTax: "PRETAXVAL",
    cgstAmount: "CGSTAMT",
    sgstAmount: "SGSTAMT",
    ugstAmount: "UGSTAMT",
    igstAmount: "IGSTAMT",
    cessAmount: "CESAMT",
    cessNonAdvol: "CESNONADVLAMT",
    stateCessAmount: "STATECESAMT",
    stateCessNonAdvol: "STATECESNONADVLAMT",
  };

  Object.entries(itemValueObj).forEach(([key, label]) => {
    const value = item[key];
    if (value !== "0" && value != "00" && value !== "") {
      itemDetails.push({ type: label, value: parseFloat(value) });
    } 
    // else {
    //   itemDetails.push({ type: label, value: 0 });
    // }
  });

  return itemDetails;
};

export const {
  updatePurchaseInfo,
  updateItemsDetails,
  updateOtherDetails,
  setLoading,
  setError,
  resetPurchaseOrder,
  updateSupplierDetails,
  updateIsEdit,
  patchPurchaseDetails,
  updatePoValueDetails,
  updateBuyerDeails,
} = purchaseOrderSlice.actions;

export default purchaseOrderSlice.reducer;
