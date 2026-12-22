import type { ComponentPropsWithRef, ReactNode } from "react";
import { Progress as BaseProgress } from "@base-ui/react/progress";
import { Meter as BaseMeter } from "@base-ui/react/meter";
import { type Painted, type SketchProps } from "../shared.js";
import { type HeadingProps } from "./content.js";
import { type IconName, type StickerName } from "./icon.js";
declare const tones: {
    readonly info: {
        readonly color: "blue";
        readonly icon: "info";
    };
    readonly success: {
        readonly color: "green";
        readonly icon: "check";
    };
    readonly warning: {
        readonly color: "yellow";
        readonly icon: "warning";
    };
    readonly error: {
        readonly color: "red";
        readonly icon: "warning";
    };
};
export type CalloutProps = Omit<Painted<ComponentPropsWithRef<"aside">>, "title"> & {
    tone?: keyof typeof tones;
    title?: ReactNode;
};
export declare function Callout({ title, children, tone, color, className, ...props }: CalloutProps): import("react").JSX.Element;
type Gauge = SketchProps & {
    label?: ReactNode;
    showValue?: boolean;
};
export type ProgressProps = Omit<Painted<ComponentPropsWithRef<typeof BaseProgress.Root>>, "children"> & Gauge;
export declare function Progress({ color, className, label, showValue, sketchIn, ...props }: ProgressProps): import("react").JSX.Element;
export type MeterProps = Omit<Painted<ComponentPropsWithRef<typeof BaseMeter.Root>>, "children"> & Gauge;
export declare function Meter({ color, className, label, showValue, sketchIn, ...props }: MeterProps): import("react").JSX.Element;
export type SpinnerProps = Omit<Painted<ComponentPropsWithRef<"span">>, "children"> & {
    label?: string;
};
export declare function Spinner({ color, className, label, ...props }: SpinnerProps): import("react").JSX.Element;
export type SkeletonProps = Omit<Painted<ComponentPropsWithRef<"span">>, "children">;
export declare function Skeleton({ color, className, ...props }: SkeletonProps): import("react").JSX.Element;
export type BannerProps = Omit<Painted<ComponentPropsWithRef<"div">>, "title"> & {
    title?: ReactNode;
    tone?: keyof typeof tones;
    icon?: IconName | false;
    action?: ReactNode;
    /** Supply this handler to show the close button. The parent owns visibility. */
    onDismiss?: () => void;
    dismissLabel?: string;
};
export declare function Banner({ title, tone, color, icon, action, onDismiss, dismissLabel, children, className, ...props }: BannerProps): import("react").JSX.Element;
export type EmptyProps = Omit<Painted<ComponentPropsWithRef<"div">>, "title"> & {
    title: ReactNode;
    level?: HeadingProps["level"];
    sticker?: StickerName | false;
    action?: ReactNode;
};
export declare function Empty({ title, level, sticker, children, action, className, color, ...props }: EmptyProps): import("react").JSX.Element;
export {};
