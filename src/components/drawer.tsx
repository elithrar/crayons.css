"use client";

import { Drawer as Base } from "@base-ui/react/drawer";
import { use, type ComponentPropsWithRef } from "react";
import { IsModal } from "../modal-context.js";
import { Scope, type Tint } from "../scope.js";
import { part, type Painted } from "../shared.js";
import { Dialog } from "./dialog.js";
import { useCrayon } from "./palette.js";

const swipes = { bottom: "down", top: "up", left: "left", right: "right" } as const;
export type DrawerSide = keyof typeof swipes;
export type DrawerProps<Payload = unknown> = Omit<
  Base.Root.Props<Payload>,
  | "swipeDirection"
  | "snapPoint"
  | "defaultSnapPoint"
  | "onSnapPointChange"
  | "snapPoints"
  | "snapToSequentialPoints"
> &
  Tint & {
    /** Physical edge of the window. Drag the grip toward this edge to close. */
    side?: DrawerSide;
  };

function Root<Payload = unknown>({ color, side = "bottom", ...props }: DrawerProps<Payload>) {
  return (
    <Scope color={color}>
      <IsModal value={(props.modal ?? true) === true}>
        <Base.Root<Payload> {...props} swipeDirection={swipes[side]} />
      </IsModal>
    </Scope>
  );
}

export type DrawerPopupProps = Painted<ComponentPropsWithRef<typeof Base.Popup>> & {
  container?: Base.Portal.Props["container"];
};

function Popup({ color, className, container, children, ...props }: DrawerPopupProps) {
  const modal = use(IsModal);
  return (
    <Scope color={color}>
      <Base.Portal container={container}>
        {modal && <Base.Backdrop className="cr-backdrop cr-drawer-backdrop" />}
        <Base.Viewport className="cr-drawer-viewport" data-modal={modal}>
          <Base.Popup
            {...props}
            className={part("cr cr-popup cr-drawer", className)}
            data-crayon={useCrayon(color)}
          >
            <span className="cr-drawer-grip" aria-hidden="true" />
            <Base.Content className="cr-drawer-content">{children}</Base.Content>
          </Base.Popup>
        </Base.Viewport>
      </Base.Portal>
    </Scope>
  );
}

// Base UI shares these dialog parts, including the title and description IDs.
export const Drawer = { ...Dialog, Root, Popup };
