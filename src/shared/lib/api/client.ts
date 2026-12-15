import axios from "axios";
import { API_BASE_URL } from "./endpoints";
import { getApiErrorMessage } from "@/shared/lib/utils/apiError";
import { useAuthStore } from "@/store";
import { toast } from "@/shared/hooks/useToast";
import { STORAGE_KEYS, storage } from "@/shared/lib/storage";
import type { CustomAxiosRequestConfig } from "@/shared/types/api.types";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const token = storage.get(STORAGE_KEYS.token);
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}> = [];

const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach((promise) => {
    if (error) {
      promise.reject(error);
    } else if (token) {
      promise.resolve(token);
    }
  });
  failedQueue = [];
};

apiClient.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (!axios.isAxiosError(error) || !error.response) {
      return Promise.reject(error);
    }

    const originalRequest = error.config as CustomAxiosRequestConfig | undefined;

    if (error.response.status === 401 && originalRequest && !originalRequest._retry) {
      // Guests have no session to expire: let the caller handle the 401 instead of
      // showing "Session expired" and bouncing them to the sign-in page.
      if (!storage.get(STORAGE_KEYS.token)) {
        return Promise.reject(error);
      }

      const refreshToken = storage.get(STORAGE_KEYS.refreshToken);

      if (!refreshToken) {
        useAuthStore.getState().logout();
        toast.error("Session expired. Please sign in again.");
        if (typeof window !== "undefined" && !window.location.pathname.startsWith("/auth")) {
          window.location.href = "/auth/sign-in";
        }
        return Promise.reject(error);
      }

      if (isRefreshing) {
        return new Promise<string>((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((newToken) => {
            if (originalRequest.headers) {
              originalRequest.headers.Authorization = `Bearer ${newToken}`;
            }
            return apiClient(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const response = await axios.post<{
          accessToken?: string;
          token?: string;
          refreshToken?: string;
        }>(`${API_BASE_URL}/api/Auth/refresh-token`, { refreshToken });

        const newAccessToken = response.data.accessToken || response.data.token;
        const newRefreshToken = response.data.refreshToken;

        if (!newAccessToken) {
          throw new Error("No access token received from refresh endpoint");
        }

        useAuthStore.getState().setTokens(newAccessToken, newRefreshToken);

        apiClient.defaults.headers.common.Authorization = `Bearer ${newAccessToken}`;
        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        }

        processQueue(null, newAccessToken);

        return apiClient(originalRequest);
      } catch (refreshError: unknown) {
        processQueue(refreshError, null);
        useAuthStore.getState().logout();
        toast.error("Session expired. Please sign in again.");

        if (typeof window !== "undefined" && !window.location.pathname.startsWith("/auth")) {
          window.location.href = "/auth/sign-in";
        }

        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    const extractedMessage = getApiErrorMessage(error);
    if (extractedMessage) {
      error.message = extractedMessage;
    }

    return Promise.reject(error);
  },
);
