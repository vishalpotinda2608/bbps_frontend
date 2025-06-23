import { useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

import { useEffect, useState } from "react";
import DownCaretIcon from "../ui/down-caret";
import { SquareChevronUp, SquareChevronDown } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../../components/ui/sheet";
import { Input } from "../ui/input";
import { updateSupplierDetails } from "@/store/slices/purchaseOrderSlice";
import { purchaseOrderService } from "@/services";
const ReviewPO = ({
  activeStep,
  setActiveStep,
  onSubmitEvent,
  isCompleted,
}: {
  activeStep: number;
  setActiveStep: (step: number) => void;
  onSubmitEvent: () => void;
  isCompleted;
}) => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isSheetPOOpen, setIsSheetPOOpen] = useState(false);
  const [supplierDetails, setsupplierDetails] = useState(null);

  const purchaseInfo = useAppSelector(
    (state) => state.purchaseOrder.purchaseOrder
  );

  const [searchTerm, setSearchTerm] = useState("");

  const supplierData = [
    {
      b2bId: "B2B1001",
      gstin: "27AACCG1234F1Z2",
      legalName: "Ace Industrial Solutions Pvt Ltd",
      tradeName: "Ace Solutions",
      stateCode: "27",
      address: {
        type: "Head Office",
        addressLine1: "Plot No. 21, Sector 10",
        addressLine2: "MIDC Industrial Area",
        city: "Navi Mumbai",
        state: "Maharashtra",
        country: "India",
        pincode: "400701",
      },
      contactNumber: {
        type: "Mobile",
        countryCode: "+91",
        phoneNumber: "9876543210",
      },
      email: "info@acesolutions.in",
    },
    {
      b2bId: "B2B1002",
      gstin: "29AAACD4321E1Z9",
      legalName: "Bright Tools Ltd",
      tradeName: "Bright Tools",
      stateCode: "29",
      address: {
        type: "Branch",
        addressLine1: "12/1 Industrial Layout",
        addressLine2: "Whitefield",
        city: "Bangalore",
        state: "Karnataka",
        country: "India",
        pincode: "560066",
      },
      contactNumber: {
        type: "Landline",
        countryCode: "+91",
        phoneNumber: "08012345678",
      },
      email: "sales@brighttools.com",
    },
    {
      b2bId: "B2B1001",
      gstin: "27AACCG1234F1Z2",
      legalName: "Ace Industrial Solutions Pvt Ltd",
      tradeName: "Ace Solutions",
      stateCode: "27",
      address: {
        type: "Head Office",
        addressLine1: "Plot No. 21, Sector 10",
        addressLine2: "MIDC Industrial Area",
        city: "Navi Mumbai",
        state: "Maharashtra",
        country: "India",
        pincode: "400701",
      },
      contactNumber: {
        type: "Mobile",
        countryCode: "+91",
        phoneNumber: "9876543210",
      },
      email: "info@acesolutions.in",
    },
    {
      b2bId: "B2B1002",
      gstin: "29AAACD4321E1Z9",
      legalName: "Bright Tools Ltd",
      tradeName: "Bright Tools",
      stateCode: "29",
      address: {
        type: "Branch",
        addressLine1: "12/1 Industrial Layout",
        addressLine2: "Whitefield",
        city: "Bangalore",
        state: "Karnataka",
        country: "India",
        pincode: "560066",
      },
      contactNumber: {
        type: "Landline",
        countryCode: "+91",
        phoneNumber: "08012345678",
      },
      email: "sales@brighttools.com",
    },
    {
      b2bId: "B2B1001",
      gstin: "27AACCG1234F1Z2",
      legalName: "Ace Industrial Solutions Pvt Ltd",
      tradeName: "Ace Solutions",
      stateCode: "27",
      address: {
        type: "Head Office",
        addressLine1: "Plot No. 21, Sector 10",
        addressLine2: "MIDC Industrial Area",
        city: "Navi Mumbai",
        state: "Maharashtra",
        country: "India",
        pincode: "400701",
      },
      contactNumber: {
        type: "Mobile",
        countryCode: "+91",
        phoneNumber: "9876543210",
      },
      email: "info@acesolutions.in",
    },
    {
      b2bId: "B2B1002",
      gstin: "29AAACD4321E1Z9",
      legalName: "Bright Tools Ltd",
      tradeName: "Bright Tools",
      stateCode: "29",
      address: {
        type: "Branch",
        addressLine1: "12/1 Industrial Layout",
        addressLine2: "Whitefield",
        city: "Bangalore",
        state: "Karnataka",
        country: "India",
        pincode: "560066",
      },
      contactNumber: {
        type: "Landline",
        countryCode: "+91",
        phoneNumber: "08012345678",
      },
      email: "sales@brighttools.com",
    },
    {
      b2bId: "B2B1001",
      gstin: "27AACCG1234F1Z2",
      legalName: "Ace Industrial Solutions Pvt Ltd",
      tradeName: "Ace Solutions",
      stateCode: "27",
      address: {
        type: "Head Office",
        addressLine1: "Plot No. 21, Sector 10",
        addressLine2: "MIDC Industrial Area",
        city: "Navi Mumbai",
        state: "Maharashtra",
        country: "India",
        pincode: "400701",
      },
      contactNumber: {
        type: "Mobile",
        countryCode: "+91",
        phoneNumber: "9876543210",
      },
      email: "info@acesolutions.in",
    },
    {
      b2bId: "B2B1002",
      gstin: "29AAACD4321E1Z9",
      legalName: "Bright Tools Ltd",
      tradeName: "Bright Tools",
      stateCode: "29",
      address: {
        type: "Branch",
        addressLine1: "12/1 Industrial Layout",
        addressLine2: "Whitefield",
        city: "Bangalore",
        state: "Karnataka",
        country: "India",
        pincode: "560066",
      },
      contactNumber: {
        type: "Landline",
        countryCode: "+91",
        phoneNumber: "08012345678",
      },
      email: "sales@brighttools.com",
    },
    {
      b2bId: "B2B1001",
      gstin: "27AACCG1234F1Z2",
      legalName: "Ace Industrial Solutions Pvt Ltd",
      tradeName: "Ace Solutions",
      stateCode: "27",
      address: {
        type: "Head Office",
        addressLine1: "Plot No. 21, Sector 10",
        addressLine2: "MIDC Industrial Area",
        city: "Navi Mumbai",
        state: "Maharashtra",
        country: "India",
        pincode: "400701",
      },
      contactNumber: {
        type: "Mobile",
        countryCode: "+91",
        phoneNumber: "9876543210",
      },
      email: "info@acesolutions.in",
    },
    {
      b2bId: "B2B1002",
      gstin: "29AAACD4321E1Z9",
      legalName: "Bright Tools Ltd",
      tradeName: "Bright Tools",
      stateCode: "29",
      address: {
        type: "Branch",
        addressLine1: "12/1 Industrial Layout",
        addressLine2: "Whitefield",
        city: "Bangalore",
        state: "Karnataka",
        country: "India",
        pincode: "560066",
      },
      contactNumber: {
        type: "Landline",
        countryCode: "+91",
        phoneNumber: "08012345678",
      },
      email: "sales@brighttools.com",
    },
    {
      b2bId: "B2B1001",
      gstin: "27AACCG1234F1Z2",
      legalName: "Ace Industrial Solutions Pvt Ltd",
      tradeName: "Ace Solutions",
      stateCode: "27",
      address: {
        type: "Head Office",
        addressLine1: "Plot No. 21, Sector 10",
        addressLine2: "MIDC Industrial Area",
        city: "Navi Mumbai",
        state: "Maharashtra",
        country: "India",
        pincode: "400701",
      },
      contactNumber: {
        type: "Mobile",
        countryCode: "+91",
        phoneNumber: "9876543210",
      },
      email: "info@acesolutions.in",
    },
    {
      b2bId: "B2B1002",
      gstin: "29AAACD4321E1Z9",
      legalName: "Bright Tools Ltd",
      tradeName: "Bright Tools",
      stateCode: "29",
      address: {
        type: "Branch",
        addressLine1: "12/1 Industrial Layout",
        addressLine2: "Whitefield",
        city: "Bangalore",
        state: "Karnataka",
        country: "India",
        pincode: "560066",
      },
      contactNumber: {
        type: "Landline",
        countryCode: "+91",
        phoneNumber: "08012345678",
      },
      email: "sales@brighttools.com",
    },
  ];

  const filteredSuppliers = supplierData.filter((supplier) =>
    supplier.legalName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const onSubmitHandler = () => {
    dispatch(
      updateErrorDetails({
        title: "Success",
        displayError: "PO to Supplier sent successfully",
        success: true,
      })
    );

    console.log(purchaseInfo);
    // navigate("/po-history");
  };

  const sumOfOtherAmount = (item, otherAmount) => {
    const excludeTypes = ["DISCOUNT", "PRETAXVAL"];
    const totalTax = item.itemValueDetails.reduce((sum, item) => {
      if (!excludeTypes.includes(item.type)) {
        return sum + item.value;
      }
      return sum;
    }, 0);

    const discount = item.itemValueDetails.find(
      (item) => item.type == "DISCOUNT"
    ).value;
    const preTax = item.itemValueDetails.find(
      (item) => item.type == "PRETAXVAL"
    ).value;
    console.log(totalTax, discount, preTax);
    return (
      preTax +
      totalTax +
      parseFloat(otherAmount) -
      ((preTax + totalTax + parseFloat(otherAmount)) * discount) / 100
    );
  };

  const SupplierList = () => {
    const [Selected, setSelected] = useState(null);
    return (
      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <SheetTrigger asChild>
          <Button
            className="w-full bg-[#09A0DC] hover:bg-[#0890c4] text-white rounded-[8px] h-12"
            onClick={() => onSubmitHandler()}
          >
            Send PO to Supplier
          </Button>
        </SheetTrigger>
        <SheetContent side="bottom" className="h-[70vh] rounded-t-[16px] p-4">
          <SheetHeader>
            <SheetTitle className="text-left font-semibold text-gray-700">
              Select Supplier
            </SheetTitle>
          </SheetHeader>

          {/* 🔍 Search Input */}
          <div className="mt-4">
            <Input
              placeholder="Search supplier..."
              value={searchTerm}
              type={"search"}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#f3f3f3] rounded-lg px-4 py-2"
            />
          </div>

          {/* 📋 Supplier List */}
          <div className="mt-4 space-y-3 max-h-[45vh] overflow-y-auto pr-1">
            {filteredSuppliers.length === 0 ? (
              <p className="text-sm text-gray-500">No suppliers found.</p>
            ) : (
              filteredSuppliers.map((supplier, index) => (
                <div
                  key={index}
                  onClick={() => {
                    setSelected(index);
                    setsupplierDetails(supplier);
                  }}
                  className={`p-3 cursor-pointer border rounded-lg transition-all ${
                    index === Selected
                      ? "border-[#09A0DC] bg-blue-50 shadow"
                      : "border-gray-200 hover:border-blue-300"
                  }`}
                >
                  <div>
                    <p className="font-medium text-gray-800">
                      {supplier.legalName}
                    </p>
                    <p className="text-sm text-gray-500">
                      {supplier.tradeName}
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-gray-800">
                      {supplier.address.state}
                    </p>
                    <p className="text-sm text-gray-500">
                      {supplier.address.pincode}
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <p>📞 {supplier.contactNumber.phoneNumber}</p>
                    <p>📧 {supplier.email}</p>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="flex float-right mt-4">
            <Button
              disabled={false}
              variant="outline"
              className="border-[#09A0DC] text-[#09A0DC] hover:bg-blue-50"
              onClick={() => {
                setIsSheetOpen(false);
                setIsSheetPOOpen(true);
                dispatch(updateSupplierDetails(supplierDetails));
              }}
            >
              Continue
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    );
  };

  const SupplierSendPO = () => {
    return (
      <Sheet open={isSheetPOOpen} onOpenChange={setIsSheetPOOpen}>
        <SheetTrigger asChild></SheetTrigger>
        <SheetContent side="bottom" className="rounded-t-[16px] p-4">
          <SheetHeader className="text-center pb-4">
            <SheetTitle className="text-left font-medium text-gray-700">
              Send PO to supplier?
            </SheetTitle>
          </SheetHeader>
          <div className="flex flex-row gap-3 pb-6">
            <Button
              variant="outline"
              className="bg-gray-200 text-[#979797] border-[#979797] hover:bg-gray-300  rounded-[12px] h-12 w-full"
            >
              Cancel
            </Button>
            <Button
              onClick={onSendPOHandler}
              className="bg-[#09A0DC] text-white hover:bg-[#09A0DC]/90 rounded-[12px] h-12 w-full"
            >
              Confirm
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    );
  };

  const onSendPOHandler = () => {
    onSubmitEvent();
  };

  useEffect(() => {
    if (isCompleted) {
      setIsSheetPOOpen(false);
    }
  }, [isCompleted]);

  return (
    <div className="flex flex-col p-4 space-y-4 mt-20">
      {/* Purchase Information */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-medium text-[var(--color-bharat-connect)]">
            Purchase Information
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">PO Number</p>
            <p className="font-medium">{purchaseInfo.buyerPONumber}</p>
          </div>
          {/* <div>
            <p className="text-sm text-gray-600">Product as a Service</p>
            <p className="font-medium">YES</p>
          </div> */}
          <div>
            <p className="text-sm text-gray-600">Order Date</p>
            <p className="font-medium">{purchaseInfo.orderDate}</p>
          </div>
        </div>
      </div>

      {/* Place of Supply */}
      <div className="">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Delivery Date</p>
            <p className="font-medium">{purchaseInfo.deliveryDate}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Place of Supply</p>
            <p className="font-medium">
              {purchaseInfo.buyerDetails.placeOfSupply}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Address Type</p>
            <p className="font-medium">
              {purchaseInfo.addressDetails[0].address.type || " -"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Address Line 1</p>
            <p className="font-medium">
              {purchaseInfo.addressDetails[0].address.addressLine1 || " -"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Address Line 2</p>
            <p className="font-medium">
              {purchaseInfo.addressDetails[0].address.addressLine2 || " -"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">City</p>
            <p className="font-medium">
              {purchaseInfo.addressDetails[0].address.city || " -"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">State</p>
            <p className="font-medium">
              {purchaseInfo.addressDetails[0].address.state || " -"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Country</p>
            <p className="font-medium">
              {purchaseInfo.addressDetails[0].address.country || " -"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">PIN Code</p>
            <p className="font-medium">
              {purchaseInfo.addressDetails[0].address.pincode || " -"}
            </p>
          </div>
        </div>
      </div>

      {/* Item Details */}
      <h3 className=" text-lg font-medium mb-2 text-[var(--color-bharat-connect)]">
        Item Details
      </h3>
      {purchaseInfo.itemLists.map((item, index) => {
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
                    <p className="font-medium">{item.itemCode || " -"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Description</p>
                    <p className="font-medium">
                      {item.productDescription || " -"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">HSN Code</p>
                    <p className="font-medium">{item.hsnCode || " -"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Bar Code</p>
                    <p className="font-medium">{item.barCode || " -"}</p>
                  </div>
                </div>

                {/* Batch Details-1 */}
                <div className="">
                  <h3 className=" text-md font-medium mb-2 text-[var(--color-bharat-connect)]">
                    Batch Details
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Batch Number</p>
                      <p className="font-medium">
                        {item.batchDetails.batchNumber || "-"}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Expiry Date</p>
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
                      <p className="text-sm text-gray-600">Quantity</p>
                      <p className="font-medium">{item.quantity || " -"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Free Quantity</p>
                      <p className="font-medium">{item.freeQuantity || " -"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Units</p>
                      <p className="font-medium">{item.unit || " -"}</p>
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
                      <p className="text-sm text-gray-600">Price Per Unit</p>
                      <p className="font-medium">₹ {item.unitPrice || "0"}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Total Amount</p>
                      <p className="font-medium">₹ {item.totalAmt || "0"}</p>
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
                              <p className="text-sm text-gray-600">Discount</p>
                              <p className="font-medium">
                                {" "}
                                {additional.value} %
                              </p>
                            </div>
                          )}
                          {additional.type == "PRETAXVAL" && (
                            <div>
                              <p className="text-sm text-gray-600">Pre-Tax</p>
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
                          {additional.type == "STATECESNONADVLAMT" && (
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
                      <p className="text-sm text-gray-600">Tax Name</p>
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
                        ₹ {sumOfOtherAmount(item, item.otherTaxes[0].amount)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CollapsibleContent>
          </Collapsible>
        );
      })}

      {/* Other Details */}
      <div className="">
        <h3 className=" text-lg font-medium mb-2 text-[var(--color-bharat-connect)]">
          Other Details
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Term Description</p>
            <p className="font-medium">
              {purchaseInfo.poInfos[0].detailType || "-"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Tax Description</p>
            <p className="font-medium">
              {purchaseInfo.poInfos[0].detailValue || "-"}{" "}
            </p>
          </div>
        </div>
      </div>

      {/* Payment Milestone */}
      <div className="">
        <h3 className=" text-lg font-medium mb-2 text-[var(--color-bharat-connect)]">
          Payment Milestone
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Payment Date</p>
            <p className="font-medium">
              {purchaseInfo.paymentMilestones[0].milestoneDate || "-"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Due Amount</p>
            <p className="font-medium">
              ₹ {purchaseInfo.paymentMilestones[0].dueAmount || 0}
            </p>
          </div>
        </div>
      </div>

      {/* Shipping Terms */}
      <div className="">
        <h3 className=" text-lg font-medium mb-2 text-[var(--color-bharat-connect)]">
          Shipping Terms
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Description</p>
            <p className="font-medium">
              {purchaseInfo.shippingTermsDetails.terms || "-"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Bearing Party</p>
            <p className="font-medium">
              {purchaseInfo.shippingTermsDetails.bearingParty || "-"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Charges</p>
            <p className="font-medium">
              ₹ {purchaseInfo.shippingTermsDetails.charges || 0}
            </p>
          </div>
        </div>
      </div>

      {/* Contract Reference Details */}
      <div className="">
        <h3 className=" text-lg font-medium mb-2 text-[var(--color-bharat-connect)]">
          Contract Reference Details
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600">Receipt Advice No.</p>
            <p className="font-medium">
              {purchaseInfo.contractReferenceDetails[0].receiptAdviceNo || "-"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Receipt Advice Date</p>
            <p className="font-medium">
              {purchaseInfo.contractReferenceDetails[0].receiptAdviceDate ||
                "-"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Batch Reference No.</p>
            <p className="font-medium">
              {purchaseInfo.contractReferenceDetails[0].batchReferenceNo || "-"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Contact Reference No.</p>
            <p className="font-medium">
              {purchaseInfo.contractReferenceDetails[0].contractReferenceNo ||
                "-"}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Other Reference No.</p>
            <p className="font-medium">
              {purchaseInfo.contractReferenceDetails[0].extraReferenceNo || 0}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Project Reference No.</p>
            <p className="font-medium">
              {purchaseInfo.contractReferenceDetails[0].projectReferenceNo ||
                "-"}
            </p>
          </div>
        </div>
      </div>

      {/* Total Purchase Order Value */}
      <div className="mt-4  pt-4">
        <div className="">
          <p className="font-medium text-lg text-[var(--color-bharat-connect)]">
            Total Purchase Order Value
          </p>
          <p className="font-medium text-lg pt-2 rounded-[5px] p-1 bg-[var(--color-bg-bharat-connect)]">
            ₹ 3000.00
          </p>
        </div>
      </div>

      <div className="flex z-4 p-4 mt-4 gap-4 fixed bottom-0 self-center bg-white border border-white justify-center w-[95%]">
        <Button
          variant="outline"
          className="w-full border border-[#e1e1e1] text-[#222] hover:bg-[#f3f3f3] rounded-[8px] h-12"
        >
          Edit
        </Button>
        {SupplierList()}
        {!isSheetOpen && SupplierSendPO()}
      </div>
    </div>
  );
};

export default ReviewPO;
