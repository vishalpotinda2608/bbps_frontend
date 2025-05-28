import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import PageLayout from "../PageLayout";

const OtherDetails = ({ activeStep, setActiveStep }: { activeStep: number; setActiveStep: (step: number) => void }) => {
  const [formVals, setFormVals] = React.useState({
    contactNumber: "",
    primaryEmail: "",
    cin: "",
    din: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormVals((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleClear = () => {
    setFormVals({
      contactNumber: "",
      primaryEmail: "",
      cin: "",
      din: "",
    });
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveStep(5);
  };

  return (
  
      <form
        className="flex flex-col gap-5 flex-1 mx-5 px-2 mt-5 self-center"
        onSubmit={handleContinue}
      >
        {/* Alternate contact Number */}
        <div>
          <div className="flex items-center justify-between">
            <label className="block text-[15px] font-semibold ">
              Alternate Contact Number
            </label>
            <button onClick={()=>setActiveStep(5)} className="text-[#09A0DC] underline  font-medium hover:opacity-80">
              Skip
            </button>
          </div>
          <Input
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            placeholder="Enter Alternate Contact Number"
            value={formVals.contactNumber}
            name="contactNumber"
            onChange={handleInputChange}
          />
        </div>
        {/* Primary Email ID */}
        <div>
          <label className="block mb-1 text-[15px] font-semibold">
            Primary Email ID
          </label>
          <Input
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            placeholder="Enter Primary Email ID"
            value={formVals.primaryEmail}
            name="primaryEmailID"
            onChange={handleInputChange}
          />
        </div>
        {/* CIN */}
        <div>
          <label className="block mb-1 text-[15px] font-semibold ">CIN</label>
          <Input
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            placeholder="Enter CIN"
            value={formVals.cin}
            name="cin"
            onChange={handleInputChange}
          />
        </div>
        {/* DIN */}
        <div>
          <label className="block mb-1 text-[15px] font-semibold ">DIN</label>
          <Input
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            placeholder="Enter DIN"
            value={formVals.din}
            name="din"
            onChange={handleInputChange}
          />
        </div>
        {/* Actions */}
        <div className="flex gap-4 mt-2 mb-3">
          <Button
            type="button"
            variant="outline"
            size="lg"
            className="flex-1 text-[#222] border-[#e1e1e1] bg-[#fff]"
            onClick={handleClear}
          >
            Clear
          </Button>
          <Button
            type="submit"
            size="lg"
            className="flex-1 bg-[#09A0DC] hover:bg-[#1eaedb] text-white font-semibold"
          >
            Save & Continue
          </Button>
        </div>
      </form>
  );
};

export default OtherDetails;
