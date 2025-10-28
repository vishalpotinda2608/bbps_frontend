import React from "react";
import { ArrowLeft } from "lucide-react";
import BottomNav from "./BottomNav";
import { BACK_BUTTON, BHARAT_CONNECT } from "@/constants/images";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import ValidationErrorModal from "@/error/ValidationError";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import CircularIndeterminate from "./LoadingSpinner";
import LoadingSpinner from "./LoadingSpinner";
import Loader from "./ui/Loader/Loader";
// import * as React from 'react';
// import CircularProgress from "@mui/material/CircularProgress";
// import Box from "@mui/material/Box"; 57

interface PageLayoutProps {
  children: React.ReactNode;
  title?: string;
  onBack?: () => void;
  isHeader?: boolean;
  isBottom?: boolean;
  isLogo?: boolean;
}

const PageLayout: React.FC<PageLayoutProps> = ({
  children,
  title = "Sign Up",
  onBack,
  isHeader = true,
  isBottom = true,
  isLogo = false,
}) => {
  const { isNewUser } = useAppSelector((state) => state.auth);
  const { errorDetails } = useAppSelector((state) => state.error);
  const dispatch = useAppDispatch();
  const { loadingDetails } = useAppSelector((state) => state.loading);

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
    // <div className="min-h-[calc(100vh-56px)] flex flex-col pb-20">
    <div className="flex flex-col flex-1 min-h-0 bg-white">
      {/* <CircularIndeterminate />  */}
      {loadingDetails.isLoading && <Loader />}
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
          className="flex items-center px-4 py-3 fixed top-0 left-0 w-full"
          style={{
            height: 60,
            marginTop: 0,
            background: "#13666B",
            zIndex: 10,
          }}
        >
          <button className="flex items-center" onClick={onBack}>
            <img
              src={BACK_BUTTON}
              alt="Bharat Connect Logo"
              className="h-10 w-10"
              style={{ objectFit: "contain" }}
            />
          </button>
          <h1 className="text-[20px] ml-4 font-semibold tracking-tight text-white">
            {title}
          </h1>
          {isLogo ? (
            <img
              src={BHARAT_CONNECT}
              alt="Bharat Connect Logo"
              className="h-7 w-auto"
              style={{ objectFit: "contain" }}
            />
          ) : (
            <p></p>
          )}
        </div>
      )}
      {/* Spacer to prevent content under header */}
      {isHeader && <div style={{ height: 57 }} />}
      {/* Page content */}
      {/* <div className="flex-1">{children}</div> */}
      <div className="flex flex-col flex-1 min-h-0">{children}</div>
      {isBottom && <BottomNav />}
    </div>
  );
};

export default PageLayout;
