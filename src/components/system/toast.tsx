"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from "react";

import {
  AnimatedToastStack,
  useAnimatedToastStack,
  type ToastStatus,
} from "@/components/motion/animated-toast-stack";

/** Status de producto. `warning` se mapea a `error` (beUI no trae warning). */
export type ProductToastStatus =
  | ToastStatus
  | "warning";

export type ToastOptions = {
  title: ReactNode;
  description?: ReactNode;
  status?: ProductToastStatus;
  duration?: number;
  dismissible?: boolean;
};

type ToastApi = {
  toast: (options: ToastOptions) => string;
  dismiss: (id: string) => void;
  clear: () => void;
};

const ToastContext = createContext<ToastApi | null>(null);

function mapStatus(status: ProductToastStatus | undefined): ToastStatus {
  if (!status || status === "warning") {
    // warning → error: se documenta en DESIGN.md
    if (status === "warning") return "error";
    return "neutral";
  }
  return status;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const { toasts, showToast, dismissToast, clearToasts } = useAnimatedToastStack({
    defaultDuration: 4200,
  });

  const toast = useCallback(
    (options: ToastOptions) => {
      const persistent = options.status === "warning" || options.status === "error";
      return showToast({
        title: options.title,
        description: options.description,
        status: mapStatus(options.status),
        duration: options.duration ?? (persistent ? 0 : undefined),
        dismissible: options.dismissible,
      });
    },
    [showToast],
  );

  const api = useMemo<ToastApi>(
    () => ({
      toast,
      dismiss: dismissToast,
      clear: clearToasts,
    }),
    [toast, dismissToast, clearToasts],
  );

  return (
    <ToastContext.Provider value={api}>
      {children}
      <AnimatedToastStack
        toasts={toasts}
        onDismiss={dismissToast}
        position="bottom-right"
        fixed
        portal
        maxVisible={3}
        dismissLabel="Cerrar aviso"
        className="bottom-[calc(env(safe-area-inset-bottom)+var(--toast-bottom-offset,1rem))] z-[110]"
        classNames={{
          title: "whitespace-normal wrap-anywhere",
          description: "line-clamp-none wrap-anywhere",
          close: "focus-visible:outline-2 focus-visible:outline-ring",
        }}
      />
    </ToastContext.Provider>
  );
}

/** Publishes a notice for as long as its originating result is present. */
export function ToastNotice({
  title,
  description,
  status = "error",
}: {
  title: string;
  description?: string | null;
  status?: ProductToastStatus;
}) {
  const api = useContext(ToastContext);
  useEffect(() => {
    if (!api) return;
    const id = api.toast({ title, description, status });
    return () => api.dismiss(id);
  }, [api, title, description, status]);
  return null;
}

export function useToast(): ToastApi {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast debe usarse dentro de ToastProvider");
  }
  return ctx;
}
