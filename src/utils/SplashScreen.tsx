import React, { useState, useEffect } from "react";
import { BHARAT_CONNECT, POWER_BY_NPST, SPLASH_LOGO } from "@/constants/images";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "@/store/hooks";
import { setNewUser } from "@/store/slices/loginSlice";

const SplashScreen = () => {
  // const isLoading = true;
  // const [showLoading, setShowLoading] = useState(isLoading);
  const [fadeOut, setFadeOut] = useState(false);
  const navigate=useNavigate()
  const dispatch = useAppDispatch();

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true);
      navigate('/started')
      dispatch(setNewUser({ isNewUser:true }));
    }, 3000);


    return () => clearTimeout(timer);
   
  }, []);


  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center`}
    >
     
      {/* Logo container */}
      <div className="relative z-10 mb-8">
        <img
          src={SPLASH_LOGO}
          alt="Bharat Connect Logo"
          className="w-40 max-w-[80vw] h-auto"
        />
      </div>

      {/* Powered by at bottom */}
      <div className="fixed inset-x-0 bottom-8 z-10 flex justify-center">
        <img
          src={POWER_BY_NPST}
          alt="Powered by NPST"
          className="w-100 h-auto opacity-90"
        />
      </div>
     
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

export default SplashScreen;
