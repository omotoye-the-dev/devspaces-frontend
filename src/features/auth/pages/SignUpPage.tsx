import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FaRegUser, FaRegEnvelope, FaGithub } from "react-icons/fa";
import { IoLockClosedOutline } from "react-icons/io5";
import { FcGoogle } from "react-icons/fc";

import { FormInput, Button } from "@/shared/ui";
import { toast } from "@/shared/hooks/useToast";
import { initiateOAuth, signUp } from "@/features/auth/api/auth.api";
import { getApiErrorMessage } from "@/shared/lib/utils/apiError";
import { signUpSchema, type SignUpFormData } from "@/features/auth/schemas/authSchemas";

export default function SignUpPage() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const onSubmit = async (data: SignUpFormData) => {
    const userEmail = data.email.trim();
    try {
      const response = await signUp({
        firstName: data.firstName.trim(),
        lastName: data.lastName.trim(),
        username: data.username.trim(),
        email: userEmail,
        password: data.password,
        confirmPassword: data.confirmPassword,
      });

      if (response && response.isSuccess === false) {
        toast.error(response.message || "Failed to create account. Please try again.");
        return;
      }

      toast.success(
        response?.message ||
          "Account created successfully! Please enter the 6-digit OTP code sent to your email.",
      );
      reset();
      navigate("/auth/verify-account", { state: { email: userEmail } });
    } catch (error: unknown) {
      toast.error(getApiErrorMessage(error));
    }
  };

  return (
    <div className="shadow-xl sm:shadow-2xl rounded-lg flex flex-col gap-2.5 p-4 sm:p-6 items-center w-full max-w-md bg-white border border-border my-auto">
      <div className="lg:hidden flex items-center justify-center gap-1.5 pb-0.5">
        <span className="font-mono font-bold text-primary text-base leading-none">&lt;/&gt;</span>
        <span className="font-bold text-lg text-text tracking-tight">DevSpace</span>
      </div>

      <div className="text-center space-y-0.5 w-full">
        <h1 className="text-text font-bold leading-tight font-inter text-xl sm:text-2xl tracking-tight">
          Let's get you started
        </h1>
        <p className="text-text/50 text-xs sm:text-sm">Enter your details to create an account</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col w-full gap-3 pt-1">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-start">
          <FormInput
            label="First Name"
            inputSize="md"
            leftIcon={<FaRegUser className="text-text/40" />}
            placeholder="John"
            {...register("firstName")}
            errorMessage={errors.firstName?.message}
            required
          />
          <FormInput
            label="Last Name"
            inputSize="md"
            leftIcon={<FaRegUser className="text-text/40" />}
            placeholder="Doe"
            {...register("lastName")}
            errorMessage={errors.lastName?.message}
            required
          />
        </div>

        <FormInput
          label="Username"
          inputSize="md"
          leftIcon={<FaRegUser className="text-text/40" />}
          placeholder="johndoe"
          {...register("username")}
          errorMessage={errors.username?.message}
          required
        />

        <FormInput
          label="Email"
          type="email"
          inputSize="md"
          leftIcon={<FaRegEnvelope className="text-text/40" />}
          placeholder="you@example.com"
          {...register("email")}
          errorMessage={errors.email?.message}
          required
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-start">
          <FormInput
            label="Password"
            type="password"
            inputSize="md"
            leftIcon={<IoLockClosedOutline className="text-text/40" />}
            placeholder="••••••••"
            showPasswordRequirements
            {...register("password")}
            errorMessage={errors.password?.message}
            required
          />
          <FormInput
            label="Confirm Password"
            type="password"
            inputSize="md"
            leftIcon={<IoLockClosedOutline className="text-text/40" />}
            placeholder="••••••••"
            {...register("confirmPassword")}
            errorMessage={errors.confirmPassword?.message}
            required
          />
        </div>

        <Button
          type="submit"
          variant="primary"
          fullWidth
          isLoading={isSubmitting}
          size="md"
          className="mt-1 font-semibold"
        >
          Create Account
        </Button>
      </form>

      <div className="w-full flex items-center gap-2">
        <hr className="border-border flex-1" />
        <span className="text-text/50 text-xs">or continue with</span>
        <hr className="border-border flex-1" />
      </div>

      <div className="flex gap-2 justify-center items-center w-full">
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={() => initiateOAuth("github")}
          leftIcon={<FaGithub className="w-3.5 h-3.5 text-text" />}
        >
          GitHub
        </Button>
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={() => initiateOAuth("google")}
          leftIcon={<FcGoogle className="w-3.5 h-3.5" />}
        >
          Google
        </Button>
      </div>

      <div className="text-center text-xs text-text/70">
        Already have an account?{" "}
        <Link
          to="/auth/sign-in"
          className="text-primary font-semibold hover:underline transition-colors"
        >
          Sign In
        </Link>
      </div>

      <p className="text-text/50 text-[11px] text-center leading-tight">
        By continuing, you agree to DevSpace's{" "}
        <span className="text-primary hover:underline cursor-pointer">terms of service</span> and{" "}
        <span className="text-primary hover:underline cursor-pointer">privacy policy</span>
      </p>
    </div>
  );
}
