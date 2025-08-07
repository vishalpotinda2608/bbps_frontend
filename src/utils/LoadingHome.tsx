import React, { useState, useEffect } from "react";
import { BHARAT_CONNECT } from "@/constants/images";

const LoadingScreen = ({
  setIsLoading,
  isLoading,
}: // isFadeOut
{
  setIsLoading: (loading: boolean) => void;
  isLoading: boolean;
  // isFadeOut: boolean
}) => {
  // const isLoading = true;
  // const [showLoading, setShowLoading] = useState(isLoading);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true);
      setIsLoading(false);
    }, 5000);

    return () => clearTimeout(timer);
    // if (!isLoading) {
    //   setFadeOut(true);
    //   const timer = setTimeout(() => {
    //     setIsLoading(false);
    //     // if (onLoadingComplete) {
    //     //   onLoadingComplete();
    //     // }
    //   }, 1000);
    //   return () => clearTimeout(timer);
    // }
    // }, [isLoading]);
  }, []);

  // if (!showLoading) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-white transition-opacity duration-1000 ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Pulse background effect */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-96 h-96 bg-gray-100 bg-opacity-30 rounded-full animate-pulse"></div>
      </div>

      {/* Logo container */}
      <div className="relative z-10 mb-8">
        <img
          src={BHARAT_CONNECT}
          alt="Bharat Connect Logo"
          className="w-40 max-w-[80vw] h-auto drop-shadow-lg animate-pulse sm:w-72 md:w-80"
          style={{
            animation: "blink 1.5s ease-in-out infinite",
          }}
        />
      </div>

      {/* Loading text */}
      {/* <div className="text-gray-700 text-lg font-light tracking-widest animate-pulse">
        Loading
        <span className="inline-block animate-bounce">...</span>
      </div> */}

      {/* Custom CSS for blink animation */}
      <style>{`
        @keyframes blink {
          0%,
          50% {
            opacity: 1;
            transform: scale(1);
          }
          25% {
            opacity: 0.3;
            transform: scale(0.98);
          }
          75% {
            opacity: 0.7;
            transform: scale(1.02);
          }
        }
      `}</style>
    </div>
  );
};

export default LoadingScreen;
