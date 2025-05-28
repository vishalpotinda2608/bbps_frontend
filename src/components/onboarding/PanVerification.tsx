import { ValidatedInput } from "../ui/validated-input";
import { useState } from "react";
import { CircleCheckBig, Loader2 } from "lucide-react";
import { PAN_REGEX } from "@/constants/regex";
import onBoardingService from "@/services/api/onBoardingService";

const PanVerification = ({ onPanVerified }) => {
  const [pan, setPan] = useState("");
  const [isVerified, setIsVerified] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handlePanChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.toUpperCase();
    setPan(value);

    if (value.length === 10) {
      const isValid = PAN_REGEX.test(value);
      if (isValid) {
        setIsLoading(true);
        setTimeout(() => {
          setIsVerified(true);
          setIsLoading(false);
          onPanVerified(value);
          console.log("PAN Verified:", value);
        }, 1500);
      } else {
        console.log("Invalid PAN format");
      }
    } else {
      setIsVerified(false);
    }
  };

  return (
    <div>
      <label className="block mb-1 text-[15px] font-semibold">
        PAN
        <span className="text-[#ea384c] ml-1">*</span>
      </label>
      <div className="relative flex">
        <ValidatedInput
          className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
          placeholder="Please Enter PAN"
          value={pan}
          onChange={handlePanChange}
          required
          disabled={isVerified || isLoading}
          pattern={PAN_REGEX.source}
          errorMessages={{
            required: "PAN is required",
            pattern: "Please enter a valid PAN (e.g., AAAAA9999A)",
          }}
          maxLength={10}
        />
        {isLoading && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <Loader2 className="h-5 w-5 animate-spin text-[#09A0DC]" />
          </div>
        )}
      </div>
      {isVerified && (
        <p className="ml-2 flex jus text-sm text-green-600">
          <CircleCheckBig size={14} className="mr-1 mt-1" />
          Verified
        </p>
      )}
    </div>
  );
};

export default PanVerification;
