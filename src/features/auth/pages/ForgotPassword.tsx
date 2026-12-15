import type { JSX } from "react";
import { Link } from "react-router-dom";
import { useForgotPassword } from "@/features/auth/hooks/useForgotPassword";
import { ForgotPasswordEmailStep } from "@/features/auth/components/forgot-password/ForgotPasswordEmailStep";
import { ForgotPasswordResetStep } from "@/features/auth/components/forgot-password/ForgotPasswordResetStep";

export default function ForgotPassword(): JSX.Element {
  const flow = useForgotPassword();
  const { step, submittedEmail } = flow;

  return (
    <div className="shadow-xl sm:shadow-2xl rounded-lg flex flex-col gap-2.5 p-4 sm:p-6 items-center w-full max-w-md bg-white border border-border my-auto">
      <div className="lg:hidden flex items-center justify-center gap-1.5 pb-0.5">
        <span className="font-mono font-bold text-primary text-base leading-none">&lt;/&gt;</span>
        <span className="font-bold text-lg text-text tracking-tight">DevSpace</span>
      </div>

      <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
        <span>Step {step} of 2</span>
        <span className="text-primary/40">•</span>
        <span>{step === 1 ? "Email Verification" : "New Password"}</span>
      </div>

      <div className="text-center space-y-0.5 w-full">
        <h1 className="text-text font-bold leading-tight font-inter text-xl sm:text-2xl tracking-tight">
          {step === 1 ? "Forgot password?" : "Reset your password"}
        </h1>
        <p className="text-text/60 text-xs sm:text-sm">
          {step === 1
            ? "Enter your registered email address to receive a 6-digit OTP verification code."
            : `We sent a 6-digit OTP code to ${submittedEmail || "your email"}.`}
        </p>
      </div>

      {step === 1 && (
        <ForgotPasswordEmailStep form={flow.emailForm} onSubmit={flow.onEmailSubmit} />
      )}

      {step === 2 && (
        <ForgotPasswordResetStep
          form={flow.resetForm}
          onSubmit={flow.onResetSubmit}
          submittedEmail={submittedEmail}
          otpValue={flow.otpValue}
          onOtpChange={flow.handleOtpChange}
          onResendOtp={flow.handleResendOtp}
          onBack={flow.handleBackToStep1}
        />
      )}

      <div className="text-center text-xs text-text/70 pt-1">
        Remember your password?{" "}
        <Link
          to="/auth/sign-in"
          className="text-primary font-semibold hover:underline transition-colors"
        >
          Sign In
        </Link>
      </div>
    </div>
  );
}
