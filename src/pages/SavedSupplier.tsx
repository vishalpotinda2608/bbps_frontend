import React, { useState, useEffect, useRef } from "react";
import PageLayout from "../components/PageLayout";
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
import { useNavigate } from "react-router-dom";
import { INVOICE_ICON, PO_ICON, SECURE_PAYMENT } from "@/constants/images";
import searchService from "@/services/api/searchSupplierService";
import { setIsSkeleton } from "@/store/slices/searchSlice";
import ListSupplierSkeleton from "@/components/ui/skeleton/ListSupplierSkeleton";

export enum TabType {
  "INVITED" = "INVITED",
  "SAVED" = "SAVED",
}

interface Supplier {
  id: number;
  name: string;
  alias: string;
  mobile: string;
  email: string;
  businessLine: string;
  b2bIds: string[];
  state: string;
  pincode: string;
  entityStatus: string;
  mccCode: string;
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
  const { searchResults, isSkeleton, isSearch } = useAppSelector(
    (state) => state.search
  );

  const [savedSuppliers, setSavedSuppliers] = useState([]);
  const [invitedSuppliers, setInvitedSuppliers] = useState([]);

  // Initialize suppliers in Redux store
  useEffect(() => {
    dispatch(setIsSkeleton(true));
    setTimeout(() => {
      getMappedSupplier();
      dispatch(setIsSkeleton(false));
    }, 2000);
  }, []);

  const handleSearchSupplier = () => {
    navigate("/search");
  };

  const getMappedSupplier = async () => {
    const response = await searchService.getMappedSuppliers("B2B-TECH-AJO-SO-250613-363",0,10);
    console.log(response);
    setSavedSuppliers(response.responseList);
    setInvitedSuppliers(response.responseList);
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
        dispatch(setIsSkeleton(true));
        setTimeout(() => {
          getMappedSupplier();
          dispatch(setIsSkeleton(false));
        }, 2000);
      } else if (e.deltaX < 0 && activeTab === "invited") {
        setActiveTab("saved");
        dispatch(setIsSkeleton(true));
        setTimeout(() => {
          getMappedSupplier();
          dispatch(setIsSkeleton(false));
        }, 2000);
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
        <div className="grid grid-cols-2 gap-y-4 mt-2">
          <div>
            <p className="text-medium text-gray-600">{supplier.name}</p>
          </div>
          <div>
            <p className="text-medium ">{supplier.alias}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-y-4 mt-2">
          <div>
            <p className="text-medium text-gray-600">+91-{supplier.mobile}</p>
          </div>
          <div>
            <p className="text-medium ">{supplier.b2bIds[0]}</p>
          </div>
        </div>

        {isSelected && (
          <div className="space-y-1 text-sm">
            <div className="grid grid-cols-2 gap-y-4 mt-2 mb-2">
              <div>
                <p className="text-medium text-gray-600">
                  {supplier.businessLine || "FMCG"}
                </p>
              </div>
              <div>
                <p className="text-medium ">{supplier.state}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-y-4 mt-2 mb-2">
              <div>
                <p className="text-medium text-gray-600">
                  {activeTab == "saved" && (
                    <p>
                      <span className="font-medium text-gray-900">
                        {supplier.pincode}
                      </span>
                    </p>
                  )}
                </p>
              </div>
              <div>
                <p>
                  <span
                    className={
                      supplier.entityStatus === "ACTIVE"
                        ? "text-green-600"
                        : "text-orange-600"
                    }
                  >
                    {supplier.entityStatus}
                  </span>
                </p>
              </div>
            </div>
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
                {!isSkeleton && savedSuppliers?.length > 0 &&
                  savedSuppliers?.map((supplier) =>
                    renderSupplierCard(
                      supplier,
                      selectedSupplier === supplier.id,
                      TabType.SAVED
                    )
                  )}
                {isSkeleton && <ListSupplierSkeleton />}
              </TabsContent>

              <TabsContent
                value="invited"
                className="mt-4 transition-opacity duration-300 ease-in-out"
              >
                {!isSkeleton &&
                  invitedSuppliers?.map((supplier) =>
                    renderSupplierCard(
                      supplier,
                      selectedSupplier === supplier.id,
                      TabType.INVITED
                    )
                  )}
                {isSkeleton && <ListSupplierSkeleton />}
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
