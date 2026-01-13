import React, { useState, useRef, useEffect } from "react";
import PageLayout from "../components/PageLayout";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { CircleAlert, RefreshCw } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import DateRangePicker from "@/components/ui/DateRangePicker";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  CALENDER,
  CANCELLED_ICON,
  CIRCLE_CHECK,
  PLUS_ICON,
  RELOAD_ICON,
  SEARCH_ICON,
  SENT_ICON,
  WARNING_ICON,
} from "@/constants/images";
import { purchaseOrderService } from "@/services";
import ListSupplierSkeleton from "@/components/ui/skeleton/ListSupplierSkeleton";
import Empty from "@/components/ui/empty";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  resetPurchaseOrder,
  updateIsEdit,
} from "@/store/slices/purchaseOrderSlice";
import BBPSNPSTFooter from "@/utils/BBPSNPSTFooter";

const POHistory = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { isSupplier } = useAppSelector((state) => state.supplier);
  const { supplierId } = useAppSelector((state) => state.supplier);

  const [activeTab, setActiveTab] = useState("active");
  const tabsRef = useRef<HTMLDivElement>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  // Data & pagination states
  const [purchaseActiveOrders, setPurchaseActiveOrders] = useState<any[]>([]);
  const [purchaseAllOrders, setPurchaseAllOrders] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSkeleton, setIsSkeleton] = useState(false);
  const [page, setPage] = useState(0);
  const [hasMoreActive, setHasMoreActive] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [hasMoreAll, setHasMoreAll] = useState(true);
  const size = 10; // Items per page for infinite scroll
  const searchAbortController = useRef<AbortController | null>(null);
  const [isShowCalander, setIsShowCalander] = useState(false);

  const openCalender = () => setIsShowCalander(true);

  const handleCreatePO = () => {
    dispatch(updateIsEdit(false));
    dispatch(resetPurchaseOrder());
    navigate("/create-po");
  };

  const handleEditPO = (id: string) => {
    navigate("/po-details", { state: id });
  };

  // Touch handlers for swipe between tabs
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

    if (isLeftSwipe && activeTab === "active") {
      setActiveTab("completed");
    }
    if (isRightSwipe && activeTab === "completed") {
      setActiveTab("active");
    }
  };

  // Mouse handlers (for desktop drag)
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

    if (isLeftSwipe && activeTab === "active") {
      setActiveTab("completed");
    } else if (isRightSwipe && activeTab === "completed") {
      setActiveTab("active");
    }

    setTouchStart(null);
    setTouchEnd(null);
  };

  // Wheel handler for horizontal scroll/swipe simulation
  const onWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      e.preventDefault();
      if (e.deltaX > 0 && activeTab === "active") {
        setActiveTab("completed");
      } else if (e.deltaX < 0 && activeTab === "completed") {
        setActiveTab("active");
      }
    }
  };

  // Reset and load data when tab changes
  useEffect(() => {
    setPage(0);
    if (activeTab === "active") {
      setPurchaseActiveOrders([]);
      setHasMoreActive(true);
      getActivePurchaseOrder(0, true);
    } else {
      setPurchaseAllOrders([]);
      setHasMoreAll(true);
      getAllPurchaseOrder(0, true);
    }
  }, [activeTab]);

  // Infinite scroll detection
  const handleScroll = () => {
    const scrollContainer = document.documentElement;
    const nearBottom =
      scrollContainer.scrollTop + scrollContainer.clientHeight >=
      scrollContainer.scrollHeight - 200; // 200px threshold

    if (
      nearBottom &&
      !isLoading &&
      ((activeTab === "active" && hasMoreActive) ||
        (activeTab === "completed" && hasMoreAll))
    ) {
      loadMore();
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isLoading, activeTab, hasMoreActive, hasMoreAll]);

  const loadMore = () => {
    if (activeTab === "active") {
      getActivePurchaseOrder(page + 1, false);
    } else {
      getAllPurchaseOrder(page + 1, false);
    }
  };

  // Fetch Active Purchase Orders
  const getActivePurchaseOrder = async (
    pageNum: number,
    reset: boolean = false
  ) => {
    if (isLoading && !reset) return;
    setIsLoading(true);
    if (reset) setIsSkeleton(true);

    try {
      const poBy = isSupplier ? "supplier" : "buyer";
      const response = await purchaseOrderService.getActivePurchaseOrder(
        pageNum,
        size,
        poBy,
        supplierId
      );
      const newData = response.data.responseList || [];

      if (reset) {
        setPurchaseActiveOrders(newData);
      } else {
        setPurchaseActiveOrders((prev) => [...prev, ...newData]);
      }

      setPage(pageNum);
      setHasMoreActive(newData.length === size);
    } catch (error) {
      console.error("Error fetching active POs:", error);
      setHasMoreActive(false);
    } finally {
      setIsLoading(false);
      setIsSkeleton(false);
    }
  };

  // Fetch All Purchase Orders
  const getAllPurchaseOrder = async (
    pageNum: number,
    reset: boolean = false
  ) => {
    if (isLoading && !reset) return;
    setIsLoading(true);
    if (reset) setIsSkeleton(true);

    try {
      const poBy = isSupplier ? "supplier" : "buyer";
      const response = await purchaseOrderService.getAllPurchaseOrder(
        supplierId,
        pageNum,
        size,
        poBy
      );
      const newData = response?.data?.responseList || [];

      if (reset) {
        setPurchaseAllOrders(newData);
      } else {
        setPurchaseAllOrders((prev) => [...prev, ...newData]);
      }

      setPage(pageNum);
      setHasMoreAll(newData.length === size);
    } catch (error) {
      console.error("Error fetching all POs:", error);
      setHasMoreAll(false);
    } finally {
      setIsLoading(false);
      setIsSkeleton(false);
    }
  };

  // Date selection handler (you can implement filtering later)
  const handleDateSelectionDone = (value: any) => {
    // Format dates if needed for future filtering
    console.log("Selected range:", value);
    setIsShowCalander(false);
  };

  const handleCalanderClick = () => {
    setIsShowCalander((prev) => !prev);
  };

  const searchInvoiceHandler = async (event: any) => {
    if (event == "") {
      return;
    }
    const inputSearch = event.target.value;

    if (searchAbortController.current) {
      searchAbortController.current.abort();
    }

    const controller = new AbortController();
    searchAbortController.current = controller;

    try {
      const response = await purchaseOrderService.search(inputSearch, {
        signal: controller.signal,
      });

      if(response.statusCode==200){
        const searchPo=response.data;
        setPurchaseAllOrders([searchPo]);
      }

       if(response.statusCode==404){
        const searchPo=response.data;
        setPurchaseAllOrders([]);
      }

      console.log(response);
    } catch (err: any) {
      // if (err?.canceled) return; // ✅ ignore canceled
      console.error(err);
    }
  };

  useEffect(() => {
    const delay = setTimeout(() => {
      searchInvoiceHandler(searchTerm);
    }, 400);

    return () => clearTimeout(delay);
  }, [searchTerm]);

  const getStatusIcon = (status: string): any => {
    switch (status) {
      case "ACTIVE":
      case "UPDATED":
      case "ACCEPTED":
      case "SUPPLIER_ACCEPTED":
        return { color: "#02AE47", Icon: CIRCLE_CHECK, status: status };

      case "SENT_TO_SUPPLIER":
        return { color: "#568EFF", Icon: SENT_ICON, status: status };

      case "CREATION_IN_PROGRESS":
      case "UPDATION_IN_PROGRESS":
      case "Under Review":
      case "CANCELLATION_IN_PROGRESS":
      case "CREATION_IN_PROGRESS":
        return { color: "#ee9025", Icon: WARNING_ICON, status: "Under Review" };

      case "CREATION_FAILED":
      case "UPDATION_FAILED":
      case "CANCEL_FAILED":
      case "CANCELLED":
      case "SUPPLIER_REJECTED":
        return { color: "#e02424", Icon: CANCELLED_ICON, status: status };

      case "SUPPLIER_RETURNED":
        return { color: "#6b7280", Icon: CircleAlert, status: status };

      default:
        return { color: "#4B5563", Icon: CircleAlert, status };
    }
  };

  const backHandler = () => {
    navigate("/dashboard");
  };

  return (
    <PageLayout
      isBottom={false}
      title="Purchase Order History"
      onBack={backHandler}
    >
      <div className="flex flex-col p-4 pt-2">
        {/* Search & Filters */}
        <div className="relative flex justify-between mb-4 gap-2">
          <div className="relative flex-1 flex items-center bg-gray-50 mt-2 border border-[#9A9CB2] rounded-[10px] overflow-hidden">
            <Input
              onChange={(e) => searchInvoiceHandler(e)}
              className="pl-4 pr-10 bg-transparent border-none focus:ring-0 focus:outline-none shadow-none"
              placeholder="Search Invoice Number"
              style={{ boxShadow: "none" }}
            />
            <img
              src={SEARCH_ICON}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 pointer-events-none"
              alt="search"
            />
          </div>
          <div className="flex items-center">
            <Button
              variant="link"
              size="icon"
              onClick={openCalender}
              className="p-0 h-7 w-7 ml-4"
            >
              <img src={CALENDER} className="h-7 w-7" alt="calendar" />
            </Button>
            <Button variant="link" size="icon" className="ml-2">
              <img
                src={RELOAD_ICON}
                className="h-6 w-6 text-[#09A0DC]"
                alt="reload"
              />
            </Button>
          </div>
        </div>

        {/* Tabs */}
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
            <TabsList className="w-full grid grid-cols-2 h-10 mb-4 p-0 bg-transparent border-b border-[#00DBA4]">
              <TabsTrigger
                value="active"
                className="text-[#fff] data-[state=active]:text-[#fff] data-[state=active]:border-b-4 data-[state=active]:bg-transparent data-[state=active]:border-[#00DBA4] data-[state=active]:font-bold rounded-none"
              >
                Active
              </TabsTrigger>
              <TabsTrigger
                value="completed"
                className="text-[#fff] data-[state=active]:text-[#fff] data-[state=active]:border-b-4 data-[state=active]:bg-transparent data-[state=active]:border-[#00DBA4] data-[state=active]:font-bold rounded-none"
              >
                All
              </TabsTrigger>
            </TabsList>

            {/* Active Tab Content */}
            <TabsContent value="active" className="mt-0 overflow-y-auto">
              {isSkeleton && page === 0 ? (
                <ListSupplierSkeleton />
              ) : (
                <div className="space-y-4 pb-32">
                  {purchaseActiveOrders.length > 0 ? (
                    purchaseActiveOrders.map((po) => {
                      const { color, Icon, status } = getStatusIcon(
                        po.status || ""
                      );
                      return (
                        <div
                          key={po.buyerPONumber}
                          onClick={() => handleEditPO(po.buyerPONumber)}
                          className="rounded-[15px] p-4 shadow cursor-pointer bg-[#fff]"
                        >
                          <div className="flex justify-between items-center mb-2">
                            <div>
                              <p className="text-md text-[#042A2F]">
                                PO Number
                              </p>
                              <p className="font-semibold">
                                {po.buyerPONumber}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-md text-[#042A2F]">Status</p>
                              <div className="flex items-center justify-end">
                                <img
                                  className="h-4 w-4 mr-1"
                                  src={Icon}
                                  alt="status"
                                />
                                <span style={{ color }}>{status}</span>
                              </div>
                            </div>
                          </div>
                          <hr />
                          <div className="flex justify-between mt-2">
                            <div>
                              <div className="text-sm text-gray-600">
                                Total PO Value
                              </div>
                              <div className="font-medium">
                                ₹ {po.totalPOValue || 0}
                              </div>
                            </div>
                            <div>
                              <div className="text-sm text-gray-600">
                                Creation Date
                              </div>
                              <div className="font-medium">
                                {po.creationDate || "2025-10-15"}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <Empty />
                  )}

                  {/* Loading Spinner */}
                  {isLoading && (
                    <div className="flex justify-center py-6">
                      <RefreshCw className="animate-spin h-8 w-8 text-[#09A0DC]" />
                    </div>
                  )}

                  {/* End of List Message */}
                  {!hasMoreActive &&
                    purchaseActiveOrders.length > 0 &&
                    !isLoading && (
                      <p className="text-center text-gray-500 py-4">
                        No more purchase orders to load
                      </p>
                    )}
                </div>
              )}
            </TabsContent>

            {/* All Tab Content */}
            <TabsContent value="completed" className="mt-0">
              {isSkeleton && page === 0 ? (
                <ListSupplierSkeleton />
              ) : (
                <div className="space-y-4 pb-32">
                  {purchaseAllOrders.length > 0 ? (
                    purchaseAllOrders.map((po) => {
                      const { color, Icon, status } = getStatusIcon(
                        po.status || ""
                      );
                      return (
                        <div
                          key={po.buyerPONumber}
                          onClick={() => handleEditPO(po.buyerPONumber)}
                          className="rounded-[15px] p-4 shadow cursor-pointer bg-[#fff]"
                        >
                          <div className="flex justify-between items-center mb-2">
                            <div>
                              <p className="text-md text-[#042A2F]">
                                PO Number
                              </p>
                              <p
                                className="font-semibold"
                                style={{ fontSize: "15px" }}
                              >
                                {po.buyerPONumber}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-md text-[#042A2F]">Status</p>
                              <div className="flex items-center justify-end">
                                <img
                                  className="h-4 w-4 mr-1"
                                  src={Icon}
                                  alt="status"
                                />
                                <span style={{ color, fontSize: "15px" }}>
                                  {status}
                                </span>
                              </div>
                            </div>
                          </div>
                          <hr />
                          <div className="flex justify-between mt-2">
                            <div>
                              <div className="text-sm text-gray-600">
                                Total PO Value
                              </div>
                              <div className="font-medium">
                                ₹ {po.totalPOValue || 0}
                              </div>
                            </div>
                            <div>
                              <div className="text-sm text-gray-600">
                                Creation Date
                              </div>
                              <div className="font-medium">
                                {po.creationDate || "2025-10-15"}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <Empty />
                  )}

                  {isLoading && (
                    <div className="flex justify-center py-6">
                      <RefreshCw className="animate-spin h-8 w-8 text-[#09A0DC]" />
                    </div>
                  )}

                  {!hasMoreAll &&
                    purchaseAllOrders.length > 0 &&
                    !isLoading && (
                      <p className="text-center text-gray-500 py-4">
                        No more purchase orders to load
                      </p>
                    )}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Date Range Picker Modal */}
      {isShowCalander && (
        <DateRangePicker
          handleDateSelectionDone={handleDateSelectionDone}
          handleCalanderClose={handleCalanderClick}
          isModalOpen={isShowCalander}
        />
      )}

      {/* Floating Create PO Button */}
      <Button
        onClick={handleCreatePO}
        className="fixed bottom-[75px] right-7 bg-[#0E7077] hover:bg-[#0E7077] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg z-10"
        aria-label="Create Purchase Order"
      >
        <img src={PLUS_ICON} className="h-7 w-7" alt="plus" />
      </Button>

      <BBPSNPSTFooter />
    </PageLayout>
  );
};

export default POHistory;
