import { createContext, useContext, useCallback } from "react";
import type { ConfirmDialogContextValue, ConfirmOptions } from "@/shared/types/confirm.types";

export const ConfirmDialogContext = createContext<ConfirmDialogContextValue | null>(null);

let globalRequestConfirm: ((options: ConfirmOptions) => Promise<boolean>) | null = null;

export function setGlobalConfirmDispatcher(
  dispatch: (options: ConfirmOptions) => Promise<boolean>,
): () => void {
  globalRequestConfirm = dispatch;
  return () => {
    globalRequestConfirm = null;
  };
}

export function useConfirmDialog(): {
  confirm: (options: ConfirmOptions) => Promise<boolean>;
} {
  const context = useContext(ConfirmDialogContext);

  const confirm = useCallback(
    (options: ConfirmOptions): Promise<boolean> => {
      if (context) {
        return context.requestConfirm(options);
      }
      if (globalRequestConfirm) {
        return globalRequestConfirm(options);
      }
      return Promise.resolve(false);
    },
    [context],
  );

  return { confirm };
}

export function confirmDialog(options: ConfirmOptions): Promise<boolean> {
  if (globalRequestConfirm) {
    return globalRequestConfirm(options);
  }
  return Promise.resolve(false);
}
