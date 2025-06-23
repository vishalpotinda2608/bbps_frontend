import React, { useEffect, useState } from "react";
import PageLayout from "../components/PageLayout";
import { useNavigate } from "react-router-dom";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../components/ui/sheet";
import { Button } from "../components/ui/button";
import { Input } from "@/components/ui/input";
import { purchaseOrderService } from "@/services";

const PODetails = () => {
  const navigate = useNavigate();
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [remark, setRemark] = useState("");
  const [buyerDetails, setBuyerDetails] = useState(null);
  const [PODetails, setPODetails] = useState(null);

  const handleCancel = () => {
    setIsSheetOpen(false);
    // Add your cancel logic here
    console.log("PO Cancelled");
    navigate(-1);
  };

  const handleReviseCost = async () => {
    const location = JSON.parse(localStorage.getItem("location"));
    const payload = {
      geoCode: `${location.latitude},${location.longitude}`,
      buyerPONumber: "",
      buyerAction: "CANCEL",
      buyerRemarks: remark,
    };

    const response = await purchaseOrderService.cancelPurchaseOrder(payload);
    console.log(response);
    setIsSheetOpen(false);
  };

  useEffect(() => {
    getPurchaseDetails();
  }, []);

  const getPurchaseDetails = async () => {
    const response = await purchaseOrderService.getPurchaseOrderByPONumber(
      "poId"
    );
    setPODetails(response.data);
  };

  return (
    <PageLayout
      isBottom={false}
      title="View Purchase Order"
      onBack={() => navigate(-1)}
    >
      <div className="flex flex-col p-4 space-y-4">
        {/* Purchase Information */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-medium text-[var(--color-bharat-connect)]">
              Purchase Information
            </h2>
            <div className="flex justify-between items-center">
              <button className="text-[#09A0DC] text-sm font-bold mr-3">
                Edit
              </button>
              <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                <SheetTrigger asChild>
                  <button className="text-[var(--color-error)] text-sm font-bold">
                    Cancel
                  </button>
                </SheetTrigger>
                <SheetContent side="bottom" className="h-auto rounded-t-[16px]">
                  <SheetHeader className="text-center pb-4">
                    <SheetTitle className="text-left font-medium text-gray-700">
                      Are you sure want to cancel the PO?
                    </SheetTitle>
                  </SheetHeader>
                  <Input
                    className="bg-[#F3F3F3] h-[100px] rounded-[12px] mb-4 text-[#222]"
                    value={remark}
                    onChange={(e) => setRemark(e.target.value)}
                  />
                  <div className="flex flex-row gap-3 pb-6">
                    <Button
                      onClick={handleCancel}
                      variant="outline"
                      className="bg-gray-200 text-[#979797] border-[#979797] hover:bg-gray-300  rounded-[12px] h-12 w-full"
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={handleReviseCost}
                      className="bg-[#09A0DC] text-white hover:bg-[#09A0DC]/90 rounded-[12px] h-12 w-full"
                    >
                      Save Changes
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">PO Number</p>
              <p className="font-medium">PO2024003</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Product as a Service</p>
              <p className="font-medium">Selected</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Order Date</p>
              <p className="font-medium">25/01/2025</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Delivery Date</p>
              <p className="font-medium">29/01/2025</p>
            </div>
          </div>
        </div>

        {/* Place of Supply */}
        <div className="">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Place of Supply</p>
              <p className="font-medium">Registered Address</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Address Type</p>
              <p className="font-medium">Registered Address</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Address Line 1</p>
              <p className="font-medium">C- 34, Block C</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Address Line 2</p>
              <p className="font-medium">Sector 62, Noida</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">City</p>
              <p className="font-medium">Noida</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">State</p>
              <p className="font-medium">Uttar Pradesh</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Country</p>
              <p className="font-medium">India</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">PIN Code</p>
              <p className="font-medium">201308</p>
            </div>
          </div>
        </div>

        {/* Item Details-1 */}
        <div className="">
          <h3 className=" text-lg font-medium mb-2 text-[var(--color-bharat-connect)]">
            Item Details
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Order Line Reference</p>
              <p className="font-medium">ABCDEFGHI</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Product Serial Number</p>
              <p className="font-medium">45324376565</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Item Code</p>
              <p className="font-medium">ABFD5464BV</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Description</p>
              <p className="font-medium">Handloom</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">HSN Code</p>
              <p className="font-medium">72.02.99.11</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Bar Code</p>
              <p className="font-medium">123456789</p>
            </div>
          </div>
        </div>

        {/* Batch Details-1 */}
        <div className="">
          <h3 className=" text-lg font-medium mb-2 text-[var(--color-bharat-connect)]">
            Batch Details
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Batch Number</p>
              <p className="font-medium">20240101-L01</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Expiry Date</p>
              <p className="font-medium">25/01/26</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Batch Warranty Date</p>
              <p className="font-medium">25/01/26</p>
            </div>
          </div>
        </div>

        {/* Item Details-2 */}
        <div className="">
          <h3 className=" text-lg font-medium mb-2 text-[var(--color-bharat-connect)]">
            Item Details
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Quantity</p>
              <p className="font-medium">1</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Free Quantity</p>
              <p className="font-medium">1</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Units</p>
              <p className="font-medium">1</p>
            </div>
          </div>
        </div>

        {/* Additional Charges */}
        <div className="">
          <h3 className=" text-lg font-medium mb-2 text-[var(--color-bharat-connect)]">
            Additional Charges
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Discount</p>
              <p className="font-medium">10.00%</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Pre-Tax</p>
              <p className="font-medium">₹ 10.00</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">CGST Amount</p>
              <p className="font-medium">₹ 10.00</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">SGST Amount</p>
              <p className="font-medium">₹ 10.00</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">UGST Amount</p>
              <p className="font-medium">₹ 10.00</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">IGST Amount</p>
              <p className="font-medium">₹ 10.00</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">CESS Amount</p>
              <p className="font-medium">₹ 10.00</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">CESS Non-Advol Amount</p>
              <p className="font-medium">₹ 10.00</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">STATE CESS Amount</p>
              <p className="font-medium">₹ 10.00</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">
                STATE CESS Non-Advol Amount
              </p>
              <p className="font-medium">₹ 10.00</p>
            </div>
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
              <p className="font-medium">10.00%</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Rate</p>
              <p className="font-medium">₹ 10.00</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Amount</p>
              <p className="font-medium">₹ 10.00</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Sum of Other Amount</p>
              <p className="font-medium bg-[var(--color-bg-bharat-connect)] p-1 w-[90%] rounded-[5px] text-[var(--color-sec-bharat-connect)]">
                ₹ 1100
              </p>
            </div>
          </div>
        </div>

        {/* Other Details */}
        <div className="">
          <h3 className=" text-lg font-medium mb-2 text-[var(--color-bharat-connect)]">
            Other Details
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">Team Description</p>
              <p className="font-medium">Testing 1</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Tax Description</p>
              <p className="font-medium">Testing 1</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">CGST Amount</p>
              <p className="font-medium">₹ 10.00</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">SGST Amount</p>
              <p className="font-medium">₹ 10.00</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">UGST Amount</p>
              <p className="font-medium">₹ 10.00</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">IGST Amount</p>
              <p className="font-medium">₹ 10.00</p>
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
              <p className="font-medium">25/01/26</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Tax Description</p>
              <p className="font-medium">₹ 1000.00</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Due Amount</p>
              <p className="font-medium">₹ 1000.00</p>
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
              <p className="font-medium">Lorem ipsum</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Bearing Party</p>
              <p className="font-medium">Lorem ipsum</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Charges</p>
              <p className="font-medium">₹ 100.00</p>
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
              <p className="font-medium">28364364634939</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Receipt Advice Date</p>
              <p className="font-medium">25/01/26</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Batch Reference No.</p>
              <p className="font-medium">4574708340980</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Contact Reference No.</p>
              <p className="font-medium">28364364634939</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Other Reference No.</p>
              <p className="font-medium">48968708340980</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Project Reference No.</p>
              <p className="font-medium">22747083409820</p>
            </div>
          </div>
        </div>

        {/* Total Purchase Order Value */}
        <div className="mt-4 pt-4">
          <div className="">
            <p className="font-medium text-lg">Total Purchase Order Value</p>
            <p className="font-medium text-lg bg-[var(--color-bg-bharat-connect)] p-1 w-[90%] rounded-[5px] text-[var(--color-sec-bharat-connect)]">
              ₹ 3000.00
            </p>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default PODetails;
