import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import PageLayout from "@/components/PageLayout";
import DashboardHeader from "@/components/dashboard/DashboardHeader";

const allTransactions = Array.from({ length: 500 }, (_, index) => ({
  supplierName: `Supplier ${index + 1}`,
  date: `Wed, ${5 + index} Jul 2024, 11:00pm`,
  invoiceNumber: `INV-${String(index + 1).padStart(3, "0")}`,
  amount: `₹ ${((index + 1) * 15000).toLocaleString("en-IN")}/-`,
  transactionId: `f1e4d49a-563x-${String(index + 1).padStart(4, "0")}`,
}));

const TransactionSkeleton = () => (
  <div className="mb-3">
    <Card className="p-4 rounded-[9px] inset-shadow-2xs w-full animate-pulse">
      <div className="flex justify-between mb-1">
        <div>
          <div className="h-4 bg-gray-200 rounded w-24 mb-1"></div>
          <div className="h-5 bg-gray-200 rounded w-32"></div>
        </div>
        <div className="h-5 bg-gray-200 rounded w-20"></div>
      </div>
      <div className="mb-2">
        <div className="h-4 bg-gray-200 rounded w-16 mb-1"></div>
        <div className="h-5 bg-gray-200 rounded w-40"></div>
      </div>
      <div className="flex w-full justify-between">
        <div className="mb-1">
          <div className="h-4 bg-gray-200 rounded w-24 mb-1"></div>
          <div className="h-5 bg-gray-200 rounded w-20"></div>
        </div>
        <div className="mb-1">
          <div className="h-4 bg-gray-200 rounded w-24 mb-1"></div>
          <div className="h-5 bg-gray-200 rounded w-28"></div>
        </div>
      </div>
    </Card>
  </div>
);

const Transactions = () => {
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const loaderRef = useRef(null);

  const fetchTransactions = async (pageNum) => {
    console.log(`Fetching page ${pageNum}`);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const start = (pageNum - 1) * 10;
      const end = start + 10;
      const newTransactions = allTransactions.slice(start, end);
      console.log(`Fetched ${newTransactions.length} transactions for page ${pageNum}`);
      return newTransactions;
    } catch (error) {
      console.error("Error fetching transactions:", error);
      return [];
    }
  };

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      fetchTransactions(1).then((data) => {
        setTransactions(data);
        setIsLoading(false);
        setHasMore(data.length === 10 && allTransactions.length > 10);
      });
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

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

  // Fetch more transactions when page changes
  useEffect(() => {
    if (page > 1) {
      fetchTransactions(page).then((data) => {
        setTransactions((prev) => [...prev, ...data]);
        setHasMore(data.length === 10 && page * 10 < allTransactions.length);
        setIsLoadingMore(false);
      });
    }
  }, [page]);

  return (
    <PageLayout isHeader={false}>
      <div className="px-4 py-2 pt-2">
        <DashboardHeader />
        <div style={{ height: 56 }} />
        <div className="mb-2">
          <div className="flex justify-between items-center mb-2">
            <h2 className="font-bold opacity-80 text-lg">All Transactions</h2>
          </div>
          <div className="overflow-y-auto" style={{ maxHeight: "calc(100vh - 200px)" }}>
            {isLoading ? (
              Array(10)
                .fill(10)
                .map((_, index) => <TransactionSkeleton key={index} />)
            ) : (
              transactions.map((transaction, index) => (
                <div key={index} className="mb-3">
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
              ))
            )}
            {isLoadingMore && (
              <div className="mt-3">
                {Array(transactions.length)
                  .fill(10)
                  .map((_, index) => (
                    <TransactionSkeleton key={`more-${index}`} />
                  ))}
              </div>
            )}
            {hasMore && !isLoading && <div ref={loaderRef} className="h-10"></div>}
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Transactions;
