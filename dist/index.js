import { clsx as Oe } from "clsx";
import { twMerge as _e } from "tailwind-merge";
import { jsxs as t, jsx as e, Fragment as ie } from "react/jsx-runtime";
import { useEffect as G, useState as B, useRef as we, useCallback as z, useMemo as R, createContext as Ge, useContext as He } from "react";
import { X as H, ChevronDown as V, GripVertical as Ue, GripHorizontal as Ve, ChevronRight as Y, ChevronLeft as ee, ChevronUp as W, Activity as te, Search as K, Shield as ye, FileText as Ke, CheckCircle2 as q, Clock as re, AlertTriangle as J, Check as M, ArrowUp as ze, ArrowDown as Ce, ArrowUpDown as We, AlertCircle as ae, Plus as Ye, Trash2 as Ee, RotateCcw as Be, Save as qe, Layers as se, ArrowRight as Q, Filter as Je, SlidersHorizontal as Qe, Copy as le, Info as Se, XCircle as Ze, Minus as Xe, TrendingDown as et, TrendingUp as tt, Inbox as rt, Calendar as at, Server as st, Cpu as de, HardDrive as lt, ArrowUpRight as dt, Terminal as ne, Code2 as nt, ShieldCheck as ot, Sparkles as it, ShieldAlert as ct, Database as bt, Command as mt } from "lucide-react";
const xt = {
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
}, pt = {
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
}, _ = {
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
let Ae = "sapphireOps";
const X = /* @__PURE__ */ new Set();
function ut(d, n) {
  return _[d] = {
    name: d,
    isDark: n.isDark ?? !0,
    variables: {
      ..._.sapphireOps.variables,
      ...n.variables || {}
    }
  }, _[d];
}
function De(d, n = null) {
  const s = n || (typeof document < "u" ? document.documentElement : null);
  if (!s) return;
  let l = typeof d == "string" ? _[d] : d;
  l || (console.warn(`[BDS Theme] Theme '${d}' not found, falling back to sapphireOps.`), l = _.sapphireOps), l.isDark ? s.classList.add("dark") : s.classList.remove("dark");
  for (const [o, r] of Object.entries(l.variables))
    s.style.setProperty(o, r);
  s.setAttribute("data-bds-theme", l.name), Ae = l.name, X.forEach((o) => {
    try {
      o(l);
    } catch (r) {
      console.error("[BDS Theme] Listener error:", r);
    }
  });
}
function ht() {
  return Ae;
}
function gt(d) {
  return X.add(d), () => X.delete(d);
}
const ft = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  THEME_PRESETS: _,
  applyTheme: De,
  defineTheme: ut,
  getActiveTheme: ht,
  onThemeChange: gt
}, Symbol.toStringTag, { value: "Module" })), Vt = {
  colors: xt,
  typography: pt,
  radius: {
    default: "10px",
    pill: "20px",
    card: "10px"
  },
  engine: ft
};
function D(...d) {
  return _e(Oe(d));
}
const ce = {
  primary: "bg-[#0066FF] hover:bg-[#0052CC] text-white shadow-sm border border-[#0052CC]/60 focus:ring-2 focus:ring-[#0066FF]/35",
  electric: "bg-[#00C2FF] hover:bg-[#00A8E0] text-[#060B18] font-bold shadow-sm border border-[#00C2FF]/80 focus:ring-2 focus:ring-[#00C2FF]/40",
  secondary: "bg-slate-100 hover:bg-slate-200 text-slate-800 dark:bg-[#111C3D] dark:hover:bg-[#1C284E] dark:text-slate-100 border border-slate-300 dark:border-[#263563]",
  outline: "border border-slate-300 dark:border-[#1C284E] hover:border-[#0066FF] dark:hover:border-[#00C2FF] hover:bg-slate-50 dark:hover:bg-[#111C3D] text-slate-700 dark:text-slate-200",
  ghost: "hover:bg-slate-100 dark:hover:bg-[#111C3D] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white",
  danger: "bg-rose-600 hover:bg-rose-500 text-white shadow-sm border border-rose-500/40 focus:ring-2 focus:ring-rose-500/30",
  pill: "bg-blue-50 hover:bg-blue-100 text-[#0066FF] border border-blue-200 dark:bg-[#111C3D] dark:text-blue-300 rounded-[20px] shadow-xs font-bold tracking-tight",
  marker: "bg-[#FF6F1E] hover:bg-[#CE500A] text-white shadow-sm border border-[#CE500A]/40 focus:ring-2 focus:ring-[#FF6F1E]/30"
}, be = {
  sm: "px-2.5 py-1.5 text-xs gap-1.5",
  md: "px-4 py-2 text-xs gap-2",
  lg: "px-5 py-2.5 text-sm gap-2.5"
};
function Kt({
  children: d,
  variant: n = "primary",
  size: s = "md",
  shape: l = "default",
  icon: o,
  loading: r = !1,
  disabled: b = !1,
  className: i = "",
  ...a
}) {
  return /* @__PURE__ */ t(
    "button",
    {
      disabled: b || r,
      className: D(
        "inline-flex items-center justify-center font-semibold transition-all duration-150 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none select-none whitespace-nowrap shrink-0",
        l === "pill" || n === "pill" ? "rounded-[20px]" : "rounded-[var(--bds-radius,10px)]",
        ce[n] || ce.primary,
        be[s] || be.md,
        i
      ),
      ...a,
      children: [
        r ? /* @__PURE__ */ e("span", { className: "w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" }) : o ? /* @__PURE__ */ e(o, { className: "w-4 h-4 shrink-0" }) : null,
        d
      ]
    }
  );
}
const me = {
  default: "bg-white dark:bg-[#0B132B] border-slate-200/90 dark:border-[#1C284E] shadow-bds-card",
  flat: "bg-slate-50/80 dark:bg-[#060B18]/80 border-slate-200/70 dark:border-[#1C284E]/70",
  raised: "bg-white dark:bg-[#111C3D] border-slate-200 dark:border-[#263563] shadow-md",
  bordered: "bg-transparent border-slate-300 dark:border-[#1C284E]",
  tactile: "bg-[#FFFFFF] dark:bg-[#0B132B] border-[#E2E8F0] dark:border-[#1C284E] shadow-[0_1px_3px_0_rgba(6,11,24,0.08),0_1px_2px_0_rgba(6,11,24,0.04)]"
}, kt = {
  primary: "border-t-2 border-t-[#0066FF]",
  electric: "border-t-2 border-t-[#00C2FF]",
  marker: "border-t-2 border-t-[#FF6F1E]",
  success: "border-t-2 border-t-emerald-500",
  warning: "border-t-2 border-t-amber-500",
  danger: "border-t-2 border-t-rose-500"
};
function zt({
  children: d,
  variant: n = "default",
  topAccent: s,
  tag: l,
  hoverable: o = !1,
  title: r,
  subtitle: b,
  icon: i,
  badge: a,
  action: x,
  className: p = "",
  headerClassName: F = "",
  bodyClassName: u = "",
  ...c
}) {
  return /* @__PURE__ */ t(
    "div",
    {
      className: D(
        "rounded-[var(--bds-radius,10px)] border transition-all duration-200 overflow-hidden",
        me[n] || me.default,
        s && kt[s],
        o && "hover:border-[#0066FF]/50 dark:hover:border-[#00C2FF]/50 hover:shadow-md hover:-translate-y-0.5 cursor-pointer",
        p
      ),
      ...c,
      children: [
        (r || i || a || x || l) && /* @__PURE__ */ t(
          "div",
          {
            className: D(
              "px-5 py-3.5 border-b border-slate-100 dark:border-[#1C284E] flex items-center justify-between gap-4 bg-slate-50/40 dark:bg-[#111C3D]/40",
              F
            ),
            children: [
              /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5 min-w-0", children: [
                i && /* @__PURE__ */ e("div", { className: "p-2 rounded-lg bg-[#0066FF]/10 dark:bg-[#0066FF]/20 text-[#0066FF] dark:text-[#00C2FF] shrink-0", children: /* @__PURE__ */ e(i, { className: "w-4 h-4" }) }),
                /* @__PURE__ */ t("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
                    l && /* @__PURE__ */ e("span", { className: "px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#060B18] border border-slate-200 dark:border-[#1C284E] font-mono text-[10px] font-bold text-[#0066FF] dark:text-[#00C2FF]", children: l }),
                    r && /* @__PURE__ */ e("h3", { className: "text-xs font-bold tracking-tight text-slate-900 dark:text-slate-100 truncate", children: r })
                  ] }),
                  b && /* @__PURE__ */ e("p", { className: "text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5", children: b })
                ] })
              ] }),
              /* @__PURE__ */ t("div", { className: "flex items-center gap-2 shrink-0", children: [
                a,
                x
              ] })
            ]
          }
        ),
        /* @__PURE__ */ e("div", { className: D("p-5", u), children: d })
      ]
    }
  );
}
const xe = {
  brand: "bg-[#EFF6FF] text-[#0066FF] border-[#BFDBFE] dark:bg-[#0066FF]/15 dark:text-[#38BDF8] dark:border-[#0066FF]/35",
  forward: "bg-cyan-50 text-cyan-800 border-cyan-200 dark:bg-[#00C2FF]/15 dark:text-[#00C2FF] dark:border-[#00C2FF]/35",
  success: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-400 dark:border-emerald-800/70",
  warning: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-400 dark:border-amber-800/70",
  danger: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-400 dark:border-rose-800/70",
  neutral: "bg-slate-100 text-slate-700 border-slate-200 dark:bg-[#111C3D] dark:text-slate-300 dark:border-[#1C284E]",
  marker: "bg-[#FFF4ED] text-[#CE500A] border-[#FF6F1E]/30 dark:bg-[#FF6F1E]/15 dark:text-[#FF6F1E] dark:border-[#FF6F1E]/35"
}, pe = {
  brand: "bg-[#0066FF] dark:bg-[#38BDF8]",
  forward: "bg-[#00C2FF]",
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  danger: "bg-rose-500",
  neutral: "bg-slate-400",
  marker: "bg-[#FF6F1E]"
};
function Wt({
  children: d,
  variant: n = "brand",
  size: s = "sm",
  icon: l,
  dot: o = !1,
  className: r = "",
  ...b
}) {
  return /* @__PURE__ */ t(
    "span",
    {
      className: D(
        "inline-flex items-center font-semibold border rounded-md transition-colors select-none",
        s === "sm" ? "px-2 py-0.5 text-[10px] gap-1" : "px-2.5 py-1 text-xs gap-1.5",
        xe[n] || xe.brand,
        r
      ),
      ...b,
      children: [
        o && /* @__PURE__ */ e(
          "span",
          {
            className: D(
              "w-1.5 h-1.5 rounded-full shrink-0",
              pe[n] || pe.brand
            )
          }
        ),
        l && /* @__PURE__ */ e(l, { className: "w-3 h-3 shrink-0" }),
        d
      ]
    }
  );
}
function Yt({
  label: d,
  helperText: n,
  error: s,
  icon: l,
  type: o = "text",
  placeholder: r,
  value: b,
  onChange: i,
  disabled: a = !1,
  className: x = "",
  ...p
}) {
  return /* @__PURE__ */ t("div", { className: "w-full space-y-1.5 text-xs", children: [
    d && /* @__PURE__ */ e("label", { className: "block font-semibold text-slate-700 dark:text-slate-300", children: d }),
    /* @__PURE__ */ t("div", { className: "relative flex items-center", children: [
      l && /* @__PURE__ */ e("div", { className: "absolute left-3.5 pointer-events-none text-slate-400 dark:text-slate-500", children: /* @__PURE__ */ e(l, { className: "w-4 h-4" }) }),
      /* @__PURE__ */ e(
        "input",
        {
          type: o,
          value: b,
          onChange: i,
          placeholder: r,
          disabled: a,
          className: D(
            "w-full rounded-[var(--bds-radius,10px)] py-2 text-xs font-medium outline-none transition",
            l ? "pl-9 pr-3.5" : "px-3.5",
            s ? "bg-rose-50 border border-rose-300 text-rose-900 dark:bg-rose-950/50 dark:border-rose-800 dark:text-rose-100" : "bg-white border border-slate-300 text-slate-900 placeholder-slate-400 focus:border-[#0066FF] focus:ring-2 focus:ring-[#0066FF]/15 dark:bg-[#060B18] dark:border-[#1C284E] dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-[#00C2FF]",
            a && "opacity-50 cursor-not-allowed",
            x
          ),
          ...p
        }
      )
    ] }),
    s ? /* @__PURE__ */ e("p", { className: "text-[11px] text-rose-600 dark:text-rose-400 font-medium", children: s }) : n ? /* @__PURE__ */ e("p", { className: "text-[11px] text-slate-500 dark:text-slate-400", children: n }) : null
  ] });
}
function qt({ checked: d = !1, onChange: n, label: s, description: l, disabled: o = !1 }) {
  return /* @__PURE__ */ t("label", { className: "flex items-start gap-3 cursor-pointer select-none", children: [
    /* @__PURE__ */ t("div", { className: "relative inline-flex items-center mt-0.5", children: [
      /* @__PURE__ */ e(
        "input",
        {
          type: "checkbox",
          checked: d,
          onChange: (r) => !o && n && n(r.target.checked),
          disabled: o,
          className: "sr-only peer"
        }
      ),
      /* @__PURE__ */ e("div", { className: "w-9 h-5 bg-slate-300 peer-focus:outline-none rounded-full peer dark:bg-[#1C284E] peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#0066FF]" })
    ] }),
    (s || l) && /* @__PURE__ */ t("div", { children: [
      s && /* @__PURE__ */ e("span", { className: "block text-xs font-semibold text-slate-800 dark:text-slate-200", children: s }),
      l && /* @__PURE__ */ e("span", { className: "block text-[11px] text-slate-500 dark:text-slate-400", children: l })
    ] })
  ] });
}
function Jt({
  label: d,
  value: n,
  min: s = 0,
  max: l = 100,
  step: o = 1,
  unit: r = "",
  onChange: b,
  disabled: i = !1
}) {
  return /* @__PURE__ */ t("div", { className: "w-full space-y-1.5 text-xs", children: [
    /* @__PURE__ */ t("div", { className: "flex justify-between items-center font-medium", children: [
      /* @__PURE__ */ e("span", { className: "text-slate-700 dark:text-slate-300 font-semibold", children: d }),
      /* @__PURE__ */ t("span", { className: "font-mono font-bold text-[#0066FF] dark:text-[#00C2FF] tabular-nums", children: [
        n,
        r
      ] })
    ] }),
    /* @__PURE__ */ e(
      "input",
      {
        type: "range",
        min: s,
        max: l,
        step: o,
        value: n,
        onChange: (a) => b && b(Number(a.target.value)),
        disabled: i,
        className: "w-full accent-[#0066FF] cursor-pointer disabled:opacity-50"
      }
    )
  ] });
}
function Qt({
  isOpen: d = !1,
  onClose: n,
  title: s = "Modal Dialog",
  children: l,
  footer: o,
  size: r = "md",
  // 'sm' | 'md' | 'lg' | 'xl'
  className: b = ""
}) {
  return G(() => {
    const a = (x) => {
      x.key === "Escape" && d && n && n();
    };
    return window.addEventListener("keydown", a), () => window.removeEventListener("keydown", a);
  }, [d, n]), d ? /* @__PURE__ */ e(
    "div",
    {
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": "bds-modal-title",
      className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#060B18]/75 backdrop-blur-sm animate-fadeIn",
      onClick: n,
      children: /* @__PURE__ */ t(
        "div",
        {
          className: D(
            "w-full bg-white dark:bg-[#0B132B] border border-slate-200 dark:border-[#1C284E] rounded-[var(--bds-radius,10px)] shadow-2xl overflow-hidden flex flex-col max-h-[90vh] transition-all border-t-2 border-t-[#0066FF]",
            {
              sm: "max-w-md",
              md: "max-w-lg",
              lg: "max-w-2xl",
              xl: "max-w-4xl"
            }[r],
            b
          ),
          onClick: (a) => a.stopPropagation(),
          children: [
            /* @__PURE__ */ t("div", { className: "px-5 py-4 border-b border-slate-100 dark:border-[#1C284E] flex items-center justify-between bg-slate-50/50 dark:bg-[#111C3D]/50", children: [
              /* @__PURE__ */ e("h3", { id: "bds-modal-title", className: "text-sm font-bold text-slate-900 dark:text-white tracking-tight", children: s }),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: n,
                  "aria-label": "Close Dialog",
                  className: "p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-[#1C284E] text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition",
                  children: /* @__PURE__ */ e(H, { className: "w-4 h-4" })
                }
              )
            ] }),
            /* @__PURE__ */ e("div", { className: "p-5 overflow-y-auto text-xs leading-relaxed text-slate-700 dark:text-slate-300", children: l }),
            o && /* @__PURE__ */ e("div", { className: "px-5 py-3.5 border-t border-slate-100 dark:border-[#1C284E] bg-slate-50 dark:bg-[#060B18]/80 flex items-center justify-end gap-2", children: o })
          ]
        }
      )
    }
  ) : null;
}
function Zt({
  label: d,
  value: n,
  onChange: s,
  options: l = [],
  placeholder: o = "Select an option...",
  disabled: r = !1,
  className: b = ""
}) {
  return /* @__PURE__ */ t("div", { className: D("space-y-1.5", b), children: [
    d && /* @__PURE__ */ e("label", { className: "text-xs font-semibold text-slate-700 dark:text-slate-300 block", children: d }),
    /* @__PURE__ */ t("div", { className: "relative", children: [
      /* @__PURE__ */ t(
        "select",
        {
          value: n,
          onChange: (i) => s && s(i.target.value),
          disabled: r,
          className: "w-full appearance-none rounded-[var(--bds-radius,10px)] border border-slate-300 dark:border-[#1C284E] bg-white dark:bg-[#060B18] text-slate-800 dark:text-slate-100 text-xs px-3.5 py-2 pr-8 outline-none focus:border-[#0066FF] dark:focus:border-[#00C2FF] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition",
          children: [
            o && /* @__PURE__ */ e("option", { value: "", children: o }),
            l.map((i) => /* @__PURE__ */ e("option", { value: i.value || i, children: i.label || i }, i.value || i))
          ]
        }
      ),
      /* @__PURE__ */ e(V, { className: "w-4 h-4 text-slate-400 absolute right-2.5 top-2.5 pointer-events-none" })
    ] })
  ] });
}
function Xt({
  direction: d = "horizontal",
  initialSplit: n = 50,
  minSize: s = 15,
  leftPane: l,
  rightPane: o,
  className: r = ""
}) {
  const [b, i] = B(n), [a, x] = B(!1), [p, F] = B(null), u = we(null), c = d === "horizontal", h = z((v) => {
    v.preventDefault(), x(!0);
  }, []), k = z(
    (v) => {
      if (!a || !u.current) return;
      const A = u.current.getBoundingClientRect();
      let f;
      c ? f = (v.clientX - A.left) / A.width * 100 : f = (v.clientY - A.top) / A.height * 100, f >= s && f <= 100 - s && (i(f), F(null));
    },
    [a, c, s]
  ), S = z(() => {
    x(!1);
  }, []);
  G(() => (a && (window.addEventListener("mousemove", k), window.addEventListener("mouseup", S)), () => {
    window.removeEventListener("mousemove", k), window.removeEventListener("mouseup", S);
  }), [a, k, S]);
  const g = p === "left" ? 0 : p === "right" ? 100 : b, N = 100 - g;
  return /* @__PURE__ */ t(
    "div",
    {
      ref: u,
      className: `relative flex ${c ? "flex-row" : "flex-col"} w-full h-full min-h-[360px] overflow-hidden rounded-xl border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] ${r}`,
      children: [
        /* @__PURE__ */ e(
          "div",
          {
            style: {
              [c ? "width" : "height"]: `${g}%`,
              display: p === "left" ? "none" : "block"
            },
            className: "overflow-auto relative transition-[width,height] duration-75 ease-out",
            children: l
          }
        ),
        /* @__PURE__ */ t(
          "div",
          {
            onMouseDown: h,
            className: `relative z-20 flex items-center justify-center select-none transition-colors ${c ? "w-2 hover:w-2.5 cursor-col-resize border-x border-slate-200 dark:border-[#1C284E] bg-slate-100 dark:bg-[#060B18] hover:bg-[#0066FF]/20 dark:hover:bg-[#00C2FF]/30" : "h-2 hover:h-2.5 cursor-row-resize border-y border-slate-200 dark:border-[#1C284E] bg-slate-100 dark:bg-[#060B18] hover:bg-[#0066FF]/20 dark:hover:bg-[#00C2FF]/30"} ${a ? "bg-[#0066FF]/30 dark:bg-[#00C2FF]/40" : ""}`,
            children: [
              c ? /* @__PURE__ */ e(Ue, { className: "w-3 h-3 text-slate-400 dark:text-slate-500 opacity-60" }) : /* @__PURE__ */ e(Ve, { className: "w-3 h-3 text-slate-400 dark:text-slate-500 opacity-60" }),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: (v) => {
                    v.stopPropagation(), F((A) => A === "left" ? null : "left");
                  },
                  className: "absolute -top-3 z-30 p-0.5 rounded bg-slate-200 dark:bg-[#111C3D] hover:bg-slate-300 dark:hover:bg-[#1C284E] text-slate-600 dark:text-slate-300 shadow-sm",
                  title: "Toggle Pane",
                  children: c ? p === "left" ? /* @__PURE__ */ e(Y, { className: "w-3 h-3" }) : /* @__PURE__ */ e(ee, { className: "w-3 h-3" }) : p === "left" ? /* @__PURE__ */ e(V, { className: "w-3 h-3" }) : /* @__PURE__ */ e(W, { className: "w-3 h-3" })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ e(
          "div",
          {
            style: {
              [c ? "width" : "height"]: `${N}%`,
              display: p === "right" ? "none" : "block"
            },
            className: "overflow-auto relative flex-1 transition-[width,height] duration-75 ease-out",
            children: o
          }
        )
      ]
    }
  );
}
function Ft({
  width: d = "100%",
  height: n = "140px",
  variant: s = "radar",
  rounded: l = "rounded-xl",
  lines: o = 1,
  className: r = ""
}) {
  const b = s === "radar";
  return o > 1 ? /* @__PURE__ */ e("div", { className: `space-y-3 w-full ${r}`, children: Array.from({ length: o }).map((i, a) => /* @__PURE__ */ e(
    Ft,
    {
      width: a === o - 1 ? "70%" : d,
      height: n,
      variant: s,
      rounded: l
    },
    a
  )) }) : /* @__PURE__ */ t(
    "div",
    {
      style: { width: d, height: n },
      className: `relative overflow-hidden ${l} border border-slate-200/60 dark:border-[#1C284E]/70 bg-slate-100 dark:bg-[#0B132B]/80 ${s === "pulse" ? "animate-pulse" : ""} ${r}`,
      children: [
        /* @__PURE__ */ e("div", { className: "absolute inset-0 opacity-[0.03] dark:opacity-[0.06] bg-[radial-gradient(#00C2FF_1px,transparent_1px)] [background-size:16px_16px]" }),
        b && /* @__PURE__ */ e("div", { className: "absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-[#00C2FF]/15 to-transparent pointer-events-none animate-bds-radar" }),
        /* @__PURE__ */ e("div", { className: "absolute inset-0 bg-gradient-to-r from-transparent via-white/10 dark:via-white/5 to-transparent -translate-x-full animate-[shimmer_2.5s_infinite]" })
      ]
    }
  );
}
function er({
  columns: d = [],
  data: n = [],
  showDiodes: s = !0,
  searchable: l = !0,
  pageSize: o = 10,
  onRowClick: r,
  className: b = ""
}) {
  const [i, a] = B(""), [x, p] = B(null), [F, u] = B("asc"), [c, h] = B(1), k = R(() => {
    if (!i.trim()) return n;
    const f = i.toLowerCase();
    return n.filter(
      (m) => Object.values(m).some(
        (y) => String(y).toLowerCase().includes(f)
      )
    );
  }, [n, i]), S = R(() => x ? [...k].sort((f, m) => {
    const y = f[x], w = m[x];
    if (y === w) return 0;
    if (y == null) return 1;
    if (w == null) return -1;
    const $ = y > w ? 1 : -1;
    return F === "asc" ? $ : -$;
  }) : k, [k, x, F]), g = Math.ceil(S.length / o) || 1, N = R(() => {
    const f = (c - 1) * o;
    return S.slice(f, f + o);
  }, [S, c, o]), v = (f) => {
    x === f ? u((m) => m === "asc" ? "desc" : "asc") : (p(f), u("asc"));
  }, A = (f) => {
    const m = String(f).toUpperCase();
    return m.includes("CRIT") || m.includes("ERR") || m.includes("BLOCK") || m.includes("FAIL") ? /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-rose-500/10 text-rose-500 border border-rose-500/20", children: [
      /* @__PURE__ */ e("span", { className: "w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" }),
      /* @__PURE__ */ e("span", { className: "w-1.5 h-1.5 -ml-3 rounded-full bg-rose-500" }),
      f
    ] }) : m.includes("WARN") || m.includes("DEGRAD") || m.includes("HIGH") ? /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/10 text-amber-500 border border-amber-500/20", children: [
      /* @__PURE__ */ e("span", { className: "w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" }),
      f
    ] }) : m.includes("NOMINAL") || m.includes("OK") || m.includes("SAFE") || m.includes("SUCCESS") ? /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20", children: [
      /* @__PURE__ */ e("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-500" }),
      f
    ] }) : /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#00C2FF]/10 text-[#00C2FF] border border-[#00C2FF]/20", children: [
      /* @__PURE__ */ e("span", { className: "w-1.5 h-1.5 rounded-full bg-[#00C2FF]" }),
      f
    ] });
  };
  return /* @__PURE__ */ t("div", { className: `flex flex-col w-full rounded-xl border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] overflow-hidden ${b}`, children: [
    l && /* @__PURE__ */ t("div", { className: "flex items-center justify-between p-3.5 border-b border-slate-200 dark:border-[#1C284E] bg-slate-50/50 dark:bg-[#060B18]/60", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ e(te, { className: "w-4 h-4 text-[#0066FF] dark:text-[#00C2FF]" }),
        /* @__PURE__ */ t("span", { className: "text-xs font-bold tracking-wider text-slate-700 dark:text-slate-300 uppercase", children: [
          "실시간 텔레메트리 스트림 (",
          S.length,
          "건)"
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "relative w-64", children: [
        /* @__PURE__ */ e(K, { className: "absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" }),
        /* @__PURE__ */ e(
          "input",
          {
            type: "text",
            value: i,
            onChange: (f) => {
              a(f.target.value), h(1);
            },
            placeholder: "IP, 위협 벡터, 상태 검색...",
            className: "w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] text-slate-800 dark:text-slate-200 focus:outline-none focus:border-[#0066FF] dark:focus:border-[#00C2FF]"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ e("div", { className: "overflow-x-auto w-full", children: /* @__PURE__ */ t("table", { className: "w-full text-left border-collapse text-xs", children: [
      /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ e("tr", { className: "border-b border-slate-200 dark:border-[#1C284E] bg-slate-100/60 dark:bg-[#111C3D]/80 text-slate-500 dark:text-slate-400 font-medium", children: d.map((f) => /* @__PURE__ */ e(
        "th",
        {
          style: { width: f.width },
          onClick: () => f.sortable && v(f.key),
          className: `p-3 ${f.sortable ? "cursor-pointer hover:text-slate-800 dark:hover:text-slate-200 select-none" : ""} ${f.align === "right" ? "text-right" : f.align === "center" ? "text-center" : "text-left"}`,
          children: /* @__PURE__ */ t("div", { className: `inline-flex items-center gap-1 ${f.align === "right" ? "justify-end" : f.align === "center" ? "justify-center" : ""}`, children: [
            /* @__PURE__ */ e("span", { children: f.title }),
            f.sortable && /* @__PURE__ */ e("span", { className: "text-slate-400", children: x === f.key ? F === "asc" ? /* @__PURE__ */ e(W, { className: "w-3 h-3 text-[#0066FF] dark:text-[#00C2FF]" }) : /* @__PURE__ */ e(V, { className: "w-3 h-3 text-[#0066FF] dark:text-[#00C2FF]" }) : /* @__PURE__ */ e(W, { className: "w-3 h-3 opacity-30" }) })
          ] })
        },
        f.key
      )) }) }),
      /* @__PURE__ */ e("tbody", { className: "divide-y divide-slate-100 dark:divide-[#1C284E]/50 font-mono", children: N.length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: d.length, className: "text-center py-8 text-slate-400 dark:text-slate-500 font-sans text-xs", children: "탐지된 텔레메트리 데이터가 없습니다." }) }) : N.map((f, m) => /* @__PURE__ */ e(
        "tr",
        {
          onClick: () => r && r(f),
          className: `transition-colors hover:bg-slate-50 dark:hover:bg-[#111C3D]/60 ${r ? "cursor-pointer" : ""}`,
          children: d.map((y) => {
            const w = f[y.key], $ = y.key.toLowerCase().includes("status") || y.key.toLowerCase().includes("threat") || y.key.toLowerCase().includes("level");
            return /* @__PURE__ */ e(
              "td",
              {
                className: `p-3 text-slate-800 dark:text-slate-200 ${y.align === "right" ? "text-right" : y.align === "center" ? "text-center" : "text-left"}`,
                children: s && $ ? A(w) : w
              },
              y.key
            );
          })
        },
        f.id || m
      )) })
    ] }) }),
    g > 1 && /* @__PURE__ */ t("div", { className: "flex items-center justify-between p-3 border-t border-slate-200 dark:border-[#1C284E] bg-slate-50/50 dark:bg-[#060B18]/60 text-xs text-slate-500 dark:text-slate-400", children: [
      /* @__PURE__ */ t("span", { children: [
        "페이지 ",
        c,
        " / ",
        g
      ] }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-1", children: [
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: c <= 1,
            onClick: () => h((f) => Math.max(1, f - 1)),
            className: "p-1 rounded hover:bg-slate-200 dark:hover:bg-[#1C284E] disabled:opacity-40 disabled:pointer-events-none",
            children: /* @__PURE__ */ e(ee, { className: "w-4 h-4" })
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: c >= g,
            onClick: () => h((f) => Math.min(g, f + 1)),
            className: "p-1 rounded hover:bg-slate-200 dark:hover:bg-[#1C284E] disabled:opacity-40 disabled:pointer-events-none",
            children: /* @__PURE__ */ e(Y, { className: "w-4 h-4" })
          }
        )
      ] })
    ] })
  ] });
}
function tr({
  isOpen: d = !1,
  onClose: n,
  title: s,
  subtitle: l,
  width: o = "480px",
  children: r,
  footer: b,
  className: i = ""
}) {
  const a = z(
    (x) => {
      x.key === "Escape" && d && n && n();
    },
    [d, n]
  );
  return G(() => (d ? (document.body.style.overflow = "hidden", window.addEventListener("keydown", a)) : document.body.style.overflow = "", () => {
    document.body.style.overflow = "", window.removeEventListener("keydown", a);
  }), [d, a]), d ? /* @__PURE__ */ t("div", { className: "fixed inset-0 z-50 overflow-hidden flex justify-end animate-fadeIn", children: [
    /* @__PURE__ */ e(
      "div",
      {
        onClick: n,
        className: "fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
      }
    ),
    /* @__PURE__ */ t(
      "div",
      {
        style: { width: o, maxWidth: "100vw" },
        className: `relative z-10 flex flex-col h-full bg-white dark:bg-[#0B132B] border-l border-slate-200 dark:border-[#1C284E] shadow-2xl transition-transform duration-300 ease-in-out ${i}`,
        children: [
          /* @__PURE__ */ t("div", { className: "flex items-start justify-between p-5 border-b border-slate-200 dark:border-[#1C284E] bg-slate-50/60 dark:bg-[#060B18]/70", children: [
            /* @__PURE__ */ t("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ e("div", { className: "p-2 rounded-lg bg-[#0066FF]/10 dark:bg-[#00C2FF]/10 text-[#0066FF] dark:text-[#00C2FF]", children: /* @__PURE__ */ e(ye, { className: "w-5 h-5" }) }),
              /* @__PURE__ */ t("div", { children: [
                /* @__PURE__ */ e("h2", { className: "text-sm font-bold text-slate-900 dark:text-white tracking-tight", children: s }),
                l && /* @__PURE__ */ e("p", { className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5", children: l })
              ] })
            ] }),
            /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: n,
                className: "p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1C284E] transition-colors",
                children: /* @__PURE__ */ e(H, { className: "w-4 h-4" })
              }
            )
          ] }),
          /* @__PURE__ */ e("div", { className: "flex-1 overflow-y-auto p-5 space-y-4", children: r }),
          b && /* @__PURE__ */ e("div", { className: "p-4 border-t border-slate-200 dark:border-[#1C284E] bg-slate-50/60 dark:bg-[#060B18]/70 flex items-center justify-end gap-2", children: b })
        ]
      }
    )
  ] }) : null;
}
function rr({
  title: d = "PO-2026-SAP-8892",
  subtitle: n = "Enterprise Cloud Infrastructure & AI GPU Cluster Supply Contract",
  status: s = { label: "Approved & Posted", variant: "success" },
  attributes: l = [
    { label: "Company Code", value: "1000 (Blueward HQ)" },
    { label: "Vendor", value: "104920 (NVIDIA Enterprise)" },
    { label: "Purchasing Group", value: "PG-01 (Cloud Infra)" },
    { label: "Created By", value: "J.H. Yoon (SAP Architect)" }
  ],
  kpis: o = [
    { label: "Net Order Value", value: "$1,420,000.00", change: "+12.4%", isPositive: !0 },
    { label: "Tax Amount (10%)", value: "$142,000.00", subtext: "Tax Code: V0" },
    { label: "Delivery Progress", value: "85.0%", subtext: "17 of 20 Nodes Delivered" }
  ],
  actions: r,
  className: b = ""
}) {
  const i = (a) => {
    switch (a) {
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
        /* @__PURE__ */ e("div", { className: "w-12 h-12 rounded-xl bg-[#0066FF] text-white flex items-center justify-center shadow-sm shrink-0", children: /* @__PURE__ */ e(Ke, { className: "w-6 h-6" }) }),
        /* @__PURE__ */ t("div", { className: "space-y-1", children: [
          /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-2.5", children: [
            /* @__PURE__ */ e("h2", { className: "text-xl font-extrabold font-mono tracking-tight text-slate-900 dark:text-white tabular-nums", children: d }),
            s && /* @__PURE__ */ t("span", { className: `inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-bold border ${i(s.variant)}`, children: [
              s.variant === "success" && /* @__PURE__ */ e(q, { className: "w-3.5 h-3.5" }),
              s.variant === "warning" && /* @__PURE__ */ e(re, { className: "w-3.5 h-3.5" }),
              s.variant === "error" && /* @__PURE__ */ e(J, { className: "w-3.5 h-3.5" }),
              s.label
            ] })
          ] }),
          /* @__PURE__ */ e("p", { className: "text-xs text-slate-500 dark:text-slate-400 font-medium", children: n })
        ] })
      ] }),
      r && /* @__PURE__ */ e("div", { className: "flex flex-wrap items-center gap-2", children: r })
    ] }),
    /* @__PURE__ */ t("div", { className: "p-6 bg-slate-50/50 dark:bg-[#060B18]/60 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center", children: [
      /* @__PURE__ */ e("div", { className: "lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4", children: l.map((a, x) => /* @__PURE__ */ t("div", { className: "space-y-1", children: [
        /* @__PURE__ */ e("span", { className: "text-[11px] font-semibold text-slate-400 dark:text-slate-500 block", children: a.label }),
        /* @__PURE__ */ e("span", { className: "text-xs font-bold text-slate-800 dark:text-slate-200 font-mono block truncate tabular-nums", children: a.value })
      ] }, x)) }),
      /* @__PURE__ */ e("div", { className: "lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-[#1C284E] lg:pl-6", children: o.map((a, x) => /* @__PURE__ */ t("div", { className: "space-y-0.5", children: [
        /* @__PURE__ */ e("span", { className: "text-[11px] font-semibold text-slate-400 dark:text-slate-500 block", children: a.label }),
        /* @__PURE__ */ e("div", { className: "text-base font-extrabold font-mono text-[#0066FF] dark:text-[#00C2FF] tracking-tight tabular-nums", children: a.value }),
        a.change && /* @__PURE__ */ t("span", { className: `text-[10px] font-bold font-mono tabular-nums ${a.isPositive ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`, children: [
          a.change,
          " vs Budget"
        ] }),
        a.subtext && /* @__PURE__ */ e("span", { className: "text-[10px] text-slate-400 block font-mono", children: a.subtext })
      ] }, x)) })
    ] })
  ] });
}
const vt = /* @__PURE__ */ new Set([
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
]), Nt = /* @__PURE__ */ new Set([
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
]), wt = /* @__PURE__ */ new Set([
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
function yt(d) {
  const n = String(d || "").trim().toLowerCase();
  return vt.has(n) ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70" : Nt.has(n) ? "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/70" : wt.has(n) ? "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/70" : "bg-[#EFF6FF] text-[#0066FF] border-[#BFDBFE] dark:bg-[#0066FF]/15 dark:text-[#00C2FF] dark:border-[#0066FF]/35";
}
function ar({
  columns: d = [],
  data: n = [],
  selectable: s = !0,
  pageSize: l = 5,
  onRowClick: o,
  onSelectionChange: r,
  onSelectRow: b,
  className: i = ""
}) {
  const [a, x] = B({ key: null, direction: null }), [p, F] = B([]), [u, c] = B(1), h = (m) => {
    F(m), r && r(m), b && b(m);
  }, k = (m, y) => {
    if (y === !1) return;
    let w = "asc";
    a.key === m && a.direction === "asc" ? w = "desc" : a.key === m && a.direction === "desc" && (w = null), x({ key: w ? m : null, direction: w });
  }, S = R(() => !a.key || !a.direction ? n : [...n].sort((m, y) => {
    const w = m[a.key], $ = y[a.key];
    return w < $ ? a.direction === "asc" ? -1 : 1 : w > $ ? a.direction === "asc" ? 1 : -1 : 0;
  }), [n, a]), g = Math.max(1, Math.ceil(S.length / l)), N = R(() => {
    const m = (u - 1) * l;
    return S.slice(m, m + l);
  }, [S, u, l]), v = N.length > 0 && N.every((m) => p.includes(m.id)), A = () => {
    if (v) {
      const m = p.filter((y) => !N.some((w) => w.id === y));
      h(m);
    } else {
      const m = Array.from(/* @__PURE__ */ new Set([...p, ...N.map((y) => y.id)]));
      h(m);
    }
  }, f = (m, y) => {
    y.stopPropagation();
    const w = p.includes(m) ? p.filter(($) => $ !== m) : [...p, m];
    h(w);
  };
  return /* @__PURE__ */ t("div", { className: `rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] overflow-hidden shadow-bds-card ${i}`, children: [
    /* @__PURE__ */ t("div", { className: "px-5 py-3 border-b border-slate-200 dark:border-[#1C284E] flex items-center justify-between bg-slate-50/60 dark:bg-[#111C3D]/50 text-xs", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ t("span", { className: "font-bold text-slate-700 dark:text-slate-200", children: [
          "Total Records (",
          S.length,
          ")"
        ] }),
        p.length > 0 && /* @__PURE__ */ t("span", { className: "px-2 py-0.5 rounded bg-[#EFF6FF] dark:bg-[#0066FF]/20 text-[#0066FF] dark:text-[#00C2FF] font-mono font-semibold text-[11px] tabular-nums", children: [
          p.length,
          " selected"
        ] })
      ] }),
      /* @__PURE__ */ e("div", { className: "text-slate-400 font-mono text-[11px]", children: "SAP ALV Grid · BDS v2.0" })
    ] }),
    /* @__PURE__ */ e("div", { className: "overflow-x-auto", children: /* @__PURE__ */ t("table", { className: "w-full text-left border-collapse text-xs", children: [
      /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { className: "border-b border-slate-200 dark:border-[#1C284E] bg-slate-50 dark:bg-[#060B18] text-slate-500 dark:text-slate-400 font-semibold", children: [
        s && /* @__PURE__ */ e("th", { className: "py-3 px-4 w-10 text-center", children: /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: A,
            "aria-label": "Select all rows",
            className: `w-4 h-4 rounded flex items-center justify-center border transition ${v ? "bg-[#0066FF] border-[#0066FF] text-white" : "border-slate-300 dark:border-[#263563] bg-white dark:bg-[#0B132B]"}`,
            children: v && /* @__PURE__ */ e(M, { className: "w-3 h-3 stroke-[3]" })
          }
        ) }),
        d.map((m) => {
          const y = a.key === m.key;
          return /* @__PURE__ */ e(
            "th",
            {
              onClick: () => k(m.key, m.sortable),
              className: `py-3 px-4 select-none ${m.sortable !== !1 ? "cursor-pointer hover:text-slate-900 dark:hover:text-white" : ""} ${m.align === "right" ? "text-right" : m.align === "center" ? "text-center" : "text-left"}`,
              style: { width: m.width },
              children: /* @__PURE__ */ t("div", { className: `inline-flex items-center gap-1.5 ${m.align === "right" ? "justify-end" : ""}`, children: [
                /* @__PURE__ */ e("span", { children: m.label || m.title }),
                m.sortable !== !1 && /* @__PURE__ */ e("span", { className: "text-slate-400", children: y && a.direction === "asc" ? /* @__PURE__ */ e(ze, { className: "w-3.5 h-3.5 text-[#0066FF] dark:text-[#00C2FF]" }) : y && a.direction === "desc" ? /* @__PURE__ */ e(Ce, { className: "w-3.5 h-3.5 text-[#0066FF] dark:text-[#00C2FF]" }) : /* @__PURE__ */ e(We, { className: "w-3 h-3 opacity-40" }) })
              ] })
            },
            m.key
          );
        })
      ] }) }),
      /* @__PURE__ */ e("tbody", { className: "divide-y divide-slate-200/60 dark:divide-[#1C284E]/70", children: N.map((m) => {
        const y = p.includes(m.id);
        return /* @__PURE__ */ t(
          "tr",
          {
            onClick: () => o && o(m),
            className: `transition ${y ? "bg-[#EFF6FF]/60 dark:bg-[#0066FF]/15" : "hover:bg-slate-50 dark:hover:bg-[#111C3D]/60"} ${o ? "cursor-pointer" : ""}`,
            children: [
              s && /* @__PURE__ */ e("td", { className: "py-3 px-4 text-center", children: /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: (w) => f(m.id, w),
                  "aria-label": `Select row ${m.id}`,
                  className: `w-4 h-4 rounded flex items-center justify-center border transition ${y ? "bg-[#0066FF] border-[#0066FF] text-white" : "border-slate-300 dark:border-[#263563] bg-white dark:bg-[#060B18]"}`,
                  children: y && /* @__PURE__ */ e(M, { className: "w-3 h-3 stroke-[3]" })
                }
              ) }),
              d.map((w) => /* @__PURE__ */ e(
                "td",
                {
                  className: `py-3 px-4 ${w.mono || w.align === "right" ? "font-mono text-[11px] tabular-nums" : "font-sans"} ${w.align === "right" ? "text-right font-semibold" : w.align === "center" ? "text-center" : "text-left"} text-slate-700 dark:text-slate-200`,
                  children: typeof w.render == "function" ? w.render(m[w.key], m) : w.key === "status" ? /* @__PURE__ */ e("span", { className: `inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold border ${yt(m[w.key])}`, children: m[w.key] }) : m[w.key]
                },
                w.key
              ))
            ]
          },
          m.id
        );
      }) })
    ] }) }),
    /* @__PURE__ */ t("div", { className: "px-5 py-3 border-t border-slate-200 dark:border-[#1C284E] flex items-center justify-between text-xs bg-slate-50/40 dark:bg-[#060B18]/60", children: [
      /* @__PURE__ */ t("span", { className: "text-slate-500 dark:text-slate-400 font-mono text-[11px] tabular-nums", children: [
        "Page ",
        u,
        " of ",
        g
      ] }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: u === 1,
            onClick: () => c((m) => Math.max(1, m - 1)),
            className: "p-1.5 rounded-lg border border-slate-200 dark:border-[#1C284E] hover:bg-slate-100 dark:hover:bg-[#111C3D] disabled:opacity-40 transition",
            children: /* @__PURE__ */ e(ee, { className: "w-4 h-4" })
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: u === g,
            onClick: () => c((m) => Math.min(g, m + 1)),
            className: "p-1.5 rounded-lg border border-slate-200 dark:border-[#1C284E] hover:bg-slate-100 dark:hover:bg-[#111C3D] disabled:opacity-40 transition",
            children: /* @__PURE__ */ e(Y, { className: "w-4 h-4" })
          }
        )
      ] })
    ] })
  ] });
}
function sr({
  title: d = "SAP Table Maintenance (SM30/SM34)",
  tableCode: n = "TABLE_VIEW",
  columns: s = [],
  data: l = [],
  clusters: o = [],
  activeCluster: r = "",
  onClusterChange: b,
  onSave: i,
  onRowChange: a,
  className: x = ""
}) {
  const [p, F] = B(l), [u, c] = B([]), [h, k] = B(/* @__PURE__ */ new Set()), [S, g] = B(/* @__PURE__ */ new Set()), [N, v] = B([]), [A, f] = B(""), [m, y] = B(!1);
  G(() => {
    F(l), c([]), k(/* @__PURE__ */ new Set()), g(/* @__PURE__ */ new Set()), v([]);
  }, [l]);
  const w = h.size > 0 || S.size > 0 || N.length > 0, $ = (C) => {
    u.length === C.length && C.length > 0 ? c([]) : c(C.map((P, E) => P.id ?? E));
  }, Te = (C) => {
    c(
      (P) => P.includes(C) ? P.filter((E) => E !== C) : [...P, C]
    );
  }, Le = () => {
    const C = `NEW_${Date.now()}`, P = { id: C };
    s.forEach((E) => {
      P[E.key] = E.defaultValue ?? "";
    }), F((E) => [P, ...E]), g((E) => new Set(E).add(C)), k((E) => new Set(E).add(C));
  }, Re = () => {
    if (u.length === 0) return;
    const C = p.filter((E, T) => u.includes(E.id ?? T)), P = p.filter((E, T) => !u.includes(E.id ?? T));
    v((E) => [...E, ...C]), F(P), c([]);
  }, oe = (C, P, E) => {
    F(
      (T) => T.map((I, Z) => {
        if ((I.id ?? Z) === C) {
          const O = { ...I, [P]: E };
          return a && a(O), O;
        }
        return I;
      })
    ), k((T) => new Set(T).add(C));
  }, Me = () => {
    F(l), c([]), k(/* @__PURE__ */ new Set()), g(/* @__PURE__ */ new Set()), v([]);
  }, je = () => {
    if (!w) return;
    const C = p.filter((E) => S.has(E.id)), P = p.filter((E) => h.has(E.id) && !S.has(E.id));
    i && i(p, { addedRows: C, modifiedRows: P, deletedRows: N }), k(/* @__PURE__ */ new Set()), g(/* @__PURE__ */ new Set()), v([]), y(!0), setTimeout(() => y(!1), 2500);
  }, U = R(() => {
    if (!A.trim()) return p;
    const C = A.toLowerCase();
    return p.filter(
      (P) => Object.values(P).some((E) => String(E).toLowerCase().includes(C))
    );
  }, [p, A]);
  return /* @__PURE__ */ t("div", { className: `rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] overflow-hidden shadow-bds-card ${x}`, children: [
    /* @__PURE__ */ t("div", { className: "px-5 py-3.5 border-b border-slate-200 dark:border-[#1C284E] bg-slate-50/70 dark:bg-[#111C3D]/60 flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ e("span", { className: "font-bold text-sm text-slate-800 dark:text-slate-100", children: d }),
          /* @__PURE__ */ e("span", { className: "font-mono text-xs px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300", children: n })
        ] }),
        w && /* @__PURE__ */ t("span", { className: "flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300 border border-amber-300 dark:border-amber-700 animate-pulse", children: [
          /* @__PURE__ */ e(ae, { className: "w-3.5 h-3.5" }),
          "변경사항 미저장 (",
          h.size + N.length,
          "건)"
        ] }),
        m && /* @__PURE__ */ t("span", { className: "flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700", children: [
          /* @__PURE__ */ e(M, { className: "w-3.5 h-3.5" }),
          "저장 완료"
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ t("div", { className: "relative", children: [
          /* @__PURE__ */ e(K, { className: "w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" }),
          /* @__PURE__ */ e(
            "input",
            {
              type: "text",
              value: A,
              onChange: (C) => f(C.target.value),
              placeholder: "테이블 검색...",
              className: "pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#070D1E] text-slate-700 dark:text-slate-200 focus:outline-none focus:border-[#0066FF] w-36 sm:w-48 transition"
            }
          )
        ] }),
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: Le,
            className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-[#111C3D] border border-slate-300 dark:border-[#1C284E] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1A2850] shadow-sm transition",
            children: [
              /* @__PURE__ */ e(Ye, { className: "w-3.5 h-3.5 text-[#0066FF]" }),
              "신규 엔트리"
            ]
          }
        ),
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: Re,
            disabled: u.length === 0,
            className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-[#111C3D] border border-rose-200 dark:border-rose-900/50 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 disabled:opacity-40 disabled:cursor-not-allowed shadow-sm transition",
            children: [
              /* @__PURE__ */ e(Ee, { className: "w-3.5 h-3.5" }),
              "선택 삭제 (",
              u.length,
              ")"
            ]
          }
        ),
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: Me,
            disabled: !w,
            className: "flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-[#1C284E] text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#111C3D] disabled:opacity-30 disabled:cursor-not-allowed transition",
            children: [
              /* @__PURE__ */ e(Be, { className: "w-3.5 h-3.5" }),
              "취소"
            ]
          }
        ),
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: je,
            disabled: !w,
            className: "flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#0066FF] text-white hover:bg-[#0052CC] disabled:opacity-40 disabled:cursor-not-allowed shadow-sm transition",
            children: [
              /* @__PURE__ */ e(qe, { className: "w-3.5 h-3.5" }),
              "저장"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "flex flex-col lg:flex-row", children: [
      o && o.length > 0 && /* @__PURE__ */ t("div", { className: "w-full lg:w-64 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-[#1C284E] bg-slate-50/30 dark:bg-[#091024]/50 p-3", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 px-2", children: [
          /* @__PURE__ */ e(se, { className: "w-3.5 h-3.5 text-[#0066FF]" }),
          "뷰 클러스터 계층 구조"
        ] }),
        /* @__PURE__ */ e("div", { className: "space-y-1", children: o.map((C) => {
          const P = (r || o[0].id) === C.id;
          return /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => b && b(C.id),
              className: `w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs text-left transition ${P ? "bg-[#EFF6FF] dark:bg-[#0066FF]/20 text-[#0066FF] dark:text-[#00C2FF] font-bold border border-[#BFDBFE] dark:border-[#0066FF]/40" : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#111C3D]"}`,
              children: [
                /* @__PURE__ */ e("span", { children: C.label }),
                /* @__PURE__ */ t("span", { className: "text-[11px] font-mono opacity-60", children: [
                  "(",
                  C.count ?? 0,
                  ")"
                ] })
              ]
            },
            C.id
          );
        }) })
      ] }),
      /* @__PURE__ */ e("div", { className: "flex-1 overflow-x-auto min-h-[320px]", children: /* @__PURE__ */ t("table", { className: "w-full text-left border-collapse text-xs", children: [
        /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ t("tr", { className: "border-b border-slate-200 dark:border-[#1C284E] bg-slate-50 dark:bg-[#0E1738]", children: [
          /* @__PURE__ */ e("th", { className: "py-2.5 px-3 w-10 text-center", children: /* @__PURE__ */ e(
            "input",
            {
              type: "checkbox",
              checked: U.length > 0 && u.length === U.length,
              onChange: () => $(U),
              className: "rounded border-slate-300 dark:border-[#1C284E] text-[#0066FF] focus:ring-0 cursor-pointer"
            }
          ) }),
          s.map((C) => /* @__PURE__ */ e(
            "th",
            {
              style: { width: C.width },
              className: "py-2.5 px-3 font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap",
              children: /* @__PURE__ */ t("div", { className: "flex items-center gap-1", children: [
                C.label,
                C.required && /* @__PURE__ */ e("span", { className: "text-rose-500", children: "*" })
              ] })
            },
            C.key
          )),
          /* @__PURE__ */ e("th", { className: "py-2.5 px-3 w-16 text-center text-slate-400 font-mono text-[11px]", children: "상태" })
        ] }) }),
        /* @__PURE__ */ e("tbody", { className: "divide-y divide-slate-100 dark:divide-[#152042]", children: U.length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: s.length + 2, className: "py-12 text-center text-slate-400 text-xs", children: "표시할 테이블 레코드가 없습니다." }) }) : U.map((C, P) => {
          const E = C.id ?? P, T = u.includes(E), I = S.has(E), Z = h.has(E);
          return /* @__PURE__ */ t(
            "tr",
            {
              className: `hover:bg-slate-50/80 dark:hover:bg-[#111C3D]/40 transition ${T ? "bg-blue-50/50 dark:bg-[#0066FF]/10" : ""} ${I ? "bg-emerald-50/40 dark:bg-emerald-950/20" : ""}`,
              children: [
                /* @__PURE__ */ e("td", { className: "py-2 px-3 text-center", children: /* @__PURE__ */ e(
                  "input",
                  {
                    type: "checkbox",
                    checked: T,
                    onChange: () => Te(E),
                    className: "rounded border-slate-300 dark:border-[#1C284E] text-[#0066FF] focus:ring-0 cursor-pointer"
                  }
                ) }),
                s.map((L) => {
                  const O = C[L.key] ?? "", Ie = L.editable !== !1;
                  return /* @__PURE__ */ e("td", { className: "py-1.5 px-3", children: Ie ? L.type === "select" ? /* @__PURE__ */ e(
                    "select",
                    {
                      value: O,
                      onChange: (j) => oe(E, L.key, j.target.value),
                      className: "w-full py-1 px-2 rounded border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#070D1E] text-slate-800 dark:text-slate-100 focus:outline-none focus:border-[#0066FF] transition",
                      children: (L.options || []).map((j) => /* @__PURE__ */ e("option", { value: j.value, children: j.label }, j.value))
                    }
                  ) : /* @__PURE__ */ e(
                    "input",
                    {
                      type: L.type === "number" ? "number" : "text",
                      value: O,
                      onChange: (j) => oe(E, L.key, j.target.value),
                      className: "w-full py-1 px-2 rounded border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#070D1E] text-slate-800 dark:text-slate-100 focus:outline-none focus:border-[#0066FF] transition"
                    }
                  ) : /* @__PURE__ */ e("span", { className: "text-slate-700 dark:text-slate-300 font-mono", children: O }) }, L.key);
                }),
                /* @__PURE__ */ e("td", { className: "py-2 px-3 text-center", children: I ? /* @__PURE__ */ e("span", { className: "px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300", children: "신규" }) : Z ? /* @__PURE__ */ e("span", { className: "px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-300", children: "수정" }) : /* @__PURE__ */ e("span", { className: "text-slate-400 text-[11px]", children: "-" }) })
              ]
            },
            E
          );
        }) })
      ] }) })
    ] }),
    /* @__PURE__ */ t("div", { className: "px-5 py-2.5 border-t border-slate-200 dark:border-[#1C284E] bg-slate-50/50 dark:bg-[#0E1738]/50 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400", children: [
      /* @__PURE__ */ t("div", { children: [
        "총 ",
        /* @__PURE__ */ e("span", { className: "font-bold text-slate-700 dark:text-slate-200", children: p.length }),
        "개 엔트리",
        N.length > 0 && ` (삭제 대기: ${N.length}개)`
      ] }),
      /* @__PURE__ */ e("div", { className: "font-mono text-[10px] text-slate-400", children: "SAP View Cluster Maintenance · BDS v2.0" })
    ] })
  ] });
}
function lr({
  steps: d = [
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
  className: n = ""
}) {
  const s = (l) => {
    switch (l) {
      case "completed":
        return {
          circle: "bg-emerald-600 text-white border-emerald-600 shadow-sm",
          card: "border-emerald-200/80 dark:border-emerald-900/60 bg-emerald-50/20 dark:bg-emerald-950/20",
          icon: /* @__PURE__ */ e(M, { className: "w-3.5 h-3.5 stroke-[3]" })
        };
      case "current":
      case "in_progress":
        return {
          circle: "bg-[#0066FF] text-white border-[#0066FF] ring-4 ring-[#0066FF]/15 dark:ring-[#00C2FF]/20",
          card: "border-[#0066FF]/50 dark:border-[#00C2FF]/50 bg-[#EFF6FF]/40 dark:bg-[#0066FF]/10 shadow-sm",
          icon: /* @__PURE__ */ e(re, { className: "w-3.5 h-3.5" })
        };
      case "error":
      case "rejected":
        return {
          circle: "bg-rose-600 text-white border-rose-600",
          card: "border-rose-300 dark:border-rose-900/60 bg-rose-50/30 dark:bg-rose-950/20",
          icon: /* @__PURE__ */ e(ae, { className: "w-3.5 h-3.5" })
        };
      default:
        return {
          circle: "bg-slate-100 dark:bg-[#111C3D] text-slate-400 border-slate-300 dark:border-[#1C284E]",
          card: "border-slate-200 dark:border-[#1C284E] bg-slate-50/40 dark:bg-[#060B18]/50 opacity-75",
          icon: /* @__PURE__ */ e("span", { className: "w-2 h-2 rounded-full bg-slate-400" })
        };
    }
  };
  return /* @__PURE__ */ t("div", { className: `p-5 rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] shadow-bds-card ${n}`, children: [
    /* @__PURE__ */ t("div", { className: "flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-[#1C284E]", children: [
      /* @__PURE__ */ e("h3", { className: "text-xs font-bold tracking-tight text-slate-900 dark:text-slate-100", children: "SAP Document Flow & Process Lineage (전표 흐름도)" }),
      /* @__PURE__ */ e("span", { className: "text-[11px] font-mono text-[#0066FF] dark:text-[#00C2FF] font-semibold", children: "End-to-End Traceability" })
    ] }),
    /* @__PURE__ */ e("div", { className: "grid grid-cols-1 md:grid-cols-4 gap-4", children: d.map((l, o) => {
      const r = s(l.status);
      return /* @__PURE__ */ e("div", { className: "relative flex flex-col", children: /* @__PURE__ */ t("div", { className: `p-4 rounded-xl border transition flex-1 flex flex-col justify-between gap-3 ${r.card}`, children: [
        /* @__PURE__ */ t("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ e("div", { className: `w-7 h-7 rounded-full border flex items-center justify-center ${r.circle}`, children: r.icon }),
          o < d.length - 1 && /* @__PURE__ */ e(Q, { className: "w-4 h-4 text-slate-300 dark:text-slate-600 hidden md:block" })
        ] }),
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("div", { className: "text-xs font-bold text-slate-900 dark:text-white", children: l.title }),
          /* @__PURE__ */ e("div", { className: "text-[11px] font-mono font-semibold text-[#0066FF] dark:text-[#00C2FF] mt-0.5 tabular-nums", children: l.docNo })
        ] }),
        /* @__PURE__ */ t("div", { className: "pt-2 border-t border-slate-200/60 dark:border-[#1C284E] text-[10px] text-slate-500 dark:text-slate-400 space-y-0.5", children: [
          /* @__PURE__ */ e("div", { className: "font-medium truncate", children: l.actor }),
          /* @__PURE__ */ e("div", { className: "font-mono opacity-80 tabular-nums", children: l.timestamp })
        ] })
      ] }) }, l.id);
    }) })
  ] });
}
const Ct = [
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
function dr({
  title: d = "Standard SAP S/4HANA View (Default)",
  fields: n = Ct,
  initialValues: s,
  onSearch: l,
  onReset: o,
  className: r = ""
}) {
  const b = () => {
    const c = {};
    return n.forEach((h) => {
      c[h.key] = (s == null ? void 0 : s[h.key]) !== void 0 ? s[h.key] : h.defaultValue ?? "";
    }), c;
  }, [i, a] = B(!0), [x, p] = B(b), F = (c, h) => {
    p((k) => ({ ...k, [c]: h }));
  }, u = () => {
    const c = b();
    p(c), o && o(c);
  };
  return /* @__PURE__ */ t("div", { className: `rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] shadow-bds-card overflow-hidden ${r}`, children: [
    /* @__PURE__ */ t("div", { className: "px-5 py-3 border-b border-slate-100 dark:border-[#1C284E] flex items-center justify-between bg-slate-50/50 dark:bg-[#111C3D]/50", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200", children: [
        /* @__PURE__ */ e(Je, { className: "w-4 h-4 text-[#0066FF] dark:text-[#00C2FF]" }),
        /* @__PURE__ */ t("span", { children: [
          "Smart Filter Bar — ",
          d
        ] }),
        /* @__PURE__ */ t("span", { className: "px-2 py-0.5 rounded bg-[#EFF6FF] dark:bg-[#0066FF]/20 text-[#0066FF] dark:text-[#00C2FF] font-mono text-[10px] tabular-nums", children: [
          n.length,
          " Active Filters"
        ] })
      ] }),
      /* @__PURE__ */ e("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          onClick: () => a(!i),
          className: "text-xs text-slate-500 hover:text-slate-900 dark:hover:text-white flex items-center gap-1 font-medium px-2 py-1 rounded-lg hover:bg-slate-100 dark:hover:bg-[#1C284E] transition",
          children: i ? /* @__PURE__ */ t(ie, { children: [
            /* @__PURE__ */ e("span", { children: "Hide Filters" }),
            /* @__PURE__ */ e(W, { className: "w-3.5 h-3.5" })
          ] }) : /* @__PURE__ */ t(ie, { children: [
            /* @__PURE__ */ e("span", { children: "Show Filters" }),
            /* @__PURE__ */ e(V, { className: "w-3.5 h-3.5" })
          ] })
        }
      ) })
    ] }),
    i && /* @__PURE__ */ t("div", { className: "p-5 space-y-4", children: [
      /* @__PURE__ */ e("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 text-xs", children: n.map((c) => /* @__PURE__ */ t("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ e("label", { className: "text-[11px] font-semibold text-slate-500 dark:text-slate-400 block truncate", children: c.label }),
        c.type === "select" ? /* @__PURE__ */ e(
          "select",
          {
            value: x[c.key] ?? "",
            onChange: (h) => F(c.key, h.target.value),
            className: "w-full rounded-lg border border-slate-300 dark:border-[#1C284E] bg-slate-50 dark:bg-[#060B18] px-3 py-2 font-mono text-xs text-slate-900 dark:text-slate-100 focus:border-[#0066FF] dark:focus:border-[#00C2FF] outline-none",
            children: (c.options || []).map((h) => /* @__PURE__ */ e("option", { value: h.value ?? h, children: h.label ?? h }, h.value ?? h))
          }
        ) : /* @__PURE__ */ t("div", { className: "relative", children: [
          /* @__PURE__ */ e(
            "input",
            {
              type: "text",
              value: x[c.key] ?? "",
              placeholder: c.placeholder || "",
              onChange: (h) => F(c.key, h.target.value),
              className: "w-full rounded-lg border border-slate-300 dark:border-[#1C284E] bg-slate-50 dark:bg-[#060B18] px-3 py-2 font-mono text-xs text-slate-900 dark:text-slate-100 focus:border-[#0066FF] dark:focus:border-[#00C2FF] outline-none tabular-nums"
            }
          ),
          c.badge && /* @__PURE__ */ e("span", { className: "absolute right-2.5 top-2 text-[10px] text-slate-400 font-mono", children: c.badge })
        ] })
      ] }, c.key)) }),
      /* @__PURE__ */ t("div", { className: "pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 dark:border-[#1C284E]", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400", children: [
          /* @__PURE__ */ e(Qe, { className: "w-3.5 h-3.5 text-[#0066FF] dark:text-[#00C2FF]" }),
          /* @__PURE__ */ e("span", { children: "Variant: Standard SAP S/4HANA Clean Core" })
        ] }),
        /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: u,
              className: "px-3.5 py-2 rounded-lg border border-slate-300 dark:border-[#1C284E] hover:bg-slate-100 dark:hover:bg-[#111C3D] text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1.5 transition",
              children: [
                /* @__PURE__ */ e(Be, { className: "w-3.5 h-3.5" }),
                "Reset"
              ]
            }
          ),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => l && l(x),
              className: "px-5 py-2 rounded-lg bg-[#0066FF] hover:bg-[#0052CC] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition",
              children: [
                /* @__PURE__ */ e(K, { className: "w-3.5 h-3.5" }),
                "Go (조회 실행)"
              ]
            }
          )
        ] })
      ] })
    ] })
  ] });
}
function nr({
  label: d = "G/L Account (F4 Lookup)",
  value: n = "0050002000",
  onChange: s,
  options: l = [
    { code: "0050002000", name: "Cloud GPU Compute Expense", category: "OPEX / R&D", company: "1000" },
    { code: "0040001100", name: "Enterprise SaaS Subscription Revenue", category: "Revenue", company: "1000" },
    { code: "0021001050", name: "Accounts Payable - Domestic Vendors", category: "Liability", company: "1000" },
    { code: "0011100500", name: "Cash & Equivalents (KRW)", category: "Asset", company: "1000" },
    { code: "0062004500", name: "AI Model Training & API Token Cost", category: "COGS", company: "2000" }
  ]
}) {
  const [o, r] = B(!1), [b, i] = B(""), [a, x] = B(n), p = l.find((c) => c.code === a) || l[0], F = l.filter(
    (c) => c.code.toLowerCase().includes(b.toLowerCase()) || c.name.toLowerCase().includes(b.toLowerCase()) || c.category.toLowerCase().includes(b.toLowerCase())
  ), u = (c) => {
    x(c.code), s && s(c.code, c), r(!1);
  };
  return /* @__PURE__ */ t("div", { className: "space-y-1.5 text-xs", children: [
    d && /* @__PURE__ */ e("label", { className: "text-xs font-semibold text-slate-700 dark:text-slate-300 block", children: d }),
    /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ t("div", { className: "relative flex-1", children: [
        /* @__PURE__ */ e(
          "input",
          {
            type: "text",
            value: a,
            onChange: (c) => x(c.target.value),
            className: "w-full rounded-[var(--bds-radius,10px)] border border-slate-300 dark:border-[#1C284E] bg-white dark:bg-[#060B18] pl-3.5 pr-10 py-2 font-mono text-xs font-bold text-slate-900 dark:text-white focus:border-[#0066FF] dark:focus:border-[#00C2FF] outline-none tabular-nums"
          }
        ),
        /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => r(!0),
            title: "Open SAP F4 Value Help",
            className: "absolute right-1.5 top-1.5 px-2 py-1 rounded bg-slate-100 dark:bg-[#111C3D] hover:bg-[#EFF6FF] dark:hover:bg-[#0066FF]/30 text-slate-600 dark:text-slate-300 hover:text-[#0066FF] font-mono text-[10px] font-bold flex items-center gap-1 transition",
            children: [
              /* @__PURE__ */ e(le, { className: "w-3 h-3" }),
              "F4"
            ]
          }
        )
      ] }),
      p && /* @__PURE__ */ e("span", { className: "text-xs text-slate-500 dark:text-slate-400 truncate max-w-[220px] font-medium", children: p.name })
    ] }),
    o && /* @__PURE__ */ e("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#060B18]/75 backdrop-blur-sm", children: /* @__PURE__ */ t("div", { className: "w-full max-w-xl rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] shadow-2xl overflow-hidden border-t-2 border-t-[#0066FF]", children: [
      /* @__PURE__ */ t("div", { className: "p-4 border-b border-slate-200 dark:border-[#1C284E] flex items-center justify-between bg-slate-50 dark:bg-[#111C3D]/50", children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ e("h4", { className: "font-bold text-sm text-slate-900 dark:text-white", children: "Value Help (F4): G/L Account Master" }),
          /* @__PURE__ */ t("p", { className: "text-[11px] text-slate-500 font-mono", children: [
            "Table: SKA1 / SKB1 · ",
            l.length,
            " Master Entries"
          ] })
        ] }),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            onClick: () => r(!1),
            className: "p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-[#1C284E] text-slate-500",
            children: /* @__PURE__ */ e(H, { className: "w-4 h-4" })
          }
        )
      ] }),
      /* @__PURE__ */ e("div", { className: "p-4 border-b border-slate-100 dark:border-[#1C284E]", children: /* @__PURE__ */ t("div", { className: "relative", children: [
        /* @__PURE__ */ e(K, { className: "w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" }),
        /* @__PURE__ */ e(
          "input",
          {
            type: "text",
            placeholder: "Search by G/L Code, Description, or Account Group...",
            value: b,
            onChange: (c) => i(c.target.value),
            className: "w-full rounded-lg border border-slate-300 dark:border-[#1C284E] bg-slate-50 dark:bg-[#060B18] pl-9 pr-4 py-2 text-xs text-slate-900 dark:text-slate-100 outline-none focus:border-[#0066FF]"
          }
        )
      ] }) }),
      /* @__PURE__ */ e("div", { className: "max-h-64 overflow-y-auto divide-y divide-slate-100 dark:divide-[#1C284E]", children: F.map((c) => {
        const h = c.code === a;
        return /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => u(c),
            className: `w-full p-3.5 text-left flex items-center justify-between hover:bg-[#EFF6FF]/60 dark:hover:bg-[#111C3D] transition ${h ? "bg-[#EFF6FF] dark:bg-[#0066FF]/20" : ""}`,
            children: [
              /* @__PURE__ */ t("div", { className: "space-y-0.5", children: [
                /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ e("span", { className: "font-mono font-bold text-[#0066FF] dark:text-[#00C2FF] tabular-nums", children: c.code }),
                  /* @__PURE__ */ e("span", { className: "px-2 py-0.5 rounded bg-slate-100 dark:bg-[#060B18] border border-slate-200 dark:border-[#1C284E] text-[10px] font-mono text-slate-600 dark:text-slate-300", children: c.category })
                ] }),
                /* @__PURE__ */ e("p", { className: "text-xs font-semibold text-slate-800 dark:text-slate-200", children: c.name })
              ] }),
              /* @__PURE__ */ t("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ t("span", { className: "font-mono text-[11px] text-slate-400", children: [
                  "CoCode: ",
                  c.company
                ] }),
                h && /* @__PURE__ */ e(M, { className: "w-4 h-4 text-[#0066FF] dark:text-[#00C2FF]" })
              ] })
            ]
          },
          c.code
        );
      }) })
    ] }) })
  ] });
}
function or({
  type: d = "info",
  // 'info' | 'success' | 'warning' | 'error'
  title: n,
  children: s = "SAP S/4HANA Cloud synchronized 4,200 transaction records successfully.",
  onClose: l,
  actionButton: o,
  className: r = ""
}) {
  const i = ((a) => {
    switch (a) {
      case "success":
        return {
          wrapper: "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-800/80 text-emerald-900 dark:text-emerald-200 border-l-4 border-l-emerald-500",
          icon: /* @__PURE__ */ e(q, { className: "w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" })
        };
      case "warning":
        return {
          wrapper: "bg-amber-50 dark:bg-amber-950/60 border-amber-300 dark:border-amber-800/80 text-amber-900 dark:text-amber-200 border-l-4 border-l-amber-500",
          icon: /* @__PURE__ */ e(J, { className: "w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" })
        };
      case "error":
        return {
          wrapper: "bg-rose-50 dark:bg-rose-950/60 border-rose-300 dark:border-rose-800/80 text-rose-900 dark:text-rose-200 border-l-4 border-l-rose-500",
          icon: /* @__PURE__ */ e(Ze, { className: "w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" })
        };
      default:
        return {
          wrapper: "bg-[#EFF6FF] dark:bg-[#0B132B] border-[#BFDBFE] dark:border-[#1C284E] text-slate-900 dark:text-slate-100 border-l-4 border-l-[#0066FF]",
          icon: /* @__PURE__ */ e(Se, { className: "w-4 h-4 text-[#0066FF] dark:text-[#00C2FF] shrink-0 mt-0.5" })
        };
    }
  })(d);
  return /* @__PURE__ */ t("div", { className: `p-3.5 rounded-[var(--bds-radius,10px)] border flex items-start justify-between gap-3 text-xs ${i.wrapper} ${r}`, children: [
    /* @__PURE__ */ t("div", { className: "flex items-start gap-2.5 flex-1", children: [
      i.icon,
      /* @__PURE__ */ t("div", { children: [
        n && /* @__PURE__ */ e("h5", { className: "font-bold text-xs mb-0.5", children: n }),
        /* @__PURE__ */ e("div", { className: "font-medium text-[11px] leading-relaxed", children: s })
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "flex items-center gap-2 shrink-0", children: [
      o,
      l && /* @__PURE__ */ e("button", { type: "button", onClick: l, className: "p-1 rounded-lg opacity-60 hover:opacity-100 transition", children: /* @__PURE__ */ e(H, { className: "w-3.5 h-3.5" }) })
    ] })
  ] });
}
function ir({
  title: d = "Total Revenue",
  value: n = "$42,890",
  change: s = "+12.5%",
  changeType: l = "increase",
  // 'increase' | 'decrease' | 'neutral'
  changePeriod: o = "vs last month",
  icon: r,
  iconColor: b = "blue",
  // 'blue' | 'cyan' | 'emerald' | 'amber' | 'rose' | 'marker'
  progress: i,
  sparklineData: a = [],
  className: x = ""
}) {
  const p = (c) => {
    switch (c) {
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
  }, u = ((c) => {
    switch (c) {
      case "increase":
        return {
          cls: "text-emerald-700 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-200/70 dark:border-emerald-800/60",
          icon: /* @__PURE__ */ e(tt, { className: "w-3 h-3" })
        };
      case "decrease":
        return {
          cls: "text-rose-700 bg-rose-50 dark:bg-rose-950/60 dark:text-rose-400 border border-rose-200/70 dark:border-rose-800/60",
          icon: /* @__PURE__ */ e(et, { className: "w-3 h-3" })
        };
      default:
        return {
          cls: "text-slate-600 bg-slate-100 dark:bg-[#111C3D] dark:text-slate-400 border border-slate-200 dark:border-[#1C284E]",
          icon: /* @__PURE__ */ e(Xe, { className: "w-3 h-3" })
        };
    }
  })(l);
  return /* @__PURE__ */ t("div", { className: `p-5 rounded-[var(--bds-radius,10px)] border bg-white dark:bg-[#0B132B] border-slate-200 dark:border-[#1C284E] shadow-bds-card hover:border-[#0066FF]/40 dark:hover:border-[#00C2FF]/40 transition-all flex flex-col justify-between ${x}`, children: [
    /* @__PURE__ */ t("div", { className: "flex items-start justify-between gap-3", children: [
      /* @__PURE__ */ t("div", { children: [
        /* @__PURE__ */ e("span", { className: "text-xs font-semibold text-slate-500 dark:text-slate-400 block", children: d }),
        /* @__PURE__ */ e("h4", { className: "text-2xl font-extrabold font-mono text-slate-900 dark:text-white mt-1.5 tracking-tight tabular-nums", children: n })
      ] }),
      r && /* @__PURE__ */ e("div", { className: `p-2.5 rounded-lg border shrink-0 ${p(b)}`, children: /* @__PURE__ */ e(r, { className: "w-4 h-4" }) })
    ] }),
    a.length > 0 && /* @__PURE__ */ e("div", { className: "flex items-end gap-1 h-9 mt-4 pt-2", children: a.map((c, h) => {
      const k = Math.max(...a, 1), S = Math.max(15, Math.round(c / k * 100));
      return /* @__PURE__ */ e(
        "div",
        {
          className: "flex-1 rounded-t bg-[#0066FF]/20 dark:bg-[#00C2FF]/20 hover:bg-[#0066FF] dark:hover:bg-[#00C2FF] transition-all",
          style: { height: `${S}%` },
          title: `${c}`
        },
        h
      );
    }) }),
    typeof i == "number" && /* @__PURE__ */ t("div", { className: "mt-4 space-y-1", children: [
      /* @__PURE__ */ t("div", { className: "flex justify-between text-[10px] font-mono text-slate-400 tabular-nums", children: [
        /* @__PURE__ */ e("span", { children: "Utilization" }),
        /* @__PURE__ */ t("span", { className: "font-bold text-slate-700 dark:text-slate-300", children: [
          i,
          "%"
        ] })
      ] }),
      /* @__PURE__ */ e("div", { className: "w-full h-1.5 bg-slate-100 dark:bg-[#060B18] rounded-full overflow-hidden", children: /* @__PURE__ */ e(
        "div",
        {
          className: "h-full bg-[#0066FF] dark:bg-[#00C2FF] rounded-full transition-all duration-500",
          style: { width: `${Math.min(100, Math.max(0, i))}%` }
        }
      ) })
    ] }),
    s && /* @__PURE__ */ t("div", { className: "flex items-center gap-2 mt-4 pt-3 border-t border-slate-100 dark:border-[#1C284E]", children: [
      /* @__PURE__ */ t("span", { className: `inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono font-bold tabular-nums ${u.cls}`, children: [
        u.icon,
        s
      ] }),
      /* @__PURE__ */ e("span", { className: "text-[11px] text-slate-400 font-medium", children: o })
    ] })
  ] });
}
function cr({
  value: d = 65,
  max: n = 100,
  label: s,
  showValue: l = !0,
  size: o = "md",
  // 'sm' | 'md' | 'lg'
  variant: r = "primary",
  // 'primary' | 'success' | 'warning' | 'danger' | 'gradient'
  animated: b = !1,
  className: i = ""
}) {
  const a = Math.min(100, Math.max(0, Math.round(d / n * 100))), x = {
    sm: "h-1.5",
    md: "h-2",
    lg: "h-3"
  }, p = {
    primary: "bg-[#0066FF]",
    success: "bg-emerald-500",
    warning: "bg-amber-500",
    danger: "bg-rose-500",
    gradient: "bg-gradient-to-r from-[#0066FF] to-[#00C2FF]"
  };
  return /* @__PURE__ */ t("div", { className: `w-full space-y-1.5 ${i}`, children: [
    (s || l) && /* @__PURE__ */ t("div", { className: "flex items-center justify-between text-xs", children: [
      s && /* @__PURE__ */ e("span", { className: "font-semibold text-slate-700 dark:text-slate-300", children: s }),
      l && /* @__PURE__ */ t("span", { className: "font-mono font-bold text-slate-900 dark:text-white tabular-nums", children: [
        a,
        "%"
      ] })
    ] }),
    /* @__PURE__ */ e("div", { className: `w-full bg-slate-100 dark:bg-[#060B18] border border-slate-200/60 dark:border-[#1C284E] rounded-full overflow-hidden ${x[o]}`, children: /* @__PURE__ */ e(
      "div",
      {
        className: `h-full rounded-full transition-all duration-500 ${p[r] || p.primary} ${b ? "animate-pulse" : ""}`,
        style: { width: `${a}%` }
      }
    ) })
  ] });
}
function br({
  title: d = "System Activity & Audit Stream",
  items: n = [
    { id: 1, user: "Admin (System)", action: "Automated nightly database backup completed", time: "5m ago", type: "success" },
    { id: 2, user: "Sarah Jenkins", action: "Approved purchase invoice #INV-2026-901", time: "24m ago", type: "info" },
    { id: 3, user: "AI Sentinel", action: "High memory spike detected on Node-04", time: "1h ago", type: "warning" },
    { id: 4, user: "Michael Chang", action: "Deployed release v2.0.0 to Production", time: "3h ago", type: "info" }
  ],
  maxHeight: s = "360px",
  className: l = ""
}) {
  const o = (r) => {
    switch (r) {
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
  return /* @__PURE__ */ t("div", { className: `p-5 rounded-[var(--bds-radius,10px)] border bg-white dark:bg-[#0B132B] border-slate-200 dark:border-[#1C284E] shadow-bds-card flex flex-col ${l}`, children: [
    /* @__PURE__ */ t("div", { className: "flex items-center justify-between pb-3 border-b border-slate-100 dark:border-[#1C284E] mb-4", children: [
      /* @__PURE__ */ e("h3", { className: "text-xs font-bold tracking-tight text-slate-900 dark:text-slate-100", children: d }),
      /* @__PURE__ */ e("span", { className: "text-[10px] font-mono text-[#0066FF] dark:text-[#00C2FF] font-semibold", children: "LIVE TELEMETRY" })
    ] }),
    /* @__PURE__ */ e("div", { className: "overflow-y-auto space-y-4 pr-1", style: { maxHeight: s }, children: n.map((r) => /* @__PURE__ */ t("div", { className: "flex items-start gap-3 group", children: [
      /* @__PURE__ */ e("span", { className: `w-2 h-2 rounded-full mt-1.5 shrink-0 ${o(r.type)}` }),
      /* @__PURE__ */ t("div", { className: "flex-1 text-xs", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ e("span", { className: "font-bold text-slate-800 dark:text-slate-200 font-sans", children: r.user }),
          /* @__PURE__ */ e("span", { className: "text-[10px] text-slate-400 font-mono tabular-nums shrink-0", children: r.time })
        ] }),
        /* @__PURE__ */ e("p", { className: "text-slate-600 dark:text-slate-400 text-[11px] mt-0.5 leading-relaxed", children: r.action })
      ] })
    ] }, r.id)) })
  ] });
}
function mr({
  tabs: d = [
    { id: "overview", label: "Overview", count: null },
    { id: "analytics", label: "Analytics", count: "12" },
    { id: "reports", label: "Reports", count: null },
    { id: "settings", label: "Settings", count: null }
  ],
  activeTab: n,
  onChange: s,
  variant: l = "pills",
  // 'pills' | 'underline' | 'boxed'
  className: o = ""
}) {
  return l === "underline" ? /* @__PURE__ */ e("div", { className: `flex items-center gap-6 border-b border-slate-200 dark:border-[#1C284E] ${o}`, children: d.map((r) => {
    const b = n === r.id;
    return /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        onClick: () => s && s(r.id),
        className: `pb-3 text-xs font-bold transition-all relative flex items-center gap-2 ${b ? "text-[#0066FF] dark:text-[#00C2FF]" : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"}`,
        children: [
          /* @__PURE__ */ e("span", { children: r.label }),
          r.count !== null && r.count !== void 0 && /* @__PURE__ */ e("span", { className: `px-1.5 py-0.5 rounded text-[10px] font-mono tabular-nums ${b ? "bg-[#EFF6FF] text-[#0066FF] dark:bg-[#0066FF]/20 dark:text-[#00C2FF]" : "bg-slate-100 text-slate-500 dark:bg-[#111C3D] dark:text-slate-400"}`, children: r.count }),
          b && /* @__PURE__ */ e("span", { className: "absolute bottom-0 left-0 right-0 h-0.5 bg-[#0066FF] dark:bg-[#00C2FF]" })
        ]
      },
      r.id
    );
  }) }) : /* @__PURE__ */ e("div", { className: `inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-[#060B18] rounded-[var(--bds-radius,10px)] border border-slate-200/80 dark:border-[#1C284E] ${o}`, children: d.map((r) => {
    const b = n === r.id;
    return /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        onClick: () => s && s(r.id),
        className: `px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${b ? "bg-white dark:bg-[#111C3D] text-[#0066FF] dark:text-[#00C2FF] shadow-sm border border-slate-200/60 dark:border-[#263563]" : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"}`,
        children: [
          /* @__PURE__ */ e("span", { children: r.label }),
          r.count !== null && r.count !== void 0 && /* @__PURE__ */ e("span", { className: "px-1.5 py-0.5 rounded text-[10px] font-mono tabular-nums bg-[#EFF6FF] text-[#0066FF] dark:bg-[#0066FF]/20 dark:text-[#00C2FF]", children: r.count })
        ]
      },
      r.id
    );
  }) });
}
function Et({
  name: d = "Sarah Jenkins",
  src: n,
  size: s = "md",
  // 'sm' | 'md' | 'lg' | 'xl'
  status: l,
  // 'online' | 'offline' | 'busy' | 'away'
  className: o = ""
}) {
  const r = {
    sm: "w-7 h-7 text-[10px]",
    md: "w-9 h-9 text-xs",
    lg: "w-11 h-11 text-sm",
    xl: "w-14 h-14 text-base font-bold"
  }, b = (a) => {
    if (!a) return "BW";
    const x = a.split(" ");
    return x.length >= 2 ? `${x[0][0]}${x[1][0]}`.toUpperCase() : a.slice(0, 2).toUpperCase();
  }, i = (a) => {
    switch (a) {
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
  return /* @__PURE__ */ t("div", { className: `relative inline-flex items-center justify-center shrink-0 ${o}`, children: [
    n ? /* @__PURE__ */ e(
      "img",
      {
        src: n,
        alt: d,
        className: `rounded-full object-cover border border-slate-200 dark:border-[#1C284E] ${r[s]}`
      }
    ) : /* @__PURE__ */ e("div", { className: `rounded-full bg-[#0066FF] dark:bg-[#111C3D] border border-[#0052CC] dark:border-[#00C2FF]/40 text-white dark:text-[#00C2FF] font-mono font-bold flex items-center justify-center shadow-sm ${r[s]}`, children: b(d) }),
    l && /* @__PURE__ */ e("span", { className: `absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full ${i(l)}` })
  ] });
}
function xr({ avatars: d = [], max: n = 4, size: s = "md", className: l = "" }) {
  const o = d.slice(0, n), r = d.length - n;
  return /* @__PURE__ */ t("div", { className: `flex items-center -space-x-2 overflow-hidden ${l}`, children: [
    o.map((b, i) => /* @__PURE__ */ e(Et, { ...b, size: s, className: "ring-2 ring-white dark:ring-[#0B132B]" }, i)),
    r > 0 && /* @__PURE__ */ t("div", { className: "w-9 h-9 rounded-full bg-slate-100 dark:bg-[#111C3D] border border-slate-200 dark:border-[#1C284E] text-slate-600 dark:text-slate-300 font-mono text-xs font-bold flex items-center justify-center ring-2 ring-white dark:ring-[#0B132B] shadow-sm tabular-nums", children: [
      "+",
      r
    ] })
  ] });
}
function pr({
  title: d = "No Records Found",
  description: n = "No telemetry or ERP transaction records match the active filter criteria.",
  icon: s = rt,
  action: l,
  className: o = ""
}) {
  return /* @__PURE__ */ t("div", { className: `p-10 rounded-[var(--bds-radius,10px)] border border-dashed border-slate-200 dark:border-[#1C284E] bg-slate-50/50 dark:bg-[#060B18]/60 text-center flex flex-col items-center justify-center space-y-3 ${o}`, children: [
    /* @__PURE__ */ e("div", { className: "w-11 h-11 rounded-xl bg-slate-100 dark:bg-[#111C3D] border border-slate-200/80 dark:border-[#1C284E] text-[#0066FF] dark:text-[#00C2FF] flex items-center justify-center", children: /* @__PURE__ */ e(s, { className: "w-5 h-5" }) }),
    /* @__PURE__ */ t("div", { className: "max-w-sm", children: [
      /* @__PURE__ */ e("h4", { className: "text-sm font-bold text-slate-800 dark:text-slate-200 tracking-tight", children: d }),
      /* @__PURE__ */ e("p", { className: "text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed", children: n })
    ] }),
    l && /* @__PURE__ */ e("div", { className: "pt-2", children: l })
  ] });
}
function ur({
  startDate: d = "2026-09-01",
  endDate: n = "2026-09-30",
  onChange: s,
  presets: l = [
    { label: "Today (오늘)", range: ["2026-09-02", "2026-09-02"] },
    { label: "Yesterday (어제)", range: ["2026-09-01", "2026-09-01"] },
    { label: "Last 7 Days (최근 7일)", range: ["2026-08-26", "2026-09-02"] },
    { label: "Month to Date (당월)", range: ["2026-09-01", "2026-09-30"] },
    { label: "Q3 Fiscal Period (3분기)", range: ["2026-07-01", "2026-09-30"] },
    { label: "Year to Date (연간 누적)", range: ["2026-01-01", "2026-09-02"] }
  ],
  className: o = ""
}) {
  const [r, b] = B(!1), [i, a] = B("Month to Date (당월)"), [x, p] = B(d), [F, u] = B(n), c = (k) => {
    a(k.label), p(k.range[0]), u(k.range[1]), s && s(k.range[0], k.range[1]), b(!1);
  }, h = () => {
    a("Custom Range"), s && s(x, F), b(!1);
  };
  return /* @__PURE__ */ t("div", { className: D("relative inline-block text-xs", o), children: [
    /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        onClick: () => b(!r),
        "aria-haspopup": "dialog",
        "aria-expanded": r,
        className: "flex items-center gap-2 px-3.5 py-2 rounded-[var(--bds-radius,10px)] border border-slate-300 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] text-slate-800 dark:text-slate-100 hover:border-[#0066FF] dark:hover:border-[#00C2FF] shadow-sm transition",
        children: [
          /* @__PURE__ */ e(at, { className: "w-4 h-4 text-[#0066FF] dark:text-[#00C2FF]" }),
          /* @__PURE__ */ t("span", { className: "font-mono font-bold tabular-nums", children: [
            x,
            " ~ ",
            F
          ] }),
          /* @__PURE__ */ e("span", { className: "text-[10px] px-2 py-0.5 rounded font-semibold bg-[#EFF6FF] text-[#0066FF] dark:bg-[#0066FF]/20 dark:text-[#00C2FF] border border-[#BFDBFE] dark:border-[#0066FF]/40", children: i }),
          /* @__PURE__ */ e(V, { className: "w-3.5 h-3.5 text-slate-400" })
        ]
      }
    ),
    r && /* @__PURE__ */ t(
      "div",
      {
        role: "dialog",
        "aria-modal": "true",
        className: "absolute right-0 mt-2 z-50 w-80 rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] shadow-2xl overflow-hidden p-4 space-y-4 animate-fadeIn",
        children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("span", { className: "text-[11px] font-bold text-slate-500 dark:text-slate-400 block mb-2", children: "Preset Fiscal Periods" }),
            /* @__PURE__ */ e("div", { className: "grid grid-cols-2 gap-1.5", children: l.map((k) => /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => c(k),
                className: D(
                  "p-2 rounded-lg text-left text-[11px] font-semibold transition flex items-center justify-between",
                  i === k.label ? "bg-[#EFF6FF] text-[#0066FF] dark:bg-[#0066FF]/20 dark:text-[#00C2FF] border border-[#BFDBFE] dark:border-[#0066FF]/40" : "hover:bg-slate-100 dark:hover:bg-[#111C3D] text-slate-700 dark:text-slate-300"
                ),
                children: [
                  /* @__PURE__ */ e("span", { className: "truncate", children: k.label }),
                  i === k.label && /* @__PURE__ */ e(M, { className: "w-3 h-3 text-[#0066FF] dark:text-[#00C2FF] shrink-0" })
                ]
              },
              k.label
            )) })
          ] }),
          /* @__PURE__ */ t("div", { className: "pt-2 border-t border-slate-100 dark:border-[#1C284E] space-y-2", children: [
            /* @__PURE__ */ e("span", { className: "text-[11px] font-bold text-slate-500 dark:text-slate-400 block", children: "Custom Date Range" }),
            /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-2", children: [
              /* @__PURE__ */ e(
                "input",
                {
                  type: "date",
                  value: x,
                  onChange: (k) => p(k.target.value),
                  className: "w-full text-xs font-mono p-1.5 rounded-lg border border-slate-300 dark:border-[#1C284E] bg-slate-50 dark:bg-[#060B18] text-slate-800 dark:text-slate-200 outline-none"
                }
              ),
              /* @__PURE__ */ e(
                "input",
                {
                  type: "date",
                  value: F,
                  onChange: (k) => u(k.target.value),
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
                  onClick: h,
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
const Pe = Ge({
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
function hr({
  children: d,
  defaultTheme: n = "sapphireOps",
  defaultPrimaryColor: s = "#0066FF",
  defaultBorderRadius: l = "10px"
}) {
  const [o, r] = B(n), [b, i] = B(s), [a, x] = B(l);
  G(() => {
    De(o), b && document.documentElement.style.setProperty("--bds-primary", b), a && document.documentElement.style.setProperty("--bds-radius", a);
  }, [o, b, a]);
  const p = () => {
    r((F) => F === "sapphireOps" ? "sentinelCyber" : "sapphireOps");
  };
  return /* @__PURE__ */ e(
    Pe.Provider,
    {
      value: {
        theme: o,
        setTheme: r,
        toggleTheme: p,
        primaryColor: b,
        setPrimaryColor: i,
        borderRadius: a,
        setBorderRadius: x
      },
      children: /* @__PURE__ */ e("div", { className: "bds-theme-root", children: d })
    }
  );
}
const gr = () => He(Pe), ue = {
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
}, Bt = {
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
}, St = {
  1: "sm:grid-cols-1",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-4",
  6: "sm:grid-cols-6",
  12: "sm:grid-cols-12"
}, At = {
  1: "md:grid-cols-1",
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-4",
  6: "md:grid-cols-6",
  12: "md:grid-cols-12"
}, Dt = {
  1: "lg:grid-cols-1",
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
  6: "lg:grid-cols-6",
  12: "lg:grid-cols-12"
}, Pt = {
  1: "xl:grid-cols-1",
  2: "xl:grid-cols-2",
  3: "xl:grid-cols-3",
  4: "xl:grid-cols-4",
  5: "xl:grid-cols-5",
  6: "xl:grid-cols-6",
  12: "xl:grid-cols-12"
};
function fr({
  children: d,
  cols: n = 12,
  colsSm: s,
  colsMd: l,
  colsLg: o,
  colsXl: r,
  gap: b = "md",
  autoFit: i = !1,
  minColWidth: a = "280px",
  className: x = "",
  ...p
}) {
  const F = ue[b] || ue.md;
  if (i)
    return /* @__PURE__ */ e(
      "div",
      {
        className: `grid ${F} ${x}`,
        style: { gridTemplateColumns: `repeat(auto-fit, minmax(${a}, 1fr))` },
        ...p,
        children: d
      }
    );
  const u = Bt[n] || "grid-cols-12", c = s && St[s] || "", h = l && At[l] || "", k = o && Dt[o] || "", S = r && Pt[r] || "";
  return /* @__PURE__ */ e(
    "div",
    {
      className: `grid ${u} ${c} ${h} ${k} ${S} ${F} ${x}`.trim(),
      ...p,
      children: d
    }
  );
}
const $t = {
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
}, Tt = {
  1: "sm:col-span-1",
  2: "sm:col-span-2",
  3: "sm:col-span-3",
  4: "sm:col-span-4",
  6: "sm:col-span-6",
  12: "sm:col-span-12",
  full: "sm:col-span-full"
}, Lt = {
  1: "md:col-span-1",
  2: "md:col-span-2",
  3: "md:col-span-3",
  4: "md:col-span-4",
  6: "md:col-span-6",
  8: "md:col-span-8",
  12: "md:col-span-12",
  full: "md:col-span-full"
}, Rt = {
  1: "lg:col-span-1",
  2: "lg:col-span-2",
  3: "lg:col-span-3",
  4: "lg:col-span-4",
  6: "lg:col-span-6",
  8: "lg:col-span-8",
  9: "lg:col-span-9",
  12: "lg:col-span-12",
  full: "lg:col-span-full"
}, Mt = {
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
function kr({
  children: d,
  span: n = 12,
  spanSm: s,
  spanMd: l,
  spanLg: o,
  spanXl: r,
  className: b = "",
  ...i
}) {
  const a = $t[n] || "col-span-12", x = s && Tt[s] || "", p = l && Lt[l] || "", F = o && Rt[o] || "", u = r && Mt[r] || "";
  return /* @__PURE__ */ e(
    "div",
    {
      className: `${a} ${x} ${p} ${F} ${u} ${b}`.trim(),
      ...i,
      children: d
    }
  );
}
const he = {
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
}, ge = {
  sm: { dot: "w-2 h-2", ping: "w-2 h-2", text: "text-[11px]" },
  md: { dot: "w-2.5 h-2.5", ping: "w-2.5 h-2.5", text: "text-xs" },
  lg: { dot: "w-3 h-3", ping: "w-3 h-3", text: "text-sm" }
};
function $e({
  status: d = "online",
  label: n,
  pulse: s = !0,
  size: l = "md",
  metric: o,
  variant: r = "badge",
  // 'badge' | 'inline' | 'dot-only'
  className: b = ""
}) {
  const i = he[d] || he.online, a = ge[l] || ge.md, x = n !== void 0 ? n : i.defaultLabel, p = s && d !== "offline";
  return r === "dot-only" ? /* @__PURE__ */ t("span", { className: `relative inline-flex items-center justify-center ${b}`, title: x, children: [
    p && /* @__PURE__ */ e("span", { className: `animate-ping absolute inline-flex h-full w-full rounded-full ${i.ring} opacity-75` }),
    /* @__PURE__ */ e("span", { className: `relative inline-flex rounded-full ${a.dot} ${i.dot}` })
  ] }) : r === "inline" ? /* @__PURE__ */ t("div", { className: `inline-flex items-center gap-2 ${a.text} font-medium text-slate-700 dark:text-slate-200 ${b}`, children: [
    /* @__PURE__ */ t("span", { className: "relative flex items-center justify-center", children: [
      p && /* @__PURE__ */ e("span", { className: `animate-ping absolute inline-flex ${a.ping} rounded-full ${i.ring} opacity-75` }),
      /* @__PURE__ */ e("span", { className: `relative inline-flex rounded-full ${a.dot} ${i.dot}` })
    ] }),
    x && /* @__PURE__ */ e("span", { children: x }),
    o && /* @__PURE__ */ t("span", { className: "font-mono text-[11px] text-slate-400 font-semibold ml-0.5", children: [
      "(",
      o,
      ")"
    ] })
  ] }) : /* @__PURE__ */ t(
    "div",
    {
      className: `inline-flex items-center gap-2 px-2.5 py-1 rounded-full border ${i.badge} ${a.text} font-semibold transition-all ${b}`,
      children: [
        /* @__PURE__ */ t("span", { className: "relative flex items-center justify-center", children: [
          p && /* @__PURE__ */ e("span", { className: `animate-ping absolute inline-flex ${a.ping} rounded-full ${i.ring} opacity-75` }),
          /* @__PURE__ */ e("span", { className: `relative inline-flex rounded-full ${a.dot} ${i.dot}` })
        ] }),
        x && /* @__PURE__ */ e("span", { children: x }),
        o && /* @__PURE__ */ e("span", { className: "font-mono text-[10px] opacity-80 pl-1 border-l border-current/20 font-bold", children: o })
      ]
    }
  );
}
function fe({
  label: d = "Resource Usage",
  value: n = 65,
  min: s = 0,
  max: l = 100,
  unit: o = "%",
  thresholds: r = { warning: 70, critical: 85 },
  variant: b = "circular",
  // 'circular' | 'linear'
  size: i = 120,
  // for circular
  subtext: a,
  icon: x,
  className: p = ""
}) {
  const F = Math.min(Math.max(n, s), l), u = Math.round((F - s) / (l - s) * 100);
  let c = "emerald", h = "#10B981", k = "text-emerald-700 dark:text-emerald-400", S = "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:border-emerald-800";
  u >= r.critical ? (c = "rose", h = "#F43F5E", k = "text-rose-700 dark:text-rose-400", S = "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:border-rose-800") : u >= r.warning && (c = "amber", h = "#F59E0B", k = "text-amber-700 dark:text-amber-400", S = "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:border-amber-800");
  const g = 9, N = (i - g) / 2, v = 2 * Math.PI * N, A = v - u / 100 * v;
  return b === "linear" ? /* @__PURE__ */ t("div", { className: `p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xs ${p}`, children: [
    /* @__PURE__ */ t("div", { className: "flex items-center justify-between mb-2", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
        x && /* @__PURE__ */ e(x, { className: "w-4 h-4 text-slate-500" }),
        /* @__PURE__ */ e("span", { className: "text-xs font-bold text-slate-700 dark:text-slate-300 font-sans", children: d })
      ] }),
      /* @__PURE__ */ t("span", { className: `font-mono text-xs font-bold px-2 py-0.5 rounded-md border ${S}`, children: [
        n,
        o
      ] })
    ] }),
    /* @__PURE__ */ e("div", { className: "w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden", children: /* @__PURE__ */ e(
      "div",
      {
        className: `h-full transition-all duration-500 rounded-full ${c === "rose" ? "bg-rose-500" : c === "amber" ? "bg-amber-500" : "bg-emerald-500"}`,
        style: { width: `${u}%` }
      }
    ) }),
    /* @__PURE__ */ t("div", { className: "flex justify-between items-center mt-2 text-[11px] text-slate-400 font-mono", children: [
      /* @__PURE__ */ t("span", { children: [
        s,
        o
      ] }),
      a && /* @__PURE__ */ e("span", { className: "font-sans text-slate-500", children: a }),
      /* @__PURE__ */ t("span", { children: [
        l,
        o
      ] })
    ] })
  ] }) : /* @__PURE__ */ t("div", { className: `flex flex-col items-center justify-center p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xs ${p}`, children: [
    /* @__PURE__ */ t("div", { className: "relative flex items-center justify-center", style: { width: i, height: i }, children: [
      /* @__PURE__ */ t("svg", { width: i, height: i, className: "transform -rotate-90", children: [
        /* @__PURE__ */ e(
          "circle",
          {
            cx: i / 2,
            cy: i / 2,
            r: N,
            stroke: "currentColor",
            strokeWidth: g,
            className: "text-slate-100 dark:text-slate-800",
            fill: "transparent"
          }
        ),
        /* @__PURE__ */ e(
          "circle",
          {
            cx: i / 2,
            cy: i / 2,
            r: N,
            stroke: h,
            strokeWidth: g,
            strokeDasharray: v,
            strokeDashoffset: A,
            strokeLinecap: "round",
            fill: "transparent",
            className: "transition-all duration-700 ease-out"
          }
        )
      ] }),
      /* @__PURE__ */ t("div", { className: "absolute inset-0 flex flex-col items-center justify-center text-center", children: [
        /* @__PURE__ */ t("span", { className: `font-mono font-extrabold text-xl tracking-tight ${k}`, children: [
          n,
          /* @__PURE__ */ e("span", { className: "text-xs font-semibold ml-0.5 opacity-80", children: o })
        ] }),
        x && /* @__PURE__ */ e(x, { className: "w-3.5 h-3.5 text-slate-400 mt-0.5" })
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "mt-2 text-center", children: [
      /* @__PURE__ */ e("div", { className: "text-xs font-bold text-slate-800 dark:text-slate-200 font-sans", children: d }),
      a && /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-400 font-mono mt-0.5", children: a })
    ] })
  ] });
}
function Fr({
  nodeId: d = "NODE-SAP-PRD-01",
  nodeName: n = "SAP S/4HANA Core Gateway",
  status: s = "online",
  latency: l = 14,
  uptime: o = "99.98%",
  cpu: r = 42,
  memory: b = 68,
  throughput: i = "1,240 req/s",
  lastChecked: a = "Just now",
  onAction: x,
  actionLabel: p = "Inspect Node",
  className: F = ""
}) {
  const u = s === "critical", c = s === "warning";
  return /* @__PURE__ */ t(
    "div",
    {
      className: D(
        "rounded-[var(--bds-radius,10px)] border p-5 transition-all duration-200 bg-white dark:bg-[#0B132B] flex flex-col justify-between gap-4 shadow-bds-card",
        u ? "border-rose-300 dark:border-rose-800/80 border-t-2 border-t-rose-500" : c ? "border-amber-300 dark:border-amber-800/80 border-t-2 border-t-amber-500" : "border-slate-200/90 dark:border-[#1C284E] border-t-2 border-t-[#0066FF] hover:border-[#0066FF]/50 dark:hover:border-[#00C2FF]/50",
        F
      ),
      children: [
        /* @__PURE__ */ t("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ t("div", { className: "flex items-start gap-3 min-w-0", children: [
            /* @__PURE__ */ e(
              "div",
              {
                className: D(
                  "p-2.5 rounded-lg border shrink-0",
                  u ? "bg-rose-50 border-rose-200 text-rose-600 dark:bg-rose-950/50 dark:border-rose-800 dark:text-rose-400" : c ? "bg-amber-50 border-amber-200 text-amber-600 dark:bg-amber-950/50 dark:border-amber-800 dark:text-amber-400" : "bg-[#EFF6FF] border-[#BFDBFE] text-[#0066FF] dark:bg-[#0066FF]/15 dark:border-[#0066FF]/35 dark:text-[#00C2FF]"
                ),
                children: /* @__PURE__ */ e(st, { className: "w-4 h-4" })
              }
            ),
            /* @__PURE__ */ t("div", { className: "min-w-0", children: [
              /* @__PURE__ */ e("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ e("span", { className: "font-mono text-[10px] font-bold text-[#0066FF] dark:text-[#00C2FF] tracking-wider uppercase truncate", children: d }) }),
              /* @__PURE__ */ e("h4", { className: "text-sm font-bold text-slate-900 dark:text-white truncate mt-0.5", children: n })
            ] })
          ] }),
          /* @__PURE__ */ e($e, { status: s, size: "sm" })
        ] }),
        /* @__PURE__ */ t("div", { className: "grid grid-cols-3 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-[#060B18] border border-slate-100 dark:border-[#1C284E]", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("span", { className: "text-[10px] font-semibold text-slate-400 block", children: "Latency" }),
            /* @__PURE__ */ t(
              "span",
              {
                className: D(
                  "font-mono text-xs font-bold tabular-nums",
                  l > 200 ? "text-rose-600 dark:text-rose-400" : l > 100 ? "text-amber-600 dark:text-amber-400" : "text-slate-800 dark:text-slate-100"
                ),
                children: [
                  l,
                  " ms"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("span", { className: "text-[10px] font-semibold text-slate-400 block", children: "Uptime" }),
            /* @__PURE__ */ e("span", { className: "font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400 tabular-nums", children: o })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("span", { className: "text-[10px] font-semibold text-slate-400 block", children: "Throughput" }),
            /* @__PURE__ */ e("span", { className: "font-mono text-xs font-bold text-slate-800 dark:text-slate-100 truncate block tabular-nums", children: i })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { className: "space-y-3", children: [
          /* @__PURE__ */ e(
            fe,
            {
              variant: "linear",
              label: "CPU Load",
              value: r,
              unit: "%",
              icon: de,
              thresholds: { warning: 75, critical: 90 }
            }
          ),
          /* @__PURE__ */ e(
            fe,
            {
              variant: "linear",
              label: "Memory Allocation",
              value: b,
              unit: "%",
              icon: lt,
              thresholds: { warning: 80, critical: 92 }
            }
          )
        ] }),
        /* @__PURE__ */ t("div", { className: "pt-3 border-t border-slate-100 dark:border-[#1C284E] flex items-center justify-between text-[11px] text-slate-400", children: [
          /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1 font-mono", children: [
            /* @__PURE__ */ e(re, { className: "w-3 h-3" }),
            "Synced: ",
            a
          ] }),
          x && /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: x,
              className: "inline-flex items-center gap-1 font-semibold text-[#0066FF] dark:text-[#00C2FF] hover:underline",
              children: [
                p,
                /* @__PURE__ */ e(dt, { className: "w-3.5 h-3.5" })
              ]
            }
          )
        ] })
      ]
    }
  );
}
const ke = {
  INFO: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/70 dark:text-blue-300 dark:border-blue-800",
  WARN: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-800",
  ERROR: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/70 dark:text-rose-300 dark:border-rose-800",
  DEBUG: "bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700"
};
function vr({
  title: d = "Real-time System Logs",
  logs: n = [],
  maxHeight: s = "360px",
  showSearch: l = !0,
  showLevelFilter: o = !0,
  autoScroll: r = !0,
  onClear: b,
  className: i = ""
}) {
  const [a, x] = B(""), [p, F] = B("ALL"), [u, c] = B(r), [h, k] = B(!1), S = we(null);
  G(() => {
    u && S.current && (S.current.scrollTop = S.current.scrollHeight);
  }, [n, u]);
  const g = n.filter((v) => {
    var f, m, y;
    if (p !== "ALL" && v.level !== p) return !1;
    if (!a) return !0;
    const A = a.toLowerCase();
    return ((f = v.message) == null ? void 0 : f.toLowerCase().includes(A)) || ((m = v.source) == null ? void 0 : m.toLowerCase().includes(A)) || ((y = v.timestamp) == null ? void 0 : y.toLowerCase().includes(A));
  }), N = () => {
    const v = g.map((A) => `[${A.timestamp}] [${A.level}] ${A.source ? `[${A.source}] ` : ""}${A.message}`).join(`
`);
    navigator.clipboard.writeText(v), k(!0), setTimeout(() => k(!1), 2e3);
  };
  return /* @__PURE__ */ t("div", { className: `bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-xs flex flex-col font-sans ${i}`, children: [
    /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900 gap-2", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ e(ne, { className: "w-4 h-4 text-slate-600 dark:text-slate-400" }),
        /* @__PURE__ */ e("span", { className: "text-xs font-bold text-slate-800 dark:text-slate-200", children: d }),
        /* @__PURE__ */ t("span", { className: "font-mono text-[11px] text-slate-500 bg-slate-200/60 dark:bg-slate-800 px-2 py-0.5 rounded-full font-semibold", children: [
          g.length,
          " lines"
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2 flex-wrap text-xs", children: [
        l && /* @__PURE__ */ t("div", { className: "relative", children: [
          /* @__PURE__ */ e(K, { className: "w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" }),
          /* @__PURE__ */ e(
            "input",
            {
              type: "text",
              value: a,
              onChange: (v) => x(v.target.value),
              placeholder: "로그 검색...",
              className: "pl-8 pr-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500 w-36 sm:w-48"
            }
          )
        ] }),
        o && /* @__PURE__ */ t(
          "select",
          {
            value: p,
            onChange: (v) => F(v.target.value),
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
            onClick: () => c(!u),
            className: `p-1.5 rounded-lg border text-xs cursor-pointer transition-colors ${u ? "bg-blue-50 text-[#0066FF] border-blue-200 dark:bg-blue-950 dark:border-blue-800" : "bg-white text-slate-400 border-slate-200 dark:bg-slate-800 dark:border-slate-700"}`,
            title: u ? "자동 스크롤 켜짐" : "자동 스크롤 꺼짐",
            children: /* @__PURE__ */ e(Ce, { className: "w-3.5 h-3.5" })
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            onClick: N,
            className: "p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 cursor-pointer transition-colors",
            title: "로그 전체 복사",
            children: h ? /* @__PURE__ */ e(M, { className: "w-3.5 h-3.5 text-emerald-600" }) : /* @__PURE__ */ e(le, { className: "w-3.5 h-3.5" })
          }
        ),
        b && /* @__PURE__ */ e(
          "button",
          {
            onClick: b,
            className: "p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-rose-600 hover:bg-rose-50 cursor-pointer transition-colors",
            title: "로그 지우기",
            children: /* @__PURE__ */ e(Ee, { className: "w-3.5 h-3.5" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ e(
      "div",
      {
        ref: S,
        className: "overflow-y-auto p-4 bg-[#060B18] text-slate-200 font-mono text-[11px] leading-relaxed divide-y divide-slate-800/40",
        style: { maxHeight: s },
        children: g.length === 0 ? /* @__PURE__ */ e("div", { className: "text-center py-12 text-slate-500 font-mono", children: "표시할 로그 데이터가 없습니다." }) : g.map((v, A) => {
          const f = v.level || "INFO", m = ke[f] || ke.INFO;
          return /* @__PURE__ */ t("div", { className: "py-1.5 flex items-start gap-2.5 hover:bg-slate-800/30 px-1 rounded transition-colors", children: [
            /* @__PURE__ */ e("span", { className: "text-slate-500 select-none shrink-0 text-[10px]", children: v.timestamp || "00:00:00" }),
            /* @__PURE__ */ e("span", { className: `px-1.5 py-0.2 rounded text-[10px] font-bold border shrink-0 ${m}`, children: f }),
            v.source && /* @__PURE__ */ t("span", { className: "text-cyan-400 font-bold shrink-0", children: [
              "[",
              v.source,
              "]"
            ] }),
            /* @__PURE__ */ e("span", { className: "text-slate-300 break-all whitespace-pre-wrap flex-1", children: v.message })
          ] }, v.id || A);
        })
      }
    )
  ] });
}
const Fe = {
  critical: {
    bg: "bg-rose-50 border-rose-200 dark:bg-rose-950/70 dark:border-rose-900",
    text: "text-rose-900 dark:text-rose-100",
    iconColor: "text-rose-600 dark:text-rose-400",
    badge: "bg-rose-600 text-white",
    icon: ae,
    defaultTitle: "긴급 시스템 장애"
  },
  warning: {
    bg: "bg-amber-50 border-amber-200 dark:bg-amber-950/70 dark:border-amber-900",
    text: "text-amber-900 dark:text-amber-100",
    iconColor: "text-amber-600 dark:text-amber-400",
    badge: "bg-amber-600 text-white",
    icon: J,
    defaultTitle: "성능 지연 경고"
  },
  info: {
    bg: "bg-blue-50 border-blue-200 dark:bg-blue-950/70 dark:border-blue-900",
    text: "text-blue-900 dark:text-blue-100",
    iconColor: "text-blue-600 dark:text-blue-400",
    badge: "bg-blue-600 text-white",
    icon: Se,
    defaultTitle: "시스템 공지"
  },
  success: {
    bg: "bg-emerald-50 border-emerald-200 dark:bg-emerald-950/70 dark:border-emerald-900",
    text: "text-emerald-900 dark:text-emerald-100",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    badge: "bg-emerald-600 text-white",
    icon: q,
    defaultTitle: "정상 복구 완료"
  }
};
function Nr({
  severity: d = "critical",
  title: n,
  message: s = "SAP RFC 통신 모듈 지연(>500ms)이 감지되었습니다.",
  timestamp: l = "방금 전",
  actionText: o,
  onAction: r,
  onDismiss: b,
  className: i = ""
}) {
  const a = Fe[d] || Fe.critical, x = a.icon;
  return /* @__PURE__ */ t(
    "div",
    {
      className: `border rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs ${a.bg} ${i}`,
      children: [
        /* @__PURE__ */ t("div", { className: "flex items-start sm:items-center gap-3", children: [
          /* @__PURE__ */ e("div", { className: `p-1.5 rounded-lg shrink-0 ${a.iconColor} bg-white dark:bg-slate-900 shadow-2xs`, children: /* @__PURE__ */ e(x, { className: "w-5 h-5" }) }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ t("div", { className: "flex items-center gap-2 flex-wrap", children: [
              /* @__PURE__ */ e("span", { className: `text-[10px] font-bold font-mono px-2 py-0.5 rounded-full uppercase tracking-wider ${a.badge}`, children: d }),
              /* @__PURE__ */ e("span", { className: `text-xs font-bold font-sans ${a.text}`, children: n || a.defaultTitle }),
              l && /* @__PURE__ */ t("span", { className: "text-[11px] font-mono opacity-60 text-slate-500 dark:text-slate-400", children: [
                "· ",
                l
              ] })
            ] }),
            /* @__PURE__ */ e("p", { className: "text-xs font-medium text-slate-700 dark:text-slate-300 mt-1 font-sans", children: s })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { className: "flex items-center gap-2 shrink-0 self-end sm:self-center", children: [
          o && r && /* @__PURE__ */ t(
            "button",
            {
              onClick: r,
              className: "inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-white dark:bg-slate-900 border border-current/20 hover:bg-slate-50 cursor-pointer transition-colors shadow-2xs",
              children: [
                /* @__PURE__ */ e("span", { children: o }),
                /* @__PURE__ */ e(Q, { className: "w-3.5 h-3.5" })
              ]
            }
          ),
          b && /* @__PURE__ */ e(
            "button",
            {
              onClick: b,
              className: "p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer transition-colors",
              title: "닫기",
              children: /* @__PURE__ */ e(H, { className: "w-4 h-4" })
            }
          )
        ] })
      ]
    }
  );
}
const ve = [
  { line: 42, type: "context", code: "DATA: lt_ekpo TYPE TABLE OF ekpo," },
  { line: 43, type: "context", code: "      ls_ekpo TYPE ekpo," },
  { line: 44, type: "removed", code: "      lv_netwr TYPE netwr." },
  { line: 45, type: "removed", code: "* [DEAD CODE] Legacy R/3 manual loop & READ TABLE" },
  { line: 46, type: "removed", code: "READ TABLE lt_ekpo INTO ls_ekpo WITH KEY ebeln = iv_ebeln BINARY SEARCH." },
  { line: 47, type: "removed", code: "IF sy-subrc = 0." },
  { line: 48, type: "removed", code: "  MOVE ls_ekpo-netwr TO lv_netwr." },
  { line: 49, type: "removed", code: "ENDIF." }
], Ne = [
  { line: 42, type: "context", code: "DATA: lt_ekpo TYPE SORTED TABLE OF ekpo WITH UNIQUE KEY ebeln." },
  { line: 43, type: "added", code: '" Clean ABAP 7.40+ Inline Declaration & Table Expression' },
  { line: 44, type: "added", code: "FINAL(lv_netwr) = VALUE netwr( lt_ekpo[ ebeln = iv_ebeln ]-netwr OPTIONAL )." }
];
function wr({
  title: d = "ZMM_PO_CONFIRM_PROC · Clean ABAP 7.40+ Modernization",
  language: n = "ABAP 7.40+ / S/4HANA Clean Core",
  equivalenceScore: s = "100% AST Verified",
  metrics: l = [
    { label: "DB Loop Reduction", value: "-68.4%" },
    { label: "Dead Code Removed", value: "14 Lines" },
    { label: "Clean Core Level", value: "Tier-1 (Cloud Ready)" }
  ],
  legacyLines: o = ve,
  modernLines: r = Ne,
  defaultView: b = "split",
  // 'split' | 'unified'
  onApply: i,
  applyLabel: a = "Apply Clean Core Patch",
  className: x = ""
}) {
  const [p, F] = B(b), [u, c] = B(!1), h = R(() => typeof o == "string" ? o.split(`
`).map((g, N) => ({
    line: N + 1,
    type: "removed",
    code: g
  })) : Array.isArray(o) ? o : ve, [o]), k = R(() => typeof r == "string" ? r.split(`
`).map((g, N) => ({
    line: N + 1,
    type: "added",
    code: g
  })) : Array.isArray(r) ? r : Ne, [r]), S = () => {
    const g = k.map((N) => N.code).join(`
`);
    navigator != null && navigator.clipboard && navigator.clipboard.writeText(g), c(!0), setTimeout(() => c(!1), 1800);
  };
  return /* @__PURE__ */ t(
    "div",
    {
      className: D(
        "rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] shadow-bds-card overflow-hidden border-t-2 border-t-[#0066FF]",
        x
      ),
      children: [
        /* @__PURE__ */ t("div", { className: "px-5 py-3.5 border-b border-slate-200 dark:border-[#1C284E] bg-slate-50/70 dark:bg-[#111C3D]/60 flex flex-wrap items-center justify-between gap-3", children: [
          /* @__PURE__ */ t("div", { className: "flex items-center gap-3 min-w-0", children: [
            /* @__PURE__ */ e("div", { className: "p-2 rounded-lg bg-[#0066FF]/10 dark:bg-[#0066FF]/20 text-[#0066FF] dark:text-[#00C2FF] shrink-0", children: /* @__PURE__ */ e(nt, { className: "w-4 h-4" }) }),
            /* @__PURE__ */ t("div", { className: "min-w-0", children: [
              /* @__PURE__ */ t("div", { className: "flex items-center gap-2 flex-wrap", children: [
                /* @__PURE__ */ e("h3", { className: "text-xs font-bold text-slate-900 dark:text-white font-mono truncate", children: d }),
                /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800/70", children: [
                  /* @__PURE__ */ e(ot, { className: "w-3 h-3" }),
                  s
                ] })
              ] }),
              /* @__PURE__ */ e("p", { className: "text-[11px] text-slate-500 dark:text-slate-400 font-mono mt-0.5", children: n })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ t("div", { className: "inline-flex rounded-lg p-0.5 bg-slate-200/70 dark:bg-[#060B18] border border-slate-300/60 dark:border-[#1C284E] text-[11px] font-semibold", children: [
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => F("split"),
                  className: D(
                    "px-2.5 py-1 rounded-md transition",
                    p === "split" ? "bg-white dark:bg-[#111C3D] text-[#0066FF] dark:text-[#00C2FF] shadow-sm" : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                  ),
                  children: "Split View"
                }
              ),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => F("unified"),
                  className: D(
                    "px-2.5 py-1 rounded-md transition",
                    p === "unified" ? "bg-white dark:bg-[#111C3D] text-[#0066FF] dark:text-[#00C2FF] shadow-sm" : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                  ),
                  children: "Unified"
                }
              )
            ] }),
            /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: S,
                className: "px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-[#1C284E] hover:bg-slate-100 dark:hover:bg-[#1C284E] text-slate-600 dark:text-slate-300 text-xs font-semibold inline-flex items-center gap-1.5 transition",
                children: [
                  u ? /* @__PURE__ */ e(M, { className: "w-3.5 h-3.5 text-emerald-500" }) : /* @__PURE__ */ e(le, { className: "w-3.5 h-3.5" }),
                  /* @__PURE__ */ e("span", { children: u ? "Copied" : "Copy Clean Code" })
                ]
              }
            )
          ] })
        ] }),
        l && l.length > 0 && /* @__PURE__ */ t("div", { className: "px-5 py-2.5 bg-slate-100/60 dark:bg-[#060B18] border-b border-slate-200 dark:border-[#1C284E] flex flex-wrap items-center justify-between gap-4 text-xs", children: [
          /* @__PURE__ */ e("div", { className: "flex flex-wrap items-center gap-6", children: l.map((g, N) => /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ t("span", { className: "text-[11px] text-slate-500 dark:text-slate-400 font-medium", children: [
              g.label,
              ":"
            ] }),
            /* @__PURE__ */ e("span", { className: "font-mono font-bold text-[#0066FF] dark:text-[#00C2FF] tabular-nums", children: g.value })
          ] }, N)) }),
          i && /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: i,
              className: "px-3 py-1 rounded-lg bg-[#0066FF] hover:bg-[#0052CC] text-white text-[11px] font-bold inline-flex items-center gap-1.5 shadow-sm transition",
              children: [
                /* @__PURE__ */ e(it, { className: "w-3 h-3" }),
                a,
                /* @__PURE__ */ e(Q, { className: "w-3 h-3" })
              ]
            }
          )
        ] }),
        p === "split" ? /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-[#1C284E] bg-slate-50 dark:bg-[#060B18] text-slate-800 dark:text-slate-200 font-mono text-[11px]", children: [
          /* @__PURE__ */ t("div", { className: "overflow-x-auto max-h-80", children: [
            /* @__PURE__ */ t("div", { className: "px-4 py-2 bg-slate-100 dark:bg-[#0B132B] border-b border-slate-200 dark:border-[#1C284E] flex items-center justify-between text-[10px] font-bold text-rose-600 dark:text-rose-400 sticky top-0 z-10", children: [
              /* @__PURE__ */ e("span", { children: "AS-IS · LEGACY CBO (SYNTAX WARNING)" }),
              /* @__PURE__ */ t("span", { children: [
                "-",
                h.filter((g) => g.type === "removed").length,
                " lines"
              ] })
            ] }),
            /* @__PURE__ */ e("div", { className: "p-3 space-y-0.5", children: h.map((g, N) => /* @__PURE__ */ t(
              "div",
              {
                className: D(
                  "flex items-start px-2 py-0.5 rounded leading-relaxed",
                  g.type === "removed" ? "bg-rose-50 text-rose-900 border-l-2 border-rose-500 dark:bg-rose-950/55 dark:text-rose-200" : "text-slate-600 dark:text-slate-400"
                ),
                children: [
                  /* @__PURE__ */ e("span", { className: "w-8 shrink-0 text-slate-400 dark:text-slate-600 select-none tabular-nums", children: g.line }),
                  /* @__PURE__ */ e("span", { className: "w-4 shrink-0 select-none font-bold text-rose-500 dark:text-rose-400", children: g.type === "removed" ? "-" : " " }),
                  /* @__PURE__ */ e("pre", { className: "whitespace-pre overflow-x-auto", children: g.code })
                ]
              },
              N
            )) })
          ] }),
          /* @__PURE__ */ t("div", { className: "overflow-x-auto max-h-80", children: [
            /* @__PURE__ */ t("div", { className: "px-4 py-2 bg-slate-100 dark:bg-[#0B132B] border-b border-slate-200 dark:border-[#1C284E] flex items-center justify-between text-[10px] font-bold text-emerald-600 dark:text-emerald-400 sticky top-0 z-10", children: [
              /* @__PURE__ */ e("span", { children: "TO-BE · CLEAN ABAP 7.40+ (S/4HANA STANDARD)" }),
              /* @__PURE__ */ t("span", { children: [
                "+",
                k.filter((g) => g.type === "added").length,
                " lines"
              ] })
            ] }),
            /* @__PURE__ */ e("div", { className: "p-3 space-y-0.5", children: k.map((g, N) => /* @__PURE__ */ t(
              "div",
              {
                className: D(
                  "flex items-start px-2 py-0.5 rounded leading-relaxed",
                  g.type === "added" ? "bg-emerald-50 text-emerald-900 border-l-2 border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-200" : "text-slate-600 dark:text-slate-400"
                ),
                children: [
                  /* @__PURE__ */ e("span", { className: "w-8 shrink-0 text-slate-400 dark:text-slate-600 select-none tabular-nums", children: g.line }),
                  /* @__PURE__ */ e("span", { className: "w-4 shrink-0 select-none font-bold text-emerald-600 dark:text-emerald-400", children: g.type === "added" ? "+" : " " }),
                  /* @__PURE__ */ e("pre", { className: "whitespace-pre overflow-x-auto", children: g.code })
                ]
              },
              N
            )) })
          ] })
        ] }) : /* @__PURE__ */ t("div", { className: "bg-slate-50 dark:bg-[#060B18] text-slate-800 dark:text-slate-200 font-mono text-[11px] p-3 space-y-0.5 overflow-x-auto max-h-80", children: [
          h.filter((g) => g.type === "removed").map((g, N) => /* @__PURE__ */ t(
            "div",
            {
              className: "flex items-start px-2 py-0.5 rounded bg-rose-50 text-rose-900 border-l-2 border-rose-500 dark:bg-rose-950/50 dark:text-rose-200",
              children: [
                /* @__PURE__ */ e("span", { className: "w-8 shrink-0 text-slate-400 dark:text-slate-600 select-none tabular-nums", children: g.line }),
                /* @__PURE__ */ e("span", { className: "w-4 shrink-0 select-none font-bold text-rose-500 dark:text-rose-400", children: "-" }),
                /* @__PURE__ */ e("pre", { className: "whitespace-pre", children: g.code })
              ]
            },
            `rem-${N}`
          )),
          k.map((g, N) => /* @__PURE__ */ t(
            "div",
            {
              className: D(
                "flex items-start px-2 py-0.5 rounded",
                g.type === "added" ? "bg-emerald-50 text-emerald-900 border-l-2 border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-200" : "text-slate-600 dark:text-slate-400"
              ),
              children: [
                /* @__PURE__ */ e("span", { className: "w-8 shrink-0 text-slate-400 dark:text-slate-600 select-none tabular-nums", children: g.line }),
                /* @__PURE__ */ e("span", { className: "w-4 shrink-0 select-none font-bold text-emerald-600 dark:text-emerald-400", children: g.type === "added" ? "+" : " " }),
                /* @__PURE__ */ e("pre", { className: "whitespace-pre", children: g.code })
              ]
            },
            `add-${N}`
          ))
        ] })
      ]
    }
  );
}
const jt = [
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
function yr({
  mode: d = "inline",
  // 'inline' | 'drawer'
  isOpen: n = !0,
  onClose: s,
  incidentId: l = "RCA-2026-SAP-089",
  title: o = "Purchase Order #4500012345 Approval Timeout Diagnosis",
  targetObject: r = "CBO Program: ZMM_PO_CONFIRM_PROC",
  confidence: b = 98.4,
  engineMode: i = "Deterministic AST + Hybrid LLM",
  summary: a = "Unindexed nested READ TABLE on EKPO (1.2M rows) triggered RFC worker pool exhaustion during peak MM batch closing.",
  evidenceChain: x = jt,
  onPrimaryAction: p,
  primaryActionLabel: F = "Open in Clean Studio (1-Click Refactor)",
  className: u = ""
}) {
  if (d === "drawer" && !n) return null;
  const c = /* @__PURE__ */ t(
    "div",
    {
      className: D(
        "rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] shadow-bds-card overflow-hidden border-t-2 border-t-[#00C2FF]",
        d === "drawer" && "w-full max-w-xl h-full rounded-none border-t-0 border-l flex flex-col justify-between shadow-2xl",
        u
      ),
      children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ t("div", { className: "p-5 border-b border-slate-100 dark:border-[#1C284E] bg-slate-50/60 dark:bg-[#111C3D]/60 flex items-start justify-between gap-3", children: [
            /* @__PURE__ */ t("div", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ e("div", { className: "p-2.5 rounded-lg bg-[#0066FF] text-white shrink-0 shadow-sm", children: /* @__PURE__ */ e(de, { className: "w-4 h-4" }) }),
              /* @__PURE__ */ t("div", { children: [
                /* @__PURE__ */ t("div", { className: "flex items-center gap-2 flex-wrap", children: [
                  /* @__PURE__ */ e("span", { className: "font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[#060B18] text-[#00C2FF] border border-[#1C284E]", children: l }),
                  /* @__PURE__ */ t("span", { className: "font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70 tabular-nums", children: [
                    "Confidence ",
                    b,
                    "%"
                  ] })
                ] }),
                /* @__PURE__ */ e("h3", { className: "text-sm font-bold text-slate-900 dark:text-white mt-1.5 tracking-tight", children: o }),
                /* @__PURE__ */ e("p", { className: "text-[11px] font-mono text-[#0066FF] dark:text-[#00C2FF] font-semibold mt-0.5", children: r })
              ] })
            ] }),
            s && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: s,
                className: "p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-[#1C284E] transition",
                children: /* @__PURE__ */ e(H, { className: "w-4 h-4" })
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { className: "p-5 space-y-4", children: [
            /* @__PURE__ */ t("div", { className: "p-3.5 rounded-lg bg-slate-50 dark:bg-[#060B18] border border-slate-200/80 dark:border-[#1C284E] space-y-1.5", children: [
              /* @__PURE__ */ t("div", { className: "flex items-center justify-between text-[10px] font-mono text-slate-400", children: [
                /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1.5 font-bold text-rose-500 dark:text-rose-400", children: [
                  /* @__PURE__ */ e(ct, { className: "w-3.5 h-3.5" }),
                  "ROOT CAUSE IDENTIFIED"
                ] }),
                /* @__PURE__ */ t("span", { children: [
                  "Engine: ",
                  i
                ] })
              ] }),
              /* @__PURE__ */ e("p", { className: "text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-medium", children: a })
            ] }),
            /* @__PURE__ */ t("div", { className: "space-y-2", children: [
              /* @__PURE__ */ e("span", { className: "text-[11px] font-bold text-slate-500 dark:text-slate-400 block", children: "Telemetry & AST Causal Trace" }),
              /* @__PURE__ */ e("div", { className: "space-y-2", children: x.map((h, k) => /* @__PURE__ */ t(
                "div",
                {
                  className: "p-3 rounded-lg border border-slate-200/80 dark:border-[#1C284E] bg-white dark:bg-[#111C3D]/40 flex items-start gap-3 text-xs",
                  children: [
                    /* @__PURE__ */ e("span", { className: "font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#060B18] text-[#0066FF] dark:text-[#00C2FF] border border-slate-200 dark:border-[#1C284E] tabular-nums shrink-0", children: h.step }),
                    /* @__PURE__ */ t("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ t("div", { className: "flex items-center justify-between gap-2", children: [
                        /* @__PURE__ */ e("span", { className: "font-bold text-slate-800 dark:text-slate-100", children: h.layer }),
                        h.status === "critical" && /* @__PURE__ */ e(J, { className: "w-3.5 h-3.5 text-rose-500 shrink-0" }),
                        h.status === "warning" && /* @__PURE__ */ e(te, { className: "w-3.5 h-3.5 text-amber-500 shrink-0" }),
                        h.status === "resolved" && /* @__PURE__ */ e(q, { className: "w-3.5 h-3.5 text-emerald-500 shrink-0" })
                      ] }),
                      /* @__PURE__ */ e("p", { className: "text-[11px] font-mono text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed", children: h.detail })
                    ] })
                  ]
                },
                k
              )) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { className: "px-5 py-3.5 border-t border-slate-100 dark:border-[#1C284E] bg-slate-50/70 dark:bg-[#060B18]/80 flex flex-wrap items-center justify-between gap-3", children: [
          /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-500 dark:text-slate-400", children: [
            /* @__PURE__ */ e(ne, { className: "w-3.5 h-3.5 text-[#0066FF] dark:text-[#00C2FF]" }),
            "Fail-Safe Rollback Snapshot Ready"
          ] }),
          p && /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: p,
              className: "px-4 py-2 rounded-lg bg-[#0066FF] hover:bg-[#0052CC] text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm transition",
              children: [
                /* @__PURE__ */ e("span", { children: F }),
                /* @__PURE__ */ e(Q, { className: "w-3.5 h-3.5" })
              ]
            }
          )
        ] })
      ]
    }
  );
  return d === "drawer" ? /* @__PURE__ */ e(
    "div",
    {
      role: "dialog",
      "aria-modal": "true",
      className: "fixed inset-0 z-50 flex justify-end bg-[#060B18]/70 backdrop-blur-sm animate-fadeIn",
      onClick: s,
      children: /* @__PURE__ */ e("div", { onClick: (h) => h.stopPropagation(), className: "h-full", children: c })
    }
  ) : c;
}
const It = [
  { id: "overview", label: "Executive Cockpit", icon: se, badge: null },
  { id: "sap-erp", label: "SAP S/4HANA Ledger", icon: bt, badge: "Fiori" },
  { id: "sentinel", label: "Sentinel Telemetry", icon: te, badge: "LIVE" },
  { id: "clean-studio", label: "Clean ABAP Studio", icon: de, badge: "AI" },
  { id: "audit-logs", label: "RFC Audit Console", icon: ne, badge: null }
];
function Cr({
  appName: d = "BLUEWARD ENTERPRISE",
  appSubtitle: n = "SAP Clean Core & AIOps Suite",
  environment: s = "PRD-S4HANA-01",
  systemStatus: l = "online",
  navItems: o = It,
  activeNavId: r = "overview",
  onNavChange: b,
  onCommandTrigger: i,
  headerActions: a,
  children: x,
  className: p = ""
}) {
  var F;
  return /* @__PURE__ */ t(
    "div",
    {
      className: D(
        "rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-[#F8FAFC] dark:bg-[#060B18] overflow-hidden shadow-bds-elevated grid grid-cols-1 lg:grid-cols-12 min-h-[420px]",
        p
      ),
      children: [
        /* @__PURE__ */ t("aside", { className: "lg:col-span-3 xl:col-span-2 bg-[#0B132B] text-slate-200 border-b lg:border-b-0 lg:border-r border-[#1C284E] flex flex-col justify-between p-4", children: [
          /* @__PURE__ */ t("div", { className: "space-y-5", children: [
            /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5 pb-4 border-b border-[#1C284E]", children: [
              /* @__PURE__ */ e("div", { className: "w-8 h-8 rounded-lg bg-[#0066FF] text-white flex items-center justify-center font-bold shadow-sm shrink-0", children: /* @__PURE__ */ e(ye, { className: "w-4 h-4" }) }),
              /* @__PURE__ */ t("div", { className: "min-w-0", children: [
                /* @__PURE__ */ e("div", { className: "text-xs font-extrabold tracking-tight text-white truncate", children: d }),
                /* @__PURE__ */ e("div", { className: "text-[10px] font-mono text-[#00C2FF] truncate", children: n })
              ] })
            ] }),
            /* @__PURE__ */ e("nav", { className: "space-y-1", children: o.map((u) => {
              const c = u.icon || se, h = u.id === r;
              return /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => b && b(u.id),
                  className: D(
                    "w-full px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between transition",
                    h ? "bg-[#0066FF] text-white shadow-sm" : "text-slate-400 hover:bg-[#111C3D] hover:text-slate-100"
                  ),
                  children: [
                    /* @__PURE__ */ t("span", { className: "flex items-center gap-2.5 truncate", children: [
                      /* @__PURE__ */ e(c, { className: "w-3.5 h-3.5 shrink-0" }),
                      /* @__PURE__ */ e("span", { className: "truncate", children: u.label })
                    ] }),
                    u.badge && /* @__PURE__ */ e(
                      "span",
                      {
                        className: D(
                          "px-1.5 py-0.5 rounded font-mono text-[9px] font-bold",
                          h ? "bg-white/20 text-white" : "bg-[#111C3D] text-[#00C2FF] border border-[#1C284E]"
                        ),
                        children: u.badge
                      }
                    )
                  ]
                },
                u.id
              );
            }) })
          ] }),
          /* @__PURE__ */ t("div", { className: "pt-4 mt-6 border-t border-[#1C284E] space-y-2", children: [
            /* @__PURE__ */ t("div", { className: "flex items-center justify-between text-[10px] font-mono text-slate-400", children: [
              /* @__PURE__ */ e("span", { children: "ENV INSTANCE" }),
              /* @__PURE__ */ e("span", { className: "text-[#00C2FF] font-bold", children: s })
            ] }),
            /* @__PURE__ */ e($e, { status: l, label: "RFC & Sentinel Bridge", size: "sm", className: "w-full justify-center" })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { className: "lg:col-span-9 xl:col-span-10 flex flex-col min-w-0", children: [
          /* @__PURE__ */ t("header", { className: "px-5 py-3 bg-white dark:bg-[#0B132B] border-b border-slate-200 dark:border-[#1C284E] flex flex-wrap items-center justify-between gap-3", children: [
            /* @__PURE__ */ t("div", { className: "flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-medium", children: [
              /* @__PURE__ */ e("span", { className: "font-mono text-[11px] font-bold text-[#0066FF] dark:text-[#00C2FF]", children: s }),
              /* @__PURE__ */ e(Y, { className: "w-3.5 h-3.5 text-slate-400" }),
              /* @__PURE__ */ e("span", { className: "font-bold text-slate-900 dark:text-white", children: ((F = o.find((u) => u.id === r)) == null ? void 0 : F.label) || "Workspace" })
            ] }),
            /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5", children: [
              /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: i,
                  className: "px-3 py-1.5 rounded-lg border border-slate-200 dark:border-[#1C284E] bg-slate-50 dark:bg-[#060B18] hover:border-[#0066FF] dark:hover:border-[#00C2FF] text-slate-500 dark:text-slate-400 text-xs flex items-center gap-3 transition",
                  children: [
                    /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1.5", children: [
                      /* @__PURE__ */ e(mt, { className: "w-3.5 h-3.5 text-[#0066FF] dark:text-[#00C2FF]" }),
                      /* @__PURE__ */ e("span", { children: "Search T-Code, PO, or CBO..." })
                    ] }),
                    /* @__PURE__ */ e("kbd", { className: "px-1.5 py-0.5 rounded bg-white dark:bg-[#111C3D] border border-slate-200 dark:border-[#1C284E] font-mono text-[10px] font-bold text-slate-600 dark:text-slate-300", children: "Ctrl+K" })
                  ]
                }
              ),
              a
            ] })
          ] }),
          /* @__PURE__ */ e("div", { className: "p-5 flex-1 bg-[#F8FAFC] dark:bg-[#060B18]", children: x })
        ] })
      ]
    }
  );
}
export {
  br as BdsActivityFeed,
  Cr as BdsAppShell,
  Et as BdsAvatar,
  xr as BdsAvatarGroup,
  Wt as BdsBadge,
  Kt as BdsButton,
  zt as BdsCard,
  wr as BdsCodeDiff,
  sr as BdsCrudTable,
  ar as BdsDataTable,
  ur as BdsDateRangePicker,
  pr as BdsEmptyState,
  dr as BdsFilterBar,
  fr as BdsGrid,
  kr as BdsGridCol,
  Nr as BdsIncidentBanner,
  Yt as BdsInput,
  vr as BdsLogConsole,
  or as BdsMessageStrip,
  fe as BdsMetricGauge,
  Qt as BdsModal,
  Fr as BdsNodeMonitorCard,
  rr as BdsObjectHeader,
  lr as BdsProcessTimeline,
  cr as BdsProgressBar,
  Ft as BdsRadarSkeleton,
  yr as BdsRcaDrawer,
  Zt as BdsSelect,
  tr as BdsSlideOverDrawer,
  Jt as BdsSlider,
  Xt as BdsSplitPane,
  ir as BdsStatCard,
  $e as BdsStatusBeacon,
  qt as BdsSwitch,
  mr as BdsTabs,
  er as BdsTelemetryTable,
  hr as BdsThemeProvider,
  nr as BdsValueHelp,
  _ as THEME_PRESETS,
  De as applyTheme,
  D as cn,
  xt as colors,
  ut as defineTheme,
  ht as getActiveTheme,
  gt as onThemeChange,
  Vt as theme,
  ft as themeEngine,
  pt as typography,
  gr as useBdsTheme
};
