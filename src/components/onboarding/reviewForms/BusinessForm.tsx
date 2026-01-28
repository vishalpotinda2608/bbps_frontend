import { getTypeLabel } from "@/utils/utils";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
} from "../../ui/drawer";
import { useState, useEffect } from "react";
import {
  BUSINESS_TYPE_OPTIONS,
  LINE_OF_BUSINESS_OPTIONS,
} from "@/constants/onboarding";
import DownCaretIcon from "../../ui/down-caret";
import { ValidatedInput } from "../../ui/validated-input";
import { ALPHABET_REGEX, EMAIL_REGEX, MOBILE_REGEX } from "@/constants/regex";

const requiredVals = ["legalBusinessName", "businessType"];

const BusinessForm = ({ business, isEdit, onChange, onError }) => {
  console.log(business);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lobDrawerOpen, setLobDrawerOpen] = useState(false);
  const [formValues, setFormValues] = useState({
    legalBusinessName: business.legalBusinessName,
    brandName: business.brandName,
    contactNumber: business.contactNumber,
  });
  const [businessType, setBusinessType] = useState(business.businessType);
  const [lineOfBusiness, setLineOfBusiness] = useState(business.lineOfBusiness);
  const [b2bId, setB2bId] = useState();
  const [error, setError] = useState([]);

  const isError = (fieldName: string) => {
    if (!error.find((val) => val == fieldName)) {
      setError((prevVal) => [...prevVal, fieldName]);
    }
  };

  const removError = (fileName: string) => {
    if (error.find((val) => val == fileName)) {
      setError((preVal) => preVal.filter((val) => val != fileName));
    }
  };

  useEffect(() => {
    if (formValues.legalBusinessName == "" || businessType == "") {
      setError(() =>
        requiredVals.filter(
          (valu) =>
            formValues[valu] == "" ||
            (valu == "businessType" && businessType == ""),
        ),
      );
    }
  }, []);

  useEffect(() => {
    onChange({
      ...business,
      ...formValues,
      businessType,
      lineOfBusiness,
    });
  }, [formValues, businessType, lineOfBusiness]);

  useEffect(() => {
    onError(error);
  }, [error]);

  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleDrawerChange = () => {
    setError((preValu) => preValu.filter((valu) => valu != "businessType"));
  };

  return (
    <form>
      <div>
        <label className="block mb-1 text-[15px] font-semibold text">
          Legal Business Name<span className="text-[#ea384c] ml-1">*</span>
        </label>
        <ValidatedInput
          className="bg-[#F3F3F3] text-[#222]  placeholder:text"
          placeholder="Enter Legal Business Name"
          name="legalBusinessName"
          value={formValues.legalBusinessName}
          onChange={handleInputChange}
          required
          pattern={ALPHABET_REGEX}
          errorMessages={{
            required: "Legal business name is required",
            pattern: "Only alphabets and spaces are allowed",
          }}
          errorClassName="border-red-500"
          addError={isError}
          removErr={removError}
          disabled={isEdit}
        />
      </div>
      <div>
        <label className="block mb-1 text-[15px] font-semibold text">
          Brand Name
        </label>
        <ValidatedInput
          className="bg-[#F3F3F3] text-[#222] text-base  placeholder:text"
          placeholder="Enter Brand Name"
          value={formValues.brandName}
          name="brandName"
          pattern={ALPHABET_REGEX}
          onChange={handleInputChange}
          errorMessages={{
            required: "Please enter Brand",
            pattern: "Only alphabets and spaces are allowed",
          }}
          errorClassName="border-red-500"
          addError={isError}
          removErr={removError}
          disabled={isEdit}
        />
      </div>
      <div>
        <label className="block mb-1 text-[15px] font-semibold text">
          Contact Number
        </label>
        <ValidatedInput
          className="bg-[#F3F3F3] text-[#222] text-base placeholder:text"
          placeholder="Enter Contact Number"
          value={formValues.contactNumber}
          pattern={MOBILE_REGEX}
          name="contactNumber"
          onChange={handleInputChange}
          disabled
          maxLength={10}
          errorMessages={{
            required: "Please Contact Number",
            pattern: "Enter Valid Contact Number",
          }}
          errorClassName="border-red-500"
          inputMode="tel"
          addError={isError}
          removErr={removError}
        />
      </div>

      <div>
        <label className="block mb-1 text-[15px] font-semibold text">
          Business Type<span className="text-[#ea384c] ml-1">*</span>
        </label>
        <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
          <DrawerTrigger asChild>
            <button
              type="button"
              className="bg-[#F3F3F3] w-full rounded-[12px] text-[#222] text-base border-none px-3 py-3 flex justify-between items-center"
              onClick={() => setDrawerOpen(true)}
              disabled={isEdit}
            >
              <span className={businessType ? "" : "text"}>
                {getTypeLabel(businessType, BUSINESS_TYPE_OPTIONS) ||
                  "Select Type of Business"}
              </span>
              <DownCaretIcon />
            </button>
          </DrawerTrigger>
          <DrawerContent className="max-h-[90vh] pb-4">
            <DrawerTitle></DrawerTitle>
            <h3 className="text-lg text-[#222] font-semibold px-2">
              Business Type
            </h3>
            <div className="flex flex-col divide-y max-h-[70vh] overflow-y-auto">
              {BUSINESS_TYPE_OPTIONS.map((option) => (
                <DrawerClose asChild key={option.value}>
                  <button
                    type="button"
                    className="w-full text-left px-5 py-3 text-base text-[#222] bg-transparent hover:bg-[#f3f3f3] flex items-center justify-between"
                    onClick={() => {
                      setBusinessType(option.value);
                      setDrawerOpen(false);
                      handleDrawerChange();
                    }}
                  >
                    <span>{option.label}</span>
                    {businessType === option.value && (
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
        <label className="block mb-1 text-[15px] font-semibold text">
          Line of Business
        </label>
        <Drawer open={lobDrawerOpen} onOpenChange={setLobDrawerOpen}>
          <DrawerTrigger asChild>
            <button
              type="button"
              className="bg-[#F3F3F3] w-full rounded-[12px] text-[#222] text-base border-none px-3 py-3 flex justify-between items-center"
              onClick={() => setLobDrawerOpen(true)}
              disabled={isEdit}
            >
              <span className={lineOfBusiness ? "" : "text"}>
                {getTypeLabel(lineOfBusiness, LINE_OF_BUSINESS_OPTIONS) ||
                  "Select Line of Business"}
              </span>
              <DownCaretIcon />
            </button>
          </DrawerTrigger>
          <DrawerContent className="max-h-[90vh] pb-4">
            <DrawerTitle></DrawerTitle>
            <h3 className="text-lg text-[#222] font-semibold px-2">
              Line of Business
            </h3>
            <div className="flex flex-col divide-y max-h-[70vh]  overflow-y-auto">
              {LINE_OF_BUSINESS_OPTIONS.map((option) => (
                <DrawerClose asChild key={option.value}>
                  <button
                    type="button"
                    className="w-full text-left px-5 py-3 text-base text-[#222] bg-transparent hover:bg-[#f3f3f3] flex items-center justify-between"
                    onClick={() => {
                      setLineOfBusiness(option.value);
                      setLobDrawerOpen(false);
                    }}
                  >
                    <span>{option.label}</span>
                    {lineOfBusiness === option.value && (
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
        <label className="block mb-1 mt-2 text-[15px] font-semibold text">
          B2B ID
        </label>
        <ValidatedInput
          className="bg-[#F3F3F3] text-[#222] text-base  placeholder:text"
          placeholder="B2BID"
          value={business.b2BIds[0].b2bId}
          name="B2BID"
          disabled
        />
      </div>
    </form>
  );
};

export default BusinessForm;
