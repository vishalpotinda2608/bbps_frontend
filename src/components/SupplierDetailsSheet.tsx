
import React from "react";
import { Card } from "@/components/ui/card";
import { Paperclip } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";

interface SupplierDetails {
  legalName: string;
  brandName: string;
  contactNumber: string;
  email: string;
  businessLine: string;
  state: string;
  pin: string;
  status: string;
}

interface SupplierDetailsSheetProps {
  details: SupplierDetails | null;
  onSelectSupplier?: (details: SupplierDetails) => void;
}

export const SupplierDetailsSheet: React.FC<SupplierDetailsSheetProps> = ({
  details,
  onSelectSupplier,
}) => {
  const navigate = useNavigate();

  const handleSupplierSelect = () => {
    if (details && onSelectSupplier) {
      onSelectSupplier(details);
    }
    navigate("/document-details");
  };
  
  if (!details) return null;
  
  return (
    <div className="pt-4">
      <Card className="p-0 bg-white shadow rounded-xl border-[#09A0DC] border mb-4">
        <div className="p-3">
          <div className="flex justify-between">
            <div>
              <p className="font-medium">{details.legalName}</p>
              <p className="text-sm text-gray-600">{details.contactNumber}</p>
            </div>
            <div className="text-right">
              <p className="font-medium">{details.brandName}</p>
              <p className="text-sm text-gray-600">B2B_ID_{details.pin.substring(0, 1)}</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export const SupplierDetailsFull: React.FC<SupplierDetailsSheetProps> = ({
  details,
  onSelectSupplier,
}) => {
  const navigate = useNavigate();

  const handleSupplierSelect = () => {
    if (details && onSelectSupplier) {
      onSelectSupplier(details);
    }
    navigate("/document-details");
  };
  
  if (!details) return null;
  
  return (
    <Card className="p-0 bg-white shadow-md rounded-xl border-[#09A0DC] border mt-4">
      <div className="p-4">
        <div className="flex justify-between mb-2">
          <div>
            <p className="font-medium">{details.legalName}</p>
            <p className="text-sm text-gray-600">{details.contactNumber}</p>
          </div>
          <div className="text-right">
            <p className="font-medium">{details.brandName}</p>
            <p className="text-sm text-gray-600">B2B_ID_{details.pin.substring(0, 1)}</p>
          </div>
        </div>
        <div className="text-sm">
          <p>{details.businessLine}</p>
          <p>{details.state}</p>
          <p>{details.pin}</p>
          <p>Status: {details.status}</p>
        </div>
      </div>
      <div className="flex border-t">
        <button
          className="flex-1 py-2 text-[#09A0DC] text-sm font-medium border-r flex items-center justify-center"
          onClick={() => navigate("/po-history")}
        >
          <span className="mr-1">🛒</span> Purchase Order
        </button>
        <button
          className="flex-1 py-2 text-[#09A0DC] text-sm font-medium border-r flex items-center justify-center"
          onClick={() => navigate("/invoice")}
        >
          <span className="mr-1">📄</span> Invoice
        </button>
        <button
          className="flex-1 py-2 text-[#09A0DC] text-sm font-medium flex items-center justify-center"
          onClick={() => console.log("Payments")}
        >
          <span className="mr-1">💰</span> Payments
        </button>
      </div>
    </Card>
  );
};

const DetailRow: React.FC<{ label: string; value: string; boldValue?: boolean }> = ({ label, value, boldValue }) => (
  <div className="flex text-[15px]">
    <span className="min-w-[140px] text-gray-900">{label}</span>
    <span className={boldValue ? "font-semibold" : ""}>{value}</span>
  </div>
);
