import PageLayout from "@/components/PageLayout";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function OnlinePayment() {
  const [animationClass, setAnimationClass] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    setAnimationClass("animate-fade-in");
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <PageLayout title="Offline Payment" isBottom={false} onBack={() => navigate("/payment")}>
      <div className="flex flex-col min-h-screen my-auto pb-40">
        {/* <div className="h-screen w-screen bg-white flex items-center justify-center relative overflow-hidden "> */}
        {/* <div className="flex-1 flex flex-col items-center justify-center relative overflow-hidden my-auto"> */}
        <div className="flex-grow flex items-center justify-center relative overflow-hidden">
          {/* Subtle background animation */}
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-200/40 rounded-full blur-3xl animate-pulse delay-1000"></div>
          </div>

          {/* Main content */}
          <div className={`text-center z-10 ${animationClass}`}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8">
              <span className="animate-gradient" style={{ color: "#09A0DC" }}>
                Coming
              </span>
            </h1>

            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold">
              <span
                className="animate-gradient-reverse"
                style={{ color: "#09A0DC" }}
              >
                Soon
              </span>
            </h2>

            {/* Animated dots */}
            <div className="mt-12 flex justify-center space-x-2">
              <div
                className="w-3 h-3 rounded-full animate-bounce"
                style={{ backgroundColor: "#09A0DC" }}
              ></div>
              <div
                className="w-3 h-3 rounded-full animate-bounce delay-100"
                style={{ backgroundColor: "#09A0DC" }}
              ></div>
              <div
                className="w-3 h-3 rounded-full animate-bounce delay-200"
                style={{ backgroundColor: "#09A0DC" }}
              ></div>
            </div>
          </div>

          <style>{`
          @keyframes fade-in {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes gradient {
            0%,
            100% {
              background-position: 0% 50%;
            }
            50% {
              background-position: 100% 50%;
            }
          }

          @keyframes gradient-reverse {
            0%,
            100% {
              background-position: 100% 50%;
            }
            50% {
              background-position: 0% 50%;
            }
          }

          .animate-fade-in {
            animation: fade-in 1.5s ease-out forwards;
          }

          .animate-gradient {
            background-size: 200% 200%;
            animation: gradient 4s ease-in-out infinite;
          }

          .animate-gradient-reverse {
            background-size: 200% 200%;
            animation: gradient-reverse 4s ease-in-out infinite;
          }
        `}</style>
        </div>
      </div>
    </PageLayout>
  );
}
