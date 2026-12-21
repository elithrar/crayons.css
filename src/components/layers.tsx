"use client";

import { useId, type ReactNode } from "react";
import { cx, part } from "../shared.js";
import { Card, type CardProps } from "./content.js";
import { Dialog, type DialogPopupProps } from "./dialog.js";
import { IconButton } from "./button.js";

export type LayerCardProps = CardProps & {
  header: ReactNode;
  footer?: ReactNode;
};

/** A paper insert on a second, colored sheet. */
export function LayerCard({ header, children, footer, className, ...props }: LayerCardProps) {
  return (
    <Card className={cx("cr-layer", className)} {...props}>
      <div className="cr-layer-heading">{header}</div>
      <Card className="cr-layer-body">{children}</Card>
      {footer && <div className="cr-layer-footer">{footer}</div>}
    </Card>
  );
}

export type LayerDialogPopupProps = Omit<DialogPopupProps, "title" | "children"> & {
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  actions?: ReactNode;
  closeLabel?: string;
};

function Popup({
  title,
  children,
  description,
  actions,
  closeLabel = "Close",
  className,
  ...props
}: LayerDialogPopupProps) {
  const titleId = useId();
  return (
    <Dialog.Popup className={part("cr-layer cr-layer-dialog", className)} {...props}>
      <div className="cr-layer-heading">
        <div>
          <Dialog.Title id={titleId}>{title}</Dialog.Title>
          {description && <Dialog.Description>{description}</Dialog.Description>}
        </div>
        <Dialog.Close render={<IconButton icon="close" aria-label={closeLabel} />} />
      </div>
      <Card className="cr-layer-body" role="region" aria-labelledby={titleId} tabIndex={0}>
        {children}
      </Card>
      {actions && <Dialog.Actions className="cr-layer-footer">{actions}</Dialog.Actions>}
    </Dialog.Popup>
  );
}

export const LayerDialog = {
  Root: Dialog.Root,
  Trigger: Dialog.Trigger,
  Popup,
  Close: Dialog.Close,
};
