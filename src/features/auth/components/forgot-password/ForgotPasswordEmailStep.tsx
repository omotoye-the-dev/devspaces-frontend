import type { FormEventHandler, JSX } from "react";
import type { UseFormReturn } from "react-hook-form";
import { Link } from "react-router-dom";
import { FaRegEnvelope, FaArrowLeft } from "react-icons/fa";
import { FormInput, Button } from "@/shared/ui";
import type { EmailStepFormData } from "@/features/auth/schemas/authSchemas";

interface ForgotPasswordEmailStepProps {
  form: UseFormReturn<EmailStepFormData>;
  onSubmit: FormEventHandler<HTMLFormElement>;
}

export function ForgotPasswordEmailStep({
  form,
  onSubmit,
}: ForgotPasswordEmailStepProps): JSX.Element {
  const {
    register,
    formState: { errors, isSubmitting },
  } = form;

  return (
    <form onSubmit={onSubmit} className="flex flex-col w-full gap-3 pt-1">
      <FormInput
        label="Email address"
        type="email"
        inputSize="md"
        leftIcon={<FaRegEnvelope className="text-text/40" />}
        placeholder="you@example.com"
        {...register("email")}
        errorMessage={errors.email?.message}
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
        Send Reset Code
      </Button>

      <div className="pt-2 text-center">
        <Link
          to="/auth/sign-in"
          className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-primary hover:underline transition-colors"
        >
          <FaArrowLeft className="w-3 h-3" />
          <span>Back to Sign In</span>
        </Link>
      </div>
    </form>
  );
}
