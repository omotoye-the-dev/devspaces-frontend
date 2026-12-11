import { apiClient } from "@/shared/lib/api/client";
import { ENDPOINTS } from "@/shared/lib/api/endpoints";
import type {
  OAuthCallbackPayload,
  AuthResponse,
  SignUpPayload,
  SignInPayload,
  SignInResponse,
  ForgotPasswordPayload,
  ResetPasswordPayload,
  VerifyAccountPayload,
  ResendOtpPayload,
  LogoutPayload,
  RefreshTokenPayload,
} from "@/features/auth/types/auth.types";
import axios from "axios";

export async function signUp(payload: SignUpPayload): Promise<AuthResponse> {
  const response = await apiClient.post<AuthResponse>(ENDPOINTS.AUTH.SIGN_UP, payload);
  return response.data;
}

export async function signIn(payload: SignInPayload): Promise<SignInResponse> {
  const response = await apiClient.post<SignInResponse>(ENDPOINTS.AUTH.SIGN_IN, payload);
  return response.data;
}

export async function logoutUser(payload: LogoutPayload): Promise<AuthResponse> {
  const response = await apiClient.post<AuthResponse>(ENDPOINTS.AUTH.LOGOUT, payload);
  return response.data;
}

export async function verifyAccount(payload: VerifyAccountPayload): Promise<AuthResponse> {
  const response = await apiClient.post<AuthResponse>(ENDPOINTS.AUTH.VERIFY_ACCOUNT, payload);
  return response.data;
}

export async function resendOtp(payload: ResendOtpPayload): Promise<AuthResponse> {
  const response = await apiClient.post<AuthResponse>(ENDPOINTS.AUTH.RESEND_OTP, payload);
  return response.data;
}

export async function requestPasswordReset(payload: ForgotPasswordPayload): Promise<AuthResponse> {
  const response = await apiClient.post<AuthResponse>(ENDPOINTS.AUTH.FORGOT_PASSWORD, payload);
  return response.data;
}

export async function resetPassword(payload: ResetPasswordPayload): Promise<AuthResponse> {
  const response = await apiClient.post<AuthResponse>(ENDPOINTS.AUTH.RESET_PASSWORD, payload);
  return response.data;
}

export function initiateOAuth(provider: "google" | "github"): void {
  if (provider === "google") {
    window.location.href = ENDPOINTS.AUTH.GOOGLE_INIT;
  } else {
    window.location.href = ENDPOINTS.AUTH.GITHUB_INIT;
  }
}

export async function handleOAuthCallback(
  provider: "google" | "github",
  payload: OAuthCallbackPayload,
): Promise<AuthResponse> {
  const endpoint =
    provider === "google" ? ENDPOINTS.AUTH.GOOGLE_CALLBACK : ENDPOINTS.AUTH.GITHUB_CALLBACK;

  const response = await apiClient.post<AuthResponse>(endpoint, payload);
  return response.data;
}

export async function refreshAccessToken(payload: RefreshTokenPayload): Promise<AuthResponse> {
  const response = await axios.post<AuthResponse>(ENDPOINTS.AUTH.REFRESH_TOKEN, payload, {
    headers: { "Content-Type": "application/json" },
  });
  return response.data;
}
