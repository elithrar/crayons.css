"use client";

import type { ComponentPropsWithRef, ReactNode } from "react";
import { Progress as BaseProgress } from "@base-ui/react/progress";
import { Meter as BaseMeter } from "@base-ui/react/meter";
import { cx, part, type Painted, type SketchProps } from "../shared.js";
import { Scope } from "../scope.js";
import { TrackFill } from "../track-fill.js";
import { IconButton } from "./button.js";
import { Heading, Highlight, type HeadingProps } from "./content.js";
import { Icon, Sticker, type IconName, type StickerName } from "./icon.js";
import { useCrayon } from "./palette.js";

const tones = {
  info: { color: "blue", icon: "info" },
  success: { color: "green", icon: "check" },
  warning: { color: "yellow", icon: "warning" },
  error: { color: "red", icon: "warning" },
} as const;
export type CalloutProps = Omit<Painted<ComponentPropsWithRef<"aside">>, "title"> & {
  tone?: keyof typeof tones;
  title?: ReactNode;
};
export function Callout({
  title,
  children,
  tone = "info",
  color,
  className,
  ...props
}: CalloutProps) {
  const crayon = color ?? tones[tone].color;
  return (
    <Scope color={crayon}>
      <aside className={cx("cr cr-callout", className)} data-crayon={crayon} {...props}>
        <Icon name={tones[tone].icon} />
        <div>
          {title && <strong className="cr-label">{title}</strong>}
          {children}
        </div>
      </aside>
    </Scope>
  );
}

type Gauge = SketchProps & { label?: ReactNode; showValue?: boolean };
export type ProgressProps = Omit<
  Painted<ComponentPropsWithRef<typeof BaseProgress.Root>>,
  "children"
> &
  Gauge;
export function Progress({
  color,
  className,
  label,
  showValue,
  sketchIn,
  ...props
}: ProgressProps) {
  return (
    <BaseProgress.Root
      data-crayon={useCrayon(color)}
      className={part("cr cr-gauge", className)}
      {...props}
    >
      <div className="cr-gauge-meta">
        {label != null && <BaseProgress.Label className="cr-label">{label}</BaseProgress.Label>}
        {showValue && props.value != null && <BaseProgress.Value className="cr-gauge-value" />}
      </div>
      <BaseProgress.Track className="cr-gauge-track">
        <BaseProgress.Indicator
          className="cr-gauge-fill"
          render={<TrackFill sketchIn={sketchIn} />}
        />
      </BaseProgress.Track>
    </BaseProgress.Root>
  );
}

export type MeterProps = Omit<Painted<ComponentPropsWithRef<typeof BaseMeter.Root>>, "children"> &
  Gauge;
export function Meter({ color, className, label, showValue, sketchIn, ...props }: MeterProps) {
  return (
    <BaseMeter.Root
      data-crayon={useCrayon(color)}
      className={part("cr cr-gauge cr-meter", className)}
      {...props}
    >
      <div className="cr-gauge-meta">
        {label != null && <BaseMeter.Label className="cr-label">{label}</BaseMeter.Label>}
        {showValue && <BaseMeter.Value className="cr-gauge-value" />}
      </div>
      <BaseMeter.Track className="cr-gauge-track">
        <BaseMeter.Indicator className="cr-gauge-fill" render={<TrackFill sketchIn={sketchIn} />} />
      </BaseMeter.Track>
    </BaseMeter.Root>
  );
}

export type SpinnerProps = Omit<Painted<ComponentPropsWithRef<"span">>, "children"> & {
  label?: string;
};
export function Spinner({ color, className, label = "Loading", ...props }: SpinnerProps) {
  return (
    <span
      role="status"
      className={cx("cr cr-spinner", className)}
      data-crayon={useCrayon(color)}
      {...props}
    >
      <Icon name="loading" className="cr-spin" />
      <span className="cr-sr-only">{label}</span>
    </span>
  );
}

export type SkeletonProps = Omit<Painted<ComponentPropsWithRef<"span">>, "children">;
export function Skeleton({ color, className, ...props }: SkeletonProps) {
  return (
    <span
      aria-hidden="true"
      className={cx("cr cr-skeleton", className)}
      data-crayon={useCrayon(color)}
      {...props}
    />
  );
}

export type BannerProps = Omit<Painted<ComponentPropsWithRef<"div">>, "title"> & {
  title?: ReactNode;
  tone?: keyof typeof tones;
  icon?: IconName | false;
  action?: ReactNode;
  /** Supply this handler to show the close button. The parent owns visibility. */
  onDismiss?: () => void;
  dismissLabel?: string;
};

export function Banner({
  title,
  tone = "info",
  color,
  icon = tones[tone].icon,
  action,
  onDismiss,
  dismissLabel = "Dismiss",
  children,
  className,
  ...props
}: BannerProps) {
  const crayon = color ?? tones[tone].color;
  return (
    <Scope color={crayon}>
      <div className={cx("cr cr-banner", className)} data-crayon={crayon} {...props}>
        <div className="cr-banner-content">
          {icon && <Icon name={icon} />}
          <div>
            {title && <strong className="cr-label">{title}</strong>}
            {children}
          </div>
        </div>
        {action && <div className="cr-banner-action">{action}</div>}
        {onDismiss && (
          <IconButton icon="close" size="sm" aria-label={dismissLabel} onClick={onDismiss} />
        )}
      </div>
    </Scope>
  );
}

export type EmptyProps = Omit<Painted<ComponentPropsWithRef<"div">>, "title"> & {
  title: ReactNode;
  level?: HeadingProps["level"];
  sticker?: StickerName | false;
  action?: ReactNode;
};

export function Empty({
  title,
  level = 2,
  sticker = "planet",
  children,
  action,
  className,
  color,
  ...props
}: EmptyProps) {
  return (
    <Scope color={color}>
      <div className={cx("cr cr-empty", className)} data-crayon={useCrayon(color)} {...props}>
        {sticker && <Sticker name={sticker} size="4.8rem" />}
        <Heading level={level}>
          <Highlight>{title}</Highlight>
        </Heading>
        {children && <div>{children}</div>}
        {action}
      </div>
    </Scope>
  );
}
