import { NewGroupFields } from "@/constants/ProfileBusinessDetalis";
import { ValidatedInput } from "../ui/validated-input";

const TextInputForm = ({
  formValu,
  handleInputChange,
  isError,
  removError,
  label,
  pattern,
  name,
  isDisabled,
  isRequired
}: // isRequired
{
  formValu: any;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isError: (fieldName: string) => void;
  removError: (fieldName: string) => void;
  label: string;
  pattern: RegExp;
  name: string;
  isDisabled: boolean;
  isRequired: boolean
}) => {
  console.log("----------------------############## RegExp ", pattern)
  return (
    <div>
      {Object.keys(NewGroupFields).includes(label) ? <label className="block font-semibold mb-1 text-[15px] px-4">{NewGroupFields[label]}</label> : null}
      <label className="font-semibold pl-4">{label}</label>{isRequired ? <span className="text-[#ea384c] ml-1">*</span>: null }
      <ValidatedInput
        className="bg-[#F3F3F3] text-[#222] my-2 mx-4 w-[90%] placeholder:text"
        placeholder={`Enter ${label}`}
        name={name}
        value={formValu}
        onChange={handleInputChange}
        required = {isRequired}
        // required
        pattern={pattern}
        errorMessages={{
          required: label + " name is required",
          pattern: "Please Enter a valid " + label,
        }}
        errorClassName="border-red-500"
        addError={isError}
        removErr={removError}
        disabled={isDisabled}
      />
    </div>
  );
};

export default TextInputForm;
