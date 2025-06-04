import React from "react";
import { ArrowLeft } from "lucide-react";
import BottomNav from "./BottomNav";
import { BHARAT_CONNECT } from "@/constants/images";
import { useAppSelector } from "@/store/hooks";

interface PageLayoutProps {
  children: React.ReactNode;
  title?: string;
  onBack?: () => void;
  isHeader?: boolean;
  isBottom?: boolean
}

const PageLayout: React.FC<PageLayoutProps> = ({
  children,
  title = "Sign Up",
  onBack,
  isHeader = true,
  isBottom=true
  
}) => {
  const { isNewUser } = useAppSelector((state) => state.auth);

  return (
    <div className="min-h-[calc(100vh-56px)] bg-white flex flex-col pb-20">
      {/* Fixed header */}
      {isHeader && (
        <div
          className="flex items-center px-4 py-3 justify-between fixed top-0 left-0 w-full bg-gradient-to-b from-blue-100 to-blue-300 z-30"
          style={{
            height: 56,
            // boxShadow: "0px 4px 5px rgba(0, 0, 0, 0.2)",
            // marginTop: 16,
          }}
        >
          <button className="flex items-center" onClick={onBack}>
            <ArrowLeft className="mr-2 text-[#222] w-6 h-6" />
          </button>
          <h1 className="text-lg font-semibold tracking-tight">{title}</h1>
          <img
            src={BHARAT_CONNECT}
            alt="Bharat Connect Logo"
            className="h-7 w-auto"
            style={{ objectFit: "contain" }}
          />
        </div>
      )}
      {/* Spacer to prevent content under header */}
      {isHeader && <div style={{ height: 56 }} />}
      {/* Page content */}
      <div className="flex-1">{children}</div>
      {!isNewUser && isBottom && <BottomNav />}
    </div>
  );
};

export default PageLayout;
