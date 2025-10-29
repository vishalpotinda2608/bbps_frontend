import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import PageLayout from "@/components/PageLayout";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import {
  INVOICE,
  INVOICE_LOGO1,
  PAYMENT,
  PAYMENT_ICON,
  PI_LOGO,
  PO_ICON,
  PO_LOGO,
  PROFORMA_INVOICE,
  PURCHASE_ORDER,
  RIGHT_CHEVRON,
} from "@/constants/images";
import dashboardService from "@/services/api/dashboardService";
import PoDashboardSkeleton from "@/components/ui/skeleton/PoDashboardSkeleton";
import { CheckCircle } from "lucide-react";
import { onBoardingService } from "@/services";
import { setBuyerDetails } from "@/store/slices/dashboardSlice";
import { debounce } from "lodash";
import { Link } from "react-router-dom";
import { format } from "date-fns";
const cardData = [
  {
    title: "Proforma Invoice",
    image: "/path/to/proforma-icon.png", // Replace with actual image path
    bgColor: "bg-[#4CAF50]", // Green
    borderColor: "border-[#43A047]", // Slightly darker green
  },
  {
    title: "Invoice",
    image: "/path/to/invoice-icon.png", // Replace with actual image path
    bgColor: "bg-[#FF9800]", // Orange
    borderColor: "border-[#F57C00]", // Slightly darker orange
  },
  {
    title: "Payments",
    image: "/path/to/payments-icon.png", // Replace with actual image path
    bgColor: "bg-[#2196F3]", // Blue
    borderColor: "border-[#1976D2]", // Slightly darker blue
  },
  {
    title: "Purchase Orders",
    image: "/path/to/purchase-icon.png", // Replace with actual image path
    bgColor: "bg-[#FFEB3B]", // Yellow
    borderColor: "border-[#FBC02D]", // Slightly darker yellow
  },
];
const Dashboard = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { mobileNumber } = useAppSelector((state) => state.auth);
  const [purchaseOrderCount, setPurchaseOrderCount] = useState(0);
  const [paymentCount, setPaymentCount] = useState(0);
  const [invoiceCount, setInvoiceCount] = useState(0);
  const [proformaInvoiceCount, setProformaInvoiceCount] = useState(0);
  const [isPoSkeleton, setIsPoSkeleton] = useState(false);
  const [isPaymentSkeleton, setIsPaymentSkeleton] = useState(false);
  const [isInvoiceSkeleton, setIsInvoiceSkeleton] = useState(false);
  const [isProformaInvoiceSkeleton, setIsProformaInvoiceSkeleton] =
    useState(false);
  const [activeDuePaymentIndex, setActiveDuePaymentIndex] = useState(0);
  const [activeTransactionIndex, setActiveTransactionIndex] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [duePayments, setDuePayment] = useState([]);
  const duePaymentCarouselRef = useRef(null);
  const transactionCarouselRef = useRef(null);

  const cardData = [
    {
      count: proformaInvoiceCount,
      title: "Proforma Invoice",
      bgColor: "bg-[#3EB290]",
      borderColor: "border-[#3EB290]",
      image: PI_LOGO,
      onClick: () => navigate("/profoma-invoice"),
    },
    {
      count: invoiceCount,
      title: "Invoice",
      bgColor: "bg-[#FF8A71]",
      borderColor: "border-[#FF8A71]",
      image: INVOICE_LOGO1,
      onClick: () => navigate("/invoice"),
    },
    {
      count: paymentCount,
      title: "Payments",
      bgColor: "bg-[#55ACEE]",
      borderColor: "border-[#55ACEE]",
      image: PAYMENT_ICON,
      onClick: () => navigate("/payment"),
    },
    {
      count: purchaseOrderCount,
      title: "Purchase Order",
      bgColor: "bg-[#EECC55]",
      borderColor: "border-[#EECC55]",
      image: PO_LOGO,
      onClick: () => navigate("/po-history"),
    },
  ];

  const getPurchaseOrderCount = async () => {
    try {
      setIsPoSkeleton(true);
      // const response = await dashboardService.getPurchaseOrderCount();
      setPurchaseOrderCount(4);
    } catch (error) {
      console.error("Error fetching purchase order count:", error);
      setPurchaseOrderCount(4);
    } finally {
      setIsPoSkeleton(false);
    }
  };

  const getPaymentDetails = async () => {
    try {
      setIsPaymentSkeleton(true);
      const response: any = await dashboardService.getPaymentDetails("buyer1");
      const latestTransactions = response.data.latestTransactions || [];
      const dueInvoices = response.data.duePayment
        ? [response.data.duePayment]
        : [];
      const paymentCount = response.data.totalPaymentsCount || 0;
      setPaymentCount(paymentCount);
      setTransactions([
        {
          supplierName: "ABC Traders",
          amountPaid: "1,200",
          invoiceNumber: "INV-2001",
          paymentDate: "2025-09-10",
          transactionId: "TXN-789001",
        },
        {
          supplierName: "XYZ Supplies",
          amountPaid: "3,450",
          invoiceNumber: "INV-2002",
          paymentDate: "2025-09-12",
          transactionId: "TXN-789002",
        },
        {
          supplierName: "FreshMart Pvt Ltd",
          amountPaid: "2,800",
          invoiceNumber: "INV-2003",
          paymentDate: "2025-09-15",
          transactionId: "TXN-789003",
        },
        {
          supplierName: "Global Exports",
          amountPaid: "5,000",
          invoiceNumber: "INV-2004",
          paymentDate: "2025-09-18",
          transactionId: "TXN-789004",
        },
        {
          supplierName: "QuickSupply Co.",
          amountPaid: "4,250",
          invoiceNumber: "INV-2005",
          paymentDate: "2025-09-20",
          transactionId: "TXN-789005",
        },
      ]);
      setDuePayment([
        {
          dueDate: "2025-10-05",
          amountDue: "1,500",
          invoiceNumber: "INV-1001",
        },
        {
          dueDate: "2025-10-10",
          amountDue: "2,200",
          invoiceNumber: "INV-1002",
        },
        {
          dueDate: "2025-10-15",
          amountDue: "3,750",
          invoiceNumber: "INV-1003",
        },
        {
          dueDate: "2025-10-20",
          amountDue: "4,100",
          invoiceNumber: "INV-1004",
        },
        {
          dueDate: "2025-10-25",
          amountDue: "5,500",
          invoiceNumber: "INV-1005",
        },
      ]);
    } catch (error) {
      console.error("Error fetching payment details:", error);
      setPaymentCount(0);
      setTransactions([
        {
          supplierName: "ABC Traders",
          amountPaid: "1,200",
          invoiceNumber: "INV-2001",
          paymentDate: "2025-09-10",
          transactionId: "TXN-789001",
        },
        {
          supplierName: "XYZ Supplies",
          amountPaid: "3,450",
          invoiceNumber: "INV-2002",
          paymentDate: "2025-09-12",
          transactionId: "TXN-789002",
        },
        {
          supplierName: "FreshMart Pvt Ltd",
          amountPaid: "2,800",
          invoiceNumber: "INV-2003",
          paymentDate: "2025-09-15",
          transactionId: "TXN-789003",
        },
        {
          supplierName: "Global Exports",
          amountPaid: "5,000",
          invoiceNumber: "INV-2004",
          paymentDate: "2025-09-18",
          transactionId: "TXN-789004",
        },
        {
          supplierName: "QuickSupply Co.",
          amountPaid: "4,250",
          invoiceNumber: "INV-2005",
          paymentDate: "2025-09-20",
          transactionId: "TXN-789005",
        },
      ]);
      setDuePayment([
        {
          dueDate: "2025-10-05",
          amountDue: "1,500",
          invoiceNumber: "INV-1001",
        },
        {
          dueDate: "2025-10-10",
          amountDue: "2,200",
          invoiceNumber: "INV-1002",
        },
        {
          dueDate: "2025-10-15",
          amountDue: "3,750",
          invoiceNumber: "INV-1003",
        },
        {
          dueDate: "2025-10-20",
          amountDue: "4,100",
          invoiceNumber: "INV-1004",
        },
        {
          dueDate: "2025-10-25",
          amountDue: "5,500",
          invoiceNumber: "INV-1005",
        },
      ]);
    } finally {
      setIsPaymentSkeleton(false);
    }
  };

  const getInvoiceCounts = async () => {
    try {
      setIsInvoiceSkeleton(true);
      // const response = await dashboardService.getInvoiceCount();
      setInvoiceCount(2);
    } catch (error) {
      console.error("Error fetching invoice count:", error);
      setInvoiceCount(2);
    } finally {
      setIsInvoiceSkeleton(false);
    }
  };

  const getProformaInvoiceCounts = async () => {
    try {
      setIsProformaInvoiceSkeleton(true);
      // const response = await dashboardService.getProformaInvoiceCount();
      setProformaInvoiceCount(8);
    } catch (error) {
      console.error("Error fetching proforma invoice count:", error);
      setProformaInvoiceCount(8);
    } finally {
      setIsProformaInvoiceSkeleton(false);
    }
  };

  const getBuyerDetails = async () => {
    try {
      const response: any = await onBoardingService.getReviewDetails();
      if (response.statusCode === 200) {
        dispatch(setBuyerDetails(response.data));
      }
    } catch (error) {
      console.error("Error fetching buyer details:", error);
    }
  };

  useEffect(() => {
    getPurchaseOrderCount();
    getPaymentDetails();
    getInvoiceCounts();
    getProformaInvoiceCounts();
    getBuyerDetails();
  }, []);

  // Handle scroll for Due Payment carousel
  const handleDuePaymentScroll = debounce(() => {
    const carousel = duePaymentCarouselRef.current;
    if (carousel && duePayments.length > 0) {
      const scrollLeft = (carousel as any).scrollLeft;
      const itemWidth =
        ((carousel as any).querySelector(".carousel-item")?.offsetWidth || 0) +
          16 || 1;
      const newIndex = Math.min(
        Math.round(scrollLeft / itemWidth),
        duePayments.length - 1
      );
      setActiveDuePaymentIndex(newIndex);
    }
  }, 100);

  // Handle scroll for Transaction carousel
  const handleTransactionScroll = debounce(() => {
    const carousel = transactionCarouselRef.current;
    if (carousel && transactions.length > 0) {
      const scrollLeft = (carousel as any).scrollLeft;
      const itemWidth =
        ((carousel as any).querySelector(".carousel-item")?.offsetWidth || 0) +
          16 || 1;
      const newIndex = Math.min(
        Math.round(scrollLeft / itemWidth),
        transactions.length - 1
      );
      setActiveTransactionIndex(newIndex);
    }
  }, 100);

  useEffect(() => {
    const dueCarousel: any = duePaymentCarouselRef.current;
    const transactionCarousel: any = transactionCarouselRef.current;
    if (dueCarousel) {
      dueCarousel.addEventListener("scroll", handleDuePaymentScroll);
    }
    if (transactionCarousel) {
      transactionCarousel.addEventListener("scroll", handleTransactionScroll);
    }
    return () => {
      if (dueCarousel) {
        dueCarousel.removeEventListener("scroll", handleDuePaymentScroll);
      }
      if (transactionCarousel) {
        transactionCarousel.removeEventListener(
          "scroll",
          handleTransactionScroll
        );
      }
    };
  }, [transactions, duePayments]);

  const Loadder = () => {
    return (
      <div role="status">
        <svg
          aria-hidden="true"
          className="inline w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-purple-500"
          viewBox="0 0 100 101"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
            fill="currentColor"
          />
          <path
            d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
            fill="currentFill"
          />
        </svg>
        <span className="sr-only">Loading...</span>
      </div>
    );
  };

  const duePaymentSkeletonUI = () => {
    return (
      <Card className="p-4 rounded-[9px] inset-shadow-2xs w-full animate-pulse ">
        <div className="flex justify-between mb-1">
          <div className="h-4 bg-gray-300 rounded w-20"></div>
          <div className="h-4 bg-gray-300 rounded w-24"></div>
        </div>
        <div className="flex justify-between mb-3">
          <div className="h-4 bg-gray-300 rounded w-28"></div>
          <div className="h-4 bg-gray-300 rounded w-20"></div>
        </div>
        <div className="flex justify-between mb-1">
          <div>
            <div className="h-4 bg-gray-300 rounded w-24 mb-1"></div>
            <div className="h-4 bg-gray-300 rounded w-32"></div>
          </div>
          <div>
            <div className="h-8 bg-gray-300 rounded-full px-6"></div>
          </div>
        </div>
      </Card>
    );
  };

  const latestTransSkeletonUI = () => {
    return (
      <Card className="p-4 rounded-[9px] inset-shadow-2xs w-full animate-pulse">
        <div className="flex justify-between mb-1">
          <div>
            <div className="h-4 bg-gray-300 rounded w-28 mb-1"></div>
            <div className="h-4 bg-gray-300 rounded w-36"></div>
          </div>
          <div className="h-4 bg-green-200 rounded w-24"></div>
        </div>
        <div className="flex w-full justify-between">
          <div className="mb-1">
            <div className="h-4 bg-gray-300 rounded w-24 mb-1"></div>
            <div className="h-4 bg-gray-300 round/starteded w-32"></div>
          </div>
          <div className="mb-2">
            <div className="h-4 bg-gray-300 rounded w-20 mb-1"></div>
            <div className="h-4 bg-gray-300 rounded w-24"></div>
          </div>
        </div>
        <div className="flex w-full justify-between">
          <div className="mb-1">
            <div className="h-4 bg-gray-300 rounded w-28 mb-1"></div>
            <div className="h-4 bg-gray-300 rounded w-40"></div>
          </div>
        </div>
      </Card>
    );
  };

  return (
    <PageLayout isHeader={false} title="" onBack={() => navigate(-1)}>
      <div className="px-0 py-0">
        <div className="relative">
          <div className="absolute inset-0" />
          <div className="relative px-4 pt-6 pb-4">
            <DashboardHeader />
            <div style={{ height: 50 }} />

            <div className="mb-4">
              <p className="text-white font-semibold text-lg">Good Morning</p>
              <p className="text-white/90 text-sm">Hi, Diwakar Patel</p>
            </div>

            <div className="bg-[#699499] p-4 rounded-[15px]">
              <div className="flex justify-around items-start">
                {cardData.map((card, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center"
                    style={{ minWidth: "75px" }}
                  >
                    <div
                      onClick={card.onClick}
                      className={`flex justify-center items-center p-3 h-[70px] w-[70px] rounded-full ${card.bgColor} ${card.borderColor} border-2`}
                    >
                      <img
                        src={card.image}
                        alt={card.title}
                        style={{ height: "30px", width: "30px" }}
                        className="object-contain"
                      />
                    </div>
                    <p
                      className="text-sm mt-2 text-[#fff]"
                      style={{
                        maxWidth: "100px",
                        whiteSpace: "normal",
                        textAlign: "center",
                      }}
                    >
                      {card.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative px-4 pt-2 pb-6 bg-white rounded-t-[24px] -mt-3">
            <div className="flex space-x-2 mb-4">
              <Button
                variant="outline"
                className="flex-1 bg-white border-[#fff] text-[#fff] rounded-full"
                onClick={() => navigate("/search")}
              >
                Search Supplier
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate("/saved-supplier")}
                className="flex-1 w-full bg-white border-[#fff] text-[#fff] rounded-full"
              >
                Supplier List
              </Button>
            </div>

            <div className="mb-4">
              <div className="flex justify-between items-center mb-2 ">
                <h2 className="font-bold opacity-80 text-lg text-[#FFFFFF]">
                  Due Payments
                </h2>
                <Link
                  to="/payment"
                  className="text-[var(--color-primary)] text-lg"
                >
                  <img src={RIGHT_CHEVRON} style={{ height: "25px" }} />
                </Link>
              </div>
              <div
                className="flex overflow-x-auto space-x-4 pb-4 snap-x snap-mandatory "
                ref={duePaymentCarouselRef}
              >
                {duePayments.length > 0 ? (
                  duePayments.map((duePayment, index) => (
                    <div
                      key={index}
                      className="flex-none w-full carousel-item snap-start"
                    >
                      {!isPaymentSkeleton ? (
                        <Card className="p-6 rounded-[12px] shadow-sm w-full bg-[#fff] pb-4">
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#3EB290] text-white font-semibold">
                                {"Vishal Potinda"
                                  .split(" ")
                                  .map((n) => n[0])
                                  .slice(0, 2)
                                  .join("")
                                  .toUpperCase()}
                              </div>
                              <div>
                                <p className="text-base font-medium text-gray-900">
                                  {"Vishal Potinda"}
                                </p>
                                <p className="text-sm text-gray-500">
                                  Invoice No. {"0480834"}
                                </p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-xs text-gray-500">
                                {format(
                                  new Date("2025-04-05T15:45:00"),
                                  "hh:mm a,"
                                )}
                              </p>
                              <p className="text-xs text-gray-500">
                                {format(
                                  new Date("2025-04-05T15:45:00"),
                                  "dd MMM yyyy"
                                )}
                              </p>
                            </div>
                          </div>
                          <hr />

                          <div className="flex justify-between mt-3">
                            <div>
                              <p className="text-sm text-gray-500">
                                Amount Due
                              </p>
                              <p className="text-sm font-medium text-[#FFBB00]">
                                ₹ 50000.00 /-
                              </p>
                            </div>
                            <div>
                              <Button
                                className="rounded-[12px] bg-[#0E7077] px-7 pt-1 pb-1"
                                onClick={() =>
                                  navigate(
                                    `/payment/due-invoice/${
                                      (duePayment as any).invoiceNumber
                                    }`
                                  )
                                }
                              >
                                Pay
                              </Button>
                            </div>
                          </div>
                        </Card>
                      ) : (
                        duePaymentSkeletonUI()
                      )}
                    </div>
                  ))
                ) : (
                  <div
                    className="w-full flex overflow-x-auto space-x-4 pb-4 snap-x snap-mandatory scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100"
                    role="region"
                    aria-label="Due payments carousel"
                  >
                    <div
                      className="flex-none w-80 sm:w-96 max-w-full snap-start"
                      role="group"
                      aria-label="No due payments"
                    >
                      <div className="p-6 rounded-2xl shadow-md bg-white text-center border border-gray-200">
                        <div className="flex flex-col items-center space-y-4">
                          <div className="w-14 h-14 flex items-center justify-center bg-green-100 rounded-full">
                            <CheckCircle className="w-8 h-8 text-green-600" />
                          </div>
                          <p className="text-base text-gray-700 font-semibold">
                            You're all caught up!
                          </p>
                          <p className="text-sm text-gray-500">
                            No due payments at the moment.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div className="flex justify-center mt-2">
                <div className="flex space-x-1">
                  {duePayments.length > 0 &&
                    duePayments.map((_, index) => (
                      <Badge
                        key={index}
                        className={`w-2 h-2 rounded-full p-0 ${
                          index === activeDuePaymentIndex
                            ? "bg-[#0E7077]"
                            : "bg-gray-300"
                        }`}
                      />
                    ))}
                </div>
              </div>
            </div>

            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <h2 className="font-bold opacity-80 text-lg text-[#fff]">
                  Latest Transactions
                </h2>
                <Link
                  to="/payment"
                  className="text-[var(--color-primary)] text-lg"
                >
                  <img src={RIGHT_CHEVRON} style={{ height: "25px" }} />
                </Link>
              </div>
              <div
                className="flex overflow-x-auto space-x-4 pb-4 snap-x snap-mandatory"
                ref={transactionCarouselRef}
              >
                {transactions.length > 0 ? (
                  transactions.map((transaction, index) => (
                    <div
                      key={index}
                      className="flex-none w-full carousel-item snap-start"
                    >
                      {!isPaymentSkeleton ? (
                        <Card
                          className="p-6 rounded-[12px] shadow-sm w-full pb-2"
                          onClick={() => {
                            navigate(
                              `/payment/history/${
                                (transaction as any).invoiceNumber
                              }`
                            );
                          }}
                        >

                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FF8A71] text-white font-semibold">
                                {"Vishal Potinda"
                                  .split(" ")
                                  .map((n) => n[0])
                                  .slice(0, 2)
                                  .join("")
                                  .toUpperCase()}
                              </div>
                              <div>
                                <p className="text-base font-medium text-gray-900">
                                  {"Vishal Potinda"}
                                </p>
                                <p className="text-sm text-gray-500">
                                  04/05/2025, 03:45 pm
                                </p>
                              </div>
                            </div>
                            <div className="text-right">
                               <p className="text-sm font-medium text-[#2AB500]">
                                ₹ 50000.00 /-
                              </p>
                              
                               <p className="text-sm font-medium mt-1">
                                <span className="bg-[#2AB500] p-[2px] pl-2 pr-2 pb-1 rounded-[5px] text-[#fff]">Success</span>
                              </p>
                            </div>
                          </div>
                        </Card>
                      ) : (
                        latestTransSkeletonUI()
                      )}
                    </div>
                  ))
                ) : (
                  <div
                    className="w-full flex overflow-x-auto space-x-4 pb-4 snap-x snap-mandatory"
                    role="region"
                    aria-label="Transactions carousel"
                  >
                    <div
                      className="flex-none w-80 sm:w-96 max-w-full snap-start"
                      role="group"
                      aria-label="No transactions"
                    >
                      <div className="p-6 rounded-2xl shadow-md bg-white text-center border border-gray-200">
                        <div className="flex flex-col items-center space-y-4">
                          <div className="w-14 h-14 flex items-center justify-center bg-green-100 rounded-full">
                            <CheckCircle className="w-8 h-8 text-green-600" />
                          </div>
                          <p className="text-base text-gray-700 font-semibold">
                            No transactions yet!
                          </p>
                          <p className="text-sm text-gray-500">
                            Your recent transactions will appear here.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div className="flex justify-center mt-2">
                <div className="flex space-x-1">
                  {transactions.length > 0 &&
                    transactions.map((_, index) => (
                      <Badge
                        key={index}
                        className={`w-2 h-2 rounded-full p-0 ${
                          index === activeTransactionIndex
                            ? "bg-[#0E7077]"
                            : "bg-gray-300"
                        }`}
                      />
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Dashboard;
