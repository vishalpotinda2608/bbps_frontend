import PageLayout from "@/components/PageLayout";
import { Card } from "@/components/ui/card";
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Supplier } from "./SavedSupplier";
import { Button } from "@/components/ui/button";
import { CANCELLED_ICON, CIRCLE_CHECK } from "@/constants/images";
import { useDispatch } from "react-redux";
import { setIsSupplier, setSupplierId } from "@/store/slices/supplierSlice";

const SupplierDetails = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { state } = useLocation();
  const s: Supplier = state?.supplier;
  const activeTab: string = state.activeTab;
  console.log(s);

  const navigateBack = () => {
    navigate("/saved-supplier");
  };
  const onSupplierHandler = (value: string) => {
    dispatch(setIsSupplier(true));
    dispatch(setSupplierId(s?.b2bIds[0]?.value));
    const route = {
      PO: "/po-history",
      INVOICE: "/invoice",
      PAYMENT: "/payment",
    };

    navigate(route[value]);
  };

  return (
    <PageLayout title="Supplier List" isBottom={false} onBack={navigateBack}>
      <Card className="mb-4 p-4 cursor-pointer m-4 rounded-[12px]">
        <h2 className="mb-4">Supplier Details</h2>

        <div className="flex justify-between mb-3 mt-1">
          <div className="flex-1">
            <p className="text-md text-[#515151]">Legal Business Name</p>
            <p className="font-weight-600 text-[#042A2F]">{s?.name || "-"}</p>
          </div>
          <div className="text-right flex-1">
            <p className="text-md text-[#515151]">Brand Name</p>
            <p className="font-weight-600 text-[#042A2F] ">{s?.alias || "-"}</p>
          </div>
        </div>

        <div className="flex justify-between mb-3 mt-1">
          <div className="flex-1">
            <p className="text-md text-[#515151]">Contact Number</p>
            <p className="font-weight-800 text-[#042A2F]">
              {s?.contactNumber || "-"}
            </p>
          </div>
          <div className="text-right flex-1">
            <p className="text-md text-[#515151]">Email ID</p>
            <p className="font-weight-800 text-[#042A2F]">
              {s?.emailId || "-"}
            </p>
          </div>
        </div>

        <div className="flex justify-between mb-4 mt-1">
          <div className="flex-1">
            <p className="text-md text-[#515151]">Line of Business</p>
            <p className="font-weight-800 text-[#042A2F]">
              {s?.lineOfBusiness || "-"}
            </p>
          </div>
          <div className="text-right flex-1">
            <p className="text-md text-[#515151]">State</p>
            <p className="font-weight-800 text-[#042A2F]">{s?.state || "-"}</p>
          </div>
        </div>

        <div className="flex justify-between mb-3 mt-1">
          <div className="text-left flex-1">
            <p className="text-md text-[#515151]">Pin Code</p>
            <p className="font-weight-800 text-[#042A2F]">
              {s?.pincode || "-"}
            </p>
          </div>
        </div>

        <hr />
        <div className="flex justify-between mb-4 mt-4">
          <div className="flex-1 text-left">
            <p className="text-md text-[#515151]">Status</p>
          </div>
          <div className="text-right flex-1">
            <div className="flex justify-end items-center">
              <img
                className="h-4 w-4 mr-1"
                src={s.entityStatus == "ACTIVE" ? CIRCLE_CHECK : CANCELLED_ICON}
                alt="status"
              />
              <span
                style={{
                  color: s.entityStatus == "ACTIVE" ? "#02AE47" : "#e02424",
                }}
              >
                {s.entityStatus}
              </span>
            </div>
          </div>
        </div>
        <hr />
        {activeTab === "saved" && (
          <div className="flex justify-around mb-2 mt-6">
            <div className="text-left ">
              <p
                onClick={() => onSupplierHandler("PO")}
                className="font-weight-800 text-[#175A60] font-bold"
              >
                Purchase Order
              </p>
            </div>
            <div className="text-center ">
              <p
                onClick={() => onSupplierHandler("INVOICE")}
                className="font-weight-800 text-[#175A60] font-bold"
              >
                Invoice
              </p>
            </div>
            <div className="text-right ">
              <p
                onClick={() => onSupplierHandler("PAYMENT")}
                className="font-weight-800 text-[#175A60] font-bold "
              >
                Payments
              </p>
            </div>
          </div>
        )}
      </Card>

      <div className="flex  fixed bottom-[20px] left-0 gap-2 px-5 py-4  rounded-[10px] justify-center w-[100%]">
        <Button
          variant="outline"
          className="flex-1 text-[#0E7077] border-[#0E7077] hover:bg-transparent  bg-transparent"
          onClick={navigateBack}
        >
          Back
        </Button>
      </div>
    </PageLayout>
  );
};

export default SupplierDetails;
