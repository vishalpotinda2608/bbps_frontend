import React, { useState, useEffect } from "react";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerClose,
  DrawerTitle,
} from "@/components/ui/drawer";
import DownCaretIcon from "@/components/ui/down-caret";
import { ValidatedInput } from "@/components/ui/validated-input";
import { PIN_REGEX } from "@/constants/regex";
import stateCityService from "@/services/stateCityService";
import { useAppDispatch } from "@/store/hooks";
import { updateLoadingDetails } from "@/store/slices/LoadingSlice";
import { CIRCLE_CHECK } from "@/constants/images";

/* ---------- TYPES ---------- */
export interface AddressFormData {
  addressType: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
}

/* ---------- CONSTANTS ---------- */
const addressTypes = [
  { value: "REGISTERED_ADDRESS", label: "REGISTERED ADDRESS" },
  { value: "CORPORATE_OFFICE", label: "CORPORATE OFFICE" },
  { value: "BRANCH_OFFICE", label: "BRANCH OFFICE" },
  { value: "HEAD_OFFICE", label: "HEAD OFFICE" },
  { value: "OTHER", label: "OTHER" },
];

const stateOptions = [
  {
    label: "ANDAMAN AND NICOBAR ISLANDS",
    value: "ANDAMAN AND NICOBAR ISLANDS",
  },
  { label: "ANDHRA PRADESH", value: "ANDHRA PRADESH" },
  { label: "ARUNACHAL PRADESH", value: "ARUNACHAL PRADESH" },
  { label: "ASSAM", value: "ASSAM" },
  { label: "BIHAR", value: "BIHAR" },
  { label: "CHANDIGARH", value: "CHANDIGARH" },
  { label: "CHHATTISGARH", value: "CHHATTISGARH" },
  { label: "DADRA AND NAGAR HAVELI", value: "DADRA AND NAGAR HAVELI" },
  { label: "DAMAN AND DIU", value: "DAMAN AND DIU" },
  { label: "DELHI", value: "DELHI" },
  { label: "GOA", value: "GOA" },
  { label: "GUJARAT", value: "GUJARAT" },
  { label: "HARYANA", value: "HARYANA" },
  { label: "HIMACHAL PRADESH", value: "HIMACHAL PRADESH" },
  { label: "JAMMU AND KASHMIR", value: "JAMMU AND KASHMIR" },
  { label: "JHARKHAND", value: "JHARKHAND" },
  { label: "KARNATAKA", value: "KARNATAKA" },
  { label: "KERALA", value: "KERALA" },
  { label: "LADAKH", value: "LADAKH" },
  { label: "LAKSHADWEEP", value: "LAKSHADWEEP" },
  { label: "MADHYA PRADESH", value: "MADHYA PRADESH" },
  { label: "MAHARASHTRA", value: "MAHARASHTRA" },
  { label: "MANIPUR", value: "MANIPUR" },
  { label: "MEGHALAYA", value: "MEGHALAYA" },
  { label: "MIZORAM", value: "MIZORAM" },
  { label: "NAGALAND", value: "NAGALAND" },
  { label: "ODISHA", value: "ODISHA" },
  { label: "PUDUCHERRY", value: "PUDUCHERRY" },
  { label: "PUNJAB", value: "PUNJAB" },
  { label: "RAJASTHAN", value: "RAJASTHAN" },
  { label: "SIKKIM", value: "SIKKIM" },
  { label: "TAMIL NADU", value: "TAMIL NADU" },
  { label: "TELANGANA", value: "TELANGANA" },
  { label: "TRIPURA", value: "TRIPURA" },
  { label: "UTTAR PRADESH", value: "UTTAR PRADESH" },
  { label: "UTTARAKHAND", value: "UTTARAKHAND" },
  { label: "WEST BENGAL", value: "WEST BENGAL" },
];

const getLabel = (list: any[], val: string) =>
  list.find((o) => o.value === val)?.label || "";

const noop = () => {
  console.log("error");
};

const inputClass =
  "bg-[#F3F3F3] text-[#222] text-base border-none placeholder:text-[#8E9196]";

/* ---------- COMPONENT ---------- */
const AddressForm = ({
  value,
  isEdit,
  onChange,
  onError,
}: {
  value: AddressFormData;
  isEdit: boolean;
  onChange: (data: AddressFormData) => void;
  onError: (data: string[]) => void;
}) => {
  const [typeDrawer, setTypeDrawer] = useState(false);
  const [stateDrawer, setStateDrawer] = useState(false);
  const [cityDrawer, setCityDrawer] = useState(false);

  console.log(value);

  const [cities, setCities] = useState<{ label: string; value: string }[]>([]);
  const [citySearch, setCitySearch] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [city, setCity] = useState(value.city);
  const [isValidPincode, setIsValidPincode] = useState(false);

  const dispatch = useAppDispatch();

  console.log(errors);

  /* ---------- ERROR HELPERS ---------- */
  const addError = (field: string) => {
    setErrors((prev) => (prev.includes(field) ? prev : [...prev, field]));
  };

  const removeError = (field: string) => {
    setErrors((prev) => prev.filter((f) => f !== field));
  };

  /* ---------- UPDATE ---------- */
  const update = (field: keyof AddressFormData, val: string) => {
    onChange({ ...value, [field]: val });
    removeError(field);
  };

  useEffect(() => {
    onError(errors);
  }, [errors]);

  /* ---------- STATE → CITY API ---------- */
  useEffect(() => {
    if (!value.state) return;

    onChange({ ...value, city: "", pincode: "" });
    setCity("");
    setCities([]);
    setCitySearch("");
    addError("city");

    fetchCitiesByState(value.state);
  }, [value.state]);

  const fetchCitiesByState = async (state: string) => {
    try {
      const response: any = await stateCityService.getCityByState(
        "India",
        state,
      );

      const cityList = response.data.map((c: string) => ({
        label: c,
        value: c,
      }));

      setCities(cityList);
      const cityIndex = cityList.findIndex((c) => c.value == value.city);
      if (cityIndex !== -1) {
        setCity(value.city);
        validatePincode({target:{value:value.pincode}})
        onChange({ ...value, city: value.city, pincode: value.pincode });
        removeError("city");
      }

      if (cityList.length == 0) {
        addError("city");
      }
    } catch {
      // addError("city");
    }
  };

  const filteredCities = cities.filter((c) =>
    c.label.toLowerCase().includes(citySearch.toLowerCase()),
  );

  const validatePincode = async (e) => {
    const val: string = e.target.value;

    console.log(val)
    if (/^\d*$/.test(val)) {
      update("pincode", e.target.value);

      // if (val.length === 6) {
      //   try {
      //     dispatch(updateLoadingDetails({ isLoading: true }));
      //     const isValid: boolean = await stateCityService.validatePincode(
      //       val,
      //       value.city,
      //     );
      //     console.log(isValid);
      //     console.log(errors);
      //     if (isValid) {
      //       setIsValidPincode(true);
      //       removeError("pincode");
      //       dispatch(updateLoadingDetails({ isLoading: false }));
      //     } else {
      //       setIsValidPincode(false);
      //       addError("pincode");
      //       dispatch(updateLoadingDetails({ isLoading: false }));
      //     }
      //     console.log(errors);
      //   } catch (err) {
      //     setIsValidPincode(false);
      //     dispatch(updateLoadingDetails({ isLoading: false }));
      //   }
      // } else {
      //   setIsValidPincode(false);
      // }
    }
  };

  /* ---------- UI ---------- */
  return (
    <div className="flex flex-col gap-4">
      {/* Address Type */}
      <label className="font-semibold">
        Address Type<span className="text-red-500">*</span>
      </label>
      <Drawer open={typeDrawer} onOpenChange={setTypeDrawer}>
        <DrawerTrigger asChild>
          <button
            disabled={isEdit}
            className="bg-[#F3F3F3] p-3 rounded flex justify-between"
          >
            {getLabel(addressTypes, value.addressType) || "Select Address Type"}
            <DownCaretIcon />
          </button>
        </DrawerTrigger>
        <DrawerContent>
          <DrawerTitle></DrawerTitle>
          {addressTypes.map((opt) => (
            <DrawerClose asChild key={opt.value}>
              <button
                className="p-3 text-left"
                onClick={() => {
                  update("addressType", opt.value);
                  removeError("addressType");
                }}
              >
                {opt.label}
              </button>
            </DrawerClose>
          ))}
        </DrawerContent>
      </Drawer>

      {/* Address Line 1 */}
      <label className="font-semibold">
        Address Line 1<span className="text-red-500">*</span>
      </label>
      <ValidatedInput
        className={inputClass}
        name="addressLine1"
        value={value.addressLine1}
        onChange={(e) => update("addressLine1", e.target.value)}
        disabled={isEdit}
        required
        addError={() => addError("addressLine1")}
        removErr={() => removeError("addressLine1")}
      />

      {/* Address Line 2 */}
      <label className="font-semibold">Address Line 2</label>
      <ValidatedInput
        className={inputClass}
        name="addressLine2"
        value={value.addressLine2}
        onChange={(e) => {
          update("addressLine2", e.target.value);
          removeError("state");
        }}
        disabled={isEdit}
      />

      {/* Country */}
      <label className="font-semibold">Country</label>
      <ValidatedInput
        className={inputClass}
        name="country"
        value={value.country}
        onChange={(e) => {
          update("country", e.target.value);
        }}
        disabled={isEdit}
      />

      {/* State */}
      <label className="block mb-1 text-[15px] font-semibold">
        State<span className="text-[#ea384c] ml-1">*</span>
      </label>

      <Drawer open={stateDrawer} onOpenChange={setStateDrawer}>
        <DrawerTrigger asChild>
          <button
            type="button"
            disabled={isEdit}
            onClick={() => setStateDrawer(true)}
            className="bg-[#F3F3F3] w-full rounded-[12px] text-[#222] text-base border-none px-3 py-3 flex justify-between items-center"
          >
            <span className={value.state ? "" : "text-[#8E9196]"}>
              {getLabel(stateOptions, value.state) || "Select State"}
            </span>
            <DownCaretIcon />
          </button>
        </DrawerTrigger>

        <DrawerContent className="max-h-[90vh] pb-4">
          {/* Accessible title */}
          <DrawerTitle></DrawerTitle>
          <div className="px-4 py-2 font-semibold text-lg">Select State</div>

          <div className="flex flex-col divide-y max-h-[70vh] overflow-y-auto">
            {stateOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                className="w-full text-left px-5 py-3 text-base text-[#222] bg-transparent hover:bg-[#f3f3f3] flex items-center justify-between"
                onClick={() => {
                  update("state", option.value); // parent update
                  setStateDrawer(false);
                }}
              >
                <span>{option.label}</span>

                {value.state === option.value && (
                  <svg
                    width="28"
                    height="28"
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
            ))}
          </div>
        </DrawerContent>
      </Drawer>

      {/* City */}
      <label className="font-semibold">
        City<span className="text-red-500">*</span>
      </label>
      <Drawer open={cityDrawer} onOpenChange={setCityDrawer}>
        <DrawerTrigger asChild>
          <button
            disabled={isEdit || !value.state}
            className="bg-[#F3F3F3] p-3 rounded flex justify-between"
          >
            {city || "Select City"}
            <DownCaretIcon />
          </button>
        </DrawerTrigger>
        <DrawerContent className="max-h-[80vh] min-h-[80vh] pb-4">
          <DrawerTitle className="ml-3">Select City</DrawerTitle>
          <input
            className="p-2 m-2 border rounded"
            placeholder="Search city"
            value={citySearch}
            onChange={(e) => setCitySearch(e.target.value)}
          />
          <div className="flex flex-col divide-y max-h-[70vh]  overflow-y-auto">
            {filteredCities.map((c) => (
              <DrawerClose asChild key={c.value}>
                <button
                  className="p-3 text-left"
                  onClick={() => {
                    update("city", c.value);
                    setCity(c.value);
                    removeError("city");
                  }}
                >
                  {c.label}
                </button>
              </DrawerClose>
            ))}
          </div>
        </DrawerContent>
      </Drawer>

      {/* Pincode */}
      <label className="font-semibold">
        Pincode<span className="text-red-500">*</span>
      </label>
      <ValidatedInput
        className={inputClass}
        name="pincode"
        value={value.pincode}
        onChange={(e) => validatePincode(e)}
        disabled={isEdit}
        required
        addError={() => addError("pincode")}
        removErr={() => removeError("pincode")}
      />
      {/* ✅ Success Message */}
      {value.pincode.length === 6 && isValidPincode && (
        <p className="flex items-center justify-start text-green-600">
          <img className="h-4 w-4 mr-1" src={CIRCLE_CHECK} alt="status" />
          PIN Code is valid.
        </p>
      )}
      {/* ✅ Invalid Message */}
      {value.pincode.length === 6 && !isValidPincode && (
        <p className="flex items-center justify-start text-sm text-red-500">
          PIN Code does not match {value.city}.
        </p>
      )}
    </div>
  );
};

export default AddressForm;
