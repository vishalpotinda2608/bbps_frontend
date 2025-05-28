import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerClose,
} from "@/components/ui/drawer";
import DownCaretIcon from "@/components/ui/down-caret";

const businessIdentifierOptions = [
  { label: "GSTIN", value: "GSTIN" },
  { label: "UDYAM", value: "UDYAM" },
  {
    label: "SHOP ESTABLISHMENT CERTIFICATE",
    value: "SHOP ESTABLISHMENT CERTIFICATE",
  },
  { label: "TAN", value: "TAN" },
  { label: "IEC", value: "IEC" },
  { label: "FACTORY LICENSE NUMBER", value: "FACTORY LICENSE NUMBER" },
  { label: "DRUG LICENSE NUMBER", value: "DRUG LICENSE NUMBER" },
  { label: "TOURISM LICENSE NUMBER", value: "TOURISM LICENSE NUMBER" },
  { label: "FDA", value: "FDA" },
  { label: "FSSAI", value: "FSSAI" },
  {
    label: "HEALTH AND TRADE LICENSE NUMBER",
    value: "HEALTH AND TRADE LICENSE NUMBER",
  },
  { label: "LABOR LICENSE NUMBER", value: "LABOR LICENSE NUMBER" },
  {
    label: "BROADCASTING AND TELECOM LICENSE NUMBER",
    value: "BROADCASTING AND TELECOM LICENSE NUMBER",
  }
  
];


const getBusinessIdentifierLabel = (val: string) => {
  const found = businessIdentifierOptions.find((opt) => opt.value === val);
  return found ? found.label : "";
};

const OnboardingBusinessIdentifier = ({ activeStep, setActiveStep }: { activeStep: number; setActiveStep: (step: number) => void }) => {
  const [identifierDrawer, setIdentifierDrawer] = React.useState(false);
  const [identifier, setIdentifier] = React.useState("");
  const [identifierValue, setIdentifierValue] = React.useState("");

  const handleClear = () => {
    setIdentifier("");
    setIdentifierValue("");
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveStep(2);
  };

  return (
    
      <form
        className="flex flex-col gap-5 flex-1 mx-5 px-2 mt-5 self-center"
        onSubmit={handleContinue}
      >
        <div>
          <label className="block mb-1 text-[15px] font-semibold ">
            {identifier ? getBusinessIdentifierLabel(identifier) : "PAN"}
            <span className="text-[#ea384c] ml-1">*</span>
          </label>
          <Input
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            placeholder={`Please Enter ${
              identifier ? getBusinessIdentifierLabel(identifier) : "PAN"
            } No`}
            value={identifierValue}
            onChange={(e) => setIdentifierValue(e.target.value)}
            required
          />
          <div className="flex justify-end">
            <button className="text-[#09A0DC]  font-medium hover:opacity-80">
              Verify PAN
            </button>
          </div>
        </div>

        <div>
          <label className="block mb-1 text-[15px] font-semibold ">
            {identifier
              ? getBusinessIdentifierLabel(identifier)
              : "Name as per PAN"}
            <span className="text-[#ea384c] ml-1">*</span>
          </label>
          <Input
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            placeholder={`Please Enter ${
              identifier ? getBusinessIdentifierLabel(identifier) : "Name"
            } as PAN`}
            value={identifierValue}
            onChange={(e) => setIdentifierValue(e.target.value)}
            required
          />
        </div>
        <hr className="border-t-2 border-[#ccc]" />
        <label className="block text-[18px] font-semibold ">
          Primary Business Identifier
          <span className="text-[#ea384c] ml-1">*</span>
        </label>
        <div>
          <label className="block mb-1 text-[15px] font-semibold">
            Document Type<span className="text-[#ea384c] ml-1">*</span>
          </label>
          <Drawer open={identifierDrawer} onOpenChange={setIdentifierDrawer}>
            <DrawerTrigger asChild>
              <button
                type="button"
                className="bg-[#F3F3F3] w-full rounded-md text-[#222] text-base border-none px-3 py-3 flex justify-between items-center"
                onClick={() => setIdentifierDrawer(true)}
              >
                <span className={identifier ? "" : "text-[#8E9196]"}>
                  {getBusinessIdentifierLabel(identifier) ||
                    "Select Document Type"}
                </span>
                <DownCaretIcon />
              </button>
            </DrawerTrigger>
            <DrawerContent className="max-h-[90vh] pb-4">
              <h3 className="text-lg text-[#222] font-semibold px-2">
                Document Type
              </h3>
              <div className="flex flex-col divide-y max-h-[70vh]  overflow-y-auto">
                {businessIdentifierOptions.map((option) => (
                  <DrawerClose asChild key={option.value}>
                    <button
                      type="button"
                      className="w-full text-left px-5 py-3 text-base text-[#222] bg-transparent hover:bg-[#f3f3f3] flex items-center justify-between"
                      onClick={() => {
                        setIdentifier(option.value);
                        setIdentifierDrawer(false);
                      }}
                    >
                      <span>{option.label}</span>
                      {identifier === option.value && (
                       <svg
                       width="28"
                       height="28"
                       className="text-[#09A0DC]"
                       viewBox="0 0 28 28"
                       fill="none"
                       xmlns="http://www.w3.org/2000/svg"
                     >
                       <circle cx="14" cy="14" r="9" fill="#09A0DC" />
                       <path
                         d="M11.5 14.5L13.3 16.3L16.5 13"
                         stroke="white"
                         strokeWidth="2"
                         strokeLinecap="round"
                         strokeLinejoin="round"
                       />
                     </svg>
                      )}
                    </button>
                  </DrawerClose>
                ))}
              </div>
            </DrawerContent>
          </Drawer>
        </div>
        <div>
          <label className="block mb-1 text-[15px] font-semibold ">
            {identifier ? getBusinessIdentifierLabel(identifier) : "Document"}{" "}
            ID
            <span className="text-[#ea384c] ml-1">*</span>
          </label>
          <Input
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            placeholder={`Please Enter ${
              identifier ? getBusinessIdentifierLabel(identifier) : "Document"
            } ID`}
            value={identifierValue}
            onChange={(e) => setIdentifierValue(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block mb-1 text-[15px] font-semibold ">
            Registered Name
          </label>
          <Input
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            placeholder="Please Enter Name as per Document"
            value={identifierValue}
            onChange={(e) => setIdentifierValue(e.target.value)}
            required
          />
        </div>

        <hr className="border-t-2 border-[#ccc]" />
        <label className="block text-[18px] font-semibold ">
          Other Business Identifier
          <span className="text-[#ea384c] ml-1">*</span>
        </label>
        <div>
          <label className="block mb-1 text-[15px] font-semibold">
            Document Type<span className="text-[#ea384c] ml-1">*</span>
          </label>
          <Drawer open={identifierDrawer} onOpenChange={setIdentifierDrawer}>
            <DrawerTrigger asChild>
              <button
                type="button"
                className="bg-[#F3F3F3] w-full rounded-md text-[#222] text-base border-none px-3 py-3 flex justify-between items-center"
                onClick={() => setIdentifierDrawer(true)}
              >
                <span className={identifier ? "" : "text-[#8E9196]"}>
                  {getBusinessIdentifierLabel(identifier) ||
                    "Select Document Type"}
                </span>
                <DownCaretIcon />
              </button>
            </DrawerTrigger>
            <DrawerContent className="max-h-[90vh] pb-4">
              <h3 className="text-lg text-[#222] font-semibold px-2">
                Document Type
              </h3>
              <div className="flex flex-col divide-y max-h-[70vh]  overflow-y-auto">
                {businessIdentifierOptions.map((option) => (
                  <DrawerClose asChild key={option.value}>
                    <button
                      type="button"
                      className="w-full text-left px-5 py-3 text-base text-[#222] bg-transparent hover:bg-[#f3f3f3] flex items-center justify-between"
                      onClick={() => {
                        setIdentifier(option.value);
                        setIdentifierDrawer(false);
                      }}
                    >
                      <span>{option.label}</span>
                      {identifier === option.value && (
                       <svg
                       width="28"
                       height="28"
                       className="text-[#09A0DC]"
                       viewBox="0 0 28 28"
                       fill="none"
                       xmlns="http://www.w3.org/2000/svg"
                     >
                       <circle cx="14" cy="14" r="9" fill="#09A0DC" />
                       <path
                         d="M11.5 14.5L13.3 16.3L16.5 13"
                         stroke="white"
                         strokeWidth="2"
                         strokeLinecap="round"
                         strokeLinejoin="round"
                       />
                     </svg>
                      )}
                    </button>
                  </DrawerClose>
                ))}
              </div>
            </DrawerContent>
          </Drawer>
        </div>
        <div>
          <label className="block mb-1 text-[15px] font-semibold ">
            {identifier ? getBusinessIdentifierLabel(identifier) : "Document"}{" "}
            ID
            <span className="text-[#ea384c] ml-1">*</span>
          </label>
          <Input
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            placeholder={`Please Enter ${
              identifier ? getBusinessIdentifierLabel(identifier) : "Document"
            } ID`}
            value={identifierValue}
            onChange={(e) => setIdentifierValue(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block mb-1 text-[15px] font-semibold ">
            Registered Name
          </label>
          <Input
            className="bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]"
            placeholder="Please Enter Name as per Document"
            value={identifierValue}
            onChange={(e) => setIdentifierValue(e.target.value)}
            required
          />
        </div>
        <div className="flex gap-4 mt-auto mb-3">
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

export default OnboardingBusinessIdentifier;
