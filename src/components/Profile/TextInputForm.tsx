import { ValidatedInput } from "../ui/validated-input";

const TextInputForm = ({
  formValu,
  handleInputChange,
  isError,
  removError,
  label,
  pattern,
  name,
  isDisabled
}: {
  formValu: any;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isError: (fieldName: string) => void;
  removError: (fieldName: string) => void;
  label: string;
  pattern: RegExp;
  name: string;
  isDisabled: boolean
}) => {
  return (
    <div>
      <label>{label}</label>
      <ValidatedInput
        className="bg-[#F3F3F3] text-[#222]  placeholder:text"
        placeholder={`Enter ${label}`}
        name={name}
        value={formValu}
        onChange={handleInputChange}
        required
        pattern={pattern}
        errorMessages={{
          required: "Legal business name is required",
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
