import React from "react";
import PageLayout from "../PageLayout";
import { Paperclip } from "lucide-react";
import { Button } from "@/components/ui/button";

const docList = [
  { label: "PAN Card", required: true },
  { label: "Document_Name", required: false },
  { label: "Document_Name", required: false },
];

const OnboardingDocumentDetails = ({
  activeStep,
  setActiveStep,
}: {
  activeStep: number;
  setActiveStep: (step: number) => void;
}) => {
  const [docs, setDocs] = React.useState([null, null, null]);

  return (
    <form>
      <div className="flex-1 flex flex-col px-4 mt-3 self-center w-full">
        <div className="mb-3">
          <span className="block text-base font-semibold ">Note</span>
          <span className="block text-sm text-[#8E9196]">
            Please attach all supporting documents below to complete the
            onboarding.
          </span>
        </div>
        <form className="flex flex-col gap-4 w-full">
          {docList.map((doc, idx) => (
            <div key={doc.label}>
              <span className="block mb-1 text-[15px] font-semibold">
                {doc.label}
                {doc.required && <span className="text-[#ea384c] ml-1">*</span>}
              </span>
              <button
                type="button"
                className="w-full flex items-center py-4 px-4 rounded-md bg-[#F3F3F3] text-[#09A0DC] font-semibold justify-center gap-2 hover:bg-[#e1f5fc] border-none outline-none transition-colors"
                style={{ border: "none" }}
                // onClick for file picker could be added later
              >
                <Paperclip className="w-6 h-6" />
                Attach Document
              </button>
            </div>
          ))}
        </form>
      </div>
      {/* Actions */}
      <div className="flex gap-4 mt-10 px-4 mb-6 max-w-md self-center w-full">
        <Button
          type="button"
          variant="outline"
          size="lg"
          className="flex-1 text-[#222] border-[#e1e1e1] bg-[#fff]"
        >
          Cancel
        </Button>
        <Button
          type="button"
          size="lg"
          className="flex-1 bg-[#09A0DC] hover:bg-[#1eaedb] text-white font-semibold"
        >
          Review Details
        </Button>
      </div>
    </form>
  );
};

export default OnboardingDocumentDetails;
