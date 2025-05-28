
import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Search } from "lucide-react";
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

interface SupplierTabsProps {
  savedSuppliers: Supplier[];
  invitedSuppliers: Supplier[];
  onSearchSupplier: () => void;
}

const SupplierTabs: React.FC<SupplierTabsProps> = ({ 
  savedSuppliers, 
  invitedSuppliers, 
  onSearchSupplier 
}) => {
  const [selectedSupplier, setSelectedSupplier] = useState<number | null>(null);

  const renderSupplierCard = (supplier: Supplier, isSelected: boolean) => (
    <Card 
      key={supplier.id} 
      className={`mb-3 cursor-pointer transition-all ${
        isSelected ? 'border-[#09A0DC] border-2 bg-blue-50' : 'hover:shadow-md'
      }`}
      onClick={() => setSelectedSupplier(isSelected ? null : supplier.id)}
    >
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="font-medium text-gray-900">{supplier.legalName}</p>
            <p className="text-sm text-gray-600">{supplier.contactNumber}</p>
          </div>
          <div className="text-right">
            <p className="font-medium text-gray-900">{supplier.brandName}</p>
            <p className="text-sm text-gray-600">B2B_ID_{supplier.pin.substring(0, 1)}</p>
          </div>
        </div>
        
        {isSelected && (
          <div className="mt-3 pt-3 border-t space-y-1 text-sm">
            <p><span className="text-gray-600">{supplier.businessLine}</span></p>
            <p><span className="text-gray-600">{supplier.pin}</span></p>
            <p><span className="text-gray-600">{supplier.state}</span></p>
            <p><span className={supplier.status === 'Active' ? 'text-green-600' : 'text-orange-600'}>{supplier.status}</span></p>
            
            <div className="flex justify-between items-center mt-4 pt-3 border-t">
              <Link to="/po-history" className="flex items-center text-[#09A0DC] text-sm">
                🛒 <span className="ml-1 underline">Purchase Order</span>
              </Link>
              <Link to="/invoice" className="flex items-center text-[#09A0DC] text-sm">
                📄 <span className="ml-1 underline">Invoice</span>
              </Link>
              <button className="flex items-center text-[#09A0DC] text-sm">
                💰 <span className="ml-1 underline">Payments</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </Card>
  );

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-medium">Supplier</h2>
        <Button 
          onClick={onSearchSupplier}
          className="bg-[#09A0DC] hover:bg-[#0882B3] text-white rounded-full px-4 py-2 flex items-center gap-2"
        >
          <Search size={16} />
          Search Supplier
        </Button>
      </div>

      <Tabs defaultValue="saved" className="w-full">
        <TabsList className="w-full mb-4 bg-gray-100 p-1 rounded-lg">
          <TabsTrigger 
            value="saved" 
            className="flex-1 data-[state=active]:bg-white data-[state=active]:text-gray-900 data-[state=active]:shadow-sm"
          >
            Saved Supplier
          </TabsTrigger>
          <TabsTrigger 
            value="invited"
            className="flex-1 data-[state=active]:bg-white data-[state=active]:text-gray-900 data-[state=active]:shadow-sm"
          >
            Invited Supplier
          </TabsTrigger>
        </TabsList>

        <TabsContent value="saved" className="space-y-0">
          {savedSuppliers.map(supplier => 
            renderSupplierCard(supplier, selectedSupplier === supplier.id)
          )}
        </TabsContent>

        <TabsContent value="invited" className="space-y-0">
          {invitedSuppliers.map(supplier => 
            renderSupplierCard(supplier, selectedSupplier === supplier.id)
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SupplierTabs;
