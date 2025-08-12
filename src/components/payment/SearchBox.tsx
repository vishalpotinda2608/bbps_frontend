import { forwardRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CALENDER, RELOAD_ICON, SEARCH_ICON } from "@/constants/images";

interface SearchBoxProps {
  onCalanderClick?: () => void;
  onReload: () => void;
}

const SearchBox = forwardRef<HTMLInputElement, SearchBoxProps>(
  function SearchBox({ onCalanderClick, onReload }, ref) {
    return (
      <div className="relative flex justify-between mb-4 gap-2 absolute">
        <div
          className="relative flex-1 "
          style={{
            border: "1px solid #9A9CB2",
            borderRadius: "10px",
            overflow: "hidden",
          }}
        >
          <img
            src={SEARCH_ICON}
            className="absolute left-3 top-1/2 transform -translate-y-1/2  w-5 h-5"
          />
          <Input
            className="pl-10 bg-gray-50"
            placeholder="Search Invoice Number"
            ref={ref}
          />
        </div>
        <div className="ml-1">
          <Button variant="link" size="icon" onClick={onCalanderClick}>
            <img src={CALENDER} className="h-5 w-5 text-[#09A0DC]" />
          </Button>
          <Button variant="link" size="icon">
            <img
              src={RELOAD_ICON}
              className="h-5 w-5 text-[#09A0DC]"
              onClick={onReload}
            />
          </Button>
        </div>
      </div>
    );
  }
);

export default SearchBox;
