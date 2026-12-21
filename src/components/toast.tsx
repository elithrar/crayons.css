"use client";

import { Toast as Base } from "@base-ui/react/toast";
import { Button, IconButton } from "./button.js";
import { useCrayon } from "./palette.js";
import { Scope, type Tint } from "../scope.js";

export type ToastProviderProps = Base.Provider.Props &
  Tint & {
    closeLabel?: string;
  };

function Viewport({ closeLabel }: { closeLabel: string }) {
  const { toasts } = Base.useToastManager();
  const color = useCrayon();
  return (
    <Base.Portal>
      <Base.Viewport className="cr cr-toasts">
        {toasts.map((toast) => (
          <Base.Root
            key={toast.id}
            toast={toast}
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

function Provider({ color, closeLabel = "Dismiss", children, ...props }: ToastProviderProps) {
  return (
    <Scope color={color}>
      <Base.Provider {...props}>
        {children}
        <Viewport closeLabel={closeLabel} />
      </Base.Provider>
    </Scope>
  );
}

export const Toast = {
  Provider,
  useToastManager: Base.useToastManager,
  createToastManager: Base.createToastManager,
};
