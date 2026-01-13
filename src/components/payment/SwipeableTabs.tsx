import React, { useState, useRef, useEffect } from "react";
import InvoiceCardSkeleton from "./InvoiceCardSkeleton";
import InvoiceHistoryCardSkeleton from "./invoiceHistoryCardSkeleton";

const SwipeableTabs = ({
  cards,
  activeTab,
  setActiveTab,
  handleDueInvoice,
  handleInvoiceHistory,
  isFetching,
  isPending,
  totalPaymentHistoryPage,
  totalTransactionHistoryPage,
}: // handleClick
{
  cards: any;
  activeTab: string;
  setActiveTab: (currActi: string) => void;
  handleDueInvoice: () => void;
  handleInvoiceHistory: () => void;
  isFetching: boolean;
  isPending: boolean;
  totalPaymentHistoryPage: number;
  totalTransactionHistoryPage: number;
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  const containerRef = useRef(null);
  const currIndexValu = cards.findIndex((valu) => valu.title == activeTab);
  const dueInvoiceLastElementRef = useRef(null);
  const invoiceHistoryLastElementRef = useRef(null);
  const [isTriggeringEvent, setIsTriggeringEvent] = useState(false);
  const dueInvoiceScrool = useRef(null);
  const invoiceHistoryScrool = useRef(null);
  const [showDueInvoice, setShowDueInvoice] = useState(true);
  const dueInvoiceScrollInViewRef = useRef(null);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);


  if (isTriggeringEvent) {
    console.log(
      "-----------------------------************************** The Event Is Triggering",
      isTriggeringEvent
    );
  }

  console.log("The value of cards is ---------------------------------", cards);

  const handleTouchStart = (e) => {
    // setIsDragging(true);
    // setStartX(e.touches[0].clientX);
    setTouchStart(e.touches[0].clientX);
    setTouchEnd(e.touches[0].clientX);
  };

  const handleMouseDown = (e) => {
    e.preventDefault();
    setIsDragging(true);
    setStartX(e.clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.touches[0].clientX);
    
  };

  const handleMouseMove = (e) => {
    setTouchEnd(e.touches[0].clientX);

  };

  const handleEnd = () => {

    const swipeDistance = touchStart - touchEnd;
    const minSwipeDistance = 50;

    if (Math.abs(swipeDistance) > minSwipeDistance) {
      if (swipeDistance > 0) {
        // Swiped left - go to next tab
        if (activeTab == "Payment History") setActiveTab("Transaction History");
      } else {
        // Swiped right - go to previous tab
        if (activeTab == "Transaction History") setActiveTab("Payment History");
      }
    }

  };


  useEffect(() => {
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (
              entry.target == dueInvoiceLastElementRef.current &&
              cards[0].cards.length > 1
            ) {
              console.log("🅰️ End of List A");
              handleDueInvoice();
            } else if (
              entry.target == invoiceHistoryLastElementRef.current &&
              cards[1].cards.length > 1
            ) {
              console.log("🅱️ End of List B");
              handleInvoiceHistory();
            }
          }
        });
     
      },
      {
        root: null, // or scroll container if not window
        threshold: 0.1,
      }
    );

    // observer.observe(lastElementRef.current);
    if (dueInvoiceLastElementRef.current)
      observer.observe(dueInvoiceLastElementRef.current);
    if (invoiceHistoryLastElementRef.current)
      observer.observe(invoiceHistoryLastElementRef.current);

    return () => observer.disconnect();
  }, [cards]);



  return (
    <div className="flex-1 relative touch-pan-y h-full mt-6 scroll-payment mb-4">
      <div
        className="absolute inset-0 flex transition-transform duration-300 ease-out mt-6"
        style={{
          transform: `translateX(-${
            activeTab == "Payment History" ? 0 : 1 * 100
          }%)`,
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleEnd}
      >
      
          <div className="w-full flex-shrink-0 overflow-y-auto px-4 pt-4 pb-24">
            {isPending ? (
              <InvoiceCardSkeleton />
            ) : (
              cards[0]?.cards?.map((card, index) => (
                <div
                  key={index}
                  ref={
                    index == cards[0].cards.length - 1
                      ? dueInvoiceLastElementRef
                      : null
                  }
                >
                  {card}
                </div>
              ))
            )}
          </div>

         
          <div className="w-full flex-shrink-0 overflow-y-auto px-4 pt-4 pb-24">
            {isPending ? (
              <InvoiceHistoryCardSkeleton />
            ) : (
              cards[1]?.cards?.map((card, index) => (
                <div
                  key={index}
                  ref={
                    index == cards[1].cards.length - 1
                      ? invoiceHistoryLastElementRef
                      : null
                  }
                >
                  {card}
                </div>
              ))
            )}
          </div>
      </div>
    </div>
  );
};

export default SwipeableTabs;
