;!function(){try{var e="undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:{},n=(new e.Error).stack;n&&(e._sentryDebugIds=e._sentryDebugIds||{},e._sentryDebugIds[n]="ab6ae84d-ec27-4e31-9c09-caca634b6929",e._sentryDebugIdIdentifier="sentry-dbid-ab6ae84d-ec27-4e31-9c09-caca634b6929")}catch(e){}}();/* empty css                                   */
import './sentry.server.config_CbBpjCt_.mjs';
import './_sentry-release-injection-file_DexgFDSQ.mjs';
import { f as createComponent, k as renderComponent, r as renderTemplate, n as renderSlot, l as renderScript, m as maybeRenderHead } from './astro/server_Cs7eO85N.mjs';
import 'piccolore';
import { $ as $$Layout$1 } from './Layout_DOULEXLA.mjs';
import { jsx, jsxs } from 'react/jsx-runtime';
import { createContext, useState, useCallback, useEffect, useContext } from 'react';
import { LayoutDashboard, Settings, Activity, LogOut, ChevronRight, ChevronLeft } from 'lucide-react';
/* empty css                          */

function getCsrfToken() {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(/(?:^|;\s*)csrf_token=([^;]*)/);
  return match ? decodeURIComponent(match[1] ?? "") : null;
}

const AuthContext = createContext(null);
let refreshPromise = null;
function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const isAuthenticated = !!user;
  const refresh = useCallback(async () => {
    if (refreshPromise) return refreshPromise;
    refreshPromise = (async () => {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5e3);
      try {
        const response = await fetch("/api/admin/auth/me", {
          credentials: "include",
          headers: {
            "X-CSRF-Token": getCsrfToken() ?? ""
          },
          signal: controller.signal
        });
        if (response.ok) {
          const data = await response.json();
          setUser(data.user);
          if (typeof window !== "undefined") {
            window.__AUTH_USER__ = data.user;
          }
        } else {
          setUser(null);
          if (typeof window !== "undefined") {
            window.__AUTH_USER__ = void 0;
          }
        }
      } catch {
        setUser(null);
        if (typeof window !== "undefined") {
          window.__AUTH_USER__ = void 0;
        }
      } finally {
        clearTimeout(timeoutId);
        setIsLoading(false);
        refreshPromise = null;
      }
    })();
    return refreshPromise;
  }, []);
  useEffect(() => {
    void refresh();
  }, [refresh]);
  const login = useCallback(async (creds) => {
    const response = await fetch("/api/admin/auth/login", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        "X-CSRF-Token": getCsrfToken() ?? ""
      },
      body: JSON.stringify(creds)
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message ?? "Login failed");
    }
    const data = await response.json();
    setUser(data.user);
    if (typeof window !== "undefined") {
      window.__AUTH_USER__ = data.user;
    }
  }, []);
  const logout = useCallback(async () => {
    await fetch("/api/admin/auth/logout", {
      method: "POST",
      credentials: "include",
      headers: {
        "X-CSRF-Token": getCsrfToken() ?? ""
      }
    });
    setUser(null);
    if (typeof window !== "undefined") {
      window.__AUTH_USER__ = void 0;
    }
  }, []);
  const changePassword = useCallback(async (data) => {
    const response = await fetch("/api/admin/auth/change-password", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        "X-CSRF-Token": getCsrfToken() ?? ""
      },
      body: JSON.stringify(data)
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message ?? "Change password failed");
    }
  }, []);
  const value = {
    user,
    isLoading,
    isAuthenticated,
    login,
    logout,
    changePassword,
    refresh,
    getCsrfToken
  };
  return /* @__PURE__ */ jsx(AuthContext.Provider, { value, children });
}
function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

const NAV_ITEMS = [
  { href: "/admin/draws", label: "Sorteos", icon: LayoutDashboard },
  { href: "/admin/change-password", label: "Cambiar contraseña", icon: Settings }
];
const AUTH_NAV_ITEMS = [{ href: "/admin/health", label: "Salud del sistema", icon: Activity }];
function Sidebar({ isCollapsed = false, onToggle }) {
  const [collapsed, setCollapsed] = useState(isCollapsed);
  const [currentPath, setCurrentPath] = useState("");
  const { user, isLoading, logout } = useAuth();
  const STORAGE_KEY = "sidebar-collapsed";
  if (isLoading) {
    return /* @__PURE__ */ jsxs(
      "aside",
      {
        className: "fixed inset-y-0 left-0 z-40 border-r border-border bg-surface transition-all duration-300",
        style: { width: "var(--sidebar-width)" },
        "aria-label": "Navegación principal",
        children: [
          /* @__PURE__ */ jsx("nav", { className: "flex-1 space-y-1 overflow-y-auto p-4", style: { minWidth: "var(--sidebar-w-16-width)" }, children: /* @__PURE__ */ jsxs("ul", { className: "space-y-1", children: [
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 rounded-lg px-3 py-2.5", children: [
              /* @__PURE__ */ jsx("div", { className: "size-5 flex-shrink-0", "aria-hidden": "true" }),
              /* @__PURE__ */ jsx("div", { className: "h-4 w-24 bg-neutral-200 dark:bg-neutral-700 animate-pulse rounded" })
            ] }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 rounded-lg px-3 py-2.5", children: [
              /* @__PURE__ */ jsx("div", { className: "size-5 flex-shrink-0", "aria-hidden": "true" }),
              /* @__PURE__ */ jsx("div", { className: "h-4 w-32 bg-neutral-200 dark:bg-neutral-700 animate-pulse rounded" })
            ] }) })
          ] }) }),
          /* @__PURE__ */ jsx("div", { className: "border-t border-border p-4", children: /* @__PURE__ */ jsx("div", { className: "h-12 w-full bg-neutral-200 dark:bg-neutral-700 animate-pulse rounded" }) })
        ]
      }
    );
  }
  const toggle = () => {
    const newCollapsed = !collapsed;
    setCollapsed(newCollapsed);
    localStorage.setItem(STORAGE_KEY, String(newCollapsed));
    onToggle?.();
  };
  const handleLogout = () => {
    logout().catch(() => {
      window.location.href = "/admin/login";
    });
  };
  const navItems = [...NAV_ITEMS, ...user ? AUTH_NAV_ITEMS : []];
  return /* @__PURE__ */ jsxs(
    "aside",
    {
      className: `fixed inset-y-0 left-0 z-40 border-r border-border bg-surface transition-all duration-300 ${collapsed ? "w-16" : ""}`,
      style: { width: collapsed ? "var(--sidebar-w-16-width)" : "var(--sidebar-width)" },
      "aria-label": "Navegación principal",
      children: [
        /* @__PURE__ */ jsx(
          "nav",
          {
            className: "flex-1 space-y-1 overflow-y-auto p-4",
            style: { minWidth: "var(--sidebar-w-16-width)" },
            children: /* @__PURE__ */ jsx("ul", { className: "space-y-1", children: navItems.map(({ href, label, icon: Icon }) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(
              "a",
              {
                href,
                className: `flex items-center gap-3 rounded-lg px-3 py-2.5 text-text-secondary transition-colors hover:bg-surface hover:text-text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 ${currentPath === href ? "bg-primary-500/10 text-primary-500" : ""}`,
                title: collapsed ? label : void 0,
                children: [
                  /* @__PURE__ */ jsx(Icon, { className: "size-5 flex-shrink-0", "aria-hidden": "true" }),
                  !collapsed && /* @__PURE__ */ jsx("span", { className: "font-medium", children: label })
                ]
              }
            ) }, href)) })
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "border-t border-border p-4", children: [
          !collapsed && user && /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: handleLogout,
              className: "bg-error-500/10 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-text-secondary transition-colors hover:text-error-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-error-500 focus-visible:ring-offset-2",
              children: [
                /* @__PURE__ */ jsx(LogOut, { className: "size-5 flex-shrink-0", "aria-hidden": "true" }),
                /* @__PURE__ */ jsx("span", { className: "font-medium", children: "Cerrar sesión" })
              ]
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: toggle,
              className: `flex w-full items-center justify-center rounded-lg px-3 py-2 text-text-secondary transition-colors hover:bg-surface hover:text-text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 ${collapsed ? "ml-auto" : ""}`,
              "aria-label": collapsed ? "Expandir menú" : "Colapsar menú",
              "aria-expanded": !collapsed,
              children: collapsed ? /* @__PURE__ */ jsx(ChevronRight, { className: "size-5", "aria-hidden": "true" }) : /* @__PURE__ */ jsx(ChevronLeft, { className: "size-5", "aria-hidden": "true" })
            }
          )
        ] })
      ]
    }
  );
}

function SidebarWrapper({ isCollapsed, onToggle }) {
  return /* @__PURE__ */ jsx(AuthProvider, { children: /* @__PURE__ */ jsx(Sidebar, { isCollapsed, onToggle }) });
}

const $$Layout = createComponent(($$result, $$props, $$slots) => {
  const plausibleDomain = "";
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout$1, { "title": "Admin - Quini 6", "data-astro-cid-myziea7w": true }, { "default": ($$result2) => renderTemplate` ${renderSlot($$result2, $$slots["head-scripts"], renderTemplate` ${plausibleDomain} `)}   ${renderScript($$result2, "D:/Desarrollo/quini6_frontend/src/pages/admin/layout.astro?astro&type=script&index=0&lang.ts")} ${maybeRenderHead()}<div class="min-h-screen bg-neutral-50 dark:bg-neutral-900" data-astro-cid-myziea7w> ${renderComponent($$result2, "SidebarWrapper", SidebarWrapper, { "client:load": true, "client:component-hydration": "load", "client:component-path": "D:/Desarrollo/quini6_frontend/src/components/admin/SidebarWrapper.tsx", "client:component-export": "SidebarWrapper", "data-astro-cid-myziea7w": true })} <main class="admin-main p-6 lg:p-8" data-astro-cid-myziea7w> <header class="mb-6" data-astro-cid-myziea7w> <h1 class="font-sans text-xl font-semibold text-text-primary" data-astro-cid-myziea7w>Administración</h1> <div class="flex items-center gap-4" data-astro-cid-myziea7w> <span class="hidden text-sm text-text-secondary sm:block" id="user-email" data-astro-cid-myziea7w></span> </div> </header> <div class="" data-astro-cid-myziea7w> ${renderSlot($$result2, $$slots["default"])} </div> </main> </div> ${renderScript($$result2, "D:/Desarrollo/quini6_frontend/src/pages/admin/layout.astro?astro&type=script&index=1&lang.ts")} ` })}`;
}, "D:/Desarrollo/quini6_frontend/src/pages/admin/layout.astro", void 0);
const $$file = "D:/Desarrollo/quini6_frontend/src/pages/admin/layout.astro";
const $$url = "/admin/layout";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Layout,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

export { $$Layout as $, _page as _ };
