import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";

const ErrorHandler = ({
  children,
  value,
  onChange,
  onBlur,
  required = false,
  pattern = null,
  customValidate = null,
  errorMessages = {},
  showError = true,
  errorClassName = "error",
  errorStyle = {},
}) => {
  const [error, setError] = useState(null);
  const [touched, setTouched] = useState(false);

  const defaultErrorMessages = {
    required: "This field is required",
    pattern: "Invalid format",
    custom: "Invalid value",
    ...errorMessages,
  };

  const validate = (val) => {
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

  const handleChange = (e) => {
    const val = e?.target?.value ?? e;
    onChange?.(e);
    if (touched) validate(val);
  };

  const handleBlur = (e) => {
    setTouched(true);
    validate(e?.target?.value ?? value);
    onBlur?.(e);
  };

  useEffect(() => {
    if (touched) validate(value);
  }, [value, touched, pattern, required, customValidate]);

  const childProps = {
    value,
    onChange: handleChange,
    onBlur: handleBlur,
    className: error
      ? `${errorClassName} ${children.props.className || ""}`
      : children.props.className,
    style: error
      ? { ...children.props.style, ...errorStyle }
      : children.props.style,
  };

  return (
    <div className="error-handler-container">
      {React.cloneElement(children, childProps)}
      {showError && error && (
        <div
          className="error-message"
          style={{ color: "red", fontSize: "0.8rem", marginTop: "4px" }}
        >
          {error}
        </div>
      )}
    </div>
  );
};

ErrorHandler.propTypes = {
  children: PropTypes.element.isRequired,
  value: PropTypes.any,
  onChange: PropTypes.func,
  onBlur: PropTypes.func,
  required: PropTypes.bool,
  pattern: PropTypes.string,
  customValidate: PropTypes.func,
  errorMessages: PropTypes.shape({
    required: PropTypes.string,
    pattern: PropTypes.string,
    custom: PropTypes.string,
  }),
  showError: PropTypes.bool,
  errorClassName: PropTypes.string,
  errorStyle: PropTypes.object,
};

export default ErrorHandler;
