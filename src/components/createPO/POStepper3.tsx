import { ONBOARDING_STEPS } from "@/constants/onboarding";
import { useAppSelector } from "@/store/hooks";

// const STEP_ARRAY = [
//   "Purchase Information",
//   "Item Details",
//   // "Quality Details",
//   // "Item Pricing",
//   "Other Details",
//   "Review",
// ];

const STEP_ARRAY = [
  { label: "Purchase Information", nestStep: "Next Step: Item Details" },
  { label: "Item Details", nestStep: "Next Step: Other Details" },
  { label: "Other Details", nestStep: "Next Step: Review" },
  { label: "Review", nestStep: "" },
];

const POStepper3 = ({
  activeStep,
  totalSteps,
}: {
  activeStep: number;
  totalSteps: number;
}) => {
  //   const { currentStep } = useAppSelector((state) => state.onboarding);

  const progressPercentage = (activeStep / totalSteps) * 100;

  const radius = 16;
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = circumference;
  const strokeDashoffset =
    circumference - (progressPercentage / 100) * circumference;

  return (
    <div className="fixed bg-white w-full ml-4 pt-4 flex items-center mb-0">
      {/* Circular Progress */}
      <div className="relative w-20 h-20 mr-4">
        {/* Background ring - light blue */}
        <svg className="w-20 h-20 transform -rotate-90" viewBox="0 0 40 40">
          <circle
            cx="20"
            cy="20"
            r="16"
            // stroke="#BFDBFE"
            stroke="#ccebf7ff"
            strokeWidth="8"
            fill="white"
          />
          {/* Progress ring - dark blue */}
          <circle
            cx="20"
            cy="20"
            r="16"
            // stroke="#3B82F6"
            stroke="#0fb3ffff"
            strokeWidth="8"
            fill="none"
            // strokeDasharray={100.53}
            strokeDasharray={strokeDasharray}
            // strokeDashoffset={100.53 - (progressPercentage / 100) * 100.53}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-500 ease-out"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Step Info */}
      <div className="flex-1">
        <div className="mb-1">
          <span className="text-lg font-bold text-gray-900">
            Step {activeStep}/{totalSteps}
          </span>
        </div>
        <h2 className="text-lg font-semibold text-gray-900 mb-1">
          {STEP_ARRAY[activeStep - 1].label}
        </h2>
        <p className="text-sm text-gray-500">
          {STEP_ARRAY[activeStep - 1].nestStep}
        </p>
      </div>
    </div>
  );
};

export default POStepper3;
