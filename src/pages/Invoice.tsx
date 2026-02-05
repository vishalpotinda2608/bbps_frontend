import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageLayout from "../components/PageLayout";
import { useNavigate } from "react-router-dom";
import { Search, Calendar, RefreshCw } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import {
  BHARAT_CONNECT_1,
  CALENDER,
  CANCELLED_ICON,
  CIRCLE_CHECK,
  EMPTY_DATA,
  PARTIALLY_PAYMENT,
  POWERDBY_NPST_BLACK,
  RELOAD_ICON,
  SEARCH_ICON,
  SENT_ICON,
  WARNING_ICON,
} from "@/constants/images";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import invoiceService from "@/services/invoiceService";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setInvoiceParams } from "@/store/slices/invoiceSlice";
import CalendarModal from "@/components/ui/CalenderModel";
import DateRangePicker from "@/components/ui/DateRangePicker";
import BBPSNPSTFooter from "@/utils/BBPSNPSTFooter";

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
      Unpaid: [WARNING_ICON, "#F6DD00"],
      ACCEPTED: [CIRCLE_CHECK, "#02AE47"],
      APPROVED: [CIRCLE_CHECK, "#02AE47"],
      "PAYMENT INITIATED": [WARNING_ICON, "#F6DD00"],
      "Partially Paid": [PARTIALLY_PAYMENT, "#949494"],
    };
    return {
      icon: colorIcons[status] ? colorIcons[status][0] : [CIRCLE_CHECK],
      color: colorIcons[status] ? colorIcons[status][1] : "#02AE47",
    };
  };

  return (
    <div
      className="bg-[#fff] rounded-[12px] mb-4 overflow-hidden shadow-md"
      onClick={onClick}
    >
      <div className="p-4">
        <div className="flex justify-between mb-2">
          <div>
            <p className="text-md text-[#042A2F] mb-2">
              Proforma Invoice Number
            </p>
            <p className="font-weight-600">{id}</p>
          </div>
          <div className="text-right">
            <p className="text-md text-[#042A2F] mb-2">Status</p>
            <div className="flex items-center">
              <img className="mr-1" src={handleIconColor(status).icon} />
              <span
                className="mr-2"
                style={{ color: handleIconColor(status).color }}
              >
                {status.split(" ").join("_")}
              </span>
            </div>
          </div>
        </div>
        <hr></hr>

        <div className="flex justify-between mb-2 mt-1">
          <div className="flex-1">
            <p className="text-md text-[#515151]">Invoice Number</p>
            <p className="font-weight-600">
              {id.slice(0, 15)} {id.length > 15 && "..."}
            </p>
          </div>
          <div className="text-right flex-1">
            <p className="text-md text-[#515151]">Invoice Date</p>
            <p className="font-weight-600">{invoiceDate || "2025-05-09"}</p>
          </div>
        </div>
        <div className="flex justify-between mb-2">
          <div className="flex-1">
            <p className="text-md text-[#515151]">Payment Due Date</p>
            <p className="font-weight-600">{paymentDueDate || "2025-05-09"}</p>
          </div>
          <div className="text-right flex-1">
            <p className="text-md text-[#515151]">Total Invoice Value</p>
            <p className="font-weight-600">₹ {totalValue}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const InvoiceSkeleton = () => (
  <div className="mb-4">
    <Card className="p-4 rounded-[12px] shadow-md w-full animate-pulse">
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
      <hr />
      <div className="flex justify-between mb-2 mt-2">
        <div>
          <div className="h-4 bg-gray-200 rounded w-24 mb-1"></div>
          <div className="h-5 bg-gray-200 rounded w-32"></div>
        </div>
        <div className="text-right">
          <div className="h-4 bg-gray-200 rounded w-24 mb-1"></div>
          <div className="h-5 bg-gray-200 rounded w-32"></div>
        </div>
      </div>
      <div className="flex justify-between mb-2 mt-2">
        <div>
          <div className="h-4 bg-gray-200 rounded w-24 mb-1"></div>
          <div className="h-5 bg-gray-200 rounded w-32"></div>
        </div>
        <div className="text-right">
          <div className="h-4 bg-gray-200 rounded w-24 mb-1"></div>
          <div className="h-5 bg-gray-200 rounded w-32"></div>
        </div>
      </div>
    </Card>
  </div>
);

const Invoice = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { buyerDeails } = useAppSelector((state) => state.dashboard);
  const { isSupplier } = useAppSelector((state) => state.supplier);
  const { supplierId } = useAppSelector((state) => state.supplier);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("history");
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
  const [isShowCalander, setIsShowCalander] = useState(false);

  const [selectedDateRange, setSelectedDateRange] = useState<
    [Date, Date] | null
  >(null);
  const openCalender = () => setIsShowCalander(true);
  const closeCalender = () => setIsShowCalander(false);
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
      const buyerId = buyerDeails?.pan.businesses[0]?.b2BIds[0]?.b2bId;
      const invoiceBy = isSupplier ? "supplier" : "buyer";
      const response = await invoiceService.getDueInvoices(
        buyerId,
        pageNum - 1,
        10,
        invoiceBy,
        supplierId,
      );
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
      const buyerId = buyerDeails?.pan.businesses[0]?.b2BIds[0]?.b2bId;
      const invoiceBy = isSupplier ? "supplier" : "buyer";
      const response = await invoiceService.getPendingInvoices(
        buyerId,
        pageNum - 1,
        10,
        invoiceBy,
        supplierId,
      );
      if (response.status !== "TS" || !response.success) {
        throw new Error(response.message || "Failed to fetch pending invoices");
      }

      console.log(response);

      const invoices = response.data.responseList;
      console.log(invoices);
      return { invoices, isLastPage: response.data.last };
    } catch (error) {
      console.error("Error fetching pending invoices:", error);
      return { invoices: [], isLastPage: true };
    }
  };

  const fetchAllInvoice = async (pageNum: number) => {
    try {
      console.log(`Fetching all invoices page ${pageNum}`);
      const buyerId = buyerDeails?.pan.businesses[0]?.b2BIds[0]?.b2bId;
      console.log(buyerId);
      const invoiceBy = isSupplier ? "supplier" : "buyer";
      const response = await invoiceService.getAllInvoices(
        buyerId,
        pageNum - 1,
        10,
        invoiceBy,
        supplierId,
      );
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
        { signal: controller.signal },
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
              : historyInvoices,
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
            `IntersectionObserver triggered for ${activeTab}, loading more...`,
          );
          loadMoreData();
        }
      },
      { threshold: 0.1, rootMargin: "200px" },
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
        .includes(searchTerm.toLowerCase()),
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

  const handleDateSelectionDone = (valu) => {
    const startDate = new Date(valu.start);

    const startYear = startDate.getFullYear();
    const startMonth = String(startDate.getMonth() + 1).padStart(2, "0"); // +1 since months are 0-indexed
    const startDay = String(startDate.getDate()).padStart(2, "0");

    const startFormatedDate = `${startYear}-${startMonth}-${startDay}`;

    const endDate = new Date(valu.end);

    const endYear = endDate.getFullYear();
    const endMonth = String(endDate.getMonth() + 1).padStart(2, "0"); // +1 since months are 0-indexed
    const endDay = String(endDate.getDate()).padStart(2, "0");

    const endFormatedDate = `${endYear}-${endMonth}-${endDay}`;
    setIsShowCalander((preValu) => !preValu);
  };

  const handleCalanderClick = () => {
    setIsShowCalander((preValu) => !preValu);
  };

  const handleRefresh = async () => {
    // reset common states
    setIsLoading(true);
    setIsLoadingMore(false);
    setSearchTerm("");
    setFilteredInvoices([]);

    // reset pagination + data based on active tab
    if (activeTab === "due-invoice") {
      setDuePage(1);
      setDueInvoices([]);
      setHasMoreDue(true);

      const { invoices, isLastPage } = await fetchDueInvoice(1);
      setDueInvoices(invoices);
      setFilteredInvoices(invoices);
      setHasMoreDue(!isLastPage);
    }

    if (activeTab === "pending-invoice") {
      setPendingPage(1);
      setPendingInvoices([]);
      setHasMorePending(true);

      const { invoices, isLastPage } = await fetchPendingInvoice(1);
      setPendingInvoices(invoices);
      setFilteredInvoices(invoices);
      setHasMorePending(!isLastPage);
    }

    if (activeTab === "history") {
      setHistoryPage(1);
      setHistoryInvoices([]);
      setHasMoreHistory(true);

      const { invoices, isLastPage } = await fetchAllInvoice(1);
      setHistoryInvoices(invoices);
      setFilteredInvoices(invoices);
      setHasMoreHistory(!isLastPage);
    }

    setIsLoading(false);
  };

  return (
    <PageLayout
      onBack={() => navigate("/dashboard")}
      isBottom={false}
      title="Invoices"
      isLogo={false}
    >
      <div className="min-h-[calc(100vh-120px)] p-4 pt-4">
        <div className="relative flex justify-between mb-4 gap-2">
          <div className="relative flex-1 flex items-center bg-gray-50 border border-[#9A9CB2] rounded-[10px] overflow-hidden">
            <Input
              className="pl-4 pr-10 bg-transparent border-none focus:ring-0 focus:outline-none shadow-none"
              placeholder="Search Invoice Number"
              value={searchTerm}
              onChange={(e) => searchInvoiceHandler(e.target.value)}
              style={{ boxShadow: "none" }}
            />
            <img
              src={SEARCH_ICON}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 pointer-events-none"
            />
          </div>
          <div className="flex justify-between items-center ">
            <Button
              variant="link"
              size="icon"
              onClick={openCalender}
              className="p-0 h-7 w-7 ml-4"
            >
              <img src={CALENDER} className="h-7 w-7 " />
            </Button>
            <Button
              onClick={handleRefresh}
              disabled={isLoading}
              variant="link"
              size="icon"
              className="ml-2"
            >
              <img src={RELOAD_ICON} className="h-6 w-6 text-[#09A0DC]" />
            </Button>
          </div>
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
            <TabsList className="w-full h-12 bg-transparent p-0 flex border-b border-[#00DBA4]">
              <TabsTrigger
                value="due-invoice"
                className="flex-1 text-[#eee] border-[#00DBA4] h-full data-[state=active]:border-b-4 border-b-2 data-[state=active]:border-[#00DBA4] data-[state=active]:font-bold  rounded-none data-[state=active]:bg-transparent  data-[state=active]:text-[#fff] bg-transparent"
              >
                Due Invoice
              </TabsTrigger>
              <TabsTrigger
                value="pending-invoice"
                className="flex-1 text-[#eee] border-[#00DBA4] h-full data-[state=active]:border-b-4 border-b-2 data-[state=active]:border-[#00DBA4] data-[state=active]:font-bold rounded-none data-[state=active]:bg-transparent  data-[state=active]:text-[#fff] bg-transparent"
              >
                Pending Invoice
              </TabsTrigger>
              <TabsTrigger
                value="history"
                className="flex-1 text-[#eee] border-[#00DBA4] h-full data-[state=active]:border-b-4 border-b-2 data-[state=active]:border-[#00DBA4] data-[state=active]:font-bold rounded-none data-[state=active]:bg-transparent  data-[state=active]:text-[#fff] bg-transparent"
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
                                "DUE_INVOICE",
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
                    <div className="flex p-3 fixed bottom-0 left-0 w-full items-center justify-center mt-4 space-x-6  bg-[#79D0B7]">
                      <img
                        src={BHARAT_CONNECT_1}
                        alt="Bharat Connect"
                        className="h-7 w-auto"
                      />
                      <img
                        src={POWERDBY_NPST_BLACK}
                        alt="NPST"
                        className="h-7 w-auto"
                      />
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
                                "PENDING_INVOICE",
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
                      <div className="flex p-3 fixed bottom-0 left-0 w-full items-center justify-center mt-4 space-x-6  bg-[#79D0B7]">
                        <img
                          src={BHARAT_CONNECT_1}
                          alt="Bharat Connect"
                          className="h-7 w-auto"
                        />
                        <img
                          src={POWERDBY_NPST_BLACK}
                          alt="NPST"
                          className="h-7 w-auto"
                        />
                      </div>
                    </div>
                  </TabsContent>
                )}
                {activeTab === "history" && (
                  <TabsContent value="history" className="mt-0 h-full mb-8">
                    <div className="h-[calc(100vh-200px)] overflow-y-auto">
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
                            id={invoice.supplierInvoiceNumber}
                            invoiceType="HISTORY"
                            invoiceDate={invoice.invoiceDate}
                            paymentDueDate={invoice.paymentDueDate}
                            totalValue={invoice.totalInvoiceValue}
                            status={invoice.status}
                            onClick={() =>
                              handleInvoiceClick(
                                invoice.supplierInvoiceNumber,
                                invoice.status,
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
                        <div ref={loaderRef} className="h-10" />
                      )}

                      <BBPSNPSTFooter />
                    </div>
                  </TabsContent>
                )}
              </motion.div>
            </AnimatePresence>
          </Tabs>
        </div>
      </div>
      {isShowCalander && (
        <DateRangePicker
          handleDateSelectionDone={handleDateSelectionDone}
          handleCalanderClose={handleCalanderClick}
          isModalOpen={isShowCalander}
        />
      )}{" "}
    </PageLayout>
  );
};

export default Invoice;
