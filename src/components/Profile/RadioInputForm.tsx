import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const RadioInputForm = ({selectedValue, setSelectedValue, b2bIds}: {selectedValue:string, setSelectedValue: (valu:string) => void, b2bIds: any}) => {
  return (
    <div>
      <label className="block pl-4 mb-2 text-[15px] font-semibold text-[var(--color-text)]">
        B2B ID<span className="text-[var(--color-error)] ml-1">*</span>
      </label>
      <RadioGroup
        value={selectedValue}
        onValueChange={(valu) => setSelectedValue(valu)}
        className="flex flex-wrap gap-x-5 gap-y-2 items-center"
      >
        {b2bIds.map((option) => (
          <div key={option} className="flex items-center pl-4 space-x-1">
            <RadioGroupItem
              id={`b2b-${option}`}
              value={option}
              className="mr-1"
            />
            <label
              htmlFor={`b2b-${option}`}
              className="text-base text-[var(--color-text)] font-medium cursor-pointer"
            >
              {option}
            </label>
          </div>
        ))}
      </RadioGroup>
    </div>
  );
};

export default RadioInputForm
