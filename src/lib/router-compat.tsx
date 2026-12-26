/**
 * Router-compat shim — bridges React Router v6 call sites to
 * @tanstack/react-router without hand-rewriting every component.
 */
import {
  useNavigate as tsNavigate,
  useLocation as tsLocation,
  useParams as tsParams,
  useSearch as tsSearch,
  useRouter,
  useRouterState,
  useLinkProps,
  Link as TSLink,
  Navigate as TSNavigate,
  Outlet as TSOutlet,
} from "@tanstack/react-router";
import {
  useMemo,
  useCallback,
  useEffect,
  useRef,
  forwardRef,
  type ComponentProps,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from "react";
import { scrollToSection } from "@/lib/scroll-to-section";

// ---------- shared URL parsing ----------

function parseTo(to: string): { pathname: string; search?: Record<string, string>; hash?: string } {
  const [beforeHash = "", hashStr] = (to ?? "").split("#");
  const [pathname, searchStr] = beforeHash.split("?");
  return {
    // react-router keeps the current path for search-only ("?a=1") and
    // hash-only ("#section") targets; TanStack's "." means current route.
    pathname: pathname || ".",
    ...(searchStr ? { search: Object.fromEntries(new URLSearchParams(searchStr)) } : {}),
    ...(hashStr ? { hash: hashStr } : {}),
  };
}

// ---------- useNavigate ----------

export type NavigateOptions = {
  replace?: boolean;
  state?: unknown;
  /** false: change the address and leave the page where it is. */
  resetScroll?: boolean;
};

export type NavigateFunction = {
  (to: string | number, options?: NavigateOptions): void;
  (delta: number): void;
};

export function useNavigate(): NavigateFunction {
  const tsNav = tsNavigate();
  const router = useRouter();
  return useCallback((to: string | number, options?: NavigateOptions) => {
    if (typeof to === "number") {
      router.history.go(to);
      return;
    }
    const { pathname, search, hash } = parseTo(to);
    tsNav({
      to: pathname,
      ...(search ? { search: search as never } : {}),
      ...(hash ? { hash } : {}),
      ...(options?.state !== undefined ? { state: options.state as never } : {}),
      ...(options?.replace !== undefined ? { replace: options.replace } : {}),
      ...(options?.resetScroll !== undefined
        ? { resetScroll: options.resetScroll, hashScrollIntoView: options.resetScroll }
        : {}),
    });
  }, [tsNav, router]) as NavigateFunction;
}

// ---------- useLocation ----------

export function useLocation() {
  return useCompatLocation(tsLocation());
}

/**
 * The location of the page on screen. While the next page is still loading, useLocation() is already
 * the next one and this is not, so anything that measures or scrolls the page belongs here.
 */
export function useShownLocation() {
  return useCompatLocation(useRouterState({ select: (s) => s.resolvedLocation ?? s.location }));
}

/** True after Back or Forward, when the router puts the visitor back where they were. */
export function useHistoryMove() {
  const router = useRouter();
  const moved = useRef(false);
  useEffect(
    () =>
      router.history.subscribe(({ action }) => {
        moved.current = action.type !== "PUSH" && action.type !== "REPLACE";
      }),
    [router],
  );
  return moved;
}

function useCompatLocation(loc: ReturnType<typeof tsLocation>) {
  return useMemo(
    () => ({
      pathname: loc.pathname,
      search: loc.searchStr ? `?${loc.searchStr}` : "",
      hash: loc.hash ?? "",
      state: (loc.state ?? null) as unknown,
      key: loc.pathname + (loc.searchStr ?? ""),
      // Reached with navigate(…, { resetScroll: false }).
      keepScroll: loc.state?.__hashScrollIntoViewOptions === false,
    }),
    [loc.pathname, loc.searchStr, loc.hash, loc.state],
  );
}

// ---------- useParams ----------

export function useParams<T extends Record<string, string | undefined> = Record<string, string | undefined>>(): T {
  return tsParams({ strict: false } as never) as T;
}


// ---------- useSearchParams ----------

export function useSearchParams(): [URLSearchParams, (init: URLSearchParams | Record<string, string> | ((prev: URLSearchParams) => URLSearchParams), opts?: { replace?: boolean }) => void] {
  const loc = tsLocation();
  const nav = tsNavigate();
  const router = useRouter();
  const params = useMemo(() => new URLSearchParams(loc.searchStr ?? ""), [loc.searchStr]);
  const setParams = useCallback(
    (
      init: URLSearchParams | Record<string, string> | ((prev: URLSearchParams) => URLSearchParams),
      opts?: { replace?: boolean },
    ) => {
      // Functional updaters read the router's live location, not the render
      // snapshot — react-router passes call-time params, and chained updates
      // within one tick must see each other's writes.
      const live = router.state.location;
      const current = new URLSearchParams(live.searchStr ?? "");
      const next =
        typeof init === "function"
          ? init(current)
          : init instanceof URLSearchParams
            ? init
            : new URLSearchParams(init);
      const searchObj: Record<string, string> = {};
      next.forEach((v, k) => { searchObj[k] = v; });
      nav({
        to: live.pathname,
        search: searchObj as never,
        ...(opts?.replace !== undefined ? { replace: opts.replace } : {}),
      });
    },
    [nav, router],
  );
  return [params, setParams];
}

// ---------- Link ----------

export type LinkProps = Omit<ComponentProps<typeof TSLink>, "to"> & {
  to: string;
  replace?: boolean;
  state?: unknown;
  children?: ReactNode;
};

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { to, replace, state, children, onClick, "aria-current": ariaCurrent, ...rest },
  ref,
) {
  const { pathname, search, hash } = parseTo(to);
  // The router ignores a click on the address already shown. Go back to that section (or to the top)
  // instead, as a browser does: "Contact" twice, or the logo from the bottom of the home page.
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    const link = e.currentTarget;
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (link.target === "_blank" || link.href !== window.location.href) return;
    e.preventDefault();
    scrollToSection(link.hash);
  };
  // TanStack marks the active link with a class, aria-current and data-status; react-router's Link adds none.
  const {
    "aria-current": _ariaCurrent,
    "data-status": _dataStatus,
    ...anchorProps
  } = useLinkProps(
    {
      to: pathname,
      activeProps: {},
      ...(search ? { search } : {}),
      ...(hash ? { hash } : {}),
      ...(replace !== undefined ? { replace } : {}),
      ...(state !== undefined ? { state } : {}),
      ...rest,
      onClick: handleClick,
    } as never,
    ref as never,
  ) as ComponentProps<"a"> & { "data-status"?: string };
  return (
    <a {...anchorProps} {...(ariaCurrent !== undefined ? { "aria-current": ariaCurrent } : {})}>
      {children as ReactNode}
    </a>
  );
});

// ---------- Navigate ----------

export function Navigate({ to, replace, state }: { to: string; replace?: boolean; state?: unknown }) {
  const { pathname, search, hash } = parseTo(to);
  return (
    <TSNavigate
      to={pathname as never}
      {...(search ? { search: search as never } : {})}
      {...(hash ? { hash } : {})}
      {...(state !== undefined ? { state: state as never } : {})}
      {...(replace !== undefined ? { replace } : {})}
    />
  );
}

// ---------- Outlet ----------

export const Outlet = TSOutlet;

// ---------- NavLink ----------

type NavLinkRenderProps = { isActive: boolean; isPending: boolean };

export type NavLinkProps = Omit<LinkProps, "className" | "style" | "children"> & {
  end?: boolean;
  caseSensitive?: boolean;
  className?: string | ((props: NavLinkRenderProps) => string | undefined);
  style?: CSSProperties | ((props: NavLinkRenderProps) => CSSProperties | undefined);
  children?: ReactNode | ((props: NavLinkRenderProps) => ReactNode);
};

export const NavLink = forwardRef<HTMLAnchorElement, NavLinkProps>(function NavLink(
  { to, end = false, caseSensitive = false, className, style, children, "aria-current": ariaCurrent = "page", ...rest },
  ref,
) {
  const router = useRouter();
  const loc = tsLocation();
  let current = loc.pathname;
  let target = router.buildLocation({ to: parseTo(to).pathname as never }).pathname;
  if (!caseSensitive) {
    current = current.toLowerCase();
    target = target.toLowerCase();
  }
  const endSlash = target !== "/" && target.endsWith("/") ? target.length - 1 : target.length;
  const isActive =
    current === target || (!end && current.startsWith(target) && current.charAt(endSlash) === "/");
  // isPending is always false: react-router sets it only under a data router.
  const renderProps: NavLinkRenderProps = { isActive, isPending: false };
  const resolvedClassName =
    typeof className === "function"
      ? className(renderProps)
      : [className, isActive ? "active" : null].filter(Boolean).join(" ") || undefined;
  const resolvedStyle = typeof style === "function" ? style(renderProps) : style;
  return (
    <Link
      ref={ref}
      to={to}
      {...(resolvedClassName ? { className: resolvedClassName } : {})}
      {...(resolvedStyle ? { style: resolvedStyle } : {})}
      {...(isActive ? { "aria-current": ariaCurrent } : {})}
      {...(rest as Record<string, unknown>)}
    >
      {typeof children === "function" ? children(renderProps) : children}
    </Link>
  );
});
