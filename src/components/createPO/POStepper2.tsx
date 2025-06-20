const STEP_ARRAY = [
  "Purchase Information",
  "Item Details",
  // "Quality Details",
  // "Item Pricing",
  "Other Details",
  "Review",
];

const OnboardingStepper2 = ({ activeStep }: { activeStep: number }) => {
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
            width: `${(activeStep / (STEP_ARRAY.length - 1)) * 100}%`,
            // width: `100%`,
            zIndex: 2,
          }}
        />

        {STEP_ARRAY.map((step, idx) => (
          <div
            key={idx}
            className="relative z-10"
            style={{ marginLeft: idx === 0 ? 0 : "50px" }}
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
            </div>
          </div>
        ))}
      </div>
      {/* <p>{STEP_ARRAY[currentStep]}</p> */}
      <div
        style={{
          marginTop: 10,
          position: "absolute",
          
        }}
        className="flex justify-center w-full left-0 top-8 py-2 text-white font-bold"
      >
        <p className="text-[15px]">{STEP_ARRAY[activeStep]}</p>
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

export default OnboardingStepper2;
