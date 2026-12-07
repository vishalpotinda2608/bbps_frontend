import * as React from "react";
import { InputWithValidation } from "./InputWithValidation";
import { isMockMode } from "@/mock";

type ValidatedInputProps = React.ComponentProps<typeof InputWithValidation> & {
  required?: boolean;
  pattern?: any;
  customValidate?: (value: string) => string | null;
  addError?: any;
  removErr?: any;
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
      addError,
      removErr,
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
      if (isMockMode) {
        setError(null);
        removErr?.(props.name);
        return true;
      }

      if (required && !val) {
        setError(defaultErrorMessages.required);
        addError(props.name);
        return false;
      }

      // ❌ PAN-specific rule: 4th character cannot be 'P'
      if (props.name === "panNumber" && val && val.length >= 4) {
        if (val[3].toUpperCase() === "P") {
          const msg = "Personal PAN is not allowed.";
          setError(msg);
          addError(props.name);
          return false;
        }
      }

      if (pattern && val) {
        const regex = new RegExp(pattern);
        if (!regex.test(val)) {
          setError(defaultErrorMessages.pattern);
          addError(props.name);
          return false;
        }
      }

      if (customValidate && val) {
        const customError = customValidate(val);
        if (customError) {
          setError(customError || defaultErrorMessages.custom);
          addError(props.name);
          return false;
        }
      }

      setError(null);
      removErr(props.name);
      return true;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange?.(e);
      // if (touched) validate(e.target.value);
      validate(e.target.value);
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
