import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import PageLayout from "@/components/PageLayout";
import { useAppSelector } from "@/store/hooks";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import {
  INVOICE,
  PAYMENT,
  PROFORMA_INVOICE,
  PURCHASE_ORDER,
} from "@/constants/images";
import dashboardService from "@/services/api/dashboardService";
import PoDashboardSkeleton from "@/components/ui/skeleton/PoDashboardSkeleton";

const duePayments = [
  {
    date: "2025-06-01",
    amount: "₹2,500",
    invoiceNumber: "INV-001",
  },
  {
    date: "2025-06-05",
    amount: "₹1,800",
    invoiceNumber: "INV-002",
  },
  {
    date: "2025-06-10",
    amount: "₹3,200",
    invoiceNumber: "INV-003",
  },
  {
    date: "2025-06-15",
    amount: "₹950",
    invoiceNumber: "INV-004",
  },
  {
    date: "2025-06-20",
    amount: "₹4,750",
    invoiceNumber: "INV-005",
  },
  {
    date: "2025-06-25",
    amount: "₹2,150",
    invoiceNumber: "INV-006",
  },
  {
    date: "2025-06-28",
    amount: "₹3,900",
    invoiceNumber: "INV-007",
  },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const { mobileNumber } = useAppSelector((state) => state.auth);
  const [purchaseOrderCount, setPurchaseOrderCount] = useState(0);
  const [isPoSkeleton, setIsPoSkeleton] = useState(false);
  const [activeDuePaymentIndex, setActiveDuePaymentIndex] = useState(0);
  const [activeTransactionIndex, setActiveTransactionIndex] = useState(0);
  const duePaymentCarouselRef = useRef(null);
  const transactionCarouselRef = useRef(null);

  const cardData = [
    {
      count: 10,
      title: "Proforma Invoice",
      bgColor: "bg-[#FFC983]",
      borderColor: "border-[#F1B262]",
      image: PROFORMA_INVOICE,
      onClick: () => console.log("Proforma Invoice clicked"),
    },
    {
      count: 12,
      title: "Invoice",
      bgColor: "bg-[#FFEF89]",
      borderColor: "border-[#F3E061]",
      image: INVOICE,
      onClick: () => navigate("/invoice"),
    },
    {
      count: 10,
      title: "Payments",
      bgColor: "bg-[#A5FFC6]",
      borderColor: "border-[#8DECB0]",
      image: PAYMENT,
      onClick: () => navigate("/payment"),
    },
    {
      count: 10,
      title: "Purchase Order",
      bgColor: "bg-[#E2C3FF]",
      borderColor: "border-[#D3B7EE]",
      image: PURCHASE_ORDER,
      onClick: () => navigate("/po-history"),
    },
  ];

  const transactions = [
    {
      supplierName: "Diwakar Patel",
      date: "Wed, 5 Jul 2024, 11:00pm",
      invoiceNumber: "123",
      amount: "₹ 1,50,000/-",
      transactionId: "f1e4d49a-563x-5678",
    },
    {
      supplierName: "Diwakar Patel",
      date: "Wed, 5 Jul 2024, 11:00pm",
      invoiceNumber: "001232",
      amount: "₹ 1,50,000/-",
      transactionId: "f1e4d49a-563x-5678",
    },
  ];

  const getPurchaseOrderCount = async () => {
    setIsPoSkeleton(true);
    const response = await dashboardService.getPurchaseOrderCount();
    setPurchaseOrderCount(response.data.count);
    setIsPoSkeleton(false);
  };

  useEffect(() => {
    getPurchaseOrderCount();
  }, []);

  // Handle scroll for Due Payment carousel
  const handleDuePaymentScroll = () => {
    const carousel = duePaymentCarouselRef.current;
    if (carousel) {
      const scrollLeft = carousel.scrollLeft;
      const itemWidth =
        carousel.querySelector(".carousel-item").offsetWidth + 16; // Including margin (space-x-4 = 16px)
      const newIndex = Math.min(
        Math.round(scrollLeft / itemWidth),
        duePayments.length - 1
      );
      setActiveDuePaymentIndex(newIndex);
    }
  };

  // Handle scroll for Transaction carousel
  const handleTransactionScroll = () => {
    const carousel = transactionCarouselRef.current;
    if (carousel) {
      const scrollLeft = carousel.scrollLeft;
      const itemWidth =
        carousel.querySelector(".carousel-item").offsetWidth + 16; // Including margin (space-x-4 = 16px)
      const newIndex = Math.min(
        Math.round(scrollLeft / itemWidth),
        transactions.length - 1
      );
      setActiveTransactionIndex(newIndex);
    }
  };

  useEffect(() => {
    const dueCarousel = duePaymentCarouselRef.current;
    const transactionCarousel = transactionCarouselRef.current;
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
  }, []);

  return (
    <PageLayout isHeader={false} title="" onBack={() => navigate(-1)}>
      <div className="px-4 py-2 pt-6">
        <DashboardHeader />
        <div style={{ height: 56 }} />

        <div className="flex space-x-2 mb-4">
          <Button
            variant="outline"
            className="flex-1 bg-white border-[var(--color-primary-border)] text-[var(--color-primary)] rounded-full"
            onClick={() => navigate("/search")}
          >
            Search Supplier
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate("/saved-supplier")}
            className="flex-1 w-full bg-white border-[var(--color-primary)] text-[var(--color-primary)] rounded-full"
          >
            Supplier List
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <Card
              className={`p-3 h-[136px] rounded-[12px] ${cardData[0].bgColor} ${cardData[0].borderColor}`}
              onClick={cardData[0].onClick}
            >
              <div className="flex justify-end mr-3">
                <img
                  src={cardData[0].image}
                  alt={cardData[0].title}
                  style={{ height: "60px" }}
                  className="object-contain"
                />
              </div>
              <div>
                <p className="font-bold text-lg text-[#5A5A5A]">
                  {cardData[0].count}
                </p>
                <p className="text-sm text-[#5A5A5A]">{cardData[0].title}</p>
              </div>
            </Card>
            <Card
              className={`p-3 h-[78px] mt-2 flex justify-between rounded-[12px] ${cardData[2].bgColor} ${cardData[2].borderColor}`}
              onClick={cardData[2].onClick}
            >
              <div>
                <p className="font-bold text-lg text-[#5A5A5A]">
                  {cardData[2].count}
                </p>
                <p className="text-sm text-[#5A5A5A]">{cardData[2].title}</p>
              </div>
              <div className="flex">
                <img
                  src={cardData[2].image}
                  alt={cardData[2].title}
                  className="w-12 h-12 object-contain"
                />
              </div>
            </Card>
          </div>
          <div>
            <Card
              className={`p-3 h-[78px] flex justify-between rounded-[12px] ${cardData[1].bgColor} ${cardData[1].borderColor}`}
              onClick={cardData[1].onClick}
            >
              <div>
                <p className="font-bold text-lg text-[#5A5A5A]">
                  {cardData[1].count}
                </p>
                <p className="text-sm text-[#5A5A5A]">{cardData[1].title}</p>
              </div>
              <div className="flex">
                <img
                  src={cardData[1].image}
                  alt={cardData[1].title}
                  className="w-12 h-12 object-contain"
                />
              </div>
            </Card>
            {isPoSkeleton ? (
              <Card
                className={`p-3 mt-2 h-[136px] rounded-[12px] ${cardData[3].bgColor} ${cardData[3].borderColor}`}
                onClick={cardData[3].onClick}
              >
                <div className="flex justify-end mr-3">
                  <img
                    src={cardData[3].image}
                    alt={cardData[3].title}
                    style={{ height: "60px" }}
                    className="object-contain"
                  />
                </div>
                <div>
                  <p className="font-bold text-lg text-[#5A5A5A]">
                    {purchaseOrderCount}
                  </p>
                  <p className="text-sm text-[#5A5A5A]">{cardData[3].title}</p>
                </div>
              </Card>
            ) : (
              <PoDashboardSkeleton />
            )}
          </div>
        </div>

        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <h2 className="font-bold opacity-80 text-lg">Due Payment</h2>
            <a href="#" className="text-[var(--color-primary)] text-lg">
              All Due Payment
            </a>
          </div>
          <div
            className="flex overflow-x-auto space-x-4 pb-4 snap-x snap-mandatory"
            ref={duePaymentCarouselRef}
          >
            {duePayments.map((duePayment, index) => (
              <div
                key={index}
                className="flex-none w-80 carousel-item snap-start"
              >
                <Card className="p-4 rounded-[9px] inset-shadow-2xs w-full">
                  <div className="flex justify-between mb-1">
                    <p className="text-sm text-gray-500">Date</p>
                    <p className="text-sm text-gray-500">Amount Due</p>
                  </div>
                  <div className="flex justify-between mb-3">
                    <p className="text-sm font-medium">{duePayment.date}</p>
                    <p className="text-sm font-medium text-[#E8D100]">
                      {duePayment.amount}
                    </p>
                  </div>
                  <div className="flex justify-between mb-1">
                    <div>
                      <p className="text-sm text-gray-500">Invoice Number</p>
                      <p className="text-sm font-medium">
                        {duePayment.invoiceNumber}
                      </p>
                    </div>
                    <div>
                      <Button
                        className="rounded-full bg-[var(--color-primary)] px-6 pt-1 pb-1"
                        onClick={() =>
                          console.log(`Pay Now for ${duePayment.invoiceNumber}`)
                        }
                      >
                        Pay Now
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-2">
            <div className="flex space-x-1">
              {duePayments.map((_, index) => (
                <Badge
                  key={index}
                  className={`w-2 h-2 rounded-full p-0 ${
                    index === activeDuePaymentIndex
                      ? "bg-[var(--color-primary)]"
                      : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <h2 className="font-bold opacity-80 text-lg">
              Latest Transactions
            </h2>
            <a href="#" className="text-[var(--color-primary)] text-lg">
              All Transactions
            </a>
          </div>
          <div
            className="flex overflow-x-auto space-x-4 pb-4 snap-x snap-mandatory"
            ref={transactionCarouselRef}
          >
            {transactions.map((transaction, index) => (
              <div
                key={index}
                className="flex-none w-80 carousel-item snap-start"
              >
                <Card className="p-4 rounded-[9px] inset-shadow-2xs w-full">
                  <div className="flex justify-between mb-1">
                    <div>
                      <p className="text-sm text-gray-500">Supplier Name:</p>
                      <p className="text-sm font-medium">
                        {transaction.supplierName}
                      </p>
                    </div>
                    <p className="text-green-500 font-medium">
                      {transaction.amount}
                    </p>
                  </div>
                  <div className="mb-2">
                    <p className="text-sm text-gray-500">Date:</p>
                    <p className="text-sm font-medium">{transaction.date}</p>
                  </div>
                  <div className="flex w-full justify-between">
                    <div className="mb-1">
                      <p className="text-sm text-gray-500">Invoice Number:</p>
                      <p className="text-sm font-medium">
                        {transaction.invoiceNumber}
                      </p>
                    </div>
                    <div className="mb-1">
                      <p className="text-sm text-gray-500">Transaction ID:</p>
                      <p className="text-sm">{transaction.transactionId}</p>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-2">
            <div className="flex space-x-1">
              {transactions.map((_, index) => (
                <Badge
                  key={index}
                  className={`w-2 h-2 rounded-full p-0 ${
                    index === activeTransactionIndex
                      ? "bg-[var(--color-primary)]"
                      : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Dashboard;
