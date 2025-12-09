import React, { useState, useEffect, useRef, useCallback } from "react";
import PageLayout from "../components/PageLayout";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "../components/ui/tabs";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Search, MapPin, Phone, Mail, Building } from "lucide-react";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useNavigate } from "react-router-dom";
import { INVOICE_ICON, PO_ICON, SECURE_PAYMENT } from "@/constants/images";
import searchService from "@/services/api/searchSupplierService";
import { setIsSkeleton } from "@/store/slices/searchSlice";
import ListSupplierSkeleton from "@/components/ui/skeleton/ListSupplierSkeleton";
import Empty from "@/components/ui/empty";

export enum TabType {
  INVITED = "INVITED",
  SAVED = "SAVED",
}

interface Supplier {
  id: string;
  name: string;
  alias: string | null;
  mobile: string;
  emailId: string | null;
  lineOfBusiness: string | null;
  b2bIds: string[];
  state: string;
  pincode: string;
  entityStatus: string;
  mccCode: string;
  contactNumber: string | null;
}

const PAGE_SIZE = 10;

const SavedSupplier = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [selectedSupplier, setSelectedSupplier] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("saved");
  const [savedSuppliers, setSavedSuppliers] = useState<Supplier[]>([]);
  const [invitedSuppliers, setInvitedSuppliers] = useState<Supplier[]>([]);
  const [savedPage, setSavedPage] = useState(0);
  const [invitedPage, setInvitedPage] = useState(0);
  const [hasMoreSaved, setHasMoreSaved] = useState(true);
  const [hasMoreInvited, setHasMoreInvited] = useState(true);
  const [isFetching, setIsFetching] = useState(false);
  const tabsRef = useRef<HTMLDivElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const loadMoreRef = useRef<HTMLDivElement>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const { suppliers } = useAppSelector((state) => state.supplier);
  const { buyerDeails } = useAppSelector((state) => state.dashboard);
  const { searchResults, isSkeleton } = useAppSelector((state) => state.search);

  // Fetch suppliers for the given tab and page
  const getMappedSupplier = useCallback(
    async (tab: string, page: number) => {
      if (
        isFetching ||
        (tab === "saved" && !hasMoreSaved) ||
        (tab === "invited" && !hasMoreInvited)
      ) {
        return;
      }

      setIsFetching(true);
      dispatch(setIsSkeleton(true));

      try {
        if (buyerDeails?.pan?.businesses[0]?.b2BIds.length > 0) {
          const response = await searchService.getMappedSuppliers(
            buyerDeails?.pan?.businesses[0]?.b2BIds[0]?.b2bId,
            page,
            PAGE_SIZE,
            tab
          );

          // ---------------------------
          // 🔥 STOP API IF RETURN 404
          // ---------------------------
          if (response.statusCode === 404) {
            console.log("No suppliers found.");

            if (tab === "saved") {
              setHasMoreSaved(false);
              setSavedSuppliers([]);
            } else {
              setHasMoreInvited(false);
              setInvitedSuppliers([]);
            }

            dispatch(setIsSkeleton(false));
            setIsFetching(false);
            return; // <--- IMPORTANT
          }

          // ---------------------------
          // Handle success (200)
          // ---------------------------
          if (response.statusCode === 200) {
            const supplierList = response.data.responseList;

            if (tab === "saved") {
              setSavedSuppliers((prev) =>
                page === 0 ? supplierList : [...prev, ...supplierList]
              );
              setHasMoreSaved(supplierList.length === PAGE_SIZE);
              setSavedPage(page);
            } else {
              setInvitedSuppliers((prev) =>
                page === 0 ? supplierList : [...prev, ...supplierList]
              );
              setHasMoreInvited(supplierList.length === PAGE_SIZE);
              setInvitedPage(page);
            }
          }
        }
      } catch (error) {
        console.error("Error fetching suppliers:", error);
      } finally {
        setIsFetching(false);
        dispatch(setIsSkeleton(false));
      }
    },
    [dispatch, isFetching, hasMoreSaved, hasMoreInvited]
  );

  // Initial load and tab switch handling
  useEffect(() => {
    if (activeTab === "saved" && savedSuppliers.length === 0) {
      getMappedSupplier("saved", 0);
    } else if (activeTab === "invited" && invitedSuppliers.length === 0) {
      getMappedSupplier("invited", 0);
    }
  }, [
    activeTab,
    getMappedSupplier,
    savedSuppliers.length,
    invitedSuppliers.length,
  ]);

  // Set up Intersection Observer for infinite scroll
  useEffect(() => {
    if (observerRef.current) observerRef.current.disconnect();

    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isFetching) {
          if (activeTab === "saved" && hasMoreSaved) {
            getMappedSupplier("saved", savedPage + 1);
          } else if (activeTab === "invited" && hasMoreInvited) {
            getMappedSupplier("invited", invitedPage + 1);
          }
        }
      },
      { threshold: 0.1 }
    );

    if (loadMoreRef.current) {
      observerRef.current.observe(loadMoreRef.current);
    }

    return () => {
      if (observerRef.current) observerRef.current.disconnect();
    };
  }, [
    activeTab,
    savedPage,
    invitedPage,
    hasMoreSaved,
    hasMoreInvited,
    isFetching,
    getMappedSupplier,
  ]);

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
    tabType: TabType
  ) => (
    <Card
      key={supplier.id}
      className={`mb-4 p-4 rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-200 ${
        isSelected
          ? "border-2 border-blue-500 bg-blue-50"
          : "border border-gray-200"
      } cursor-pointer`}
      onClick={() => setSelectedSupplier(isSelected ? null : supplier.id)}
      role="button"
      aria-label={`Select supplier ${supplier.name}`}
    >
      <div className="flex flex-col space-y-3">
        <div className="flex justify-between items-start">
          <h3 className="text-lg font-semibold text-gray-800">
            {supplier.name}
          </h3>
          <span
            className={`text-sm px-2 py-1 rounded-full ${
              supplier.entityStatus === "ACTIVE"
                ? "bg-green-100 text-green-700"
                : "bg-orange-100 text-orange-700"
            }`}
          >
            {supplier.entityStatus}
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="flex items-center space-x-2">
            <Building className="h-4 w-4 text-gray-500" />
            <p className="text-sm text-gray-600">{supplier.alias || "N/A"}</p>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin className="h-4 w-4 text-gray-500" />
            <p className="text-sm text-gray-600">
              {supplier.state}, {supplier.pincode}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Phone className="h-4 w-4 text-gray-500" />
            <p className="text-sm text-gray-600">
              {supplier.contactNumber || supplier.mobile || "N/A"}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Mail className="h-4 w-4 text-gray-500" />
            <p className="text-sm text-gray-600">{supplier.emailId || "N/A"}</p>
          </div>
        </div>
        {isSelected && (
          <div className="mt-4 pt-3 border-t border-gray-200">
            <div className="flex flex-col space-y-2">
              <p className="text-sm text-gray-600">
                <span className="font-medium">Line of Business: </span>
                {supplier.lineOfBusiness || "N/A"}
              </p>
              <p className="text-sm text-gray-600">
                <span className="font-medium">B2B IDs: </span>
                {supplier.b2bIds.join(", ") || "N/A"}
              </p>
              <p className="text-sm text-gray-600">
                <span className="font-medium">MCC Code: </span>
                {supplier.mccCode || "N/A"}
              </p>
            </div>
            {tabType === TabType.SAVED && (
              <div className="flex flex-wrap gap-4 mt-4">
                <Link
                  to="/po-history"
                  className="flex items-center text-[var(--color-primary)] hover:underline text-sm"
                >
                  <img
                    src={PO_ICON}
                    className="h-4 w-4 mr-1"
                    alt="Purchase Order"
                  />
                  Purchase Order
                </Link>
                <Link
                  to="/invoice"
                  className="flex items-center text-[var(--color-primary)] hover:underline text-sm"
                >
                  <img
                    src={INVOICE_ICON}
                    className="h-4 w-4 mr-1"
                    alt="Invoice"
                  />
                  Invoice
                </Link>
                <button className="flex items-center text-[var(--color-primary)] hover:underline text-sm">
                  <img
                    src={SECURE_PAYMENT}
                    className="h-4 w-4 mr-1"
                    alt="Payments"
                  />
                  Payments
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
      <div className="flex flex-col h-full min-h-[calc(100vh-120px)] px-4 pt-4 relative">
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
            <TabsList className="w-full h-12 bg-[#0E7077] text-[#fff] border-b border-gray-200 flex">
              <TabsTrigger
                value="saved"
                className="flex-1 h-full text-[#fff] font-medium text-sm data-[state=active]:text-[#0E7077] data-[state=active]:border-b-2 data-[state=active]:border-[#0E7077] transition-all duration-200"
                aria-label="Saved Suppliers Tab"
              >
                Saved
              </TabsTrigger>
              <TabsTrigger
                value="invited"
                className="flex-1 h-full text-[#fff] font-medium text-sm data-[state=active]:text-[#0E7077] data-[state=active]:border-b-2 data-[state=active]:border-[#0E7077] transition-all duration-200"
                aria-label="Invited Suppliers Tab"
              >
                Invited
              </TabsTrigger>
            </TabsList>

            <TabsContent
              value="saved"
              className="mt-6 transition-opacity duration-300 ease-in-out"
            >
              {isSkeleton && savedSuppliers.length === 0 ? (
                <ListSupplierSkeleton />
              ) : savedSuppliers.length > 0 ? (
                savedSuppliers.map((supplier) =>
                  renderSupplierCard(
                    supplier,
                    selectedSupplier === supplier.id,
                    TabType.SAVED
                  )
                )
              ) : (
                <div className="text-center py-8">
                  <Empty />
                  <Button
                    onClick={handleSearchSupplier}
                    className="mt-2 bg-[#0E7077] hover:bg-[#0E7077] text-white"
                  >
                    Search Suppliers
                  </Button>
                </div>
              )}
              {isFetching && <ListSupplierSkeleton />}
              {!isFetching && !hasMoreSaved && savedSuppliers.length > 0 && (
                <p className="text-center text-gray-500 text-sm py-4">
                  No more saved suppliers to load.
                </p>
              )}
            </TabsContent>

            <TabsContent
              value="invited"
              className="mt-6 transition-opacity duration-300 ease-in-out"
            >
              {isSkeleton && invitedSuppliers.length === 0 ? (
                <ListSupplierSkeleton />
              ) : invitedSuppliers.length > 0 ? (
                invitedSuppliers.map((supplier) =>
                  renderSupplierCard(
                    supplier,
                    selectedSupplier === supplier.id,
                    TabType.INVITED
                  )
                )
              ) : (
                <div className="text-center py-8">
                  <Empty />
                  <Button
                    onClick={handleSearchSupplier}
                    className="mt-2 bg-[#0E7077] hover:bg-[#0E7077] text-white"
                  >
                    Search Suppliers
                  </Button>
                </div>
              )}
              {isFetching && <ListSupplierSkeleton />}
              {!isFetching &&
                !hasMoreInvited &&
                invitedSuppliers.length > 0 && (
                  <p className="text-center text-gray-500 text-sm py-4">
                    No more invited suppliers to load.
                  </p>
                )}
            </TabsContent>
          </Tabs>
        </div>
        <div ref={loadMoreRef} className="h-1" />
        <Button
          onClick={handleSearchSupplier}
          className="fixed bottom-6 right-6 bg-[#0E7077] hover:bg-[#0E7077] text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg"
          aria-label="Search Suppliers"
        >
          <Search size={20} />
        </Button>
      </div>
    </PageLayout>
  );
};

export default SavedSupplier;
