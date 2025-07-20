import { createSlice, PayloadAction } from "@reduxjs/toolkit";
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

          assessmentAmount: 0,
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
            expiryDate: item.expiryDate,
            batchWarrantyDate: item.warrantyDate,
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
      const obj = {
        termDescription: "",
        taxDescription: "",
        paymentAmount: "",
        dueAmount: "",
        shippingDescription: "",
        bearingParty: "",
        charges: "",
        receiptAdviceNo: "",
        batchReferenceNo: "",
        contractRefNo: "",
        otherRefNo: "",
        projectReferenceNo: "",
      };

      state.purchaseOrder.poInfos[0].detailType =
        action.payload.termDescription;
      state.purchaseOrder.poInfos[0].detailValue =
        action.payload.taxDescription;

      state.purchaseOrder.paymentMilestones[0].milestoneDate = action.payload
        .paymentDate
        ? new Date(action.payload.paymentDate).toISOString().substring(0, 10)
        : "";
      state.purchaseOrder.paymentMilestones[0].dueAmount =
        action.payload.dueAmount;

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
    },

    patchPurchaseDetails: (state, action) => {
      state.purchaseOrder = action.payload;
    },

    updateSupplierDetails: (state, action) => {
      console.log(action.payload);
      const supplierDetails = {
        b2bId: action.payload.b2bIds[0],
        gstin: "",
        legalName: action.payload.name,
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
        )["GSTIN"] || "";
      const buyerDetails = {
        b2bId: action.payload?.pan.businesses[0].b2bId,
        gstin: gstIn,
        legalName: action.payload?.pan.businesses[0].legalBusinessName,
        tradeName: action.payload?.pan.businesses[0].brandName,
        stateCode: "",
        placeOfSupply: "India",
        address: {
          type: action.payload?.pan.businesses[0].addresses?.addressType,
          addressLine1: action.payload?.pan.businesses[0].addresses?.addressLine1,
          addressLine2: action.payload?.pan.businesses[0].addresses?.addressLine2,
          city: action.payload?.pan.businesses[0].addresses?.city,
          state: action.payload?.pan.businesses[0].addresses?.state,
          country: action.payload?.pan.businesses[0].addresses?.country,
          pincode: action.payload?.pan.businesses[0].addresses?.pincode,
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
    } else {
      itemDetails.push({ type: label, value: 0 });
    }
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
