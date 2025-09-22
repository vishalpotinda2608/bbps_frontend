import React from "react";
import { ArrowLeft } from "lucide-react";
import BottomNav from "./BottomNav";
import { BHARAT_CONNECT } from "@/constants/images";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import ValidationErrorModal from "@/error/ValidationError";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import CircularIndeterminate from "./LoadingSpinner";
import LoadingSpinner from "./LoadingSpinner";
// import * as React from 'react';
// import CircularProgress from "@mui/material/CircularProgress";
// import Box from "@mui/material/Box";

interface PageLayoutProps {
  children: React.ReactNode;
  title?: string;
  onBack?: () => void;
  isHeader?: boolean;
  isBottom?: boolean;
  isLogo?:boolean
}

const PageLayout: React.FC<PageLayoutProps> = ({
  children,
  title = "Sign Up",
  onBack,
  isHeader = true,
  isBottom = true,
  isLogo=true
}) => {
  const { isNewUser } = useAppSelector((state) => state.auth);
  const { errorDetails } = useAppSelector((state) => state.error);
  const dispatch = useAppDispatch();
  const {loadingDetails} = useAppSelector((state) => state.loading)

  if (errorDetails.displayError) {
    setTimeout(() => {
      dispatch(
        updateErrorDetails({ title: null, displayError: null, success: null })
      );
    }, 4000);
  }

  const handleClearError = () => {
    dispatch(
      updateErrorDetails({ title: null, displayError: null, success: null })
    );
  };

  if (errorDetails.displayError) {
    setTimeout(() => {
      dispatch(
        updateErrorDetails({ title: null, displayError: null, success: null })
      );
    }, 5000);
  }

  return (
    <div className="min-h-[calc(100vh-56px)] bg-white flex flex-col pb-20">
      {/* <Box sx={{ display: "flex" }}>
        <CircularProgress />
      </Box> */}
      {/* <CircularIndeterminate />  */}
      {loadingDetails.isLoading && <LoadingSpinner/>}
      <ValidationErrorModal
        // title="Error"
        title={errorDetails.title}
        errorMessage={errorDetails.displayError}
        open={errorDetails.displayError ? true : false}
        clearError={handleClearError}
        success={errorDetails.success}
      ></ValidationErrorModal>
      {/* Fixed header */}
      {isHeader && (
        <div
          className="flex items-center px-4 py-3 justify-between fixed top-0 left-0 w-full bg-gradient-to-b from-blue-100 to-blue-300 z-30"
          style={{
            height: 60,
            marginTop:-3
          }}
        >
          {/* <ValidationErrorModal
            // title="Error"
            title={errorDetails.title}
            errorMessage={errorDetails.displayError}
            open={errorDetails.displayError ? true : false}
            clearError={handleClearError}
            success={errorDetails.success}
          ></ValidationErrorModal> */}
          <button className="flex items-center" onClick={onBack}>
            <ArrowLeft className="mr-2 text-[#222] w-6 h-6" />
          </button>
          <h1 className="text-lg font-semibold tracking-tight">{title}</h1>
          {isLogo ? <img
            src={BHARAT_CONNECT}
            alt="Bharat Connect Logo"
            className="h-7 w-auto"
            style={{ objectFit: "contain" }}
          />:
          <p>
          </p>
        }
        </div>
      )}
      {/* Spacer to prevent content under header */}
      {isHeader && <div style={{ height: 57 }} />}
      {/* Page content */}
      <div className="flex-1">{children}</div>
      {isBottom && <BottomNav />}
      
    </div>
  );
};

export default PageLayout;
