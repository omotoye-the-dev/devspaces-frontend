import {
  forwardRef,
  useId,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
  type JSX,
  type ChangeEvent,
  type FocusEvent,
} from "react";
import { cn } from "@/shared/lib/utils/cn";
import { defaultPasswordRequirements } from "@/shared/lib/constants/password";
import type { PasswordRequirement } from "@/shared/types/password.types";
import type { FormInputSize } from "@/shared/types/ui.types";
import { AlertCircleIcon } from "@/assets/icons/AlertCircleIcon";
import { CheckIcon } from "@/assets/icons/CheckIcon";
import { EyeIcon } from "@/assets/icons/EyeIcon";
import { EyeOffIcon } from "@/assets/icons/EyeOffIcon";

export type { PasswordRequirement };

export interface FormInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  helperText?: string;
  errorMessage?: string;
  /** Alias for errorMessage for compatibility with form libraries */
  error?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  inputSize?: FormInputSize;
  fullWidth?: boolean;
  showPasswordToggle?: boolean;
  /** Show floating password requirement checklist popup while typing / focused */
  showPasswordRequirements?: boolean;
  passwordRequirements?: PasswordRequirement[];
}

const sizeStyles: Record<FormInputSize, { input: string; icon: string; toggle: string }> = {
  sm: {
    input: "h-8 text-xs px-2.5 rounded-sm",
    icon: "w-3.5 h-3.5",
    toggle: "w-3.5 h-3.5",
  },
  md: {
    input: "h-10 text-sm px-3.5 rounded-md",
    icon: "w-4 h-4",
    toggle: "w-4 h-4",
  },
  lg: {
    input: "h-12 text-base px-4 rounded-lg",
    icon: "w-5 h-5",
    toggle: "w-5 h-5",
  },
};

export const FormInput = forwardRef<HTMLInputElement, FormInputProps>(function FormInput(
  {
    label,
    helperText,
    errorMessage,
    error,
    leftIcon,
    rightIcon,
    inputSize = "sm",
    fullWidth = true,
    disabled = false,
    required = false,
    type = "text",
    showPasswordToggle = true,
    showPasswordRequirements = false,
    passwordRequirements,
    id,
    className,
    autoComplete,
    inputMode,
    autoCapitalize,
    spellCheck,
    onFocus,
    onBlur,
    onChange,
    ...restProps
  },
  ref,
): JSX.Element {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helperId = `${inputId}-helper`;
  const errorId = `${inputId}-error`;

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [currentValue, setCurrentValue] = useState<string>(
    typeof restProps.value === "string"
      ? restProps.value
      : typeof restProps.defaultValue === "string"
        ? restProps.defaultValue
        : "",
  );

  const activeError = errorMessage ?? error;
  const hasError = Boolean(activeError);
  const sizeConfig = sizeStyles[inputSize];

  const isPasswordType = type === "password";
  const effectiveType = isPasswordType ? (isPasswordVisible ? "text" : "password") : type;
  const effectiveValue = typeof restProps.value === "string" ? restProps.value : currentValue;

  const requirements = passwordRequirements ?? defaultPasswordRequirements;
  const shouldShowPopup = showPasswordRequirements && isPasswordType && isFocused;

  const resolvedAutoComplete =
    autoComplete ?? (type === "email" ? "email" : isPasswordType ? "current-password" : undefined);
  const resolvedInputMode = inputMode ?? (type === "email" ? "email" : undefined);
  const resolvedAutoCapitalize = autoCapitalize ?? (type === "email" ? "none" : undefined);
  const resolvedSpellCheck = spellCheck ?? (type === "email" ? false : undefined);

  const handleFocus = (e: FocusEvent<HTMLInputElement>) => {
    setIsFocused(true);
    onFocus?.(e);
  };

  const handleBlur = (e: FocusEvent<HTMLInputElement>) => {
    setIsFocused(false);
    onBlur?.(e);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setCurrentValue(e.target.value);
    onChange?.(e);
  };

  return (
    <div className={cn("relative flex flex-col gap-1.5", fullWidth ? "w-full" : "w-auto")}>
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-text select-none">
          {label}
          {required}
        </label>
      )}

      <div className="relative flex items-center">
        {leftIcon && (
          <div
            className={cn(
              "absolute left-3 flex items-center justify-center font-bold text-text/50 pointer-events-none z-10",
              sizeConfig.icon,
            )}
          >
            {leftIcon}
          </div>
        )}

        <input
          ref={ref}
          id={inputId}
          type={effectiveType}
          disabled={disabled}
          required={required}
          autoComplete={resolvedAutoComplete}
          inputMode={resolvedInputMode}
          autoCapitalize={resolvedAutoCapitalize}
          spellCheck={resolvedSpellCheck}
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : helperText ? helperId : undefined}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onChange={handleChange}
          className={cn(
            "w-full bg-white text-text font-inter border-text/20 border transition-all duration-150 ease-in-out",
            "placeholder:text-text/40",
            "focus:outline-none focus:ring-2 focus:ring-offset-0",
            hasError ? "border-red-500 focus:ring-red-500/20" : " focus:ring-primary/70",
            "disabled:bg-background disabled:text-text/40 disabled:cursor-not-allowed disabled:border-border/60",
            sizeConfig.input,
            leftIcon ? "pl-10" : "pl-3.5",
            isPasswordType && showPasswordToggle ? "pr-10" : rightIcon ? "pr-10" : "pr-3.5",
            className,
          )}
          {...restProps}
        />

        {isPasswordType && showPasswordToggle ? (
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => setIsPasswordVisible((prev) => !prev)}
            disabled={disabled}
            aria-label={isPasswordVisible ? "Hide password" : "Show password"}
            className={cn(
              "absolute right-3 flex items-center justify-center text-text/50 hover:text-text focus:outline-none transition-colors",
              sizeConfig.toggle,
              disabled && "pointer-events-none opacity-50",
            )}
          >
            {isPasswordVisible ? (
              // Eye-slash icon
              <EyeOffIcon className="w-full h-full" />
            ) : (
              // Eye icon
              <EyeIcon className="w-full h-full" />
            )}
          </button>
        ) : rightIcon ? (
          <div
            className={cn(
              "absolute right-3 flex items-center justify-center text-text/50 pointer-events-none",
              sizeConfig.icon,
            )}
          >
            {rightIcon}
          </div>
        ) : null}
      </div>

      {shouldShowPopup && (
        <div
          onMouseDown={(e) => e.preventDefault()}
          className="absolute left-0 top-full z-50 mt-1.5 w-full min-w-60 rounded-lg border border-border bg-white p-3 shadow-xl backdrop-blur-md"
          role="tooltip"
        >
          <div className="mb-2 flex items-center justify-between border-b border-border/60 pb-1.5">
            <span className="text-[11px] font-semibold text-text">Password requirements</span>
            <span className="text-[10px] font-medium text-text/60">
              {requirements.filter((r) => r.test(effectiveValue)).length}/{requirements.length}
            </span>
          </div>

          <div className="space-y-1.5">
            {requirements.map((req) => {
              const isMet = req.test(effectiveValue);
              return (
                <div
                  key={req.id}
                  className={cn(
                    "flex items-center gap-2 text-[11px] transition-colors duration-150",
                    isMet ? "text-emerald-600 font-medium" : "text-text/50",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full text-[8px] transition-all duration-150",
                      isMet ? "bg-emerald-500 text-white" : "bg-text/10 text-text/40",
                    )}
                  >
                    {isMet ? <CheckIcon className="h-2 w-2" /> : "•"}
                  </span>
                  <span>{req.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {hasError ? (
        <p id={errorId} className="text-xs text-red-500 font-medium flex items-center gap-1">
          <AlertCircleIcon className="w-3.5 h-3.5 shrink-0" />
          <span>{activeError}</span>
        </p>
      ) : helperText ? (
        <p id={helperId} className="text-xs text-text/60">
          {helperText}
        </p>
      ) : null}
    </div>
  );
});

FormInput.displayName = "FormInput";
