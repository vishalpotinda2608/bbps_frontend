import { NewGroupFields } from "@/constants/ProfileBusinessDetalis";
import DownCaretIcon from "../ui/down-caret";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerOverlay,
  DrawerPortal,
  DrawerTitle,
  DrawerTrigger,
} from "../ui/drawer";

const DrawerInputForm = ({
  selectedValueType,
  allValueType,
  setSelectedValueType,
  handleDrawerChange,
  label,
}: {
  selectedValueType: string;
  allValueType: any;
  setSelectedValueType: (valu: string) => void;
  handleDrawerChange: (valu: string) => void;
  label: string;
}) => {
  const getAddressLabel = (val: string) => {
    const found = allValueType.find((opt) => opt.value === val);
    return found ? found.label : "";
  };

  return (
    // <Drawer open={addressTypeDrawer} onOpenChange={setAddressTypeDrawer}>
    <div>
      {Object.keys(NewGroupFields).includes(label) ? <label className="block font-semibold mb-1 text-[15px] px-4">{NewGroupFields[label]}</label> : null}
      <label className="block font-semibold mb-1 text-[15px] px-4">
        {label}
        <span className="text-[#ea384c] ml-1">*</span>
      </label>
      <Drawer>
        <DrawerTrigger asChild>
          <button
            type="button"
            className="bg-[#F3F3F3] w-[90%] rounded-[12px] text-[#222] text-base border-none mx-4 px-3 py-3 my-2 flex justify-between items-center"
            //   onClick={() => setAddressTypeDrawer(true)}
          >
            <span className={selectedValueType ? "" : "text-[#8E9196]"}>
              {getAddressLabel(selectedValueType) || `Select ${label}`}
            </span>
            <DownCaretIcon />
          </button>
        </DrawerTrigger>
        <DrawerContent className="max-h-[90vh] pb-4">
          <DrawerTitle></DrawerTitle>
          <h3 className="text-lg text-[#222] font-semibold px-2">
            {"Select " + label}
          </h3>
          <div className="flex flex-col divide-y max-h-[70vh] overflow-y-auto">
            {allValueType.map((option) => (
              <DrawerClose asChild key={option.value}>
                <button
                  type="button"
                  className="w-full text-left px-5 py-3 text-base text-[#222] bg-transparent hover:bg-[#f3f3f3] flex items-center justify-between"
                  onClick={() => {
                    setSelectedValueType(option.value);
                    //   setAddressTypeDrawer(false);
                    handleDrawerChange("selectedAddressType");
                  }}
                >
                  <span>{option.label}</span>
                  {selectedValueType === option.value && (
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
  );
};

export default DrawerInputForm;
