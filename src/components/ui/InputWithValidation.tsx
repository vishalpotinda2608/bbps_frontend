import * as React from "react";
import { cn } from "@/lib/utils";

type InputWithValidationProps = React.ComponentProps<"input"> & {
  error?: string;
  showError?: boolean;
  errorClassName?: string;
  errorStyle?: React.CSSProperties;
};

const InputWithValidation = React.forwardRef<HTMLInputElement, InputWithValidationProps>(
  ({ className, error, showError = true, errorClassName, errorStyle, ...props }, ref) => {
    return (
      <div className="w-full">
        <input
          ref={ref}
          className={cn(
            "flex h-10 w-full rounded-md border border-transparent bg-background px-3 py-2 text-base ring-0 ring-offset-0 focus-visible:outline-none focus-visible:ring-0 focus-visible:border-transparent disabled:cursor-not-allowed disabled:opacity-50 md:text-sm rounded-[9px]",
            className,
            error && errorClassName,
          )}
          style={error ? errorStyle : undefined}
          {...props}
        />
        {showError && error && (
          <p className="mt-1 text-sm text-red-600">{error}</p>
        )}
      </div>
    );
  }
);

InputWithValidation.displayName = "InputWithValidation";

export { InputWithValidation };