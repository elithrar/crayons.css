"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Collapsible } from "@base-ui/react/collapsible";
import { useDirection } from "@base-ui/react/direction-provider";
import { Children, createContext, useCallback, useContext, useId, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, } from "react";
import { Scope } from "../scope.js";
import { cx } from "../shared.js";
import { IconButton } from "./button.js";
import { Drawer } from "./drawer.js";
import { Icon } from "./icon.js";
import { useCrayon } from "./palette.js";
const CloseDrawer = createContext(undefined);
function currentLink(nav) {
    const link = nav?.querySelector('a[aria-current="page"]');
    return link && !link.closest("[hidden]") ? link : undefined;
}
function useCompact(query, id, toggle) {
    const restore = useRef(false);
    const media = useMemo(() => query && typeof window !== "undefined" && window.matchMedia ? window.matchMedia(query) : null, [query]);
    const subscribe = useCallback((notify) => {
        function change() {
            const nav = document.getElementById(id);
            const focus = document.activeElement;
            restore.current =
                focus?.id === toggle ||
                    Boolean((nav?.closest(".cr-sidebar-drawer") ?? nav)?.contains(focus));
            notify();
        }
        media?.addEventListener("change", change);
        return () => media?.removeEventListener("change", change);
    }, [media, id, toggle]);
    // Keep all links available in server-rendered HTML and on first hydration.
    const compact = useSyncExternalStore(subscribe, () => media?.matches ?? false, () => false);
    // Resizing replaces the old controls. Keep keyboard users in the navigation
    // if it had focus, leaving the rest of the document alone.
    useLayoutEffect(() => {
        if (!restore.current)
            return;
        restore.current = false;
        const target = document.getElementById(compact ? toggle : id);
        (currentLink(target) ?? target)?.focus();
    }, [compact, id, toggle]);
    return compact;
}
function Root({ label, mobile = "inline", mobileQuery = "(max-width: 48rem)", side, closeLabel = "Close menu", dir, lang, color, className, children, ...props }) {
    const generated = useId();
    const id = props.id ?? generated;
    const toggle = generated + "-toggle";
    const compact = useCompact(mobile === "drawer" ? mobileQuery : undefined, id, toggle);
    const direction = useDirection();
    const localDir = dir ?? (direction === "rtl" ? direction : undefined);
    const [portalDir, setPortalDir] = useState(direction);
    const writing = localDir ?? portalDir;
    const [open, setOpen] = useState(false);
    if (!compact && open)
        setOpen(false);
    const nav = (_jsx("nav", { tabIndex: -1, ...props, id: id, "aria-label": label, className: cx("cr cr-sidebar", className), "data-crayon": useCrayon(color), dir: localDir, lang: lang, children: children }));
    if (!compact)
        return _jsx(Scope, { color: color, children: nav });
    return (_jsxs(Drawer.Root, { color: color, open: open, onOpenChange: (next) => {
            if (next && !localDir) {
                const trigger = document.getElementById(toggle);
                setPortalDir(trigger && getComputedStyle(trigger).direction === "rtl" ? "rtl" : "ltr");
            }
            setOpen(next);
        }, side: side ?? (writing === "rtl" ? "right" : "left"), children: [_jsxs(Drawer.Trigger, { id: toggle, className: "cr-sidebar-toggle", dir: localDir, lang: lang, children: [_jsx(Icon, { name: "menu" }), _jsx("span", { children: label })] }), _jsxs(Drawer.Popup, { className: "cr-sidebar-drawer", dir: writing, lang: lang, initialFocus: () => currentLink(document.getElementById(id)) ?? true, children: [_jsxs("div", { className: "cr-sidebar-header", children: [_jsx(Drawer.Title, { children: label }), _jsx(Drawer.Close, { render: _jsx(IconButton, { icon: "close", "aria-label": closeLabel }) })] }), _jsx(CloseDrawer, { value: () => setOpen(false), children: nav })] })] }));
}
function items(children) {
    return Children.map(children, (child) => child != null && _jsx("li", { children: child }));
}
function Group({ label, collapsible, defaultOpen = true, open, onOpenChange, listRef, color, children, className, ...props }) {
    const title = useId();
    const list = (_jsx("ul", { className: "cr-sidebar-list", ref: listRef, "aria-labelledby": title, children: items(children) }));
    const groupProps = {
        ...props,
        className: cx("cr cr-sidebar-group", className),
        "data-crayon": useCrayon(color),
    };
    return (_jsx(Scope, { color: color, children: collapsible ? (_jsxs(Collapsible.Root, { ...groupProps, defaultOpen: defaultOpen, open: open, onOpenChange: onOpenChange, children: [_jsxs(Collapsible.Trigger, { id: title, className: "cr cr-sidebar-label", children: [label, _jsx(Icon, { name: "chevron-down" })] }), _jsx(Collapsible.Panel, { keepMounted: true, children: list })] })) : (_jsxs("div", { ...groupProps, children: [_jsx("div", { id: title, className: "cr-sidebar-label", children: label }), list] })) }));
}
function SidebarLink({ href, icon, children, current, color, className, onClick, ...props }) {
    const close = useContext(CloseDrawer);
    return (_jsxs("a", { href: href, tabIndex: 0, "aria-current": current ? "page" : undefined, ...props, "data-crayon": useCrayon(color), className: cx("cr cr-sidebar-link", className), onClick: (event) => {
            onClick?.(event);
            // Client-side routers often prevent the default to handle the same-tab visit.
            // Leave the drawer open for downloads and modified or new-tab clicks.
            if (!close ||
                event.button !== 0 ||
                event.metaKey ||
                event.ctrlKey ||
                event.altKey ||
                event.shiftKey)
                return;
            const link = event.currentTarget;
            if ((!link.target || link.target === "_self") && !link.hasAttribute("download"))
                close();
        }, children: [icon && _jsx(Icon, { name: icon }), _jsx("span", { children: children })] }));
}
export const Sidebar = { Root, Group, Link: SidebarLink };
function Contents({ label = "On this page", color, className, children, ...props }) {
    const title = useId();
    return (_jsx(Scope, { color: color, children: _jsxs("nav", { "aria-labelledby": title, ...props, className: cx("cr cr-contents", className), "data-crayon": useCrayon(color), children: [_jsx("div", { className: "cr-sidebar-label", id: title, children: label }), _jsx("ol", { className: "cr-sidebar-list", children: items(children) })] }) }));
}
function ContentsLink({ href, children, current, nested, color, className, ...props }) {
    return (_jsx("a", { href: href, tabIndex: 0, "aria-current": current ? "location" : undefined, ...props, "data-nested": nested || undefined, "data-crayon": useCrayon(color), className: cx("cr cr-sidebar-link", className), children: children }));
}
export const TableOfContents = { Root: Contents, Link: ContentsLink };
