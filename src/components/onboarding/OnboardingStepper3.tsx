import { BHARAT_CONNECT, BRIEFCASE_ICON } from "@/constants/images";
import { ONBOARDING_STEPS } from "@/constants/onboarding";
import { useAppSelector } from "@/store/hooks";

const OnboardingStepper3 = ({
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
      <div className="relative justify-center items-center w-20 h-20 mr-4">
        <img
          src={ONBOARDING_STEPS[activeStep - 1].logo}
          alt="Bharat Connect Logo"
          className="w-16 h-16 "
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
          {ONBOARDING_STEPS[activeStep - 1].label}
        </h2>
        <p className="text-sm text-gray-500">
          {ONBOARDING_STEPS[activeStep - 1].nestStep}
        </p>
      </div>
    </div>
  );
};

export default OnboardingStepper3;
