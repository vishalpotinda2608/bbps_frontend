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
import BBPSNPSTFooter from "@/utils/BBPSNPSTFooter";
import { Input } from "../ui/input";
import {
  BAR_CODE_REGEX,
  BATCH_NUMBER,
  HSN_CODE_REGEX,
  ITEM_CODE_REGEX,
  LINE_OF_REF_REGEX,
  PROD_DESC_REGEX,
  PRODUCT_SERIAL_REGEX,
} from "@/constants/regex";
import { ValidateFieldParams } from "@/models/PurchaseOrder.model";
import { isValid } from "date-fns";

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
  expiryDate: string | undefined;
  warrantyDate: string | undefined;
  quantity: string;
  freeQuantity: string;
  units: string;
  assessmentAmount: string;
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

  const [items, setItems] = useState<ItemData[]>([]);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [openItems, setOpenItems] = useState<string[]>([]);
  const [unitsDrawer, setUnitsDrawer] = useState<{ [key: string]: boolean }>(
    {},
  );

  const [isFormValid, setIsFormValid] = useState(true);

  const [selected, setSelected] = useState<"ASSEMBLE" | "DISCOUNT">("ASSEMBLE");
  const [assembleAmount, setAssembleAmount] = useState("");
  const [discount, setDiscount] = useState("");

  const units = [
    { label: "Kilogram", value: "Kilogram" },
    { label: "Gram", value: "Gram" },
    { label: "Quintal", value: "Quintal" },
    { label: "Bundle", value: "Bundle" },
  ];

  useEffect(() => {
    const newItems: ItemData[] = [];
    const newOpenItems: string[] = [];

    if (purchaseInfo.purchaseOrder.itemLists.length > 0) {
      purchaseInfo.purchaseOrder.itemLists.forEach(
        (item: any, index: number) => {
          const itemId = item.id || `${index + 1}`;
          console.log(item.unit);
          const itemDetails: ItemData = {
            id: itemId,
            productAsService: item.isService == "NO" ? false : true,
            orderLineRef: item.orderLineReference || "",
            serialNumber: item.productSerialNumber || "",
            itemCode: item.itemCode || "",
            productDescription: item.productDescription || "",
            hsnCode: item.hsnCode || "",
            barCode: item.barCode || "",
            batchNumber: item.batchDetails?.batchNumber || "",
            expiryDate: item.batchDetails?.expiryDate || undefined,
            warrantyDate: item.batchDetails?.batchWarrantyDate || undefined,
            quantity: item.quantity || "",
            freeQuantity: item.freeQuantity || "",
            units: item.unit || "",
            assessmentAmount: item.assessmentAmount || "0.00",
            pricePerUnit: item.unitPrice || "",
            totalAmount: item.totalAmt || "",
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
            taxName: item.otherTaxes?.[0]?.name || "",
            taxRate: item.otherTaxes?.[0]?.rate || "",
            taxAmount: item.otherTaxes?.[0]?.amount || "",
            sumOtherAmount: "",
          };

          const additionalCharges = setItemValueDetails(
            item.itemValueDetails || [],
          );
          newItems.push({ ...itemDetails, ...additionalCharges });
          newOpenItems.push(itemId);
        },
      );
    } else {
      const defaultItem: ItemData = {
        id: "1",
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
        assessmentAmount: "0.00",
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
      };
      newItems.push(defaultItem);
      newOpenItems.push("1");
    }

    setItems(newItems);
    setOpenItems(newOpenItems);
  }, [purchaseInfo.purchaseOrder.itemLists]);

  const toggleItem = (itemId: string) => {
    setOpenItems((prev) =>
      prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId],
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
      assessmentAmount: "0.00",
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
    setUnitsDrawer((prev) => {
      const newDrawerState = { ...prev };
      delete newDrawerState[itemId];
      return newDrawerState;
    });
  };

  const getLabel = (
    val: string,
    optionsArray: { label: string; value: string }[],
  ) => {
    const found = optionsArray.find((opt) => opt.value === val);
    return found ? found.label : "Select Units";
  };

  const validateForm = () => {
    let isValid = true;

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

      if (!item.batchNumber.trim()) {
        setFieldError(`batchNumber_${item.id}`, "Batch Number is required");
        isValid = false;
      }

      if (!item.quantity) {
        setFieldError(`quantity_${item.id}`, "Quantity is required");
        isValid = false;
      }

      if (!item.units.trim()) {
        setFieldError(`units_${item.id}`, "Units is required");
        isValid = false;
      }

      if (!item.pricePerUnit) {
        setFieldError(`pricePerUnit_${item.id}`, "Price Per Unit is required");
        isValid = false;
      }

      if (item.hsnCode.length > 0 && !HSN_CODE_REGEX.test(item.hsnCode)) {
        setFieldError(`hsnCode_${item.id}`, "HSN Code must be 4 to 8 digits");
        isValid = false;
      }
    });

    return isValid;
  };

  const updateItem = (itemId: string, field: keyof ItemData, value: any) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, [field]: value } : item,
      ),
    );

    if (field === "itemCode" && value.trim())
      clearFieldError(`itemCode_${itemId}`);
    if (field === "quantity" && value.trim())
      clearFieldError(`quantity_${itemId}`);
    if (field === "units" && value.trim()) {
      clearFieldError(`units_${itemId}`);
    }

    if (field === "batchNumber" && value.trim()) {
      clearFieldError(`batchNumber_${itemId}`);
    }
    if (field === "pricePerUnit" && value.trim())
      clearFieldError(`pricePerUnit_${itemId}`);
  };

  const setItemValueDetails = (items: any[] = []) => {
    const typeMap = {
      DISCOUNT: "discount",
      PRETAXVAL: "preTax",
      CGSTAMT: "cgstAmount",
      SGSTAMT: "sgstAmount",
      UGSTAMT: "ugstAmount",
      IGSTAMT: "igstAmount",
      CESAMT: "cessAmount",
      CESNONADVLAMT: "cessNonAdvol",
      STATECESAMT: "stateCessAmount",
      STATECESNONADVLAMT: "stateCessNonAdvol",
    };

    const output: Partial<ItemData> = {};

    items.forEach(({ type, value }) => {
      const key = typeMap[type as keyof typeof typeMap];
      if (key) {
        output[key as keyof any] = value?.toString() || "";
      }
    });

    return output;
  };

  const sumOfOtherAmount = (item: ItemData) => {
    const totalTax =
      parseFloat(item.cgstAmount || "0") +
      parseFloat(item.sgstAmount || "0") +
      parseFloat(item.ugstAmount || "0") +
      parseFloat(item.igstAmount || "0") +
      parseFloat(item.cessAmount || "0") +
      parseFloat(item.cessNonAdvol || "0") +
      parseFloat(item.stateCessAmount || "0") +
      parseFloat(item.stateCessNonAdvol || "0") +
      parseFloat(item.taxAmount || "0");

    const preTaxAmount = parseFloat(item.preTax || "0");

    return (preTaxAmount + totalTax).toFixed(2);
  };

  const handleNext = () => {
    if (validateForm() || !isFormValid) {
      dispatch(updateItemsDetails(items));
      setActiveStep(activeStep + 1);
    } else {
      dispatch(
        updateErrorDetails({
          title: "Validation Error",
          displayError: "Please fill in all required fields.",
          success: false,
        }),
      );
    }
  };

  const validateField = ({
    value,
    regex,
    fieldKey,
    errorMessage,
    required = false,
  }: ValidateFieldParams) => {
    if (!value) {
      if (required) {
        setFieldError(fieldKey, "This field is required");
      } else {
        clearFieldError(fieldKey);
      }
      return;
    }

    if (!regex.test(value)) {
      setFieldError(fieldKey, errorMessage);
      setIsFormValid(true);
    } else {
      clearFieldError(fieldKey);
      setIsFormValid(false);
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
                <h3 className="text-md font-semibold text-[var(--color-bharat-connect)] border-b pb-2">
                  Item Details
                </h3>
                {/* Product as a Service */}
                <div className="flex items-center space-x-2 pb-2">
                  <Checkbox
                    id={`productAsService_${item.id}`}
                    checked={item.productAsService}
                    onCheckedChange={(checked) => {
                      const isChecked = checked === true;
                      updateItem(item.id, "productAsService", isChecked);
                    }}
                  />
                  <label
                    htmlFor={`productAsService_${item.id}`}
                    className="text-sm font-medium"
                  >
                    Product as a Service
                    <span className="text-[#ea384c]">*</span>
                  </label>
                </div>
                <div>
                  <label className="block text-base font-medium text-[#222] mb-2">
                    Order Line Reference
                  </label>
                  <InputWithValidation
                    placeholder="Enter Order Line Reference"
                    className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                    value={item.orderLineRef}
                    onChange={(e) => {
                      const value = e.target.value;
                      updateItem(item.id, "orderLineRef", value);
                      validateField({
                        value,
                        regex: LINE_OF_REF_REGEX,
                        fieldKey: `orderLineRef_${item.id}`,
                        errorMessage: "Order Line Reference must be 1 to 50",
                        required: false,
                      });
                    }}
                    error={formErrors[`orderLineRef_${item.id}`]}
                    minLength={1}
                    maxLength={50}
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
                    onChange={(e) => {
                      const value = e.target.value;
                      updateItem(item.id, "serialNumber", value);
                      validateField({
                        value,
                        regex: PRODUCT_SERIAL_REGEX,
                        fieldKey: `serialNumber_${item.id}`,
                        errorMessage: "Product Serial Number must be 1 to 20",
                        required: false,
                      });
                    }}
                    error={formErrors[`serialNumber_${item.id}`]}
                    minLength={1}
                    maxLength={20}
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
                    onChange={(e) => {
                      const value = e.target.value;
                      updateItem(item.id, "itemCode", value);
                      validateField({
                        value,
                        regex: ITEM_CODE_REGEX,
                        fieldKey: `itemCode_${item.id}`,
                        errorMessage: "Item code must be 1 to 35",
                        required: true,
                      });
                    }}
                    error={formErrors[`itemCode_${item.id}`]}
                    minLength={1}
                    maxLength={35}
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
                    onChange={(e) => {
                      const value = e.target.value;
                      updateItem(item.id, "productDescription", value);
                      validateField({
                        value,
                        regex: PROD_DESC_REGEX,
                        fieldKey: `productDescription_${item.id}`,
                        errorMessage: "Item code must be 1 to 256",
                        required: false,
                      });
                    }}
                    error={formErrors[`productDescription_${item.id}`]}
                    minLength={1}
                    maxLength={256}
                  />
                </div>

                <div>
                  <label className="block text-base font-medium text-[#222] mb-2">
                    HSN Code
                  </label>
                  <InputWithValidation
                    placeholder="Enter HSN Code"
                    className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                    value={item.hsnCode}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, "");
                      updateItem(item.id, "hsnCode", value);
                      validateField({
                        value,
                        regex: HSN_CODE_REGEX,
                        fieldKey: `hsnCode_${item.id}`,
                        errorMessage: "HSN Code must be 4 to 8 digits",
                        required: false,
                      });
                    }}
                    error={formErrors[`hsnCode_${item.id}`]}
                    minLength={4}
                    maxLength={8}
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
                    onChange={(e) => {
                      const value = e.target.value;
                      updateItem(item.id, "barCode", value);
                      validateField({
                        value,
                        regex: BAR_CODE_REGEX,
                        fieldKey: `barCode_${item.id}`,
                        errorMessage: "Bar code must be 3 to 30 digits",
                        required: false,
                      });
                    }}
                    error={formErrors[`barCode_${item.id}`]}
                    minLength={3}
                    maxLength={30}
                  />
                </div>

                {/* Batch Details */}
                <div>
                  <h4 className="text-lg font-medium text-[var(--color-bharat-connect)] mb-4">
                    Batch Details
                  </h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-base font-medium text-[#222] mb-2">
                        Batch Number<span className="text-[#ea384c]">*</span>
                      </label>
                      <InputWithValidation
                        placeholder="Enter Batch Number"
                        className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                        value={item.batchNumber}
                        onChange={(e) => {
                          const value = e.target.value;
                          updateItem(item.id, "batchNumber", value);
                          validateField({
                            value,
                            regex: BATCH_NUMBER,
                            fieldKey: `batchNumber_${item.id}`,
                            errorMessage: "Batch Number must be 3 to 20 digits",
                            required: false,
                          });
                        }}
                        error={formErrors[`batchNumber_${item.id}`]}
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
                              !item.expiryDate && "text-[#8E9196]",
                            )}
                          >
                            {item.expiryDate || "Select Expiry Date"}
                            <CalendarIcon className="ml-auto h-4 w-4 text-[#09A0DC]" />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent
                          className="w-auto p-0 border-none"
                          align="start"
                        >
                          <Calendar
                            mode="single"
                            selected={
                              item.expiryDate
                                ? new Date(item.expiryDate)
                                : undefined
                            }
                            onSelect={(date) => {
                              const newDate = date
                                ? new Date(date).toLocaleDateString()
                                : undefined;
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
                              !item.warrantyDate && "text-[#8E9196]",
                            )}
                          >
                            {item.warrantyDate || "Select Warranty Date"}
                            <CalendarIcon className="ml-auto h-4 w-4 text-[#09A0DC]" />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent
                          className="w-auto p-0 border-none"
                          align="start"
                        >
                          <Calendar
                            mode="single"
                            selected={
                              item.warrantyDate
                                ? new Date(item.warrantyDate)
                                : undefined
                            }
                            onSelect={(date) => {
                              const newDate = date
                                ? new Date(date).toLocaleDateString()
                                : undefined;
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

                <div>
                  <label className="block text-sm font-medium text-[#222] mb-1">
                    Quantity<span className="text-red-500">*</span>
                  </label>
                  <InputWithValidation
                    value={item.quantity}
                    className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                    placeholder="Enter Quantity"
                    onChange={(e) => {
                      const val = e.target.value;
                      if (/^\d*\.?\d*$/.test(val)) {
                        const totalAmount =
                          parseFloat(e.target.value || "0") *
                          parseFloat(item.pricePerUnit || "0");
                        updateItem(item.id, "quantity", e.target.value);
                        updateItem(
                          item.id,
                          "totalAmount",
                          totalAmount.toFixed(2),
                        );
                      }
                    }}
                    error={formErrors[`quantity_${item.id}`]}
                    minLength={0}
                    maxLength={9999999999.999}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#222] mb-1">
                    Free Quantity (Optional)
                  </label>
                  <InputWithValidation
                    value={item.freeQuantity}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (/^\d*\.?\d*$/.test(val)) {
                        updateItem(item.id, "freeQuantity", e.target.value);
                      }
                    }}
                    className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                    placeholder="Enter Quantity"
                    minLength={0}
                    maxLength={9999999999.999}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#222] mb-1">
                    Unit<span className="text-red-500">*</span>
                  </label>
                  <Drawer
                    open={unitsDrawer[item.id] || false}
                    onOpenChange={(isOpen) =>
                      setUnitsDrawer((prev) => ({ ...prev, [item.id]: isOpen }))
                    }
                  >
                    <DrawerTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "bg-[#F3F3F3] w-full rounded-[9px] text-[#222] text-base border-none px-3 py-3 h-[48px] flex justify-between items-center",
                          !item.units && "text-[#8E9196]",
                        )}
                      >
                        <span>{getLabel(item.units, units)}</span>
                        <DownCaretIcon />
                      </Button>
                    </DrawerTrigger>
                    <DrawerContent className="max-h-[90vh] pb-4 bg-[#fff]">
                      <div className="pt-4 px-4">
                        <h3 className="text-lg text-[#222] font-semibold">
                          Units
                        </h3>
                      </div>
                      <div className="flex flex-col divide-y max-h-[70vh] overflow-y-auto mt-4">
                        {units.map((option) => (
                          <DrawerClose asChild key={option.value}>
                            <Button
                              variant="ghost"
                              className="w-full text-left px-5 py-3 text-base text-[#222] bg-transparent hover:bg-[#f3f3f3] flex items-center justify-between"
                              onClick={() => {
                                updateItem(item.id, "units", option.value);
                                clearFieldError(`units_${item.id}`);
                                setUnitsDrawer((prev) => ({
                                  ...prev,
                                  [item.id]: false,
                                }));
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
                            </Button>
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
                      const val = e.target.value;
                      if (/^\d*\.?\d*$/.test(val)) {
                        const totalAmount =
                          parseFloat(e.target.value || "0") *
                          parseFloat(item.quantity || "0");
                        updateItem(item.id, "pricePerUnit", e.target.value);
                        updateItem(
                          item.id,
                          "totalAmount",
                          totalAmount.toFixed(2),
                        );
                      }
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
                    {item.totalAmount || "0.00"}
                  </div>
                </div>
              </div>

              {/* Other Amount */}
              <div className="w-full max-w-sm">
                {/* Title */}
                <h3 className="text-lg font-medium text-[var(--color-bharat-connect)] mb-4">
                  Other Amount
                </h3>

                {/* Radio Buttons */}
                <div className="space-y-2 mb-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="otherAmount"
                      checked={selected === "ASSEMBLE"}
                      onChange={() => setSelected("ASSEMBLE")}
                      className="accent-[#0e7077]"
                    />
                    <span className="text-sm text-[#222]">Assemble Amount</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="otherAmount"
                      checked={selected === "DISCOUNT"}
                      onChange={() => setSelected("DISCOUNT")}
                      className="accent-[#0e7077]"
                    />
                    <span className="text-sm text-[#222]">Discount</span>
                  </label>
                </div>

                {/* Assemble Amount Input */}
                {selected === "ASSEMBLE" && (
                  <div>
                    <label className="block text-sm font-medium text-[#222] mb-1">
                      Assemble Amount
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8E9196]">
                        ₹
                      </span>
                      <InputWithValidation
                        placeholder="Enter Assemble Amount"
                        className="bg-[#F3F3F3] text-[#222] pl-8 text-base border-none placeholder:text-[#8E9196]"
                        name="assessmentAmount"
                        value={item.assessmentAmount}
                        onChange={(e) => {
                          const val = e.target.value;
                          if (/^\d*\.?\d*$/.test(val)) {
                            updateItem(
                              item.id,
                              "assessmentAmount",
                              e.target.value,
                            );
                          }
                        }}
                      />
                    </div>
                  </div>
                )}

                {/* Discount Input */}
                {selected === "DISCOUNT" && (
                  <div>
                    <label className="block text-sm font-medium text-[#222] mb-1">
                      Discount (%)
                    </label>
                    <InputWithValidation
                      placeholder="10%"
                      className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                      name="discount"
                      value={item.discount}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (/^(100(\.0*)?|[0-9]{1,2}(\.\d*)?)?$/.test(val)) {
                          updateItem(item.id, "discount", val);
                        }
                      }}
                    />
                  </div>
                )}
              </div>

              {/* Additional Details */}
              <div>
                <h3 className="text-lg font-medium text-[var(--color-bharat-connect)] mb-4">
                  Other Taxes
                </h3>
                <div className="grid grid-cols-1 gap-4">
                  {/* <div>
                    <label className="block text-sm font-medium text-[#222] mb-1">
                      Discount(%)
                    </label>
                    <InputWithValidation
                      placeholder="10%"
                      className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                      name="discount"
                      value={item.discount}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (/^\d*\.?\d*$/.test(val)) {
                          updateItem(item.id, "discount", e.target.value);
                        }
                      }}
                    />
                  </div> */}
                  <div>
                    <label className="block text-sm font-medium text-[#222] mb-1">
                      Pre-Tax
                    </label>
                    <InputWithValidation
                      placeholder="₹10.00"
                      className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                      name="preTax"
                      value={item.preTax}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (/^\d*\.?\d*$/.test(val)) {
                          updateItem(item.id, "preTax", e.target.value);
                        }
                      }}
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
                    onChange={(e) => {
                      const val = e.target.value;
                      if (/^\d*\.?\d*$/.test(val)) {
                        updateItem(item.id, "cgstAmount", e.target.value);
                      }
                    }}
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
                    onChange={(e) => {
                      const val = e.target.value;
                      if (/^\d*\.?\d*$/.test(val)) {
                        updateItem(item.id, "sgstAmount", e.target.value);
                      }
                    }}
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
                    onChange={(e) => {
                      const val = e.target.value;
                      if (/^\d*\.?\d*$/.test(val)) {
                        updateItem(item.id, "ugstAmount", e.target.value);
                      }
                    }}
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
                    onChange={(e) => {
                      const val = e.target.value;
                      if (/^\d*\.?\d*$/.test(val)) {
                        updateItem(item.id, "igstAmount", e.target.value);
                      }
                    }}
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
                    onChange={(e) => {
                      const val = e.target.value;
                      if (/^\d*\.?\d*$/.test(val)) {
                        updateItem(item.id, "cessAmount", e.target.value);
                      }
                    }}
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
                    onChange={(e) => {
                      const val = e.target.value;
                      if (/^\d*\.?\d*$/.test(val)) {
                        updateItem(item.id, "cessNonAdvol", e.target.value);
                      }
                    }}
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
                    onChange={(e) => {
                      const val = e.target.value;
                      if (/^\d*\.?\d*$/.test(val)) {
                        updateItem(item.id, "stateCessAmount", e.target.value);
                      }
                    }}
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
                    onChange={(e) => {
                      const val = e.target.value;
                      if (/^\d*\.?\d*$/.test(val)) {
                        updateItem(
                          item.id,
                          "stateCessNonAdvol",
                          e.target.value,
                        );
                      }
                    }}
                  />
                </div>
              </div>

              <div>
                {/* <h3 className="text-lg font-medium text-[var(--color-bharat-connect)] mb-4">
                  Other Taxes
                </h3> */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#222] mb-1">
                      Other Tax Title
                    </label>
                    <InputWithValidation
                      placeholder="Tax Name"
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
                      placeholder="Rate"
                      className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
                      name="taxRate"
                      value={item.taxRate}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (/^\d*\.?\d*$/.test(val)) {
                          updateItem(item.id, "taxRate", e.target.value);
                        }
                      }}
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
                      onChange={(e) => {
                        const val = e.target.value;
                        if (/^\d*\.?\d*$/.test(val)) {
                          updateItem(item.id, "taxAmount", e.target.value);
                        }
                      }}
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
    <div className="flex flex-col gap-5 bg-[#fff] p-6 flex-1 mx-4 rounded-[10px]  mt-28 mb-[150px]">
      <div className="space-y-6 mt-4">
        <div className="flex items-center justify-between">
          <div className=""></div>
          <button
            onClick={addItem}
            className="text-[#09A0DC] underline text-lg"
          >
            + Add Item
          </button>
        </div>

        {items.map((item, index) => renderItemForm(item, index))}

        {/* Buttons */}
        <div className="flex  fixed bottom-[45px] left-0 gap-4 px-5 py-4 self-center bg-[#79D0B7] justify-center w-full">
          <Button
            variant="outline"
            className="flex-1 text-[#0E7077] border-[#0E7077] bg-transparent"
            onClick={() =>
              setItems([
                {
                  id: "1",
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
                  assessmentAmount: "0.00",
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
                },
              ])
            }
          >
            Clear All
          </Button>
          <Button
            className="flex-1 bg-[#0E7077] hover:bg-[#0E7077] text-white font-semibold"
            onClick={handleNext}
          >
            {!purchaseInfo.isEdit ? "Save" : "Update"} & Proceed
          </Button>
        </div>
        <BBPSNPSTFooter />
      </div>
    </div>
  );
};

export default CombinedItemForm;
