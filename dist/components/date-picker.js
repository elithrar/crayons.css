"use client";
import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useDirection } from "@base-ui/react/direction-provider";
import { Field } from "@base-ui/react/field";
import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, } from "react";
import { useDisabled } from "../form-context.js";
import { cx } from "../shared.js";
import { Button, IconButton } from "./button.js";
import { Icon } from "./icon.js";
import { useCrayon } from "./palette.js";
import { Popover } from "./popover.js";
// Use UTC coordinates for calendar arithmetic only. The local day has no
// time zone, and a day of local wall time can last 23 or 25 hours.
const DAY = 86400000;
const FIRST = Date.parse("0001-01-01");
const LAST = Date.parse("9999-12-31");
function today() {
    const local = new Date();
    return Date.UTC(local.getFullYear(), local.getMonth(), local.getDate());
}
function iso(day) {
    return new Date(day).toISOString().slice(0, 10);
}
function parse(value) {
    if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value))
        return;
    const day = Date.parse(value);
    // Some engines normalize February 30 into March.
    if (day >= FIRST && day <= LAST && iso(day) === value)
        return day;
}
function clamp(day, min, max) {
    return Math.min(max, Math.max(min, day));
}
function shiftMonth(day, delta) {
    const date = new Date(day);
    const wanted = date.getUTCDate();
    date.setUTCMonth(date.getUTCMonth() + delta + 1, 0);
    date.setUTCDate(Math.min(wanted, date.getUTCDate()));
    return date.getTime();
}
function dateLocale(locale) {
    try {
        return Intl.DateTimeFormat.supportedLocalesOf(locale)[0] ?? "en-US";
    }
    catch (error) {
        if (error instanceof RangeError)
            return "en-US";
        throw error;
    }
}
function dateFormat(locale, options) {
    return new Intl.DateTimeFormat(locale, { ...options, calendar: "gregory", timeZone: "UTC" });
}
function formats(locale) {
    // Older engines expose weekInfo as an accessor rather than a method.
    const language = new Intl.Locale(locale);
    const week = language.getWeekInfo?.() ?? language.weekInfo;
    return {
        firstDay: (week?.firstDay ?? 7) % 7,
        heading: dateFormat(locale, { month: "long", year: "numeric" }),
        full: dateFormat(locale, { dateStyle: "full" }),
        weekday: dateFormat(locale, { weekday: "long" }),
        short: dateFormat(locale, { weekday: "narrow" }),
        number: new Intl.NumberFormat(locale),
    };
}
/** A single local date. Clearing submits the empty string, just like a native date input. */
export function DatePicker({ color, label, name, form, disabled: disabledProp, placeholder = "Choose a date", value, defaultValue = "", onValueChange, min: minimum, max: maximum, locale: requestedLocale = "en-US", labels = {}, weekStartsOn, className, dir, lang, "aria-describedby": describedBy, ...props }) {
    const id = useId();
    const input = useRef(null);
    const trigger = useRef(null);
    const dayButton = useRef(null);
    const [localValue, setLocalValue] = useState(defaultValue);
    const [open, setOpen] = useState(false);
    const direction = useDirection();
    const [view, setView] = useState({ cursor: 0, dir: direction });
    const locale = useMemo(() => dateLocale(requestedLocale), [requestedLocale]);
    const display = useMemo(() => dateFormat(locale, { dateStyle: "medium" }), [locale]);
    const min = parse(minimum) ?? FIRST;
    const max = parse(maximum) ?? LAST;
    const disabled = useDisabled(disabledProp) || min > max;
    const parsed = parse(value ?? localValue);
    const selected = parsed !== undefined && parsed >= min && parsed <= max ? parsed : undefined;
    const submitted = selected === undefined ? "" : iso(selected);
    if (disabled && open)
        setOpen(false);
    // Remember each controlled update, even when a parent changes the date
    // and then restores it before the user presses another key.
    else if (open && selected !== view.selected) {
        setView({ ...view, cursor: selected ?? view.cursor, selected });
    }
    // Native forms (even an external one) can reset or cancel a reset.
    useEffect(() => {
        const node = input.current;
        if (!node)
            return;
        function reset(event) {
            if (event.target !== node?.form || event.defaultPrevented)
                return;
            setLocalValue(defaultValue);
            setOpen(false);
        }
        const root = node.getRootNode();
        root.addEventListener("reset", reset);
        return () => root.removeEventListener("reset", reset);
    }, [defaultValue]);
    function changeOpen(next) {
        if (next) {
            if (disabled)
                return;
            setView({
                cursor: selected ?? today(),
                selected,
                dir: trigger.current && getComputedStyle(trigger.current).direction === "rtl" ? "rtl" : "ltr",
            });
        }
        setOpen(next);
    }
    function choose(day) {
        if (!open || disabled || trigger.current?.matches(":disabled"))
            return;
        if (day !== undefined && (day < min || day > max))
            return;
        setOpen(false);
        const next = day === undefined ? "" : iso(day);
        if (next === submitted)
            return;
        if (value === undefined)
            setLocalValue(next);
        onValueChange?.(next);
    }
    return (_jsxs(Field.Root, { ...props, disabled: disabled, name: name, className: cx("cr cr-field cr-date-picker", className), "data-crayon": useCrayon(color), dir: dir ?? (direction === "rtl" ? "rtl" : undefined), lang: lang, children: [_jsx("label", { className: "cr-label", id: id + "-label", htmlFor: id, children: label }), _jsx(Field.Control, { type: "hidden", ref: input, form: form, value: submitted }), _jsxs(Popover.Root, { color: color, open: open && !disabled, onOpenChange: changeOpen, modal: "trap-focus", children: [_jsx(Field.Validity, { children: ({ validity }) => (_jsxs(Popover.Trigger, { id: id, ref: trigger, render: _jsx("button", { type: "button", "aria-labelledby": id + "-label " + id + "-value" }), disabled: disabled, "aria-invalid": (!disabled && validity.valid === false) || undefined, "aria-describedby": validity.valid === false && !disabled ? cx(describedBy, id + "-error") : describedBy, className: "cr cr-input cr-date-trigger", "data-placeholder": selected === undefined || undefined, children: [_jsx(Icon, { name: "calendar" }), _jsx("span", { id: id + "-value", lang: selected === undefined ? lang : locale, children: selected === undefined ? placeholder : display.format(selected) }), _jsx(Icon, { name: "chevron-down" })] })) }), _jsx(Popover.Popup, { "aria-label": label, className: "cr-calendar", initialFocus: dayButton, dir: dir ?? view.dir, lang: lang, children: _jsx(Calendar, { button: dayButton, cursor: clamp(view.cursor, min, max), selected: selected, min: min, max: max, locale: locale, labels: labels, weekStartsOn: weekStartsOn, rtl: (dir ?? view.dir) === "rtl", onMove: (cursor) => setView({ ...view, cursor, selected }), onSelect: choose }) })] }), _jsx(Field.Error, { className: "cr-error", id: id + "-error" })] }));
}
function Calendar({ button, cursor, selected, min, max, locale, labels, weekStartsOn, rtl, onMove, onSelect, }) {
    const title = useId();
    const previous = useRef(cursor);
    const [current, setCurrent] = useState(today);
    const format = useMemo(() => formats(locale), [locale]);
    const firstDay = weekStartsOn ?? format.firstDay;
    const first = cursor - (new Date(cursor).getUTCDate() - 1) * DAY;
    const after = shiftMonth(first, 1);
    const weekIndex = (day) => (new Date(day).getUTCDay() - firstDay + 7) % 7;
    const start = first - weekIndex(first) * DAY;
    const disabled = (day) => day < min || day > max;
    // Only the mounted calendar needs a clock. Account for a local midnight
    // passing while the popup is open, including on a daylight saving boundary.
    useEffect(() => {
        const midnight = new Date().setHours(24, 0, 0, 0);
        const timer = window.setTimeout(() => setCurrent(today()), midnight - Date.now());
        return () => window.clearTimeout(timer);
    }, [current]);
    // Bounds, controlled changes and keyboard navigation can replace the
    // focused button. Only a still-usable month button keeps its own focus.
    useLayoutEffect(() => {
        if (cursor !== previous.current)
            button.current?.focus();
        previous.current = cursor;
    }, [button, cursor]);
    function move(next, focus) {
        const date = clamp(next, min, max);
        if (date === cursor)
            return;
        if (!focus)
            previous.current = date;
        onMove(date);
    }
    function keyDown(event) {
        if (event.altKey || event.ctrlKey || event.metaKey)
            return;
        let next;
        switch (event.key) {
            case "ArrowLeft":
                next = cursor + (rtl ? DAY : -DAY);
                break;
            case "ArrowRight":
                next = cursor + (rtl ? -DAY : DAY);
                break;
            case "ArrowUp":
                next = cursor - 7 * DAY;
                break;
            case "ArrowDown":
                next = cursor + 7 * DAY;
                break;
            case "Home":
                next = cursor - weekIndex(cursor) * DAY;
                break;
            case "End":
                next = cursor + (6 - weekIndex(cursor)) * DAY;
                break;
            case "PageUp":
                next = shiftMonth(cursor, event.shiftKey ? -12 : -1);
                break;
            case "PageDown":
                next = shiftMonth(cursor, event.shiftKey ? 12 : 1);
                break;
            default:
                return;
        }
        event.preventDefault();
        move(next, true);
    }
    function cell(day) {
        if (day < FIRST || day > LAST)
            return (_jsx("td", { "aria-disabled": "true", children: "\u2013" }, day));
        return (_jsx("td", { "aria-selected": day === selected, children: _jsx("button", { type: "button", className: "cr cr-day", "data-adjacent": day < first || day >= after || undefined, disabled: disabled(day), "aria-label": format.full.format(day), "aria-current": day === current ? "date" : undefined, ref: day === cursor ? button : undefined, tabIndex: day === cursor ? 0 : -1, onKeyDown: keyDown, onClick: () => onSelect(day), children: format.number.format(new Date(day).getUTCDate()) }) }, day));
    }
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "cr-calendar-head", children: [_jsx(IconButton, { tabIndex: 0, icon: rtl ? "chevron-right" : "chevron-left", "aria-label": labels.previousMonth ?? "Previous month", size: "sm", disabled: first <= min, onClick: () => move(shiftMonth(cursor, -1), shiftMonth(first, -1) <= min) }), _jsx("h2", { id: title, lang: locale, "aria-live": "polite", "aria-atomic": "true", children: format.heading.format(cursor) }), _jsx(IconButton, { tabIndex: 0, icon: rtl ? "chevron-left" : "chevron-right", "aria-label": labels.nextMonth ?? "Next month", size: "sm", disabled: after > max, onClick: () => move(shiftMonth(cursor, 1), shiftMonth(after, 1) > max) })] }), _jsxs("table", { className: "cr-calendar-grid", role: "grid", "aria-labelledby": title, lang: locale, children: [_jsx("thead", { children: _jsx("tr", { children: Array.from({ length: 7 }, (_, i) => {
                                const day = start + i * DAY;
                                return (_jsx("th", { scope: "col", abbr: format.weekday.format(day), "aria-label": format.weekday.format(day), children: format.short.format(day) }, day));
                            }) }) }), _jsx("tbody", { children: Array.from({ length: 6 }, (_, week) => {
                            const row = start + 7 * week * DAY;
                            return _jsx("tr", { children: Array.from({ length: 7 }, (_, i) => cell(row + i * DAY)) }, row);
                        }) })] }), _jsxs("div", { className: "cr-calendar-actions", children: [_jsx(Button, { tabIndex: 0, size: "sm", variant: "ghost", disabled: selected === undefined, onClick: () => onSelect(), children: labels.clear ?? "Clear" }), _jsx(Button, { tabIndex: 0, size: "sm", disabled: disabled(current), onClick: () => onSelect(today()), children: labels.today ?? "Today" }), _jsx(Popover.Close, { render: _jsx(IconButton, { size: "sm", icon: "close", "aria-label": labels.close ?? "Close calendar" }) })] })] }));
}
