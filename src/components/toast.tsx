"use client";

import { Toast as Base } from "@base-ui/react/toast";
import { Button, IconButton } from "./button.js";
import { useCrayon } from "./palette.js";
import { Scope, type Tint } from "../scope.js";

export type ToastProviderProps = Base.Provider.Props &
  Tint & {
    closeLabel?: string;
  };

function Viewport({ closeLabel, limit }: { closeLabel: string; limit: number }) {
  const { toasts } = Base.useToastManager();
  const color = useCrayon();
  return (
    <Base.Portal>
      <Base.Viewport className="cr cr-toasts">
        {/* Base UI frees a slot on close. In a flex stack the row stays until the fade ends. */}
        {toasts.map((toast, index) => (
          <Base.Root
            key={toast.id}
            toast={index >= limit && !toast.limited ? { ...toast, limited: true } : toast}
            data-crayon={color}
            className="cr cr-popup cr-toast"
          >
            <Base.Content className="cr-toast-copy">
              <Base.Title className="cr-label" />
              <Base.Description />
            </Base.Content>
            {toast.actionProps && <Base.Action render={<Button size="sm" />} />}
            {/* This stack stays expanded, so its close controls are always visible. */}
            <Base.Close
              aria-hidden={false}
              render={<IconButton icon="close" aria-label={closeLabel} size="sm" />}
            />
          </Base.Root>
        ))}
      </Base.Viewport>
    </Base.Portal>
  );
}

function Provider({
  color,
  closeLabel = "Dismiss",
  limit = 3,
  children,
  ...props
}: ToastProviderProps) {
  return (
    <Scope color={color}>
      <Base.Provider {...props} limit={limit}>
        {children}
        <Viewport closeLabel={closeLabel} limit={limit} />
      </Base.Provider>
    </Scope>
  );
}

export const Toast = {
  Provider,
  useToastManager: Base.useToastManager,
  createToastManager: Base.createToastManager,
};
