import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageLayout from "../components/PageLayout";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "../components/ui/tabs";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import {
  Search,
  MapPin,
  Phone,
  Mail,
  Building,
  CircleAlert,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import searchService from "@/services/api/searchSupplierService";
import { setIsSkeleton } from "@/store/slices/searchSlice";
import ListSupplierSkeleton from "@/components/ui/skeleton/ListSupplierSkeleton";
import Empty from "@/components/ui/empty";
import {
  CANCELLED_ICON,
  CIRCLE_CHECK,
  INVOICE_ICON,
  PO_ICON,
  SECURE_PAYMENT,
  SENT_ICON,
} from "@/constants/images";
import BBPSNPSTFooter from "@/utils/BBPSNPSTFooter";

/* ---------------- CONSTANTS ---------------- */
const TABS = ["saved", "invited"] as const;
type TabValue = (typeof TABS)[number];
const PAGE_SIZE = 10;

/* ---------------- TYPES ---------------- */
export interface Supplier {
  id: string;
  name: string;
  alias: string | null;
  mobile: string;
  emailId: string | null;
  lineOfBusiness: string | null;
  b2bIds: B2BID[];
  state: string;
  pincode: string;
  entityStatus: string;
  mccCode: string;
  contactNumber: string | null;
}

export interface B2BID {
  value: string;
  description: string;
  businessIdentifier: {
    documentName: string;
    value: string;
    registeredName: null;
  };
  status: string;
}

const SavedSupplier = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { buyerDeails } = useAppSelector((state) => state.dashboard);
  const { isSkeleton } = useAppSelector((state) => state.search);
  const { isSupplier } = useAppSelector((state) => state.supplier);

  /* ---------------- STATE ---------------- */
  const [activeTab, setActiveTab] = useState<TabValue>("saved");
  const [selectedSupplier, setSelectedSupplier] = useState<string | null>(null);

  const [savedSuppliers, setSavedSuppliers] = useState<Supplier[]>([]);
  const [invitedSuppliers, setInvitedSuppliers] = useState<Supplier[]>([]);

  const [savedPage, setSavedPage] = useState(0);
  const [invitedPage, setInvitedPage] = useState(0);

  const [hasMoreSaved, setHasMoreSaved] = useState(true);
  const [hasMoreInvited, setHasMoreInvited] = useState(true);
  const [isFetching, setIsFetching] = useState(false);

  const loadMoreRef = useRef<HTMLDivElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  /* ---------------- SWIPE STATE ---------------- */
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  /* ---------------- API ---------------- */
  const fetchSuppliers = useCallback(
    async (tab: TabValue, page: number) => {
      if (
        isFetching ||
        (tab === "saved" && !hasMoreSaved) ||
        (tab === "invited" && !hasMoreInvited)
      )
        return;

      setIsFetching(true);
      dispatch(setIsSkeleton(true));

      try {
        const buyerId = buyerDeails?.pan?.businesses[0]?.b2BIds[0]?.b2bId;

        const res = await searchService.getMappedSuppliers(
          buyerId,
          page,
          PAGE_SIZE,
          tab
        );

        if (res.statusCode === 404) {
          tab === "saved" ? setHasMoreSaved(false) : setHasMoreInvited(false);
          return;
        }

        const list = res?.data?.responseList;

        if (tab === "saved") {
          setSavedSuppliers((p) => (page === 0 ? list : [...p, ...list]));
          setSavedPage(page);
          setHasMoreSaved(list?.length === PAGE_SIZE);
        } else {
          setInvitedSuppliers((p) => (page === 0 ? list : [...p, ...list]));
          setInvitedPage(page);
          setHasMoreInvited(list?.length === PAGE_SIZE);
        }
      } finally {
        setIsFetching(false);
        dispatch(setIsSkeleton(false));
      }
    },
    [buyerDeails, dispatch, hasMoreSaved, hasMoreInvited, isFetching]
  );

  /* ---------------- INITIAL LOAD ---------------- */
  useEffect(() => {
    if (activeTab === "saved" && savedSuppliers.length === 0) {
      fetchSuppliers("saved", 0);
    }
    if (activeTab === "invited" && invitedSuppliers.length === 0) {
      fetchSuppliers("invited", 0);
    }
  }, [activeTab]);

  /* ---------------- INFINITE SCROLL ---------------- */
  useEffect(() => {
    observerRef.current?.disconnect();

    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || isFetching) return;

        activeTab === "saved"
          ? fetchSuppliers("saved", savedPage + 1)
          : fetchSuppliers("invited", invitedPage + 1);
      },
      { threshold: 0.1 }
    );

    if (loadMoreRef.current) observerRef.current.observe(loadMoreRef.current);

    return () => observerRef.current?.disconnect();
  }, [activeTab, savedPage, invitedPage, isFetching]);

 
  /* ---------------- TAB GESTURES ---------------- */
  const switchTab = (dir: number) => {
    const idx = TABS.indexOf(activeTab);
    const next = TABS[idx + dir];
    if (next) setActiveTab(next);
  };

  const onTouchStart = (e: React.TouchEvent) =>
    setTouchStart(e.targetTouches[0].clientX);
  const onTouchMove = (e: React.TouchEvent) =>
    setTouchEnd(e.targetTouches[0].clientX);
  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const dist = touchStart - touchEnd;
    if (dist > 50) switchTab(1);
    if (dist < -50) switchTab(-1);
    setTouchStart(null);
    setTouchEnd(null);
  };

  const onMouseDown = (e: React.MouseEvent) => setTouchStart(e.clientX);
  const onMouseMove = (e: React.MouseEvent) =>
    touchStart !== null && setTouchEnd(e.clientX);
  const onMouseUp = onTouchEnd;

  const onWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      e.preventDefault();
      e.deltaX > 0 ? switchTab(1) : switchTab(-1);
    }
  };

  /* ---------------- CARD ---------------- */
  const renderSupplierCard = (s: Supplier) => (
    <Card
      key={s.id}
      className="mb-4 p-4 cursor-pointer m-4 rounded-[12px]"
      onClick={() =>
        navigate("/supplier-details", {
          state: {
            supplier: s,
            activeTab: activeTab,
          },
        })
      }
    >
      <div className="flex justify-between mb-4 mt-1">
        <div className="flex-1">
          <p className="text-md text-[#515151]">B2B ID</p>
          <p className="font-weight-800 font-bold">{s.b2bIds[0].value}</p>
        </div>
        <div className="text-right flex-1">
          <p className="text-md text-[#515151]">Status</p>
          <div className="flex items-center justify-end">
            <img
              className="h-4 w-4 mr-1"
              src={s.entityStatus == "ACTIVE" ? CIRCLE_CHECK : CANCELLED_ICON}
              alt="status"
            />
            <span
              style={{
                color: s.entityStatus == "ACTIVE" ? "#02AE47" : "#e02424",
              }}
            >
              {s.entityStatus}
            </span>
          </div>
        </div>
      </div>

      <div className="flex justify-between mb-2 mt-1">
        <div className="flex-1">
          <p className="text-md text-[#515151]">Legal Business Name</p>
          <p className="font-weight-600 text-[#042A2F]">{s.name || "-"}</p>
        </div>
        <div className="text-right flex-1">
          <p className="text-md text-[#515151]">Brand Name</p>
          <p className="font-weight-600 text-[#042A2F] ">{s.alias || "-"}</p>
        </div>
      </div>

      <div className="flex justify-between mb-2 mt-1">
        <div className="flex-1">
          <p className="text-md text-[#515151]">Contact Number</p>
          <p className="font-weight-800 text-[#042A2F]">
            {s.contactNumber || "-"}
          </p>
        </div>
        <div className="text-right flex-1">
          <p className="text-md text-[#515151]">Pin Code</p>
          <p className="font-weight-800 text-[#042A2F]">{s.pincode || "-"}</p>
        </div>
      </div>
    </Card>
  );

  const getStatusIcon = (status: string): any => {
    switch (status) {
      case "ACTIVE":
      case "UPDATED":
      case "ACCEPTED":
      case "SUPPLIER_ACCEPTED":
        return { color: "#02AE47", Icon: CIRCLE_CHECK };

      case "SENT_TO_SUPPLIER":
        return { color: "#568EFF", Icon: SENT_ICON };

      case "CREATION_IN_PROGRESS":
      case "UPDATION_IN_PROGRESS":
      case "Under Review":
      case "CANCELLATION_IN_PROGRESS":
        return { color: "#ee9025", Icon: CircleAlert };

      case "CREATION_FAILED":
      case "UPDATION_FAILED":
      case "CANCEL_FAILED":
      case "CANCELLED":
      case "SUPPLIER_REJECTED":
        return { color: "#e02424", Icon: CANCELLED_ICON };

      case "SUPPLIER_RETURNED":
        return { color: "#6b7280", Icon: CircleAlert };

      default:
        return { color: "#4B5563", Icon: CircleAlert };
    }
  };

  return (
    <PageLayout
      title="Supplier List"
      isBottom={false}
      onBack={() => navigate("/dashboard")}
    >
      <div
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
          onValueChange={(v) => setActiveTab(v as TabValue)}
        >
          {/* -------- TAB HEADER (SAME AS INVOICE) -------- */}
          <TabsList className="w-full h-12 bg-transparent p-0 flex border-b border-[#00DBA4]">
            <TabsTrigger
              value="saved"
              className="
                flex-1 h-full rounded-none bg-transparent
                text-[#eee] border-b-2 border-[#00DBA4]
                data-[state=active]:border-b-4
                data-[state=active]:border-[#00DBA4]
                data-[state=active]:bg-background-transparent
                data-[state=active]:font-bold
                data-[state=active]:text-[#fff]
              "
            >
              Saved Supplier
            </TabsTrigger>

            <TabsTrigger
              value="invited"
              className="
                flex-1 h-full rounded-none bg-transparent
                text-[#eee] border-b-2 border-[#00DBA4]
                data-[state=active]:border-b-4
                data-[state=active]:border-[#00DBA4]
                data-[state=active]:font-bold
                data-[state=active]:text-[#fff]
                  data-[state=active]:bg-background-transparent

              "
            >
              Invited Supplier
            </TabsTrigger>
          </TabsList>

          {/* -------- TAB BODY (ANIMATED) -------- */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{
                opacity: 0,
                x: activeTab === "invited" ? 100 : -100,
              }}
              animate={{ opacity: 1, x: 0 }}
              exit={{
                opacity: 0,
                x: activeTab === "invited" ? -100 : 100,
              }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="mt-4"
            >
              <TabsContent value={activeTab} className="m-0 mb-10">
                {isSkeleton ? (
                  <ListSupplierSkeleton />
                ) : (activeTab === "saved" ? savedSuppliers : invitedSuppliers)
                    ?.length > 0 ? (
                  (activeTab === "saved"
                    ? savedSuppliers
                    : invitedSuppliers
                  ).map(renderSupplierCard)
                ) : (
                  <Empty />
                )}

                <div ref={loadMoreRef} className="h-6" />
              </TabsContent>
            </motion.div>
          </AnimatePresence>
        </Tabs>
      </div>

      <Button
        className="fixed bottom-16 right-6 rounded-full h-12 w-12 bg-[#0E7077]"
        onClick={() => navigate("/search")}
      >
        <Search />
      </Button>
      <BBPSNPSTFooter />
    </PageLayout>
  );
};

export default SavedSupplier;
