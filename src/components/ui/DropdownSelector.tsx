
import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DropdownOption {
  label: string;
  value: string;
}

interface DropdownSelectorProps {
  options: DropdownOption[];
  selected: string;
  onSelect: (value: string) => void;
  label: string;
  required?: boolean;
  error?: string;
  placeholder?: string;
}

const DropdownSelector = ({
  options,
  selected,
  onSelect,
  label,
  required = false,
  error,
  placeholder = "Select an option"
}: DropdownSelectorProps) => {
  const [isOpen, setIsOpen] = useState(false);
  
  const selectedOption = options.find(opt => opt.value === selected);
  
  return (
    <div className="relative w-full">
      <label className="block mb-1 text-sm font-medium">
        {label}{required && <span className="text-[#ea384c]">*</span>}
      </label>
      
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center justify-between w-full bg-[#f3f3f3] rounded-md h-12 px-4 text-sm",
          error ? "border border-[#ea384c]" : "border-none"
        )}
      >
        <span className={cn(selected ? "text-[#222]" : "text-[#8E9196]")}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        {isOpen ? (
          <ChevronUp className="h-4 w-4 text-[#09A0DC]" />
        ) : (
          <ChevronDown className="h-4 w-4 text-[#09A0DC]" />
        )}
      </button>
      
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      
      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-auto">
          <div className="py-1">
            {options.map((option) => (
              <div
                key={option.value}
                className={cn(
                  "px-4 py-2 text-sm cursor-pointer hover:bg-[#f3f3f3]",
                  selected === option.value ? "bg-[#e6f7ff] text-[#09A0DC]" : "text-[#222]"
                )}
                onClick={() => {
                  onSelect(option.value);
                  setIsOpen(false);
                }}
              >
                {option.label}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DropdownSelector;
