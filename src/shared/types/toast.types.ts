import type { ReactNode } from "react";

export type ToastVariant = "success" | "error" | "warning" | "info";

export type ToastPosition =
  "top-right" | "top-left" | "bottom-right" | "bottom-left" | "top-center" | "bottom-center";

export interface ToastAction {
  label: string;
  onClick: () => void;
}

export interface ToastOptions {
  id?: string;
  title?: ReactNode;
  description?: ReactNode;
  variant?: ToastVariant;
  duration?: number; // Duration in ms, 0 means do not auto-dismiss
  action?: ToastAction;
  onDismiss?: () => void;
}

export interface ToastItem extends Required<Pick<ToastOptions, "id">> {
  title?: ReactNode;
  description?: ReactNode;
  variant: ToastVariant;
  duration: number;
  action?: ToastAction;
  onDismiss?: () => void;
  createdAt: number;
}

export interface ToastContextValue {
  toasts: ToastItem[];
  addToast: (options: ToastOptions) => string;
  dismissToast: (id: string) => void;
  clearAll: () => void;
}
