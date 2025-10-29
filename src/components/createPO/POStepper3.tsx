import {
  BRIEFCASE_ICON,
  CREATE_PO,
  ITEMS_ICON,
  ONBOARDING_OTHER,
  ONBOARDING_REVIEW,
} from "@/constants/images";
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
  {
    label: "Purchase Information",
    nestStep: "Next Step: Item Details",
    Icon: CREATE_PO,
  },
  {
    label: "Item Details",
    nestStep: "Next Step: Other Details",
    Icon: ITEMS_ICON,
  },
  {
    label: "Other Details",
    nestStep: "Next Step: Review",
    Icon: ONBOARDING_OTHER,
  },
  { label: "Review", nestStep: "", Icon: ONBOARDING_REVIEW },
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
    <div
      className="fixed w-[94%]  flex items-center mb-0"
      style={{
        background: "#fff",
        margin: "5px 10px 0 10px",
        borderRadius: "10px",
        padding: "5px 10px 5px 10px",
      }}
    >
      {/* Circular Progress */}
      <div className="relative justify-center items-center w-20 h-15 mr-4">
        <img
          src={STEP_ARRAY[activeStep - 1].Icon}
          alt="Bharat Connect Logo"
          className="w-14 h-14 "
          style={{ objectFit: "contain" }}
        />
      </div>

      {/* Step Info */}
      <div className="flex-1">
        <div className="mb-0">
          <span className="text-lg font-bold text-gray-900">
            Step {activeStep}/{totalSteps}
          </span>
        </div>
        <h2 className="text-lg font-semibold text-gray-900 mb-0">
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
