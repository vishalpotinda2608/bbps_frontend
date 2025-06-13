import React, { useState } from "react";
import DownCaretIcon from "../ui/down-caret";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
} from "../ui/drawer";
import { Check } from "lucide-react";
import { B2BID_REGEX, GSTIN_REGEX, PAN_REGEX } from "@/constants/regex";
import { Card } from "../ui/card";
import { InputWithValidation } from "../ui/InputWithValidation";
import SupplierSkeleton from "../ui/skeleton/supplierDetails";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { updateErrorDetails } from "@/store/slices/errorSlice";

const IDENTIFIER_OPTIONS = [
  { label: "PAN", value: "PAN", regex: PAN_REGEX },
  { label: "GSTIN", value: "GSTIN", regex: GSTIN_REGEX },
  { label: "B2BID", value: "B2BID", regex: B2BID_REGEX },
  { label: "CONTACT NUMBER", value: "CONTACT NUMBER", regex: "" },
  { label: "EMAIL", value: "EMAIL", regex: "" },
  { label: "NAME", value: "NAME", regex: "" },
  { label: "UDYAM", value: "UDYAM", regex: "" },
  {
    label: "SHOP ESTABLISHMENT CERTIFICATE",
    value: "SHOP ESTABLISHMENT CERTIFICATE",
    regex: "",
  },
  { label: "TAN", value: "TAN", regex: "" },
  { label: "IEC", value: "IEC", regex: "" },
  { label: "LEI", value: "LEI", regex: "" },
  {
    label: "FACTORY LICENSE NUMBER",
    value: "FACTORY LICENSE NUMBER",
    regex: "",
  },
  { label: "DRUG LICENSE NUMBER", value: "DRUG LICENSE NUMBER", regex: "" },
  {
    label: "TOURISM LICENSE NUMBER",
    value: "TOURISM LICENSE NUMBER",
    regex: "",
  },
  { label: "FDA", value: "FDA", regex: "" },
  { label: "FSSAI", value: "FSSAI", regex: "" },
  {
    label: "HEALTH AND TRADE LICENSE NUMBER",
    value: "HEALTH AND TRADE LICENSE NUMBER",
    regex: "",
  },
  { label: "LABOR LICENSE NUMBER", value: "LABOR LICENSE NUMBER", regex: "" },
  {
    label: "BROADCASTING AND TELECOM LICENSE NUMBER",
    value: "BROADCASTING AND TELECOM LICENSE NUMBER",
    regex: "",
  },
];

interface SearchFormProps {
  onSearch: (identifier: string, supplierId: string) => void;
  onSearchResult: (supplierDetails) => void;
}

const SearchForm: React.FC<SearchFormProps> = ({
  onSearch,
  onSearchResult,
}) => {
  const [identifier, setIdentifier] = useState<string | null>(null);
  const [regex, setRegex] = useState("");
  const [supplierId, setSupplierId] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isSearch, setIsSearch] = useState(false);
  const [isSkeleton, setIsSkeleton] = useState(false);

  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { searchResults } = useAppSelector((state) => state.search);

  const handleOptionClick = (option) => {
    setIdentifier(option.value);
    setRegex(option.regex);
    setDrawerOpen(false);
  };

  const handleClear = () => {
    setIdentifier(null);
    setSupplierId("");
    setIsSearch(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const buttonType = !isSearch ? "Search" : "Save & Continue";

    console.log(buttonType == "Save & Continue");
    if (buttonType == "Save & Continue") {
      onSearchResult(searchResults[0]);
      dispatch(
        updateErrorDetails({
          title: "Success",
          displayError: "Supplier saved sucessfully",
          success: true,
        })
      );
      navigate("/saved-supplier");
    }

    if (identifier && supplierId) {
      onSearch(identifier, supplierId);
      setIsSkeleton(true);
      setIsSearch(true);
      setTimeout(() => {
        setIsSkeleton(false);
      }, 1000);
    }
  };

  const selectedLabel = identifier
    ? IDENTIFIER_OPTIONS.find((opt) => opt.value === identifier)?.label
    : "Select Identifier Type";

  return (
    <form
      className="flex flex-col justify-start px-4 pt-4 pb-4"
      autoComplete="off"
    >
      <div className="w-full mb-4">
        <label className="text-base font-semibold text-[#222] mb-2 block">
          Supplier Identifier
        </label>
        <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
          <DrawerTrigger asChild>
            <button
              type="button"
              className={`flex items-center w-full h-12 bg-[#F6F6F7] rounded-md px-3 text-base border border-transparent focus:outline-none ${
                identifier ? "text-[#222]" : "text-gray-400"
              }`}
            >
              <span className="flex-1 text-left">{selectedLabel}</span>
              <DownCaretIcon />
            </button>
          </DrawerTrigger>
          <DrawerContent className="max-h-[80vh] pb-4 bg-white">
            <h3 className="text-lg text-[#222] font-semibold px-2">
              Supplier Identifier
            </h3>
            <DrawerHeader>
              <div className="flex flex-col divide-y max-h-[70vh] overflow-y-auto mt-2">
                {IDENTIFIER_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    className={
                      "flex items-center w-full px-4 py-4 bg-white text-[#222] text-sm focus:outline-none " +
                      (identifier === opt.value ? "font-medium" : "")
                    }
                    style={{ justifyContent: "space-between" }}
                    type="button"
                    onClick={() => handleOptionClick(opt)}
                  >
                    {opt.label}
                    {identifier === opt.value && (
                      <span className="flex items-center justify-center w-5 h-5">
                        <span className="w-5 h-5 rounded-full border-2 border-[#09A0DC] bg-[#09A0DC] flex items-center justify-center">
                          <Check size={16} color="#fff" strokeWidth={3} />
                        </span>
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </DrawerHeader>
          </DrawerContent>
        </Drawer>
      </div>

      <div className="w-full mb-4">
        {identifier !== null && (
          <label className="text-base font-semibold text-[#222] mb-2 block">
            {identifier}
            <span className="text-[#ea384c] ml-1">*</span>
          </label>
        )}
        {identifier !== null && (
          <InputWithValidation
            className="bg-[#F6F6F7] h-12 text-base placeholder:text-gray-400"
            placeholder={`Please Enter ${identifier}`}
            value={supplierId}
            name={supplierId}
            onChange={(e) => setSupplierId(e.target.value)}
            pattern={regex}
            errorClassName="border-red-500"
          />
        )}
      </div>

      {isSearch && (
        <>
          <Card className="rounded-[10px]">
            <div className="w-full bg-[var(--color-primary)] rounded-[10px] p-3">
              <h1 className="text-[#fff] font-bold">Supplier Details</h1>
            </div>
            {!isSkeleton ? (
              <div className="p-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Legal Business Name:</span>
                  <strong>{searchResults[0].name}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Brand Name:</span>
                  <strong>{searchResults[0].alias}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Contact Number:</span>
                  <strong>{searchResults[0].mobileNumber}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Email-ID:</span>
                  <strong>{searchResults[0].email}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Line of Business:</span>
                  <strong>{searchResults[0]?.lineOfBusiness || ""}</strong>
                </div>
                <div className="flex justify-between">
                  <span>State:</span>
                  <strong>{searchResults[0].state}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Pin Code:</span>
                  <strong>{searchResults[0].pincode}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Status:</span>
                  <strong className="text-green-600 text-left">
                    {searchResults[0].entityStatus}
                  </strong>
                </div>
              </div>
            ) : (
              <SupplierSkeleton />
            )}
          </Card>
        </>
      )}

      <div className="flex z-4 p-4 mt-4 gap-4 fixed bottom-0 self-center bg-white border border-white justify-center w-full">
        <button
          type="button"
          onClick={handleClear}
          className="flex-1 h-12 rounded-[12px] border border-[#C8C8C9] text-[#8E9196] bg-white text-base font-medium"
        >
          Clear
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          className="flex-1 h-12 rounded-[12px] bg-[#09A0DC] text-white text-base font-medium"
          disabled={!identifier || !supplierId}
        >
          {!isSearch ? "Search" : "Save & Continue"}
        </button>
      </div>
    </form>
  );
};

export default SearchForm;
