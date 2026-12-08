import { clsx as Ke } from "clsx";
import { twMerge as Ye } from "tailwind-merge";
import { jsxs as t, jsx as e, Fragment as ue } from "react/jsx-runtime";
import { useEffect as I, useRef as ee, useState as N, createContext as De, useCallback as z, useContext as Pe, useMemo as O } from "react";
import { X as G, ChevronDown as W, Minus as $e, Check as _, ChevronLeft as te, ChevronRight as J, XCircle as Te, AlertTriangle as Q, CheckCircle2 as Z, Info as le, GripVertical as We, GripHorizontal as Je, ChevronUp as X, Activity as de, Search as q, Shield as Le, FileText as Qe, Clock as ne, ArrowUp as Ze, ArrowDown as Re, ArrowUpDown as qe, AlertCircle as oe, Plus as Xe, Trash2 as Me, RotateCcw as je, Save as et, Layers as ie, ArrowRight as re, Filter as tt, SlidersHorizontal as rt, Copy as ce, TrendingDown as at, TrendingUp as st, Inbox as lt, Calendar as dt, Server as nt, Cpu as be, HardDrive as ot, ArrowUpRight as it, Terminal as me, Code2 as ct, ShieldCheck as bt, Sparkles as mt, ShieldAlert as xt, Database as ut, Menu as pt, Command as ht } from "lucide-react";
const gt = {
  brand: {
    primary: "#0066FF",
    // Blueward Core Blue
    primaryHover: "#0052CC",
    // Deep Core Blue
    primarySoft: "#EFF6FF",
    // Soft Blue Tint
    electric: "#00C2FF",
    // Forward Electric Cyan
    sapphireDark: "#0B132B",
    // Deep Sapphire Surface
    canvasDark: "#060B18"
    // Void Sapphire Canvas
  },
  bds: {
    50: "#EFF6FF",
    100: "#DBEAFE",
    200: "#BFDBFE",
    300: "#93C5FD",
    400: "#38BDF8",
    500: "#0066FF",
    // Primary Brand Accent
    600: "#0052CC",
    // Primary Active / Hover
    700: "#1D4ED8",
    800: "#1E40AF",
    900: "#0B132B",
    // Sapphire Dark Surface
    950: "#060B18"
    // Sapphire Void Background
  },
  sapphire: {
    700: "#263563",
    // Elevated Hover Border
    800: "#1C284E",
    // Hairline Structural Border (Dark)
    850: "#111C3D",
    // Elevated Card / Header Surface (Dark)
    900: "#0B132B",
    // Primary Card Surface (Dark)
    950: "#060B18"
    // Main Canvas Background (Dark)
  },
  editorial: {
    marker: "#FF6F1E",
    // Tactile Marker Orange (Highlight / Callout)
    markerHover: "#CE500A",
    // Burnt Sienna
    markerSoft: "#FFF4ED",
    // Soft Warm Tint
    dewDrop: "#F7EFE9",
    // Warm Tactile Canvas
    cocoaInk: "#2B1A07",
    // Deep Editorial Ink
    charcoal: "#171717"
    // Solid Charcoal Action
  },
  semantic: {
    success: "#10B981",
    // Emerald 500
    warning: "#F59E0B",
    // Amber 500
    danger: "#F43F5E",
    // Rose 500
    info: "#00C2FF"
    // Forward Electric Cyan
  },
  surface: {
    light: {
      bg: "#F8FAFC",
      card: "#FFFFFF",
      subtle: "#F1F5F9",
      border: "#E2E8F0",
      borderStrong: "#CBD5E1",
      text: "#0F172A",
      textSecondary: "#475569",
      textMuted: "#64748B"
    },
    dark: {
      bg: "#060B18",
      card: "#0B132B",
      elevated: "#111C3D",
      border: "#1C284E",
      borderStrong: "#263563",
      text: "#F8FAFC",
      textSecondary: "#94A3B8",
      textMuted: "#64748B"
    }
  }
}, ft = {
  fontFamily: {
    sans: '"Pretendard", -apple-system, BlinkMacSystemFont, system-ui, Roboto, "Helvetica Neue", "Segoe UI", "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif',
    mono: '"JetBrains Mono", "SFMono-Regular", Consolas, "Liberation Mono", Menlo, Courier, monospace',
    suit: '"SUIT Variable", "SUIT", -apple-system, sans-serif',
    ibm: '"IBM Plex Sans KR", sans-serif',
    noto: '"Noto Sans KR", sans-serif'
  },
  fontSize: {
    xs: ["0.75rem", { lineHeight: "1rem", letterSpacing: "-0.015em" }],
    sm: ["0.875rem", { lineHeight: "1.25rem", letterSpacing: "-0.015em" }],
    base: ["1rem", { lineHeight: "1.5rem", letterSpacing: "-0.015em" }],
    lg: ["1.125rem", { lineHeight: "1.75rem", letterSpacing: "-0.02em" }],
    xl: ["1.25rem", { lineHeight: "1.75rem", letterSpacing: "-0.02em" }],
    "2xl": ["1.5rem", { lineHeight: "2rem", letterSpacing: "-0.025em" }],
    "3xl": ["1.875rem", { lineHeight: "2.25rem", letterSpacing: "-0.025em" }]
  },
  fontWeight: {
    normal: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
    extrabold: "800"
  }
}, K = {
  // 1. Standard Blueward Sentinel (Default)
  sapphireOps: {
    name: "sapphireOps",
    isDark: !0,
    variables: {
      "--bds-primary": "#0066FF",
      "--bds-primary-hover": "#0052CC",
      "--bds-electric": "#00C2FF",
      "--bds-bg-canvas": "#060B18",
      "--bds-bg-surface": "#0B132B",
      "--bds-bg-elevated": "#111C3D",
      "--bds-border": "#1C284E",
      "--bds-border-strong": "#263563",
      "--bds-text-primary": "#F8FAFC",
      "--bds-text-secondary": "#94A3B8",
      "--bds-text-muted": "#64748B",
      "--bds-status-success": "#10B981",
      "--bds-status-warning": "#F59E0B",
      "--bds-status-danger": "#F43F5E",
      "--bds-status-info": "#00C2FF",
      "--bds-radius": "10px"
    }
  },
  // 2. High-Contrast Cyber Threat Defense
  sentinelCyber: {
    name: "sentinelCyber",
    isDark: !0,
    variables: {
      "--bds-primary": "#00C2FF",
      "--bds-primary-hover": "#0099CC",
      "--bds-electric": "#38BDF8",
      "--bds-bg-canvas": "#030712",
      "--bds-bg-surface": "#0B1120",
      "--bds-bg-elevated": "#152238",
      "--bds-border": "#1E293B",
      "--bds-border-strong": "#0284C7",
      "--bds-text-primary": "#F0FDF4",
      "--bds-text-secondary": "#7DD3FC",
      "--bds-text-muted": "#475569",
      "--bds-status-success": "#059669",
      "--bds-status-warning": "#EAB308",
      "--bds-status-danger": "#E11D48",
      "--bds-status-info": "#38BDF8",
      "--bds-radius": "6px"
    }
  },
  // 3. SAP Fiori Horizon Compliant
  sapHorizon: {
    name: "sapHorizon",
    isDark: !0,
    variables: {
      "--bds-primary": "#0070F2",
      "--bds-primary-hover": "#0057BD",
      "--bds-electric": "#00B5E2",
      "--bds-bg-canvas": "#12171C",
      "--bds-bg-surface": "#1D232A",
      "--bds-bg-elevated": "#28313B",
      "--bds-border": "#35414E",
      "--bds-border-strong": "#4A5A6D",
      "--bds-text-primary": "#FFFFFF",
      "--bds-text-secondary": "#B2C0D0",
      "--bds-text-muted": "#8596A9",
      "--bds-status-success": "#188918",
      "--bds-status-warning": "#E9730C",
      "--bds-status-danger": "#BB0000",
      "--bds-status-info": "#0070F2",
      "--bds-radius": "8px"
    }
  },
  // 4. OLED Pure Black 24/7 SOC Video Wall
  darkVoid: {
    name: "darkVoid",
    isDark: !0,
    variables: {
      "--bds-primary": "#0066FF",
      "--bds-primary-hover": "#0052CC",
      "--bds-electric": "#00C2FF",
      "--bds-bg-canvas": "#000000",
      "--bds-bg-surface": "#080808",
      "--bds-bg-elevated": "#121212",
      "--bds-border": "#1F1F1F",
      "--bds-border-strong": "#333333",
      "--bds-text-primary": "#FFFFFF",
      "--bds-text-secondary": "#A1A1AA",
      "--bds-text-muted": "#52525B",
      "--bds-status-success": "#10B981",
      "--bds-status-warning": "#F59E0B",
      "--bds-status-danger": "#EF4444",
      "--bds-status-info": "#00C2FF",
      "--bds-radius": "4px"
    }
  }
};
let Ie = "sapphireOps";
const se = /* @__PURE__ */ new Set();
function kt(n, o) {
  return K[n] = {
    name: n,
    isDark: o.isDark ?? !0,
    variables: {
      ...K.sapphireOps.variables,
      ...o.variables || {}
    }
  }, K[n];
}
function _e(n, o = null) {
  const a = o || (typeof document < "u" ? document.documentElement : null);
  if (!a) return;
  let r = typeof n == "string" ? K[n] : n;
  r || (console.warn(`[BDS Theme] Theme '${n}' not found, falling back to sapphireOps.`), r = K.sapphireOps), r.isDark ? a.classList.add("dark") : a.classList.remove("dark");
  for (const [i, s] of Object.entries(r.variables))
    a.style.setProperty(i, s);
  a.setAttribute("data-bds-theme", r.name), Ie = r.name, se.forEach((i) => {
    try {
      i(r);
    } catch (s) {
      console.error("[BDS Theme] Listener error:", s);
    }
  });
}
function Ft() {
  return Ie;
}
function vt(n) {
  return se.add(n), () => se.delete(n);
}
const Nt = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  THEME_PRESETS: K,
  applyTheme: _e,
  defineTheme: kt,
  getActiveTheme: Ft,
  onThemeChange: vt
}, Symbol.toStringTag, { value: "Module" })), Jt = {
  colors: gt,
  typography: ft,
  radius: {
    default: "10px",
    pill: "20px",
    card: "10px"
  },
  engine: Nt
};
function C(...n) {
  return Ye(Ke(n));
}
const pe = {
  primary: "bg-[#0066FF] hover:bg-[#0052CC] text-white shadow-sm border border-[#0052CC]/60 focus:ring-2 focus:ring-[#0066FF]/35",
  electric: "bg-[#00C2FF] hover:bg-[#00A8E0] text-[#060B18] font-bold shadow-sm border border-[#00C2FF]/80 focus:ring-2 focus:ring-[#00C2FF]/40",
  secondary: "bg-slate-100 hover:bg-slate-200 text-slate-800 dark:bg-[#111C3D] dark:hover:bg-[#1C284E] dark:text-slate-100 border border-slate-300 dark:border-[#263563]",
  outline: "border border-slate-300 dark:border-[#1C284E] hover:border-[#0066FF] dark:hover:border-[#00C2FF] hover:bg-slate-50 dark:hover:bg-[#111C3D] text-slate-700 dark:text-slate-200",
  ghost: "hover:bg-slate-100 dark:hover:bg-[#111C3D] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white",
  danger: "bg-rose-600 hover:bg-rose-500 text-white shadow-sm border border-rose-500/40 focus:ring-2 focus:ring-rose-500/30",
  pill: "bg-blue-50 hover:bg-blue-100 text-[#0066FF] border border-blue-200 dark:bg-[#111C3D] dark:text-blue-300 rounded-[20px] shadow-xs font-bold tracking-tight",
  marker: "bg-[#FF6F1E] hover:bg-[#CE500A] text-white shadow-sm border border-[#CE500A]/40 focus:ring-2 focus:ring-[#FF6F1E]/30"
}, he = {
  sm: "px-2.5 py-1.5 text-xs gap-1.5",
  md: "px-4 py-2 text-xs gap-2",
  lg: "px-5 py-2.5 text-sm gap-2.5"
};
function Qt({
  children: n,
  variant: o = "primary",
  size: a = "md",
  shape: r = "default",
  icon: i,
  loading: s = !1,
  disabled: b = !1,
  className: l = "",
  ...d
}) {
  return /* @__PURE__ */ t(
    "button",
    {
      disabled: b || s,
      className: C(
        "inline-flex items-center justify-center font-semibold transition-all duration-150 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none select-none whitespace-nowrap shrink-0",
        r === "pill" || o === "pill" ? "rounded-[20px]" : "rounded-[var(--bds-radius,10px)]",
        pe[o] || pe.primary,
        he[a] || he.md,
        l
      ),
      ...d,
      children: [
        s ? /* @__PURE__ */ e("span", { className: "w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" }) : i ? /* @__PURE__ */ e(i, { className: "w-4 h-4 shrink-0" }) : null,
        n
      ]
    }
  );
}
const ge = {
  default: "bg-white dark:bg-[#0B132B] border-slate-200/90 dark:border-[#1C284E] shadow-bds-card",
  flat: "bg-slate-50/80 dark:bg-[#060B18]/80 border-slate-200/70 dark:border-[#1C284E]/70",
  raised: "bg-white dark:bg-[#111C3D] border-slate-200 dark:border-[#263563] shadow-md",
  bordered: "bg-transparent border-slate-300 dark:border-[#1C284E]",
  tactile: "bg-[#FFFFFF] dark:bg-[#0B132B] border-[#E2E8F0] dark:border-[#1C284E] shadow-[0_1px_3px_0_rgba(6,11,24,0.08),0_1px_2px_0_rgba(6,11,24,0.04)]"
}, wt = {
  primary: "border-t-2 border-t-[#0066FF]",
  electric: "border-t-2 border-t-[#00C2FF]",
  marker: "border-t-2 border-t-[#FF6F1E]",
  success: "border-t-2 border-t-emerald-500",
  warning: "border-t-2 border-t-amber-500",
  danger: "border-t-2 border-t-rose-500"
};
function Zt({
  children: n,
  variant: o = "default",
  topAccent: a,
  tag: r,
  hoverable: i = !1,
  title: s,
  subtitle: b,
  icon: l,
  badge: d,
  action: c,
  className: x = "",
  headerClassName: h = "",
  bodyClassName: f = "",
  ...m
}) {
  return /* @__PURE__ */ t(
    "div",
    {
      className: C(
        "rounded-[var(--bds-radius,10px)] border transition-all duration-200 overflow-hidden",
        ge[o] || ge.default,
        a && wt[a],
        i && "hover:border-[#0066FF]/50 dark:hover:border-[#00C2FF]/50 hover:shadow-md hover:-translate-y-0.5 cursor-pointer",
        x
      ),
      ...m,
      children: [
        (s || l || d || c || r) && /* @__PURE__ */ t(
          "div",
          {
            className: C(
              "px-5 py-3.5 border-b border-slate-100 dark:border-[#1C284E] flex items-center justify-between gap-4 bg-slate-50/40 dark:bg-[#111C3D]/40",
              h
            ),
            children: [
              /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5 min-w-0", children: [
                l && /* @__PURE__ */ e("div", { className: "p-2 rounded-lg bg-[#0066FF]/10 dark:bg-[#0066FF]/20 text-[#0066FF] dark:text-[#00C2FF] shrink-0", children: /* @__PURE__ */ e(l, { className: "w-4 h-4" }) }),
                /* @__PURE__ */ t("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
                    r && /* @__PURE__ */ e("span", { className: "px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#060B18] border border-slate-200 dark:border-[#1C284E] font-mono text-[10px] font-bold text-[#0066FF] dark:text-[#00C2FF]", children: r }),
                    s && /* @__PURE__ */ e("h3", { className: "text-xs font-bold tracking-tight text-slate-900 dark:text-slate-100 truncate", children: s })
                  ] }),
                  b && /* @__PURE__ */ e("p", { className: "text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5", children: b })
                ] })
              ] }),
              /* @__PURE__ */ t("div", { className: "flex items-center gap-2 shrink-0", children: [
                d,
                c
              ] })
            ]
          }
        ),
        /* @__PURE__ */ e("div", { className: C("p-5", f), children: n })
      ]
    }
  );
}
const fe = {
  brand: "bg-[#EFF6FF] text-[#0066FF] border-[#BFDBFE] dark:bg-[#0066FF]/15 dark:text-[#38BDF8] dark:border-[#0066FF]/35",
  forward: "bg-cyan-50 text-cyan-800 border-cyan-200 dark:bg-[#00C2FF]/15 dark:text-[#00C2FF] dark:border-[#00C2FF]/35",
  success: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-400 dark:border-emerald-800/70",
  warning: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-400 dark:border-amber-800/70",
  danger: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-400 dark:border-rose-800/70",
  neutral: "bg-slate-100 text-slate-700 border-slate-200 dark:bg-[#111C3D] dark:text-slate-300 dark:border-[#1C284E]",
  marker: "bg-[#FFF4ED] text-[#CE500A] border-[#FF6F1E]/30 dark:bg-[#FF6F1E]/15 dark:text-[#FF6F1E] dark:border-[#FF6F1E]/35"
}, ke = {
  brand: "bg-[#0066FF] dark:bg-[#38BDF8]",
  forward: "bg-[#00C2FF]",
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  danger: "bg-rose-500",
  neutral: "bg-slate-400",
  marker: "bg-[#FF6F1E]"
};
function qt({
  children: n,
  variant: o = "brand",
  size: a = "sm",
  icon: r,
  dot: i = !1,
  className: s = "",
  ...b
}) {
  return /* @__PURE__ */ t(
    "span",
    {
      className: C(
        "inline-flex items-center font-semibold border rounded-md transition-colors select-none",
        a === "sm" ? "px-2 py-0.5 text-[10px] gap-1" : "px-2.5 py-1 text-xs gap-1.5",
        fe[o] || fe.brand,
        s
      ),
      ...b,
      children: [
        i && /* @__PURE__ */ e(
          "span",
          {
            className: C(
              "w-1.5 h-1.5 rounded-full shrink-0",
              ke[o] || ke.brand
            )
          }
        ),
        r && /* @__PURE__ */ e(r, { className: "w-3 h-3 shrink-0" }),
        n
      ]
    }
  );
}
function Xt({
  label: n,
  helperText: o,
  error: a,
  icon: r,
  type: i = "text",
  placeholder: s,
  value: b,
  onChange: l,
  disabled: d = !1,
  className: c = "",
  ...x
}) {
  return /* @__PURE__ */ t("div", { className: "w-full space-y-1.5 text-xs", children: [
    n && /* @__PURE__ */ e("label", { className: "block font-semibold text-slate-700 dark:text-slate-300", children: n }),
    /* @__PURE__ */ t("div", { className: "relative flex items-center", children: [
      r && /* @__PURE__ */ e("div", { className: "absolute left-3.5 pointer-events-none text-slate-400 dark:text-slate-500", children: /* @__PURE__ */ e(r, { className: "w-4 h-4" }) }),
      /* @__PURE__ */ e(
        "input",
        {
          type: i,
          value: b,
          onChange: l,
          placeholder: s,
          disabled: d,
          className: C(
            "w-full rounded-[var(--bds-radius,10px)] py-2 text-xs font-medium outline-none transition",
            r ? "pl-9 pr-3.5" : "px-3.5",
            a ? "bg-rose-50 border border-rose-300 text-rose-900 dark:bg-rose-950/50 dark:border-rose-800 dark:text-rose-100" : "bg-white border border-slate-300 text-slate-900 placeholder-slate-400 focus:border-[#0066FF] focus:ring-2 focus:ring-[#0066FF]/15 dark:bg-[#060B18] dark:border-[#1C284E] dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-[#00C2FF]",
            d && "opacity-50 cursor-not-allowed",
            c
          ),
          ...x
        }
      )
    ] }),
    a ? /* @__PURE__ */ e("p", { className: "text-[11px] text-rose-600 dark:text-rose-400 font-medium", children: a }) : o ? /* @__PURE__ */ e("p", { className: "text-[11px] text-slate-500 dark:text-slate-400", children: o }) : null
  ] });
}
function er({ checked: n = !1, onChange: o, label: a, description: r, disabled: i = !1 }) {
  return /* @__PURE__ */ t("label", { className: "flex items-start gap-3 cursor-pointer select-none", children: [
    /* @__PURE__ */ t("div", { className: "relative inline-flex items-center mt-0.5", children: [
      /* @__PURE__ */ e(
        "input",
        {
          type: "checkbox",
          checked: n,
          onChange: (s) => !i && o && o(s.target.checked),
          disabled: i,
          className: "sr-only peer"
        }
      ),
      /* @__PURE__ */ e("div", { className: "w-9 h-5 bg-slate-300 peer-focus:outline-none rounded-full peer dark:bg-[#1C284E] peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#0066FF]" })
    ] }),
    (a || r) && /* @__PURE__ */ t("div", { children: [
      a && /* @__PURE__ */ e("span", { className: "block text-xs font-semibold text-slate-800 dark:text-slate-200", children: a }),
      r && /* @__PURE__ */ e("span", { className: "block text-[11px] text-slate-500 dark:text-slate-400", children: r })
    ] })
  ] });
}
function tr({
  label: n,
  value: o,
  min: a = 0,
  max: r = 100,
  step: i = 1,
  unit: s = "",
  onChange: b,
  disabled: l = !1
}) {
  return /* @__PURE__ */ t("div", { className: "w-full space-y-1.5 text-xs", children: [
    /* @__PURE__ */ t("div", { className: "flex justify-between items-center font-medium", children: [
      /* @__PURE__ */ e("span", { className: "text-slate-700 dark:text-slate-300 font-semibold", children: n }),
      /* @__PURE__ */ t("span", { className: "font-mono font-bold text-[#0066FF] dark:text-[#00C2FF] tabular-nums", children: [
        o,
        s
      ] })
    ] }),
    /* @__PURE__ */ e(
      "input",
      {
        type: "range",
        min: a,
        max: r,
        step: i,
        value: o,
        onChange: (d) => b && b(Number(d.target.value)),
        disabled: l,
        className: "w-full accent-[#0066FF] cursor-pointer disabled:opacity-50"
      }
    )
  ] });
}
function rr({
  isOpen: n = !1,
  onClose: o,
  title: a = "Modal Dialog",
  children: r,
  footer: i,
  size: s = "md",
  // 'sm' | 'md' | 'lg' | 'xl'
  className: b = ""
}) {
  return I(() => {
    const d = (c) => {
      c.key === "Escape" && n && o && o();
    };
    return window.addEventListener("keydown", d), () => window.removeEventListener("keydown", d);
  }, [n, o]), n ? /* @__PURE__ */ e(
    "div",
    {
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": "bds-modal-title",
      className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 bg-[#060B18]/75 backdrop-blur-sm animate-fadeIn",
      onClick: o,
      children: /* @__PURE__ */ t(
        "div",
        {
          className: C(
            "w-full bg-white dark:bg-[#0B132B] border border-slate-200 dark:border-[#1C284E] rounded-t-2xl sm:rounded-[var(--bds-radius,10px)] shadow-2xl overflow-hidden flex flex-col max-h-[92dvh] transition-all border-t-2 border-t-[#0066FF]",
            {
              sm: "max-w-md",
              md: "max-w-lg",
              lg: "max-w-2xl",
              xl: "max-w-4xl"
            }[s],
            b
          ),
          onClick: (d) => d.stopPropagation(),
          children: [
            /* @__PURE__ */ t("div", { className: "px-5 py-4 border-b border-slate-100 dark:border-[#1C284E] flex items-center justify-between bg-slate-50/50 dark:bg-[#111C3D]/50", children: [
              /* @__PURE__ */ e("h3", { id: "bds-modal-title", className: "text-sm font-bold text-slate-900 dark:text-white tracking-tight", children: a }),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: o,
                  "aria-label": "Close Dialog",
                  className: "p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-[#1C284E] text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition",
                  children: /* @__PURE__ */ e(G, { className: "w-4 h-4" })
                }
              )
            ] }),
            /* @__PURE__ */ e("div", { className: "p-5 overflow-y-auto text-xs leading-relaxed text-slate-700 dark:text-slate-300", children: r }),
            i && /* @__PURE__ */ e("div", { className: "px-5 py-3.5 border-t border-slate-100 dark:border-[#1C284E] bg-slate-50 dark:bg-[#060B18]/80 flex items-center justify-end gap-2", children: i })
          ]
        }
      )
    }
  ) : null;
}
function ar({
  label: n,
  value: o,
  onChange: a,
  options: r = [],
  placeholder: i = "Select an option...",
  disabled: s = !1,
  className: b = ""
}) {
  return /* @__PURE__ */ t("div", { className: C("space-y-1.5", b), children: [
    n && /* @__PURE__ */ e("label", { className: "text-xs font-semibold text-slate-700 dark:text-slate-300 block", children: n }),
    /* @__PURE__ */ t("div", { className: "relative", children: [
      /* @__PURE__ */ t(
        "select",
        {
          value: o,
          onChange: (l) => a && a(l.target.value),
          disabled: s,
          className: "w-full appearance-none rounded-[var(--bds-radius,10px)] border border-slate-300 dark:border-[#1C284E] bg-white dark:bg-[#060B18] text-slate-800 dark:text-slate-100 text-xs px-3.5 py-2 pr-8 outline-none focus:border-[#0066FF] dark:focus:border-[#00C2FF] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition",
          children: [
            i && /* @__PURE__ */ e("option", { value: "", children: i }),
            r.map((l) => /* @__PURE__ */ e("option", { value: l.value || l, children: l.label || l }, l.value || l))
          ]
        }
      ),
      /* @__PURE__ */ e(W, { className: "w-4 h-4 text-slate-400 absolute right-2.5 top-2.5 pointer-events-none" })
    ] })
  ] });
}
function sr({
  checked: n = !1,
  indeterminate: o = !1,
  onChange: a,
  label: r,
  description: i,
  disabled: s = !1,
  className: b
}) {
  const l = ee(null);
  I(() => {
    l.current && (l.current.indeterminate = !!o);
  }, [o]);
  const d = n || o;
  return /* @__PURE__ */ t("label", { className: C("inline-flex items-start gap-2.5 select-none", s ? "opacity-50 cursor-not-allowed" : "cursor-pointer", b), children: [
    /* @__PURE__ */ t("span", { className: "relative inline-flex items-center justify-center mt-0.5", children: [
      /* @__PURE__ */ e(
        "input",
        {
          ref: l,
          type: "checkbox",
          checked: n,
          disabled: s,
          onChange: (c) => !s && a && a(c.target.checked),
          className: "sr-only peer"
        }
      ),
      /* @__PURE__ */ e(
        "span",
        {
          className: C(
            "w-4 h-4 rounded-[4px] border flex items-center justify-center transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#0066FF]/40",
            d ? "bg-[#0066FF] border-[#0066FF] text-white" : "bg-white dark:bg-[#0B132B] border-slate-300 dark:border-[#2A3B6E]"
          ),
          children: o ? /* @__PURE__ */ e($e, { className: "w-3 h-3 stroke-[3]" }) : n ? /* @__PURE__ */ e(_, { className: "w-3 h-3 stroke-[3]" }) : null
        }
      )
    ] }),
    (r || i) && /* @__PURE__ */ t("span", { className: "leading-snug", children: [
      r && /* @__PURE__ */ e("span", { className: "block text-xs font-semibold text-slate-800 dark:text-slate-200", children: r }),
      i && /* @__PURE__ */ e("span", { className: "block text-[11px] text-slate-500 dark:text-slate-400", children: i })
    ] })
  ] });
}
const Fe = {
  top: "bottom-full left-1/2 -translate-x-1/2 mb-1.5",
  bottom: "top-full left-1/2 -translate-x-1/2 mt-1.5",
  left: "right-full top-1/2 -translate-y-1/2 mr-1.5",
  right: "left-full top-1/2 -translate-y-1/2 ml-1.5"
};
function lr({ content: n, placement: o = "top", children: a, className: r }) {
  const [i, s] = N(!1);
  return n ? /* @__PURE__ */ t(
    "span",
    {
      className: C("relative inline-flex items-center", r),
      onMouseEnter: () => s(!0),
      onMouseLeave: () => s(!1),
      onFocus: () => s(!0),
      onBlur: () => s(!1),
      children: [
        a,
        i && /* @__PURE__ */ e(
          "span",
          {
            role: "tooltip",
            className: C(
              "pointer-events-none absolute z-50 whitespace-nowrap rounded-md px-2.5 py-1 text-[11px] font-medium shadow-md",
              "bg-slate-900 text-white border border-slate-700 dark:bg-[#0B132B] dark:text-slate-100 dark:border-[#1C284E]",
              Fe[o] || Fe.top
            ),
            children: n
          }
        )
      ]
    }
  ) : a;
}
function dr({ trigger: n, items: o = [], align: a = "right", className: r }) {
  const [i, s] = N(!1), b = ee(null);
  return I(() => {
    if (!i) return;
    const l = (c) => {
      b.current && !b.current.contains(c.target) && s(!1);
    }, d = (c) => {
      c.key === "Escape" && s(!1);
    };
    return document.addEventListener("mousedown", l), document.addEventListener("keydown", d), () => {
      document.removeEventListener("mousedown", l), document.removeEventListener("keydown", d);
    };
  }, [i]), /* @__PURE__ */ t("div", { ref: b, className: C("relative inline-block text-left", r), children: [
    /* @__PURE__ */ e("div", { onClick: () => s((l) => !l), className: "inline-flex cursor-pointer", children: n }),
    i && /* @__PURE__ */ e(
      "div",
      {
        role: "menu",
        className: C(
          "absolute z-50 mt-1.5 min-w-[180px] rounded-lg border bg-white dark:bg-[#0B132B] border-slate-200 dark:border-[#1C284E] py-1 shadow-lg",
          a === "left" ? "left-0" : "right-0"
        ),
        children: o.map((l, d) => {
          if (l.divider)
            return /* @__PURE__ */ e("div", { className: "my-1 border-t border-slate-200 dark:border-[#1C284E]" }, `div_${d}`);
          const c = l.icon;
          return /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              role: "menuitem",
              disabled: l.disabled,
              onClick: () => {
                l.disabled || (s(!1), l.onClick && l.onClick());
              },
              className: C(
                "w-full flex items-center gap-2 px-3 py-1.5 text-left text-xs transition-colors",
                l.disabled ? "opacity-45 cursor-not-allowed text-slate-400" : l.danger ? "text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10" : "text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1C284E]/60"
              ),
              children: [
                c && /* @__PURE__ */ e(c, { className: "w-3.5 h-3.5 shrink-0" }),
                /* @__PURE__ */ e("span", { className: "flex-1 truncate font-medium", children: l.label }),
                l.shortcut && /* @__PURE__ */ e("span", { className: "text-[10px] font-mono text-slate-400 dark:text-slate-500", children: l.shortcut })
              ]
            },
            l.key || l.label || d
          );
        })
      }
    )
  ] });
}
function yt(n, o) {
  if (o <= 7)
    return Array.from({ length: o }, (s, b) => b + 1);
  const a = [1], r = Math.max(2, n - 1), i = Math.min(o - 1, n + 1);
  r > 2 && a.push("ellipsis-left");
  for (let s = r; s <= i; s++) a.push(s);
  return i < o - 1 && a.push("ellipsis-right"), a.push(o), a;
}
function nr({
  page: n = 1,
  totalPages: o = 1,
  totalItems: a,
  onPageChange: r,
  className: i
}) {
  const s = Math.max(1, o), b = Math.min(Math.max(1, n), s), l = yt(b, s), d = (x) => {
    x >= 1 && x <= s && x !== b && r && r(x);
  }, c = "min-w-[28px] h-7 px-2 rounded-md text-xs font-mono font-medium inline-flex items-center justify-center transition-colors border";
  return /* @__PURE__ */ t("nav", { "aria-label": "Pagination", className: C("flex items-center justify-between gap-3 flex-wrap", i), children: [
    a !== void 0 && /* @__PURE__ */ t("span", { className: "text-xs font-mono text-slate-500 dark:text-slate-400", children: [
      "Total ",
      /* @__PURE__ */ e("strong", { className: "text-slate-800 dark:text-slate-200", children: Number(a).toLocaleString() })
    ] }),
    /* @__PURE__ */ t("div", { className: "flex items-center gap-1 ml-auto", children: [
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          onClick: () => d(b - 1),
          disabled: b <= 1,
          "aria-label": "Previous page",
          className: C(
            c,
            "border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] text-slate-600 dark:text-slate-300",
            b <= 1 ? "opacity-40 cursor-not-allowed" : "hover:bg-slate-100 dark:hover:bg-[#1C284E]"
          ),
          children: /* @__PURE__ */ e(te, { className: "w-3.5 h-3.5" })
        }
      ),
      l.map(
        (x, h) => typeof x == "string" ? /* @__PURE__ */ e("span", { className: "px-1.5 text-xs text-slate-400 select-none", children: "…" }, `${x}_${h}`) : /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            "aria-current": x === b ? "page" : void 0,
            onClick: () => d(x),
            className: C(
              c,
              x === b ? "bg-[#0066FF] border-[#0066FF] text-white" : "border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#1C284E]"
            ),
            children: x
          },
          x
        )
      ),
      /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          onClick: () => d(b + 1),
          disabled: b >= s,
          "aria-label": "Next page",
          className: C(
            c,
            "border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] text-slate-600 dark:text-slate-300",
            b >= s ? "opacity-40 cursor-not-allowed" : "hover:bg-slate-100 dark:hover:bg-[#1C284E]"
          ),
          children: /* @__PURE__ */ e(J, { className: "w-3.5 h-3.5" })
        }
      )
    ] })
  ] });
}
const Oe = De(null), ve = {
  info: {
    icon: le,
    iconClass: "text-[#0066FF] dark:text-sky-400",
    border: "border-slate-200 dark:border-[#1C284E]"
  },
  success: {
    icon: Z,
    iconClass: "text-emerald-600 dark:text-emerald-400",
    border: "border-emerald-200 dark:border-emerald-500/30"
  },
  warning: {
    icon: Q,
    iconClass: "text-amber-600 dark:text-amber-400",
    border: "border-amber-200 dark:border-amber-500/30"
  },
  error: {
    icon: Te,
    iconClass: "text-rose-600 dark:text-rose-400",
    border: "border-rose-200 dark:border-rose-500/30"
  }
};
function or({ children: n, maxToasts: o = 5, position: a = "bottom-right" }) {
  const [r, i] = N([]), s = z((d) => {
    i((c) => c.filter((x) => x.id !== d));
  }, []), b = z(({ title: d, description: c, variant: x = "info", duration: h = 4e3 }) => {
    const f = `bds_toast_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    return i((m) => [...m.slice(-(o - 1)), { id: f, title: d, description: c, variant: x }]), h > 0 && setTimeout(() => s(f), h), f;
  }, [s, o]), l = a === "top-right" ? "top-4 right-4" : a === "top-center" ? "top-4 left-1/2 -translate-x-1/2" : a === "bottom-left" ? "bottom-4 left-4" : "bottom-4 right-4";
  return /* @__PURE__ */ t(Oe.Provider, { value: { toast: b, dismiss: s }, children: [
    n,
    /* @__PURE__ */ e(
      "div",
      {
        role: "region",
        "aria-label": "Notifications",
        className: C("fixed z-[100] flex flex-col gap-2 w-80 max-w-[calc(100vw-2rem)] pointer-events-none", l),
        children: r.map((d) => {
          const c = ve[d.variant] || ve.info, x = c.icon;
          return /* @__PURE__ */ t(
            "div",
            {
              role: "status",
              className: C(
                "pointer-events-auto flex items-start gap-2.5 rounded-lg border bg-white dark:bg-[#0B132B] px-3.5 py-3 shadow-lg",
                c.border
              ),
              children: [
                /* @__PURE__ */ e(x, { className: C("w-4 h-4 mt-0.5 shrink-0", c.iconClass) }),
                /* @__PURE__ */ t("div", { className: "flex-1 min-w-0", children: [
                  d.title && /* @__PURE__ */ e("div", { className: "text-xs font-semibold text-slate-900 dark:text-slate-100 leading-snug", children: d.title }),
                  d.description && /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 leading-snug", children: d.description })
                ] }),
                /* @__PURE__ */ e(
                  "button",
                  {
                    type: "button",
                    onClick: () => s(d.id),
                    "aria-label": "Dismiss notification",
                    className: "text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-0.5 rounded",
                    children: /* @__PURE__ */ e(G, { className: "w-3.5 h-3.5" })
                  }
                )
              ]
            },
            d.id
          );
        })
      }
    )
  ] });
}
function ir() {
  const n = Pe(Oe);
  if (!n)
    throw new Error("useBdsToast must be used within a BdsToastProvider");
  return n;
}
function cr({
  direction: n = "horizontal",
  initialSplit: o = 50,
  minSize: a = 15,
  stackOnMobile: r = !0,
  leftPane: i,
  rightPane: s,
  className: b = ""
}) {
  const [l, d] = N(o), [c, x] = N(!1), [h, f] = N(null), [m, g] = N(!1), p = ee(null);
  I(() => {
    var u;
    if (!r || typeof window > "u") return;
    const v = window.matchMedia("(max-width: 767px)"), D = () => g(v.matches);
    return D(), (u = v.addEventListener) == null || u.call(v, "change", D), () => {
      var A;
      return (A = v.removeEventListener) == null ? void 0 : A.call(v, "change", D);
    };
  }, [r]);
  const w = n === "horizontal" && !m, k = z((v) => {
    v.preventDefault(), x(!0);
  }, []), y = z(
    (v) => {
      if (!c || !p.current) return;
      const D = p.current.getBoundingClientRect();
      let u;
      w ? u = (v.clientX - D.left) / D.width * 100 : u = (v.clientY - D.top) / D.height * 100, u >= a && u <= 100 - a && (d(u), f(null));
    },
    [c, w, a]
  ), E = z(() => {
    x(!1);
  }, []);
  I(() => (c && (window.addEventListener("pointermove", y), window.addEventListener("pointerup", E)), () => {
    window.removeEventListener("pointermove", y), window.removeEventListener("pointerup", E);
  }), [c, y, E]);
  const P = h === "left" ? 0 : h === "right" ? 100 : l, F = 100 - P;
  return /* @__PURE__ */ t(
    "div",
    {
      ref: p,
      className: `relative flex ${w ? "flex-row" : "flex-col"} w-full h-full min-h-[360px] overflow-hidden rounded-xl border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] ${b}`,
      children: [
        /* @__PURE__ */ e(
          "div",
          {
            style: {
              [w ? "width" : "height"]: m ? "auto" : `${P}%`,
              display: h === "left" ? "none" : "block"
            },
            className: "overflow-auto relative transition-[width,height] duration-75 ease-out",
            children: i
          }
        ),
        /* @__PURE__ */ t(
          "div",
          {
            onPointerDown: k,
            className: `relative z-20 flex items-center justify-center select-none touch-none transition-colors ${w ? "w-2 hover:w-2.5 cursor-col-resize border-x border-slate-200 dark:border-[#1C284E] bg-slate-100 dark:bg-[#060B18] hover:bg-[#0066FF]/20 dark:hover:bg-[#00C2FF]/30" : "h-2 hover:h-2.5 cursor-row-resize border-y border-slate-200 dark:border-[#1C284E] bg-slate-100 dark:bg-[#060B18] hover:bg-[#0066FF]/20 dark:hover:bg-[#00C2FF]/30"} ${c ? "bg-[#0066FF]/30 dark:bg-[#00C2FF]/40" : ""}`,
            children: [
              w ? /* @__PURE__ */ e(We, { className: "w-3 h-3 text-slate-400 dark:text-slate-500 opacity-60" }) : /* @__PURE__ */ e(Je, { className: "w-3 h-3 text-slate-400 dark:text-slate-500 opacity-60" }),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: (v) => {
                    v.stopPropagation(), f((D) => D === "left" ? null : "left");
                  },
                  className: "absolute -top-3 z-30 p-0.5 rounded bg-slate-200 dark:bg-[#111C3D] hover:bg-slate-300 dark:hover:bg-[#1C284E] text-slate-600 dark:text-slate-300 shadow-sm",
                  title: "Toggle Pane",
                  children: w ? h === "left" ? /* @__PURE__ */ e(J, { className: "w-3 h-3" }) : /* @__PURE__ */ e(te, { className: "w-3 h-3" }) : h === "left" ? /* @__PURE__ */ e(W, { className: "w-3 h-3" }) : /* @__PURE__ */ e(X, { className: "w-3 h-3" })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ e(
          "div",
          {
            style: {
              [w ? "width" : "height"]: `${F}%`,
              display: h === "right" ? "none" : "block"
            },
            className: "overflow-auto relative flex-1 transition-[width,height] duration-75 ease-out",
            children: s
          }
        )
      ]
    }
  );
}
function Ct({
  width: n = "100%",
  height: o = "140px",
  variant: a = "radar",
  rounded: r = "rounded-xl",
  lines: i = 1,
  className: s = ""
}) {
  const b = a === "radar";
  return i > 1 ? /* @__PURE__ */ e("div", { className: `space-y-3 w-full ${s}`, children: Array.from({ length: i }).map((l, d) => /* @__PURE__ */ e(
    Ct,
    {
      width: d === i - 1 ? "70%" : n,
      height: o,
      variant: a,
      rounded: r
    },
    d
  )) }) : /* @__PURE__ */ t(
    "div",
    {
      style: { width: n, height: o },
      className: `relative overflow-hidden ${r} border border-slate-200/60 dark:border-[#1C284E]/70 bg-slate-100 dark:bg-[#0B132B]/80 ${a === "pulse" ? "animate-pulse" : ""} ${s}`,
      children: [
        /* @__PURE__ */ e("div", { className: "absolute inset-0 opacity-[0.03] dark:opacity-[0.06] bg-[radial-gradient(#00C2FF_1px,transparent_1px)] [background-size:16px_16px]" }),
        b && /* @__PURE__ */ e("div", { className: "absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-[#00C2FF]/15 to-transparent pointer-events-none animate-bds-radar" }),
        /* @__PURE__ */ e("div", { className: "absolute inset-0 bg-gradient-to-r from-transparent via-white/10 dark:via-white/5 to-transparent -translate-x-full animate-[shimmer_2.5s_infinite]" })
      ]
    }
  );
}
function br({
  columns: n = [],
  data: o = [],
  showDiodes: a = !0,
  searchable: r = !0,
  pageSize: i = 10,
  onRowClick: s,
  className: b = ""
}) {
  const [l, d] = N(""), [c, x] = N(null), [h, f] = N("asc"), [m, g] = N(1), p = O(() => {
    if (!l.trim()) return o;
    const F = l.toLowerCase();
    return o.filter(
      (v) => Object.values(v).some(
        (D) => String(D).toLowerCase().includes(F)
      )
    );
  }, [o, l]), w = O(() => c ? [...p].sort((F, v) => {
    const D = F[c], u = v[c];
    if (D === u) return 0;
    if (D == null) return 1;
    if (u == null) return -1;
    const A = D > u ? 1 : -1;
    return h === "asc" ? A : -A;
  }) : p, [p, c, h]), k = Math.ceil(w.length / i) || 1, y = O(() => {
    const F = (m - 1) * i;
    return w.slice(F, F + i);
  }, [w, m, i]), E = (F) => {
    c === F ? f((v) => v === "asc" ? "desc" : "asc") : (x(F), f("asc"));
  }, P = (F) => {
    const v = String(F).toUpperCase();
    return v.includes("CRIT") || v.includes("ERR") || v.includes("BLOCK") || v.includes("FAIL") ? /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-rose-500/10 text-rose-500 border border-rose-500/20", children: [
      /* @__PURE__ */ e("span", { className: "w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" }),
      /* @__PURE__ */ e("span", { className: "w-1.5 h-1.5 -ml-3 rounded-full bg-rose-500" }),
      F
    ] }) : v.includes("WARN") || v.includes("DEGRAD") || v.includes("HIGH") ? /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/10 text-amber-500 border border-amber-500/20", children: [
      /* @__PURE__ */ e("span", { className: "w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" }),
      F
    ] }) : v.includes("NOMINAL") || v.includes("OK") || v.includes("SAFE") || v.includes("SUCCESS") ? /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20", children: [
      /* @__PURE__ */ e("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-500" }),
      F
    ] }) : /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#00C2FF]/10 text-[#00C2FF] border border-[#00C2FF]/20", children: [
      /* @__PURE__ */ e("span", { className: "w-1.5 h-1.5 rounded-full bg-[#00C2FF]" }),
      F
    ] });
  };
  return /* @__PURE__ */ t("div", { className: `flex flex-col w-full rounded-xl border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] overflow-hidden ${b}`, children: [
    r && /* @__PURE__ */ t("div", { className: "flex items-center justify-between p-3.5 border-b border-slate-200 dark:border-[#1C284E] bg-slate-50/50 dark:bg-[#060B18]/60", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ e(de, { className: "w-4 h-4 text-[#0066FF] dark:text-[#00C2FF]" }),
        /* @__PURE__ */ t("span", { className: "text-xs font-bold tracking-wider text-slate-700 dark:text-slate-300 uppercase", children: [
          "실시간 텔레메트리 스트림 (",
          w.length,
          "건)"
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "relative w-64", children: [
        /* @__PURE__ */ e(q, { className: "absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" }),
        /* @__PURE__ */ e(
          "input",
          {
            type: "text",
            value: l,
            onChange: (F) => {
              d(F.target.value), g(1);
            },
            placeholder: "IP, 위협 벡터, 상태 검색...",
            className: "w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] text-slate-800 dark:text-slate-200 focus:outline-none focus:border-[#0066FF] dark:focus:border-[#00C2FF]"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ e("div", { className: "overflow-x-auto w-full", children: /* @__PURE__ */ t("table", { className: "w-full text-left border-collapse text-xs", children: [
      /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ e("tr", { className: "border-b border-slate-200 dark:border-[#1C284E] bg-slate-100/60 dark:bg-[#111C3D]/80 text-slate-500 dark:text-slate-400 font-medium", children: n.map((F) => /* @__PURE__ */ e(
        "th",
        {
          style: { width: F.width },
          onClick: () => F.sortable && E(F.key),
          className: `p-3 ${F.sortable ? "cursor-pointer hover:text-slate-800 dark:hover:text-slate-200 select-none" : ""} ${F.align === "right" ? "text-right" : F.align === "center" ? "text-center" : "text-left"}`,
          children: /* @__PURE__ */ t("div", { className: `inline-flex items-center gap-1 ${F.align === "right" ? "justify-end" : F.align === "center" ? "justify-center" : ""}`, children: [
            /* @__PURE__ */ e("span", { children: F.title }),
            F.sortable && /* @__PURE__ */ e("span", { className: "text-slate-400", children: c === F.key ? h === "asc" ? /* @__PURE__ */ e(X, { className: "w-3 h-3 text-[#0066FF] dark:text-[#00C2FF]" }) : /* @__PURE__ */ e(W, { className: "w-3 h-3 text-[#0066FF] dark:text-[#00C2FF]" }) : /* @__PURE__ */ e(X, { className: "w-3 h-3 opacity-30" }) })
          ] })
        },
        F.key
      )) }) }),
      /* @__PURE__ */ e("tbody", { className: "divide-y divide-slate-100 dark:divide-[#1C284E]/50 font-mono", children: y.length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: n.length, className: "text-center py-8 text-slate-400 dark:text-slate-500 font-sans text-xs", children: "탐지된 텔레메트리 데이터가 없습니다." }) }) : y.map((F, v) => /* @__PURE__ */ e(
        "tr",
        {
          onClick: () => s && s(F),
          className: `transition-colors hover:bg-slate-50 dark:hover:bg-[#111C3D]/60 ${s ? "cursor-pointer" : ""}`,
          children: n.map((D) => {
            const u = F[D.key], A = D.key.toLowerCase().includes("status") || D.key.toLowerCase().includes("threat") || D.key.toLowerCase().includes("level");
            return /* @__PURE__ */ e(
              "td",
              {
                className: `p-3 text-slate-800 dark:text-slate-200 ${D.align === "right" ? "text-right" : D.align === "center" ? "text-center" : "text-left"}`,
                children: a && A ? P(u) : u
              },
              D.key
            );
          })
        },
        F.id || v
      )) })
    ] }) }),
    k > 1 && /* @__PURE__ */ t("div", { className: "flex items-center justify-between p-3 border-t border-slate-200 dark:border-[#1C284E] bg-slate-50/50 dark:bg-[#060B18]/60 text-xs text-slate-500 dark:text-slate-400", children: [
      /* @__PURE__ */ t("span", { children: [
        "페이지 ",
        m,
        " / ",
        k
      ] }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-1", children: [
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: m <= 1,
            onClick: () => g((F) => Math.max(1, F - 1)),
            className: "p-1 rounded hover:bg-slate-200 dark:hover:bg-[#1C284E] disabled:opacity-40 disabled:pointer-events-none",
            children: /* @__PURE__ */ e(te, { className: "w-4 h-4" })
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: m >= k,
            onClick: () => g((F) => Math.min(k, F + 1)),
            className: "p-1 rounded hover:bg-slate-200 dark:hover:bg-[#1C284E] disabled:opacity-40 disabled:pointer-events-none",
            children: /* @__PURE__ */ e(J, { className: "w-4 h-4" })
          }
        )
      ] })
    ] })
  ] });
}
function mr({
  isOpen: n = !1,
  onClose: o,
  title: a,
  subtitle: r,
  width: i = "480px",
  children: s,
  footer: b,
  className: l = ""
}) {
  const d = z(
    (c) => {
      c.key === "Escape" && n && o && o();
    },
    [n, o]
  );
  return I(() => (n ? (document.body.style.overflow = "hidden", window.addEventListener("keydown", d)) : document.body.style.overflow = "", () => {
    document.body.style.overflow = "", window.removeEventListener("keydown", d);
  }), [n, d]), n ? /* @__PURE__ */ t("div", { className: "fixed inset-0 z-50 overflow-hidden flex justify-end animate-fadeIn", children: [
    /* @__PURE__ */ e(
      "div",
      {
        onClick: o,
        className: "fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
      }
    ),
    /* @__PURE__ */ t(
      "div",
      {
        style: { width: i, maxWidth: "100vw" },
        className: `relative z-10 flex flex-col h-full bg-white dark:bg-[#0B132B] border-l border-slate-200 dark:border-[#1C284E] shadow-2xl transition-transform duration-300 ease-in-out ${l}`,
        children: [
          /* @__PURE__ */ t("div", { className: "flex items-start justify-between p-5 border-b border-slate-200 dark:border-[#1C284E] bg-slate-50/60 dark:bg-[#060B18]/70", children: [
            /* @__PURE__ */ t("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ e("div", { className: "p-2 rounded-lg bg-[#0066FF]/10 dark:bg-[#00C2FF]/10 text-[#0066FF] dark:text-[#00C2FF]", children: /* @__PURE__ */ e(Le, { className: "w-5 h-5" }) }),
              /* @__PURE__ */ t("div", { children: [
                /* @__PURE__ */ e("h2", { className: "text-sm font-bold text-slate-900 dark:text-white tracking-tight", children: a }),
                r && /* @__PURE__ */ e("p", { className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5", children: r })
              ] })
            ] }),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: o,
                className: "p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1C284E] transition-colors",
                children: /* @__PURE__ */ e(G, { className: "w-4 h-4" })
              }
            )
          ] }),
          /* @__PURE__ */ e("div", { className: "flex-1 overflow-y-auto p-5 space-y-4", children: s }),
          b && /* @__PURE__ */ e("div", { className: "p-4 border-t border-slate-200 dark:border-[#1C284E] bg-slate-50/60 dark:bg-[#060B18]/70 flex items-center justify-end gap-2", children: b })
        ]
      }
    )
  ] }) : null;
}
function xr({
  title: n = "PO-2026-SAP-8892",
  subtitle: o = "Enterprise Cloud Infrastructure & AI GPU Cluster Supply Contract",
  status: a = { label: "Approved & Posted", variant: "success" },
  attributes: r = [
    { label: "Company Code", value: "1000 (Blueward HQ)" },
    { label: "Vendor", value: "104920 (NVIDIA Enterprise)" },
    { label: "Purchasing Group", value: "PG-01 (Cloud Infra)" },
    { label: "Created By", value: "J.H. Yoon (SAP Architect)" }
  ],
  kpis: i = [
    { label: "Net Order Value", value: "$1,420,000.00", change: "+12.4%", isPositive: !0 },
    { label: "Tax Amount (10%)", value: "$142,000.00", subtext: "Tax Code: V0" },
    { label: "Delivery Progress", value: "85.0%", subtext: "17 of 20 Nodes Delivered" }
  ],
  actions: s,
  className: b = ""
}) {
  const l = (d) => {
    switch (d) {
      case "success":
        return "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70";
      case "warning":
        return "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/70";
      case "error":
        return "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/70";
      default:
        return "bg-[#EFF6FF] text-[#0066FF] border-[#BFDBFE] dark:bg-[#0066FF]/15 dark:text-[#00C2FF] dark:border-[#0066FF]/35";
    }
  };
  return /* @__PURE__ */ t("div", { className: `rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] shadow-bds-card overflow-hidden border-t-2 border-t-[#0066FF] ${b}`, children: [
    /* @__PURE__ */ t("div", { className: "p-6 border-b border-slate-100 dark:border-[#1C284E] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4", children: [
      /* @__PURE__ */ t("div", { className: "flex items-start gap-4", children: [
        /* @__PURE__ */ e("div", { className: "w-12 h-12 rounded-xl bg-[#0066FF] text-white flex items-center justify-center shadow-sm shrink-0", children: /* @__PURE__ */ e(Qe, { className: "w-6 h-6" }) }),
        /* @__PURE__ */ t("div", { className: "space-y-1", children: [
          /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-2.5", children: [
            /* @__PURE__ */ e("h2", { className: "text-xl font-extrabold font-mono tracking-tight text-slate-900 dark:text-white tabular-nums", children: n }),
            a && /* @__PURE__ */ t("span", { className: `inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-bold border ${l(a.variant)}`, children: [
              a.variant === "success" && /* @__PURE__ */ e(Z, { className: "w-3.5 h-3.5" }),
              a.variant === "warning" && /* @__PURE__ */ e(ne, { className: "w-3.5 h-3.5" }),
              a.variant === "error" && /* @__PURE__ */ e(Q, { className: "w-3.5 h-3.5" }),
              a.label
            ] })
          ] }),
          /* @__PURE__ */ e("p", { className: "text-xs text-slate-500 dark:text-slate-400 font-medium", children: o })
        ] })
      ] }),
      s && /* @__PURE__ */ e("div", { className: "flex flex-wrap items-center gap-2", children: s })
    ] }),
    /* @__PURE__ */ t("div", { className: "p-6 bg-slate-50/50 dark:bg-[#060B18]/60 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center", children: [
      /* @__PURE__ */ e("div", { className: "lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4", children: r.map((d, c) => /* @__PURE__ */ t("div", { className: "space-y-1", children: [
        /* @__PURE__ */ e("span", { className: "text-[11px] font-semibold text-slate-400 dark:text-slate-500 block", children: d.label }),
        /* @__PURE__ */ e("span", { className: "text-xs font-bold text-slate-800 dark:text-slate-200 font-mono block truncate tabular-nums", children: d.value })
      ] }, c)) }),
      /* @__PURE__ */ e("div", { className: "lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-[#1C284E] lg:pl-6", children: i.map((d, c) => /* @__PURE__ */ t("div", { className: "space-y-0.5", children: [
        /* @__PURE__ */ e("span", { className: "text-[11px] font-semibold text-slate-400 dark:text-slate-500 block", children: d.label }),
        /* @__PURE__ */ e("div", { className: "text-base font-extrabold font-mono text-[#0066FF] dark:text-[#00C2FF] tracking-tight tabular-nums", children: d.value }),
        d.change && /* @__PURE__ */ t("span", { className: `text-[10px] font-bold font-mono tabular-nums ${d.isPositive ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`, children: [
          d.change,
          " vs Budget"
        ] }),
        d.subtext && /* @__PURE__ */ e("span", { className: "text-[10px] text-slate-400 block font-mono", children: d.subtext })
      ] }, c)) })
    ] })
  ] });
}
const Et = /* @__PURE__ */ new Set([
  "posted",
  "active",
  "completed",
  "approved",
  "online",
  "healthy",
  "승인완료",
  "승인 완료",
  "전기완료",
  "정상",
  "가동중",
  "검증완료"
]), Bt = /* @__PURE__ */ new Set([
  "pending",
  "in review",
  "warning",
  "degraded",
  "processing",
  "결재대기",
  "결재 대기",
  "검토중",
  "주의",
  "대기"
]), St = /* @__PURE__ */ new Set([
  "rejected",
  "error",
  "failed",
  "critical",
  "blocked",
  "반려",
  "오류",
  "장애",
  "차단",
  "실패"
]);
function At(n) {
  const o = String(n || "").trim().toLowerCase();
  return Et.has(o) ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70" : Bt.has(o) ? "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/70" : St.has(o) ? "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/70" : "bg-[#EFF6FF] text-[#0066FF] border-[#BFDBFE] dark:bg-[#0066FF]/15 dark:text-[#00C2FF] dark:border-[#0066FF]/35";
}
function ur({
  columns: n = [],
  data: o = [],
  selectable: a = !0,
  pageSize: r = 5,
  rowKey: i,
  onRowClick: s,
  onSelectionChange: b,
  onSelectRow: l,
  className: d = ""
}) {
  const [c, x] = N({ key: null, direction: null }), [h, f] = N([]), [m, g] = N(1), p = (u, A) => i ? typeof i == "function" ? i(u, A) : u[i] : u.id ?? u.key ?? u._id ?? `row-${A}`, w = (u) => {
    f(u), b && b(u), l && l(u);
  }, k = (u, A) => {
    if (A === !1) return;
    let $ = "asc";
    c.key === u && c.direction === "asc" ? $ = "desc" : c.key === u && c.direction === "desc" && ($ = null), x({ key: $ ? u : null, direction: $ });
  }, y = O(() => !c.key || !c.direction ? o : [...o].sort((u, A) => {
    const $ = u[c.key], R = A[c.key];
    return $ < R ? c.direction === "asc" ? -1 : 1 : $ > R ? c.direction === "asc" ? 1 : -1 : 0;
  }), [o, c]), E = Math.max(1, Math.ceil(y.length / r)), P = O(() => {
    const u = (m - 1) * r;
    return y.slice(u, u + r);
  }, [y, m, r]), F = P.length > 0 && P.every(
    (u, A) => h.includes(p(u, (m - 1) * r + A))
  ), v = () => {
    const u = P.map(
      (A, $) => p(A, (m - 1) * r + $)
    );
    if (F) {
      const A = h.filter(($) => !u.includes($));
      w(A);
    } else {
      const A = Array.from(/* @__PURE__ */ new Set([...h, ...u]));
      w(A);
    }
  }, D = (u, A) => {
    A.stopPropagation();
    const $ = h.includes(u) ? h.filter((R) => R !== u) : [...h, u];
    w($);
  };
  return /* @__PURE__ */ t("div", { className: `rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] overflow-hidden shadow-bds-card ${d}`, children: [
    /* @__PURE__ */ t("div", { className: "px-5 py-3 border-b border-slate-200 dark:border-[#1C284E] flex items-center justify-between bg-slate-50/60 dark:bg-[#111C3D]/50 text-xs", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ t("span", { className: "font-bold text-slate-700 dark:text-slate-200", children: [
          "Total Records (",
          y.length,
          ")"
        ] }),
        h.length > 0 && /* @__PURE__ */ t("span", { className: "px-2 py-0.5 rounded bg-[#EFF6FF] dark:bg-[#0066FF]/20 text-[#0066FF] dark:text-[#00C2FF] font-mono font-semibold text-[11px] tabular-nums", children: [
          h.length,
          " selected"
        ] })
      ] }),
      /* @__PURE__ */ e("div", { className: "text-slate-400 font-mono text-[11px]", children: "SAP ALV Grid · BDS v2.0" })
    ] }),
    /* @__PURE__ */ e("div", { className: "overflow-x-auto", children: /* @__PURE__ */ t("table", { className: "w-full text-left border-collapse text-xs", children: [
      /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { className: "border-b border-slate-200 dark:border-[#1C284E] bg-slate-50 dark:bg-[#060B18] text-slate-500 dark:text-slate-400 font-semibold", children: [
        a && /* @__PURE__ */ e("th", { className: "py-3 px-4 w-10 text-center", children: /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: v,
            "aria-label": "Select all rows",
            className: `w-4 h-4 rounded flex items-center justify-center border transition ${F ? "bg-[#0066FF] border-[#0066FF] text-white" : "border-slate-300 dark:border-[#263563] bg-white dark:bg-[#0B132B]"}`,
            children: F && /* @__PURE__ */ e(_, { className: "w-3 h-3 stroke-[3]" })
          }
        ) }),
        n.map((u) => {
          const A = c.key === u.key;
          return /* @__PURE__ */ e(
            "th",
            {
              onClick: () => k(u.key, u.sortable),
              className: `py-3 px-4 select-none ${u.sortable !== !1 ? "cursor-pointer hover:text-slate-900 dark:hover:text-white" : ""} ${u.align === "right" ? "text-right" : u.align === "center" ? "text-center" : "text-left"}`,
              style: { width: u.width },
              children: /* @__PURE__ */ t("div", { className: `inline-flex items-center gap-1.5 ${u.align === "right" ? "justify-end" : ""}`, children: [
                /* @__PURE__ */ e("span", { children: u.label || u.title }),
                u.sortable !== !1 && /* @__PURE__ */ e("span", { className: "text-slate-400", children: A && c.direction === "asc" ? /* @__PURE__ */ e(Ze, { className: "w-3.5 h-3.5 text-[#0066FF] dark:text-[#00C2FF]" }) : A && c.direction === "desc" ? /* @__PURE__ */ e(Re, { className: "w-3.5 h-3.5 text-[#0066FF] dark:text-[#00C2FF]" }) : /* @__PURE__ */ e(qe, { className: "w-3 h-3 opacity-40" }) })
              ] })
            },
            u.key
          );
        })
      ] }) }),
      /* @__PURE__ */ e("tbody", { className: "divide-y divide-slate-200/60 dark:divide-[#1C284E]/70", children: P.map((u, A) => {
        const $ = p(u, (m - 1) * r + A), R = h.includes($);
        return /* @__PURE__ */ t(
          "tr",
          {
            onClick: () => s && s(u),
            className: `transition ${R ? "bg-[#EFF6FF]/60 dark:bg-[#0066FF]/15" : "hover:bg-slate-50 dark:hover:bg-[#111C3D]/60"} ${s ? "cursor-pointer" : ""}`,
            children: [
              a && /* @__PURE__ */ e("td", { className: "py-3 px-4 text-center", children: /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: (L) => D($, L),
                  "aria-label": `Select row ${$}`,
                  className: `w-4 h-4 rounded flex items-center justify-center border transition ${R ? "bg-[#0066FF] border-[#0066FF] text-white" : "border-slate-300 dark:border-[#263563] bg-white dark:bg-[#060B18]"}`,
                  children: R && /* @__PURE__ */ e(_, { className: "w-3 h-3 stroke-[3]" })
                }
              ) }),
              n.map((L) => /* @__PURE__ */ e(
                "td",
                {
                  className: `py-3 px-4 ${L.mono || L.align === "right" ? "font-mono text-[11px] tabular-nums" : "font-sans"} ${L.align === "right" ? "text-right font-semibold" : L.align === "center" ? "text-center" : "text-left"} text-slate-700 dark:text-slate-200`,
                  children: typeof L.render == "function" ? L.render(u[L.key], u) : L.key === "status" ? /* @__PURE__ */ e("span", { className: `inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold border ${At(u[L.key])}`, children: u[L.key] }) : u[L.key]
                },
                L.key
              ))
            ]
          },
          $
        );
      }) })
    ] }) }),
    /* @__PURE__ */ t("div", { className: "px-5 py-3 border-t border-slate-200 dark:border-[#1C284E] flex items-center justify-between text-xs bg-slate-50/40 dark:bg-[#060B18]/60", children: [
      /* @__PURE__ */ t("span", { className: "text-slate-500 dark:text-slate-400 font-mono text-[11px] tabular-nums", children: [
        "Page ",
        m,
        " of ",
        E
      ] }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: m === 1,
            onClick: () => g((u) => Math.max(1, u - 1)),
            className: "p-1.5 rounded-lg border border-slate-200 dark:border-[#1C284E] hover:bg-slate-100 dark:hover:bg-[#111C3D] disabled:opacity-40 transition",
            children: /* @__PURE__ */ e(te, { className: "w-4 h-4" })
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: m === E,
            onClick: () => g((u) => Math.min(E, u + 1)),
            className: "p-1.5 rounded-lg border border-slate-200 dark:border-[#1C284E] hover:bg-slate-100 dark:hover:bg-[#111C3D] disabled:opacity-40 transition",
            children: /* @__PURE__ */ e(J, { className: "w-4 h-4" })
          }
        )
      ] })
    ] })
  ] });
}
function pr({
  title: n = "SAP Table Maintenance (SM30/SM34)",
  tableCode: o = "TABLE_VIEW",
  columns: a = [],
  data: r = [],
  clusters: i = [],
  activeCluster: s = "",
  onClusterChange: b,
  onSave: l,
  onRowChange: d,
  className: c = ""
}) {
  const [x, h] = N(r), [f, m] = N([]), [g, p] = N(/* @__PURE__ */ new Set()), [w, k] = N(/* @__PURE__ */ new Set()), [y, E] = N([]), [P, F] = N(""), [v, D] = N(!1);
  I(() => {
    h(r), m([]), p(/* @__PURE__ */ new Set()), k(/* @__PURE__ */ new Set()), E([]);
  }, [r]);
  const u = g.size > 0 || w.size > 0 || y.length > 0, A = (B) => {
    f.length === B.length && B.length > 0 ? m([]) : m(B.map((T, S) => T.id ?? S));
  }, $ = (B) => {
    m(
      (T) => T.includes(B) ? T.filter((S) => S !== B) : [...T, B]
    );
  }, R = () => {
    const B = `NEW_${Date.now()}`, T = { id: B };
    a.forEach((S) => {
      T[S.key] = S.defaultValue ?? "";
    }), h((S) => [T, ...S]), k((S) => new Set(S).add(B)), p((S) => new Set(S).add(B));
  }, L = () => {
    if (f.length === 0) return;
    const B = x.filter((S, M) => f.includes(S.id ?? M)), T = x.filter((S, M) => !f.includes(S.id ?? M));
    E((S) => [...S, ...B]), h(T), m([]);
  }, xe = (B, T, S) => {
    h(
      (M) => M.map((U, ae) => {
        if ((U.id ?? ae) === B) {
          const V = { ...U, [T]: S };
          return d && d(V), V;
        }
        return U;
      })
    ), p((M) => new Set(M).add(B));
  }, Ue = () => {
    h(r), m([]), p(/* @__PURE__ */ new Set()), k(/* @__PURE__ */ new Set()), E([]);
  }, Ve = () => {
    if (!u) return;
    const B = x.filter((S) => w.has(S.id)), T = x.filter((S) => g.has(S.id) && !w.has(S.id));
    l && l(x, { addedRows: B, modifiedRows: T, deletedRows: y }), p(/* @__PURE__ */ new Set()), k(/* @__PURE__ */ new Set()), E([]), D(!0), setTimeout(() => D(!1), 2500);
  }, Y = O(() => {
    if (!P.trim()) return x;
    const B = P.toLowerCase();
    return x.filter(
      (T) => Object.values(T).some((S) => String(S).toLowerCase().includes(B))
    );
  }, [x, P]);
  return /* @__PURE__ */ t("div", { className: `rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] overflow-hidden shadow-bds-card ${c}`, children: [
    /* @__PURE__ */ t("div", { className: "px-5 py-3.5 border-b border-slate-200 dark:border-[#1C284E] bg-slate-50/70 dark:bg-[#111C3D]/60 flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ e("span", { className: "font-bold text-sm text-slate-800 dark:text-slate-100", children: n }),
          /* @__PURE__ */ e("span", { className: "font-mono text-xs px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300", children: o })
        ] }),
        u && /* @__PURE__ */ t("span", { className: "flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300 border border-amber-300 dark:border-amber-700 animate-pulse", children: [
          /* @__PURE__ */ e(oe, { className: "w-3.5 h-3.5" }),
          "변경사항 미저장 (",
          g.size + y.length,
          "건)"
        ] }),
        v && /* @__PURE__ */ t("span", { className: "flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700", children: [
          /* @__PURE__ */ e(_, { className: "w-3.5 h-3.5" }),
          "저장 완료"
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ t("div", { className: "relative", children: [
          /* @__PURE__ */ e(q, { className: "w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" }),
          /* @__PURE__ */ e(
            "input",
            {
              type: "text",
              value: P,
              onChange: (B) => F(B.target.value),
              placeholder: "테이블 검색...",
              className: "pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#070D1E] text-slate-700 dark:text-slate-200 focus:outline-none focus:border-[#0066FF] w-36 sm:w-48 transition"
            }
          )
        ] }),
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: R,
            className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-[#111C3D] border border-slate-300 dark:border-[#1C284E] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1A2850] shadow-sm transition",
            children: [
              /* @__PURE__ */ e(Xe, { className: "w-3.5 h-3.5 text-[#0066FF]" }),
              "신규 엔트리"
            ]
          }
        ),
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: L,
            disabled: f.length === 0,
            className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-[#111C3D] border border-rose-200 dark:border-rose-900/50 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 disabled:opacity-40 disabled:cursor-not-allowed shadow-sm transition",
            children: [
              /* @__PURE__ */ e(Me, { className: "w-3.5 h-3.5" }),
              "선택 삭제 (",
              f.length,
              ")"
            ]
          }
        ),
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: Ue,
            disabled: !u,
            className: "flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-[#1C284E] text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#111C3D] disabled:opacity-30 disabled:cursor-not-allowed transition",
            children: [
              /* @__PURE__ */ e(je, { className: "w-3.5 h-3.5" }),
              "취소"
            ]
          }
        ),
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: Ve,
            disabled: !u,
            className: "flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#0066FF] text-white hover:bg-[#0052CC] disabled:opacity-40 disabled:cursor-not-allowed shadow-sm transition",
            children: [
              /* @__PURE__ */ e(et, { className: "w-3.5 h-3.5" }),
              "저장"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "flex flex-col lg:flex-row", children: [
      i && i.length > 0 && /* @__PURE__ */ t("div", { className: "w-full lg:w-64 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-[#1C284E] bg-slate-50/30 dark:bg-[#091024]/50 p-3", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 px-2", children: [
          /* @__PURE__ */ e(ie, { className: "w-3.5 h-3.5 text-[#0066FF]" }),
          "뷰 클러스터 계층 구조"
        ] }),
        /* @__PURE__ */ e("div", { className: "space-y-1", children: i.map((B) => {
          const T = (s || i[0].id) === B.id;
          return /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => b && b(B.id),
              className: `w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs text-left transition ${T ? "bg-[#EFF6FF] dark:bg-[#0066FF]/20 text-[#0066FF] dark:text-[#00C2FF] font-bold border border-[#BFDBFE] dark:border-[#0066FF]/40" : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#111C3D]"}`,
              children: [
                /* @__PURE__ */ e("span", { children: B.label }),
                /* @__PURE__ */ t("span", { className: "text-[11px] font-mono opacity-60", children: [
                  "(",
                  B.count ?? 0,
                  ")"
                ] })
              ]
            },
            B.id
          );
        }) })
      ] }),
      /* @__PURE__ */ e("div", { className: "flex-1 overflow-x-auto min-h-[320px]", children: /* @__PURE__ */ t("table", { className: "w-full text-left border-collapse text-xs", children: [
        /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { className: "border-b border-slate-200 dark:border-[#1C284E] bg-slate-50 dark:bg-[#0E1738]", children: [
          /* @__PURE__ */ e("th", { className: "py-2.5 px-3 w-10 text-center", children: /* @__PURE__ */ e(
            "input",
            {
              type: "checkbox",
              checked: Y.length > 0 && f.length === Y.length,
              onChange: () => A(Y),
              className: "rounded border-slate-300 dark:border-[#1C284E] text-[#0066FF] focus:ring-0 cursor-pointer"
            }
          ) }),
          a.map((B) => /* @__PURE__ */ e(
            "th",
            {
              style: { width: B.width },
              className: "py-2.5 px-3 font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap",
              children: /* @__PURE__ */ t("div", { className: "flex items-center gap-1", children: [
                B.label,
                B.required && /* @__PURE__ */ e("span", { className: "text-rose-500", children: "*" })
              ] })
            },
            B.key
          )),
          /* @__PURE__ */ e("th", { className: "py-2.5 px-3 w-16 text-center text-slate-400 font-mono text-[11px]", children: "상태" })
        ] }) }),
        /* @__PURE__ */ e("tbody", { className: "divide-y divide-slate-100 dark:divide-[#152042]", children: Y.length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: a.length + 2, className: "py-12 text-center text-slate-400 text-xs", children: "표시할 테이블 레코드가 없습니다." }) }) : Y.map((B, T) => {
          const S = B.id ?? T, M = f.includes(S), U = w.has(S), ae = g.has(S);
          return /* @__PURE__ */ t(
            "tr",
            {
              className: `hover:bg-slate-50/80 dark:hover:bg-[#111C3D]/40 transition ${M ? "bg-blue-50/50 dark:bg-[#0066FF]/10" : ""} ${U ? "bg-emerald-50/40 dark:bg-emerald-950/20" : ""}`,
              children: [
                /* @__PURE__ */ e("td", { className: "py-2 px-3 text-center", children: /* @__PURE__ */ e(
                  "input",
                  {
                    type: "checkbox",
                    checked: M,
                    onChange: () => $(S),
                    className: "rounded border-slate-300 dark:border-[#1C284E] text-[#0066FF] focus:ring-0 cursor-pointer"
                  }
                ) }),
                a.map((j) => {
                  const V = B[j.key] ?? "", ze = j.editable !== !1;
                  return /* @__PURE__ */ e("td", { className: "py-1.5 px-3", children: ze ? j.type === "select" ? /* @__PURE__ */ e(
                    "select",
                    {
                      value: V,
                      onChange: (H) => xe(S, j.key, H.target.value),
                      className: "w-full py-1 px-2 rounded border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#070D1E] text-slate-800 dark:text-slate-100 focus:outline-none focus:border-[#0066FF] transition",
                      children: (j.options || []).map((H) => /* @__PURE__ */ e("option", { value: H.value, children: H.label }, H.value))
                    }
                  ) : /* @__PURE__ */ e(
                    "input",
                    {
                      type: j.type === "number" ? "number" : "text",
                      value: V,
                      onChange: (H) => xe(S, j.key, H.target.value),
                      className: "w-full py-1 px-2 rounded border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#070D1E] text-slate-800 dark:text-slate-100 focus:outline-none focus:border-[#0066FF] transition"
                    }
                  ) : /* @__PURE__ */ e("span", { className: "text-slate-700 dark:text-slate-300 font-mono", children: V }) }, j.key);
                }),
                /* @__PURE__ */ e("td", { className: "py-2 px-3 text-center", children: U ? /* @__PURE__ */ e("span", { className: "px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300", children: "신규" }) : ae ? /* @__PURE__ */ e("span", { className: "px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-300", children: "수정" }) : /* @__PURE__ */ e("span", { className: "text-slate-400 text-[11px]", children: "-" }) })
              ]
            },
            S
          );
        }) })
      ] }) })
    ] }),
    /* @__PURE__ */ t("div", { className: "px-5 py-2.5 border-t border-slate-200 dark:border-[#1C284E] bg-slate-50/50 dark:bg-[#0E1738]/50 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400", children: [
      /* @__PURE__ */ t("div", { children: [
        "총 ",
        /* @__PURE__ */ e("span", { className: "font-bold text-slate-700 dark:text-slate-200", children: x.length }),
        "개 엔트리",
        y.length > 0 && ` (삭제 대기: ${y.length}개)`
      ] }),
      /* @__PURE__ */ e("div", { className: "font-mono text-[10px] text-slate-400", children: "SAP View Cluster Maintenance · BDS v2.0" })
    ] })
  ] });
}
function hr({
  steps: n = [
    {
      id: 1,
      title: "Purchase Requisition",
      docNo: "PR-10049822",
      actor: "Kim Min-su (R&D)",
      timestamp: "2026-09-01 09:14",
      status: "completed"
    },
    {
      id: 2,
      title: "Purchase Order Created",
      docNo: "PO-450001928",
      actor: "Lee Ji-eun (Procurement)",
      timestamp: "2026-09-01 14:30",
      status: "completed"
    },
    {
      id: 3,
      title: "Goods Receipt (MIGO)",
      docNo: "GR-500088210",
      actor: "Warehouse Bot #02",
      timestamp: "2026-09-02 11:05",
      status: "current"
    },
    {
      id: 4,
      title: "Invoice Verification (MIRO)",
      docNo: "Pending FI Posting",
      actor: "Finance Team",
      timestamp: "Estimated: Today",
      status: "upcoming"
    }
  ],
  className: o = ""
}) {
  const a = (r) => {
    switch (r) {
      case "completed":
        return {
          circle: "bg-emerald-600 text-white border-emerald-600 shadow-sm",
          card: "border-emerald-200/80 dark:border-emerald-900/60 bg-emerald-50/20 dark:bg-emerald-950/20",
          icon: /* @__PURE__ */ e(_, { className: "w-3.5 h-3.5 stroke-[3]" })
        };
      case "current":
      case "in_progress":
        return {
          circle: "bg-[#0066FF] text-white border-[#0066FF] ring-4 ring-[#0066FF]/15 dark:ring-[#00C2FF]/20",
          card: "border-[#0066FF]/50 dark:border-[#00C2FF]/50 bg-[#EFF6FF]/40 dark:bg-[#0066FF]/10 shadow-sm",
          icon: /* @__PURE__ */ e(ne, { className: "w-3.5 h-3.5" })
        };
      case "error":
      case "rejected":
        return {
          circle: "bg-rose-600 text-white border-rose-600",
          card: "border-rose-300 dark:border-rose-900/60 bg-rose-50/30 dark:bg-rose-950/20",
          icon: /* @__PURE__ */ e(oe, { className: "w-3.5 h-3.5" })
        };
      default:
        return {
          circle: "bg-slate-100 dark:bg-[#111C3D] text-slate-400 border-slate-300 dark:border-[#1C284E]",
          card: "border-slate-200 dark:border-[#1C284E] bg-slate-50/40 dark:bg-[#060B18]/50 opacity-75",
          icon: /* @__PURE__ */ e("span", { className: "w-2 h-2 rounded-full bg-slate-400" })
        };
    }
  };
  return /* @__PURE__ */ t("div", { className: `p-5 rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] shadow-bds-card ${o}`, children: [
    /* @__PURE__ */ t("div", { className: "flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-[#1C284E]", children: [
      /* @__PURE__ */ e("h3", { className: "text-xs font-bold tracking-tight text-slate-900 dark:text-slate-100", children: "SAP Document Flow & Process Lineage (전표 흐름도)" }),
      /* @__PURE__ */ e("span", { className: "text-[11px] font-mono text-[#0066FF] dark:text-[#00C2FF] font-semibold", children: "End-to-End Traceability" })
    ] }),
    /* @__PURE__ */ e("div", { className: "grid grid-cols-1 md:grid-cols-4 gap-4", children: n.map((r, i) => {
      const s = a(r.status);
      return /* @__PURE__ */ e("div", { className: "relative flex flex-col", children: /* @__PURE__ */ t("div", { className: `p-4 rounded-xl border transition flex-1 flex flex-col justify-between gap-3 ${s.card}`, children: [
        /* @__PURE__ */ t("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ e("div", { className: `w-7 h-7 rounded-full border flex items-center justify-center ${s.circle}`, children: s.icon }),
          i < n.length - 1 && /* @__PURE__ */ e(re, { className: "w-4 h-4 text-slate-300 dark:text-slate-600 hidden md:block" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("div", { className: "text-xs font-bold text-slate-900 dark:text-white", children: r.title }),
          /* @__PURE__ */ e("div", { className: "text-[11px] font-mono font-semibold text-[#0066FF] dark:text-[#00C2FF] mt-0.5 tabular-nums", children: r.docNo })
        ] }),
        /* @__PURE__ */ t("div", { className: "pt-2 border-t border-slate-200/60 dark:border-[#1C284E] text-[10px] text-slate-500 dark:text-slate-400 space-y-0.5", children: [
          /* @__PURE__ */ e("div", { className: "font-medium truncate", children: r.actor }),
          /* @__PURE__ */ e("div", { className: "font-mono opacity-80 tabular-nums", children: r.timestamp })
        ] })
      ] }) }, r.id);
    }) })
  ] });
}
const Dt = [
  { key: "companyCode", label: "Company Code (회사코드)", type: "text", defaultValue: "1000", badge: "F4" },
  { key: "costCenter", label: "Cost Center (코스트센터)", type: "text", defaultValue: "CC-4020", badge: "F4" },
  {
    key: "fiscalYear",
    label: "Fiscal Year (회계연도)",
    type: "select",
    defaultValue: "2026",
    options: [
      { value: "2026", label: "2026 (Current)" },
      { value: "2025", label: "2025" },
      { value: "2024", label: "2024" }
    ]
  },
  {
    key: "documentType",
    label: "Document Type (전표유형)",
    type: "select",
    defaultValue: "ALL",
    options: [
      { value: "ALL", label: "ALL (전체 전표)" },
      { value: "KR", label: "KR (Vendor Invoice)" },
      { value: "SA", label: "SA (G/L Account Doc)" },
      { value: "KZ", label: "KZ (Vendor Payment)" }
    ]
  },
  { key: "glAccount", label: "G/L Account (계정과목)", type: "text", defaultValue: "0050002000", placeholder: "e.g. 0050002000" },
  { key: "postingPeriod", label: "Posting Period (전기기간)", type: "text", defaultValue: "009 / 2026", placeholder: "001 ~ 012" }
];
function gr({
  title: n = "Standard SAP S/4HANA View (Default)",
  fields: o = Dt,
  initialValues: a,
  onSearch: r,
  onReset: i,
  className: s = ""
}) {
  const b = () => {
    const m = {};
    return o.forEach((g) => {
      m[g.key] = (a == null ? void 0 : a[g.key]) !== void 0 ? a[g.key] : g.defaultValue ?? "";
    }), m;
  }, [l, d] = N(!0), [c, x] = N(b), h = (m, g) => {
    x((p) => ({ ...p, [m]: g }));
  }, f = () => {
    const m = b();
    x(m), i && i(m);
  };
  return /* @__PURE__ */ t("div", { className: `rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] shadow-bds-card overflow-hidden ${s}`, children: [
    /* @__PURE__ */ t("div", { className: "px-5 py-3 border-b border-slate-100 dark:border-[#1C284E] flex items-center justify-between bg-slate-50/50 dark:bg-[#111C3D]/50", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200", children: [
        /* @__PURE__ */ e(tt, { className: "w-4 h-4 text-[#0066FF] dark:text-[#00C2FF]" }),
        /* @__PURE__ */ t("span", { children: [
          "Smart Filter Bar — ",
          n
        ] }),
        /* @__PURE__ */ t("span", { className: "px-2 py-0.5 rounded bg-[#EFF6FF] dark:bg-[#0066FF]/20 text-[#0066FF] dark:text-[#00C2FF] font-mono text-[10px] tabular-nums", children: [
          o.length,
          " Active Filters"
        ] })
      ] }),
      /* @__PURE__ */ e("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          onClick: () => d(!l),
          className: "text-xs text-slate-500 hover:text-slate-900 dark:hover:text-white flex items-center gap-1 font-medium px-2 py-1 rounded-lg hover:bg-slate-100 dark:hover:bg-[#1C284E] transition",
          children: l ? /* @__PURE__ */ t(ue, { children: [
            /* @__PURE__ */ e("span", { children: "Hide Filters" }),
            /* @__PURE__ */ e(X, { className: "w-3.5 h-3.5" })
          ] }) : /* @__PURE__ */ t(ue, { children: [
            /* @__PURE__ */ e("span", { children: "Show Filters" }),
            /* @__PURE__ */ e(W, { className: "w-3.5 h-3.5" })
          ] })
        }
      ) })
    ] }),
    l && /* @__PURE__ */ t("div", { className: "p-5 space-y-4", children: [
      /* @__PURE__ */ e("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 text-xs", children: o.map((m) => /* @__PURE__ */ t("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ e("label", { className: "text-[11px] font-semibold text-slate-500 dark:text-slate-400 block truncate", children: m.label }),
        m.type === "select" ? /* @__PURE__ */ e(
          "select",
          {
            value: c[m.key] ?? "",
            onChange: (g) => h(m.key, g.target.value),
            className: "w-full rounded-lg border border-slate-300 dark:border-[#1C284E] bg-slate-50 dark:bg-[#060B18] px-3 py-2 font-mono text-xs text-slate-900 dark:text-slate-100 focus:border-[#0066FF] dark:focus:border-[#00C2FF] outline-none",
            children: (m.options || []).map((g) => /* @__PURE__ */ e("option", { value: g.value ?? g, children: g.label ?? g }, g.value ?? g))
          }
        ) : /* @__PURE__ */ t("div", { className: "relative", children: [
          /* @__PURE__ */ e(
            "input",
            {
              type: "text",
              value: c[m.key] ?? "",
              placeholder: m.placeholder || "",
              onChange: (g) => h(m.key, g.target.value),
              className: "w-full rounded-lg border border-slate-300 dark:border-[#1C284E] bg-slate-50 dark:bg-[#060B18] px-3 py-2 font-mono text-xs text-slate-900 dark:text-slate-100 focus:border-[#0066FF] dark:focus:border-[#00C2FF] outline-none tabular-nums"
            }
          ),
          m.badge && /* @__PURE__ */ e("span", { className: "absolute right-2.5 top-2 text-[10px] text-slate-400 font-mono", children: m.badge })
        ] })
      ] }, m.key)) }),
      /* @__PURE__ */ t("div", { className: "pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 dark:border-[#1C284E]", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400", children: [
          /* @__PURE__ */ e(rt, { className: "w-3.5 h-3.5 text-[#0066FF] dark:text-[#00C2FF]" }),
          /* @__PURE__ */ e("span", { children: "Variant: Standard SAP S/4HANA Clean Core" })
        ] }),
        /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: f,
              className: "px-3.5 py-2 rounded-lg border border-slate-300 dark:border-[#1C284E] hover:bg-slate-100 dark:hover:bg-[#111C3D] text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1.5 transition",
              children: [
                /* @__PURE__ */ e(je, { className: "w-3.5 h-3.5" }),
                "Reset"
              ]
            }
          ),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => r && r(c),
              className: "px-5 py-2 rounded-lg bg-[#0066FF] hover:bg-[#0052CC] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition",
              children: [
                /* @__PURE__ */ e(q, { className: "w-3.5 h-3.5" }),
                "Go (조회 실행)"
              ]
            }
          )
        ] })
      ] })
    ] })
  ] });
}
function fr({
  label: n = "G/L Account (F4 Lookup)",
  value: o = "0050002000",
  onChange: a,
  options: r = [
    { code: "0050002000", name: "Cloud GPU Compute Expense", category: "OPEX / R&D", company: "1000" },
    { code: "0040001100", name: "Enterprise SaaS Subscription Revenue", category: "Revenue", company: "1000" },
    { code: "0021001050", name: "Accounts Payable - Domestic Vendors", category: "Liability", company: "1000" },
    { code: "0011100500", name: "Cash & Equivalents (KRW)", category: "Asset", company: "1000" },
    { code: "0062004500", name: "AI Model Training & API Token Cost", category: "COGS", company: "2000" }
  ]
}) {
  const [i, s] = N(!1), [b, l] = N(""), [d, c] = N(o), x = r.find((m) => m.code === d) || r[0], h = r.filter(
    (m) => m.code.toLowerCase().includes(b.toLowerCase()) || m.name.toLowerCase().includes(b.toLowerCase()) || m.category.toLowerCase().includes(b.toLowerCase())
  ), f = (m) => {
    c(m.code), a && a(m.code, m), s(!1);
  };
  return /* @__PURE__ */ t("div", { className: "space-y-1.5 text-xs", children: [
    n && /* @__PURE__ */ e("label", { className: "text-xs font-semibold text-slate-700 dark:text-slate-300 block", children: n }),
    /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ t("div", { className: "relative flex-1", children: [
        /* @__PURE__ */ e(
          "input",
          {
            type: "text",
            value: d,
            onChange: (m) => c(m.target.value),
            className: "w-full rounded-[var(--bds-radius,10px)] border border-slate-300 dark:border-[#1C284E] bg-white dark:bg-[#060B18] pl-3.5 pr-10 py-2 font-mono text-xs font-bold text-slate-900 dark:text-white focus:border-[#0066FF] dark:focus:border-[#00C2FF] outline-none tabular-nums"
          }
        ),
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => s(!0),
            title: "Open SAP F4 Value Help",
            className: "absolute right-1.5 top-1.5 px-2 py-1 rounded bg-slate-100 dark:bg-[#111C3D] hover:bg-[#EFF6FF] dark:hover:bg-[#0066FF]/30 text-slate-600 dark:text-slate-300 hover:text-[#0066FF] font-mono text-[10px] font-bold flex items-center gap-1 transition",
            children: [
              /* @__PURE__ */ e(ce, { className: "w-3 h-3" }),
              "F4"
            ]
          }
        )
      ] }),
      x && /* @__PURE__ */ e("span", { className: "text-xs text-slate-500 dark:text-slate-400 truncate max-w-[220px] font-medium", children: x.name })
    ] }),
    i && /* @__PURE__ */ e("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#060B18]/75 backdrop-blur-sm", children: /* @__PURE__ */ t("div", { className: "w-full max-w-xl rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] shadow-2xl overflow-hidden border-t-2 border-t-[#0066FF]", children: [
      /* @__PURE__ */ t("div", { className: "p-4 border-b border-slate-200 dark:border-[#1C284E] flex items-center justify-between bg-slate-50 dark:bg-[#111C3D]/50", children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("h4", { className: "font-bold text-sm text-slate-900 dark:text-white", children: "Value Help (F4): G/L Account Master" }),
          /* @__PURE__ */ t("p", { className: "text-[11px] text-slate-500 font-mono", children: [
            "Table: SKA1 / SKB1 · ",
            r.length,
            " Master Entries"
          ] })
        ] }),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: () => s(!1),
            className: "p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-[#1C284E] text-slate-500",
            children: /* @__PURE__ */ e(G, { className: "w-4 h-4" })
          }
        )
      ] }),
      /* @__PURE__ */ e("div", { className: "p-4 border-b border-slate-100 dark:border-[#1C284E]", children: /* @__PURE__ */ t("div", { className: "relative", children: [
        /* @__PURE__ */ e(q, { className: "w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" }),
        /* @__PURE__ */ e(
          "input",
          {
            type: "text",
            placeholder: "Search by G/L Code, Description, or Account Group...",
            value: b,
            onChange: (m) => l(m.target.value),
            className: "w-full rounded-lg border border-slate-300 dark:border-[#1C284E] bg-slate-50 dark:bg-[#060B18] pl-9 pr-4 py-2 text-xs text-slate-900 dark:text-slate-100 outline-none focus:border-[#0066FF]"
          }
        )
      ] }) }),
      /* @__PURE__ */ e("div", { className: "max-h-64 overflow-y-auto divide-y divide-slate-100 dark:divide-[#1C284E]", children: h.map((m) => {
        const g = m.code === d;
        return /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => f(m),
            className: `w-full p-3.5 text-left flex items-center justify-between hover:bg-[#EFF6FF]/60 dark:hover:bg-[#111C3D] transition ${g ? "bg-[#EFF6FF] dark:bg-[#0066FF]/20" : ""}`,
            children: [
              /* @__PURE__ */ t("div", { className: "space-y-0.5", children: [
                /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ e("span", { className: "font-mono font-bold text-[#0066FF] dark:text-[#00C2FF] tabular-nums", children: m.code }),
                  /* @__PURE__ */ e("span", { className: "px-2 py-0.5 rounded bg-slate-100 dark:bg-[#060B18] border border-slate-200 dark:border-[#1C284E] text-[10px] font-mono text-slate-600 dark:text-slate-300", children: m.category })
                ] }),
                /* @__PURE__ */ e("p", { className: "text-xs font-semibold text-slate-800 dark:text-slate-200", children: m.name })
              ] }),
              /* @__PURE__ */ t("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ t("span", { className: "font-mono text-[11px] text-slate-400", children: [
                  "CoCode: ",
                  m.company
                ] }),
                g && /* @__PURE__ */ e(_, { className: "w-4 h-4 text-[#0066FF] dark:text-[#00C2FF]" })
              ] })
            ]
          },
          m.code
        );
      }) })
    ] }) })
  ] });
}
function kr({
  type: n = "info",
  // 'info' | 'success' | 'warning' | 'error'
  title: o,
  children: a = "SAP S/4HANA Cloud synchronized 4,200 transaction records successfully.",
  onClose: r,
  actionButton: i,
  className: s = ""
}) {
  const l = ((d) => {
    switch (d) {
      case "success":
        return {
          wrapper: "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-800/80 text-emerald-900 dark:text-emerald-200 border-l-4 border-l-emerald-500",
          icon: /* @__PURE__ */ e(Z, { className: "w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" })
        };
      case "warning":
        return {
          wrapper: "bg-amber-50 dark:bg-amber-950/60 border-amber-300 dark:border-amber-800/80 text-amber-900 dark:text-amber-200 border-l-4 border-l-amber-500",
          icon: /* @__PURE__ */ e(Q, { className: "w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" })
        };
      case "error":
        return {
          wrapper: "bg-rose-50 dark:bg-rose-950/60 border-rose-300 dark:border-rose-800/80 text-rose-900 dark:text-rose-200 border-l-4 border-l-rose-500",
          icon: /* @__PURE__ */ e(Te, { className: "w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" })
        };
      default:
        return {
          wrapper: "bg-[#EFF6FF] dark:bg-[#0B132B] border-[#BFDBFE] dark:border-[#1C284E] text-slate-900 dark:text-slate-100 border-l-4 border-l-[#0066FF]",
          icon: /* @__PURE__ */ e(le, { className: "w-4 h-4 text-[#0066FF] dark:text-[#00C2FF] shrink-0 mt-0.5" })
        };
    }
  })(n);
  return /* @__PURE__ */ t("div", { className: `p-3.5 rounded-[var(--bds-radius,10px)] border flex items-start justify-between gap-3 text-xs ${l.wrapper} ${s}`, children: [
    /* @__PURE__ */ t("div", { className: "flex items-start gap-2.5 flex-1", children: [
      l.icon,
      /* @__PURE__ */ t("div", { children: [
        o && /* @__PURE__ */ e("h5", { className: "font-bold text-xs mb-0.5", children: o }),
        /* @__PURE__ */ e("div", { className: "font-medium text-[11px] leading-relaxed", children: a })
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "flex items-center gap-2 shrink-0", children: [
      i,
      r && /* @__PURE__ */ e("button", { type: "button", onClick: r, className: "p-1 rounded-lg opacity-60 hover:opacity-100 transition", children: /* @__PURE__ */ e(G, { className: "w-3.5 h-3.5" }) })
    ] })
  ] });
}
function Fr({
  title: n = "Total Revenue",
  value: o = "$42,890",
  change: a = "+12.5%",
  changeType: r = "increase",
  // 'increase' | 'decrease' | 'neutral'
  changePeriod: i = "vs last month",
  icon: s,
  iconColor: b = "blue",
  // 'blue' | 'cyan' | 'emerald' | 'amber' | 'rose' | 'marker'
  progress: l,
  sparklineData: d = [],
  className: c = ""
}) {
  const x = (m) => {
    switch (m) {
      case "emerald":
        return "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400 border-emerald-200/80 dark:border-emerald-800/70";
      case "amber":
        return "bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400 border-amber-200/80 dark:border-amber-800/70";
      case "cyan":
      case "purple":
        return "bg-cyan-50 text-cyan-700 dark:bg-[#00C2FF]/15 dark:text-[#00C2FF] border-cyan-200/80 dark:border-[#00C2FF]/35";
      case "marker":
        return "bg-[#FFF4ED] text-[#FF6F1E] dark:bg-[#FF6F1E]/15 dark:text-[#FF6F1E] border-[#FF6F1E]/30";
      case "rose":
        return "bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400 border-rose-200/80 dark:border-rose-800/70";
      default:
        return "bg-[#EFF6FF] text-[#0066FF] dark:bg-[#0066FF]/15 dark:text-[#38BDF8] border-[#BFDBFE] dark:border-[#0066FF]/35";
    }
  }, f = ((m) => {
    switch (m) {
      case "increase":
        return {
          cls: "text-emerald-700 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-200/70 dark:border-emerald-800/60",
          icon: /* @__PURE__ */ e(st, { className: "w-3 h-3" })
        };
      case "decrease":
        return {
          cls: "text-rose-700 bg-rose-50 dark:bg-rose-950/60 dark:text-rose-400 border border-rose-200/70 dark:border-rose-800/60",
          icon: /* @__PURE__ */ e(at, { className: "w-3 h-3" })
        };
      default:
        return {
          cls: "text-slate-600 bg-slate-100 dark:bg-[#111C3D] dark:text-slate-400 border border-slate-200 dark:border-[#1C284E]",
          icon: /* @__PURE__ */ e($e, { className: "w-3 h-3" })
        };
    }
  })(r);
  return /* @__PURE__ */ t("div", { className: `p-5 rounded-[var(--bds-radius,10px)] border bg-white dark:bg-[#0B132B] border-slate-200 dark:border-[#1C284E] shadow-bds-card hover:border-[#0066FF]/40 dark:hover:border-[#00C2FF]/40 transition-all flex flex-col justify-between ${c}`, children: [
    /* @__PURE__ */ t("div", { className: "flex items-start justify-between gap-3", children: [
      /* @__PURE__ */ t("div", { children: [
        /* @__PURE__ */ e("span", { className: "text-xs font-semibold text-slate-500 dark:text-slate-400 block", children: n }),
        /* @__PURE__ */ e("h4", { className: "text-2xl font-extrabold font-mono text-slate-900 dark:text-white mt-1.5 tracking-tight tabular-nums", children: o })
      ] }),
      s && /* @__PURE__ */ e("div", { className: `p-2.5 rounded-lg border shrink-0 ${x(b)}`, children: /* @__PURE__ */ e(s, { className: "w-4 h-4" }) })
    ] }),
    d.length > 0 && /* @__PURE__ */ e("div", { className: "flex items-end gap-1 h-9 mt-4 pt-2", children: d.map((m, g) => {
      const p = Math.max(...d, 1), w = Math.max(15, Math.round(m / p * 100));
      return /* @__PURE__ */ e(
        "div",
        {
          className: "flex-1 rounded-t bg-[#0066FF]/20 dark:bg-[#00C2FF]/20 hover:bg-[#0066FF] dark:hover:bg-[#00C2FF] transition-all",
          style: { height: `${w}%` },
          title: `${m}`
        },
        g
      );
    }) }),
    typeof l == "number" && /* @__PURE__ */ t("div", { className: "mt-4 space-y-1", children: [
      /* @__PURE__ */ t("div", { className: "flex justify-between text-[10px] font-mono text-slate-400 tabular-nums", children: [
        /* @__PURE__ */ e("span", { children: "Utilization" }),
        /* @__PURE__ */ t("span", { className: "font-bold text-slate-700 dark:text-slate-300", children: [
          l,
          "%"
        ] })
      ] }),
      /* @__PURE__ */ e("div", { className: "w-full h-1.5 bg-slate-100 dark:bg-[#060B18] rounded-full overflow-hidden", children: /* @__PURE__ */ e(
        "div",
        {
          className: "h-full bg-[#0066FF] dark:bg-[#00C2FF] rounded-full transition-all duration-500",
          style: { width: `${Math.min(100, Math.max(0, l))}%` }
        }
      ) })
    ] }),
    a && /* @__PURE__ */ t("div", { className: "flex items-center gap-2 mt-4 pt-3 border-t border-slate-100 dark:border-[#1C284E]", children: [
      /* @__PURE__ */ t("span", { className: `inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono font-bold tabular-nums ${f.cls}`, children: [
        f.icon,
        a
      ] }),
      /* @__PURE__ */ e("span", { className: "text-[11px] text-slate-400 font-medium", children: i })
    ] })
  ] });
}
function vr({
  value: n = 65,
  max: o = 100,
  label: a,
  showValue: r = !0,
  size: i = "md",
  // 'sm' | 'md' | 'lg'
  variant: s = "primary",
  // 'primary' | 'success' | 'warning' | 'danger' | 'gradient'
  animated: b = !1,
  className: l = ""
}) {
  const d = Math.min(100, Math.max(0, Math.round(n / o * 100))), c = {
    sm: "h-1.5",
    md: "h-2",
    lg: "h-3"
  }, x = {
    primary: "bg-[#0066FF]",
    success: "bg-emerald-500",
    warning: "bg-amber-500",
    danger: "bg-rose-500",
    gradient: "bg-gradient-to-r from-[#0066FF] to-[#00C2FF]"
  };
  return /* @__PURE__ */ t("div", { className: `w-full space-y-1.5 ${l}`, children: [
    (a || r) && /* @__PURE__ */ t("div", { className: "flex items-center justify-between text-xs", children: [
      a && /* @__PURE__ */ e("span", { className: "font-semibold text-slate-700 dark:text-slate-300", children: a }),
      r && /* @__PURE__ */ t("span", { className: "font-mono font-bold text-slate-900 dark:text-white tabular-nums", children: [
        d,
        "%"
      ] })
    ] }),
    /* @__PURE__ */ e("div", { className: `w-full bg-slate-100 dark:bg-[#060B18] border border-slate-200/60 dark:border-[#1C284E] rounded-full overflow-hidden ${c[i]}`, children: /* @__PURE__ */ e(
      "div",
      {
        className: `h-full rounded-full transition-all duration-500 ${x[s] || x.primary} ${b ? "animate-pulse" : ""}`,
        style: { width: `${d}%` }
      }
    ) })
  ] });
}
function Nr({
  title: n = "System Activity & Audit Stream",
  items: o = [
    { id: 1, user: "Admin (System)", action: "Automated nightly database backup completed", time: "5m ago", type: "success" },
    { id: 2, user: "Sarah Jenkins", action: "Approved purchase invoice #INV-2026-901", time: "24m ago", type: "info" },
    { id: 3, user: "AI Sentinel", action: "High memory spike detected on Node-04", time: "1h ago", type: "warning" },
    { id: 4, user: "Michael Chang", action: "Deployed release v2.0.0 to Production", time: "3h ago", type: "info" }
  ],
  maxHeight: a = "360px",
  className: r = ""
}) {
  const i = (s) => {
    switch (s) {
      case "success":
        return "bg-emerald-500 ring-4 ring-emerald-50 dark:ring-emerald-950/60";
      case "warning":
        return "bg-amber-500 ring-4 ring-amber-50 dark:ring-amber-950/60";
      case "error":
        return "bg-rose-500 ring-4 ring-rose-50 dark:ring-rose-950/60";
      default:
        return "bg-[#0066FF] dark:bg-[#00C2FF] ring-4 ring-blue-50 dark:ring-[#0066FF]/20";
    }
  };
  return /* @__PURE__ */ t("div", { className: `p-5 rounded-[var(--bds-radius,10px)] border bg-white dark:bg-[#0B132B] border-slate-200 dark:border-[#1C284E] shadow-bds-card flex flex-col ${r}`, children: [
    /* @__PURE__ */ t("div", { className: "flex items-center justify-between pb-3 border-b border-slate-100 dark:border-[#1C284E] mb-4", children: [
      /* @__PURE__ */ e("h3", { className: "text-xs font-bold tracking-tight text-slate-900 dark:text-slate-100", children: n }),
      /* @__PURE__ */ e("span", { className: "text-[10px] font-mono text-[#0066FF] dark:text-[#00C2FF] font-semibold", children: "LIVE TELEMETRY" })
    ] }),
    /* @__PURE__ */ e("div", { className: "overflow-y-auto space-y-4 pr-1", style: { maxHeight: a }, children: o.map((s) => /* @__PURE__ */ t("div", { className: "flex items-start gap-3 group", children: [
      /* @__PURE__ */ e("span", { className: `w-2 h-2 rounded-full mt-1.5 shrink-0 ${i(s.type)}` }),
      /* @__PURE__ */ t("div", { className: "flex-1 text-xs", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ e("span", { className: "font-bold text-slate-800 dark:text-slate-200 font-sans", children: s.user }),
          /* @__PURE__ */ e("span", { className: "text-[10px] text-slate-400 font-mono tabular-nums shrink-0", children: s.time })
        ] }),
        /* @__PURE__ */ e("p", { className: "text-slate-600 dark:text-slate-400 text-[11px] mt-0.5 leading-relaxed", children: s.action })
      ] })
    ] }, s.id)) })
  ] });
}
function wr({
  tabs: n,
  items: o,
  activeTab: a,
  onChange: r,
  variant: i = "pills",
  // 'pills' | 'underline' | 'boxed'
  className: s = ""
}) {
  const b = n || o || [
    { id: "overview", label: "Overview", count: null },
    { id: "analytics", label: "Analytics", count: "12" },
    { id: "reports", label: "Reports", count: null },
    { id: "settings", label: "Settings", count: null }
  ];
  return i === "underline" ? /* @__PURE__ */ e("div", { className: `flex items-center gap-6 border-b border-slate-200 dark:border-[#1C284E] ${s}`, children: b.map((l) => {
    const d = a === l.id;
    return /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        onClick: () => r && r(l.id),
        className: `pb-3 text-xs font-bold transition-all relative flex items-center gap-2 ${d ? "text-[#0066FF] dark:text-[#00C2FF]" : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"}`,
        children: [
          /* @__PURE__ */ e("span", { children: l.label }),
          l.count !== null && l.count !== void 0 && /* @__PURE__ */ e("span", { className: `px-1.5 py-0.5 rounded text-[10px] font-mono tabular-nums ${d ? "bg-[#EFF6FF] text-[#0066FF] dark:bg-[#0066FF]/20 dark:text-[#00C2FF]" : "bg-slate-100 text-slate-500 dark:bg-[#111C3D] dark:text-slate-400"}`, children: l.count }),
          d && /* @__PURE__ */ e("span", { className: "absolute bottom-0 left-0 right-0 h-0.5 bg-[#0066FF] dark:bg-[#00C2FF]" })
        ]
      },
      l.id
    );
  }) }) : /* @__PURE__ */ e("div", { className: `inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-[#060B18] rounded-[var(--bds-radius,10px)] border border-slate-200/80 dark:border-[#1C284E] ${s}`, children: b.map((l) => {
    const d = a === l.id;
    return /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        onClick: () => r && r(l.id),
        className: `px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${d ? "bg-white dark:bg-[#111C3D] text-[#0066FF] dark:text-[#00C2FF] shadow-sm border border-slate-200/60 dark:border-[#263563]" : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"}`,
        children: [
          /* @__PURE__ */ e("span", { children: l.label }),
          l.count !== null && l.count !== void 0 && /* @__PURE__ */ e("span", { className: "px-1.5 py-0.5 rounded text-[10px] font-mono tabular-nums bg-[#EFF6FF] text-[#0066FF] dark:bg-[#0066FF]/20 dark:text-[#00C2FF]", children: l.count })
        ]
      },
      l.id
    );
  }) });
}
function Pt({
  name: n = "Sarah Jenkins",
  src: o,
  size: a = "md",
  // 'sm' | 'md' | 'lg' | 'xl'
  status: r,
  // 'online' | 'offline' | 'busy' | 'away'
  className: i = ""
}) {
  const s = {
    sm: "w-7 h-7 text-[10px]",
    md: "w-9 h-9 text-xs",
    lg: "w-11 h-11 text-sm",
    xl: "w-14 h-14 text-base font-bold"
  }, b = (d) => {
    if (!d) return "BW";
    const c = d.split(" ");
    return c.length >= 2 ? `${c[0][0]}${c[1][0]}`.toUpperCase() : d.slice(0, 2).toUpperCase();
  }, l = (d) => {
    switch (d) {
      case "online":
        return "bg-emerald-500 ring-2 ring-white dark:ring-[#0B132B]";
      case "busy":
        return "bg-rose-500 ring-2 ring-white dark:ring-[#0B132B]";
      case "away":
        return "bg-amber-500 ring-2 ring-white dark:ring-[#0B132B]";
      default:
        return "bg-slate-400 ring-2 ring-white dark:ring-[#0B132B]";
    }
  };
  return /* @__PURE__ */ t("div", { className: `relative inline-flex items-center justify-center shrink-0 ${i}`, children: [
    o ? /* @__PURE__ */ e(
      "img",
      {
        src: o,
        alt: n,
        className: `rounded-full object-cover border border-slate-200 dark:border-[#1C284E] ${s[a]}`
      }
    ) : /* @__PURE__ */ e("div", { className: `rounded-full bg-[#0066FF] dark:bg-[#111C3D] border border-[#0052CC] dark:border-[#00C2FF]/40 text-white dark:text-[#00C2FF] font-mono font-bold flex items-center justify-center shadow-sm ${s[a]}`, children: b(n) }),
    r && /* @__PURE__ */ e("span", { className: `absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full ${l(r)}` })
  ] });
}
function yr({ avatars: n = [], max: o = 4, size: a = "md", className: r = "" }) {
  const i = n.slice(0, o), s = n.length - o;
  return /* @__PURE__ */ t("div", { className: `flex items-center -space-x-2 overflow-hidden ${r}`, children: [
    i.map((b, l) => /* @__PURE__ */ e(Pt, { ...b, size: a, className: "ring-2 ring-white dark:ring-[#0B132B]" }, l)),
    s > 0 && /* @__PURE__ */ t("div", { className: "w-9 h-9 rounded-full bg-slate-100 dark:bg-[#111C3D] border border-slate-200 dark:border-[#1C284E] text-slate-600 dark:text-slate-300 font-mono text-xs font-bold flex items-center justify-center ring-2 ring-white dark:ring-[#0B132B] shadow-sm tabular-nums", children: [
      "+",
      s
    ] })
  ] });
}
function Cr({
  title: n = "No Records Found",
  description: o = "No telemetry or ERP transaction records match the active filter criteria.",
  icon: a = lt,
  action: r,
  className: i = ""
}) {
  return /* @__PURE__ */ t("div", { className: `p-10 rounded-[var(--bds-radius,10px)] border border-dashed border-slate-200 dark:border-[#1C284E] bg-slate-50/50 dark:bg-[#060B18]/60 text-center flex flex-col items-center justify-center space-y-3 ${i}`, children: [
    /* @__PURE__ */ e("div", { className: "w-11 h-11 rounded-xl bg-slate-100 dark:bg-[#111C3D] border border-slate-200/80 dark:border-[#1C284E] text-[#0066FF] dark:text-[#00C2FF] flex items-center justify-center", children: /* @__PURE__ */ e(a, { className: "w-5 h-5" }) }),
    /* @__PURE__ */ t("div", { className: "max-w-sm", children: [
      /* @__PURE__ */ e("h4", { className: "text-sm font-bold text-slate-800 dark:text-slate-200 tracking-tight", children: n }),
      /* @__PURE__ */ e("p", { className: "text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed", children: o })
    ] }),
    r && /* @__PURE__ */ e("div", { className: "pt-2", children: r })
  ] });
}
function Er({
  startDate: n = "2026-09-01",
  endDate: o = "2026-09-30",
  onChange: a,
  presets: r = [
    { label: "Today (오늘)", range: ["2026-09-02", "2026-09-02"] },
    { label: "Yesterday (어제)", range: ["2026-09-01", "2026-09-01"] },
    { label: "Last 7 Days (최근 7일)", range: ["2026-08-26", "2026-09-02"] },
    { label: "Month to Date (당월)", range: ["2026-09-01", "2026-09-30"] },
    { label: "Q3 Fiscal Period (3분기)", range: ["2026-07-01", "2026-09-30"] },
    { label: "Year to Date (연간 누적)", range: ["2026-01-01", "2026-09-02"] }
  ],
  className: i = ""
}) {
  const [s, b] = N(!1), [l, d] = N("Month to Date (당월)"), [c, x] = N(n), [h, f] = N(o), m = (p) => {
    d(p.label), x(p.range[0]), f(p.range[1]), a && a(p.range[0], p.range[1]), b(!1);
  }, g = () => {
    d("Custom Range"), a && a(c, h), b(!1);
  };
  return /* @__PURE__ */ t("div", { className: C("relative inline-block text-xs", i), children: [
    /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        onClick: () => b(!s),
        "aria-haspopup": "dialog",
        "aria-expanded": s,
        className: "flex items-center gap-2 px-3.5 py-2 rounded-[var(--bds-radius,10px)] border border-slate-300 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] text-slate-800 dark:text-slate-100 hover:border-[#0066FF] dark:hover:border-[#00C2FF] shadow-sm transition",
        children: [
          /* @__PURE__ */ e(dt, { className: "w-4 h-4 text-[#0066FF] dark:text-[#00C2FF]" }),
          /* @__PURE__ */ t("span", { className: "font-mono font-bold tabular-nums", children: [
            c,
            " ~ ",
            h
          ] }),
          /* @__PURE__ */ e("span", { className: "text-[10px] px-2 py-0.5 rounded font-semibold bg-[#EFF6FF] text-[#0066FF] dark:bg-[#0066FF]/20 dark:text-[#00C2FF] border border-[#BFDBFE] dark:border-[#0066FF]/40", children: l }),
          /* @__PURE__ */ e(W, { className: "w-3.5 h-3.5 text-slate-400" })
        ]
      }
    ),
    s && /* @__PURE__ */ t(
      "div",
      {
        role: "dialog",
        "aria-modal": "true",
        className: "absolute right-0 mt-2 z-50 w-80 rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] shadow-2xl overflow-hidden p-4 space-y-4 animate-fadeIn",
        children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("span", { className: "text-[11px] font-bold text-slate-500 dark:text-slate-400 block mb-2", children: "Preset Fiscal Periods" }),
            /* @__PURE__ */ e("div", { className: "grid grid-cols-2 gap-1.5", children: r.map((p) => /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => m(p),
                className: C(
                  "p-2 rounded-lg text-left text-[11px] font-semibold transition flex items-center justify-between",
                  l === p.label ? "bg-[#EFF6FF] text-[#0066FF] dark:bg-[#0066FF]/20 dark:text-[#00C2FF] border border-[#BFDBFE] dark:border-[#0066FF]/40" : "hover:bg-slate-100 dark:hover:bg-[#111C3D] text-slate-700 dark:text-slate-300"
                ),
                children: [
                  /* @__PURE__ */ e("span", { className: "truncate", children: p.label }),
                  l === p.label && /* @__PURE__ */ e(_, { className: "w-3 h-3 text-[#0066FF] dark:text-[#00C2FF] shrink-0" })
                ]
              },
              p.label
            )) })
          ] }),
          /* @__PURE__ */ t("div", { className: "pt-2 border-t border-slate-100 dark:border-[#1C284E] space-y-2", children: [
            /* @__PURE__ */ e("span", { className: "text-[11px] font-bold text-slate-500 dark:text-slate-400 block", children: "Custom Date Range" }),
            /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-2", children: [
              /* @__PURE__ */ e(
                "input",
                {
                  type: "date",
                  value: c,
                  onChange: (p) => x(p.target.value),
                  className: "w-full text-xs font-mono p-1.5 rounded-lg border border-slate-300 dark:border-[#1C284E] bg-slate-50 dark:bg-[#060B18] text-slate-800 dark:text-slate-200 outline-none"
                }
              ),
              /* @__PURE__ */ e(
                "input",
                {
                  type: "date",
                  value: h,
                  onChange: (p) => f(p.target.value),
                  className: "w-full text-xs font-mono p-1.5 rounded-lg border border-slate-300 dark:border-[#1C284E] bg-slate-50 dark:bg-[#060B18] text-slate-800 dark:text-slate-200 outline-none"
                }
              )
            ] }),
            /* @__PURE__ */ t("div", { className: "flex justify-end gap-2 pt-1", children: [
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => b(!1),
                  className: "px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-500 hover:bg-slate-100 dark:hover:bg-[#111C3D]",
                  children: "Cancel"
                }
              ),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: g,
                  className: "px-3 py-1.5 rounded-lg text-xs font-bold bg-[#0066FF] hover:bg-[#0052CC] text-white transition",
                  children: "Apply Period"
                }
              )
            ] })
          ] })
        ]
      }
    )
  ] });
}
const Ge = De({
  theme: "sapphireOps",
  setTheme: () => {
  },
  toggleTheme: () => {
  },
  primaryColor: "#0066FF",
  setPrimaryColor: () => {
  },
  borderRadius: "10px",
  setBorderRadius: () => {
  }
});
function Br({
  children: n,
  defaultTheme: o = "sapphireOps",
  defaultPrimaryColor: a = "#0066FF",
  defaultBorderRadius: r = "10px"
}) {
  const [i, s] = N(o), [b, l] = N(a), [d, c] = N(r);
  I(() => {
    _e(i), b && document.documentElement.style.setProperty("--bds-primary", b), d && document.documentElement.style.setProperty("--bds-radius", d);
  }, [i, b, d]);
  const x = () => {
    s((h) => h === "sapphireOps" ? "sentinelCyber" : "sapphireOps");
  };
  return /* @__PURE__ */ e(
    Ge.Provider,
    {
      value: {
        theme: i,
        setTheme: s,
        toggleTheme: x,
        primaryColor: b,
        setPrimaryColor: l,
        borderRadius: d,
        setBorderRadius: c
      },
      children: /* @__PURE__ */ e("div", { className: "bds-theme-root", children: n })
    }
  );
}
const Sr = () => Pe(Ge), Ne = {
  none: "gap-0",
  xs: "gap-1.5",
  // 6px
  sm: "gap-3",
  // 12px
  md: "gap-4",
  // 16px
  lg: "gap-6",
  // 24px
  xl: "gap-8"
  // 32px
}, $t = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
  5: "grid-cols-5",
  6: "grid-cols-6",
  7: "grid-cols-7",
  8: "grid-cols-8",
  9: "grid-cols-9",
  10: "grid-cols-10",
  11: "grid-cols-11",
  12: "grid-cols-12"
}, Tt = {
  1: "sm:grid-cols-1",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-4",
  6: "sm:grid-cols-6",
  12: "sm:grid-cols-12"
}, Lt = {
  1: "md:grid-cols-1",
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-4",
  6: "md:grid-cols-6",
  12: "md:grid-cols-12"
}, Rt = {
  1: "lg:grid-cols-1",
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
  6: "lg:grid-cols-6",
  12: "lg:grid-cols-12"
}, Mt = {
  1: "xl:grid-cols-1",
  2: "xl:grid-cols-2",
  3: "xl:grid-cols-3",
  4: "xl:grid-cols-4",
  5: "xl:grid-cols-5",
  6: "xl:grid-cols-6",
  12: "xl:grid-cols-12"
};
function Ar({
  children: n,
  cols: o = 12,
  colsSm: a,
  colsMd: r,
  colsLg: i,
  colsXl: s,
  gap: b = "md",
  autoFit: l = !1,
  minColWidth: d = "280px",
  className: c = "",
  ...x
}) {
  const h = Ne[b] || Ne.md;
  if (l)
    return /* @__PURE__ */ e(
      "div",
      {
        className: `grid ${h} ${c}`,
        style: { gridTemplateColumns: `repeat(auto-fit, minmax(${d}, 1fr))` },
        ...x,
        children: n
      }
    );
  const f = $t[o] || "grid-cols-12", m = a && Tt[a] || "", g = r && Lt[r] || "", p = i && Rt[i] || "", w = s && Mt[s] || "";
  return /* @__PURE__ */ e(
    "div",
    {
      className: `grid ${f} ${m} ${g} ${p} ${w} ${h} ${c}`.trim(),
      ...x,
      children: n
    }
  );
}
const jt = {
  1: "col-span-1",
  2: "col-span-2",
  3: "col-span-3",
  4: "col-span-4",
  5: "col-span-5",
  6: "col-span-6",
  7: "col-span-7",
  8: "col-span-8",
  9: "col-span-9",
  10: "col-span-10",
  11: "col-span-11",
  12: "col-span-12",
  full: "col-span-full"
}, It = {
  1: "sm:col-span-1",
  2: "sm:col-span-2",
  3: "sm:col-span-3",
  4: "sm:col-span-4",
  6: "sm:col-span-6",
  12: "sm:col-span-12",
  full: "sm:col-span-full"
}, _t = {
  1: "md:col-span-1",
  2: "md:col-span-2",
  3: "md:col-span-3",
  4: "md:col-span-4",
  6: "md:col-span-6",
  8: "md:col-span-8",
  12: "md:col-span-12",
  full: "md:col-span-full"
}, Ot = {
  1: "lg:col-span-1",
  2: "lg:col-span-2",
  3: "lg:col-span-3",
  4: "lg:col-span-4",
  6: "lg:col-span-6",
  8: "lg:col-span-8",
  9: "lg:col-span-9",
  12: "lg:col-span-12",
  full: "lg:col-span-full"
}, Gt = {
  1: "xl:col-span-1",
  2: "xl:col-span-2",
  3: "xl:col-span-3",
  4: "xl:col-span-4",
  6: "xl:col-span-6",
  8: "xl:col-span-8",
  9: "xl:col-span-9",
  12: "xl:col-span-12",
  full: "xl:col-span-full"
};
function Dr({
  children: n,
  span: o = 12,
  spanSm: a,
  spanMd: r,
  spanLg: i,
  spanXl: s,
  className: b = "",
  ...l
}) {
  const d = jt[o] || "col-span-12", c = a && It[a] || "", x = r && _t[r] || "", h = i && Ot[i] || "", f = s && Gt[s] || "";
  return /* @__PURE__ */ e(
    "div",
    {
      className: `${d} ${c} ${x} ${h} ${f} ${b}`.trim(),
      ...l,
      children: n
    }
  );
}
const we = {
  online: {
    dot: "bg-emerald-500",
    ring: "bg-emerald-400",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-400 dark:border-emerald-800",
    defaultLabel: "정상 가동"
  },
  warning: {
    dot: "bg-amber-500",
    ring: "bg-amber-400",
    badge: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-400 dark:border-amber-800",
    defaultLabel: "경고"
  },
  critical: {
    dot: "bg-rose-500",
    ring: "bg-rose-400",
    badge: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-400 dark:border-rose-800",
    defaultLabel: "위험 / 중단"
  },
  busy: {
    dot: "bg-blue-500",
    ring: "bg-blue-400",
    badge: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-400 dark:border-blue-800",
    defaultLabel: "처리 중"
  },
  maintenance: {
    dot: "bg-purple-500",
    ring: "bg-purple-400",
    badge: "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/60 dark:text-purple-400 dark:border-purple-800",
    defaultLabel: "점검 중"
  },
  offline: {
    dot: "bg-slate-400",
    ring: "bg-slate-300",
    badge: "bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700",
    defaultLabel: "연결 끊김"
  }
}, ye = {
  sm: { dot: "w-2 h-2", ping: "w-2 h-2", text: "text-[11px]" },
  md: { dot: "w-2.5 h-2.5", ping: "w-2.5 h-2.5", text: "text-xs" },
  lg: { dot: "w-3 h-3", ping: "w-3 h-3", text: "text-sm" }
};
function He({
  status: n = "online",
  label: o,
  pulse: a = !0,
  size: r = "md",
  metric: i,
  variant: s = "badge",
  // 'badge' | 'inline' | 'dot-only'
  className: b = ""
}) {
  const l = we[n] || we.online, d = ye[r] || ye.md, c = o !== void 0 ? o : l.defaultLabel, x = a && n !== "offline";
  return s === "dot-only" ? /* @__PURE__ */ t("span", { className: `relative inline-flex items-center justify-center ${b}`, title: c, children: [
    x && /* @__PURE__ */ e("span", { className: `animate-ping absolute inline-flex h-full w-full rounded-full ${l.ring} opacity-75` }),
    /* @__PURE__ */ e("span", { className: `relative inline-flex rounded-full ${d.dot} ${l.dot}` })
  ] }) : s === "inline" ? /* @__PURE__ */ t("div", { className: `inline-flex items-center gap-2 ${d.text} font-medium text-slate-700 dark:text-slate-200 ${b}`, children: [
    /* @__PURE__ */ t("span", { className: "relative flex items-center justify-center", children: [
      x && /* @__PURE__ */ e("span", { className: `animate-ping absolute inline-flex ${d.ping} rounded-full ${l.ring} opacity-75` }),
      /* @__PURE__ */ e("span", { className: `relative inline-flex rounded-full ${d.dot} ${l.dot}` })
    ] }),
    c && /* @__PURE__ */ e("span", { children: c }),
    i && /* @__PURE__ */ t("span", { className: "font-mono text-[11px] text-slate-400 font-semibold ml-0.5", children: [
      "(",
      i,
      ")"
    ] })
  ] }) : /* @__PURE__ */ t(
    "div",
    {
      className: `inline-flex items-center gap-2 px-2.5 py-1 rounded-full border ${l.badge} ${d.text} font-semibold transition-all ${b}`,
      children: [
        /* @__PURE__ */ t("span", { className: "relative flex items-center justify-center", children: [
          x && /* @__PURE__ */ e("span", { className: `animate-ping absolute inline-flex ${d.ping} rounded-full ${l.ring} opacity-75` }),
          /* @__PURE__ */ e("span", { className: `relative inline-flex rounded-full ${d.dot} ${l.dot}` })
        ] }),
        c && /* @__PURE__ */ e("span", { children: c }),
        i && /* @__PURE__ */ e("span", { className: "font-mono text-[10px] opacity-80 pl-1 border-l border-current/20 font-bold", children: i })
      ]
    }
  );
}
function Ce({
  label: n = "Resource Usage",
  value: o = 65,
  min: a = 0,
  max: r = 100,
  unit: i = "%",
  thresholds: s = { warning: 70, critical: 85 },
  variant: b = "circular",
  // 'circular' | 'linear'
  size: l = 120,
  // for circular
  subtext: d,
  icon: c,
  className: x = ""
}) {
  const h = Math.min(Math.max(o, a), r), f = Math.round((h - a) / (r - a) * 100);
  let m = "emerald", g = "#10B981", p = "text-emerald-700 dark:text-emerald-400", w = "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:border-emerald-800";
  f >= s.critical ? (m = "rose", g = "#F43F5E", p = "text-rose-700 dark:text-rose-400", w = "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:border-rose-800") : f >= s.warning && (m = "amber", g = "#F59E0B", p = "text-amber-700 dark:text-amber-400", w = "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:border-amber-800");
  const k = 9, y = (l - k) / 2, E = 2 * Math.PI * y, P = E - f / 100 * E;
  return b === "linear" ? /* @__PURE__ */ t("div", { className: `p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xs ${x}`, children: [
    /* @__PURE__ */ t("div", { className: "flex items-center justify-between mb-2", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
        c && /* @__PURE__ */ e(c, { className: "w-4 h-4 text-slate-500" }),
        /* @__PURE__ */ e("span", { className: "text-xs font-bold text-slate-700 dark:text-slate-300 font-sans", children: n })
      ] }),
      /* @__PURE__ */ t("span", { className: `font-mono text-xs font-bold px-2 py-0.5 rounded-md border ${w}`, children: [
        o,
        i
      ] })
    ] }),
    /* @__PURE__ */ e("div", { className: "w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden", children: /* @__PURE__ */ e(
      "div",
      {
        className: `h-full transition-all duration-500 rounded-full ${m === "rose" ? "bg-rose-500" : m === "amber" ? "bg-amber-500" : "bg-emerald-500"}`,
        style: { width: `${f}%` }
      }
    ) }),
    /* @__PURE__ */ t("div", { className: "flex justify-between items-center mt-2 text-[11px] text-slate-400 font-mono", children: [
      /* @__PURE__ */ t("span", { children: [
        a,
        i
      ] }),
      d && /* @__PURE__ */ e("span", { className: "font-sans text-slate-500", children: d }),
      /* @__PURE__ */ t("span", { children: [
        r,
        i
      ] })
    ] })
  ] }) : /* @__PURE__ */ t("div", { className: `flex flex-col items-center justify-center p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xs ${x}`, children: [
    /* @__PURE__ */ t("div", { className: "relative flex items-center justify-center", style: { width: l, height: l }, children: [
      /* @__PURE__ */ t("svg", { width: l, height: l, className: "transform -rotate-90", children: [
        /* @__PURE__ */ e(
          "circle",
          {
            cx: l / 2,
            cy: l / 2,
            r: y,
            stroke: "currentColor",
            strokeWidth: k,
            className: "text-slate-100 dark:text-slate-800",
            fill: "transparent"
          }
        ),
        /* @__PURE__ */ e(
          "circle",
          {
            cx: l / 2,
            cy: l / 2,
            r: y,
            stroke: g,
            strokeWidth: k,
            strokeDasharray: E,
            strokeDashoffset: P,
            strokeLinecap: "round",
            fill: "transparent",
            className: "transition-all duration-700 ease-out"
          }
        )
      ] }),
      /* @__PURE__ */ t("div", { className: "absolute inset-0 flex flex-col items-center justify-center text-center", children: [
        /* @__PURE__ */ t("span", { className: `font-mono font-extrabold text-xl tracking-tight ${p}`, children: [
          o,
          /* @__PURE__ */ e("span", { className: "text-xs font-semibold ml-0.5 opacity-80", children: i })
        ] }),
        c && /* @__PURE__ */ e(c, { className: "w-3.5 h-3.5 text-slate-400 mt-0.5" })
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "mt-2 text-center", children: [
      /* @__PURE__ */ e("div", { className: "text-xs font-bold text-slate-800 dark:text-slate-200 font-sans", children: n }),
      d && /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-400 font-mono mt-0.5", children: d })
    ] })
  ] });
}
function Pr({
  nodeId: n = "NODE-SAP-PRD-01",
  nodeName: o = "SAP S/4HANA Core Gateway",
  status: a = "online",
  latency: r = 14,
  uptime: i = "99.98%",
  cpu: s = 42,
  memory: b = 68,
  throughput: l = "1,240 req/s",
  lastChecked: d = "Just now",
  onAction: c,
  actionLabel: x = "Inspect Node",
  className: h = ""
}) {
  const f = a === "critical", m = a === "warning";
  return /* @__PURE__ */ t(
    "div",
    {
      className: C(
        "rounded-[var(--bds-radius,10px)] border p-5 transition-all duration-200 bg-white dark:bg-[#0B132B] flex flex-col justify-between gap-4 shadow-bds-card",
        f ? "border-rose-300 dark:border-rose-800/80 border-t-2 border-t-rose-500" : m ? "border-amber-300 dark:border-amber-800/80 border-t-2 border-t-amber-500" : "border-slate-200/90 dark:border-[#1C284E] border-t-2 border-t-[#0066FF] hover:border-[#0066FF]/50 dark:hover:border-[#00C2FF]/50",
        h
      ),
      children: [
        /* @__PURE__ */ t("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ t("div", { className: "flex items-start gap-3 min-w-0", children: [
            /* @__PURE__ */ e(
              "div",
              {
                className: C(
                  "p-2.5 rounded-lg border shrink-0",
                  f ? "bg-rose-50 border-rose-200 text-rose-600 dark:bg-rose-950/50 dark:border-rose-800 dark:text-rose-400" : m ? "bg-amber-50 border-amber-200 text-amber-600 dark:bg-amber-950/50 dark:border-amber-800 dark:text-amber-400" : "bg-[#EFF6FF] border-[#BFDBFE] text-[#0066FF] dark:bg-[#0066FF]/15 dark:border-[#0066FF]/35 dark:text-[#00C2FF]"
                ),
                children: /* @__PURE__ */ e(nt, { className: "w-4 h-4" })
              }
            ),
            /* @__PURE__ */ t("div", { className: "min-w-0", children: [
              /* @__PURE__ */ e("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ e("span", { className: "font-mono text-[10px] font-bold text-[#0066FF] dark:text-[#00C2FF] tracking-wider uppercase truncate", children: n }) }),
              /* @__PURE__ */ e("h4", { className: "text-sm font-bold text-slate-900 dark:text-white truncate mt-0.5", children: o })
            ] })
          ] }),
          /* @__PURE__ */ e(He, { status: a, size: "sm" })
        ] }),
        /* @__PURE__ */ t("div", { className: "grid grid-cols-3 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-[#060B18] border border-slate-100 dark:border-[#1C284E]", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("span", { className: "text-[10px] font-semibold text-slate-400 block", children: "Latency" }),
            /* @__PURE__ */ t(
              "span",
              {
                className: C(
                  "font-mono text-xs font-bold tabular-nums",
                  r > 200 ? "text-rose-600 dark:text-rose-400" : r > 100 ? "text-amber-600 dark:text-amber-400" : "text-slate-800 dark:text-slate-100"
                ),
                children: [
                  r,
                  " ms"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("span", { className: "text-[10px] font-semibold text-slate-400 block", children: "Uptime" }),
            /* @__PURE__ */ e("span", { className: "font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400 tabular-nums", children: i })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("span", { className: "text-[10px] font-semibold text-slate-400 block", children: "Throughput" }),
            /* @__PURE__ */ e("span", { className: "font-mono text-xs font-bold text-slate-800 dark:text-slate-100 truncate block tabular-nums", children: l })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { className: "space-y-3", children: [
          /* @__PURE__ */ e(
            Ce,
            {
              variant: "linear",
              label: "CPU Load",
              value: s,
              unit: "%",
              icon: be,
              thresholds: { warning: 75, critical: 90 }
            }
          ),
          /* @__PURE__ */ e(
            Ce,
            {
              variant: "linear",
              label: "Memory Allocation",
              value: b,
              unit: "%",
              icon: ot,
              thresholds: { warning: 80, critical: 92 }
            }
          )
        ] }),
        /* @__PURE__ */ t("div", { className: "pt-3 border-t border-slate-100 dark:border-[#1C284E] flex items-center justify-between text-[11px] text-slate-400", children: [
          /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1 font-mono", children: [
            /* @__PURE__ */ e(ne, { className: "w-3 h-3" }),
            "Synced: ",
            d
          ] }),
          c && /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: c,
              className: "inline-flex items-center gap-1 font-semibold text-[#0066FF] dark:text-[#00C2FF] hover:underline",
              children: [
                x,
                /* @__PURE__ */ e(it, { className: "w-3.5 h-3.5" })
              ]
            }
          )
        ] })
      ]
    }
  );
}
const Ee = {
  INFO: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/70 dark:text-blue-300 dark:border-blue-800",
  WARN: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-800",
  ERROR: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/70 dark:text-rose-300 dark:border-rose-800",
  DEBUG: "bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700"
};
function $r({
  title: n = "Real-time System Logs",
  logs: o = [],
  maxHeight: a = "360px",
  showSearch: r = !0,
  showLevelFilter: i = !0,
  autoScroll: s = !0,
  onClear: b,
  className: l = ""
}) {
  const [d, c] = N(""), [x, h] = N("ALL"), [f, m] = N(s), [g, p] = N(!1), w = ee(null);
  I(() => {
    f && w.current && (w.current.scrollTop = w.current.scrollHeight);
  }, [o, f]);
  const k = o.filter((E) => {
    var F, v, D;
    if (x !== "ALL" && E.level !== x) return !1;
    if (!d) return !0;
    const P = d.toLowerCase();
    return ((F = E.message) == null ? void 0 : F.toLowerCase().includes(P)) || ((v = E.source) == null ? void 0 : v.toLowerCase().includes(P)) || ((D = E.timestamp) == null ? void 0 : D.toLowerCase().includes(P));
  }), y = () => {
    const E = k.map((P) => `[${P.timestamp}] [${P.level}] ${P.source ? `[${P.source}] ` : ""}${P.message}`).join(`
`);
    navigator.clipboard.writeText(E), p(!0), setTimeout(() => p(!1), 2e3);
  };
  return /* @__PURE__ */ t("div", { className: `bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-xs flex flex-col font-sans ${l}`, children: [
    /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900 gap-2", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ e(me, { className: "w-4 h-4 text-slate-600 dark:text-slate-400" }),
        /* @__PURE__ */ e("span", { className: "text-xs font-bold text-slate-800 dark:text-slate-200", children: n }),
        /* @__PURE__ */ t("span", { className: "font-mono text-[11px] text-slate-500 bg-slate-200/60 dark:bg-slate-800 px-2 py-0.5 rounded-full font-semibold", children: [
          k.length,
          " lines"
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2 flex-wrap text-xs", children: [
        r && /* @__PURE__ */ t("div", { className: "relative", children: [
          /* @__PURE__ */ e(q, { className: "w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" }),
          /* @__PURE__ */ e(
            "input",
            {
              type: "text",
              value: d,
              onChange: (E) => c(E.target.value),
              placeholder: "로그 검색...",
              className: "pl-8 pr-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500 w-36 sm:w-48"
            }
          )
        ] }),
        i && /* @__PURE__ */ t(
          "select",
          {
            value: x,
            onChange: (E) => h(E.target.value),
            className: "px-2 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-700 dark:text-slate-200 font-semibold focus:outline-none cursor-pointer",
            children: [
              /* @__PURE__ */ e("option", { value: "ALL", children: "전체 레벨" }),
              /* @__PURE__ */ e("option", { value: "INFO", children: "INFO" }),
              /* @__PURE__ */ e("option", { value: "WARN", children: "WARN" }),
              /* @__PURE__ */ e("option", { value: "ERROR", children: "ERROR" }),
              /* @__PURE__ */ e("option", { value: "DEBUG", children: "DEBUG" })
            ]
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            onClick: () => m(!f),
            className: `p-1.5 rounded-lg border text-xs cursor-pointer transition-colors ${f ? "bg-blue-50 text-[#0066FF] border-blue-200 dark:bg-blue-950 dark:border-blue-800" : "bg-white text-slate-400 border-slate-200 dark:bg-slate-800 dark:border-slate-700"}`,
            title: f ? "자동 스크롤 켜짐" : "자동 스크롤 꺼짐",
            children: /* @__PURE__ */ e(Re, { className: "w-3.5 h-3.5" })
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            onClick: y,
            className: "p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 cursor-pointer transition-colors",
            title: "로그 전체 복사",
            children: g ? /* @__PURE__ */ e(_, { className: "w-3.5 h-3.5 text-emerald-600" }) : /* @__PURE__ */ e(ce, { className: "w-3.5 h-3.5" })
          }
        ),
        b && /* @__PURE__ */ e(
          "button",
          {
            onClick: b,
            className: "p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-rose-600 hover:bg-rose-50 cursor-pointer transition-colors",
            title: "로그 지우기",
            children: /* @__PURE__ */ e(Me, { className: "w-3.5 h-3.5" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ e(
      "div",
      {
        ref: w,
        className: "overflow-y-auto p-4 bg-[#060B18] text-slate-200 font-mono text-[11px] leading-relaxed divide-y divide-slate-800/40",
        style: { maxHeight: a },
        children: k.length === 0 ? /* @__PURE__ */ e("div", { className: "text-center py-12 text-slate-500 font-mono", children: "표시할 로그 데이터가 없습니다." }) : k.map((E, P) => {
          const F = E.level || "INFO", v = Ee[F] || Ee.INFO;
          return /* @__PURE__ */ t("div", { className: "py-1.5 flex items-start gap-2.5 hover:bg-slate-800/30 px-1 rounded transition-colors", children: [
            /* @__PURE__ */ e("span", { className: "text-slate-500 select-none shrink-0 text-[10px]", children: E.timestamp || "00:00:00" }),
            /* @__PURE__ */ e("span", { className: `px-1.5 py-0.2 rounded text-[10px] font-bold border shrink-0 ${v}`, children: F }),
            E.source && /* @__PURE__ */ t("span", { className: "text-cyan-400 font-bold shrink-0", children: [
              "[",
              E.source,
              "]"
            ] }),
            /* @__PURE__ */ e("span", { className: "text-slate-300 break-all whitespace-pre-wrap flex-1", children: E.message })
          ] }, E.id || P);
        })
      }
    )
  ] });
}
const Be = {
  critical: {
    bg: "bg-rose-50 border-rose-200 dark:bg-rose-950/70 dark:border-rose-900",
    text: "text-rose-900 dark:text-rose-100",
    iconColor: "text-rose-600 dark:text-rose-400",
    badge: "bg-rose-600 text-white",
    icon: oe,
    defaultTitle: "긴급 시스템 장애"
  },
  warning: {
    bg: "bg-amber-50 border-amber-200 dark:bg-amber-950/70 dark:border-amber-900",
    text: "text-amber-900 dark:text-amber-100",
    iconColor: "text-amber-600 dark:text-amber-400",
    badge: "bg-amber-600 text-white",
    icon: Q,
    defaultTitle: "성능 지연 경고"
  },
  info: {
    bg: "bg-blue-50 border-blue-200 dark:bg-blue-950/70 dark:border-blue-900",
    text: "text-blue-900 dark:text-blue-100",
    iconColor: "text-blue-600 dark:text-blue-400",
    badge: "bg-blue-600 text-white",
    icon: le,
    defaultTitle: "시스템 공지"
  },
  success: {
    bg: "bg-emerald-50 border-emerald-200 dark:bg-emerald-950/70 dark:border-emerald-900",
    text: "text-emerald-900 dark:text-emerald-100",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    badge: "bg-emerald-600 text-white",
    icon: Z,
    defaultTitle: "정상 복구 완료"
  }
};
function Tr({
  severity: n = "critical",
  title: o,
  message: a = "SAP RFC 통신 모듈 지연(>500ms)이 감지되었습니다.",
  timestamp: r = "방금 전",
  actionText: i,
  onAction: s,
  onDismiss: b,
  className: l = ""
}) {
  const d = Be[n] || Be.critical, c = d.icon;
  return /* @__PURE__ */ t(
    "div",
    {
      className: `border rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs ${d.bg} ${l}`,
      children: [
        /* @__PURE__ */ t("div", { className: "flex items-start sm:items-center gap-3", children: [
          /* @__PURE__ */ e("div", { className: `p-1.5 rounded-lg shrink-0 ${d.iconColor} bg-white dark:bg-slate-900 shadow-2xs`, children: /* @__PURE__ */ e(c, { className: "w-5 h-5" }) }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ t("div", { className: "flex items-center gap-2 flex-wrap", children: [
              /* @__PURE__ */ e("span", { className: `text-[10px] font-bold font-mono px-2 py-0.5 rounded-full uppercase tracking-wider ${d.badge}`, children: n }),
              /* @__PURE__ */ e("span", { className: `text-xs font-bold font-sans ${d.text}`, children: o || d.defaultTitle }),
              r && /* @__PURE__ */ t("span", { className: "text-[11px] font-mono opacity-60 text-slate-500 dark:text-slate-400", children: [
                "· ",
                r
              ] })
            ] }),
            /* @__PURE__ */ e("p", { className: "text-xs font-medium text-slate-700 dark:text-slate-300 mt-1 font-sans", children: a })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { className: "flex items-center gap-2 shrink-0 self-end sm:self-center", children: [
          i && s && /* @__PURE__ */ t(
            "button",
            {
              onClick: s,
              className: "inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-white dark:bg-slate-900 border border-current/20 hover:bg-slate-50 cursor-pointer transition-colors shadow-2xs",
              children: [
                /* @__PURE__ */ e("span", { children: i }),
                /* @__PURE__ */ e(re, { className: "w-3.5 h-3.5" })
              ]
            }
          ),
          b && /* @__PURE__ */ e(
            "button",
            {
              onClick: b,
              className: "p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer transition-colors",
              title: "닫기",
              children: /* @__PURE__ */ e(G, { className: "w-4 h-4" })
            }
          )
        ] })
      ]
    }
  );
}
const Se = [
  { line: 42, type: "context", code: "DATA: lt_ekpo TYPE TABLE OF ekpo," },
  { line: 43, type: "context", code: "      ls_ekpo TYPE ekpo," },
  { line: 44, type: "removed", code: "      lv_netwr TYPE netwr." },
  { line: 45, type: "removed", code: "* [DEAD CODE] Legacy R/3 manual loop & READ TABLE" },
  { line: 46, type: "removed", code: "READ TABLE lt_ekpo INTO ls_ekpo WITH KEY ebeln = iv_ebeln BINARY SEARCH." },
  { line: 47, type: "removed", code: "IF sy-subrc = 0." },
  { line: 48, type: "removed", code: "  MOVE ls_ekpo-netwr TO lv_netwr." },
  { line: 49, type: "removed", code: "ENDIF." }
], Ae = [
  { line: 42, type: "context", code: "DATA: lt_ekpo TYPE SORTED TABLE OF ekpo WITH UNIQUE KEY ebeln." },
  { line: 43, type: "added", code: '" Clean ABAP 7.40+ Inline Declaration & Table Expression' },
  { line: 44, type: "added", code: "FINAL(lv_netwr) = VALUE netwr( lt_ekpo[ ebeln = iv_ebeln ]-netwr OPTIONAL )." }
];
function Lr({
  title: n = "ZMM_PO_CONFIRM_PROC · Clean ABAP 7.40+ Modernization",
  language: o = "ABAP 7.40+ / S/4HANA Clean Core",
  equivalenceScore: a = "100% AST Verified",
  metrics: r = [
    { label: "DB Loop Reduction", value: "-68.4%" },
    { label: "Dead Code Removed", value: "14 Lines" },
    { label: "Clean Core Level", value: "Tier-1 (Cloud Ready)" }
  ],
  legacyLines: i = Se,
  modernLines: s = Ae,
  defaultView: b = "split",
  // 'split' | 'unified'
  onApply: l,
  applyLabel: d = "Apply Clean Core Patch",
  className: c = ""
}) {
  const [x, h] = N(b), [f, m] = N(!1), g = O(() => typeof i == "string" ? i.split(`
`).map((k, y) => ({
    line: y + 1,
    type: "removed",
    code: k
  })) : Array.isArray(i) ? i : Se, [i]), p = O(() => typeof s == "string" ? s.split(`
`).map((k, y) => ({
    line: y + 1,
    type: "added",
    code: k
  })) : Array.isArray(s) ? s : Ae, [s]), w = () => {
    const k = p.map((y) => y.code).join(`
`);
    navigator != null && navigator.clipboard && navigator.clipboard.writeText(k), m(!0), setTimeout(() => m(!1), 1800);
  };
  return /* @__PURE__ */ t(
    "div",
    {
      className: C(
        "rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] shadow-bds-card overflow-hidden border-t-2 border-t-[#0066FF]",
        c
      ),
      children: [
        /* @__PURE__ */ t("div", { className: "px-5 py-3.5 border-b border-slate-200 dark:border-[#1C284E] bg-slate-50/70 dark:bg-[#111C3D]/60 flex flex-wrap items-center justify-between gap-3", children: [
          /* @__PURE__ */ t("div", { className: "flex items-center gap-3 min-w-0", children: [
            /* @__PURE__ */ e("div", { className: "p-2 rounded-lg bg-[#0066FF]/10 dark:bg-[#0066FF]/20 text-[#0066FF] dark:text-[#00C2FF] shrink-0", children: /* @__PURE__ */ e(ct, { className: "w-4 h-4" }) }),
            /* @__PURE__ */ t("div", { className: "min-w-0", children: [
              /* @__PURE__ */ t("div", { className: "flex items-center gap-2 flex-wrap", children: [
                /* @__PURE__ */ e("h3", { className: "text-xs font-bold text-slate-900 dark:text-white font-mono truncate", children: n }),
                /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800/70", children: [
                  /* @__PURE__ */ e(bt, { className: "w-3 h-3" }),
                  a
                ] })
              ] }),
              /* @__PURE__ */ e("p", { className: "text-[11px] text-slate-500 dark:text-slate-400 font-mono mt-0.5", children: o })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ t("div", { className: "inline-flex rounded-lg p-0.5 bg-slate-200/70 dark:bg-[#060B18] border border-slate-300/60 dark:border-[#1C284E] text-[11px] font-semibold", children: [
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => h("split"),
                  className: C(
                    "px-2.5 py-1 rounded-md transition",
                    x === "split" ? "bg-white dark:bg-[#111C3D] text-[#0066FF] dark:text-[#00C2FF] shadow-sm" : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                  ),
                  children: "Split View"
                }
              ),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => h("unified"),
                  className: C(
                    "px-2.5 py-1 rounded-md transition",
                    x === "unified" ? "bg-white dark:bg-[#111C3D] text-[#0066FF] dark:text-[#00C2FF] shadow-sm" : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                  ),
                  children: "Unified"
                }
              )
            ] }),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: w,
                className: "px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-[#1C284E] hover:bg-slate-100 dark:hover:bg-[#1C284E] text-slate-600 dark:text-slate-300 text-xs font-semibold inline-flex items-center gap-1.5 transition",
                children: [
                  f ? /* @__PURE__ */ e(_, { className: "w-3.5 h-3.5 text-emerald-500" }) : /* @__PURE__ */ e(ce, { className: "w-3.5 h-3.5" }),
                  /* @__PURE__ */ e("span", { children: f ? "Copied" : "Copy Clean Code" })
                ]
              }
            )
          ] })
        ] }),
        r && r.length > 0 && /* @__PURE__ */ t("div", { className: "px-5 py-2.5 bg-slate-100/60 dark:bg-[#060B18] border-b border-slate-200 dark:border-[#1C284E] flex flex-wrap items-center justify-between gap-4 text-xs", children: [
          /* @__PURE__ */ e("div", { className: "flex flex-wrap items-center gap-6", children: r.map((k, y) => /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ t("span", { className: "text-[11px] text-slate-500 dark:text-slate-400 font-medium", children: [
              k.label,
              ":"
            ] }),
            /* @__PURE__ */ e("span", { className: "font-mono font-bold text-[#0066FF] dark:text-[#00C2FF] tabular-nums", children: k.value })
          ] }, y)) }),
          l && /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: l,
              className: "px-3 py-1 rounded-lg bg-[#0066FF] hover:bg-[#0052CC] text-white text-[11px] font-bold inline-flex items-center gap-1.5 shadow-sm transition",
              children: [
                /* @__PURE__ */ e(mt, { className: "w-3 h-3" }),
                d,
                /* @__PURE__ */ e(re, { className: "w-3 h-3" })
              ]
            }
          )
        ] }),
        x === "split" ? /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-[#1C284E] bg-slate-50 dark:bg-[#060B18] text-slate-800 dark:text-slate-200 font-mono text-[11px]", children: [
          /* @__PURE__ */ t("div", { className: "overflow-x-auto max-h-80", children: [
            /* @__PURE__ */ t("div", { className: "px-4 py-2 bg-slate-100 dark:bg-[#0B132B] border-b border-slate-200 dark:border-[#1C284E] flex items-center justify-between text-[10px] font-bold text-rose-600 dark:text-rose-400 sticky top-0 z-10", children: [
              /* @__PURE__ */ e("span", { children: "AS-IS · LEGACY CBO (SYNTAX WARNING)" }),
              /* @__PURE__ */ t("span", { children: [
                "-",
                g.filter((k) => k.type === "removed").length,
                " lines"
              ] })
            ] }),
            /* @__PURE__ */ e("div", { className: "p-3 space-y-0.5", children: g.map((k, y) => /* @__PURE__ */ t(
              "div",
              {
                className: C(
                  "flex items-start px-2 py-0.5 rounded leading-relaxed",
                  k.type === "removed" ? "bg-rose-50 text-rose-900 border-l-2 border-rose-500 dark:bg-rose-950/55 dark:text-rose-200" : "text-slate-600 dark:text-slate-400"
                ),
                children: [
                  /* @__PURE__ */ e("span", { className: "w-8 shrink-0 text-slate-400 dark:text-slate-600 select-none tabular-nums", children: k.line }),
                  /* @__PURE__ */ e("span", { className: "w-4 shrink-0 select-none font-bold text-rose-500 dark:text-rose-400", children: k.type === "removed" ? "-" : " " }),
                  /* @__PURE__ */ e("pre", { className: "whitespace-pre overflow-x-auto", children: k.code })
                ]
              },
              y
            )) })
          ] }),
          /* @__PURE__ */ t("div", { className: "overflow-x-auto max-h-80", children: [
            /* @__PURE__ */ t("div", { className: "px-4 py-2 bg-slate-100 dark:bg-[#0B132B] border-b border-slate-200 dark:border-[#1C284E] flex items-center justify-between text-[10px] font-bold text-emerald-600 dark:text-emerald-400 sticky top-0 z-10", children: [
              /* @__PURE__ */ e("span", { children: "TO-BE · CLEAN ABAP 7.40+ (S/4HANA STANDARD)" }),
              /* @__PURE__ */ t("span", { children: [
                "+",
                p.filter((k) => k.type === "added").length,
                " lines"
              ] })
            ] }),
            /* @__PURE__ */ e("div", { className: "p-3 space-y-0.5", children: p.map((k, y) => /* @__PURE__ */ t(
              "div",
              {
                className: C(
                  "flex items-start px-2 py-0.5 rounded leading-relaxed",
                  k.type === "added" ? "bg-emerald-50 text-emerald-900 border-l-2 border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-200" : "text-slate-600 dark:text-slate-400"
                ),
                children: [
                  /* @__PURE__ */ e("span", { className: "w-8 shrink-0 text-slate-400 dark:text-slate-600 select-none tabular-nums", children: k.line }),
                  /* @__PURE__ */ e("span", { className: "w-4 shrink-0 select-none font-bold text-emerald-600 dark:text-emerald-400", children: k.type === "added" ? "+" : " " }),
                  /* @__PURE__ */ e("pre", { className: "whitespace-pre overflow-x-auto", children: k.code })
                ]
              },
              y
            )) })
          ] })
        ] }) : /* @__PURE__ */ t("div", { className: "bg-slate-50 dark:bg-[#060B18] text-slate-800 dark:text-slate-200 font-mono text-[11px] p-3 space-y-0.5 overflow-x-auto max-h-80", children: [
          g.filter((k) => k.type === "removed").map((k, y) => /* @__PURE__ */ t(
            "div",
            {
              className: "flex items-start px-2 py-0.5 rounded bg-rose-50 text-rose-900 border-l-2 border-rose-500 dark:bg-rose-950/50 dark:text-rose-200",
              children: [
                /* @__PURE__ */ e("span", { className: "w-8 shrink-0 text-slate-400 dark:text-slate-600 select-none tabular-nums", children: k.line }),
                /* @__PURE__ */ e("span", { className: "w-4 shrink-0 select-none font-bold text-rose-500 dark:text-rose-400", children: "-" }),
                /* @__PURE__ */ e("pre", { className: "whitespace-pre", children: k.code })
              ]
            },
            `rem-${y}`
          )),
          p.map((k, y) => /* @__PURE__ */ t(
            "div",
            {
              className: C(
                "flex items-start px-2 py-0.5 rounded",
                k.type === "added" ? "bg-emerald-50 text-emerald-900 border-l-2 border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-200" : "text-slate-600 dark:text-slate-400"
              ),
              children: [
                /* @__PURE__ */ e("span", { className: "w-8 shrink-0 text-slate-400 dark:text-slate-600 select-none tabular-nums", children: k.line }),
                /* @__PURE__ */ e("span", { className: "w-4 shrink-0 select-none font-bold text-emerald-600 dark:text-emerald-400", children: k.type === "added" ? "+" : " " }),
                /* @__PURE__ */ e("pre", { className: "whitespace-pre", children: k.code })
              ]
            },
            `add-${y}`
          ))
        ] })
      ]
    }
  );
}
const Ht = [
  {
    step: "01",
    layer: "SAP BAPI Connector",
    detail: "BAPI_PO_GETDETAIL1 returned E_TIMEOUT on Doc #4500012345 (3,420 ms > SLA 500 ms)",
    status: "critical"
  },
  {
    step: "02",
    layer: "Custom CBO Trace",
    detail: "Nested SELECT inside LOOP detected in ZMM_PO_CONFIRM_PROC (Line 46: Full Table Scan on EKPO)",
    status: "warning"
  },
  {
    step: "03",
    layer: "Deterministic AST Engine",
    detail: "Replaced nested READ TABLE with SORTED TABLE key expression; verified 100% output equivalence",
    status: "resolved"
  }
];
function Rr({
  mode: n = "inline",
  // 'inline' | 'drawer'
  isOpen: o = !0,
  onClose: a,
  incidentId: r = "RCA-2026-SAP-089",
  title: i = "Purchase Order #4500012345 Approval Timeout Diagnosis",
  targetObject: s = "CBO Program: ZMM_PO_CONFIRM_PROC",
  confidence: b = 98.4,
  engineMode: l = "Deterministic AST + Hybrid LLM",
  summary: d = "Unindexed nested READ TABLE on EKPO (1.2M rows) triggered RFC worker pool exhaustion during peak MM batch closing.",
  evidenceChain: c = Ht,
  onPrimaryAction: x,
  primaryActionLabel: h = "Open in Clean Studio (1-Click Refactor)",
  className: f = ""
}) {
  if (n === "drawer" && !o) return null;
  const m = /* @__PURE__ */ t(
    "div",
    {
      className: C(
        "rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] shadow-bds-card overflow-hidden border-t-2 border-t-[#00C2FF]",
        n === "drawer" && "w-full max-w-xl h-full rounded-none border-t-0 border-l flex flex-col justify-between shadow-2xl",
        f
      ),
      children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ t("div", { className: "p-5 border-b border-slate-100 dark:border-[#1C284E] bg-slate-50/60 dark:bg-[#111C3D]/60 flex items-start justify-between gap-3", children: [
            /* @__PURE__ */ t("div", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ e("div", { className: "p-2.5 rounded-lg bg-[#0066FF] text-white shrink-0 shadow-sm", children: /* @__PURE__ */ e(be, { className: "w-4 h-4" }) }),
              /* @__PURE__ */ t("div", { children: [
                /* @__PURE__ */ t("div", { className: "flex items-center gap-2 flex-wrap", children: [
                  /* @__PURE__ */ e("span", { className: "font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[#060B18] text-[#00C2FF] border border-[#1C284E]", children: r }),
                  /* @__PURE__ */ t("span", { className: "font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70 tabular-nums", children: [
                    "Confidence ",
                    b,
                    "%"
                  ] })
                ] }),
                /* @__PURE__ */ e("h3", { className: "text-sm font-bold text-slate-900 dark:text-white mt-1.5 tracking-tight", children: i }),
                /* @__PURE__ */ e("p", { className: "text-[11px] font-mono text-[#0066FF] dark:text-[#00C2FF] font-semibold mt-0.5", children: s })
              ] })
            ] }),
            a && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: a,
                className: "p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-[#1C284E] transition",
                children: /* @__PURE__ */ e(G, { className: "w-4 h-4" })
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { className: "p-5 space-y-4", children: [
            /* @__PURE__ */ t("div", { className: "p-3.5 rounded-lg bg-slate-50 dark:bg-[#060B18] border border-slate-200/80 dark:border-[#1C284E] space-y-1.5", children: [
              /* @__PURE__ */ t("div", { className: "flex items-center justify-between text-[10px] font-mono text-slate-400", children: [
                /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1.5 font-bold text-rose-500 dark:text-rose-400", children: [
                  /* @__PURE__ */ e(xt, { className: "w-3.5 h-3.5" }),
                  "ROOT CAUSE IDENTIFIED"
                ] }),
                /* @__PURE__ */ t("span", { children: [
                  "Engine: ",
                  l
                ] })
              ] }),
              /* @__PURE__ */ e("p", { className: "text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-medium", children: d })
            ] }),
            /* @__PURE__ */ t("div", { className: "space-y-2", children: [
              /* @__PURE__ */ e("span", { className: "text-[11px] font-bold text-slate-500 dark:text-slate-400 block", children: "Telemetry & AST Causal Trace" }),
              /* @__PURE__ */ e("div", { className: "space-y-2", children: c.map((g, p) => /* @__PURE__ */ t(
                "div",
                {
                  className: "p-3 rounded-lg border border-slate-200/80 dark:border-[#1C284E] bg-white dark:bg-[#111C3D]/40 flex items-start gap-3 text-xs",
                  children: [
                    /* @__PURE__ */ e("span", { className: "font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#060B18] text-[#0066FF] dark:text-[#00C2FF] border border-slate-200 dark:border-[#1C284E] tabular-nums shrink-0", children: g.step }),
                    /* @__PURE__ */ t("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ t("div", { className: "flex items-center justify-between gap-2", children: [
                        /* @__PURE__ */ e("span", { className: "font-bold text-slate-800 dark:text-slate-100", children: g.layer }),
                        g.status === "critical" && /* @__PURE__ */ e(Q, { className: "w-3.5 h-3.5 text-rose-500 shrink-0" }),
                        g.status === "warning" && /* @__PURE__ */ e(de, { className: "w-3.5 h-3.5 text-amber-500 shrink-0" }),
                        g.status === "resolved" && /* @__PURE__ */ e(Z, { className: "w-3.5 h-3.5 text-emerald-500 shrink-0" })
                      ] }),
                      /* @__PURE__ */ e("p", { className: "text-[11px] font-mono text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed", children: g.detail })
                    ] })
                  ]
                },
                p
              )) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { className: "px-5 py-3.5 border-t border-slate-100 dark:border-[#1C284E] bg-slate-50/70 dark:bg-[#060B18]/80 flex flex-wrap items-center justify-between gap-3", children: [
          /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-500 dark:text-slate-400", children: [
            /* @__PURE__ */ e(me, { className: "w-3.5 h-3.5 text-[#0066FF] dark:text-[#00C2FF]" }),
            "Fail-Safe Rollback Snapshot Ready"
          ] }),
          x && /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: x,
              className: "px-4 py-2 rounded-lg bg-[#0066FF] hover:bg-[#0052CC] text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm transition",
              children: [
                /* @__PURE__ */ e("span", { children: h }),
                /* @__PURE__ */ e(re, { className: "w-3.5 h-3.5" })
              ]
            }
          )
        ] })
      ]
    }
  );
  return n === "drawer" ? /* @__PURE__ */ e(
    "div",
    {
      role: "dialog",
      "aria-modal": "true",
      className: "fixed inset-0 z-50 flex justify-end bg-[#060B18]/70 backdrop-blur-sm animate-fadeIn",
      onClick: a,
      children: /* @__PURE__ */ e("div", { onClick: (g) => g.stopPropagation(), className: "h-full", children: m })
    }
  ) : m;
}
const Ut = [
  { id: "overview", label: "Executive Cockpit", icon: ie, badge: null },
  { id: "sap-erp", label: "SAP S/4HANA Ledger", icon: ut, badge: "Fiori" },
  { id: "sentinel", label: "Sentinel Telemetry", icon: de, badge: "LIVE" },
  { id: "clean-studio", label: "Clean ABAP Studio", icon: be, badge: "AI" },
  { id: "audit-logs", label: "RFC Audit Console", icon: me, badge: null }
];
function Mr({
  appName: n = "BLUEWARD ENTERPRISE",
  appSubtitle: o = "SAP Clean Core & AIOps Suite",
  environment: a = "PRD-S4HANA-01",
  systemStatus: r = "online",
  navItems: i = Ut,
  activeNavId: s = "overview",
  onNavChange: b,
  onCommandTrigger: l,
  headerActions: d,
  children: c,
  className: x = ""
}) {
  var g;
  const [h, f] = N(!1), m = (p) => {
    f(!1), b && b(p);
  };
  return /* @__PURE__ */ t(
    "div",
    {
      className: C(
        "relative rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-[#F8FAFC] dark:bg-[#060B18] overflow-hidden shadow-bds-elevated grid grid-cols-1 lg:grid-cols-12 min-h-[420px]",
        x
      ),
      children: [
        h && /* @__PURE__ */ e(
          "div",
          {
            onClick: () => f(!1),
            className: "fixed inset-0 z-40 bg-black/50 backdrop-blur-xs lg:hidden"
          }
        ),
        /* @__PURE__ */ t(
          "aside",
          {
            className: C(
              "bg-[#0B132B] text-slate-200 border-r border-[#1C284E] flex flex-col justify-between p-4 transition-transform duration-200",
              "fixed inset-y-0 left-0 z-50 w-64 max-w-[82vw] lg:static lg:z-auto lg:w-auto lg:max-w-none lg:col-span-3 xl:col-span-2 lg:translate-x-0",
              h ? "translate-x-0 shadow-2xl" : "-translate-x-full"
            ),
            children: [
              /* @__PURE__ */ t("div", { className: "space-y-5 overflow-y-auto", children: [
                /* @__PURE__ */ t("div", { className: "flex items-center justify-between gap-2 pb-4 border-b border-[#1C284E]", children: [
                  /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5 min-w-0", children: [
                    /* @__PURE__ */ e("div", { className: "w-8 h-8 rounded-lg bg-[#0066FF] text-white flex items-center justify-center font-bold shadow-sm shrink-0", children: /* @__PURE__ */ e(Le, { className: "w-4 h-4" }) }),
                    /* @__PURE__ */ t("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ e("div", { className: "text-xs font-extrabold tracking-tight text-white truncate", children: n }),
                      /* @__PURE__ */ e("div", { className: "text-[10px] font-mono text-[#00C2FF] truncate", children: o })
                    ] })
                  ] }),
                  /* @__PURE__ */ e(
                    "button",
                    {
                      type: "button",
                      onClick: () => f(!1),
                      "aria-label": "Close navigation",
                      className: "lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#111C3D]",
                      children: /* @__PURE__ */ e(G, { className: "w-4 h-4" })
                    }
                  )
                ] }),
                /* @__PURE__ */ e("nav", { className: "space-y-1", children: i.map((p) => {
                  const w = p.icon || ie, k = p.id === s;
                  return /* @__PURE__ */ t(
                    "button",
                    {
                      type: "button",
                      onClick: () => m(p.id),
                      className: C(
                        "w-full px-3 py-2.5 lg:py-2 rounded-lg text-xs font-semibold flex items-center justify-between transition",
                        k ? "bg-[#0066FF] text-white shadow-sm" : "text-slate-400 hover:bg-[#111C3D] hover:text-slate-100"
                      ),
                      children: [
                        /* @__PURE__ */ t("span", { className: "flex items-center gap-2.5 truncate", children: [
                          /* @__PURE__ */ e(w, { className: "w-3.5 h-3.5 shrink-0" }),
                          /* @__PURE__ */ e("span", { className: "truncate", children: p.label })
                        ] }),
                        p.badge && /* @__PURE__ */ e(
                          "span",
                          {
                            className: C(
                              "px-1.5 py-0.5 rounded font-mono text-[9px] font-bold shrink-0",
                              k ? "bg-white/20 text-white" : "bg-[#111C3D] text-[#00C2FF] border border-[#1C284E]"
                            ),
                            children: p.badge
                          }
                        )
                      ]
                    },
                    p.id
                  );
                }) })
              ] }),
              /* @__PURE__ */ t("div", { className: "pt-4 mt-6 border-t border-[#1C284E] space-y-2", children: [
                /* @__PURE__ */ t("div", { className: "flex items-center justify-between text-[10px] font-mono text-slate-400", children: [
                  /* @__PURE__ */ e("span", { children: "ENV INSTANCE" }),
                  /* @__PURE__ */ e("span", { className: "text-[#00C2FF] font-bold", children: a })
                ] }),
                /* @__PURE__ */ e(He, { status: r, label: "RFC & Sentinel Bridge", size: "sm", className: "w-full justify-center" })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ t("div", { className: "lg:col-span-9 xl:col-span-10 flex flex-col min-w-0", children: [
          /* @__PURE__ */ t("header", { className: "px-3.5 sm:px-5 py-3 bg-white dark:bg-[#0B132B] border-b border-slate-200 dark:border-[#1C284E] flex flex-wrap items-center justify-between gap-2 sm:gap-3", children: [
            /* @__PURE__ */ t("div", { className: "flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-medium min-w-0", children: [
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => f(!0),
                  "aria-label": "Open navigation menu",
                  className: "lg:hidden p-1.5 -ml-1 rounded-lg border border-slate-200 dark:border-[#1C284E] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#111C3D]",
                  children: /* @__PURE__ */ e(pt, { className: "w-4 h-4" })
                }
              ),
              /* @__PURE__ */ e("span", { className: "hidden sm:inline font-mono text-[11px] font-bold text-[#0066FF] dark:text-[#00C2FF]", children: a }),
              /* @__PURE__ */ e(J, { className: "hidden sm:inline w-3.5 h-3.5 text-slate-400" }),
              /* @__PURE__ */ e("span", { className: "font-bold text-slate-900 dark:text-white truncate", children: ((g = i.find((p) => p.id === s)) == null ? void 0 : g.label) || "Workspace" })
            ] }),
            /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5", children: [
              l && /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: l,
                  className: "px-3 py-1.5 rounded-lg border border-slate-200 dark:border-[#1C284E] bg-slate-50 dark:bg-[#060B18] hover:border-[#0066FF] dark:hover:border-[#00C2FF] text-slate-500 dark:text-slate-400 text-xs flex items-center gap-3 transition",
                  children: [
                    /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1.5", children: [
                      /* @__PURE__ */ e(ht, { className: "w-3.5 h-3.5 text-[#0066FF] dark:text-[#00C2FF]" }),
                      /* @__PURE__ */ e("span", { children: "Search T-Code, PO, or CBO..." })
                    ] }),
                    /* @__PURE__ */ e("kbd", { className: "px-1.5 py-0.5 rounded bg-white dark:bg-[#111C3D] border border-slate-200 dark:border-[#1C284E] font-mono text-[10px] font-bold text-slate-600 dark:text-slate-300", children: "Ctrl+K" })
                  ]
                }
              ),
              d
            ] })
          ] }),
          /* @__PURE__ */ e("div", { className: "p-5 flex-1 bg-[#F8FAFC] dark:bg-[#060B18]", children: c })
        ] })
      ]
    }
  );
}
export {
  Nr as BdsActivityFeed,
  Mr as BdsAppShell,
  Pt as BdsAvatar,
  yr as BdsAvatarGroup,
  qt as BdsBadge,
  Qt as BdsButton,
  Zt as BdsCard,
  sr as BdsCheckbox,
  Lr as BdsCodeDiff,
  pr as BdsCrudTable,
  ur as BdsDataTable,
  Er as BdsDateRangePicker,
  dr as BdsDropdownMenu,
  Cr as BdsEmptyState,
  gr as BdsFilterBar,
  Ar as BdsGrid,
  Dr as BdsGridCol,
  Tr as BdsIncidentBanner,
  Xt as BdsInput,
  $r as BdsLogConsole,
  kr as BdsMessageStrip,
  Ce as BdsMetricGauge,
  rr as BdsModal,
  Pr as BdsNodeMonitorCard,
  xr as BdsObjectHeader,
  nr as BdsPagination,
  hr as BdsProcessTimeline,
  vr as BdsProgressBar,
  Ct as BdsRadarSkeleton,
  Rr as BdsRcaDrawer,
  ar as BdsSelect,
  mr as BdsSlideOverDrawer,
  tr as BdsSlider,
  cr as BdsSplitPane,
  Fr as BdsStatCard,
  He as BdsStatusBeacon,
  er as BdsSwitch,
  wr as BdsTabs,
  br as BdsTelemetryTable,
  Br as BdsThemeProvider,
  or as BdsToastProvider,
  lr as BdsTooltip,
  fr as BdsValueHelp,
  K as THEME_PRESETS,
  _e as applyTheme,
  C as cn,
  gt as colors,
  kt as defineTheme,
  Ft as getActiveTheme,
  vt as onThemeChange,
  Jt as theme,
  Nt as themeEngine,
  ft as typography,
  Sr as useBdsTheme,
  ir as useBdsToast
};
