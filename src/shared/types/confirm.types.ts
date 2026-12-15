import type { ReactNode } from "react";

export type ConfirmVariant = "default" | "danger";

export interface ConfirmOptions {
  title?: ReactNode;
  description?: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: ConfirmVariant;
}

export interface ConfirmRequest extends ConfirmOptions {
  id: string;
  resolve: (confirmed: boolean) => void;
}

export interface ConfirmDialogContextValue {
  request: ConfirmRequest | null;
  requestConfirm: (options: ConfirmOptions) => Promise<boolean>;
  resolveRequest: (confirmed: boolean) => void;
}
