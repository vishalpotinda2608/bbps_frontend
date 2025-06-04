import React, { useState, useEffect } from "react";
import { ONBOARDING_STEPS } from "@/constants/onboarding";
import { useAppSelector } from "@/store/hooks";

// Mock data for demonstration
// const ONBOARDING_STEPS = [
//   { label: "Step 1" },
//   { label: "Step 2" },
//   { label: "Step 3" },
//   { label: "Step 4" },
//   { label: "Step 5" },
// ];

const STEP_ARRAY = [
  "Business Details",
  "Business Identifier",
  "Address",
  "Bank Account",
  "Other Details",
  "Documents",
  "Review",
];

const OnboardingStepper2 = ({ activeStep }: { activeStep: number }) => {
  const { currentStep } = useAppSelector((state) => state.onboarding);
  let label = "Business Details";
  if (currentStep == 0) {
    label = "Business Details";
  } else if (currentStep == 1) {
    label = "Business Identifier";
  } else if (currentStep == 2) {
    label = "Address";
  } else if (currentStep == 3) {
  }
  return (
    <div className="fixed flex items-center justify-center w-full py-3 bg-gradient-to-b from-blue-300 to-blue-500 z-30 pb-8">
      <div className="flex items-center justify-center relative">
        {/* Background progress line */}
        <div
          className="absolute top-4 left-0 right-0 h-1 bg-white rounded-full"
          style={{ zIndex: 1 }}
        />

        {/* Active progress line */}
        <div
          className="absolute top-4 left-0 h-1 bg-yellow-400 rounded-full transition-all duration-1000 ease-out"
          style={{
            width: `${(activeStep / (ONBOARDING_STEPS.length - 1)) * 100}%`,
            // width: `100%`,
            zIndex: 2,
          }}
        />

        {ONBOARDING_STEPS.map((step, idx) => (
          <div
            key={idx}
            className="relative z-10"
            style={{ marginLeft: idx === 0 ? 0 : "22px" }}
          >
            <div className="flex flex-col items-center">
              {/* Main step circle with enhanced motion */}
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center relative overflow-hidden transition-all duration-700 transform ${
                  idx <= activeStep ? "bg-yellow-400" : "bg-white"
                }`}
                style={{
                  boxShadow:
                    idx <= activeStep
                      ? "0 0 25px rgba(255, 255, 0, 0.8), 0 0 10px rgba(255, 255, 0, 0.4)"
                      : "0 2px 4px rgba(0,0,0,0.1)",
                  transform:
                    idx <= activeStep
                      ? "scale(1.2) rotate(360deg)"
                      : "scale(1)",
                  border:
                    idx <= activeStep
                      ? "2px solid rgba(255,255,255,0.8)"
                      : "2px solid rgba(255,255,255,0.6)",
                  animation:
                    idx === activeStep
                      ? "pulse 2s ease-in-out infinite"
                      : "none",
                }}
              >
                {/* Multiple layered bubble animations */}
                {idx <= activeStep && (
                  <>
                    <div
                      className="absolute inset-0 rounded-full animate-ping"
                      style={{
                        background:
                          "radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(255,255,0,0.6) 50%, transparent 80%)",
                        animationDuration: "2.5s",
                        animationDelay: `${idx * 0.2}s`,
                      }}
                    />
                    <div
                      className="absolute inset-0 rounded-full animate-ping"
                      style={{
                        background:
                          "radial-gradient(circle, rgba(255,255,255,0.5) 20%, rgba(255,255,0,0.3) 60%, transparent 90%)",
                        animationDuration: "1.8s",
                        animationDelay: `${idx * 0.15}s`,
                      }}
                    />
                  </>
                )}

                {/* Rotating inner element */}
                {idx <= activeStep && (
                  <div
                    className="absolute w-4 h-4 rounded-full opacity-70"
                    style={{
                      background:
                        "linear-gradient(45deg, rgba(255,255,255,0.8), rgba(255,255,0,0.6))",
                      animation: "spin 3s linear infinite",
                      animationDelay: `${idx * 0.1}s`,
                    }}
                  />
                )}

                {/* Floating particles */}
                {idx === activeStep && (
                  <>
                    <div
                      className="absolute w-1 h-1 bg-white rounded-full opacity-80"
                      style={{
                        animation: "float1 2s ease-in-out infinite",
                        animationDelay: "0s",
                      }}
                    />
                    <div
                      className="absolute w-1 h-1 bg-white rounded-full opacity-60"
                      style={{
                        animation: "float2 2.5s ease-in-out infinite",
                        animationDelay: "0.5s",
                      }}
                    />
                    <div
                      className="absolute w-1 h-1 bg-white rounded-full opacity-40"
                      style={{
                        animation: "float3 3s ease-in-out infinite",
                        animationDelay: "1s",
                      }}
                    />
                  </>
                )}

                {/* Checkmark for completed steps */}
                {idx < activeStep && (
                  <svg
                    className="w-5 h-5 text-blue-600 z-10"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    style={{
                      animation: "checkmark 0.6s ease-out",
                      filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.3))",
                    }}
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}

                {/* Current step indicator */}
                {idx === activeStep && (
                  <div
                    className="absolute w-2 h-2 bg-blue-600 rounded-full animate-bounce"
                    style={{
                      animationDuration: "1s",
                      filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.3))",
                    }}
                  />
                )}
              </div>
              {/* FIXME: */}
              {/* Step label with enhanced animation */}
              {/* <div
                className={`mt-3 transition-all duration-500 transform ${
                  idx === activeStep
                    ? "opacity-100 scale-100 translate-y-0"
                    : "opacity-0 scale-90 translate-y-2"
                }`}
                style={{
                  position: "absolute",
                  top: "45px",
                  left: "50%",
                  transform: `translateX(-50%) ${
                    idx === activeStep
                      ? "translateY(0) scale(1)"
                      : "translateY(8px) scale(0.9)"
                  }`,
                  whiteSpace: "nowrap",
                }}
              >
                <div
                  className={`px-2 py-1 rounded-md text-xs font-semibold ${
                    idx === activeStep
                      ? "bg-white text-gray-800 shadow-lg"
                      : "text-gray-600"
                  }`}
                  style={{
                    animation:
                      idx === activeStep
                        ? "labelGlow 2s ease-in-out infinite"
                        : "none",
                  }}
                >
                  {step.label}
                </div>
              </div> */}
            </div>
            {/* <p className="text-color-black">some</p> */}
            {/* <div
              style={{
                marginTop: 10,
                position: "absolute",
                // maxWidth: "16px",
                // marginLeft: -10,
              }}
              className="flex justify-center w-full left-0 top-9"
            >
              <p className="text-[13px]"> {step.label}</p>
            </div> */}
          </div>
        ))}
      </div>
        {/* <p>{STEP_ARRAY[currentStep]}</p> */}
        <div style={{
                      marginTop: 10,
                      position: "absolute",
                      // maxWidth: "16px",
                      // marginLeft: -10,
                    }} className="flex justify-center w-full left-0 top-8 py-2 text-white font-bold">
                  <p
                    className="text-[15px]"
                  >
                    {" "}
                    {STEP_ARRAY[currentStep]}
                  </p>
                </div>

      {/* Custom styles */}
      <style>{`
        @keyframes pulse {
          0%, 100% { 
            transform: scale(1.2) rotate(0deg); 
            box-shadow: 0 0 25px rgba(255, 255, 0, 0.8), 0 0 10px rgba(255, 255, 0, 0.4);
          }
          50% { 
            transform: scale(1.35) rotate(180deg); 
            box-shadow: 0 0 35px rgba(255, 255, 0, 1), 0 0 15px rgba(255, 255, 0, 0.6);
          }
        }
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes checkmark {
          0% { 
            transform: scale(0) rotate(-45deg); 
            opacity: 0; 
          }
          50% { 
            transform: scale(1.2) rotate(0deg); 
            opacity: 1; 
          }
          100% { 
            transform: scale(1) rotate(0deg); 
            opacity: 1; 
          }
        }
        
        @keyframes labelGlow {
          0%, 100% { 
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            transform: translateY(0px);
          }
          50% { 
            box-shadow: 0 4px 16px rgba(255,255,0,0.3);
            transform: translateY(-2px);
          }
        }
        
        @keyframes float1 {
          0%, 100% { 
            transform: translate(-8px, -8px) scale(0.8); 
            opacity: 0.8; 
          }
          50% { 
            transform: translate(-12px, -12px) scale(1.2); 
            opacity: 0.4; 
          }
        }
        
        @keyframes float2 {
          0%, 100% { 
            transform: translate(8px, -6px) scale(0.6); 
            opacity: 0.6; 
          }
          50% { 
            transform: translate(14px, -10px) scale(1); 
            opacity: 0.2; 
          }
        }
        
        @keyframes float3 {
          0%, 100% { 
            transform: translate(-2px, 8px) scale(0.4); 
            opacity: 0.4; 
          }
          50% { 
            transform: translate(-6px, 12px) scale(0.8); 
            opacity: 0.1; 
          }
        }
      `}</style>
    </div>
  );
};

// Demo component to test the stepper
const StepperDemo = () => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % (ONBOARDING_STEPS.length + 1));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <OnboardingStepper2 activeStep={currentStep} />

      <div className="pt-20 px-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Animated Stepper Demo</h1>
        <p className="text-gray-600 mb-8">
          Current Step: {currentStep + 1} / {ONBOARDING_STEPS.length}
        </p>

        <div className="flex justify-center gap-4 flex-wrap">
          {ONBOARDING_STEPS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentStep(idx)}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                currentStep === idx
                  ? "bg-yellow-400 text-gray-800 shadow-lg"
                  : "bg-white text-gray-600 hover:bg-gray-50 shadow-md"
              }`}
            >
              Step {idx + 1}
            </button>
          ))}
          <button
            onClick={() => setCurrentStep(-1)}
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
              currentStep === -1
                ? "bg-red-400 text-white shadow-lg"
                : "bg-white text-gray-600 hover:bg-gray-50 shadow-md"
            }`}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default OnboardingStepper2;
