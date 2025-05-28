
import React from "react";
import { ArrowLeft } from "lucide-react";
import BottomNav from "../BottomNav";

interface PageLayoutProps {
  children: React.ReactNode;
  title?: string;
  onBack?: () => void;
}

export const PageLayout: React.FC<PageLayoutProps> = ({ 
  children, 
  title = "Sign Up", 
  onBack 
}) => {
  return (
    <div className="min-h-[calc(100vh-56px)] bg-white flex flex-col pb-20">
      {/* Fixed header */}
      <div 
        className="flex items-center px-4 py-3 border-b justify-between fixed top-0 left-0 w-full bg-white z-30" 
        style={{ height: 56 }}
      >
        {onBack && (
          <button 
            className="flex items-center"
            onClick={onBack}
          >
            <ArrowLeft className="mr-2 text-[#222] w-6 h-6" />
          </button>
        )}
        <h1 className="text-lg font-semibold text-[#8E9196] tracking-tight">
          {title}
        </h1>
        <img 
          src="/lovable-uploads/63642765-9db8-45c0-a093-b3824778f350.png" 
          alt="Bharat Connect Logo" 
          className="h-7 w-auto" 
          style={{ objectFit: 'contain' }} 
        />
      </div>
      {/* Spacer to prevent content under header */}
      <div style={{ height: 56 }} />
      
      {/* Page content */}
      <div className="flex-1 flex flex-col">
        {children}
      </div>
      
      {/* Spacer to prevent content behind bottom nav */}
      <div style={{ height: 60 }} />
      <BottomNav />
    </div>
  );
};
