"use client";

import { Collapsible } from "@base-ui/react/collapsible";
import { useDirection, type TextDirection } from "@base-ui/react/direction-provider";
import {
  Children,
  createContext,
  useCallback,
  useContext,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentPropsWithRef,
  type ReactNode,
  type Ref,
} from "react";
import { Scope } from "../scope.js";
import { cx, type Painted } from "../shared.js";
import { IconButton } from "./button.js";
import { Drawer } from "./drawer.js";
import { Icon, type IconName } from "./icon.js";
import { useCrayon } from "./palette.js";

type NavProps = Omit<Painted<ComponentPropsWithRef<"nav">>, "aria-label">;
export type SidebarProps = Omit<NavProps, "dir"> & {
  /** Accessible navigation name and mobile drawer title. */
  label: string;
  /** Keep navigation inline unless a drawer is requested. */
  mobile?: "inline" | "drawer";
  /** A viewport media query, evaluated only with mobile="drawer". */
  mobileQuery?: string;
  dir?: TextDirection;
  /** Override the physical drawer edge. Defaults to the start of the line. */
  side?: "left" | "right";
  closeLabel?: string;
};

const CloseDrawer = createContext<(() => void) | undefined>(undefined);

function currentLink(nav: HTMLElement | null) {
  const link = nav?.querySelector<HTMLAnchorElement>('a[aria-current="page"]');
  return link && !link.closest("[hidden]") ? link : undefined;
}

function useCompact(query: string | undefined, id: string, toggle: string) {
  const restore = useRef(false);
  const media = useMemo(
    () =>
      query && typeof window !== "undefined" && window.matchMedia ? window.matchMedia(query) : null,
    [query],
  );
  const subscribe = useCallback(
    (notify: () => void) => {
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
    },
    [media, id, toggle],
  );
  // Keep all links available in server-rendered HTML and on first hydration.
  const compact = useSyncExternalStore(
    subscribe,
    () => media?.matches ?? false,
    () => false,
  );
  // Resizing replaces the old controls. Keep keyboard users in the navigation
  // if it had focus, leaving the rest of the document alone.
  useLayoutEffect(() => {
    if (!restore.current) return;
    restore.current = false;
    const target = document.getElementById(compact ? toggle : id);
    (currentLink(target) ?? target)?.focus();
  }, [compact, id, toggle]);
  return compact;
}

function Root({
  label,
  mobile = "inline",
  mobileQuery = "(max-width: 48rem)",
  side,
  closeLabel = "Close menu",
  dir,
  lang,
  color,
  className,
  children,
  ...props
}: SidebarProps) {
  const generated = useId();
  const id = props.id ?? generated;
  const toggle = generated + "-toggle";
  const compact = useCompact(mobile === "drawer" ? mobileQuery : undefined, id, toggle);
  const direction = useDirection();
  const localDir = dir ?? (direction === "rtl" ? direction : undefined);
  const [portalDir, setPortalDir] = useState(direction);
  const writing = localDir ?? portalDir;
  const [open, setOpen] = useState(false);
  if (!compact && open) setOpen(false);
  const nav = (
    <nav
      tabIndex={-1}
      {...props}
      id={id}
      aria-label={label}
      className={cx("cr cr-sidebar", className)}
      data-crayon={useCrayon(color)}
      dir={localDir}
      lang={lang}
    >
      {children}
    </nav>
  );

  if (!compact) return <Scope color={color}>{nav}</Scope>;
  return (
    <Drawer.Root
      color={color}
      open={open}
      onOpenChange={(next) => {
        if (next && !localDir) {
          const trigger = document.getElementById(toggle);
          setPortalDir(trigger && getComputedStyle(trigger).direction === "rtl" ? "rtl" : "ltr");
        }
        setOpen(next);
      }}
      side={side ?? (writing === "rtl" ? "right" : "left")}
    >
      <Drawer.Trigger id={toggle} className="cr-sidebar-toggle" dir={localDir} lang={lang}>
        <Icon name="menu" />
        <span>{label}</span>
      </Drawer.Trigger>
      <Drawer.Popup
        className="cr-sidebar-drawer"
        dir={writing}
        lang={lang}
        initialFocus={() => currentLink(document.getElementById(id)) ?? true}
      >
        <div className="cr-sidebar-header">
          <Drawer.Title>{label}</Drawer.Title>
          <Drawer.Close render={<IconButton icon="close" aria-label={closeLabel} />} />
        </div>
        <CloseDrawer value={() => setOpen(false)}>{nav}</CloseDrawer>
      </Drawer.Popup>
    </Drawer.Root>
  );
}

export type SidebarGroupProps = Painted<ComponentPropsWithRef<"div">> & {
  label: string;
  /** Turn the group label into a disclosure button. */
  collapsible?: boolean;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: Collapsible.Root.Props["onOpenChange"];
  listRef?: Ref<HTMLUListElement>;
};

function items(children: ReactNode) {
  return Children.map(children, (child) => child != null && <li>{child}</li>);
}

function Group({
  label,
  collapsible,
  defaultOpen = true,
  open,
  onOpenChange,
  listRef,
  color,
  children,
  className,
  ...props
}: SidebarGroupProps) {
  const title = useId();
  const list = (
    <ul className="cr-sidebar-list" ref={listRef} aria-labelledby={title}>
      {items(children)}
    </ul>
  );
  const groupProps = {
    ...props,
    className: cx("cr cr-sidebar-group", className),
    "data-crayon": useCrayon(color),
  };
  return (
    <Scope color={color}>
      {collapsible ? (
        <Collapsible.Root
          {...groupProps}
          defaultOpen={defaultOpen}
          open={open}
          onOpenChange={onOpenChange}
        >
          <Collapsible.Trigger id={title} className="cr cr-sidebar-label">
            {label}
            <Icon name="chevron-down" />
          </Collapsible.Trigger>
          <Collapsible.Panel keepMounted>{list}</Collapsible.Panel>
        </Collapsible.Root>
      ) : (
        <div {...groupProps}>
          <div id={title} className="cr-sidebar-label">
            {label}
          </div>
          {list}
        </div>
      )}
    </Scope>
  );
}

type NavLinkProps = Painted<ComponentPropsWithRef<"a">> & {
  href: string;
  current?: boolean;
};

export type SidebarLinkProps = NavLinkProps & { icon?: IconName };
function SidebarLink({
  href,
  icon,
  children,
  current,
  color,
  className,
  onClick,
  ...props
}: SidebarLinkProps) {
  const close = useContext(CloseDrawer);
  return (
    <a
      href={href}
      tabIndex={0}
      aria-current={current ? "page" : undefined}
      {...props}
      data-crayon={useCrayon(color)}
      className={cx("cr cr-sidebar-link", className)}
      onClick={(event) => {
        onClick?.(event);
        // Client-side routers often prevent the default to handle the same-tab visit.
        // Leave the drawer open for downloads and modified or new-tab clicks.
        if (
          !close ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.altKey ||
          event.shiftKey
        )
          return;
        const link = event.currentTarget;
        if ((!link.target || link.target === "_self") && !link.hasAttribute("download")) close();
      }}
    >
      {icon && <Icon name={icon} />}
      <span>{children}</span>
    </a>
  );
}

export const Sidebar = { Root, Group, Link: SidebarLink };

export type TableOfContentsProps = NavProps & { label?: string };
function Contents({
  label = "On this page",
  color,
  className,
  children,
  ...props
}: TableOfContentsProps) {
  const title = useId();
  return (
    <Scope color={color}>
      <nav
        aria-labelledby={title}
        {...props}
        className={cx("cr cr-contents", className)}
        data-crayon={useCrayon(color)}
      >
        <div className="cr-sidebar-label" id={title}>
          {label}
        </div>
        <ol className="cr-sidebar-list">{items(children)}</ol>
      </nav>
    </Scope>
  );
}

export type TableOfContentsLinkProps = NavLinkProps & {
  /** Indent a subsection without changing its link target. */
  nested?: boolean;
};
function ContentsLink({
  href,
  children,
  current,
  nested,
  color,
  className,
  ...props
}: TableOfContentsLinkProps) {
  return (
    <a
      href={href}
      tabIndex={0}
      aria-current={current ? "location" : undefined}
      {...props}
      data-nested={nested || undefined}
      data-crayon={useCrayon(color)}
      className={cx("cr cr-sidebar-link", className)}
    >
      {children}
    </a>
  );
}

export const TableOfContents = { Root: Contents, Link: ContentsLink };
