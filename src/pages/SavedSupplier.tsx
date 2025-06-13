import React, { useState, useEffect, useRef } from "react";
import PageLayout from "../components/PageLayout";
import { useToast } from "@/hooks/use-toast";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../components/ui/tabs";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Search } from "lucide-react";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setSearchTerm,
  setSearchResults,
  addToSearchHistory,
  setIsSearching,
} from "@/store/slices/searchSlice";
import { useNavigate } from "react-router-dom";
import {
  INVOICE,
  INVOICE_ICON,
  PO_ICON,
  SECURE_PAYMENT,
} from "@/constants/images";
import searchService from "@/services/api/searchSupplier";

export enum TabType {
  "INVITED" = "INVITED",
  "SAVED" = "SAVED",
}

const MOCK_SUPPLIERS = [
  {
    id: 1,
    legalName: "Proct & Gamb Industries",
    brandName: "P&G Industries",
    contactNumber: "+91-9123456789",
    email: "aboutus@pgindia.com",
    businessLine: "FMCG",
    state: "Maharashtra",
    pin: "201014",
    status: "Active",
  },
  {
    id: 2,
    legalName: "Proct & Gamb Industries",
    brandName: "P&G Industries",
    contactNumber: "+91-9123456789",
    email: "aboutus@pgindia.com",
    businessLine: "FMCG",
    state: "Maharashtra",
    pin: "201014",
    status: "Active",
  },
];

const MOCK_INVITED_SUPPLIERS = [
  {
    id: 3,
    legalName: "Tech Solutions Ltd",
    brandName: "TechSol",
    contactNumber: "+91-9876543210",
    email: "contact@techsol.com",
    businessLine: "Technology",
    state: "Karnataka",
    pin: "560001",
    status: "Invited",
  },
];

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

const SavedSupplier = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [selectedSupplier, setSelectedSupplier] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState("saved");
  const tabsRef = useRef<HTMLDivElement>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const { suppliers } = useAppSelector((state) => state.supplier);

  const [savedSuppliers, setSavedSuppliers] = useState(MOCK_SUPPLIERS);
  const [invitedSuppliers, setInvitedSuppliers] = useState(
    MOCK_INVITED_SUPPLIERS
  );

  // Initialize suppliers in Redux store
  useEffect(() => {
    const getMappedSupplier = async () => {
      const response = await searchService
        .getMappedSuppliers("Vishal12379")
      console.log(response)
    };
    getMappedSupplier();
  }, []);

  const handleSearchSupplier = () => {
    navigate("/search");
  };

  // Handle touch events for swipe functionality
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe && activeTab === "saved") {
      setActiveTab("invited");
    }
    if (isRightSwipe && activeTab === "invited") {
      setActiveTab("saved");
    }
  };

  // Handle mouse events for desktop scroll functionality
  const onMouseDown = (e: React.MouseEvent) => {
    setTouchEnd(null);
    setTouchStart(e.clientX);
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (touchStart === null) return;
    setTouchEnd(e.clientX);
  };

  const onMouseUp = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe && activeTab === "saved") {
      setActiveTab("invited");
    }
    if (isRightSwipe && activeTab === "invited") {
      setActiveTab("saved");
    }

    setTouchStart(null);
    setTouchEnd(null);
  };

  // Handle wheel events for horizontal scroll
  const onWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      e.preventDefault();
      if (e.deltaX > 0 && activeTab === "saved") {
        setActiveTab("invited");
      } else if (e.deltaX < 0 && activeTab === "invited") {
        setActiveTab("saved");
      }
    }
  };

  const renderSupplierCard = (
    supplier: Supplier,
    isSelected: boolean,
    tabType: string
  ) => (
    <Card
      key={supplier.id}
      className={`mb-3 cursor-pointer transition-all ${
        isSelected ? "border-[#09A0DC] border-2 bg-blue-50" : "hover:shadow-md"
      }`}
      onClick={() => setSelectedSupplier(isSelected ? null : supplier.id)}
    >
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="text-medium text-gray-600">{supplier.legalName}</p>
            <p className="text-medium text-gray-600">
              {supplier.contactNumber}
            </p>
          </div>
          <div className="text-right">
            <p className="font-medium text-left text-gray-900">
              {supplier.brandName}
            </p>
            {activeTab == "saved" && (
              <p className="font-medium text-left text-gray-900">
                B2B_ID_{supplier.pin.substring(0, 1)}
              </p>
            )}
          </div>
        </div>

        {isSelected && (
          <div className="mt-3 pt-3 border-t space-y-1 text-sm">
            <p>
              <span className="font-medium text-gray-900">
                {supplier.businessLine}
              </span>
            </p>
            {activeTab == "saved" && (
              <p>
                <span className="font-medium text-gray-900">
                  {supplier.pin}
                </span>
              </p>
            )}
            <p>
              <span className="font-medium text-gray-900">
                {supplier.state}
              </span>
            </p>
            <p>
              <span
                className={
                  supplier.status === "Active"
                    ? "text-green-600"
                    : "text-orange-600"
                }
              >
                {supplier.status}
              </span>
            </p>

            {activeTab == "saved" && (
              <div className="flex justify-between items-center mt-4 pt-3 border-t">
                <Link
                  to="/po-history"
                  className="flex items-center text-[#09A0DC] text-sm"
                >
                  <img src={PO_ICON} style={{ height: "12px" }} />
                  <span className="ml-1 underline">Purchase Order</span>
                </Link>
                <Link
                  to="/invoice"
                  className="flex items-center text-[#09A0DC] text-sm"
                >
                  <img src={INVOICE_ICON} style={{ height: "12px" }} />
                  <span className="ml-1 underline">Invoice</span>
                </Link>
                <button className="flex items-center text-[#09A0DC] text-sm">
                  <img src={SECURE_PAYMENT} style={{ height: "12px" }} />
                  <span className="ml-1 underline">Payments</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </Card>
  );

  return (
    <PageLayout
      onBack={() => navigate("/dashboard")}
      isBottom={false}
      title="Supplier List"
    >
      <div className="flex flex-col h-full min-h-[calc(100vh-120px)] relative">
        <div className="px-4 pt-4">
          {/* <div className="flex justify-between items-center mb-4"> */}
          {/* <h2 className="text-lg font-medium"></h2> */}
          {/* <Button
              onClick={handleSearchSupplier}
              className="bg-[#09A0DC] hover:bg-[#0882B3] text-white rounded-full px-4 py-2 flex items-center gap-2"
            >
              <Search size={16} />
              Search Supplier
            </Button> */}
          {/* </div> */}

          <div
            ref={tabsRef}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
            onMouseDown={onMouseDown}
            onMouseMove={onMouseMove}
            onMouseUp={onMouseUp}
            onWheel={onWheel}
            className="select-none"
          >
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="w-full"
            >
              <TabsList className="w-full h-12 bg-transparent p-0 flex border-b border-gray-200">
                <TabsTrigger
                  value="saved"
                  className="flex-1 h-full data-[state=active]:border-b-4 border-b-2 data-[state=active]:border-[#09A0DC] data-[state=active]:font-semibold rounded-none data-[state=active]:bg-transparent bg-transparent"
                >
                  Saved
                </TabsTrigger>
                <TabsTrigger
                  value="invited"
                  className="flex-1 h-full data-[state=active]:border-b-4 border-b-2 data-[state=active]:border-[#09A0DC] data-[state=active]:font-semibold rounded-none data-[state=active]:bg-transparent bg-transparent"
                >
                  Invited
                </TabsTrigger>
              </TabsList>

              <TabsContent
                value="saved"
                className="mt-4 transition-opacity duration-300 ease-in-out"
              >
                {savedSuppliers.map((supplier) =>
                  renderSupplierCard(
                    supplier,
                    selectedSupplier === supplier.id,
                    TabType.SAVED
                  )
                )}
              </TabsContent>

              <TabsContent
                value="invited"
                className="mt-4 transition-opacity duration-300 ease-in-out"
              >
                {invitedSuppliers.map((supplier) =>
                  renderSupplierCard(
                    supplier,
                    selectedSupplier === supplier.id,
                    TabType.INVITED
                  )
                )}
              </TabsContent>
            </Tabs>
          </div>
        </div>
        <Button
          onClick={handleSearchSupplier}
          className="bg-[#09A0DC] w-12 h-12 fixed bottom-6 right-6 hover:bg-[#0882B3] text-white rounded-full px-4 py-2 flex items-center gap-2"
        >
          <Search size={16} />
        </Button>
      </div>
    </PageLayout>
  );
};

export default SavedSupplier;
