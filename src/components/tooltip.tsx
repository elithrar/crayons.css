"use client";

import { Tooltip as Base } from "@base-ui/react/tooltip";
import {
  cloneElement,
  useId,
  useState,
  type ReactNode,
  type ReactElement,
  type AriaAttributes,
} from "react";
import { cx } from "../shared.js";
import type { Tint } from "../scope.js";
import { useCrayon } from "./palette.js";

export type TooltipProps = Omit<Base.Root.Props, "children"> &
  Tint & {
    /** A single focusable element that accepts a ref. */
    children: ReactElement<AriaAttributes>;
    content: ReactNode;
    delay?: number;
    side?: Base.Positioner.Props["side"];
    className?: string;
  };

export function Tooltip({
  content,
  children,
  color,
  className,
  side = "top",
  delay = 350,
  ...props
}: TooltipProps) {
  const id = useId();
  const [visible, setVisible] = useState(props.defaultOpen ?? false);
  const description = [children.props["aria-describedby"], id].filter(Boolean).join(" ");
  return (
    <Base.Root
      {...props}
      onOpenChange={(open, details) => {
        props.onOpenChange?.(open, details);
        if (!details.isCanceled && props.open === undefined) setVisible(open);
      }}
    >
      <Base.Trigger
        delay={delay}
        render={
          (props.open ?? visible)
            ? cloneElement(children, { "aria-describedby": description })
            : children
        }
      />
      <Base.Portal>
        <Base.Positioner side={side} sideOffset={8} className="cr-positioner">
          <Base.Popup
            id={id}
            role="tooltip"
            data-crayon={useCrayon(color)}
            className={cx("cr cr-popup cr-tooltip", className)}
          >
            {content}
          </Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  );
}
