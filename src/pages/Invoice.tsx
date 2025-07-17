import React, { useState, useRef, useEffect } from "react";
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
import invoiceService from "@/services/api/invoiceService";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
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

const Invoice = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { buyerDeails } = useAppSelector((state) => state.dashboard);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("due-invoice");
  const tabsRef = useRef<HTMLDivElement>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [dueInvoice, setDueInvoice] = useState([]);

  const handleInvoiceClick = (invoiceId: string, type: string) => {
    dispatch(setInvoiceParams({ invoiceId, type }));
    navigate("/invoice-details", { state: { invoiceId, type } });
  };

  useEffect(() => {
    fetchDueInvoice();
  }, []);

  const fetchDueInvoice = async () => {
    const buyerId = buyerDeails.pan.businesses[0].b2bId;
    let response = await invoiceService.getDueInvoices(buyerId);
    setDueInvoice(response.data.responseList);
  };

  const fetchPendingInvoice = async () => {
    const buyerId = buyerDeails.pan.businesses[0].b2bId;
    let response = await invoiceService.getPendingInvoices(buyerId);
    setDueInvoice(response.data.responseList);
  };

  const fetchAllInvoice = async () => {
    const buyerId = buyerDeails.pan.businesses[0].b2bId;
    let response = await invoiceService.getAllInvoices(buyerId);;
    setDueInvoice(response.data.responseList);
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
      setActiveTab("due-pending");
    }
    if (isLeftSwipe && activeTab === "due-pending") {
      setActiveTab("due-pending");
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
    } else if (isRightSwipe && activeTab === "pending-invoice") {
      setActiveTab("pending-invoice");
    } else if (isRightSwipe && activeTab === "history") {
      setActiveTab("due-invoice");
    }

    setTouchStart(null);
    setTouchEnd(null);
  };

  useEffect(() => {
    if (activeTab === "due-invoice") {
      fetchDueInvoice();
    } else if (activeTab === "pending-invoice") {
      fetchPendingInvoice();
    } else if (activeTab === "history") {
      fetchAllInvoice();
    }
  }, [activeTab]);

  // Handle wheel events for horizontal scroll
  // const onWheel = (e: React.WheelEvent) => {
  //   if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
  //     e.preventDefault();
  //     // alert(`${e.deltaX} ${activeTab}`)
  //     console.log(`${e.deltaX} ${activeTab}`);
  //     if (e.deltaX > 0) {
  //       if (activeTab === "due-invoice") {
  //         setActiveTab("pending-invoice");
  //       } else if (activeTab === "pending-invoice") {
  //         setActiveTab("history");
  //       }
  //     } else {
  //       if (activeTab === "history") {
  //         setActiveTab("pending-invoice");
  //       } else if (activeTab === "pending-invoice") {
  //         setActiveTab("due-invoice");
  //       }
  //     }
  //   }
  // };
  return (
    <PageLayout onBack={() => navigate(-1)} isBottom={false} title="Invoices">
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
          // onWheel={onWheel}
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
              value="due-invoice"
              className="mt-4 transition-opacity duration-300 ease-in-out"
            >
              {dueInvoice.length > 0 ? (
                dueInvoice.map((invoice, index) => (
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
                  <img src={EMPTY_DATA} className=" w-20 h-20" />
                </div>
              )}
            </TabsContent>
            <TabsContent
              value="pending-invoice"
              className="mt-4 transition-opacity duration-300 ease-in-out"
            >
              {dueInvoice.length > 0 ? (
                dueInvoice.map((invoice: any, index: number) => (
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
                  <img src={EMPTY_DATA} className=" w-20 h-20" />
                </div>
              )}
            </TabsContent>
            <TabsContent
              value="history"
              className="mt-4 transition-opacity duration-300 ease-in-out"
            >
              {dueInvoice.length > 0 ? (
                dueInvoice.map((invoice, index) => (
                  <InvoiceCard
                    key={invoice.supplierInvoiceNumber}
                    id={invoice.supplierInvoiceNumber}
                    invoiceType="HISTORY"
                    invoiceDate={invoice.invoiceDate}
                    paymentDueDate={invoice.paymentDueDate}
                    totalValue={invoice.totalInvoiceValue}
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
                  <img src={EMPTY_DATA} className=" w-20 h-20" />
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </PageLayout>
  );
};

export default Invoice;
