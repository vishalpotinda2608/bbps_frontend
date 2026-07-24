import PageLayout from "@/components/PageLayout";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import SearchBox from "@/components/payment/SearchBox";
import {
  debounceTime,
  distinctUntilChanged,
  fromEvent,
  map,
  of,
  switchMap,
} from "rxjs";
import InvoiceCard from "@/components/payment/InvoiceCard";
import { useAppSelector } from "@/store/hooks";
import { useMutation, useQuery } from "@tanstack/react-query";
import paymentService from "@/services/paymentService";

import { queryClient } from "@/App";
import {
  DueInvoiceCartDetails,
  InvoiceHistory,
} from "@/store/slices/paymentSlice";
import InvoiceHistoryCard from "@/components/payment/invoiceHistoryCard";
import SwipeableTabs from "@/components/payment/SwipeableTabs";
import PaymentTabs from "@/components/payment/PaymentTabs";
import DateRangePicker from "@/components/ui/DateRangePicker";
import BBPSNPSTFooter from "@/utils/BBPSNPSTFooter";

const TABS_NAME = ["Payment History", "Transaction History"];

const Payment = () => {
  const navigate = useNavigate();
  const { buyerDeails } = useAppSelector((state) => state.dashboard);
  const { isSupplier } = useAppSelector((state) => state.supplier);
  const { supplierId } = useAppSelector((state) => state.supplier);
  const inputRef = useRef<HTMLInputElement>(null);
  const [activeTab, setActiveTab] = useState("Payment History");
  const { dueInvoiceCartDetails } = useAppSelector((state) => state.payment);
  const { invoiceHistory } = useAppSelector((state) => state.payment);
  const [dueInvoice, setDueInvoice] = useState(
    Array.isArray(dueInvoiceCartDetails) ? dueInvoiceCartDetails : []
  );
  const [invoiceHistoryCart, setInvoiceHistoryCart] = useState(
    Array.isArray(invoiceHistory) ? invoiceHistory : []
  );
  const activeTabRef = useRef(activeTab);
  const [reRender, setReRender] = useState(false);

  const [currDueInvoicePage, setCurrDueInvoicePage] = useState(0);
  const [currInvoiceHistoryPage, setCurrInvoiceHistoryPage] = useState(0);
  const [totalPages, setTotalPages] = useState({ payment: 0, transaction: 0 });
  const [isShowCalander, setIsShowCalander] = useState(false);
  const [selectedDateRange, setSelectedDateRange] = useState({
    start: null,
    end: null,
  });
  const [isReloaded, setIsReloaded] = useState(false);

  useEffect(() => {
    activeTabRef.current = activeTab;
  }, [activeTab]);

  const { data, isError, error, isFetching, refetch } = useQuery({
    queryKey: [
      "invoice-cart",
      "history-cart",
      currDueInvoicePage,
      currInvoiceHistoryPage,
      activeTab,
    ],
    queryFn: async ({ signal }) => {
      let tempDataVari;
      if (activeTab == "Transaction History") {
        const buyerId = buyerDeails?.pan.businesses[0]?.b2BIds[0]?.b2bId;
        const paymentBy = isSupplier ? "supplier" : "buyer";
        const tempDataVaribl: any = await paymentService.getInvoiceHistory(
          currInvoiceHistoryPage,
          buyerId,
          paymentBy,
          supplierId
        );
        // FIXME: comment this out
        if ("data" in tempDataVaribl) {
          tempDataVari = tempDataVaribl.data.responseList;
        }
        tempDataVari = tempDataVaribl.data.responseList;
        setInvoiceHistoryCart((prevalu) => [...prevalu, ...tempDataVari]);

        // FIXME: comment this out
        if ("data" in tempDataVaribl) {
          setTotalPages((preValu) => ({
            ...preValu,
            transaction: tempDataVaribl.data.totalPages,
          }));
        }
      } else {
        const buyerId = buyerDeails?.pan.businesses[0]?.b2BIds[0]?.b2bId;
        const paymentBy = isSupplier ? "supplier" : "buyer";
        const tempDataVaribl = await paymentService.getAllDueInvoice(
          currDueInvoicePage,
          buyerId,
          paymentBy,
          supplierId
        );
        // FIXME: comment this out
        if ("data" in tempDataVaribl) {
          tempDataVari = tempDataVaribl.data.responseList;
        }
        tempDataVari = tempDataVaribl.data.responseList;

        setDueInvoice((preValu) => [...preValu, ...tempDataVari]);

        if ("data" in tempDataVaribl) {
          setTotalPages((preValu) => ({
            ...preValu,
            payment: tempDataVaribl.data.totalPages,
          }));
        }

        return tempDataVari;
      }
    },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: async ({
      searchData,
      searchBy,
    }: {
      searchData: any;
      searchBy: string;
    }) => {
      if (searchBy == "invoiceNumber") {
        if (activeTab == "Transaction History") {
          const buyerId = buyerDeails?.pan.businesses[0]?.b2BIds[0]?.b2bId;
          const data = await paymentService.searchInvoiceHistory(
            searchData.invoiceNumber,
            buyerId
          );
          return data;
        } else {
          const buyerId = buyerDeails?.pan.businesses[0]?.b2BIds[0]?.b2bId;
          const data = await paymentService.searchInvoiceByNumber(
            searchData.invoiceNumber,
            buyerId
          );
          return data;
        }
      } else {
        if (activeTab == "Transaction History") {
          const data = await paymentService.searchInvoiceHistoryByDate(
            searchData,
            "buyer1"
          );
          return data;
        } else {
          const data = await paymentService.searchInvoiceByDate(
            searchData,
            "buyer1"
          );
          return data;
        }
      }
    },
    onSuccess: (data) => {
      console.log("------------------- search retur data", data);
      if (Array.isArray(data)) {
        if (activeTab == "Transaction History") {
          const invoHist = data as InvoiceHistory[];
          // dispatch(updateInvoiceHistory(invoHist));
          setInvoiceHistoryCart(invoHist);
        } else {
          const dueInvo = data as DueInvoiceCartDetails[];
          // dispatch(updateDueInvoiceCartDetails(dueInvo));
          console.log("-------------changing data");
          console.log("----------------------setting dueInvoas", data);
          setDueInvoice(dueInvo);
        }
      }
    },
  });

  useEffect(() => {
    // if (isReloaded) {
    // setIsReloaded(false);
    refetch();
    // }
  }, [isReloaded]);

  const handleClick = (
    invoiceNumber: string,
    paymentAmount,
    supplierId,
    createdOn,
    paymentStatus
  ) => {
    if (activeTab == "Transaction History") {
      navigate("/payment/history/" + `${invoiceNumber}`, {
        state: {
          paymentStatus: paymentStatus,
          buyerId:buyerDeails.pan.businesses[0].b2BIds[0].b2bId
        },
      });
    } else {
      const b2bId =
        buyerDeails?.pan?.businesses?.[0]?.b2BIds?.[0]?.b2bId ||
        window.localStorage.getItem("B2B");
      navigate(`/payment/due-invoice/${invoiceNumber}`, {
        state: {
          paymentAmount: paymentAmount,
          supplierId: supplierId,
          createdOn: createdOn,
          buyerId: b2bId,
        },
      });
    }
  };

  useEffect(() => {
    const input$ = fromEvent(inputRef.current!, "input").pipe(
      map((event: any) => event.target.value.trim()),
      debounceTime(300),
      distinctUntilChanged(),
      switchMap((query) => {
        console.log("--------------------------- query", typeof query);
        if (query == "" || query == null || query == undefined) {
          console.log("----------------------- type data is ", typeof data);
          if (activeTabRef.current == "Transaction History") {
            queryClient.invalidateQueries({
              queryKey: ["invoice-cart", "history-cart"],
            });
          } else if (activeTabRef.current == "Payment History") {
            queryClient.invalidateQueries({
              queryKey: ["invoice-cart", "history-cart"],
            });
          }
          console.log("----------------------------- query", query);
        } else {
          mutate({
            searchData: { invoiceNumber: query },
            searchBy: "invoiceNumber",
          });
        }
        return of([]);
      })
    );

    const subscription = input$.subscribe((value) => {
      // Set State Here To Get The Value
    });
    return () => subscription.unsubscribe();
  }, []);

  const cardTabs = [
    {
      id: 0,
      title: "Payment History",
      cards: dueInvoice
        ? dueInvoice.map((invoice) => (
            <InvoiceCard
              key={invoice.invoiceNumber}
              supplierName={invoice.supplierName}
              invoiceNumber={invoice.invoiceNumber}
              creationDate={invoice.creationDate}
              paymentAmount={invoice.paymentAmount}
              dueDate={invoice.dueDate}
              onClick={() =>
                handleClick(
                  invoice.invoiceNumber,
                  invoice.paymentAmount,
                  "supplier1",
                  invoice.creationDate,
                  ""
                )
              }
            />
          ))
        : null,
    },
    {
      id: 1,
      title: "Transaction History",
      cards: invoiceHistoryCart
        ? invoiceHistoryCart.map((invoice) => (
            <InvoiceHistoryCard
              key={invoice.invoiceNumber}
              invoiceNumber={invoice.invoiceNumber}
              totalInvoiceValue={invoice.totalInvoiceAmount}
              status={invoice.paymentStatus}
              paymentDueDate={invoice.paymentDate}
              transactionId={invoice.transactionId}
              onClick={() =>
                handleClick(
                  invoice.invoiceNumber,
                  "",
                  "",
                  "",
                  invoice.paymentStatus
                )
              }
            />
          ))
        : null,
    },
  ];

  useEffect(() => {
    setReRender((preValu) => !preValu);
  }, [dueInvoice, invoiceHistoryCart]);
  console.log("---------------------------- The cards tab is", cardTabs);

  const onClick = (tanName: string) => {
    setActiveTab(tanName);
  };

  const handleDueInvoice = () => {
    const currPage = cardTabs[0].cards.length / 10;
    if (currPage >= totalPages.payment) {
      return;
    }
    setCurrDueInvoicePage(Math.ceil(currPage));
    // queryClient.invalidateQueries({ queryKey: ["invoice-cart"] });
  };

  const handleInvoiceHistory = () => {
    const currPage = cardTabs[1].cards.length / 10;
    if (currPage >= totalPages.transaction) {
      return;
    }
    setCurrInvoiceHistoryPage(Math.ceil(currPage));
  };

  const handleCalanderClick = () => {
    setIsShowCalander((preValu) => !preValu);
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

    setSelectedDateRange({ start: startFormatedDate, end: endFormatedDate });
    setIsShowCalander((preValu) => !preValu);
    mutate({
      searchData: { start: startFormatedDate, end: endFormatedDate },
      searchBy: "invoiceDate",
    });
  };

  const onReload = () => {
    setCurrDueInvoicePage(0);
    setCurrInvoiceHistoryPage(0);
    setDueInvoice([]);
    setInvoiceHistoryCart([]);
    // setIsFirstRender(true);
    setIsReloaded((prevValu) => !prevValu);
    queryClient.invalidateQueries({
      queryKey: ["invoice-cart", "history-cart"],
    });
  };

  return (
    <div className="h-screen  flex flex-col mt-14 fixed top-0 left-0 right-0">
      <PageLayout
        title="Payments"
        isBottom={false}
        onBack={() => navigate("/dashboard")}
      >
        <div className="fixed top-[60px] left-0 right-0 z-20 bg-[#13666B]">
          <div
            className="flex flex-col flex-1 min-h-0"
            style={{ maxHeight: "fit-content" }}
          >
            {/* Non-scrollable area */}
            <div className="h-auto">
              <div className="flex-none fixed">
                <SearchBox
                  ref={inputRef}
                  onCalanderClick={handleCalanderClick}
                  onReload={onReload}
                />
                {/* </div> */}
                {isShowCalander ? (
                  <DateRangePicker
                    // setSelectedDateRange={handleSelectDateRange}
                    handleDateSelectionDone={handleDateSelectionDone}
                    handleCalanderClose={handleCalanderClick}
                    isModalOpen={isShowCalander}
                  />
                ) : null}

                {/* <div className="w-full h-12 p-0 flex border-b border-gray-200 fixed ml-0 mr-0 px-4 "> */}
                <div className="">
                  <div className="flex px-4 pt-2 bg-[#13666B]">
                    {TABS_NAME.map((tabName, index) => (
                      <PaymentTabs
                        key={index}
                        currActiveTab={activeTab}
                        tabName={tabName}
                        onClick={onClick}
                      />
                    ))}
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-px bg-[#00DBA4] bg-opacity-30 mx-4"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto min-h-0">
          <SwipeableTabs
            cards={cardTabs}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            handleDueInvoice={handleDueInvoice}
            handleInvoiceHistory={handleInvoiceHistory}
            isFetching={isFetching}
            isPending={isPending}
            totalPaymentHistoryPage={totalPages.payment}
            totalTransactionHistoryPage={totalPages.transaction}
          />
        </div>

        <BBPSNPSTFooter />
      </PageLayout>
    </div>
    // </div>
  );
};

export default Payment;
