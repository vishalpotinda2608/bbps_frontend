import PageLayout from "@/components/PageLayout";
import paymentService from "@/services/api/paymentService";
import { useQuery } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle, Wifi, Battery, Signal } from "lucide-react";
import { Button } from "@/components/ui/button";
import PaymentMethodSelectionSkeleton from "@/components/payment/PaymentMethodSelectionSkeleton";
import { useState } from "react";
import PaymentMethodSelectionDrawer from "@/components/payment/PaymentMethodSelectionDrawer";

const PaymentMethodSelection = () =>
  // {
  //   supplierName,
  //   paymentAmount,
  // }: {
  //   supplierName: string;
  //   paymentAmount: string;
  // }
  {
    const navigate = useNavigate();
    const { invoiceNumber } = useParams();
    const { data, isPending } = useQuery({
      queryKey: ["payment" + invoiceNumber],
      queryFn: ({ signal }) => paymentService.getInvoiceDetails(invoiceNumber),
    });
    const [drawerState, setDrawerState] = useState(false)
    const submitHandler = () => {
        setDrawerState((preValu) => !preValu)
    };

    const[selectedPaymentMethod, setSelectedPaymentMethod] = useState("On Payment")
    return (
      <PageLayout title="Payment" isBottom={false} onBack={() => navigate(-1)}>
        <PaymentMethodSelectionDrawer drawerState= {drawerState} selectedPaymentMethod={selectedPaymentMethod} setSelectedPaymentMethod={setSelectedPaymentMethod}/>
        {isPending ? (
          <PaymentMethodSelectionSkeleton />
        ) : (
          <div className="px-6 py-4">
            {/* Company Name */}
            <div className="text-center mb-2">
              <h2 className="text-lg font-medium text-gray-900">
                {data.supplierName}
              </h2>
            </div>

            {/* Amount Section */}
            <div className="text-center mb-2">
              <p className="text-gray-600 text-sm mb-2">Total Amount</p>
              <div className="text-3xl font-bold text-black">
                ₹ {data.totalAmount}
              </div>
            </div>

            {/* Creation Date */}
            <div className="text-center mb-2">
              <p className="text-gray-500 text-sm">Creation Date: <span className="text-black font-bold">{data.creationDate}</span></p>
            </div>

            {/* PO Accepted Status */}
            <div className="flex items-center justify-center mb-6">
              <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
              <span className="text-green-500 font-medium">
                {data.poStatus}
              </span>
            </div>

            {/* Details Section */}
            <div className="space-y-2 mb-8">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Invoice Number</span>
                <span className="text-black font-medium">
                  {data.invoiceNumber}
                </span>
              </div>

              <hr></hr>

              <div className="flex justify-between items-center">
                <span className="text-gray-600">PO Number</span>
                <span className="text-black font-medium">{data.poNumber}</span>
              </div>

              <hr></hr>

              <div className="flex justify-between items-center">
                <span className="text-gray-600">PO Date</span>
                <span className="text-black font-medium">{data.poDate}</span>
              </div>

              <hr></hr>

              <div className="flex justify-between items-center">
                <span className="text-gray-600">Due Date</span>
                <span className="text-black font-medium">{data.dueDate}</span>
              </div>
            </div>
          </div>
        )}
        <div className="flex z-4 pb-2 fixed bottom-0 self-center bg-white border border-white justify-center w-full">
          <Button
            type="submit"
            className="bg-[#09A0DC] hover:bg-[#1eaedb] text-white w-[90%] mt-4 py-6 rounded-[8px]"
            onClick={submitHandler}
          >
            Pay Now: {isPending ? '' : data.totalAmount}
          </Button>
        </div>
      </PageLayout>
    );
  };

export default PaymentMethodSelection;
