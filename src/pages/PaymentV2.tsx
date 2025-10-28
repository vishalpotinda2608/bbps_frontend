import PageLayout from "@/components/PageLayout";
import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import {
  CALENDER,
  EMPTY_DATA,
  RELOAD_ICON,
  SEARCH_ICON,
} from "@/constants/images";
import { Button } from "@/components/ui/button";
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
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { useMutation, useQuery } from "@tanstack/react-query";
import paymentService from "@/services/api/paymentService";
import { useDispatch } from "react-redux";

import { queryClient } from "@/App";
import {
  DueInvoiceCartDetails,
  InvoiceHistory,
  updateDueInvoiceCartDetails,
  updateInvoiceHistory,
} from "@/store/slices/paymentSlice";
import InvoiceHistoryCard from "@/components/payment/invoiceHistoryCard";
import { useSwipeable } from "react-swipeable";
import { title } from "process";
import SwipeableTabs from "@/components/payment/SwipeableTabs";
import PaymentTabs from "@/components/payment/PaymentTabs";
import InvoiceCardSkeleton from "@/components/payment/InvoiceCardSkeleton";
import InvoiceHistoryCardSkeleton from "@/components/payment/invoiceHistoryCardSkeleton";
import DateRangePicker from "@/components/ui/DateRangePicker";

// let initialDueInvoiceCardDetails;
// let initialHistoryCard;

const TABS_NAME = ["Payment History", "Transaction History"];

const Payment = () => {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const [activeTab, setActiveTab] = useState("Payment History");
  // const [invoice, setInvoice] = useState([])
  const { dueInvoiceCartDetails } = useAppSelector((state) => state.payment);
  const { invoiceHistory } = useAppSelector((state) => state.payment);
  const [dueInvoice, setDueInvoice] = useState(
    Array.isArray(dueInvoiceCartDetails) ? dueInvoiceCartDetails : []
  );
  const [invoiceHistoryCart, setInvoiceHistoryCart] = useState(
    Array.isArray(invoiceHistory) ? invoiceHistory : []
  );
  // const dispatch = useAppDispatch();
  const activeTabRef = useRef(activeTab);
  const [reRender, setReRender] = useState(false);
  // const [isFirstRender, setIsFirstRender] = useState(true);
  // const invoiceHistoryRef = useRef(invoiceHistory);
  // const dueInvoiceCartDetailsRef = useRef(dueInvoiceCartDetails);
  // const initialDueInvoiceCardDetailsRef = useRef([]);
  // const initialHistoryCardRef = useRef([]);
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
    // invoiceHistoryRef.current = invoiceHistory;
    // dueInvoiceCartDetailsRef.current = dueInvoiceCartDetails;
  }, [
    activeTab,
    // , invoiceHistory, dueInvoiceCartDetails
  ]);

  console.log("------------------- dueInvoice ", dueInvoice);
  console.log(
    "####################### invoiceHistoryCart ",
    invoiceHistoryCart
  );

  console.log(
    "------------------------------- The value of isShowCalander is ",
    isShowCalander
  );

  console.log(
    "---------------------------- The selected date range is ",
    selectedDateRange
  );

  const { data, isError, error, isFetching, refetch } = useQuery({
    queryKey: [
      "invoice-cart",
      "history-cart",
      currDueInvoicePage,
      currInvoiceHistoryPage,
      activeTab,
    ],
    queryFn: async ({ signal }) => {
      // if (isFirstRender) {
      //   const dueInvoiceData = await paymentService.getAllDueInvoice(
      //     0,
      //     "buyer1"
      //   );
      //   console.log(
      //     "---------------------------- the dueInvoiceData data is ",
      //     dueInvoiceData
      //   );

      //   // FIXME: comment this out
      //   if ("data" in dueInvoiceData) {
      //     setDueInvoice(dueInvoiceData.data.responseList);
      //     setTotalPages((preValu) => ({
      //       ...preValu,
      //       payment: dueInvoiceData.data.totalPages,
      //     }));
      //     initialDueInvoiceCardDetailsRef.current =
      //       dueInvoiceData.data.responseList;
      //   }
      //   // FIXME: comment this out

      //   // FIXME: comment this in
      //   // setDueInvoice(dueInvoiceData.data.responseList);
      //   //   setTotalPages((preValu) => ({
      //   //     ...preValu,
      //   //     payment: dueInvoiceData.data.totalPages,
      //   //   }));
      //   //   initialDueInvoiceCardDetailsRef.current =
      //   //     dueInvoiceData.data.responseList;
      //   // FIXME: comment this in
      //   const invoiceHistoryData = await paymentService.getInvoiceHistory(
      //     0,
      //     "buyer1"
      //   );

      //   // FIXME: comment this out
      //   if ("data" in invoiceHistoryData) {
      //     setInvoiceHistoryCart(invoiceHistoryData.data.responseList);
      //     setTotalPages((preValu) => ({
      //       ...preValu,
      //       transaction: invoiceHistoryData.data.totalPages,
      //     }));
      //     initialHistoryCardRef.current = invoiceHistoryData.data.responseList;
      //   }
      //   // FIXME: comment this out

      //   // FIXME: comment this in
      //   // setInvoiceHistoryCart(invoiceHistoryData.data.responseList);
      //   // setTotalPages((preValu) => ({
      //   //   ...preValu,
      //   //   transaction: invoiceHistoryData.data.totalPages,
      //   // }));
      //   // initialHistoryCardRef.current = invoiceHistoryData.data.responseList;
      //   // FIXME: comment this in
      //   setIsFirstRender(false);
      // } else {
      let tempDataVari;
      if (activeTab == "Transaction History") {
        const tempDataVaribl = await paymentService.getInvoiceHistory(
          currInvoiceHistoryPage,
          "buyer1"
        );
        // FIXME: comment this out
        if ("data" in tempDataVaribl) {
          tempDataVari = tempDataVaribl.data.responseList;
          console.log(
            "The value of invoHist is ----------------------",
            tempDataVari
          );
        }
        console.log(
          "The value of invoHist is ----------------------",
          tempDataVari
        );
        // FIXME: comment this out

        // FIXME: comment this in
        // tempDataVari = tempDataVaribl.data.responseList;
        // FIXME: comment this in
        // initialHistoryCardRef.current = [
        //   ...initialHistoryCardRef.current,
        //   ...tempDataVari,
        // ];
        // dispatch(updateInvoiceHistory([...initialHistoryCardRef.current]));
        setInvoiceHistoryCart((prevalu) => [...prevalu, ...tempDataVari]);

        // FIXME: comment this out
        if ("data" in tempDataVaribl) {
          setTotalPages((preValu) => ({
            ...preValu,
            transaction: tempDataVaribl.data.totalPages,
          }));
        }
        // FIXME: comment this out

        // FIXME: comment this in
        // setTotalPages((preValu) => ({
        //   ...preValu,
        //   transaction: tempDataVaribl.data.totalPages,
        // }));
        // FIXME: comment this in
      } else {
        const tempDataVaribl = await paymentService.getAllDueInvoice(
          currDueInvoicePage,
          "buyer1"
        );
        // FIXME: comment this out
        if ("data" in tempDataVaribl) {
          tempDataVari = tempDataVaribl.data.responseList;
        }
        // FIXME: comment this out

        // FIXME: comment this in
        // tempDataVari = tempDataVaribl.data.responseList;
        // FIXME: comment this in
        // initialDueInvoiceCardDetailsRef.current = [
        //   ...initialDueInvoiceCardDetailsRef.current,
        //   tempDataVari,
        // ];
        // dispatch(
        //   updateDueInvoiceCartDetails([
        //     ...initialDueInvoiceCardDetailsRef.current,
        //   ])
        // );
        setDueInvoice((preValu) => [...preValu, ...tempDataVari]);

        // FIXME: comment this out
        if ("data" in tempDataVaribl) {
          setTotalPages((preValu) => ({
            ...preValu,
            payment: tempDataVaribl.data.totalPages,
          }));
        }
        // FIXME: comment this out

        // FIXME: comment this in
        // setTotalPages((preValu) => ({
        //     ...preValu,
        //     payment: tempDataVaribl.data.totalPages,
        //   }));
        // FIXME: comment this in
        // }
        return tempDataVari;
      }
    },
  });

  console.log("---------------------------- data", data);

  if (isError) {
    console.log("-------------------- The error is", error);
  }

  console.log(
    "----------------------------- invoiceCardDetails",
    dueInvoiceCartDetails
  );

  console.log(
    "----------------------------****************************** The active tab is",
    activeTab
  );

  // console.log(
  //   "-------------------------------------- The value in " +
  //     currInvoiceHistoryPage +
  //     " and " +
  //     isFirstRender
  // );

  // useEffect(() => {
  //   if (Array.isArray(data)) {
  //     if (
  //       activeTab == "Transaction History" &&
  //       (inputRef.current.value == "" ||
  //         inputRef.current.value == null ||
  //         inputRef.current.value == undefined)
  //     ) {
  //       dispatch(
  //         updateInvoiceHistory([...initialHistoryCardRef.current, ...data])
  //       );
  //       setInvoiceHistoryCart((preValue) => [...preValue, ...data]);
  //       console.log("---------------------------latest data set", data);
  //       initialHistoryCardRef.current = [
  //         ...initialHistoryCardRef.current,
  //         ...data,
  //       ];
  //     } else if (
  //       activeTab == "Payment History" &&
  //       (inputRef.current.value == "" ||
  //         inputRef.current.value == null ||
  //         inputRef.current.value == undefined)
  //     ) {
  //       dispatch(
  //         updateDueInvoiceCartDetails([
  //           ...initialDueInvoiceCardDetailsRef.current,
  //           ...data,
  //         ])
  //       );
  //       setDueInvoice((preValu) => [...preValu, ...data]);
  //       console.log("---------------------------latest data set", data);
  //       initialDueInvoiceCardDetailsRef.current = [
  //         ...initialDueInvoiceCardDetailsRef.current,
  //         ...data,
  //       ];
  //     }
  //   }
  // }, [data]);

  // useEffect(() => {
  //   if (
  //     inputRef.current &&
  //     inputRef.current.value != null &&
  //     inputRef.current.value != "" &&
  //     inputRef.current.value != undefined
  //   ) {
  //     inputRef.current.value = "";
  //     // queryClient.invalidateQueries({
  //     //   queryKey: ["invoice-cart", "history-cart"],
  //     // });
  //     setDueInvoice(initialDueInvoiceCardDetailsRef.current);
  //     setInvoiceHistoryCart(initialHistoryCardRef.current);
  //   }
  // }, [activeTab]);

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
          const data = await paymentService.searchInvoiceHistory(
            searchData.invoiceNumber,
            "buyer1"
          );
          return data;
        } else {
          const data = await paymentService.searchInvoiceByNumber(
            searchData.invoiceNumber,
            "buyer1"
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
      // navigate("/payment/history/" + invoiceNumber, {
      //   state: {
      //     paymentAmount: paymentAmount,
      //     supplierId: supplierId,
      //   },
      // });
      navigate("/payment/history/" + "invoice1", {
        state: {
          paymentStatus: paymentStatus,
        },
      });
    } else {
      navigate("/payment/due-invoice/" + "invoice1", {
        state: {
          paymentAmount: paymentAmount,
          supplierId: supplierId,
          createdOn: createdOn,
        },
      });
      // navigate("/payment/due-invoice/" + invoiceNumber, {
      //   state: {
      //     paymentAmount: paymentAmount,
      //     supplierId: supplierId,
      //     createdOn: createdOn,
      //   },
      // });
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
            // console.log(
            //   "------------------------------ search histor data",
            //   initialHistoryCardRef.current
            // );
            // setInvoiceHistoryCart(initialHistoryCardRef.current);
            // setIsReloaded((preValu) => !preValu)
            // console.log(
            //   "------------------------------ search invoic invoHisto",
            //   initialHistoryCardRef.current
            // );
            queryClient.invalidateQueries({
              queryKey: ["invoice-cart", "history-cart"],
            });
          } else if (activeTabRef.current == "Payment History") {
            // console.log(
            //   "------------------------------ search invoic data",
            //   initialDueInvoiceCardDetailsRef.current
            // );
            // if(dueInvoiceCartDetails.length > 0){
            // setDueInvoice(initialDueInvoiceCardDetailsRef.current)
            // }
            // console.log(
            //   "------------------------------ search invoic invoData",
            //   initialDueInvoiceCardDetailsRef.current
            // );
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

  // useEffect(() => {
  //   if (!isReloaded) {
  //     queryClient.invalidateQueries({
  //       queryKey: ["invoice-cart", "history-cart"],
  //     });
  //   }
  // }, [currInvoiceHistoryPage]);

  // useEffect(() => {
  //   if (!isReloaded) {
  //     queryClient.invalidateQueries({ queryKey: ["invoice-cart"] });
  //   }
  // }, [currDueInvoicePage]);

  console.log("-----------------------------------", invoiceHistoryCart);

  console.log(
    "--------------------------------------------------------- The Invoice Payment History Is",
    dueInvoice
  );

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
    // queryClient.invalidateQueries({
    //   queryKey: ["invoice-cart", "history-cart"],
    // });
  };

  const handleCalanderClick = () => {
    setIsShowCalander((preValu) => !preValu);
  };

  // const handleSelectDateRange = (valu) => {
  //   setSelectedDateRange(valu);
  // };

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
    // <div className="h-screen">
    // <div className="h-screen bg-[#13666B] flex flex-col overflow-hidden select-none">
    // <div className="">
    <div className="h-screen bg-[#13666B] flex flex-col mt-14 fixed top-0 left-0 right-0">
      <PageLayout
        title="Payment"
        isBottom={false}
        onBack={() => navigate("/dashboard")}
      >
        {/* Search Bar */}
        {/* <div className="w-full p-4 pb-0 fixed z-[5] bg-[#13666B]"> */}
        {/* <div className="fixed top-0 left-0 right-0"> */}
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
                {/* <div className=" min-h-[calc(100vh-120px)] pt-2 z-[5] bg-[#13666B] "> */}
                {/* Tabs */}
                {/* <div
          ref={tabsRef}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          // onWheel={onWheel}
          className="select-none"
        > */}
                {/* <Tabs
          defaultValue="Payment History"
          className="w-full"
          value={activeTab}
          onValueChange={setActiveTab}
        >
          <TabsList className="w-full h-12 bg-white p-0 flex border-b border-gray-200 fixed mt-10 ml-0 mr-0 px-4">
            <TabsTrigger
              value="Payment History"
              className="flex-1 h-full data-[state=active]:border-b-4 border-b-2 data-[state=active]:border-[#09A0DC] data-[state=active]:font-semibold rounded-none data-[state=active]:bg-transparent bg-transparent"
            >
              Payment History
            </TabsTrigger>
            <TabsTrigger
              value="Transaction History"
              className="flex-1 h-full data-[state=active]:border-b-4 border-b-2 data-[state=active]:border-[#09A0DC] data-[state=active]:font-semibold rounded-none data-[state=active]:bg-transparent bg-transparent"
            >
              HISTORY
            </TabsTrigger> */}
                {/* <TabsTrigger
                value="Transaction History"
                className="flex-1 h-full data-[state=active]:border-b-4 border-b-2 data-[state=active]:border-[#09A0DC] data-[state=active]:font-semibold rounded-none data-[state=active]:bg-transparent bg-transparent"
              >
                All
              </TabsTrigger> */}
                {/* </TabsList> */}

                {/* <TabsContent
            value="Payment History"
            className="transition-opacity duration-300 ease-in-out px-4 pt-[6rem]"
          > */}

                {/* <div className="w-full h-12 p-0 flex border-b border-gray-200 fixed ml-0 mr-0 px-4 "> */}
                <div className="">
                  <div className="flex px-4 pt-2 bg-[#13666B]">
                    {TABS_NAME.map((tabName) => (
                      <PaymentTabs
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
        {/* <div className="overflow-y-auto"> */}
        {/* <div
          className="flex-1 overflow-y-auto scroll-payment"
          style={{
            overflowY: "auto",
          }}
        > */}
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
            // handleClick = {handleClick}
          />
        </div>
        {/* </div> */}

        {/* {dueInvoice?.length > 0 ? (
              dueInvoice.map((invoice, index) => (
                <InvoiceCard
                  key={invoice.invoiceNumber}
                  supplierName={invoice.supplierName}
                  invoiceNumber={invoice.invoiceNumber}
                  creationDate={invoice.creationDate}
                  paymentAmount={invoice.paymentAmount}
                  dueDate={invoice.dueDate}
                  onClick={handleClick}
                />
              ))
            ) : (
              <div className="flex justify-center items-center h-[40vh]">
                <img src={EMPTY_DATA} className=" w-20 h-20" />
              </div>
            )}
          </TabsContent>
          <TabsContent
            value="History"
            // className="mt-4 transition-opacity duration-300 ease-in-out"
            className="transition-opacity duration-300 ease-in-out px-4 pt-[6rem]"
          >
            {invoiceHistoryCart?.length > 0 ? (
              invoiceHistoryCart.map((invoice, index) => (
                <InvoiceHistoryCard
                  key={invoice.invoiceNumber}
                  invoiceNumber={invoice.invoiceNumber}
                  totalInvoiceValue={invoice.totalInvoiceValue}
                  status={invoice.status}
                  paymentDueDate={invoice.paymentDueDate}
                  onClick={handleClick}
                />
              ))
            ) : (
              <div className="flex justify-center items-center h-[40vh]">
                <img src={EMPTY_DATA} className=" w-20 h-20" />
              </div>
            )}
          </TabsContent>
        </Tabs> */}
        {/* </div> */}
        {/* <div className="absolute bottom-0 left-0 right-0 bg-teal-700 py-4 flex items-center justify-center gap-2"> */}
        <div className="fixed bottom-0 left-0 right-0 bg-teal-700 py-4 flex items-center justify-center gap-2 z-50 pb-5">
          {/* <div className="bg-teal-700 py-4 flex items-center justify-center gap-2"> */}
          <div className="flex items-center gap-1">
            <div className="text-orange-500 font-bold text-sm">Bharat</div>
            <div className="text-orange-500 font-bold text-sm">Connect</div>
          </div>
          <div className="w-px h-6 bg-white opacity-30 mx-2"></div>
          <div className="text-white font-bold text-lg">NPST</div>
        </div>
      </PageLayout>
      {/* <div className="absolute bottom-0 left-0 right-0 bg-teal-700 py-4 flex items-center justify-center gap-2"> */}
      {/* <div className="bg-teal-700 py-4 flex items-center justify-center gap-2"> */}
      {/* <div className="flex items-center gap-1">
          <div className="text-orange-500 font-bold text-sm">Bharat</div>
          <div className="text-orange-500 font-bold text-sm">Connect</div>
        </div>
        <div className="w-px h-6 bg-white opacity-30 mx-2"></div>
        <div className="text-white font-bold text-lg">NPST</div>
      </div> */}
    </div>
    // </div>
  );
};

export default Payment;
