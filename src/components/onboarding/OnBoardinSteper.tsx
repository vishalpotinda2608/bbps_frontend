import { ONBOARDING_STEPS } from "@/constants/onboarding";

const OnboardingStepper = ({ activeStep }: { activeStep: number }) => (
  <div className="fixed flex items-center justify-center w-full py-3 bg-green-500 z-1 pb-4">
    <div className="flex items-center justify-center">
      {ONBOARDING_STEPS.map((step, idx) => (
        <div key={idx} className="flex items-center">
          <div className="flex flex-col items-center">
            <div
              className={`w-full aspect-square z-3 rounded-full flex items-center justify-center ${
                idx <= activeStep ? "bg-[#ffff00]" : "bg-red-500"
              }`}
              style={
                idx <= activeStep
                  ? { background: "#ffff00" }
                  : { background: "red" }
              }
            > 
              {/* {idx <= activeStep && (
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                )} */}
            </div>
            <span
              className={`text-[11px] mt-1 text-neutral-700 leading-none text-center font-semibold transition-all duration-200`}
              style={{
                width: 30,
                opacity: idx === activeStep ? 1 : 0,
                height: idx === activeStep ? "auto" : 0,
                overflow: "hidden",
                pointerEvents: "none",
                userSelect: idx === activeStep ? "auto" : "none",
                visibility: idx === activeStep ? "visible" : "hidden",
              }}
              aria-hidden={idx !== activeStep}
            >
              {/* <div> */}
                <div style={{
                      marginTop: 10,
                      position: "absolute",
                      // maxWidth: "16px",
                      // marginLeft: -10,
                    }} className="flex justify-center w-full left-0 top-9">
                  <p
                    className="text-[13px]"
                  >
                    {" "}
                    {step.label}
                  </p>
                </div>
              {/* </div> */}
            </span>
          </div>
          {idx < ONBOARDING_STEPS.length - 1 && (
            <div
              className={`flex h-2 ${
                idx < activeStep ? "bg-[#ffff00]" : "bg-red-500"
              }`}
              style={{ minWidth: "16px", borderRadius: 0, zIndex: 2 }}
            />
          )}
        </div>
      ))}
    </div>
  </div>
);

export default OnboardingStepper;
