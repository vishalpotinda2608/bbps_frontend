export type ValidateFieldParams = {
  value: string;
  regex: RegExp;
  fieldKey: string;
  errorMessage: string;
  required?: boolean;
};