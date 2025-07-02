// import PageLayout from "@/components/PageLayout";
// import React, { useEffect, useRef, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Input } from "@/components/ui/input";
// import {
//   CALENDER,
//   EMPTY_DATA,
//   RELOAD_ICON,
//   SEARCH_ICON,
// } from "@/constants/images";
// import { Button } from "@/components/ui/button";
// import SearchBox from "@/components/payment/SearchBox";
// import {
//   debounceTime,
//   distinctUntilChanged,
//   fromEvent,
//   map,
//   of,
//   switchMap,
// } from "rxjs";
// import InvoiceCard from "@/components/payment/InvoiceCard";
// import { useAppDispatch, useAppSelector } from "@/store/hooks";
// import { useMutation, useQuery } from "@tanstack/react-query";
// import paymentService from "@/services/api/paymentService";
// import { useDispatch } from "react-redux";

// import { queryClient } from "@/App";
// import {
//   DueInvoiceCartDetails,
//   InvoiceHistory,
//   updateDueInvoiceCartDetails,
//   updateInvoiceHistory,
// } from "@/store/slices/paymentSlice";
// import InvoiceHistoryCard from "@/components/payment/invoiceHistoryCard";
// import { useSwipeable } from "react-swipeable";

// // let initialDueInvoiceCardDetails;
// // let initialHistoryCard;

// const Payment = () => {
//   const navigate = useNavigate();
//   const inputRef = useRef<HTMLInputElement>(null);
//   const [activeTab, setActiveTab] = useState("due-invoice");
//   // const [invoice, setInvoice] = useState([])
//   const { dueInvoiceCartDetails } = useAppSelector((state) => state.payment);
//   const { invoiceHistory } = useAppSelector((state) => state.payment);
//   const [dueInvoice, setDueInvoice] = useState(dueInvoiceCartDetails);
//   const [invoiceHistoryCart, setInvoiceHistoryCart] = useState(invoiceHistory);
//   const dispatch = useAppDispatch();
//   const activeTabRef = useRef(activeTab);
//   // const invoiceHistoryRef = useRef(invoiceHistory);
//   // const dueInvoiceCartDetailsRef = useRef(dueInvoiceCartDetails);
//   const initialDueInvoiceCardDetailsRef = useRef([]);
//   const initialHistoryCardRef = useRef([]);

//   useEffect(() => {
//     activeTabRef.current = activeTab;
//     // invoiceHistoryRef.current = invoiceHistory;
//     // dueInvoiceCartDetailsRef.current = dueInvoiceCartDetails;
//   }, [
//     activeTab,
//     // , invoiceHistory, dueInvoiceCartDetails
//   ]);

//   console.log("------------------- dueInvoice ", dueInvoice);
//   console.log(
//     "####################### invoiceHistoryCart ",
//     invoiceHistoryCart
//   );

//   const { data, isPending, isError, error } = useQuery({
//     queryKey: ["invoice-cart", "history-cart"],
//     queryFn: ({ signal }) => {
//       let tempDataVari;
//       if (activeTab == "history") {
//         tempDataVari = paymentService.getInvoiceHistory();
//       } else {
//         tempDataVari = paymentService.getAllDueInvoice();
//       }
//       return tempDataVari;
//     },
//   });

//   console.log("---------------------------- data", data);

//   if (isError) {
//     console.log("-------------------- The error is", error);
//   }

//   console.log(
//     "----------------------------- invoiceCardDetails",
//     dueInvoiceCartDetails
//   );

//   console.log(
//     "----------------------------****************************** The active tab is",
//     activeTab
//   );

//   useEffect(() => {
//     if (Array.isArray(data)) {
//       if (activeTab == "history") {
//         dispatch(updateInvoiceHistory(data));
//         setInvoiceHistoryCart(data);
//         console.log("---------------------------latest data set", data);
//         initialHistoryCardRef.current = data;
//       } else {
//         dispatch(updateDueInvoiceCartDetails(data));
//         setDueInvoice(data);
//         console.log("---------------------------latest data set", data);
//         initialDueInvoiceCardDetailsRef.current = data;
//       }
//     }
//   }, [data]);

//   useEffect(() => {
//     queryClient.invalidateQueries({
//       queryKey: ["invoice-cart", "history-cart"],
//     });
//   }, [activeTab]);

//   const { mutate } = useMutation({
//     mutationFn: async (invoiceNumber: string) => {
//       if (activeTab == "history") {
//         return await paymentService.searchInvoiceHistory(invoiceNumber);
//       } else {
//         return await paymentService.searchInvoiceByNumber(invoiceNumber);
//       }
//     },
//     onSuccess: (data) => {
//       console.log("------------------- search retur data", data);
//       if (Array.isArray(data)) {
//         if (activeTab == "history") {
//           const invoHist = data as InvoiceHistory[];
//           // dispatch(updateInvoiceHistory(invoHist));
//           setInvoiceHistoryCart(invoHist);
//         } else {
//           const dueInvo = data as DueInvoiceCartDetails[];
//           // dispatch(updateDueInvoiceCartDetails(dueInvo));
//           console.log("-------------changing data");
//           console.log("----------------------setting dueInvoas", data);
//           setDueInvoice(dueInvo);
//         }
//       }
//     },
//   });

//   const handleClick = (invoiceNumber: string) => {
//     if (activeTab == "history") {
//       navigate("/payment/history/" + invoiceNumber);
//     } else {
//       navigate("/payment/due-invoice/" + invoiceNumber);
//     }
//   };

//   useEffect(() => {
//     const input$ = fromEvent(inputRef.current!, "input").pipe(
//       map((event: any) => event.target.value.trim()),
//       debounceTime(300),
//       distinctUntilChanged(),
//       switchMap((query) => {
//         console.log("--------------------------- query", typeof query);
//         if (query == "" || query == null || query == undefined) {
//           console.log("----------------------- type data is ", typeof data);
//           if (activeTabRef.current == "history") {
//             // console.log(
//             //   "------------------------------ search histor data",
//             //   initialHistoryCardRef.current
//             // );
//             setInvoiceHistoryCart(initialHistoryCardRef.current);
//             // console.log(
//             //   "------------------------------ search invoic invoHisto",
//             //   initialHistoryCardRef.current
//             // );
//             queryClient.invalidateQueries({ queryKey: ["history-cart"] });
//           } else if (activeTabRef.current == "due-invoice") {
//             // console.log(
//             //   "------------------------------ search invoic data",
//             //   initialDueInvoiceCardDetailsRef.current
//             // );
//             // if(dueInvoiceCartDetails.length > 0){
//             setDueInvoice(initialDueInvoiceCardDetailsRef.current);
//             // }
//             // console.log(
//             //   "------------------------------ search invoic invoData",
//             //   initialDueInvoiceCardDetailsRef.current
//             // );
//             queryClient.invalidateQueries({ queryKey: ["invoice-cart"] });
//           }
//           console.log("----------------------------- query", query);
//         } else {
//           mutate(query);
//         }
//         return of([]);
//       })
//     );

//     const subscription = input$.subscribe((value) => {
//       // Set State Here To Get The Value
//     });
//     return () => subscription.unsubscribe();
//   }, []);

//   return (
//     <PageLayout title="Payment" isBottom={false} onBack={() => navigate(-1)}>
//       <div className="min-h-[calc(100vh-120px)] pt-4 relative">
//         {/* Search Bar */}
//         <div className="fixed left-1/2 w-[22rem] bg-white transform -translate-x-1/2 -translate-y-1/2 mt-8">
//           <SearchBox ref={inputRef} />
//         </div>
//         {/* Tabs */}
//         {/* <div
//           ref={tabsRef}
//           onTouchStart={onTouchStart}
//           onTouchMove={onTouchMove}
//           onTouchEnd={onTouchEnd}
//           onMouseDown={onMouseDown}
//           onMouseMove={onMouseMove}
//           onMouseUp={onMouseUp}
//           // onWheel={onWheel}
//           className="select-none"
//         > */}
//         <Tabs
//           defaultValue="due-invoice"
//           className="w-full"
//           value={activeTab}
//           onValueChange={setActiveTab}
//         >
//           <TabsList className="w-full h-12 bg-white p-0 flex border-b border-gray-200 fixed mt-10 ml-0 mr-0 px-4">
//             <TabsTrigger
//               value="due-invoice"
//               className="flex-1 h-full data-[state=active]:border-b-4 border-b-2 data-[state=active]:border-[#09A0DC] data-[state=active]:font-semibold rounded-none data-[state=active]:bg-transparent bg-transparent"
//             >
//               Due Invoice
//             </TabsTrigger>
//             <TabsTrigger
//               value="history"
//               className="flex-1 h-full data-[state=active]:border-b-4 border-b-2 data-[state=active]:border-[#09A0DC] data-[state=active]:font-semibold rounded-none data-[state=active]:bg-transparent bg-transparent"
//             >
//               HISTORY
//             </TabsTrigger>
//             {/* <TabsTrigger
//                 value="history"
//                 className="flex-1 h-full data-[state=active]:border-b-4 border-b-2 data-[state=active]:border-[#09A0DC] data-[state=active]:font-semibold rounded-none data-[state=active]:bg-transparent bg-transparent"
//               >
//                 All
//               </TabsTrigger> */}
//           </TabsList>

//           <TabsContent
//             value="due-invoice"
//             className="transition-opacity duration-300 ease-in-out px-4 pt-[6rem]"
//           >
//             {dueInvoice?.length > 0 ? (
//               dueInvoice.map((invoice, index) => (
//                 <InvoiceCard
//                   key={invoice.invoiceNumber}
//                   supplierName={invoice.supplierName}
//                   invoiceNumber={invoice.invoiceNumber}
//                   creationDate={invoice.creationDate}
//                   paymentAmount={invoice.paymentAmount}
//                   dueDate={invoice.dueDate}
//                   onClick={handleClick}
//                 />
//               ))
//             ) : (
//               <div className="flex justify-center items-center h-[40vh]">
//                 <img src={EMPTY_DATA} className=" w-20 h-20" />
//               </div>
//             )}
//           </TabsContent>
//           <TabsContent
//             value="history"
//             // className="mt-4 transition-opacity duration-300 ease-in-out"
//             className="transition-opacity duration-300 ease-in-out px-4 pt-[6rem]"
//           >
//             {invoiceHistoryCart?.length > 0 ? (
//               invoiceHistoryCart.map((invoice, index) => (
//                 <InvoiceHistoryCard
//                   key={invoice.invoiceNumber}
//                   invoiceNumber={invoice.invoiceNumber}
//                   totalInvoiceValue={invoice.totalInvoiceValue}
//                   status={invoice.status}
//                   paymentDueDate={invoice.paymentDueDate}
//                   onClick={handleClick}
//                 />
//               ))
//             ) : (
//               <div className="flex justify-center items-center h-[40vh]">
//                 <img src={EMPTY_DATA} className=" w-20 h-20" />
//               </div>
//             )}
//           </TabsContent>
//         </Tabs>
//       </div>
//     </PageLayout>
//   );
// };

// export default Payment;
