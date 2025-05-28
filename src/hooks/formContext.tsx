
import React, { createContext, useState, useContext, ReactNode } from 'react';

interface FormContextProps {
  formValues: Record<string, string>;
  formErrors: Record<string, string>;
  setFieldValue: (name: string, value: string) => void;
  setFieldError: (name: string, error: string) => void;
  clearFieldError: (name: string) => void;
  resetForm: () => void;
}

const FormContext = createContext<FormContextProps | undefined>(undefined);

export const useFormContext = (): FormContextProps => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error('useFormContext must be used within a FormProvider');
  }
  return context;
};

interface FormProviderProps {
  children: ReactNode;
  initialValues?: Record<string, string>;
}

export const FormProvider: React.FC<FormProviderProps> = ({ 
  children, 
  initialValues = {} 
}) => {
  const [formValues, setFormValues] = useState<Record<string, string>>(initialValues);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const setFieldValue = (name: string, value: string) => {
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const setFieldError = (name: string, error: string) => {
    setFormErrors((prev) => ({ ...prev, [name]: error }));
  };

  const clearFieldError = (name: string) => {
    setFormErrors((prev) => {
      const newErrors = { ...prev };
      delete newErrors[name];
      return newErrors;
    });
  };

  const resetForm = () => {
    setFormValues(initialValues);
    setFormErrors({});
  };

  return (
    <FormContext.Provider
      value={{
        formValues,
        formErrors,
        setFieldValue,
        setFieldError,
        clearFieldError,
        resetForm,
      }}
    >
      {children}
    </FormContext.Provider>
  );
};
