import React, { useState, useEffect } from "react";
import { Calendar as CalendarIcon, IndianRupee, Trash } from "lucide-react";
import { Button } from "../ui/button";
import { Calendar } from "../ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import DownCaretIcon from "@/components/ui/down-caret";
import { cn } from "@/lib/utils";
import { InputWithValidation } from "../ui/InputWithValidation";
import { useFormContext } from "@/hooks/formContext";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { Checkbox } from "@/components/ui/checkbox";
import { updateItemsDetails } from "@/store/slices/purchaseOrderSlice";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import { SquareChevronUp, SquareChevronDown } from "lucide-react";
import { it } from "node:test";

interface CombinedItemFormProps {
  activeStep: number;
  setActiveStep: (step: number) => void;
}

interface ItemData {
  id: string;
  productAsService: boolean;
  orderLineRef: string;
  serialNumber: string;
  itemCode: string;
  productDescription: string;
  hsnCode: string;
  barCode: string;
  batchNumber: string;
  expiryDate: string | any;
  warrantyDate: string | any;
  quantity: string;
  freeQuantity: string;
  units: string;
  pricePerUnit: string;
  totalAmount: string;
  otherAmount: string;
  discount: string;
  preTax: string;
  cgstAmount: string;
  sgstAmount: string;
  ugstAmount: string;
  igstAmount: string;
  cessAmount: string;
  cessNonAdvol: string;
  stateCessAmount: string;
  stateCessNonAdvol: string;
  taxName: string;
  taxRate: string;
  taxAmount: string;
  sumOtherAmount: string;
}

const CombinedItemForm: React.FC<CombinedItemFormProps> = ({
  activeStep,
  setActiveStep,
}) => {
  const dispatch = useAppDispatch();
  const purchaseInfo = useAppSelector((state) => state.purchaseOrder);

  const {
    formValues,
    formErrors,
    setFieldValue,
    setFieldError,
    clearFieldError,
  } = useFormContext();

  const [items, setItems] = useState<any[]>([]);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [openItems, setOpenItems] = useState<string[]>(["1"]);
  const [unitsDrawer, setUnitsDrawer] = useState<{ [key: string]: boolean }>(
    {}
  );

  const units = [
    { label: "Kilogram", value: "Kilogram" },
    { label: "Gram", value: "Gram" },
    { label: "Quintal", value: "Quintal" },
    { label: "Bundle", value: "Bundle" },
  ];

  useEffect(() => {
    if (purchaseInfo.purchaseOrder.itemLists.length > 0) {
      console.log(purchaseInfo.purchaseOrder.itemLists.length);
      for (let item of purchaseInfo.purchaseOrder.itemLists) {
        const itemDetails: any = {
          serialno: "",
          productAsService: item.isService ? "YES" : "NO",
          orderLineRef: item.orderLineReference,
          serialNumber: item.productSerialNumber,
          itemCode: item.itemCode,
          productDescription: item.productDescription,
          hsnCode: item.hsnCode,
          barCode: item.barCode,
          quantity: item.quantity,
          freeQuantity: item.freeQuantity,
          units: item.unit,
          pricePerUnit: item.unitPrice,
          totalAmount: item.totalAmt,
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

          batchNumber: item.batchDetails.batchNumber,
          expiryDate: item.batchDetails.expiryDate,
          warrantyDate: item.batchDetails.batchWarrantyDate,
          taxName: item.otherTaxes[0].name,
          taxRate: item.otherTaxes[0].rate,
          taxAmount: item.otherTaxes[0].amount,
          attributeDetails: [
            {
              name: "",
              value: "",
            },
          ],
        };

        console.log(itemDetails);
        // const additionalCharges = setItemValueDetails(item);
        // itemDetails.itemValueDetails = additionalCharges;

        items.push(itemDetails);
      }
    } else {
      items.push({
        id: "1",
        orderLineRef: "",
        productAsService: false,
        serialNumber: "",
        itemCode: "",
        productDescription: "",
        hsnCode: "",
        barCode: "",
        batchNumber: "",
        expiryDate: "",
        warrantyDate: "",
        quantity: "1",
        freeQuantity: "",
        units: "",
        pricePerUnit: "",
        totalAmount: "",
        otherAmount: "",
        discount: "",
        preTax: "",
        cgstAmount: "",
        sgstAmount: "",
        ugstAmount: "",
        igstAmount: "",
        cessAmount: "",
        cessNonAdvol: "",
        stateCessAmount: "",
        stateCessNonAdvol: "",
        taxName: "",
        taxRate: "",
        taxAmount: "",
        sumOtherAmount: "",
      });
    }
  }, []);

  const toggleItem = (itemId: string) => {
    setOpenItems((prev) =>
      prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId]
    );
  };

  const addItem = () => {
    const newItemId = Date.now().toString();
    const newItem: ItemData = {
      id: newItemId,
      orderLineRef: "",
      productAsService: false,
      serialNumber: "",
      itemCode: "",
      productDescription: "",
      hsnCode: "",
      barCode: "",
      batchNumber: "",
      expiryDate: undefined,
      warrantyDate: undefined,
      quantity: "",
      freeQuantity: "",
      units: "",
      pricePerUnit: "",
      totalAmount: "1000.00",
      otherAmount: "",
      discount: "",
      preTax: "",
      cgstAmount: "",
      sgstAmount: "",
      ugstAmount: "",
      igstAmount: "",
      cessAmount: "",
      cessNonAdvol: "",
      stateCessAmount: "",
      stateCessNonAdvol: "",
      taxName: "",
      taxRate: "",
      taxAmount: "",
      sumOtherAmount: "1100",
    };

    setItems((prev) => [...prev, newItem]);
    setOpenItems((prev) => [...prev, newItemId]);
  };

  const removeItem = (itemId: string) => {
    if (items.length === 1) {
      return;
    }

    setItems((prev) => prev.filter((item) => item.id !== itemId));
    setOpenItems((prev) => prev.filter((id) => id !== itemId));
  };

  const getLabel = (
    val: string,
    optionsArray: { label: string; value: string }[]
  ) => {
    const found = optionsArray.find((opt) => opt.value === val);
    return found ? found.label : "";
  };

  const validateForm = () => {
    let isValid = true;

    // Clear all previous field errors before validating
    items.forEach((item) => {
      clearFieldError(`itemCode_${item.id}`);
      clearFieldError(`quantity_${item.id}`);
      clearFieldError(`units_${item.id}`);
      clearFieldError(`pricePerUnit_${item.id}`);
    });

    items.forEach((item) => {
      if (!item.itemCode.trim()) {
        setFieldError(`itemCode_${item.id}`, "Item Code is required");
        isValid = false;
      }

      if (!item.quantity.trim()) {
        setFieldError(`quantity_${item.id}`, "Quantity is required");
        isValid = false;
      }

      if (!item.units) {
        setFieldError(`units_${item.id}`, "Units is required");
        isValid = false;
      }

      if (!item.pricePerUnit.trim()) {
        setFieldError(`pricePerUnit_${item.id}`, "Price Per Unit is required");
        isValid = false;
      }
    });

    return isValid;
  };

  // In `updateItem`, clear error if field is valid now
  const updateItem = (itemId: string, field: keyof ItemData, value: any) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, [field]: value } : item
      )
    );

    // Clear error if now valid
    if (field === "itemCode" && value.trim())
      clearFieldError(`itemCode_${itemId}`);
    if (field === "quantity" && value.trim())
      clearFieldError(`quantity_${itemId}`);
    if (field === "units" && value) clearFieldError(`units_${itemId}`);
    if (field === "pricePerUnit" && value.trim())
      clearFieldError(`pricePerUnit_${itemId}`);
  };

  const sumOfOtherAmount = (item) => {
    const totalTax =
      parseFloat(item.cgstAmount) +
      parseFloat(item.sgstAmount) +
      parseFloat(item.ugstAmount) +
      parseFloat(item.igstAmount) +
      parseFloat(item.cessAmount) +
      parseFloat(item.cessNonAdvol) +
      parseFloat(item.stateCessAmount) +
      parseFloat(item.stateCessNonAdvol) +
      parseFloat(item.taxAmount);

    return (
      parseFloat(item.preTax) +
      totalTax -
      ((parseFloat(item.preTax) + totalTax) * item.discount) / 100
    ).toFixed(2);
  };
  const handleNext = () => {
    if (validateForm()) {
      dispatch(updateItemsDetails(items));
      setActiveStep(activeStep + 1);
    } else {
      dispatch(
        updateErrorDetails({
          title: "Validation Error",
          displayError: "Please fill in all required fields.",
          success: false,
        })
      );
    }
  };

  const renderItemForm = (item: ItemData, index: number) => {
    const isOpen = openIndex === index;

    return (
      <Collapsible
        key={item.id}
        open={openItems.includes(item.id)}
        onOpenChange={(open) => {
          setOpenIndex(open ? index : null);
          toggleItem(item.id);
        }}
      >
        <div className="border border-gray-200 rounded-lg mb-4">
          <CollapsibleTrigger className="w-full pl-2 pr-2 py-2 flex items-center justify-between bg-gray-50 rounded-t-lg hover:bg-gray-100">
            <div className="flex items-center gap-3">
              <span className="text-lg text-[var(--color-bharat-connect)] font-medium">
                Item {items.findIndex((i) => i.id === item.id) + 1}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {items.length > 1 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeItem(item.id);
                  }}
                  className="text-red-500 hover:text-red-700 hover:bg-red-50"
                >
                  <Trash className="h-4 w-4" />
                </Button>
              )}
              {isOpen ? (
                <SquareChevronDown className="text-[var(--color-bharat-connect)]" />
              ) : (
                <SquareChevronUp className="text-[var(--color-bharat-connect)]" />
              )}
            </div>
          </CollapsibleTrigger>

          <CollapsibleContent>
            <div className="p-4 space-y-6">
              {/* Item Details Section */}
              <div className="space-y-4">
                <h3 className="text-md font-semibold  text-[var(--color-bharat-connect)] border-b pb-2">
                  Item Details
                </h3>
                {/* Product as a Service */}
                <div className="flex items-center space-x-2 pb-2">
                  <Checkbox
                    id="productAsService"
                    checked={item.productAsService}
                    onCheckedChange={(checked) => {
                      const isChecked = checked === true;
                      updateItem(item.id, "productAsService", isChecked);
                    }}
                  />
                  <label
                    htmlFor="productAsService"
                    className="text-sm font-medium"
                  >
                    Product as a Service
                    <span className="text-[#ea384c]">*</span>
                  </label>
                </div>
                <div>
                  <label className="block text-base  text-md font-medium text-[#222] mb-2">
                    Order Line Reference
                  </label>
                  <InputWithValidation
                    placeholder="Enter Order Line Reference"
                    className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                    value={item.orderLineRef}
                    onChange={(e) =>
                      updateItem(item.id, "orderLineRef", e.target.value)
                    }
                  />
                </div>

                <div>
                  <label className="block text-base font-medium text-[#222] mb-2">
                    Product Serial Number
                  </label>
                  <InputWithValidation
                    placeholder="Enter Product Serial Number"
                    className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                    value={item.serialNumber}
                    onChange={(e) =>
                      updateItem(item.id, "serialNumber", e.target.value)
                    }
                  />
                </div>

                <div>
                  <label className="block text-base font-medium text-[#222] mb-2">
                    Item Code<span className="text-[#ea384c]">*</span>
                  </label>
                  <InputWithValidation
                    placeholder="Enter Item Code"
                    className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                    value={item.itemCode}
                    onChange={(e) =>
                      updateItem(item.id, "itemCode", e.target.value)
                    }
                    error={formErrors[`itemCode_${item.id}`]}
                  />
                </div>

                <div>
                  <label className="block text-base font-medium text-[#222] mb-2">
                    Product Description
                  </label>
                  <InputWithValidation
                    placeholder="Enter Product Description"
                    className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                    value={item.productDescription}
                    onChange={(e) =>
                      updateItem(item.id, "productDescription", e.target.value)
                    }
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-base font-medium text-[#222] mb-2">
                      HSN Code
                    </label>
                    <InputWithValidation
                      placeholder="Enter HSN Code"
                      className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                      value={item.hsnCode}
                      onChange={(e) =>
                        updateItem(item.id, "hsnCode", e.target.value)
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-base font-medium text-[#222] mb-2">
                      Bar Code
                    </label>
                    <InputWithValidation
                      placeholder="Enter Bar Code"
                      className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                      value={item.barCode}
                      onChange={(e) =>
                        updateItem(item.id, "barCode", e.target.value)
                      }
                    />
                  </div>
                </div>

                {/* Batch Details */}
                <div>
                  <h4 className="text-lg font-medium text-[var(--color-bharat-connect)] mb-4">
                    Batch Details
                  </h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-base font-medium text-[#222] mb-2">
                        Batch Number
                      </label>
                      <InputWithValidation
                        placeholder="Enter Batch Number"
                        className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                        value={item.batchNumber}
                        onChange={(e) =>
                          updateItem(item.id, "batchNumber", e.target.value)
                        }
                      />
                    </div>

                    <div>
                      <label className="block text-base font-medium text-[#222] mb-2">
                        Expiry Date
                      </label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "w-full text-left h-[48px] px-5 py-3 rounded-[8px] border-none text-base hover-none text-[#222] bg-transparent bg-[#f3f3f3] hover:bg-[#f3f3f3] flex items-center justify-between",
                              !item.expiryDate && "text-[#8E9196]"
                            )}
                          >
                            {item.expiryDate != undefined
                              ? item.expiryDate
                              : "Select Expiry Date"}
                            <CalendarIcon className="ml-auto h-4 w-4 text-[#09A0DC]" />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent
                          className="w-auto p-0 border-none"
                          align="start"
                        >
                          <Calendar
                            mode="single"
                            selected={item.expiryDate}
                            onSelect={(date) => {
                              let newDate = new Date(date).toLocaleDateString();
                              updateItem(item.id, "expiryDate", newDate);
                            }}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>

                    <div>
                      <label className="block text-base font-medium text-[#222] mb-2">
                        Batch Warranty Date
                      </label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "w-full text-left px-5 py-3 h-[48px] rounded-[8px] border-none text-base hover-none text-[#222] bg-transparent bg-[#f3f3f3] hover:bg-[#f3f3f3] flex items-center justify-between",
                              !item.warrantyDate && "text-[#8E9196]"
                            )}
                          >
                            {item.warrantyDate != undefined
                              ? item.warrantyDate
                              : "Select Warranty Date"}

                            <CalendarIcon className="ml-auto h-4 w-4 text-[#09A0DC]" />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent
                          className="w-auto p-0 border-none"
                          align="start"
                        >
                          <Calendar
                            mode="single"
                            selected={item.warrantyDate}
                            onSelect={(date) => {
                              let newDate = new Date(date).toLocaleDateString();
                              updateItem(item.id, "warrantyDate", newDate);
                            }}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quantity Details Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-[var(--color-bharat-connect)] border-b pb-2">
                  Quantity Details
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#222] mb-1">
                      Quantity<span className="text-red-500">*</span>
                    </label>
                    <InputWithValidation
                      value={item.quantity}
                      onChange={(e) => {
                        const totalAmount =
                          parseFloat(e.target.value) *
                            parseFloat(items[index].pricePerUnit) || 0;
                        updateItem(item.id, "quantity", e.target.value);
                        updateItem(item.id, "totalAmount", totalAmount);
                      }}
                      className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                      placeholder="Enter Quantity"
                      error={formErrors[`quantity_${item.id}`]}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#222] mb-1">
                      Free Quantity
                    </label>
                    <InputWithValidation
                      value={item.freeQuantity}
                      onChange={(e) =>
                        updateItem(item.id, "freeQuantity", e.target.value)
                      }
                      className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                      placeholder="Enter Quantity"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#222] mb-1">
                    Unit<span className="text-red-500">*</span>
                  </label>
                  <Drawer
                    open={unitsDrawer[item.id]}
                    onOpenChange={(isOpen) =>
                      setUnitsDrawer((prev) => ({ ...prev, [item.id]: isOpen }))
                    }
                  >
                    <DrawerTrigger asChild>
                      <button
                        type="button"
                        className="bg-[#F3F3F3] w-full rounded-[9px] text-[#222] text-base border-none px-3 py-3 flex justify-between items-center"
                      >
                        <span className={item.units ? "" : "text-[#8E9196]"}>
                          {getLabel(item.units, units) || "Select Units"}
                        </span>
                        <DownCaretIcon />
                      </button>
                    </DrawerTrigger>
                    <DrawerContent className="max-h-[90vh] pb-4 bg-white">
                      <div className="pt-4 px-4">
                        <h3 className="text-lg text-[#222] font-semibold">
                          Units
                        </h3>
                      </div>
                      <div className="flex flex-col divide-y max-h-[70vh] overflow-y-auto mt-4">
                        {units.map((option) => (
                          <DrawerClose asChild key={option.value}>
                            <button
                              type="button"
                              className="w-full text-left px-5 py-3 text-base text-[#222] bg-transparent hover:bg-[#f3f3f3] flex items-center justify-between"
                              onClick={() => {
                                updateItem(item.id, "units", option.value);
                                clearFieldError(`units_${item.id}`);
                              }}
                            >
                              <span>{option.label}</span>
                              {item.units === option.value && (
                                <svg
                                  width="28"
                                  height="28"
                                  viewBox="0 0 28 28"
                                  fill="none"
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <circle
                                    cx="14"
                                    cy="14"
                                    r="9"
                                    fill="#09A0DC"
                                  />
                                  <path
                                    d="M11.5 14.5L13.3 16.3L16.5 13"
                                    stroke="white"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              )}
                            </button>
                          </DrawerClose>
                        ))}
                      </div>
                    </DrawerContent>
                  </Drawer>
                  {formErrors[`units_${item.id}`] && (
                    <p className="text-red-500 text-xs mt-1">
                      {formErrors[`units_${item.id}`]}
                    </p>
                  )}
                </div>
              </div>

              {/* Item Pricing Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-[var(--color-bharat-connect)] border-b pb-2">
                  Item Pricing
                </h3>

                <div>
                  <label className="block text-sm font-medium text-[#222] mb-1">
                    Price Per Unit<span className="text-red-500">*</span>
                  </label>
                  <InputWithValidation
                    placeholder="Price per Unit"
                    className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                    value={item.pricePerUnit}
                    onChange={(e) => {
                      const totalAmount =
                        parseFloat(e.target.value) *
                          parseFloat(items[index].quantity) || 0;
                      updateItem(item.id, "pricePerUnit", e.target.value);
                      updateItem(item.id, "totalAmount", totalAmount);
                    }}
                    error={formErrors[`pricePerUnit_${item.id}`]}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#222] mb-1">
                    Total Amount
                  </label>
                  <div className="bg-[#d1ebe8] rounded-[9px] h-[48px] px-3 py-2 text-base bg-[var(--color-bg-bharat-connect)] flex items-center">
                    <IndianRupee className="h-4 w-4 mr-1 text-[#222]" />{" "}
                    {item.totalAmount || 0}
                  </div>
                </div>

                {/* <div>
               <label className="block text-sm font-medium text-[#222] mb-1">
                 Other Amount
               </label>
               <InputWithValidation
                 placeholder="₹0.00"
                 className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                 value={item.otherAmount}
                 onChange={(e) =>
                   updateItem(item.id, "otherAmount", e.target.value)
                 }
               />
             </div> */}
              </div>

              {/* Additional Details */}
              <div>
                <h3 className="text-lg font-medium text-[var(--color-bharat-connect)] mb-4">
                  Additional Charges
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#222] mb-1">
                      Discount(%)
                    </label>
                    <InputWithValidation
                      placeholder="10%"
                      className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                      name="discount"
                      value={item.discount}
                      type={"number"}
                      onChange={(e) =>
                        updateItem(item.id, "discount", e.target.value)
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#222] mb-1">
                      Pre-Tax
                    </label>
                    <InputWithValidation
                      placeholder="₹10.00"
                      className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                      name="preTax"
                      value={item.preTax}
                      onChange={(e) =>
                        updateItem(item.id, "preTax", e.target.value)
                      }
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#222] mb-1">
                    CGST Amount
                  </label>
                  <InputWithValidation
                    placeholder="₹10.00"
                    className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                    name="cgstAmount"
                    value={item.cgstAmount}
                    onChange={(e) =>
                      updateItem(item.id, "cgstAmount", e.target.value)
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#222] mb-1">
                    SGST Amount
                  </label>
                  <InputWithValidation
                    placeholder="₹10.00"
                    className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                    name="sgstAmount"
                    value={item.sgstAmount}
                    onChange={(e) =>
                      updateItem(item.id, "sgstAmount", e.target.value)
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#222] mb-1">
                    UGST Amount
                  </label>
                  <InputWithValidation
                    placeholder="₹10.00"
                    className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                    name="ugstAmount"
                    value={item.ugstAmount}
                    onChange={(e) =>
                      updateItem(item.id, "ugstAmount", e.target.value)
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#222] mb-1">
                    IGST Amount
                  </label>
                  <InputWithValidation
                    placeholder="₹10.00"
                    className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                    name="igstAmount"
                    value={item.igstAmount}
                    onChange={(e) =>
                      updateItem(item.id, "igstAmount", e.target.value)
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#222] mb-1">
                    CESS Amount
                  </label>
                  <InputWithValidation
                    placeholder="₹10.00"
                    className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                    name="cessAmount"
                    value={item.cessAmount}
                    onChange={(e) =>
                      updateItem(item.id, "cessAmount", e.target.value)
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#222] mb-1">
                    CESS Non-Advol Amt
                  </label>
                  <InputWithValidation
                    placeholder="₹10.00"
                    className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                    name="cessNonAdvol"
                    value={item.cessNonAdvol}
                    onChange={(e) =>
                      updateItem(item.id, "cessNonAdvol", e.target.value)
                    }
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#222] mb-1">
                    STATE CESS Amount
                  </label>
                  <InputWithValidation
                    placeholder="₹10.00"
                    className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                    name="stateCessAmount"
                    value={item.stateCessAmount}
                    onChange={(e) =>
                      updateItem(item.id, "stateCessAmount", e.target.value)
                    }
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#222] mb-1">
                    State Cess Non-Advol Amt.
                  </label>
                  <InputWithValidation
                    placeholder="₹10.00"
                    className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                    name="stateCessNonAdvol"
                    value={item.stateCessNonAdvol}
                    onChange={(e) =>
                      updateItem(item.id, "stateCessNonAdvol", e.target.value)
                    }
                  />
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium text-[var(--color-bharat-connect)] mb-4">
                  Other Taxes
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#222] mb-1">
                      Tax Name
                    </label>
                    <InputWithValidation
                      placeholder="5.00%"
                      className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                      name="taxName"
                      value={item.taxName}
                      onChange={(e) =>
                        updateItem(item.id, "taxName", e.target.value)
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#222] mb-1">
                      Rate
                    </label>
                    <InputWithValidation
                      placeholder="₹10.00"
                      className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                      name="taxRate"
                      value={item.taxRate}
                      onChange={(e) =>
                        updateItem(item.id, "taxRate", e.target.value)
                      }
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-[#222] mb-1">
                      Amount
                    </label>
                    <InputWithValidation
                      placeholder="₹10.00"
                      className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                      name="taxAmount"
                      value={item.taxAmount}
                      onChange={(e) =>
                        updateItem(item.id, "taxAmount", e.target.value)
                      }
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#222] mb-1">
                  Sum of Other Amount
                </label>
                <div className="bg-[var(--color-bg-bharat-connect)] rounded-[9px] h-[48px] px-3 py-2 text-base text-[#222] flex items-center">
                  <IndianRupee className="h-4 w-4 mr-1" />{" "}
                  {sumOfOtherAmount(item)}
                </div>
              </div>
            </div>
          </CollapsibleContent>
        </div>
      </Collapsible>
    );
  };

  return (
    <div className="px-4 py-2 mt-20">
      <div className="space-y-6 mt-4">
        <div className="flex items-center justify-between">
          <div className="]"></div>
          <button
            onClick={addItem}
            className="text-[#09A0DC] underline text-lg"
          >
            + Add Item
          </button>
        </div>

        {items.map((item, index) => renderItemForm(item, index))}

        {/* Buttons */}
        <div className="flex z-4 p-4 mt-4 gap-4 fixed bottom-0 self-center bg-white border border-white justify-center w-[95%]">
          <Button
            variant="outline"
            className="w-full border border-[#e1e1e1] text-[#222] hover:bg-[#f3f3f3] rounded-[8px] h-12"
            onClick={() =>
              setItems([
                {
                  id: "",
                  orderLineRef: "",
                  productAsService: false,
                  serialNumber: "",
                  itemCode: "",
                  productDescription: "",
                  hsnCode: "",
                  barCode: "",
                  batchNumber: "",
                  expiryDate: undefined,
                  warrantyDate: undefined,
                  quantity: "",
                  freeQuantity: "",
                  units: "",
                  pricePerUnit: "",
                  totalAmount: "1000.00",
                  otherAmount: "",
                  discount: "",
                  preTax: "",
                  cgstAmount: "",
                  sgstAmount: "",
                  ugstAmount: "",
                  igstAmount: "",
                  cessAmount: "",
                  cessNonAdvol: "",
                  stateCessAmount: "",
                  stateCessNonAdvol: "",
                  taxName: "",
                  taxRate: "",
                  taxAmount: "",
                  sumOtherAmount: "0",
                },
              ])
            }
          >
            Clear All
          </Button>
          <Button
            className="w-full bg-[#09A0DC] hover:bg-[#0890c4] text-white rounded-[8px] h-12"
            onClick={handleNext}
          >
            {!purchaseInfo.isEdit ? "Save" : "Update"} & Proceed
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CombinedItemForm;
