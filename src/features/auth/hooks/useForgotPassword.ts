import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "@/shared/hooks/useToast";
import { getApiErrorMessage } from "@/shared/lib/utils/apiError";
import { requestPasswordReset, resetPassword } from "@/features/auth/api/auth.api";
import {
  emailStepSchema,
  type EmailStepFormData,
  resetStepSchema,
  type ResetStepFormData,
} from "@/features/auth/schemas/authSchemas";
import { OTP_LENGTH } from "@/features/auth/constants/auth.constants";

export function useForgotPassword() {
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2>(1);
  const [submittedEmail, setSubmittedEmail] = useState<string>("");

  const emailForm = useForm<EmailStepFormData>({
    resolver: zodResolver(emailStepSchema),
    defaultValues: { email: "" },
    mode: "onBlur",
  });

  const resetForm = useForm<ResetStepFormData>({
    resolver: zodResolver(resetStepSchema),
    defaultValues: { otp: "", newPassword: "", confirmPassword: "" },
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const otpValue = useWatch({ control: resetForm.control, name: "otp" }) || "";

  const handleEmailSubmit = async (data: EmailStepFormData): Promise<void> => {
    try {
      const response = await requestPasswordReset({ email: data.email.trim() });
      setSubmittedEmail(data.email.trim());
      toast.success(
        response.message || "OTP sent! Check your email for the 6-digit verification code.",
      );
      setStep(2);
    } catch (error: unknown) {
      toast.error(getApiErrorMessage(error));
    }
  };

  const handleResendOtp = async (): Promise<void> => {
    if (!submittedEmail) return;
    try {
      const response = await requestPasswordReset({ email: submittedEmail });
      toast.success(response.message || "A new 6-digit OTP code has been sent to your email.");
      resetForm.setValue("otp", "");
    } catch (error: unknown) {
      toast.error(getApiErrorMessage(error));
      throw error; // Let ResendOtpButton know it failed
    }
  };

  const handleResetSubmit = async (data: ResetStepFormData): Promise<void> => {
    try {
      const response = await resetPassword({
        email: submittedEmail,
        otp: data.otp,
        newPassword: data.newPassword,
        confirmPassword: data.confirmPassword,
      });

      toast.success(
        response.message || "Password reset successfully! Please sign in with your new password.",
      );
      navigate("/auth/sign-in");
    } catch (error: unknown) {
      toast.error(getApiErrorMessage(error));
    }
  };

  const handleOtpChange = (value: string): void => {
    resetForm.setValue("otp", value);
    if (value.length === OTP_LENGTH) {
      void resetForm.trigger("otp");
    }
  };

  const handleBackToStep1 = (): void => {
    setStep(1);
    resetForm.setValue("otp", "");
  };

  return {
    step,
    submittedEmail,
    emailForm,
    resetForm,
    otpValue,
    onEmailSubmit: emailForm.handleSubmit(handleEmailSubmit),
    onResetSubmit: resetForm.handleSubmit(handleResetSubmit),
    handleResendOtp,
    handleOtpChange,
    handleBackToStep1,
  };
}
