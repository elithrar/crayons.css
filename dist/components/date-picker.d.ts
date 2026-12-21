import { type TextDirection } from "@base-ui/react/direction-provider";
import { type ComponentPropsWithRef } from "react";
import { type Painted } from "../shared.js";
export type DatePickerLabels = {
    previousMonth?: string;
    nextMonth?: string;
    today?: string;
    clear?: string;
    close?: string;
};
export type DatePickerProps = Omit<Painted<ComponentPropsWithRef<"div">>, "children" | "defaultValue" | "dir" | "onChange"> & {
    label: string;
    placeholder?: string;
    /** A local Gregorian date in YYYY-MM-DD format, or "" for no selection.
     * Invalid dates and dates outside the supplied bounds leave the control empty. */
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    /** Inclusive dates, in the same format as value. Invalid bounds are ignored. */
    min?: string;
    max?: string;
    name?: string;
    /** ID of an external form, as on a native input. */
    form?: string;
    disabled?: boolean;
    dir?: TextDirection;
    /** Locale for dates, numbers and weekday names. Defaults to en-US. */
    locale?: string;
    /** Defaults to the locale's first weekday, or Sunday if unavailable. */
    weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
    labels?: DatePickerLabels;
};
/** A single local date. Clearing submits the empty string, just like a native date input. */
export declare function DatePicker({ color, label, name, form, disabled: disabledProp, placeholder, value, defaultValue, onValueChange, min: minimum, max: maximum, locale: requestedLocale, labels, weekStartsOn, className, dir, lang, "aria-describedby": describedBy, ...props }: DatePickerProps): import("react").JSX.Element;
