import React, { useState, useRef } from "react";
import PageLayout from "../components/PageLayout";
import { useNavigate } from "react-router-dom";
import { Search, Calendar, RefreshCw } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import {
  CALENDER,
  CANCELLED_ICON,
  CIRCLE_CHECK,
  PARTIALLY_PAYMENT,
  RELOAD_ICON,
  SEARCH_ICON,
  SENT_ICON,
  WARNING_ICON,
} from "@/constants/images";
import { Button } from "@/components/ui/button";

// Mock invoice data
const MOCK_INVOICES = [
  {
    id: "001232",
    invoiceDate: "26 - 01 - 2025",
    paymentDueDate: "29 - 01 - 2025",
    totalValue: "₹ 1000.00",
    status: "Accepted",
    statusColor: "green",
  },
  {
    id: "001232",
    invoiceDate: "26 - 01 - 2025",
    paymentDueDate: "29 - 01 - 2025",
    totalValue: "₹ 1000.00",
    status: "Partially Paid",
    statusColor: "yellow",
  },
];

const MOCK_INVOICES_HISTORY = [
  {
    id: "001232",
    invoiceDate: "26 - 01 - 2025",
    paymentDueDate: "29 - 01 - 2025",
    totalValue: "₹ 1000.00",
    status: "Cancelled",
    statusColor: "#E21B1B",
  },
  {
    id: "001232",
    invoiceDate: "26 - 01 - 2025",
    paymentDueDate: "29 - 01 - 2025",
    totalValue: "₹ 1000.00",
    status: "Closed",
    statusColor: "#02AE47",
  },
  {
    id: "001232",
    invoiceDate: "26 - 01 - 2025",
    paymentDueDate: "29 - 01 - 2025",
    totalValue: "₹ 1000.00",
    status: "Abandoned",
    statusColor: "#F6DD00",
  },
  {
    id: "001232",
    invoiceDate: "26 - 01 - 2025",
    paymentDueDate: "29 - 01 - 2025",
    totalValue: "₹ 1000.00",
    status: "Sent to Buyer",
    statusColor: "#568EFF",
  },
  {
    id: "001232",
    invoiceDate: "26 - 01 - 2025",
    paymentDueDate: "29 - 01 - 2025",
    totalValue: "₹ 1000.00",
    status: "Accepted",
    statusColor: "#02AE47",
  },
  {
    id: "001232",
    invoiceDate: "26 - 01 - 2025",
    paymentDueDate: "29 - 01 - 2025",
    totalValue: "₹ 1000.00",
    status: "Partially Paid",
    statusColor: "#949494",
  },
];

interface InvoiceCardProps {
  id: string;
  invoiceType: string;
  invoiceDate: string;
  paymentDueDate: string;
  totalValue: string;
  status: string;
  statusColor: string;
  onClick: () => void;
}

const InvoiceCard: React.FC<InvoiceCardProps> = ({
  id,
  invoiceType,
  invoiceDate,
  paymentDueDate,
  totalValue,
  status,
  statusColor,
  onClick,
}) => {
  const handleIconColor = (status) => {
    const colorIcons = {
      Cancelled: [CANCELLED_ICON, "#E21B1B"],
      Closed: [CIRCLE_CHECK, "#02AE47"],
      "Sent to Buyer": [SENT_ICON, "#568EFF"],
      Abandoned: [WARNING_ICON, "#F6DD00"],
      Accepted: [CIRCLE_CHECK, "#02AE47"],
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
            <p className="font-semibold">{totalValue}</p>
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

const Invoice = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("due-invoice");
  const tabsRef = useRef<HTMLDivElement>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const handleInvoiceClick = (invoiceId: string, type: string) => {
    navigate("/invoice-details", { state: { invoiceId, type } });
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

    if (isLeftSwipe && activeTab === "due-invoice") {
      setActiveTab("history");
    }
    if (isRightSwipe && activeTab === "history") {
      setActiveTab("due-invoice");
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

    if (isLeftSwipe && activeTab === "due-invoice") {
      setActiveTab("history");
    } else if (isRightSwipe && activeTab === "history") {
      setActiveTab("due-invoice");
    }

    setTouchStart(null);
    setTouchEnd(null);
  };

  // Handle wheel events for horizontal scroll
  const onWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      e.preventDefault();
      if (e.deltaX > 0 && activeTab === "due-invoice") {
        setActiveTab("history");
      } else if (e.deltaX < 0 && activeTab === "history") {
        setActiveTab("due-invoice");
      }
    }
  };

  return (
    <PageLayout
      onBack={() => navigate("/saved-supplier")}
      isBottom={false}
      title="Invoices"
    >
      <div className="min-h-[calc(100vh-120px)] p-4 pt-4">
        {/* Search Bar */}
        <div className="relative flex justify-between mb-4 gap- 2">
          <div
            className="relative flex-1 "
            style={{
              border: "1px solid #9A9CB2",
              borderRadius: "10px",
              overflow: "hidden",
            }}
          >
            <img
              src={SEARCH_ICON}
              className="absolute left-3 top-1/2 transform -translate-y-1/2  w-5 h-5"
            />
            <Input
              className="pl-10 bg-gray-50"
              placeholder="Search Invoice Number"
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
            <TabsContent
              value="pending-invoice"
              className="mt-4 transition-opacity duration-300 ease-in-out"
            >
              {MOCK_INVOICES.map((invoice, index) => (
                <InvoiceCard
                  key={`due-${index}`}
                  id={invoice.id}
                  invoiceType="DUE_INVOICE"
                  invoiceDate={invoice.invoiceDate}
                  paymentDueDate={invoice.paymentDueDate}
                  totalValue={invoice.totalValue}
                  status={invoice.status}
                  statusColor={invoice.statusColor}
                  onClick={() => handleInvoiceClick(invoice.id, "DUE_INVOICE")}
                />
              ))}
            </TabsContent>
            <TabsContent
              value="due-invoice"
              className="mt-4 transition-opacity duration-300 ease-in-out"
            >
              {MOCK_INVOICES.map((invoice, index) => (
                <InvoiceCard
                  key={`pending-${index}`}
                  id={invoice.id}
                  invoiceType="DUE_INVOICE"
                  invoiceDate={invoice.invoiceDate}
                  paymentDueDate={invoice.paymentDueDate}
                  totalValue={invoice.totalValue}
                  status={invoice.status}
                  statusColor={invoice.statusColor}
                  onClick={() => handleInvoiceClick(invoice.id, "DUE_INVOICE")}
                />
              ))}
            </TabsContent>
            <TabsContent
              value="history"
              className="mt-4 transition-opacity duration-300 ease-in-out"
            >
              {MOCK_INVOICES_HISTORY.map((invoice, index) => (
                <InvoiceCard
                  key={`history-${index}`}
                  invoiceType="HISTORY"
                  id={invoice.id}
                  invoiceDate={invoice.invoiceDate}
                  paymentDueDate={invoice.paymentDueDate}
                  totalValue={invoice.totalValue}
                  status={invoice.status}
                  statusColor={invoice.statusColor}
                  onClick={() => handleInvoiceClick(invoice.id, "HISTORY")}
                />
              ))}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </PageLayout>
  );
};

export default Invoice;
