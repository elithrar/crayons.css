"use client";

import { Dialog as Base } from "@base-ui/react/dialog";
import { AlertDialog as Alert } from "@base-ui/react/alert-dialog";
import { use, type ComponentPropsWithRef, type Ref } from "react";
import { IsModal } from "../modal-context.js";
import { Scope, type Tint } from "../scope.js";
import { cx, part, type Painted } from "../shared.js";
import { Button } from "./button.js";
import { useCrayon } from "./palette.js";

export type DialogProps<Payload = unknown> = Base.Root.Props<Payload> & Tint;
function Root<Payload = unknown>({ color, ...props }: DialogProps<Payload>) {
  return (
    <Scope color={color}>
      <IsModal value={(props.modal ?? true) === true}>
        <Base.Root<Payload> {...props} />
      </IsModal>
    </Scope>
  );
}

function Trigger<Payload = unknown>({
  render = <Button variant="outline" />,
  ...props
}: Base.Trigger.Props<Payload> & { ref?: Ref<HTMLElement> }) {
  return <Base.Trigger<Payload> render={render} {...props} />;
}

export type DialogPopupProps = Painted<ComponentPropsWithRef<typeof Base.Popup>> & {
  container?: Base.Portal.Props["container"];
};

function Popup({ color, className, container, ...props }: DialogPopupProps) {
  const modal = use(IsModal);
  return (
    <Scope color={color}>
      <Base.Portal container={container}>
        {modal && <Base.Backdrop className="cr-backdrop" />}
        <Base.Viewport className="cr-viewport" data-modal={modal}>
          <Base.Popup
            className={part("cr cr-popup cr-dialog", className)}
            data-crayon={useCrayon(color)}
            {...props}
          />
        </Base.Viewport>
      </Base.Portal>
    </Scope>
  );
}

function Title(props: ComponentPropsWithRef<typeof Base.Title>) {
  return <Base.Title {...props} className={part("cr-popup-title", props.className)} />;
}
function Description(props: ComponentPropsWithRef<typeof Base.Description>) {
  return <Base.Description {...props} className={part("cr-popup-description", props.className)} />;
}
function Close({
  render = <Button variant="outline" />,
  ...props
}: ComponentPropsWithRef<typeof Base.Close>) {
  return <Base.Close render={render} {...props} />;
}
function Actions({ className, ...props }: ComponentPropsWithRef<"div">) {
  return <div className={cx("cr cr-actions", className)} {...props} />;
}

export const Dialog = { Root, Trigger, Popup, Title, Description, Actions, Close };

export type AlertDialogProps<Payload = unknown> = Alert.Root.Props<Payload> & Tint;
function AlertRoot<Payload = unknown>({ color, ...props }: AlertDialogProps<Payload>) {
  return (
    <Scope color={color}>
      <IsModal value>
        <Alert.Root<Payload> {...props} />
      </IsModal>
    </Scope>
  );
}
function AlertTrigger<Payload = unknown>({
  render = <Button variant="outline" />,
  ...props
}: Alert.Trigger.Props<Payload> & { ref?: Ref<HTMLElement> }) {
  return <Alert.Trigger<Payload> render={render} {...props} />;
}

export const AlertDialog = {
  Root: AlertRoot,
  Trigger: AlertTrigger,
  Popup,
  Title,
  Description,
  Actions,
  Close,
};
