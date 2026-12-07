import React, { useState } from "react";
import DownCaretIcon from "../ui/down-caret";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "../ui/drawer";
import { Check } from "lucide-react";
import { B2BID_REGEX, GSTIN_REGEX, PAN_REGEX } from "@/constants/regex";
import { Card } from "../ui/card";
import { InputWithValidation } from "../ui/InputWithValidation";
import SupplierSkeleton from "../ui/skeleton/supplierDetails";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { updateErrorDetails } from "@/store/slices/errorSlice";
import { setIsSearch } from "@/store/slices/searchSlice";
import { Button } from "../ui/button";
import BBPSNPSTFooter from "@/utils/BBPSNPSTFooter";
import { isMockMode, MOCK_SUPPLIER_B2B_ID } from "@/mock/config";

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
  onSearchResult: (supplierDetails,reqId) => void;
}

const SearchForm: React.FC<SearchFormProps> = ({
  onSearch,
  onSearchResult,
}) => {
  const [identifier, setIdentifier] = useState<string | null>(
    isMockMode ? "B2BID" : null,
  );
  const [regex, setRegex] = useState(isMockMode ? B2BID_REGEX : "");
  const [supplierId, setSupplierId] = useState(
    isMockMode ? MOCK_SUPPLIER_B2B_ID : "",
  );
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { searchResults, isSkeleton, isSearch,reqId } = useAppSelector(
    (state) => state.search
  );

  const handleOptionClick = (option) => {
    setIdentifier(option.value);
    setRegex(option.regex);
    setDrawerOpen(false);
  };

  const handleClear = () => {
    setIdentifier(null);
    setSupplierId("");
    dispatch(setIsSearch(false));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const buttonType = !isSearch ? "Search" : "Save & Continue";
    console.log(buttonType == "Save & Continue");
    if (buttonType == "Save & Continue") {
      onSearchResult(searchResults[0],reqId);
    } else {
      onSearch(identifier, supplierId);
    }
  };

  const selectedLabel = identifier
    ? IDENTIFIER_OPTIONS.find((opt) => opt.value === identifier)?.label
    : "Select Identifier Type";

  return (
    <form
      className="flex flex-col justify-start px-4 pt-4 pb-40 overflow-y-auto"
      autoComplete="off"
    >
      <div className="w-full mb-4">
        <label className="text-base font-semibold text-[#fff] mb-2 block">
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
          <DrawerContent className="max-h-[80vh] pb-4 bg-[#fff]">
            <DrawerTitle></DrawerTitle>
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
          <label className="text-base font-semibold text-[#fff] mb-2 block">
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
          <Card className="rounded-[10px] bg-[#fff] mb-4">
            <div className="w-full bg-[#0E7077] rounded-[10px] p-3">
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

      <div className="flex z-50 flex-col fixed bottom-0 left-0 right-0 px-5 pt-3 pb-2 bg-[#79D0B7]">
        <div className="flex gap-4 w-full justify-center">
          <Button
            type="button"
            variant="outline"
            className="flex-1 text-[#0E7077] border-[#0E7077] bg-transparent hover:bg-[#98EFCE]"
            onClick={handleClear}
          >
            Clear
          </Button>
          <Button
            type="button"
            onClick={handleSubmit}
            className="flex-1 h-10 rounded-[12px] bg-[#0E7077] hover:bg-[#0E7077] text-white font-semibold"
            disabled={!identifier || !supplierId}
          >
            {!isSearch ? "Search" : "Save & Continue"}
          </Button>
        </div>
        <BBPSNPSTFooter fixed={false} />
      </div>
    </form>
  );
};

export default SearchForm;
