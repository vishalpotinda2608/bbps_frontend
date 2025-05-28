
import React, { useState } from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { ValidatedInput } from "../ui/validated-input";
import { B2BID_REGEX } from "@/constants/regex";

const defaultB2bIdOptions = [
  { value: "BBPSZAPP234", label: "BBPSZAPP234" },
  { value: "BBPSZAPP235", label: "BBPSZAPP235" },
  { value: "BBPSZAPP236", label: "BBPSZAPP236" },
  { value: "customise", label: "Customise" },
];

const B2bIdSection = ({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) => {
  const [customB2bId, setCustomB2bId] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);

  const handleCustomB2bIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomB2bId(e.target.value);
  };

  const verifyCustomB2bId = async () => {
    if (!customB2bId) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Please enter a B2B ID to verify",
      });
      return;
    }

    setIsVerifying(true);
    // Simulate API call to verify B2B ID
    await new Promise((resolve) => setTimeout(resolve, 5000));

    // For demo purposes, let's consider IDs containing "USED" as already taken
    const isUnique = !customB2bId.includes("USED");

    if (isUnique) {
      toast({
        title: "Success",
        description: "B2B ID is available",
      });
      onChange(customB2bId);
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: "The B2B ID already exists. Please retry new combination.",
      });
    }
    setIsVerifying(false);
  };

  const handleRadioChange = (newValue: string) => {
    if (newValue === "customise") {
      // When customise is selected, don't update the value yet
      // Wait until they verify a custom ID
      onChange("customise");
    } else {
      // For predefined options, update the value directly
      onChange(newValue);
    }
  };

  return (
    <div>
      <label className="block mb-2 text-[15px] font-semibold text-[var(--color-text)]">
        B2B ID<span className="text-[var(--color-error)] ml-1">*</span>
      </label>
      <RadioGroup
        value={value}
        onValueChange={handleRadioChange}
        className="flex flex-wrap gap-x-5 gap-y-2 items-center"
      >
        {defaultB2bIdOptions.map((option) => (
          <div key={option.value} className="flex items-center space-x-1">
            <RadioGroupItem
              id={`b2b-${option.value}`}
              value={option.value}
              className="mr-1"
            />
            <label
              htmlFor={`b2b-${option.value}`}
              className="text-base text-[var(--color-text)] font-medium cursor-pointer"
            >
              {option.label}
            </label>
          </div>
        ))}
      </RadioGroup>

      {value === "customise" && (
        <div className="mt-4 space-y-4">
          <div className="flex gap-4">
            <ValidatedInput
              className="bg-[var(--color-neutral-100)] text-[var(--color-text)] text-base border-none placeholder:text-[var(--color-neutral-500)] flex-1"
              placeholder="Enter custom B2B ID"
              value={customB2bId}
              onChange={handleCustomB2bIdChange}
              pattern={B2BID_REGEX}
              required
              errorMessages={{
                required: " B2BID is required",
                pattern: "B2BID must be 1–100 characters without \\ or \\.",
              }}
              errorClassName="border-[var(--color-error)]"
            />
            <Button
              type="button"
              variant="outline"
              onClick={verifyCustomB2bId}
              disabled={isVerifying}
              className="min-w-[120px]"
            >
              {isVerifying ? "Verifying..." : "Verify B2B ID"}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default B2bIdSection;
