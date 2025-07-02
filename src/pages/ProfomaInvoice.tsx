import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageLayout from "../components/PageLayout";
import { useNavigate } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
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
import { useAppDispatch } from "@/store/hooks";
import { setInvoiceParams } from "@/store/slices/invoiceSlice";

interface InvoiceCardProps {
  id: string;
  invoiceType: string;
  invoiceDate: string;
  paymentDueDate: string;
  totalValue: string;
  status: string;
  onClick: () => void;
}

const TABS = ["due-invoice", "history"];

// Mock data generation
const generateRandomDate = () => {
  const start = new Date(2024, 0, 1);
  const end = new Date(2025, 11, 31);
  const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return date.toISOString().split("T")[0]; // Format as YYYY-MM-DD
};

const generatePaymentDueDate = (invoiceDate) => {
  const date = new Date(invoiceDate);
  date.setDate(date.getDate() + 14);
  return date.toISOString().split("T")[0];
};

const statuses = [
  "Unpaid",
  "Partially Paid",
  "Closed",
  "SENT TO BUYER",
  "UNDER REVIEW",
  "ACCEPTED",
  "CANCELLED",
];

const allInvoices = Array.from({ length: 500 }, (_, index) => ({
  supplierInvoiceNumber: `INV-${String(index + 1).padStart(3, "0")}`,
  invoiceType: statuses[index % statuses.length] === "Unpaid" || statuses[index % statuses.length] === "Partially Paid" ? "DUE_INVOICE" : "HISTORY",
  invoiceDate: generateRandomDate(),
  paymentDueDate: "",
  totalValue: Math.floor(10000 + Math.random() * 90000).toLocaleString("en-IN"),
  status: statuses[index % statuses.length],
})).map((invoice) => ({
  ...invoice,
  paymentDueDate: generatePaymentDueDate(invoice.invoiceDate),
}));

const InvoiceCard: React.FC<InvoiceCardProps> = ({
  id,
  invoiceType,
  invoiceDate,
  paymentDueDate,
  totalValue,
  status,
  onClick,
}) => {
  const handleIconColor = (status) => {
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
            <p className="font-semibold">{id}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Invoice Date</p>
            <p className="font-semibold">{invoiceDate}</p>
          </div>
        </div>
        <div className="flex justify-between mb-2">
          <div>
            <p className="text-sm text-gray-500">Payment Due Date</p>
            <p className="font-semibold">{paymentDueDate}</p>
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

const ProfomaInvoice = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("due-invoice");
  const tabsRef = useRef(null);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const [invoices, setInvoices] = useState([]);
  const [filteredInvoices, setFilteredInvoices] = useState([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const loaderRef = useRef(null);

  const handleInvoiceClick = (invoiceId, type) => {
    dispatch(setInvoiceParams({ invoiceId, type }));
    navigate("/profoma-invoice-details", { state: { invoiceId, type } });
  };

  const fetchDueInvoice = async (pageNum) => {
    try {
      console.log(`Fetching due invoices page ${pageNum}`);
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate API delay
      const start = (pageNum - 1) * 10;
      const end = start + 10;
      const dueInvoices = allInvoices
        .filter((invoice) => invoice.invoiceType === "DUE_INVOICE")
        .slice(start, end);
      return dueInvoices;
    } catch (error) {
      console.error("Error fetching due invoices:", error);
      return [];
    }
  };

  const fetchAllInvoice = async (pageNum) => {
    try {
      console.log(`Fetching all invoices page ${pageNum}`);
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate API delay
      const start = (pageNum - 1) * 10;
      const end = start + 10;
      return allInvoices.slice(start, end);
    } catch (error) {
      console.error("Error fetching all invoices:", error);
      return [];
    }
  };

  useEffect(() => {
    setIsLoading(true);
    setPage(1);
    setInvoices([]);
    setFilteredInvoices([]);
    setHasMore(true);
    const fetchInitialData = async () => {
      const data = activeTab === "due-invoice" ? await fetchDueInvoice(1) : await fetchAllInvoice(1);
      setInvoices(data);
      setFilteredInvoices(data);
      setHasMore(data.length === 10);
      setIsLoading(false);
    };
    const timer = setTimeout(fetchInitialData, 1000);
    return () => clearTimeout(timer);
  }, [activeTab]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading && !isLoadingMore) {
          console.log("IntersectionObserver triggered, loading more...");
          setIsLoadingMore(true);
          setPage((prevPage) => prevPage + 1);
        }
      },
      { threshold: 0.5, rootMargin: "100px" }
    );
    if (loaderRef.current) {
      observer.observe(loaderRef.current);
    }
    return () => {
      if (loaderRef.current) {
        observer.unobserve(loaderRef.current);
      }
    };
  }, [hasMore, isLoading, isLoadingMore]);

  useEffect(() => {
    if (page > 1) {
      const fetchMoreData = async () => {
        const data = activeTab === "due-invoice" ? await fetchDueInvoice(page) : await fetchAllInvoice(page);
        setInvoices((prev) => [...prev, ...data]);
        setFilteredInvoices((prev) => [...prev, ...data]);
        setHasMore(data.length === 10);
        setIsLoadingMore(false);
      };
      fetchMoreData();
    }
  }, [page, activeTab]);

  useEffect(() => {
    const filtered = invoices.filter((invoice) =>
      invoice.supplierInvoiceNumber.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredInvoices(filtered);
  }, [invoices, searchTerm]);

  // Swipe logic for touch events
  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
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

  // Swipe logic for mouse events
  const onMouseDown = (e) => {
    setTouchEnd(null);
    setTouchStart(e.clientX);
  };

  const onMouseMove = (e) => {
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

  // Wheel event for horizontal scroll navigation
  const onWheel = (e) => {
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
    <PageLayout
      onBack={() => navigate(-1)}
      isBottom={false}
      title="Profoma Invoice"
    >
      <div className="min-h-[calc(100vh-120px)] p-4 pt-4">
        {/* Search Bar */}
        <div className="relative flex justify-between mb-4 gap-2">
          <div
            className="relative flex-1"
            style={{
              border: "1px solid #9A9CB2",
              borderRadius: "10px",
              overflow: "hidden",
            }}
          >
            <img
              src={SEARCH_ICON}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5"
            />
            <Input
              className="pl-10 bg-gray-50"
              placeholder="Search Invoice Number"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="ml-1">
            <Button variant="link" size="icon">
              <img src={CALENDER} className="h-5 w-5 text-[#09A0DC]" />
            </Button>
            <Button variant="link" size="icon">
              <img src={RELOAD_ICON} className="h-5 w-5 text-[#09A0DC]" />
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
                value="history"
                className="flex-1 h-full data-[state=active]:border-b-4 border-b-2 data-[state=active]:border-[#09A0DC] data-[state=active]:font-semibold rounded-none data-[state=active]:bg-transparent bg-transparent"
              >
                All
              </TabsTrigger>
            </TabsList>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: activeTab === "history" ? 100 : -100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: activeTab === "history" ? -100 : 100 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="mt-4"
              >
                {activeTab === "due-invoice" && (
                  <TabsContent value="due-invoice" className="m-0">
                    <div className="overflow-y-auto" style={{ maxHeight: "calc(100vh - 200px)" }}>
                      {isLoading ? (
                        Array(10)
                          .fill(0)
                          .map((_, index) => <InvoiceSkeleton key={`skeleton-${index}`} />)
                      ) : filteredInvoices.length > 0 ? (
                        filteredInvoices.map((invoice) => (
                          <InvoiceCard
                            key={invoice.supplierInvoiceNumber}
                            id={invoice.supplierInvoiceNumber}
                            invoiceType="DUE_INVOICE"
                            invoiceDate={invoice.invoiceDate}
                            paymentDueDate={invoice.paymentDueDate}
                            totalValue={invoice.totalValue}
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
                      {isLoadingMore && (
                        <div className="mt-4">
                          {Array(5)
                            .fill(0)
                            .map((_, index) => (
                              <InvoiceSkeleton key={`more-skeleton-${index}`} />
                            ))}
                        </div>
                      )}
                      {hasMore && !isLoading && <div ref={loaderRef} className="h-10"></div>}
                    </div>
                  </TabsContent>
                )}
                {activeTab === "history" && (
                  <TabsContent value="history" className="m-0">
                    <div className="overflow-y-auto" style={{ maxHeight: "calc(100vh - 200px)" }}>
                      {isLoading ? (
                        Array(10)
                          .fill(0)
                          .map((_, index) => <InvoiceSkeleton key={`skeleton-${index}`} />)
                      ) : filteredInvoices.length > 0 ? (
                        filteredInvoices.map((invoice) => (
                          <InvoiceCard
                            key={invoice.supplierInvoiceNumber}
                            id={invoice.supplierInvoiceNumber}
                            invoiceType="HISTORY"
                            invoiceDate={invoice.invoiceDate}
                            paymentDueDate={invoice.paymentDueDate}
                            totalValue={invoice.totalValue}
                            status={invoice.status}
                            onClick={() =>
                              handleInvoiceClick(
                                invoice.supplierInvoiceNumber,
                                "HISTORY"
                              )
                            }
                          />
                        ))
                      ) : (
                        <div className="flex justify-center items-center h-[40vh]">
                          <img src={EMPTY_DATA} className="w-20 h-20" />
                        </div>
                      )}
                      {isLoadingMore && (
                        <div className="mt-4">
                          {Array(5)
                            .fill(0)
                            .map((_, index) => (
                              <InvoiceSkeleton key={`more-skeleton-${index}`} />
                            ))}
                        </div>
                      )}
                      {hasMore && !isLoading && <div ref={loaderRef} className="h-10"></div>}
                    </div>
                  </TabsContent>
                )}
              </motion.div>
            </AnimatePresence>
          </Tabs>
        </div>
      </div>
    </PageLayout>
  );
};

export default ProfomaInvoice;