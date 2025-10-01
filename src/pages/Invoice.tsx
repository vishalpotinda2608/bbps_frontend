import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageLayout from "../components/PageLayout";
import { useNavigate } from "react-router-dom";
import { Search, Calendar, RefreshCw } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import {
  CALENDER,
  CANCELLED_ICON,
  CIRCLE_CHECK,
  EMPTY_DATA,
  PARTIALLY_PAYMENT,
  RELOAD_ICON,
  SEARCH_ICON,
  SENT_ICON,
  WARNING_ICON,
} from "@/constants/images";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import invoiceService from "@/services/api/invoiceService";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setInvoiceParams } from "@/store/slices/invoiceSlice";
import CalendarModal from "@/components/ui/CalenderModel";

interface InvoiceCardProps {
  id: string;
  invoiceType: string;
  invoiceDate: string;
  paymentDueDate: string;
  totalValue: string;
  status: string;
  onClick: () => void;
}

const TABS = ["due-invoice", "pending-invoice", "history"];

const InvoiceCard: React.FC<InvoiceCardProps> = ({
  id,
  invoiceType,
  invoiceDate,
  paymentDueDate,
  totalValue,
  status,
  onClick,
}) => {
  const handleIconColor = (status: string) => {
    const colorIcons = {
      CANCELLED: [CANCELLED_ICON, "#E21B1B"],
      REJECTED: [CANCELLED_ICON, "#E21B1B"],
      Closed: [CIRCLE_CHECK, "#02AE47"],
      CREATED: [CIRCLE_CHECK, "#02AE47"],
      "SENT TO BUYER": [SENT_ICON, "#568EFF"],
      "UNDER REVIEW": [WARNING_ICON, "#F6DD00"],
      Abandoned: [WARNING_ICON, "#F6DD00"],
      UNPAID: [WARNING_ICON, "#F6DD00"],
      ACCEPTED: [CIRCLE_CHECK, "#02AE47"],
      APPROVED: [CIRCLE_CHECK, "#02AE47"],
      "Partially Paid": [PARTIALLY_PAYMENT, "#949494"],
    };
    return { icon: colorIcons[status][0], color: colorIcons[status][1] };
  };

  return (
    <div
      className="bg-white rounded-lg mb-4 overflow-hidden shadow-md"
      onClick={onClick}
    >
      <div className="p-4">
        <div className="flex justify-between mb-2">
          <div>
            <p className="text-sm text-gray-500">Invoice Number</p>
            <p className="font-semibold">
              {id.slice(0, 15)} {id.length > 15 && "..."}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Invoice Date</p>
            <p className="font-semibold">{invoiceDate || "2025-05-09"}</p>
          </div>
        </div>
        <div className="flex justify-between mb-2">
          <div>
            <p className="text-sm text-gray-500">Payment Due Date</p>
            <p className="font-semibold">{paymentDueDate || "2025-05-09"}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Total Invoice Value</p>
            <p className="font-semibold">₹ {totalValue}</p>
          </div>
        </div>
        <div className="flex items-center mt-2">
          <p className="text-sm text-gray-500 mr-2">Status:</p>
          <div className="flex items-center">
            <img className="mr-1" src={handleIconColor(status).icon} />
            <span style={{ color: handleIconColor(status).color }}>
              {status}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

const InvoiceSkeleton = () => (
  <div className="mb-4">
    <Card className="p-4 rounded-lg shadow-md w-full animate-pulse">
      <div className="flex justify-between mb-2">
        <div>
          <div className="h-4 bg-gray-200 rounded w-24 mb-1"></div>
          <div className="h-5 bg-gray-200 rounded w-32"></div>
        </div>
        <div className="text-right">
          <div className="h-4 bg-gray-200 rounded w-24 mb-1"></div>
          <div className="h-5 bg-gray-200 rounded w-32"></div>
        </div>
      </div>
      <div className="flex justify-between mb-2">
        <div>
          <div className="h-4 bg-gray-200 rounded w-24 mb-1"></div>
          <div className="h-5 bg-gray-200 rounded w-32"></div>
        </div>
        <div className="text-right">
          <div className="h-4 bg-gray-200 rounded w-24 mb-1"></div>
          <div className="h-5 bg-gray-200 rounded w-32"></div>
        </div>
      </div>
      <div className="flex items-center mt-2">
        <div className="h-4 bg-gray-200 rounded w-16 mr-2"></div>
        <div className="flex items-center">
          <div className="h-5 w-5 bg-gray-200 rounded-full mr-1"></div>
          <div className="h-5 bg-gray-200 rounded w-20"></div>
        </div>
      </div>
    </Card>
  </div>
);

const Invoice = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { buyerDeails } = useAppSelector((state) => state.dashboard);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("due-invoice");
  const tabsRef = useRef(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [dueInvoices, setDueInvoices] = useState<any[]>([]);
  const [pendingInvoices, setPendingInvoices] = useState<any[]>([]);
  const [historyInvoices, setHistoryInvoices] = useState<any[]>([]);
  const [filteredInvoices, setFilteredInvoices] = useState<any[]>([]);
  const [duePage, setDuePage] = useState(1);
  const [pendingPage, setPendingPage] = useState(1);
  const [historyPage, setHistoryPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMoreDue, setHasMoreDue] = useState(true);
  const [hasMorePending, setHasMorePending] = useState(true);
  const [hasMoreHistory, setHasMoreHistory] = useState(true);
  const loaderRef = useRef<HTMLDivElement>(null);
  const searchAbortController = useRef<AbortController | null>(null);
  const [isCalender, setIsCalender] = useState(false);
  const [selectedDateRange, setSelectedDateRange] = useState<
    [Date, Date] | null
  >(null);
  const openCalender = () => setIsCalender(true);
  const closeCalender = () => setIsCalender(false);
  const handleDateRangeSearch = (range: [Date, Date]) => {
    setSelectedDateRange(range);
    // TODO: filter invoices by date range here
    console.log("Selected date range:", range);
  };

  const handleInvoiceClick = (invoiceId: string, type: string) => {
    dispatch(setInvoiceParams({ invoiceId, type }));
    navigate("/invoice-details", { state: { invoiceId, type } });
  };

  const fetchDueInvoice = async (pageNum: number) => {
    try {
      console.log(`Fetching due invoices page ${pageNum}`);
<<<<<<< HEAD
      const buyerId = buyerDeails.pan.businesses[0].b2bId;
      const response = await invoiceService.getDueInvoices(
        "buyer1",
        pageNum - 1,
        10
      );
=======
      const buyerId = buyerDeails?.pan?.businesses[0]?.b2bId;
      const response = await invoiceService.getDueInvoices('buyer1', pageNum - 1, 10);
>>>>>>> 93902541d08a8632cf831b28cc142b63d8b3526c
      if (response.status !== "TS" || !response.success) {
        throw new Error(response.message || "Failed to fetch due invoices");
      }

      const invoices = response.data.responseList;
      return { invoices, isLastPage: response.data.last };
    } catch (error) {
      console.error("Error fetching due invoices:", error);
      return { invoices: [], isLastPage: true };
    }
  };

  const fetchPendingInvoice = async (pageNum: number) => {
    try {
      console.log(`Fetching pending invoices page ${pageNum}`);
<<<<<<< HEAD
      const buyerId = buyerDeails.pan.businesses[0].b2bId;
      const response = await invoiceService.getPendingInvoices(
        buyerId,
        pageNum - 1,
        10
      );
=======
      const buyerId = buyerDeails?.pan?.businesses[0]?.b2bId;
      const response = await invoiceService.getPendingInvoices(buyerId, pageNum - 1, 10);
>>>>>>> 93902541d08a8632cf831b28cc142b63d8b3526c
      if (response.status !== "TS" || !response.success) {
        throw new Error(response.message || "Failed to fetch pending invoices");
      }

      console.log(response)

      const invoices = response.data.responseList;
      console.log(invoices)
      return { invoices, isLastPage: response.data.last };
    } catch (error) {
      console.error("Error fetching pending invoices:", error);
      return { invoices: [], isLastPage: true };
    }
  };

  const fetchAllInvoice = async (pageNum: number) => {
    try {
      console.log(`Fetching all invoices page ${pageNum}`);
<<<<<<< HEAD
      const buyerId = buyerDeails.pan.businesses[0].b2bId;
      const response = await invoiceService.getAllInvoices(
        "buyer1",
        pageNum - 1,
        10
      );
=======
      const buyerId = buyerDeails?.pan?.businesses[0]?.b2bId;
      const response = await invoiceService.getAllInvoices('buyer1', pageNum - 1, 10);
>>>>>>> 93902541d08a8632cf831b28cc142b63d8b3526c
      if (response.status !== "TS" || !response.success) {
        throw new Error(response.message || "Failed to fetch all invoices");
      }

      const invoices = response.data.responseList;
      return { invoices, isLastPage: response.data.last };
    } catch (error) {
      console.error("Error fetching all invoices:", error);
      return { invoices: [], isLastPage: true };
    }
  };

  const searchInvoiceHandler = async (searchTerm: string) => {
    setSearchTerm(searchTerm);

    // Abort previous search if it exists
    if (searchAbortController.current) {
      searchAbortController.current.abort();
    }
    // Create a new controller for this request
    const controller = new AbortController();
    searchAbortController.current = controller;

    try {
      const buyerId = buyerDeails?.pan?.businesses[0]?.b2bId;
      const response = await invoiceService.searchInvoiceDetails(
        buyerId,
        searchTerm,
        { signal: controller.signal }
      );
      if (response.status !== "TS" || !response.success) {
        throw new Error(response.message || "Failed to search invoices");
      } else {
        setFilteredInvoices([response.data]);
      }
    } catch (error: any) {
      if (error.name === "AbortError") {
        // Request was aborted, do nothing
        return;
      }
      // Handle other errors
      console.error(error);
    }
  };

  const loadMoreData = useCallback(async () => {
    if (isLoading || isLoadingMore) return;

    setIsLoadingMore(true);
    if (activeTab === "due-invoice" && hasMoreDue) {
      const nextPage = duePage + 1;
      const { invoices, isLastPage } = await fetchDueInvoice(nextPage);
      setDueInvoices((prev) => [...prev, ...invoices]);
      setFilteredInvoices((prev) => [...prev, ...invoices]);
      setHasMoreDue(!isLastPage);
      setDuePage(nextPage);
    } else if (activeTab === "pending-invoice" && hasMorePending) {
      const nextPage = pendingPage + 1;
      const { invoices, isLastPage } = await fetchPendingInvoice(nextPage);
      setPendingInvoices((prev) => [...prev, ...invoices]);
      setFilteredInvoices((prev) => [...prev, ...invoices]);
      setHasMorePending(!isLastPage);
      setPendingPage(nextPage);
    } else if (activeTab === "history" && hasMoreHistory) {
      const nextPage = historyPage + 1;
      const { invoices, isLastPage } = await fetchAllInvoice(nextPage);
      setHistoryInvoices((prev) => [...prev, ...invoices]);
      setFilteredInvoices((prev) => [...prev, ...invoices]);
      setHasMoreHistory(!isLastPage);
      setHistoryPage(nextPage);
    }
    setIsLoadingMore(false);
  }, [
    activeTab,
    hasMoreDue,
    hasMorePending,
    hasMoreHistory,
    duePage,
    pendingPage,
    historyPage,
    isLoading,
    isLoadingMore,
  ]);

  useEffect(() => {
    setIsLoading(true); // <-- Set immediately on tab change
    const fetchInitialData = async () => {
      if (activeTab === "due-invoice" && dueInvoices.length === 0) {
        const { invoices, isLastPage } = await fetchDueInvoice(1);
        setDueInvoices(invoices);
        setFilteredInvoices(invoices);
        setHasMoreDue(!isLastPage);
      } else if (
        activeTab === "pending-invoice" &&
        pendingInvoices.length === 0
      ) {
        const { invoices, isLastPage } = await fetchPendingInvoice(1);
        setPendingInvoices(invoices);
        setFilteredInvoices(invoices);
        setHasMorePending(!isLastPage);
      } else if (activeTab === "history" && historyInvoices.length === 0) {
        const { invoices, isLastPage } = await fetchAllInvoice(1);
        setHistoryInvoices(invoices);
        setFilteredInvoices(invoices);
        setHasMoreHistory(!isLastPage);
      } else {
        setFilteredInvoices(
          activeTab === "due-invoice"
            ? dueInvoices
            : activeTab === "pending-invoice"
            ? pendingInvoices
            : historyInvoices
        );
      }
      setIsLoading(false);
    };
    const timer = setTimeout(fetchInitialData, 1000);
    return () => clearTimeout(timer);
  }, [activeTab]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries[0].isIntersecting &&
          (activeTab === "due-invoice"
            ? hasMoreDue
            : activeTab === "pending-invoice"
            ? hasMorePending
            : hasMoreHistory) &&
          !isLoading &&
          !isLoadingMore
        ) {
          console.log(
            `IntersectionObserver triggered for ${activeTab}, loading more...`
          );
          loadMoreData();
        }
      },
      { threshold: 0.1, rootMargin: "200px" }
    );

    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }

    return () => {
      if (loaderRef.current) {
        observer.unobserve(loaderRef.current);
      }
    };
  }, [
    activeTab,
    hasMoreDue,
    hasMorePending,
    hasMoreHistory,
    isLoading,
    isLoadingMore,
    loadMoreData,
  ]);

  useEffect(() => {
    const currentInvoices =
      activeTab === "due-invoice"
        ? dueInvoices
        : activeTab === "pending-invoice"
        ? pendingInvoices
        : historyInvoices;
    const filtered = currentInvoices.filter((invoice) =>
      invoice.supplierInvoiceNumber
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );
    setFilteredInvoices(filtered);
  }, [searchTerm, dueInvoices, pendingInvoices, historyInvoices, activeTab]);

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
    const currentIndex = TABS.indexOf(activeTab);

    if (isLeftSwipe && currentIndex < TABS.length - 1) {
      setActiveTab(TABS[currentIndex + 1]);
    } else if (isRightSwipe && currentIndex > 0) {
      setActiveTab(TABS[currentIndex - 1]);
    }

    setTouchStart(null);
    setTouchEnd(null);
  };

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
    const currentIndex = TABS.indexOf(activeTab);

    if (isLeftSwipe && currentIndex < TABS.length - 1) {
      setActiveTab(TABS[currentIndex + 1]);
    } else if (isRightSwipe && currentIndex > 0) {
      setActiveTab(TABS[currentIndex - 1]);
    }

    setTouchStart(null);
    setTouchEnd(null);
  };

  const onWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      e.preventDefault();
      const currentIndex = TABS.indexOf(activeTab);
      if (e.deltaX > 0 && currentIndex < TABS.length - 1) {
        setActiveTab(TABS[currentIndex + 1]);
      } else if (e.deltaX < 0 && currentIndex > 0) {
        setActiveTab(TABS[currentIndex - 1]);
      }
    }
  };

  return (
    <PageLayout onBack={() => navigate(-1)} isBottom={false} title="Invoices">
      <div className="min-h-[calc(100vh-120px)] p-4 pt-4">
        <div className="relative flex justify-between mb-4 gap-2">
          <div className="relative flex-1 flex items-center bg-gray-50 border border-[#9A9CB2] rounded-[10px] overflow-hidden">
            <img
              src={SEARCH_ICON}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 pointer-events-none"
            />
            <Input
              className="pl-10 pr-10 bg-transparent border-none focus:ring-0 focus:outline-none shadow-none"
              placeholder="Search Invoice Number"
              value={searchTerm}
              onChange={(e) => searchInvoiceHandler(e.target.value)}
              style={{ boxShadow: "none" }}
            />
            <Button
              variant="link"
              size="icon"
              onClick={openCalender}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-0 h-7 w-7"
            >
              <img src={CALENDER} className="h-5 w-5 text-[#09A0DC]" />
            </Button>
          </div>
          <Button variant="link" size="icon" className="ml-2">
            <img src={RELOAD_ICON} className="h-5 w-5 text-[#09A0DC]" />
          </Button>
        </div>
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
            defaultValue="due-invoice"
            className="w-full"
            value={activeTab}
            onValueChange={setActiveTab}
          >
            <TabsList className="w-full h-12 bg-transparent p-0 flex border-b border-gray-200">
              <TabsTrigger
                value="due-invoice"
                className="flex-1 h-full data-[state=active]:border-b-4 border-b-2 data-[state=active]:border-[#09A0DC] data-[state=active]:font-semibold rounded-none data-[state=active]:bg-transparent bg-transparent"
              >
                Due Invoice
              </TabsTrigger>
              <TabsTrigger
                value="pending-invoice"
                className="flex-1 h-full data-[state=active]:border-b-4 border-b-2 data-[state=active]:border-[#09A0DC] data-[state=active]:font-semibold rounded-none data-[state=active]:bg-transparent bg-transparent"
              >
                Pending Invoice
              </TabsTrigger>
              <TabsTrigger
                value="history"
                className="flex-1 h-full data-[state=active]:border-b-4 border-b-2 data-[state=active]:border-[#09A0DC] data-[state=active]:font-semibold rounded-none data-[state=active]:bg-transparent bg-transparent"
              >
                All
              </TabsTrigger>
            </TabsList>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{
                  opacity: 0,
                  x:
                    activeTab === "history"
                      ? 100
                      : activeTab === "pending-invoice"
                      ? 50
                      : -100,
                }}
                animate={{ opacity: 1, x: 0 }}
                exit={{
                  opacity: 0,
                  x:
                    activeTab === "history"
                      ? -100
                      : activeTab === "pending-invoice"
                      ? -50
                      : 100,
                }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="mt-4"
              >
                {activeTab === "due-invoice" && (
                  <TabsContent value="due-invoice" className="m-0">
                    <div
                      className="overflow-y-auto"
                      style={{ maxHeight: "calc(100vh - 200px)" }}
                    >
                      {isLoading ? (
                        Array(10)
                          .fill(0)
                          .map((_, index) => (
                            <InvoiceSkeleton key={`skeleton-${index}`} />
                          ))
                      ) : filteredInvoices.length > 0 ? (
                        filteredInvoices.map((invoice) => (
                          <InvoiceCard
                            key={invoice.supplierInvoiceNumber}
                            id={invoice.supplierInvoiceNumber}
                            invoiceType="DUE_INVOICE"
                            invoiceDate={invoice.invoiceDate}
                            paymentDueDate={invoice.paymentDueDate}
                            totalValue={invoice.totalInvoiceValue}
                            status={invoice.status}
                            onClick={() =>
                              handleInvoiceClick(
                                invoice.supplierInvoiceNumber,
                                "DUE_INVOICE"
                              )
                            }
                          />
                        ))
                      ) : (
                        <div className="flex justify-center items-center h-[40vh]">
                          <img src={EMPTY_DATA} className="w-20 h-20" />
                        </div>
                      )}
                      {hasMoreDue && !isLoading && !isLoadingMore && (
                        <div ref={loaderRef} className="h-10"></div>
                      )}
                    </div>
                  </TabsContent>
                )}
                {activeTab === "pending-invoice" && (
                  <TabsContent value="pending-invoice" className="m-0">
                    <div
                      className="overflow-y-auto"
                      style={{ maxHeight: "calc(100vh - 200px)" }}
                    >
                      {isLoading ? (
                        Array(10)
                          .fill(0)
                          .map((_, index) => (
                            <InvoiceSkeleton key={`skeleton-${index}`} />
                          ))
                      ) : filteredInvoices.length > 0 ? (
                        filteredInvoices.map((invoice) => (
                          <InvoiceCard
                            key={invoice.supplierInvoiceNumber}
                            id={invoice.supplierInvoiceNumber}
                            invoiceType="PENDING_INVOICE"
                            invoiceDate={invoice.invoiceDate}
                            paymentDueDate={invoice.paymentDueDate}
                            totalValue={invoice.totalInvoiceValue}
                            status={invoice.status}
                            onClick={() =>
                              handleInvoiceClick(
                                invoice.supplierInvoiceNumber,
                                "PENDING_INVOICE"
                              )
                            }
                          />
                        ))
                      ) : (
                        <div className="flex justify-center items-center h-[40vh]">
                          <img src={EMPTY_DATA} className="w-20 h-20" />
                        </div>
                      )}
                      {hasMorePending && !isLoading && !isLoadingMore && (
                        <div ref={loaderRef} className="h-10"></div>
                      )}
                    </div>
                  </TabsContent>
                )}
                {activeTab === "history" && (
                  <TabsContent value="history" className="m-0">
                    <div
                      className="overflow-y-auto"
                      style={{ maxHeight: "calc(100vh - 200px)" }}
                    >
                      {isLoading ? (
                        Array(10)
                          .fill(0)
                          .map((_, index) => (
                            <InvoiceSkeleton key={`skeleton-${index}`} />
                          ))
                      ) : filteredInvoices.length > 0 ? (
                        filteredInvoices.map((invoice) => (
                          <InvoiceCard
                            key={invoice.invoiceId}
                            id={invoice.invoiceId}
                            invoiceType="HISTORY"
                            invoiceDate={invoice.invoiceDate}
                            paymentDueDate={invoice.paymentDueDate}
                            totalValue={invoice.totalInvoiceValue}
                            status={invoice.status}
                            onClick={() =>
                              handleInvoiceClick(
                                invoice.invoiceId,
                                invoice.status
                              )
                            }
                          />
                        ))
                      ) : (
                        <div className="flex justify-center items-center h-[40vh]">
                          <img src={EMPTY_DATA} className="w-20 h-20" />
                        </div>
                      )}
                      {hasMoreHistory && !isLoading && !isLoadingMore && (
                        <div ref={loaderRef} className="h-10"></div>
                      )}
                    </div>
                  </TabsContent>
                )}
              </motion.div>
            </AnimatePresence>
          </Tabs>
        </div>
      </div>
      <CalendarModal isOpenModel={isCalender} closeModal={closeCalender} />
    </PageLayout>
  );
};

export default Invoice;
