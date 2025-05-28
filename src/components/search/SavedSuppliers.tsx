
import React, { useState } from "react";
import { ChevronDown, ChevronUp, CreditCard } from "lucide-react";
import { Card } from "../ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../ui/collapsible";
import { Link } from "react-router-dom";

interface Supplier {
  id: number;
  legalName: string;
  brandName: string;
  contactNumber: string;
  email: string;
  businessLine: string;
  state: string;
  pin: string;
  status: string;
}

interface SavedSuppliersProps {
  suppliers: Supplier[];
}

const SavedSuppliers: React.FC<SavedSuppliersProps> = ({ suppliers }) => {
  const [isSavedSuppliersOpen, setIsSavedSuppliersOpen] = useState(true);
  const [expandedSupplier, setExpandedSupplier] = useState<number | null>(null);

  const handleSupplierClick = (index: number) => {
    setExpandedSupplier(expandedSupplier === index ? null : index);
  };

  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={() => setIsSavedSuppliersOpen(!isSavedSuppliersOpen)}
        className="flex items-center justify-between w-full bg-[#09A0DC] text-white px-4 py-3 rounded-lg mb-2"
      >
        <span className="font-medium">Saved Suppliers</span>
        {isSavedSuppliersOpen ? (
          <ChevronUp size={20} />
        ) : (
          <ChevronDown size={20} />
        )}
      </button>

      {isSavedSuppliersOpen && (
        <div className="space-y-2">
          {suppliers.map((supplier, index) => (
            <Collapsible
              key={supplier.id}
              open={expandedSupplier === index}
              onOpenChange={() => handleSupplierClick(index)}
            >
              <Card className="overflow-hidden">
                <CollapsibleTrigger className="w-full">
                  <div className="flex justify-between items-center p-4">
                    <div className="flex-1 flex flex-col items-start">
                      <p className="font-medium">{supplier.legalName}</p>
                      <p className="text-sm text-gray-600">
                        {supplier.contactNumber}
                      </p>
                    </div>
                    <div className="text-right flex flex-col items-start">
                      <p className="font-medium">{supplier.brandName}</p>
                      <p className="text-sm text-gray-600">
                        B2B_ID_{supplier.pin.substring(0, 1)}
                      </p>
                    </div>
                  </div>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <div className="border-t px-4 py-3 bg-gray-50">
                    <div className="space-y-2">
                      <p>
                        <strong>Line of Business:</strong> {supplier.businessLine}
                      </p>
                      <p>
                        <strong>State:</strong> {supplier.state}
                      </p>
                      <p>
                        <strong>Pin Code:</strong> {supplier.pin}
                      </p>
                      <p>
                        <strong>Status:</strong> {supplier.status}
                      </p>
                    </div>
                    <div className="flex gap-2 justify-between mt-4 border-t pt-3">
                      <div>
                        🛒
                         <Link to={'/po-history'}>
                        <button
                          type="button"
                          onClick={() => console.log("Purchase Order")}
                          className="flex-1 text-[#09A0DC] underline text-sm font-medium"
                        >
                          Purchase Order
                        </button>
                         </Link>
                      </div>
                      <div>
                        📄
                        <Link to={'/invoice'}>
                        <button
                          type="button"
                          className="flex-1 text-[#09A0DC] underline text-sm font-medium"
                        >
                          Invoice
                        </button>
                        </Link>
                      </div>
                      <div className="flex items-center">
                        <CreditCard className="text-[#09A0DC] w-5 h-5" />
                        <button
                          type="button"
                          onClick={() => console.log("Payments")}
                          className="flex-1 text-[#09A0DC] underline text-sm font-medium"
                        >
                          Payments
                        </button>
                      </div>
                    </div>
                  </div>
                </CollapsibleContent>
              </Card>
            </Collapsible>
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedSuppliers;
