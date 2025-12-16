import React, { useState, useRef, useEffect } from "react";
import PageLayout from "../components/PageLayout";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import {
  Search,
  RefreshCw,
  CalendarDays,
  CircleAlert,
  CircleCheck,
  CircleX,
  Plus,
  SquarePen,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import CalendarModal from "@/components/ui/CalenderModel";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  CALENDER,
  CANCELLED_ICON,
  CIRCLE_CHECK,
  PLUS_ICON,
  RELOAD_ICON,
  SEARCH_ICON,
  SENT_ICON,
} from "@/constants/images";
import { purchaseOrderService } from "@/services";
import ListSupplierSkeleton from "@/components/ui/skeleton/ListSupplierSkeleton";
import Empty from "@/components/ui/empty";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  resetPurchaseOrder,
  updateIsEdit,
} from "@/store/slices/purchaseOrderSlice";
import BBPSNPSTFooter from "@/utils/BBPSNPSTFooter";
import DateRangePicker from "@/components/ui/DateRangePicker";
import { CANCELLED } from "dns";

const POHistory = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { buyerDeails } = useAppSelector((state) => state.dashboard);

  const [isCalender, setIsCalender] = useState(false);
  const [activeTab, setActiveTab] = useState("active");
  const tabsRef = useRef<HTMLDivElement>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const [purchaseActiveOrders, setPurchaseActiveOrders] = useState([]);
  const [purchaseAllOrders, setPurchaseAllOrders] = useState([]);
  const [isSkeleton, setIsSkeleton] = useState(false);
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(100);
  const [isShowCalander, setIsShowCalander] = useState(false);

  const openCalender = () => setIsShowCalander(true);
  const closeCalender = () => setIsShowCalander(false);

  const handleCreatePO = () => {
    dispatch(updateIsEdit(false));
    dispatch(resetPurchaseOrder());
    navigate("/create-po");
  };

  const handleEditPO = (id: string) => {
    navigate("/po-details", { state: id });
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

    if (isLeftSwipe && activeTab === "active") {
      setActiveTab("completed");
    }
    if (isRightSwipe && activeTab === "completed") {
      setActiveTab("active");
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

    if (isLeftSwipe && activeTab === "active") {
      setActiveTab("completed");
    } else if (isRightSwipe && activeTab === "completed") {
      setActiveTab("active");
    }

    setTouchStart(null);
    setTouchEnd(null);
  };

  const backHandler = () => {
    navigate(-1);
  };
  // Handle wheel events for horizontal scroll
  const onWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      e.preventDefault();
      if (e.deltaX > 0 && activeTab === "active") {
        setActiveTab("completed");
        getAllPurchaseOrder();
      } else if (e.deltaX < 0 && activeTab === "completed") {
        setActiveTab("active");
        getActivePurchaseOrder();
      }
    }
  };

  useEffect(() => {
    if (activeTab === "active") {
      getActivePurchaseOrder();
    } else if (activeTab === "completed") {
      getAllPurchaseOrder();
    }
  }, [activeTab]);

  const getActivePurchaseOrder = async () => {
    setIsSkeleton(true);
    // const buyerId = buyerDeails.pan.businesses[0].b2bId;
    // console.log(buyerId);
    const response = await purchaseOrderService.getActivePurchaseOrder(
      page,
      size
    );
    setPurchaseActiveOrders(response.data.responseList);
    setIsSkeleton(false);
  };

  const getAllPurchaseOrder = async () => {
    setIsSkeleton(true);
    const buyerId = buyerDeails.pan.businesses[0].b2bId;
    const response = await purchaseOrderService.getAllPurchaseOrder(
      buyerId,
      page,
      size
    );
    const allPOList = response?.data?.responseList || [];
    setPurchaseAllOrders(allPOList);
    setIsSkeleton(false);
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
  const [isShowCalander, setIsShowCalander] = useState(false);

    const endFormatedDate = `${endYear}-${endMonth}-${endDay}`;
    setIsShowCalander((preValu) => !preValu);
  };

  const handleCalanderClick = () => {
    setIsShowCalander((preValu) => !preValu);
  };

  


  const getStatusIcon = (status): any => {
    switch (status) {
      case "ACTIVE":
      case "UPDATED":
      case "ACCEPTED":
      case "SUPPLIER_ACCEPTED":
        return { color: "#02AE47", Icon: CIRCLE_CHECK }; // green check
      
      case "SENT_TO_SUPPLIER":
              return { color:'#42a9af',Icon:SENT_ICON}

      case "CREATION_IN_PROGRESS":
      case "UPDATION_IN_PROGRESS":
      case "Under Review":
      case "CANCELLATION_IN_PROGRESS":
        return { color: "#ee9025", Icon: CircleAlert }; // orange alert

      case "CREATION_FAILED":
      case "UPDATION_FAILED":
      case "CANCEL_FAILED":
      case "CANCELLED":
      case "SUPPLIER_REJECTED":
        return { color: "#e02424", Icon: CANCELLED_ICON }; // red cross

      case "SUPPLIER_RETURNED":
        return { color: "#6b7280", Icon: CircleAlert }; // grey

      default:
        return { color: "#4B5563", Icon: CircleAlert }; // default grey alert
    }
  };

  return (
    <PageLayout
      isBottom={false}
      title="Purchase Order History"
      onBack={() => backHandler()}
    >
      <div className="flex flex-col p-4 pt-2 ">
       <div className="relative flex justify-between mb-4 gap-2">
                 <div className="relative flex-1 flex items-center bg-gray-50 border border-[#9A9CB2] rounded-[10px] overflow-hidden">
                   <Input
                     className="pl-4 pr-10 bg-transparent border-none focus:ring-0 focus:outline-none shadow-none"
                     placeholder="Search Invoice Number"
                    //  value={searchTerm}
                    //  onChange={(e) => searchInvoiceHandler(e.target.value)}
                     style={{ boxShadow: "none" }}
                   />
                   <img
                     src={SEARCH_ICON}
                     className="absolute right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 pointer-events-none"
                   />
                 </div>
                 <div className="flex justify-between items-center ">
                   <Button
                     variant="link"
                     size="icon"
                     onClick={openCalender}
                     className="p-0 h-7 w-7 ml-4"
                   >
                     <img src={CALENDER} className="h-7 w-7 " />
                   </Button>
                   <Button variant="link" size="icon" className="ml-2">
                     <img src={RELOAD_ICON} className="h-6 w-6 text-[#09A0DC]" />
                   </Button>
                 </div>
               </div>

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
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="w-full grid grid-cols-2 h-10 mb-4 p-0 bg-transparent border-[#00DBA4]">
              <TabsTrigger
                value="active"
                className="text-[#fff] border-[#00DBA4] data-[state=active]:border-b-4 border-b-2 data-[state=active]:border-[#00DBA4] data-[state=active]:text-[#fff] data-[state=active]:font-bold data-[state=active]:bg-transparent data-[state=active]:shadow-none rounded-none"
              >
                Active
              </TabsTrigger>
              <TabsTrigger
                value="completed"
                className="text-[#fff] border-[#00DBA4] data-[state=active]:border-b-4 border-b-2 data-[state=active]:border-[#00DBA4] data-[state=active]:text-[#fff] data-[state=active]:font-bold data-[state=active]:bg-transparent data-[state=active]:shadow-none rounded-none"
              >
                All
              </TabsTrigger>
            </TabsList>

            <TabsContent value="active" className="mt-0 animate-slide-in-right">
              {/* <div className="relative flex justify-between mb-4 gap- 2">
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
                    placeholder="Search Purchase Order No."
                  />
                </div>
                <div className="ml-1">
                  <Button variant="link" onClick={openCalender} size="icon">
                    <img src={CALENDER} className="h-5 w-5 text-[#09A0DC]" />
                  </Button>
                  <Button variant="link" size="icon">
                    <img src={RELOAD_ICON} className="h-5 w-5 text-[#09A0DC]" />
                  </Button>
                </div>
              </div> */}

              {!isSkeleton ? (
                <div className="space-y-4">
                  {purchaseActiveOrders.length > 0 ? (
                    purchaseActiveOrders.map((po) => {
                      const { color, Icon } = getStatusIcon(po.status || "");

                      return (
                        <div
                          key={po.buyerPONumber}
                          onClick={() => handleEditPO(po.buyerPONumber)}
                          className={`rounded-[15px] p-4 shadow cursor-pointer bg-[#fff]  relative`}
                        >
                          <div className="flex justify-between items-center mb-2">
                            <div>
                              <p className="text-md text-[#042A2F]">
                                PO Number
                              </p>
                              <p className="font-weight-600">
                                {po.buyerPONumber}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-md text-[#042A2F]">Status</p>
                              <div className="flex items-center">
                                {/* <Icon
                                  fill={color}
                                  className="w-5 h-5 mr-1 text-white"
                                /> */}
                                <img
                                  className="h-4 w-4 mr-1"
                                  src={getStatusIcon(po.status).Icon}
                                  alt="status"
                                />
                                <span
                                  style={{
                                    color: getStatusIcon(po.status).color,
                                  }}
                                >
                                  {po.status}
                                </span>
                              </div>
                            </div>
                          </div>
                          <hr></hr>

                          <div className="flex justify-between items-start mt-2">
                            <div className="flex-1">
                              <div className="text-sm text-gray-600">
                                Total PO Value
                              </div>
                              <div className="font-medium mt-1">
                                ₹ {po.totalPOValue || 0}
                              </div>
                            </div>
                            <div className="flex-1">
                              <div className="text-sm text-gray-600">
                                Creation Date
                              </div>
                              <div className="font-medium mt-1">
                                {"2025-10-15"}
                              </div>
                            </div>
                          </div>
                          {/* <div className="flex justify-around items-center mt-4 mb-2 w-[50%]">
                            <div className="font-medium text-[#175A60]">
                              Edit
                            </div>
                            <div className="font-medium text-[#175A60]">
                              Cancel
                            </div>
                          </div> */}
                        </div>
                      );
                    })
                  ) : (
                    <Empty />
                  )}
                </div>
              ) : (
                <ListSupplierSkeleton />
              )}
            </TabsContent>

            <TabsContent
              value="completed"
              className="mt-0 animate-slide-in-right"
            >
              {/* <div className="relative flex justify-between mb-4 gap- 2">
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
                    placeholder="Search Purchase Order No."
                  />
                </div>
                <div className="ml-1">
                  <Button variant="link" onClick={openCalender} size="icon">
                    <img src={CALENDER} className="h-5 w-5 text-[#09A0DC]" />
                  </Button>
                  <Button variant="link" size="icon">
                    <img src={RELOAD_ICON} className="h-5 w-5 text-[#09A0DC]" />
                  </Button>
                </div>
              </div> */}

              {!isSkeleton ? (
                <div className="space-y-4 mb-10">
                  {purchaseAllOrders.length > 0 ? (
                    purchaseAllOrders.map((po) => {
                      const { color, Icon } = getStatusIcon(po.status || "");
                      return (
                        <div
                          key={po.buyerPONumber}
                          onClick={() => handleEditPO(po.buyerPONumber)}
                          className={`rounded-[15px] p-4 shadow cursor-pointer bg-[#fff] relative`}
                        >
                          <div className="flex justify-between items-center mb-2">
                            <div>
                              <p className="text-md text-[#042A2F]">
                                PO Number
                              </p>
                              <p className="font-weight-600">
                                {po.buyerPONumber}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-md text-[#042A2F]">Status</p>
                              <div className="flex items-center">
                                {/* <Icon
                                  fill={color}
                                  className="w-5 h-5 mr-1 text-white"
                                /> */}
                                <img
                                  className="h-4 w-4 mr-1"
                                  src={getStatusIcon(po.status).Icon}
                                  alt="status"
                                />
                                <span
                                  style={{
                                    color: getStatusIcon(po.status).color,
                                  }}
                                >
                                  {po.status}
                                </span>
                              </div>
                            </div>
                          </div>
                          <hr></hr>

                          <div className="flex justify-between items-start mt-2">
                            <div className="flex-1">
                              <div className="text-sm text-gray-600">
                                Total PO Value
                              </div>
                              <div className="font-medium mt-1">
                                ₹ {po.totalPOValue || 0}
                              </div>
                            </div>
                            <div className="flex-1">
                              <div className="text-sm text-gray-600">
                                Creation Date
                              </div>
                              <div className="font-medium mt-1">
                                {"2025-10-15"}
                              </div>
                            </div>
                          </div>

                          {/* <div className="flex justify-around items-center mt-4 mb-2 w-[50%]">
                            <div className="font-medium text-[#175A60]">
                              Edit
                            </div>
                            <div className="font-medium text-[#175A60]">
                              Cancel
                            </div>
                          </div> */}
                        </div>
                      );
                    })
                  ) : (
                    <Empty />
                  )}
                </div>
              ) : (
                <ListSupplierSkeleton />
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
      {isShowCalander && (
             <DateRangePicker
               handleDateSelectionDone={handleDateSelectionDone}
               handleCalanderClose={handleCalanderClick}
               isModalOpen={isShowCalander}
             />
           )}{" "}
      <Button
        onClick={handleCreatePO}
        className="fixed bottom-[75px] right-7 bg-[#0E7077] hover:bg-[#0E7077] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg"
        aria-label="Search Suppliers"
      >
        <img src={PLUS_ICON} className="h-7 w-7 " />
      </Button>
      <BBPSNPSTFooter />
    </PageLayout>
  );
};

export default POHistory;
