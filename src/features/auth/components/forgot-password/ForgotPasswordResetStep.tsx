import type { FormEventHandler, JSX } from "react";
import type { UseFormReturn } from "react-hook-form";
import { FaArrowLeft, FaCheckCircle } from "react-icons/fa";
import { IoLockClosedOutline } from "react-icons/io5";
import { FormInput, Button, OtpInput, ResendOtpButton } from "@/shared/ui";
import type { ResetStepFormData } from "@/features/auth/schemas/authSchemas";
import { OTP_LENGTH, OTP_RESEND_COOLDOWN_SECONDS } from "@/features/auth/constants/auth.constants";

interface ForgotPasswordResetStepProps {
  form: UseFormReturn<ResetStepFormData>;
  onSubmit: FormEventHandler<HTMLFormElement>;
  submittedEmail: string;
  otpValue: string;
  onOtpChange: (value: string) => void;
  onResendOtp: () => Promise<void>;
  onBack: () => void;
}

export function ForgotPasswordResetStep({
  form,
  onSubmit,
  submittedEmail,
  otpValue,
  onOtpChange,
  onResendOtp,
  onBack,
}: ForgotPasswordResetStepProps): JSX.Element {
  const {
    register,
    formState: { errors, isSubmitting },
  } = form;

  return (
    <form onSubmit={onSubmit} className="flex flex-col w-full gap-3.5 pt-1">
      <div className="flex items-center justify-between bg-background p-2.5 rounded-md border border-border text-xs">
        <div className="flex items-center gap-2 overflow-hidden pr-2">
          <FaCheckCircle className="text-emerald-500 shrink-0 w-3.5 h-3.5" />
          <span className="font-medium text-text truncate">{submittedEmail}</span>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="text-primary hover:underline font-semibold shrink-0"
        >
          Change
        </button>
      </div>

      <OtpInput
        label="6-Digit OTP Code"
        subLabel="Numeric digits only"
        length={OTP_LENGTH}
        value={otpValue}
        onChange={onOtpChange}
        error={errors.otp?.message}
      />

      <ResendOtpButton
        onResend={onResendOtp}
        cooldownSeconds={OTP_RESEND_COOLDOWN_SECONDS}
        initialTimer={OTP_RESEND_COOLDOWN_SECONDS}
      />

      <FormInput
        label="New Password"
        type="password"
        inputSize="sm"
        leftIcon={<IoLockClosedOutline className="text-text/40" />}
        placeholder="••••••••"
        showPasswordRequirements
        {...register("newPassword")}
        errorMessage={errors.newPassword?.message}
        required
      />

      <FormInput
        label="Confirm New Password"
        type="password"
        inputSize="sm"
        leftIcon={<IoLockClosedOutline className="text-text/40" />}
        placeholder="••••••••"
        {...register("confirmPassword")}
        errorMessage={errors.confirmPassword?.message}
        required
      />

      <Button
        type="submit"
        variant="primary"
        fullWidth
        isLoading={isSubmitting}
        size="md"
        className="mt-1 font-semibold"
      >
        Reset Password
      </Button>

      <div className="pt-1 text-center">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center justify-center gap-2 text-xs font-medium text-text/70 hover:text-text transition-colors"
        >
          <FaArrowLeft className="w-3 h-3" />
          <span>Back to Step 1 (Change Email)</span>
        </button>
      </div>
    </form>
  );
}
