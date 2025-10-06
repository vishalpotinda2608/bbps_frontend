import { BRIEFCASE_ICON, CREATE_PO } from "@/constants/images";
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
    <div className="fixed w-[94%]  flex items-center mb-0"
    style={{
      background:'#fff',
      margin:'5px 10px 0 10px',
      borderRadius:'10px',
      padding:'5px 10px 5px 10px'
    }}
    >
      {/* Circular Progress */}
      <div className="relative justify-center items-center w-20 h-20 mr-4">
        <img
          src={CREATE_PO}
          alt="Bharat Connect Logo"
          className="w-16 h-16 "
          style={{ objectFit: "contain" }}
        />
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
