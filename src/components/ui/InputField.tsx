// InputField.tsx
import { useFormContext } from '@/hooks/formContext';
import React, { ChangeEvent, useEffect } from 'react';

interface InputFieldProps {
  name: string;
  placeholder?: string;
  regex?: RegExp;
  errorMessage?: string;
  required?: boolean;
}

const InputField: React.FC<InputFieldProps> = ({
  name,
  placeholder = '',
  regex,
  errorMessage = '',
  required = false,
}) => {
  const { formValues, formErrors, setFieldValue, setFieldError, clearFieldError } = useFormContext();

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setFieldValue(name, value);

    if (regex && value.trim() && !regex.test(value)) {
      setFieldError(name, errorMessage);
    } else {
      clearFieldError(name);
    }
  };

  useEffect(() => {
    if (!formValues[name]) {
      clearFieldError(name);
    }
  }, [formValues, name, clearFieldError]);

  return (
    <div className="mb-4">
      <input
        type="text"
        name={name}
        value={formValues[name] || ''}
        placeholder={placeholder}
        onChange={handleInputChange}
        required={required}
        className={` flex h-10 w-full rounded-md border border-transparent bg-background px-3 py-2 ring-0 ring-offset-0 focus-visible:outline-none focus-visible:ring-0 focus-visible:border-transparent disabled:cursor-not-allowed disabled:opacity-50 md:text-sm bg-[#F3F3F3] text-base  placeholder:text ${formErrors[name] ? 'border-red-500' : 'border-none'}`}
      />
      {formErrors[name] && (
        <p className="text-red-500 text-xs mt-1">{formErrors[name]}</p>
      )}
    </div>
  );
};

export default InputField;
