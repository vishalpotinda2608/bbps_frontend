import * as React from "react";
import { InputWithValidation } from "./InputWithValidation";

type ValidatedInputProps = React.ComponentProps<typeof InputWithValidation> & {
  required?: boolean;
  pattern?: any;
  customValidate?: (value: string) => string | null;
  errorMessages?: {
    required?: string;
    pattern?: string;
    custom?: string;
  };
};

const ValidatedInput = React.forwardRef<HTMLInputElement, ValidatedInputProps>(
  (
    {
      value,
      onChange,
      onBlur,
      required = false,
      pattern,
      customValidate,
      errorMessages = {},
      ...props
    },
    ref
  ) => {
    const [error, setError] = React.useState<string | null>(null);
    const [touched, setTouched] = React.useState(false);

    const defaultErrorMessages = {
      required: "This field is required",
      pattern: "Invalid format",
      custom: "Invalid value",
      ...errorMessages,
    };

    const validate = (val: string) => {
      if (required && !val) {
        setError(defaultErrorMessages.required);
        return false;
      }

      if (pattern && val) {
        const regex = new RegExp(pattern);
        if (!regex.test(val)) {
          setError(defaultErrorMessages.pattern);
          return false;
        }
      }

      if (customValidate && val) {
        const customError = customValidate(val);
        if (customError) {
          setError(customError || defaultErrorMessages.custom);
          return false;
        }
      }

      setError(null);
      return true;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange?.(e);
      if (touched) validate(e.target.value);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setTouched(true);
      validate(e.target.value);
      onBlur?.(e);
    };

    React.useEffect(() => {
      if (touched) validate(value as string);
    }, [value, touched, pattern, required, customValidate]);

    return (
      <InputWithValidation
        ref={ref}
        value={value}
        onChange={handleChange}
        onBlur={handleBlur}
        error={error || undefined}
        {...props}
      />
    );
  }
);

ValidatedInput.displayName = "ValidatedInput";

export { ValidatedInput };