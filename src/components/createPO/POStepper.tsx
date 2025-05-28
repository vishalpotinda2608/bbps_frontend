import React from "react";
import { Label } from "recharts";

const poSteps = [
  { label: "Purchase Information" },
  { label: "Item Details" },
  { label: "Quality Details" },
  { label: "Item Pricing" },
  { label: "Other Details" },
  { label: "Review" },
];

const POStepper = ({ activeStep }: { activeStep: number }) => (
  <div className="flex items-center justify-center px-4 py-3 gap-2 bg-white">
    <div className="flex items-center justify-center">
      {poSteps.map((step, idx) => (
        <div key={idx} className="flex items-center ">
          <div className="flex flex-col items-center">
            <div
              className={`h-5 w-5 rounded-full border-2 flex items-center justify-center ${
                idx <= activeStep ? "border-[#09A0DC]" : "border-[#e1e1e1]"
              }`}
              style={
                idx <= activeStep
                  ? { background: "#fff" }
                  : { background: "#f3f3f3" }
              }
            >
              {idx <= activeStep && (
                <div className="w-3 h-3 rounded-full bg-[#09A0DC]" />
              )}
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
              <p
                style={{
                  marginTop: 10,
                  position: "absolute",
                  maxWidth: "20px",
                  marginLeft: 0,
                }}
              >
                {step.label}
              </p>
            </span>
          </div>
          {idx < poSteps.length - 1 && (
            <div
              className="flex-1 h-1 bg-[#e1e1e1] mx-[4px]"
              style={{ minWidth: "16px", borderRadius: 2 }}
            />
          )}
        </div>
      ))}
    </div>
  </div>
);

export default POStepper;
