import { clsx as ie } from "clsx";
import { twMerge as ce } from "tailwind-merge";
import { jsxs as t, jsx as e, Fragment as U } from "react/jsx-runtime";
import { useEffect as R, useState as w, useMemo as H, createContext as be, useContext as me, useRef as xe } from "react";
import { X as D, ChevronDown as M, FileText as pe, CheckCircle2 as $, Clock as j, AlertTriangle as T, Check as A, ArrowUp as ge, ArrowDown as te, ArrowUpDown as ue, ChevronLeft as he, ChevronRight as re, ArrowRight as L, AlertCircle as ae, Filter as fe, ChevronUp as ke, SlidersHorizontal as Fe, RotateCcw as Ne, Search as I, Copy as _, Info as se, XCircle as ve, Minus as we, TrendingDown as Ce, TrendingUp as ye, Inbox as Ee, Calendar as Be, Server as Se, Cpu as O, HardDrive as Ae, ArrowUpRight as De, Terminal as G, Trash2 as Pe, Code2 as $e, ShieldCheck as Te, Sparkles as Le, ShieldAlert as Re, Activity as le, Shield as Me, Layers as de, Database as je, Command as Ie } from "lucide-react";
const _e = {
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
}, Oe = {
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
}, xt = {
  colors: _e,
  typography: Oe,
  radius: {
    default: "10px",
    pill: "20px",
    card: "10px"
  }
};
function v(...o) {
  return ce(ie(o));
}
const V = {
  primary: "bg-[#0066FF] hover:bg-[#0052CC] text-white shadow-sm border border-[#0052CC]/60 focus:ring-2 focus:ring-[#0066FF]/35",
  electric: "bg-[#00C2FF] hover:bg-[#00A8E0] text-[#060B18] font-bold shadow-sm border border-[#00C2FF]/80 focus:ring-2 focus:ring-[#00C2FF]/40",
  secondary: "bg-slate-900 hover:bg-slate-800 text-white dark:bg-[#111C3D] dark:hover:bg-[#1C284E] dark:text-slate-100 border border-slate-800 dark:border-[#263563]",
  outline: "border border-slate-300 dark:border-[#1C284E] hover:border-[#0066FF] dark:hover:border-[#00C2FF] hover:bg-slate-50 dark:hover:bg-[#111C3D] text-slate-700 dark:text-slate-200",
  ghost: "hover:bg-slate-100 dark:hover:bg-[#111C3D] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white",
  danger: "bg-rose-600 hover:bg-rose-500 text-white shadow-sm border border-rose-500/40 focus:ring-2 focus:ring-rose-500/30",
  pill: "bg-[#171717] hover:bg-[#2B1A07] text-white dark:bg-white dark:hover:bg-slate-200 dark:text-[#060B18] rounded-[20px] shadow-sm font-bold tracking-tight",
  marker: "bg-[#FF6F1E] hover:bg-[#CE500A] text-white shadow-sm border border-[#CE500A]/40 focus:ring-2 focus:ring-[#FF6F1E]/30"
}, Y = {
  sm: "px-2.5 py-1.5 text-xs gap-1.5",
  md: "px-4 py-2 text-xs gap-2",
  lg: "px-5 py-2.5 text-sm gap-2.5"
};
function pt({
  children: o,
  variant: d = "primary",
  size: s = "md",
  shape: l = "default",
  icon: n,
  loading: r = !1,
  disabled: c = !1,
  className: i = "",
  ...a
}) {
  return /* @__PURE__ */ t(
    "button",
    {
      disabled: c || r,
      className: v(
        "inline-flex items-center justify-center font-semibold transition-all duration-150 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none select-none",
        l === "pill" || d === "pill" ? "rounded-[20px]" : "rounded-[var(--bds-radius,10px)]",
        V[d] || V.primary,
        Y[s] || Y.md,
        i
      ),
      ...a,
      children: [
        r ? /* @__PURE__ */ e("span", { className: "w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" }) : n ? /* @__PURE__ */ e(n, { className: "w-4 h-4 shrink-0" }) : null,
        o
      ]
    }
  );
}
const K = {
  default: "bg-white dark:bg-[#0B132B] border-slate-200/90 dark:border-[#1C284E] shadow-bds-card",
  flat: "bg-slate-50/80 dark:bg-[#060B18]/80 border-slate-200/70 dark:border-[#1C284E]/70",
  raised: "bg-white dark:bg-[#111C3D] border-slate-200 dark:border-[#263563] shadow-md",
  bordered: "bg-transparent border-slate-300 dark:border-[#1C284E]",
  tactile: "bg-[#FFFFFF] dark:bg-[#0B132B] border-[#E2E8F0] dark:border-[#1C284E] shadow-[0_1px_3px_0_rgba(6,11,24,0.08),0_1px_2px_0_rgba(6,11,24,0.04)]"
}, Ge = {
  primary: "border-t-2 border-t-[#0066FF]",
  electric: "border-t-2 border-t-[#00C2FF]",
  marker: "border-t-2 border-t-[#FF6F1E]",
  success: "border-t-2 border-t-emerald-500",
  warning: "border-t-2 border-t-amber-500",
  danger: "border-t-2 border-t-rose-500"
};
function gt({
  children: o,
  variant: d = "default",
  topAccent: s,
  tag: l,
  hoverable: n = !1,
  title: r,
  subtitle: c,
  icon: i,
  badge: a,
  action: m,
  className: p = "",
  headerClassName: f = "",
  bodyClassName: u = "",
  ...b
}) {
  return /* @__PURE__ */ t(
    "div",
    {
      className: v(
        "rounded-[var(--bds-radius,10px)] border transition-all duration-200 overflow-hidden",
        K[d] || K.default,
        s && Ge[s],
        n && "hover:border-[#0066FF]/50 dark:hover:border-[#00C2FF]/50 hover:shadow-md hover:-translate-y-0.5 cursor-pointer",
        p
      ),
      ...b,
      children: [
        (r || i || a || m || l) && /* @__PURE__ */ t(
          "div",
          {
            className: v(
              "px-5 py-3.5 border-b border-slate-100 dark:border-[#1C284E] flex items-center justify-between gap-4 bg-slate-50/40 dark:bg-[#111C3D]/40",
              f
            ),
            children: [
              /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5 min-w-0", children: [
                i && /* @__PURE__ */ e("div", { className: "p-2 rounded-lg bg-[#0066FF]/10 dark:bg-[#0066FF]/20 text-[#0066FF] dark:text-[#00C2FF] shrink-0", children: /* @__PURE__ */ e(i, { className: "w-4 h-4" }) }),
                /* @__PURE__ */ t("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
                    l && /* @__PURE__ */ e("span", { className: "px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#060B18] border border-slate-200 dark:border-[#1C284E] font-mono text-[10px] font-bold text-[#0066FF] dark:text-[#00C2FF]", children: l }),
                    r && /* @__PURE__ */ e("h3", { className: "text-xs font-bold tracking-tight text-slate-900 dark:text-slate-100 truncate", children: r })
                  ] }),
                  c && /* @__PURE__ */ e("p", { className: "text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5", children: c })
                ] })
              ] }),
              /* @__PURE__ */ t("div", { className: "flex items-center gap-2 shrink-0", children: [
                a,
                m
              ] })
            ]
          }
        ),
        /* @__PURE__ */ e("div", { className: v("p-5", u), children: o })
      ]
    }
  );
}
const W = {
  brand: "bg-[#EFF6FF] text-[#0066FF] border-[#BFDBFE] dark:bg-[#0066FF]/15 dark:text-[#38BDF8] dark:border-[#0066FF]/35",
  forward: "bg-cyan-50 text-cyan-800 border-cyan-200 dark:bg-[#00C2FF]/15 dark:text-[#00C2FF] dark:border-[#00C2FF]/35",
  success: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-400 dark:border-emerald-800/70",
  warning: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-400 dark:border-amber-800/70",
  danger: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-400 dark:border-rose-800/70",
  neutral: "bg-slate-100 text-slate-700 border-slate-200 dark:bg-[#111C3D] dark:text-slate-300 dark:border-[#1C284E]",
  marker: "bg-[#FFF4ED] text-[#CE500A] border-[#FF6F1E]/30 dark:bg-[#FF6F1E]/15 dark:text-[#FF6F1E] dark:border-[#FF6F1E]/35"
}, q = {
  brand: "bg-[#0066FF] dark:bg-[#38BDF8]",
  forward: "bg-[#00C2FF]",
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  danger: "bg-rose-500",
  neutral: "bg-slate-400",
  marker: "bg-[#FF6F1E]"
};
function ut({
  children: o,
  variant: d = "brand",
  size: s = "sm",
  icon: l,
  dot: n = !1,
  className: r = "",
  ...c
}) {
  return /* @__PURE__ */ t(
    "span",
    {
      className: v(
        "inline-flex items-center font-semibold border rounded-md transition-colors select-none",
        s === "sm" ? "px-2 py-0.5 text-[10px] gap-1" : "px-2.5 py-1 text-xs gap-1.5",
        W[d] || W.brand,
        r
      ),
      ...c,
      children: [
        n && /* @__PURE__ */ e(
          "span",
          {
            className: v(
              "w-1.5 h-1.5 rounded-full shrink-0",
              q[d] || q.brand
            )
          }
        ),
        l && /* @__PURE__ */ e(l, { className: "w-3 h-3 shrink-0" }),
        o
      ]
    }
  );
}
function ht({
  label: o,
  helperText: d,
  error: s,
  icon: l,
  type: n = "text",
  placeholder: r,
  value: c,
  onChange: i,
  disabled: a = !1,
  className: m = "",
  ...p
}) {
  return /* @__PURE__ */ t("div", { className: "w-full space-y-1.5 text-xs", children: [
    o && /* @__PURE__ */ e("label", { className: "block font-semibold text-slate-700 dark:text-slate-300", children: o }),
    /* @__PURE__ */ t("div", { className: "relative flex items-center", children: [
      l && /* @__PURE__ */ e("div", { className: "absolute left-3.5 pointer-events-none text-slate-400 dark:text-slate-500", children: /* @__PURE__ */ e(l, { className: "w-4 h-4" }) }),
      /* @__PURE__ */ e(
        "input",
        {
          type: n,
          value: c,
          onChange: i,
          placeholder: r,
          disabled: a,
          className: v(
            "w-full rounded-[var(--bds-radius,10px)] py-2 text-xs font-medium outline-none transition",
            l ? "pl-9 pr-3.5" : "px-3.5",
            s ? "bg-rose-50 border border-rose-300 text-rose-900 dark:bg-rose-950/50 dark:border-rose-800 dark:text-rose-100" : "bg-white border border-slate-300 text-slate-900 placeholder-slate-400 focus:border-[#0066FF] focus:ring-2 focus:ring-[#0066FF]/15 dark:bg-[#060B18] dark:border-[#1C284E] dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-[#00C2FF]",
            a && "opacity-50 cursor-not-allowed",
            m
          ),
          ...p
        }
      )
    ] }),
    s ? /* @__PURE__ */ e("p", { className: "text-[11px] text-rose-600 dark:text-rose-400 font-medium", children: s }) : d ? /* @__PURE__ */ e("p", { className: "text-[11px] text-slate-500 dark:text-slate-400", children: d }) : null
  ] });
}
function ft({ checked: o = !1, onChange: d, label: s, description: l, disabled: n = !1 }) {
  return /* @__PURE__ */ t("label", { className: "flex items-start gap-3 cursor-pointer select-none", children: [
    /* @__PURE__ */ t("div", { className: "relative inline-flex items-center mt-0.5", children: [
      /* @__PURE__ */ e(
        "input",
        {
          type: "checkbox",
          checked: o,
          onChange: (r) => !n && d && d(r.target.checked),
          disabled: n,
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
function kt({
  label: o,
  value: d,
  min: s = 0,
  max: l = 100,
  step: n = 1,
  unit: r = "",
  onChange: c,
  disabled: i = !1
}) {
  return /* @__PURE__ */ t("div", { className: "w-full space-y-1.5 text-xs", children: [
    /* @__PURE__ */ t("div", { className: "flex justify-between items-center font-medium", children: [
      /* @__PURE__ */ e("span", { className: "text-slate-700 dark:text-slate-300 font-semibold", children: o }),
      /* @__PURE__ */ t("span", { className: "font-mono font-bold text-[#0066FF] dark:text-[#00C2FF] tabular-nums", children: [
        d,
        r
      ] })
    ] }),
    /* @__PURE__ */ e(
      "input",
      {
        type: "range",
        min: s,
        max: l,
        step: n,
        value: d,
        onChange: (a) => c && c(Number(a.target.value)),
        disabled: i,
        className: "w-full accent-[#0066FF] cursor-pointer disabled:opacity-50"
      }
    )
  ] });
}
function Ft({
  isOpen: o = !1,
  onClose: d,
  title: s = "Modal Dialog",
  children: l,
  footer: n,
  size: r = "md",
  // 'sm' | 'md' | 'lg' | 'xl'
  className: c = ""
}) {
  return R(() => {
    const a = (m) => {
      m.key === "Escape" && o && d && d();
    };
    return window.addEventListener("keydown", a), () => window.removeEventListener("keydown", a);
  }, [o, d]), o ? /* @__PURE__ */ e(
    "div",
    {
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": "bds-modal-title",
      className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#060B18]/75 backdrop-blur-sm animate-fadeIn",
      onClick: d,
      children: /* @__PURE__ */ t(
        "div",
        {
          className: v(
            "w-full bg-white dark:bg-[#0B132B] border border-slate-200 dark:border-[#1C284E] rounded-[var(--bds-radius,10px)] shadow-2xl overflow-hidden flex flex-col max-h-[90vh] transition-all border-t-2 border-t-[#0066FF]",
            {
              sm: "max-w-md",
              md: "max-w-lg",
              lg: "max-w-2xl",
              xl: "max-w-4xl"
            }[r],
            c
          ),
          onClick: (a) => a.stopPropagation(),
          children: [
            /* @__PURE__ */ t("div", { className: "px-5 py-4 border-b border-slate-100 dark:border-[#1C284E] flex items-center justify-between bg-slate-50/50 dark:bg-[#111C3D]/50", children: [
              /* @__PURE__ */ e("h3", { id: "bds-modal-title", className: "text-sm font-bold text-slate-900 dark:text-white tracking-tight", children: s }),
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: d,
                  "aria-label": "Close Dialog",
                  className: "p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-[#1C284E] text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition",
                  children: /* @__PURE__ */ e(D, { className: "w-4 h-4" })
                }
              )
            ] }),
            /* @__PURE__ */ e("div", { className: "p-5 overflow-y-auto text-xs leading-relaxed text-slate-700 dark:text-slate-300", children: l }),
            n && /* @__PURE__ */ e("div", { className: "px-5 py-3.5 border-t border-slate-100 dark:border-[#1C284E] bg-slate-50 dark:bg-[#060B18]/80 flex items-center justify-end gap-2", children: n })
          ]
        }
      )
    }
  ) : null;
}
function Nt({
  label: o,
  value: d,
  onChange: s,
  options: l = [],
  placeholder: n = "Select an option...",
  disabled: r = !1,
  className: c = ""
}) {
  return /* @__PURE__ */ t("div", { className: v("space-y-1.5", c), children: [
    o && /* @__PURE__ */ e("label", { className: "text-xs font-semibold text-slate-700 dark:text-slate-300 block", children: o }),
    /* @__PURE__ */ t("div", { className: "relative", children: [
      /* @__PURE__ */ t(
        "select",
        {
          value: d,
          onChange: (i) => s && s(i.target.value),
          disabled: r,
          className: "w-full appearance-none rounded-[var(--bds-radius,10px)] border border-slate-300 dark:border-[#1C284E] bg-white dark:bg-[#060B18] text-slate-800 dark:text-slate-100 text-xs px-3.5 py-2 pr-8 outline-none focus:border-[#0066FF] dark:focus:border-[#00C2FF] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition",
          children: [
            n && /* @__PURE__ */ e("option", { value: "", children: n }),
            l.map((i) => /* @__PURE__ */ e("option", { value: i.value || i, children: i.label || i }, i.value || i))
          ]
        }
      ),
      /* @__PURE__ */ e(M, { className: "w-4 h-4 text-slate-400 absolute right-2.5 top-2.5 pointer-events-none" })
    ] })
  ] });
}
function vt({
  title: o = "PO-2026-SAP-8892",
  subtitle: d = "Enterprise Cloud Infrastructure & AI GPU Cluster Supply Contract",
  status: s = { label: "Approved & Posted", variant: "success" },
  attributes: l = [
    { label: "Company Code", value: "1000 (Blueward HQ)" },
    { label: "Vendor", value: "104920 (NVIDIA Enterprise)" },
    { label: "Purchasing Group", value: "PG-01 (Cloud Infra)" },
    { label: "Created By", value: "J.H. Yoon (SAP Architect)" }
  ],
  kpis: n = [
    { label: "Net Order Value", value: "$1,420,000.00", change: "+12.4%", isPositive: !0 },
    { label: "Tax Amount (10%)", value: "$142,000.00", subtext: "Tax Code: V0" },
    { label: "Delivery Progress", value: "85.0%", subtext: "17 of 20 Nodes Delivered" }
  ],
  actions: r,
  className: c = ""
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
  return /* @__PURE__ */ t("div", { className: `rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] shadow-bds-card overflow-hidden border-t-2 border-t-[#0066FF] ${c}`, children: [
    /* @__PURE__ */ t("div", { className: "p-6 border-b border-slate-100 dark:border-[#1C284E] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4", children: [
      /* @__PURE__ */ t("div", { className: "flex items-start gap-4", children: [
        /* @__PURE__ */ e("div", { className: "w-12 h-12 rounded-xl bg-[#0066FF] text-white flex items-center justify-center shadow-sm shrink-0", children: /* @__PURE__ */ e(pe, { className: "w-6 h-6" }) }),
        /* @__PURE__ */ t("div", { className: "space-y-1", children: [
          /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center gap-2.5", children: [
            /* @__PURE__ */ e("h2", { className: "text-xl font-extrabold font-mono tracking-tight text-slate-900 dark:text-white tabular-nums", children: o }),
            s && /* @__PURE__ */ t("span", { className: `inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-bold border ${i(s.variant)}`, children: [
              s.variant === "success" && /* @__PURE__ */ e($, { className: "w-3.5 h-3.5" }),
              s.variant === "warning" && /* @__PURE__ */ e(j, { className: "w-3.5 h-3.5" }),
              s.variant === "error" && /* @__PURE__ */ e(T, { className: "w-3.5 h-3.5" }),
              s.label
            ] })
          ] }),
          /* @__PURE__ */ e("p", { className: "text-xs text-slate-500 dark:text-slate-400 font-medium", children: d })
        ] })
      ] }),
      r && /* @__PURE__ */ e("div", { className: "flex flex-wrap items-center gap-2", children: r })
    ] }),
    /* @__PURE__ */ t("div", { className: "p-6 bg-slate-50/50 dark:bg-[#060B18]/60 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center", children: [
      /* @__PURE__ */ e("div", { className: "lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4", children: l.map((a, m) => /* @__PURE__ */ t("div", { className: "space-y-1", children: [
        /* @__PURE__ */ e("span", { className: "text-[11px] font-semibold text-slate-400 dark:text-slate-500 block", children: a.label }),
        /* @__PURE__ */ e("span", { className: "text-xs font-bold text-slate-800 dark:text-slate-200 font-mono block truncate tabular-nums", children: a.value })
      ] }, m)) }),
      /* @__PURE__ */ e("div", { className: "lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-[#1C284E] lg:pl-6", children: n.map((a, m) => /* @__PURE__ */ t("div", { className: "space-y-0.5", children: [
        /* @__PURE__ */ e("span", { className: "text-[11px] font-semibold text-slate-400 dark:text-slate-500 block", children: a.label }),
        /* @__PURE__ */ e("div", { className: "text-base font-extrabold font-mono text-[#0066FF] dark:text-[#00C2FF] tracking-tight tabular-nums", children: a.value }),
        a.change && /* @__PURE__ */ t("span", { className: `text-[10px] font-bold font-mono tabular-nums ${a.isPositive ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`, children: [
          a.change,
          " vs Budget"
        ] }),
        a.subtext && /* @__PURE__ */ e("span", { className: "text-[10px] text-slate-400 block font-mono", children: a.subtext })
      ] }, m)) })
    ] })
  ] });
}
const Ue = /* @__PURE__ */ new Set([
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
]), He = /* @__PURE__ */ new Set([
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
]), Ve = /* @__PURE__ */ new Set([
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
function Ye(o) {
  const d = String(o || "").trim().toLowerCase();
  return Ue.has(d) ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70" : He.has(d) ? "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/70" : Ve.has(d) ? "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/70" : "bg-[#EFF6FF] text-[#0066FF] border-[#BFDBFE] dark:bg-[#0066FF]/15 dark:text-[#00C2FF] dark:border-[#0066FF]/35";
}
function wt({
  columns: o = [],
  data: d = [],
  selectable: s = !0,
  pageSize: l = 5,
  onRowClick: n,
  onSelectionChange: r,
  onSelectRow: c,
  className: i = ""
}) {
  const [a, m] = w({ key: null, direction: null }), [p, f] = w([]), [u, b] = w(1), h = (g) => {
    f(g), r && r(g), c && c(g);
  }, x = (g, C) => {
    if (C === !1) return;
    let F = "asc";
    a.key === g && a.direction === "asc" ? F = "desc" : a.key === g && a.direction === "desc" && (F = null), m({ key: F ? g : null, direction: F });
  }, k = H(() => !a.key || !a.direction ? d : [...d].sort((g, C) => {
    const F = g[a.key], P = C[a.key];
    return F < P ? a.direction === "asc" ? -1 : 1 : F > P ? a.direction === "asc" ? 1 : -1 : 0;
  }), [d, a]), E = Math.max(1, Math.ceil(k.length / l)), B = H(() => {
    const g = (u - 1) * l;
    return k.slice(g, g + l);
  }, [k, u, l]), N = B.length > 0 && B.every((g) => p.includes(g.id)), y = () => {
    if (N) {
      const g = p.filter((C) => !B.some((F) => F.id === C));
      h(g);
    } else {
      const g = Array.from(/* @__PURE__ */ new Set([...p, ...B.map((C) => C.id)]));
      h(g);
    }
  }, S = (g, C) => {
    C.stopPropagation();
    const F = p.includes(g) ? p.filter((P) => P !== g) : [...p, g];
    h(F);
  };
  return /* @__PURE__ */ t("div", { className: `rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] overflow-hidden shadow-bds-card ${i}`, children: [
    /* @__PURE__ */ t("div", { className: "px-5 py-3 border-b border-slate-200 dark:border-[#1C284E] flex items-center justify-between bg-slate-50/60 dark:bg-[#111C3D]/50 text-xs", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ t("span", { className: "font-bold text-slate-700 dark:text-slate-200", children: [
          "Total Records (",
          k.length,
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
            onClick: y,
            "aria-label": "Select all rows",
            className: `w-4 h-4 rounded flex items-center justify-center border transition ${N ? "bg-[#0066FF] border-[#0066FF] text-white" : "border-slate-300 dark:border-[#263563] bg-white dark:bg-[#0B132B]"}`,
            children: N && /* @__PURE__ */ e(A, { className: "w-3 h-3 stroke-[3]" })
          }
        ) }),
        o.map((g) => {
          const C = a.key === g.key;
          return /* @__PURE__ */ e(
            "th",
            {
              onClick: () => x(g.key, g.sortable),
              className: `py-3 px-4 select-none ${g.sortable !== !1 ? "cursor-pointer hover:text-slate-900 dark:hover:text-white" : ""} ${g.align === "right" ? "text-right" : g.align === "center" ? "text-center" : "text-left"}`,
              style: { width: g.width },
              children: /* @__PURE__ */ t("div", { className: `inline-flex items-center gap-1.5 ${g.align === "right" ? "justify-end" : ""}`, children: [
                /* @__PURE__ */ e("span", { children: g.label || g.title }),
                g.sortable !== !1 && /* @__PURE__ */ e("span", { className: "text-slate-400", children: C && a.direction === "asc" ? /* @__PURE__ */ e(ge, { className: "w-3.5 h-3.5 text-[#0066FF] dark:text-[#00C2FF]" }) : C && a.direction === "desc" ? /* @__PURE__ */ e(te, { className: "w-3.5 h-3.5 text-[#0066FF] dark:text-[#00C2FF]" }) : /* @__PURE__ */ e(ue, { className: "w-3 h-3 opacity-40" }) })
              ] })
            },
            g.key
          );
        })
      ] }) }),
      /* @__PURE__ */ e("tbody", { className: "divide-y divide-slate-200/60 dark:divide-[#1C284E]/70", children: B.map((g) => {
        const C = p.includes(g.id);
        return /* @__PURE__ */ t(
          "tr",
          {
            onClick: () => n && n(g),
            className: `transition ${C ? "bg-[#EFF6FF]/60 dark:bg-[#0066FF]/15" : "hover:bg-slate-50 dark:hover:bg-[#111C3D]/60"} ${n ? "cursor-pointer" : ""}`,
            children: [
              s && /* @__PURE__ */ e("td", { className: "py-3 px-4 text-center", children: /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: (F) => S(g.id, F),
                  "aria-label": `Select row ${g.id}`,
                  className: `w-4 h-4 rounded flex items-center justify-center border transition ${C ? "bg-[#0066FF] border-[#0066FF] text-white" : "border-slate-300 dark:border-[#263563] bg-white dark:bg-[#060B18]"}`,
                  children: C && /* @__PURE__ */ e(A, { className: "w-3 h-3 stroke-[3]" })
                }
              ) }),
              o.map((F) => /* @__PURE__ */ e(
                "td",
                {
                  className: `py-3 px-4 ${F.mono || F.align === "right" ? "font-mono text-[11px] tabular-nums" : "font-sans"} ${F.align === "right" ? "text-right font-semibold" : F.align === "center" ? "text-center" : "text-left"} text-slate-700 dark:text-slate-200`,
                  children: typeof F.render == "function" ? F.render(g[F.key], g) : F.key === "status" ? /* @__PURE__ */ e("span", { className: `inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold border ${Ye(g[F.key])}`, children: g[F.key] }) : g[F.key]
                },
                F.key
              ))
            ]
          },
          g.id
        );
      }) })
    ] }) }),
    /* @__PURE__ */ t("div", { className: "px-5 py-3 border-t border-slate-200 dark:border-[#1C284E] flex items-center justify-between text-xs bg-slate-50/40 dark:bg-[#060B18]/60", children: [
      /* @__PURE__ */ t("span", { className: "text-slate-500 dark:text-slate-400 font-mono text-[11px] tabular-nums", children: [
        "Page ",
        u,
        " of ",
        E
      ] }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: u === 1,
            onClick: () => b((g) => Math.max(1, g - 1)),
            className: "p-1.5 rounded-lg border border-slate-200 dark:border-[#1C284E] hover:bg-slate-100 dark:hover:bg-[#111C3D] disabled:opacity-40 transition",
            children: /* @__PURE__ */ e(he, { className: "w-4 h-4" })
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            type: "button",
            disabled: u === E,
            onClick: () => b((g) => Math.min(E, g + 1)),
            className: "p-1.5 rounded-lg border border-slate-200 dark:border-[#1C284E] hover:bg-slate-100 dark:hover:bg-[#111C3D] disabled:opacity-40 transition",
            children: /* @__PURE__ */ e(re, { className: "w-4 h-4" })
          }
        )
      ] })
    ] })
  ] });
}
function Ct({
  steps: o = [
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
  className: d = ""
}) {
  const s = (l) => {
    switch (l) {
      case "completed":
        return {
          circle: "bg-emerald-600 text-white border-emerald-600 shadow-sm",
          card: "border-emerald-200/80 dark:border-emerald-900/60 bg-emerald-50/20 dark:bg-emerald-950/20",
          icon: /* @__PURE__ */ e(A, { className: "w-3.5 h-3.5 stroke-[3]" })
        };
      case "current":
      case "in_progress":
        return {
          circle: "bg-[#0066FF] text-white border-[#0066FF] ring-4 ring-[#0066FF]/15 dark:ring-[#00C2FF]/20",
          card: "border-[#0066FF]/50 dark:border-[#00C2FF]/50 bg-[#EFF6FF]/40 dark:bg-[#0066FF]/10 shadow-sm",
          icon: /* @__PURE__ */ e(j, { className: "w-3.5 h-3.5" })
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
  return /* @__PURE__ */ t("div", { className: `p-5 rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] shadow-bds-card ${d}`, children: [
    /* @__PURE__ */ t("div", { className: "flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-[#1C284E]", children: [
      /* @__PURE__ */ e("h3", { className: "text-xs font-bold tracking-tight text-slate-900 dark:text-slate-100", children: "SAP Document Flow & Process Lineage (전표 흐름도)" }),
      /* @__PURE__ */ e("span", { className: "text-[11px] font-mono text-[#0066FF] dark:text-[#00C2FF] font-semibold", children: "End-to-End Traceability" })
    ] }),
    /* @__PURE__ */ e("div", { className: "grid grid-cols-1 md:grid-cols-4 gap-4", children: o.map((l, n) => {
      const r = s(l.status);
      return /* @__PURE__ */ e("div", { className: "relative flex flex-col", children: /* @__PURE__ */ t("div", { className: `p-4 rounded-xl border transition flex-1 flex flex-col justify-between gap-3 ${r.card}`, children: [
        /* @__PURE__ */ t("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ e("div", { className: `w-7 h-7 rounded-full border flex items-center justify-center ${r.circle}`, children: r.icon }),
          n < o.length - 1 && /* @__PURE__ */ e(L, { className: "w-4 h-4 text-slate-300 dark:text-slate-600 hidden md:block" })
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
const Ke = [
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
function yt({
  title: o = "Standard SAP S/4HANA View (Default)",
  fields: d = Ke,
  initialValues: s,
  onSearch: l,
  onReset: n,
  className: r = ""
}) {
  const c = () => {
    const b = {};
    return d.forEach((h) => {
      b[h.key] = (s == null ? void 0 : s[h.key]) !== void 0 ? s[h.key] : h.defaultValue ?? "";
    }), b;
  }, [i, a] = w(!0), [m, p] = w(c), f = (b, h) => {
    p((x) => ({ ...x, [b]: h }));
  }, u = () => {
    const b = c();
    p(b), n && n(b);
  };
  return /* @__PURE__ */ t("div", { className: `rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] shadow-bds-card overflow-hidden ${r}`, children: [
    /* @__PURE__ */ t("div", { className: "px-5 py-3 border-b border-slate-100 dark:border-[#1C284E] flex items-center justify-between bg-slate-50/50 dark:bg-[#111C3D]/50", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200", children: [
        /* @__PURE__ */ e(fe, { className: "w-4 h-4 text-[#0066FF] dark:text-[#00C2FF]" }),
        /* @__PURE__ */ t("span", { children: [
          "Smart Filter Bar — ",
          o
        ] }),
        /* @__PURE__ */ t("span", { className: "px-2 py-0.5 rounded bg-[#EFF6FF] dark:bg-[#0066FF]/20 text-[#0066FF] dark:text-[#00C2FF] font-mono text-[10px] tabular-nums", children: [
          d.length,
          " Active Filters"
        ] })
      ] }),
      /* @__PURE__ */ e("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ e(
        "button",
        {
          type: "button",
          onClick: () => a(!i),
          className: "text-xs text-slate-500 hover:text-slate-900 dark:hover:text-white flex items-center gap-1 font-medium px-2 py-1 rounded-lg hover:bg-slate-100 dark:hover:bg-[#1C284E] transition",
          children: i ? /* @__PURE__ */ t(U, { children: [
            /* @__PURE__ */ e("span", { children: "Hide Filters" }),
            /* @__PURE__ */ e(ke, { className: "w-3.5 h-3.5" })
          ] }) : /* @__PURE__ */ t(U, { children: [
            /* @__PURE__ */ e("span", { children: "Show Filters" }),
            /* @__PURE__ */ e(M, { className: "w-3.5 h-3.5" })
          ] })
        }
      ) })
    ] }),
    i && /* @__PURE__ */ t("div", { className: "p-5 space-y-4", children: [
      /* @__PURE__ */ e("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 text-xs", children: d.map((b) => /* @__PURE__ */ t("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ e("label", { className: "text-[11px] font-semibold text-slate-500 dark:text-slate-400 block truncate", children: b.label }),
        b.type === "select" ? /* @__PURE__ */ e(
          "select",
          {
            value: m[b.key] ?? "",
            onChange: (h) => f(b.key, h.target.value),
            className: "w-full rounded-lg border border-slate-300 dark:border-[#1C284E] bg-slate-50 dark:bg-[#060B18] px-3 py-2 font-mono text-xs text-slate-900 dark:text-slate-100 focus:border-[#0066FF] dark:focus:border-[#00C2FF] outline-none",
            children: (b.options || []).map((h) => /* @__PURE__ */ e("option", { value: h.value ?? h, children: h.label ?? h }, h.value ?? h))
          }
        ) : /* @__PURE__ */ t("div", { className: "relative", children: [
          /* @__PURE__ */ e(
            "input",
            {
              type: "text",
              value: m[b.key] ?? "",
              placeholder: b.placeholder || "",
              onChange: (h) => f(b.key, h.target.value),
              className: "w-full rounded-lg border border-slate-300 dark:border-[#1C284E] bg-slate-50 dark:bg-[#060B18] px-3 py-2 font-mono text-xs text-slate-900 dark:text-slate-100 focus:border-[#0066FF] dark:focus:border-[#00C2FF] outline-none tabular-nums"
            }
          ),
          b.badge && /* @__PURE__ */ e("span", { className: "absolute right-2.5 top-2 text-[10px] text-slate-400 font-mono", children: b.badge })
        ] })
      ] }, b.key)) }),
      /* @__PURE__ */ t("div", { className: "pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 dark:border-[#1C284E]", children: [
        /* @__PURE__ */ t("div", { className: "flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400", children: [
          /* @__PURE__ */ e(Fe, { className: "w-3.5 h-3.5 text-[#0066FF] dark:text-[#00C2FF]" }),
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
                /* @__PURE__ */ e(Ne, { className: "w-3.5 h-3.5" }),
                "Reset"
              ]
            }
          ),
          /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: () => l && l(m),
              className: "px-5 py-2 rounded-lg bg-[#0066FF] hover:bg-[#0052CC] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition",
              children: [
                /* @__PURE__ */ e(I, { className: "w-3.5 h-3.5" }),
                "Go (조회 실행)"
              ]
            }
          )
        ] })
      ] })
    ] })
  ] });
}
function Et({
  label: o = "G/L Account (F4 Lookup)",
  value: d = "0050002000",
  onChange: s,
  options: l = [
    { code: "0050002000", name: "Cloud GPU Compute Expense", category: "OPEX / R&D", company: "1000" },
    { code: "0040001100", name: "Enterprise SaaS Subscription Revenue", category: "Revenue", company: "1000" },
    { code: "0021001050", name: "Accounts Payable - Domestic Vendors", category: "Liability", company: "1000" },
    { code: "0011100500", name: "Cash & Equivalents (KRW)", category: "Asset", company: "1000" },
    { code: "0062004500", name: "AI Model Training & API Token Cost", category: "COGS", company: "2000" }
  ]
}) {
  const [n, r] = w(!1), [c, i] = w(""), [a, m] = w(d), p = l.find((b) => b.code === a) || l[0], f = l.filter(
    (b) => b.code.toLowerCase().includes(c.toLowerCase()) || b.name.toLowerCase().includes(c.toLowerCase()) || b.category.toLowerCase().includes(c.toLowerCase())
  ), u = (b) => {
    m(b.code), s && s(b.code, b), r(!1);
  };
  return /* @__PURE__ */ t("div", { className: "space-y-1.5 text-xs", children: [
    o && /* @__PURE__ */ e("label", { className: "text-xs font-semibold text-slate-700 dark:text-slate-300 block", children: o }),
    /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ t("div", { className: "relative flex-1", children: [
        /* @__PURE__ */ e(
          "input",
          {
            type: "text",
            value: a,
            onChange: (b) => m(b.target.value),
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
              /* @__PURE__ */ e(_, { className: "w-3 h-3" }),
              "F4"
            ]
          }
        )
      ] }),
      p && /* @__PURE__ */ e("span", { className: "text-xs text-slate-500 dark:text-slate-400 truncate max-w-[220px] font-medium", children: p.name })
    ] }),
    n && /* @__PURE__ */ e("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#060B18]/75 backdrop-blur-sm", children: /* @__PURE__ */ t("div", { className: "w-full max-w-xl rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] shadow-2xl overflow-hidden border-t-2 border-t-[#0066FF]", children: [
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
            children: /* @__PURE__ */ e(D, { className: "w-4 h-4" })
          }
        )
      ] }),
      /* @__PURE__ */ e("div", { className: "p-4 border-b border-slate-100 dark:border-[#1C284E]", children: /* @__PURE__ */ t("div", { className: "relative", children: [
        /* @__PURE__ */ e(I, { className: "w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" }),
        /* @__PURE__ */ e(
          "input",
          {
            type: "text",
            placeholder: "Search by G/L Code, Description, or Account Group...",
            value: c,
            onChange: (b) => i(b.target.value),
            className: "w-full rounded-lg border border-slate-300 dark:border-[#1C284E] bg-slate-50 dark:bg-[#060B18] pl-9 pr-4 py-2 text-xs text-slate-900 dark:text-slate-100 outline-none focus:border-[#0066FF]"
          }
        )
      ] }) }),
      /* @__PURE__ */ e("div", { className: "max-h-64 overflow-y-auto divide-y divide-slate-100 dark:divide-[#1C284E]", children: f.map((b) => {
        const h = b.code === a;
        return /* @__PURE__ */ t(
          "button",
          {
            type: "button",
            onClick: () => u(b),
            className: `w-full p-3.5 text-left flex items-center justify-between hover:bg-[#EFF6FF]/60 dark:hover:bg-[#111C3D] transition ${h ? "bg-[#EFF6FF] dark:bg-[#0066FF]/20" : ""}`,
            children: [
              /* @__PURE__ */ t("div", { className: "space-y-0.5", children: [
                /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ e("span", { className: "font-mono font-bold text-[#0066FF] dark:text-[#00C2FF] tabular-nums", children: b.code }),
                  /* @__PURE__ */ e("span", { className: "px-2 py-0.5 rounded bg-slate-100 dark:bg-[#060B18] border border-slate-200 dark:border-[#1C284E] text-[10px] font-mono text-slate-600 dark:text-slate-300", children: b.category })
                ] }),
                /* @__PURE__ */ e("p", { className: "text-xs font-semibold text-slate-800 dark:text-slate-200", children: b.name })
              ] }),
              /* @__PURE__ */ t("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ t("span", { className: "font-mono text-[11px] text-slate-400", children: [
                  "CoCode: ",
                  b.company
                ] }),
                h && /* @__PURE__ */ e(A, { className: "w-4 h-4 text-[#0066FF] dark:text-[#00C2FF]" })
              ] })
            ]
          },
          b.code
        );
      }) })
    ] }) })
  ] });
}
function Bt({
  type: o = "info",
  // 'info' | 'success' | 'warning' | 'error'
  title: d,
  children: s = "SAP S/4HANA Cloud synchronized 4,200 transaction records successfully.",
  onClose: l,
  actionButton: n,
  className: r = ""
}) {
  const i = ((a) => {
    switch (a) {
      case "success":
        return {
          wrapper: "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-800/80 text-emerald-900 dark:text-emerald-200 border-l-4 border-l-emerald-500",
          icon: /* @__PURE__ */ e($, { className: "w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" })
        };
      case "warning":
        return {
          wrapper: "bg-amber-50 dark:bg-amber-950/60 border-amber-300 dark:border-amber-800/80 text-amber-900 dark:text-amber-200 border-l-4 border-l-amber-500",
          icon: /* @__PURE__ */ e(T, { className: "w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" })
        };
      case "error":
        return {
          wrapper: "bg-rose-50 dark:bg-rose-950/60 border-rose-300 dark:border-rose-800/80 text-rose-900 dark:text-rose-200 border-l-4 border-l-rose-500",
          icon: /* @__PURE__ */ e(ve, { className: "w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" })
        };
      default:
        return {
          wrapper: "bg-[#EFF6FF] dark:bg-[#0B132B] border-[#BFDBFE] dark:border-[#1C284E] text-slate-900 dark:text-slate-100 border-l-4 border-l-[#0066FF]",
          icon: /* @__PURE__ */ e(se, { className: "w-4 h-4 text-[#0066FF] dark:text-[#00C2FF] shrink-0 mt-0.5" })
        };
    }
  })(o);
  return /* @__PURE__ */ t("div", { className: `p-3.5 rounded-[var(--bds-radius,10px)] border flex items-start justify-between gap-3 text-xs ${i.wrapper} ${r}`, children: [
    /* @__PURE__ */ t("div", { className: "flex items-start gap-2.5 flex-1", children: [
      i.icon,
      /* @__PURE__ */ t("div", { children: [
        d && /* @__PURE__ */ e("h5", { className: "font-bold text-xs mb-0.5", children: d }),
        /* @__PURE__ */ e("div", { className: "font-medium text-[11px] leading-relaxed", children: s })
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "flex items-center gap-2 shrink-0", children: [
      n,
      l && /* @__PURE__ */ e("button", { type: "button", onClick: l, className: "p-1 rounded-lg opacity-60 hover:opacity-100 transition", children: /* @__PURE__ */ e(D, { className: "w-3.5 h-3.5" }) })
    ] })
  ] });
}
function St({
  title: o = "Total Revenue",
  value: d = "$42,890",
  change: s = "+12.5%",
  changeType: l = "increase",
  // 'increase' | 'decrease' | 'neutral'
  changePeriod: n = "vs last month",
  icon: r,
  iconColor: c = "blue",
  // 'blue' | 'cyan' | 'emerald' | 'amber' | 'rose' | 'marker'
  progress: i,
  sparklineData: a = [],
  className: m = ""
}) {
  const p = (b) => {
    switch (b) {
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
  }, u = ((b) => {
    switch (b) {
      case "increase":
        return {
          cls: "text-emerald-700 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-200/70 dark:border-emerald-800/60",
          icon: /* @__PURE__ */ e(ye, { className: "w-3 h-3" })
        };
      case "decrease":
        return {
          cls: "text-rose-700 bg-rose-50 dark:bg-rose-950/60 dark:text-rose-400 border border-rose-200/70 dark:border-rose-800/60",
          icon: /* @__PURE__ */ e(Ce, { className: "w-3 h-3" })
        };
      default:
        return {
          cls: "text-slate-600 bg-slate-100 dark:bg-[#111C3D] dark:text-slate-400 border border-slate-200 dark:border-[#1C284E]",
          icon: /* @__PURE__ */ e(we, { className: "w-3 h-3" })
        };
    }
  })(l);
  return /* @__PURE__ */ t("div", { className: `p-5 rounded-[var(--bds-radius,10px)] border bg-white dark:bg-[#0B132B] border-slate-200 dark:border-[#1C284E] shadow-bds-card hover:border-[#0066FF]/40 dark:hover:border-[#00C2FF]/40 transition-all flex flex-col justify-between ${m}`, children: [
    /* @__PURE__ */ t("div", { className: "flex items-start justify-between gap-3", children: [
      /* @__PURE__ */ t("div", { children: [
        /* @__PURE__ */ e("span", { className: "text-xs font-semibold text-slate-500 dark:text-slate-400 block", children: o }),
        /* @__PURE__ */ e("h4", { className: "text-2xl font-extrabold font-mono text-slate-900 dark:text-white mt-1.5 tracking-tight tabular-nums", children: d })
      ] }),
      r && /* @__PURE__ */ e("div", { className: `p-2.5 rounded-lg border shrink-0 ${p(c)}`, children: /* @__PURE__ */ e(r, { className: "w-4 h-4" }) })
    ] }),
    a.length > 0 && /* @__PURE__ */ e("div", { className: "flex items-end gap-1 h-9 mt-4 pt-2", children: a.map((b, h) => {
      const x = Math.max(...a, 1), k = Math.max(15, Math.round(b / x * 100));
      return /* @__PURE__ */ e(
        "div",
        {
          className: "flex-1 rounded-t bg-[#0066FF]/20 dark:bg-[#00C2FF]/20 hover:bg-[#0066FF] dark:hover:bg-[#00C2FF] transition-all",
          style: { height: `${k}%` },
          title: `${b}`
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
      /* @__PURE__ */ e("span", { className: "text-[11px] text-slate-400 font-medium", children: n })
    ] })
  ] });
}
function At({
  value: o = 65,
  max: d = 100,
  label: s,
  showValue: l = !0,
  size: n = "md",
  // 'sm' | 'md' | 'lg'
  variant: r = "primary",
  // 'primary' | 'success' | 'warning' | 'danger' | 'gradient'
  animated: c = !1,
  className: i = ""
}) {
  const a = Math.min(100, Math.max(0, Math.round(o / d * 100))), m = {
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
    /* @__PURE__ */ e("div", { className: `w-full bg-slate-100 dark:bg-[#060B18] border border-slate-200/60 dark:border-[#1C284E] rounded-full overflow-hidden ${m[n]}`, children: /* @__PURE__ */ e(
      "div",
      {
        className: `h-full rounded-full transition-all duration-500 ${p[r] || p.primary} ${c ? "animate-pulse" : ""}`,
        style: { width: `${a}%` }
      }
    ) })
  ] });
}
function Dt({
  title: o = "System Activity & Audit Stream",
  items: d = [
    { id: 1, user: "Admin (System)", action: "Automated nightly database backup completed", time: "5m ago", type: "success" },
    { id: 2, user: "Sarah Jenkins", action: "Approved purchase invoice #INV-2026-901", time: "24m ago", type: "info" },
    { id: 3, user: "AI Sentinel", action: "High memory spike detected on Node-04", time: "1h ago", type: "warning" },
    { id: 4, user: "Michael Chang", action: "Deployed release v2.0.0 to Production", time: "3h ago", type: "info" }
  ],
  maxHeight: s = "360px",
  className: l = ""
}) {
  const n = (r) => {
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
      /* @__PURE__ */ e("h3", { className: "text-xs font-bold tracking-tight text-slate-900 dark:text-slate-100", children: o }),
      /* @__PURE__ */ e("span", { className: "text-[10px] font-mono text-[#0066FF] dark:text-[#00C2FF] font-semibold", children: "LIVE TELEMETRY" })
    ] }),
    /* @__PURE__ */ e("div", { className: "overflow-y-auto space-y-4 pr-1", style: { maxHeight: s }, children: d.map((r) => /* @__PURE__ */ t("div", { className: "flex items-start gap-3 group", children: [
      /* @__PURE__ */ e("span", { className: `w-2 h-2 rounded-full mt-1.5 shrink-0 ${n(r.type)}` }),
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
function Pt({
  tabs: o = [
    { id: "overview", label: "Overview", count: null },
    { id: "analytics", label: "Analytics", count: "12" },
    { id: "reports", label: "Reports", count: null },
    { id: "settings", label: "Settings", count: null }
  ],
  activeTab: d,
  onChange: s,
  variant: l = "pills",
  // 'pills' | 'underline' | 'boxed'
  className: n = ""
}) {
  return l === "underline" ? /* @__PURE__ */ e("div", { className: `flex items-center gap-6 border-b border-slate-200 dark:border-[#1C284E] ${n}`, children: o.map((r) => {
    const c = d === r.id;
    return /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        onClick: () => s && s(r.id),
        className: `pb-3 text-xs font-bold transition-all relative flex items-center gap-2 ${c ? "text-[#0066FF] dark:text-[#00C2FF]" : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"}`,
        children: [
          /* @__PURE__ */ e("span", { children: r.label }),
          r.count !== null && r.count !== void 0 && /* @__PURE__ */ e("span", { className: `px-1.5 py-0.5 rounded text-[10px] font-mono tabular-nums ${c ? "bg-[#EFF6FF] text-[#0066FF] dark:bg-[#0066FF]/20 dark:text-[#00C2FF]" : "bg-slate-100 text-slate-500 dark:bg-[#111C3D] dark:text-slate-400"}`, children: r.count }),
          c && /* @__PURE__ */ e("span", { className: "absolute bottom-0 left-0 right-0 h-0.5 bg-[#0066FF] dark:bg-[#00C2FF]" })
        ]
      },
      r.id
    );
  }) }) : /* @__PURE__ */ e("div", { className: `inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-[#060B18] rounded-[var(--bds-radius,10px)] border border-slate-200/80 dark:border-[#1C284E] ${n}`, children: o.map((r) => {
    const c = d === r.id;
    return /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        onClick: () => s && s(r.id),
        className: `px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${c ? "bg-white dark:bg-[#111C3D] text-[#0066FF] dark:text-[#00C2FF] shadow-sm border border-slate-200/60 dark:border-[#263563]" : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"}`,
        children: [
          /* @__PURE__ */ e("span", { children: r.label }),
          r.count !== null && r.count !== void 0 && /* @__PURE__ */ e("span", { className: "px-1.5 py-0.5 rounded text-[10px] font-mono tabular-nums bg-[#EFF6FF] text-[#0066FF] dark:bg-[#0066FF]/20 dark:text-[#00C2FF]", children: r.count })
        ]
      },
      r.id
    );
  }) });
}
function We({
  name: o = "Sarah Jenkins",
  src: d,
  size: s = "md",
  // 'sm' | 'md' | 'lg' | 'xl'
  status: l,
  // 'online' | 'offline' | 'busy' | 'away'
  className: n = ""
}) {
  const r = {
    sm: "w-7 h-7 text-[10px]",
    md: "w-9 h-9 text-xs",
    lg: "w-11 h-11 text-sm",
    xl: "w-14 h-14 text-base font-bold"
  }, c = (a) => {
    if (!a) return "BW";
    const m = a.split(" ");
    return m.length >= 2 ? `${m[0][0]}${m[1][0]}`.toUpperCase() : a.slice(0, 2).toUpperCase();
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
  return /* @__PURE__ */ t("div", { className: `relative inline-flex items-center justify-center shrink-0 ${n}`, children: [
    d ? /* @__PURE__ */ e(
      "img",
      {
        src: d,
        alt: o,
        className: `rounded-full object-cover border border-slate-200 dark:border-[#1C284E] ${r[s]}`
      }
    ) : /* @__PURE__ */ e("div", { className: `rounded-full bg-[#0066FF] dark:bg-[#111C3D] border border-[#0052CC] dark:border-[#00C2FF]/40 text-white dark:text-[#00C2FF] font-mono font-bold flex items-center justify-center shadow-sm ${r[s]}`, children: c(o) }),
    l && /* @__PURE__ */ e("span", { className: `absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full ${i(l)}` })
  ] });
}
function $t({ avatars: o = [], max: d = 4, size: s = "md", className: l = "" }) {
  const n = o.slice(0, d), r = o.length - d;
  return /* @__PURE__ */ t("div", { className: `flex items-center -space-x-2 overflow-hidden ${l}`, children: [
    n.map((c, i) => /* @__PURE__ */ e(We, { ...c, size: s, className: "ring-2 ring-white dark:ring-[#0B132B]" }, i)),
    r > 0 && /* @__PURE__ */ t("div", { className: "w-9 h-9 rounded-full bg-slate-100 dark:bg-[#111C3D] border border-slate-200 dark:border-[#1C284E] text-slate-600 dark:text-slate-300 font-mono text-xs font-bold flex items-center justify-center ring-2 ring-white dark:ring-[#0B132B] shadow-sm tabular-nums", children: [
      "+",
      r
    ] })
  ] });
}
function Tt({
  title: o = "No Records Found",
  description: d = "No telemetry or ERP transaction records match the active filter criteria.",
  icon: s = Ee,
  action: l,
  className: n = ""
}) {
  return /* @__PURE__ */ t("div", { className: `p-10 rounded-[var(--bds-radius,10px)] border border-dashed border-slate-200 dark:border-[#1C284E] bg-slate-50/50 dark:bg-[#060B18]/60 text-center flex flex-col items-center justify-center space-y-3 ${n}`, children: [
    /* @__PURE__ */ e("div", { className: "w-11 h-11 rounded-xl bg-slate-100 dark:bg-[#111C3D] border border-slate-200/80 dark:border-[#1C284E] text-[#0066FF] dark:text-[#00C2FF] flex items-center justify-center", children: /* @__PURE__ */ e(s, { className: "w-5 h-5" }) }),
    /* @__PURE__ */ t("div", { className: "max-w-sm", children: [
      /* @__PURE__ */ e("h4", { className: "text-sm font-bold text-slate-800 dark:text-slate-200 tracking-tight", children: o }),
      /* @__PURE__ */ e("p", { className: "text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed", children: d })
    ] }),
    l && /* @__PURE__ */ e("div", { className: "pt-2", children: l })
  ] });
}
function Lt({
  startDate: o = "2026-09-01",
  endDate: d = "2026-09-30",
  onChange: s,
  presets: l = [
    { label: "Today (오늘)", range: ["2026-09-02", "2026-09-02"] },
    { label: "Yesterday (어제)", range: ["2026-09-01", "2026-09-01"] },
    { label: "Last 7 Days (최근 7일)", range: ["2026-08-26", "2026-09-02"] },
    { label: "Month to Date (당월)", range: ["2026-09-01", "2026-09-30"] },
    { label: "Q3 Fiscal Period (3분기)", range: ["2026-07-01", "2026-09-30"] },
    { label: "Year to Date (연간 누적)", range: ["2026-01-01", "2026-09-02"] }
  ],
  className: n = ""
}) {
  const [r, c] = w(!1), [i, a] = w("Month to Date (당월)"), [m, p] = w(o), [f, u] = w(d), b = (x) => {
    a(x.label), p(x.range[0]), u(x.range[1]), s && s(x.range[0], x.range[1]), c(!1);
  }, h = () => {
    a("Custom Range"), s && s(m, f), c(!1);
  };
  return /* @__PURE__ */ t("div", { className: v("relative inline-block text-xs", n), children: [
    /* @__PURE__ */ t(
      "button",
      {
        type: "button",
        onClick: () => c(!r),
        "aria-haspopup": "dialog",
        "aria-expanded": r,
        className: "flex items-center gap-2 px-3.5 py-2 rounded-[var(--bds-radius,10px)] border border-slate-300 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] text-slate-800 dark:text-slate-100 hover:border-[#0066FF] dark:hover:border-[#00C2FF] shadow-sm transition",
        children: [
          /* @__PURE__ */ e(Be, { className: "w-4 h-4 text-[#0066FF] dark:text-[#00C2FF]" }),
          /* @__PURE__ */ t("span", { className: "font-mono font-bold tabular-nums", children: [
            m,
            " ~ ",
            f
          ] }),
          /* @__PURE__ */ e("span", { className: "text-[10px] px-2 py-0.5 rounded font-semibold bg-[#EFF6FF] text-[#0066FF] dark:bg-[#0066FF]/20 dark:text-[#00C2FF] border border-[#BFDBFE] dark:border-[#0066FF]/40", children: i }),
          /* @__PURE__ */ e(M, { className: "w-3.5 h-3.5 text-slate-400" })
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
            /* @__PURE__ */ e("div", { className: "grid grid-cols-2 gap-1.5", children: l.map((x) => /* @__PURE__ */ t(
              "button",
              {
                type: "button",
                onClick: () => b(x),
                className: v(
                  "p-2 rounded-lg text-left text-[11px] font-semibold transition flex items-center justify-between",
                  i === x.label ? "bg-[#EFF6FF] text-[#0066FF] dark:bg-[#0066FF]/20 dark:text-[#00C2FF] border border-[#BFDBFE] dark:border-[#0066FF]/40" : "hover:bg-slate-100 dark:hover:bg-[#111C3D] text-slate-700 dark:text-slate-300"
                ),
                children: [
                  /* @__PURE__ */ e("span", { className: "truncate", children: x.label }),
                  i === x.label && /* @__PURE__ */ e(A, { className: "w-3 h-3 text-[#0066FF] dark:text-[#00C2FF] shrink-0" })
                ]
              },
              x.label
            )) })
          ] }),
          /* @__PURE__ */ t("div", { className: "pt-2 border-t border-slate-100 dark:border-[#1C284E] space-y-2", children: [
            /* @__PURE__ */ e("span", { className: "text-[11px] font-bold text-slate-500 dark:text-slate-400 block", children: "Custom Date Range" }),
            /* @__PURE__ */ t("div", { className: "grid grid-cols-2 gap-2", children: [
              /* @__PURE__ */ e(
                "input",
                {
                  type: "date",
                  value: m,
                  onChange: (x) => p(x.target.value),
                  className: "w-full text-xs font-mono p-1.5 rounded-lg border border-slate-300 dark:border-[#1C284E] bg-slate-50 dark:bg-[#060B18] text-slate-800 dark:text-slate-200 outline-none"
                }
              ),
              /* @__PURE__ */ e(
                "input",
                {
                  type: "date",
                  value: f,
                  onChange: (x) => u(x.target.value),
                  className: "w-full text-xs font-mono p-1.5 rounded-lg border border-slate-300 dark:border-[#1C284E] bg-slate-50 dark:bg-[#060B18] text-slate-800 dark:text-slate-200 outline-none"
                }
              )
            ] }),
            /* @__PURE__ */ t("div", { className: "flex justify-end gap-2 pt-1", children: [
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => c(!1),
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
const ne = be({
  theme: "dark",
  toggleTheme: () => {
  },
  primaryColor: "#0066FF",
  setPrimaryColor: () => {
  },
  borderRadius: "10px",
  setBorderRadius: () => {
  }
});
function Rt({
  children: o,
  defaultTheme: d = "dark",
  defaultPrimaryColor: s = "#0066FF",
  defaultBorderRadius: l = "10px"
}) {
  const [n, r] = w(d), [c, i] = w(s), [a, m] = w(l);
  R(() => {
    const f = document.documentElement;
    n === "dark" ? f.classList.add("dark") : f.classList.remove("dark"), f.style.setProperty("--bds-primary", c), f.style.setProperty("--bds-radius", a);
  }, [n, c, a]);
  const p = () => {
    r((f) => f === "dark" ? "light" : "dark");
  };
  return /* @__PURE__ */ e(
    ne.Provider,
    {
      value: {
        theme: n,
        toggleTheme: p,
        primaryColor: c,
        setPrimaryColor: i,
        borderRadius: a,
        setBorderRadius: m
      },
      children: /* @__PURE__ */ e("div", { className: n === "dark" ? "dark" : "", children: o })
    }
  );
}
const Mt = () => me(ne), J = {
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
}, qe = {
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
}, Je = {
  1: "sm:grid-cols-1",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-4",
  6: "sm:grid-cols-6",
  12: "sm:grid-cols-12"
}, Ze = {
  1: "md:grid-cols-1",
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-4",
  6: "md:grid-cols-6",
  12: "md:grid-cols-12"
}, ze = {
  1: "lg:grid-cols-1",
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
  6: "lg:grid-cols-6",
  12: "lg:grid-cols-12"
}, Qe = {
  1: "xl:grid-cols-1",
  2: "xl:grid-cols-2",
  3: "xl:grid-cols-3",
  4: "xl:grid-cols-4",
  5: "xl:grid-cols-5",
  6: "xl:grid-cols-6",
  12: "xl:grid-cols-12"
};
function jt({
  children: o,
  cols: d = 12,
  colsSm: s,
  colsMd: l,
  colsLg: n,
  colsXl: r,
  gap: c = "md",
  autoFit: i = !1,
  minColWidth: a = "280px",
  className: m = "",
  ...p
}) {
  const f = J[c] || J.md;
  if (i)
    return /* @__PURE__ */ e(
      "div",
      {
        className: `grid ${f} ${m}`,
        style: { gridTemplateColumns: `repeat(auto-fit, minmax(${a}, 1fr))` },
        ...p,
        children: o
      }
    );
  const u = qe[d] || "grid-cols-12", b = s && Je[s] || "", h = l && Ze[l] || "", x = n && ze[n] || "", k = r && Qe[r] || "";
  return /* @__PURE__ */ e(
    "div",
    {
      className: `grid ${u} ${b} ${h} ${x} ${k} ${f} ${m}`.trim(),
      ...p,
      children: o
    }
  );
}
const Xe = {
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
}, et = {
  1: "sm:col-span-1",
  2: "sm:col-span-2",
  3: "sm:col-span-3",
  4: "sm:col-span-4",
  6: "sm:col-span-6",
  12: "sm:col-span-12",
  full: "sm:col-span-full"
}, tt = {
  1: "md:col-span-1",
  2: "md:col-span-2",
  3: "md:col-span-3",
  4: "md:col-span-4",
  6: "md:col-span-6",
  8: "md:col-span-8",
  12: "md:col-span-12",
  full: "md:col-span-full"
}, rt = {
  1: "lg:col-span-1",
  2: "lg:col-span-2",
  3: "lg:col-span-3",
  4: "lg:col-span-4",
  6: "lg:col-span-6",
  8: "lg:col-span-8",
  9: "lg:col-span-9",
  12: "lg:col-span-12",
  full: "lg:col-span-full"
}, at = {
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
function It({
  children: o,
  span: d = 12,
  spanSm: s,
  spanMd: l,
  spanLg: n,
  spanXl: r,
  className: c = "",
  ...i
}) {
  const a = Xe[d] || "col-span-12", m = s && et[s] || "", p = l && tt[l] || "", f = n && rt[n] || "", u = r && at[r] || "";
  return /* @__PURE__ */ e(
    "div",
    {
      className: `${a} ${m} ${p} ${f} ${u} ${c}`.trim(),
      ...i,
      children: o
    }
  );
}
const Z = {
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
}, z = {
  sm: { dot: "w-2 h-2", ping: "w-2 h-2", text: "text-[11px]" },
  md: { dot: "w-2.5 h-2.5", ping: "w-2.5 h-2.5", text: "text-xs" },
  lg: { dot: "w-3 h-3", ping: "w-3 h-3", text: "text-sm" }
};
function oe({
  status: o = "online",
  label: d,
  pulse: s = !0,
  size: l = "md",
  metric: n,
  variant: r = "badge",
  // 'badge' | 'inline' | 'dot-only'
  className: c = ""
}) {
  const i = Z[o] || Z.online, a = z[l] || z.md, m = d !== void 0 ? d : i.defaultLabel, p = s && o !== "offline";
  return r === "dot-only" ? /* @__PURE__ */ t("span", { className: `relative inline-flex items-center justify-center ${c}`, title: m, children: [
    p && /* @__PURE__ */ e("span", { className: `animate-ping absolute inline-flex h-full w-full rounded-full ${i.ring} opacity-75` }),
    /* @__PURE__ */ e("span", { className: `relative inline-flex rounded-full ${a.dot} ${i.dot}` })
  ] }) : r === "inline" ? /* @__PURE__ */ t("div", { className: `inline-flex items-center gap-2 ${a.text} font-medium text-slate-700 dark:text-slate-200 ${c}`, children: [
    /* @__PURE__ */ t("span", { className: "relative flex items-center justify-center", children: [
      p && /* @__PURE__ */ e("span", { className: `animate-ping absolute inline-flex ${a.ping} rounded-full ${i.ring} opacity-75` }),
      /* @__PURE__ */ e("span", { className: `relative inline-flex rounded-full ${a.dot} ${i.dot}` })
    ] }),
    m && /* @__PURE__ */ e("span", { children: m }),
    n && /* @__PURE__ */ t("span", { className: "font-mono text-[11px] text-slate-400 font-semibold ml-0.5", children: [
      "(",
      n,
      ")"
    ] })
  ] }) : /* @__PURE__ */ t(
    "div",
    {
      className: `inline-flex items-center gap-2 px-2.5 py-1 rounded-full border ${i.badge} ${a.text} font-semibold transition-all ${c}`,
      children: [
        /* @__PURE__ */ t("span", { className: "relative flex items-center justify-center", children: [
          p && /* @__PURE__ */ e("span", { className: `animate-ping absolute inline-flex ${a.ping} rounded-full ${i.ring} opacity-75` }),
          /* @__PURE__ */ e("span", { className: `relative inline-flex rounded-full ${a.dot} ${i.dot}` })
        ] }),
        m && /* @__PURE__ */ e("span", { children: m }),
        n && /* @__PURE__ */ e("span", { className: "font-mono text-[10px] opacity-80 pl-1 border-l border-current/20 font-bold", children: n })
      ]
    }
  );
}
function Q({
  label: o = "Resource Usage",
  value: d = 65,
  min: s = 0,
  max: l = 100,
  unit: n = "%",
  thresholds: r = { warning: 70, critical: 85 },
  variant: c = "circular",
  // 'circular' | 'linear'
  size: i = 120,
  // for circular
  subtext: a,
  icon: m,
  className: p = ""
}) {
  const f = Math.min(Math.max(d, s), l), u = Math.round((f - s) / (l - s) * 100);
  let b = "emerald", h = "#10B981", x = "text-emerald-700 dark:text-emerald-400", k = "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:border-emerald-800";
  u >= r.critical ? (b = "rose", h = "#F43F5E", x = "text-rose-700 dark:text-rose-400", k = "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:border-rose-800") : u >= r.warning && (b = "amber", h = "#F59E0B", x = "text-amber-700 dark:text-amber-400", k = "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:border-amber-800");
  const E = 9, B = (i - E) / 2, N = 2 * Math.PI * B, y = N - u / 100 * N;
  return c === "linear" ? /* @__PURE__ */ t("div", { className: `p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xs ${p}`, children: [
    /* @__PURE__ */ t("div", { className: "flex items-center justify-between mb-2", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
        m && /* @__PURE__ */ e(m, { className: "w-4 h-4 text-slate-500" }),
        /* @__PURE__ */ e("span", { className: "text-xs font-bold text-slate-700 dark:text-slate-300 font-sans", children: o })
      ] }),
      /* @__PURE__ */ t("span", { className: `font-mono text-xs font-bold px-2 py-0.5 rounded-md border ${k}`, children: [
        d,
        n
      ] })
    ] }),
    /* @__PURE__ */ e("div", { className: "w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden", children: /* @__PURE__ */ e(
      "div",
      {
        className: `h-full transition-all duration-500 rounded-full ${b === "rose" ? "bg-rose-500" : b === "amber" ? "bg-amber-500" : "bg-emerald-500"}`,
        style: { width: `${u}%` }
      }
    ) }),
    /* @__PURE__ */ t("div", { className: "flex justify-between items-center mt-2 text-[11px] text-slate-400 font-mono", children: [
      /* @__PURE__ */ t("span", { children: [
        s,
        n
      ] }),
      a && /* @__PURE__ */ e("span", { className: "font-sans text-slate-500", children: a }),
      /* @__PURE__ */ t("span", { children: [
        l,
        n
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
            r: B,
            stroke: "currentColor",
            strokeWidth: E,
            className: "text-slate-100 dark:text-slate-800",
            fill: "transparent"
          }
        ),
        /* @__PURE__ */ e(
          "circle",
          {
            cx: i / 2,
            cy: i / 2,
            r: B,
            stroke: h,
            strokeWidth: E,
            strokeDasharray: N,
            strokeDashoffset: y,
            strokeLinecap: "round",
            fill: "transparent",
            className: "transition-all duration-700 ease-out"
          }
        )
      ] }),
      /* @__PURE__ */ t("div", { className: "absolute inset-0 flex flex-col items-center justify-center text-center", children: [
        /* @__PURE__ */ t("span", { className: `font-mono font-extrabold text-xl tracking-tight ${x}`, children: [
          d,
          /* @__PURE__ */ e("span", { className: "text-xs font-semibold ml-0.5 opacity-80", children: n })
        ] }),
        m && /* @__PURE__ */ e(m, { className: "w-3.5 h-3.5 text-slate-400 mt-0.5" })
      ] })
    ] }),
    /* @__PURE__ */ t("div", { className: "mt-2 text-center", children: [
      /* @__PURE__ */ e("div", { className: "text-xs font-bold text-slate-800 dark:text-slate-200 font-sans", children: o }),
      a && /* @__PURE__ */ e("div", { className: "text-[11px] text-slate-400 font-mono mt-0.5", children: a })
    ] })
  ] });
}
function _t({
  nodeId: o = "NODE-SAP-PRD-01",
  nodeName: d = "SAP S/4HANA Core Gateway",
  status: s = "online",
  latency: l = 14,
  uptime: n = "99.98%",
  cpu: r = 42,
  memory: c = 68,
  throughput: i = "1,240 req/s",
  lastChecked: a = "Just now",
  onAction: m,
  actionLabel: p = "Inspect Node",
  className: f = ""
}) {
  const u = s === "critical", b = s === "warning";
  return /* @__PURE__ */ t(
    "div",
    {
      className: v(
        "rounded-[var(--bds-radius,10px)] border p-5 transition-all duration-200 bg-white dark:bg-[#0B132B] flex flex-col justify-between gap-4 shadow-bds-card",
        u ? "border-rose-300 dark:border-rose-800/80 border-t-2 border-t-rose-500" : b ? "border-amber-300 dark:border-amber-800/80 border-t-2 border-t-amber-500" : "border-slate-200/90 dark:border-[#1C284E] border-t-2 border-t-[#0066FF] hover:border-[#0066FF]/50 dark:hover:border-[#00C2FF]/50",
        f
      ),
      children: [
        /* @__PURE__ */ t("div", { className: "flex items-start justify-between gap-3", children: [
          /* @__PURE__ */ t("div", { className: "flex items-start gap-3 min-w-0", children: [
            /* @__PURE__ */ e(
              "div",
              {
                className: v(
                  "p-2.5 rounded-lg border shrink-0",
                  u ? "bg-rose-50 border-rose-200 text-rose-600 dark:bg-rose-950/50 dark:border-rose-800 dark:text-rose-400" : b ? "bg-amber-50 border-amber-200 text-amber-600 dark:bg-amber-950/50 dark:border-amber-800 dark:text-amber-400" : "bg-[#EFF6FF] border-[#BFDBFE] text-[#0066FF] dark:bg-[#0066FF]/15 dark:border-[#0066FF]/35 dark:text-[#00C2FF]"
                ),
                children: /* @__PURE__ */ e(Se, { className: "w-4 h-4" })
              }
            ),
            /* @__PURE__ */ t("div", { className: "min-w-0", children: [
              /* @__PURE__ */ e("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ e("span", { className: "font-mono text-[10px] font-bold text-[#0066FF] dark:text-[#00C2FF] tracking-wider uppercase truncate", children: o }) }),
              /* @__PURE__ */ e("h4", { className: "text-sm font-bold text-slate-900 dark:text-white truncate mt-0.5", children: d })
            ] })
          ] }),
          /* @__PURE__ */ e(oe, { status: s, size: "sm" })
        ] }),
        /* @__PURE__ */ t("div", { className: "grid grid-cols-3 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-[#060B18] border border-slate-100 dark:border-[#1C284E]", children: [
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("span", { className: "text-[10px] font-semibold text-slate-400 block", children: "Latency" }),
            /* @__PURE__ */ t(
              "span",
              {
                className: v(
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
            /* @__PURE__ */ e("span", { className: "font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400 tabular-nums", children: n })
          ] }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ e("span", { className: "text-[10px] font-semibold text-slate-400 block", children: "Throughput" }),
            /* @__PURE__ */ e("span", { className: "font-mono text-xs font-bold text-slate-800 dark:text-slate-100 truncate block tabular-nums", children: i })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { className: "space-y-3", children: [
          /* @__PURE__ */ e(
            Q,
            {
              variant: "linear",
              label: "CPU Load",
              value: r,
              unit: "%",
              icon: O,
              thresholds: { warning: 75, critical: 90 }
            }
          ),
          /* @__PURE__ */ e(
            Q,
            {
              variant: "linear",
              label: "Memory Allocation",
              value: c,
              unit: "%",
              icon: Ae,
              thresholds: { warning: 80, critical: 92 }
            }
          )
        ] }),
        /* @__PURE__ */ t("div", { className: "pt-3 border-t border-slate-100 dark:border-[#1C284E] flex items-center justify-between text-[11px] text-slate-400", children: [
          /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1 font-mono", children: [
            /* @__PURE__ */ e(j, { className: "w-3 h-3" }),
            "Synced: ",
            a
          ] }),
          m && /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: m,
              className: "inline-flex items-center gap-1 font-semibold text-[#0066FF] dark:text-[#00C2FF] hover:underline",
              children: [
                p,
                /* @__PURE__ */ e(De, { className: "w-3.5 h-3.5" })
              ]
            }
          )
        ] })
      ]
    }
  );
}
const X = {
  INFO: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/70 dark:text-blue-300 dark:border-blue-800",
  WARN: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-800",
  ERROR: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/70 dark:text-rose-300 dark:border-rose-800",
  DEBUG: "bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700"
};
function Ot({
  title: o = "Real-time System Logs",
  logs: d = [],
  maxHeight: s = "360px",
  showSearch: l = !0,
  showLevelFilter: n = !0,
  autoScroll: r = !0,
  onClear: c,
  className: i = ""
}) {
  const [a, m] = w(""), [p, f] = w("ALL"), [u, b] = w(r), [h, x] = w(!1), k = xe(null);
  R(() => {
    u && k.current && (k.current.scrollTop = k.current.scrollHeight);
  }, [d, u]);
  const E = d.filter((N) => {
    var S, g, C;
    if (p !== "ALL" && N.level !== p) return !1;
    if (!a) return !0;
    const y = a.toLowerCase();
    return ((S = N.message) == null ? void 0 : S.toLowerCase().includes(y)) || ((g = N.source) == null ? void 0 : g.toLowerCase().includes(y)) || ((C = N.timestamp) == null ? void 0 : C.toLowerCase().includes(y));
  }), B = () => {
    const N = E.map((y) => `[${y.timestamp}] [${y.level}] ${y.source ? `[${y.source}] ` : ""}${y.message}`).join(`
`);
    navigator.clipboard.writeText(N), x(!0), setTimeout(() => x(!1), 2e3);
  };
  return /* @__PURE__ */ t("div", { className: `bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-xs flex flex-col font-sans ${i}`, children: [
    /* @__PURE__ */ t("div", { className: "flex flex-wrap items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900 gap-2", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ e(G, { className: "w-4 h-4 text-slate-600 dark:text-slate-400" }),
        /* @__PURE__ */ e("span", { className: "text-xs font-bold text-slate-800 dark:text-slate-200", children: o }),
        /* @__PURE__ */ t("span", { className: "font-mono text-[11px] text-slate-500 bg-slate-200/60 dark:bg-slate-800 px-2 py-0.5 rounded-full font-semibold", children: [
          E.length,
          " lines"
        ] })
      ] }),
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2 flex-wrap text-xs", children: [
        l && /* @__PURE__ */ t("div", { className: "relative", children: [
          /* @__PURE__ */ e(I, { className: "w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" }),
          /* @__PURE__ */ e(
            "input",
            {
              type: "text",
              value: a,
              onChange: (N) => m(N.target.value),
              placeholder: "로그 검색...",
              className: "pl-8 pr-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500 w-36 sm:w-48"
            }
          )
        ] }),
        n && /* @__PURE__ */ t(
          "select",
          {
            value: p,
            onChange: (N) => f(N.target.value),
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
            onClick: () => b(!u),
            className: `p-1.5 rounded-lg border text-xs cursor-pointer transition-colors ${u ? "bg-blue-50 text-[#0066FF] border-blue-200 dark:bg-blue-950 dark:border-blue-800" : "bg-white text-slate-400 border-slate-200 dark:bg-slate-800 dark:border-slate-700"}`,
            title: u ? "자동 스크롤 켜짐" : "자동 스크롤 꺼짐",
            children: /* @__PURE__ */ e(te, { className: "w-3.5 h-3.5" })
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            onClick: B,
            className: "p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 cursor-pointer transition-colors",
            title: "로그 전체 복사",
            children: h ? /* @__PURE__ */ e(A, { className: "w-3.5 h-3.5 text-emerald-600" }) : /* @__PURE__ */ e(_, { className: "w-3.5 h-3.5" })
          }
        ),
        c && /* @__PURE__ */ e(
          "button",
          {
            onClick: c,
            className: "p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-rose-600 hover:bg-rose-50 cursor-pointer transition-colors",
            title: "로그 지우기",
            children: /* @__PURE__ */ e(Pe, { className: "w-3.5 h-3.5" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ e(
      "div",
      {
        ref: k,
        className: "overflow-y-auto p-4 bg-[#060B18] text-slate-200 font-mono text-[11px] leading-relaxed divide-y divide-slate-800/40",
        style: { maxHeight: s },
        children: E.length === 0 ? /* @__PURE__ */ e("div", { className: "text-center py-12 text-slate-500 font-mono", children: "표시할 로그 데이터가 없습니다." }) : E.map((N, y) => {
          const S = N.level || "INFO", g = X[S] || X.INFO;
          return /* @__PURE__ */ t("div", { className: "py-1.5 flex items-start gap-2.5 hover:bg-slate-800/30 px-1 rounded transition-colors", children: [
            /* @__PURE__ */ e("span", { className: "text-slate-500 select-none shrink-0 text-[10px]", children: N.timestamp || "00:00:00" }),
            /* @__PURE__ */ e("span", { className: `px-1.5 py-0.2 rounded text-[10px] font-bold border shrink-0 ${g}`, children: S }),
            N.source && /* @__PURE__ */ t("span", { className: "text-cyan-400 font-bold shrink-0", children: [
              "[",
              N.source,
              "]"
            ] }),
            /* @__PURE__ */ e("span", { className: "text-slate-300 break-all whitespace-pre-wrap flex-1", children: N.message })
          ] }, N.id || y);
        })
      }
    )
  ] });
}
const ee = {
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
    icon: T,
    defaultTitle: "성능 지연 경고"
  },
  info: {
    bg: "bg-blue-50 border-blue-200 dark:bg-blue-950/70 dark:border-blue-900",
    text: "text-blue-900 dark:text-blue-100",
    iconColor: "text-blue-600 dark:text-blue-400",
    badge: "bg-blue-600 text-white",
    icon: se,
    defaultTitle: "시스템 공지"
  },
  success: {
    bg: "bg-emerald-50 border-emerald-200 dark:bg-emerald-950/70 dark:border-emerald-900",
    text: "text-emerald-900 dark:text-emerald-100",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    badge: "bg-emerald-600 text-white",
    icon: $,
    defaultTitle: "정상 복구 완료"
  }
};
function Gt({
  severity: o = "critical",
  title: d,
  message: s = "SAP RFC 통신 모듈 지연(>500ms)이 감지되었습니다.",
  timestamp: l = "방금 전",
  actionText: n,
  onAction: r,
  onDismiss: c,
  className: i = ""
}) {
  const a = ee[o] || ee.critical, m = a.icon;
  return /* @__PURE__ */ t(
    "div",
    {
      className: `border rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs ${a.bg} ${i}`,
      children: [
        /* @__PURE__ */ t("div", { className: "flex items-start sm:items-center gap-3", children: [
          /* @__PURE__ */ e("div", { className: `p-1.5 rounded-lg shrink-0 ${a.iconColor} bg-white dark:bg-slate-900 shadow-2xs`, children: /* @__PURE__ */ e(m, { className: "w-5 h-5" }) }),
          /* @__PURE__ */ t("div", { children: [
            /* @__PURE__ */ t("div", { className: "flex items-center gap-2 flex-wrap", children: [
              /* @__PURE__ */ e("span", { className: `text-[10px] font-bold font-mono px-2 py-0.5 rounded-full uppercase tracking-wider ${a.badge}`, children: o }),
              /* @__PURE__ */ e("span", { className: `text-xs font-bold font-sans ${a.text}`, children: d || a.defaultTitle }),
              l && /* @__PURE__ */ t("span", { className: "text-[11px] font-mono opacity-60 text-slate-500 dark:text-slate-400", children: [
                "· ",
                l
              ] })
            ] }),
            /* @__PURE__ */ e("p", { className: "text-xs font-medium text-slate-700 dark:text-slate-300 mt-1 font-sans", children: s })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { className: "flex items-center gap-2 shrink-0 self-end sm:self-center", children: [
          n && r && /* @__PURE__ */ t(
            "button",
            {
              onClick: r,
              className: "inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-white dark:bg-slate-900 border border-current/20 hover:bg-slate-50 cursor-pointer transition-colors shadow-2xs",
              children: [
                /* @__PURE__ */ e("span", { children: n }),
                /* @__PURE__ */ e(L, { className: "w-3.5 h-3.5" })
              ]
            }
          ),
          c && /* @__PURE__ */ e(
            "button",
            {
              onClick: c,
              className: "p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer transition-colors",
              title: "닫기",
              children: /* @__PURE__ */ e(D, { className: "w-4 h-4" })
            }
          )
        ] })
      ]
    }
  );
}
const st = [
  { line: 42, type: "context", code: "DATA: lt_ekpo TYPE TABLE OF ekpo," },
  { line: 43, type: "context", code: "      ls_ekpo TYPE ekpo," },
  { line: 44, type: "removed", code: "      lv_netwr TYPE netwr." },
  { line: 45, type: "removed", code: "* [DEAD CODE] Legacy R/3 manual loop & READ TABLE" },
  { line: 46, type: "removed", code: "READ TABLE lt_ekpo INTO ls_ekpo WITH KEY ebeln = iv_ebeln BINARY SEARCH." },
  { line: 47, type: "removed", code: "IF sy-subrc = 0." },
  { line: 48, type: "removed", code: "  MOVE ls_ekpo-netwr TO lv_netwr." },
  { line: 49, type: "removed", code: "ENDIF." }
], lt = [
  { line: 42, type: "context", code: "DATA: lt_ekpo TYPE SORTED TABLE OF ekpo WITH UNIQUE KEY ebeln." },
  { line: 43, type: "added", code: '" Clean ABAP 7.40+ Inline Declaration & Table Expression' },
  { line: 44, type: "added", code: "FINAL(lv_netwr) = VALUE netwr( lt_ekpo[ ebeln = iv_ebeln ]-netwr OPTIONAL )." }
];
function Ut({
  title: o = "ZMM_PO_CONFIRM_PROC · Clean ABAP 7.40+ Modernization",
  language: d = "ABAP 7.40+ / S/4HANA Clean Core",
  equivalenceScore: s = "100% AST Verified",
  metrics: l = [
    { label: "DB Loop Reduction", value: "-68.4%" },
    { label: "Dead Code Removed", value: "14 Lines" },
    { label: "Clean Core Level", value: "Tier-1 (Cloud Ready)" }
  ],
  legacyLines: n = st,
  modernLines: r = lt,
  defaultView: c = "split",
  // 'split' | 'unified'
  onApply: i,
  applyLabel: a = "Apply Clean Core Patch",
  className: m = ""
}) {
  const [p, f] = w(c), [u, b] = w(!1), h = () => {
    const x = r.map((k) => k.code).join(`
`);
    navigator != null && navigator.clipboard && navigator.clipboard.writeText(x), b(!0), setTimeout(() => b(!1), 1800);
  };
  return /* @__PURE__ */ t(
    "div",
    {
      className: v(
        "rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] shadow-bds-card overflow-hidden border-t-2 border-t-[#0066FF]",
        m
      ),
      children: [
        /* @__PURE__ */ t("div", { className: "px-5 py-3.5 border-b border-slate-200 dark:border-[#1C284E] bg-slate-50/70 dark:bg-[#111C3D]/60 flex flex-wrap items-center justify-between gap-3", children: [
          /* @__PURE__ */ t("div", { className: "flex items-center gap-3 min-w-0", children: [
            /* @__PURE__ */ e("div", { className: "p-2 rounded-lg bg-[#0066FF]/10 dark:bg-[#0066FF]/20 text-[#0066FF] dark:text-[#00C2FF] shrink-0", children: /* @__PURE__ */ e($e, { className: "w-4 h-4" }) }),
            /* @__PURE__ */ t("div", { className: "min-w-0", children: [
              /* @__PURE__ */ t("div", { className: "flex items-center gap-2 flex-wrap", children: [
                /* @__PURE__ */ e("h3", { className: "text-xs font-bold text-slate-900 dark:text-white font-mono truncate", children: o }),
                /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800/70", children: [
                  /* @__PURE__ */ e(Te, { className: "w-3 h-3" }),
                  s
                ] })
              ] }),
              /* @__PURE__ */ e("p", { className: "text-[11px] text-slate-500 dark:text-slate-400 font-mono mt-0.5", children: d })
            ] })
          ] }),
          /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ t("div", { className: "inline-flex rounded-lg p-0.5 bg-slate-200/70 dark:bg-[#060B18] border border-slate-300/60 dark:border-[#1C284E] text-[11px] font-semibold", children: [
              /* @__PURE__ */ e(
                "button",
                {
                  type: "button",
                  onClick: () => f("split"),
                  className: v(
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
                  onClick: () => f("unified"),
                  className: v(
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
                onClick: h,
                className: "px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-[#1C284E] hover:bg-slate-100 dark:hover:bg-[#1C284E] text-slate-600 dark:text-slate-300 text-xs font-semibold inline-flex items-center gap-1.5 transition",
                children: [
                  u ? /* @__PURE__ */ e(A, { className: "w-3.5 h-3.5 text-emerald-500" }) : /* @__PURE__ */ e(_, { className: "w-3.5 h-3.5" }),
                  /* @__PURE__ */ e("span", { children: u ? "Copied" : "Copy Clean Code" })
                ]
              }
            )
          ] })
        ] }),
        l && l.length > 0 && /* @__PURE__ */ t("div", { className: "px-5 py-2.5 bg-slate-100/60 dark:bg-[#060B18] border-b border-slate-200 dark:border-[#1C284E] flex flex-wrap items-center justify-between gap-4 text-xs", children: [
          /* @__PURE__ */ e("div", { className: "flex flex-wrap items-center gap-6", children: l.map((x, k) => /* @__PURE__ */ t("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ t("span", { className: "text-[11px] text-slate-500 dark:text-slate-400 font-medium", children: [
              x.label,
              ":"
            ] }),
            /* @__PURE__ */ e("span", { className: "font-mono font-bold text-[#0066FF] dark:text-[#00C2FF] tabular-nums", children: x.value })
          ] }, k)) }),
          i && /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: i,
              className: "px-3 py-1 rounded-lg bg-[#0066FF] hover:bg-[#0052CC] text-white text-[11px] font-bold inline-flex items-center gap-1.5 shadow-sm transition",
              children: [
                /* @__PURE__ */ e(Le, { className: "w-3 h-3" }),
                a,
                /* @__PURE__ */ e(L, { className: "w-3 h-3" })
              ]
            }
          )
        ] }),
        p === "split" ? /* @__PURE__ */ t("div", { className: "grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#1C284E] bg-[#060B18] text-slate-200 font-mono text-[11px]", children: [
          /* @__PURE__ */ t("div", { className: "overflow-x-auto", children: [
            /* @__PURE__ */ t("div", { className: "px-4 py-2 bg-[#0B132B] border-b border-[#1C284E] flex items-center justify-between text-[10px] font-bold text-rose-400", children: [
              /* @__PURE__ */ e("span", { children: "AS-IS · LEGACY CBO (SYNTAX WARNING)" }),
              /* @__PURE__ */ t("span", { children: [
                "-",
                n.filter((x) => x.type === "removed").length,
                " lines"
              ] })
            ] }),
            /* @__PURE__ */ e("div", { className: "p-3 space-y-1", children: n.map((x, k) => /* @__PURE__ */ t(
              "div",
              {
                className: v(
                  "flex items-start px-2 py-0.5 rounded leading-relaxed",
                  x.type === "removed" ? "bg-rose-950/55 text-rose-200 border-l-2 border-rose-500" : "text-slate-400"
                ),
                children: [
                  /* @__PURE__ */ e("span", { className: "w-8 shrink-0 text-slate-600 select-none tabular-nums", children: x.line }),
                  /* @__PURE__ */ e("span", { className: "w-4 shrink-0 select-none font-bold text-rose-400", children: x.type === "removed" ? "-" : " " }),
                  /* @__PURE__ */ e("pre", { className: "whitespace-pre overflow-x-auto", children: x.code })
                ]
              },
              k
            )) })
          ] }),
          /* @__PURE__ */ t("div", { className: "overflow-x-auto", children: [
            /* @__PURE__ */ t("div", { className: "px-4 py-2 bg-[#0B132B] border-b border-[#1C284E] flex items-center justify-between text-[10px] font-bold text-emerald-400", children: [
              /* @__PURE__ */ e("span", { children: "TO-BE · CLEAN ABAP 7.40+ (S/4HANA STANDARD)" }),
              /* @__PURE__ */ t("span", { children: [
                "+",
                r.filter((x) => x.type === "added").length,
                " lines"
              ] })
            ] }),
            /* @__PURE__ */ e("div", { className: "p-3 space-y-1", children: r.map((x, k) => /* @__PURE__ */ t(
              "div",
              {
                className: v(
                  "flex items-start px-2 py-0.5 rounded leading-relaxed",
                  x.type === "added" ? "bg-emerald-950/50 text-emerald-200 border-l-2 border-emerald-500" : "text-slate-400"
                ),
                children: [
                  /* @__PURE__ */ e("span", { className: "w-8 shrink-0 text-slate-600 select-none tabular-nums", children: x.line }),
                  /* @__PURE__ */ e("span", { className: "w-4 shrink-0 select-none font-bold text-emerald-400", children: x.type === "added" ? "+" : " " }),
                  /* @__PURE__ */ e("pre", { className: "whitespace-pre overflow-x-auto", children: x.code })
                ]
              },
              k
            )) })
          ] })
        ] }) : /* @__PURE__ */ t("div", { className: "bg-[#060B18] text-slate-200 font-mono text-[11px] p-3 space-y-1 overflow-x-auto", children: [
          n.filter((x) => x.type === "removed").map((x, k) => /* @__PURE__ */ t(
            "div",
            {
              className: "flex items-start px-2 py-0.5 rounded bg-rose-950/50 text-rose-200 border-l-2 border-rose-500",
              children: [
                /* @__PURE__ */ e("span", { className: "w-8 shrink-0 text-slate-600 select-none tabular-nums", children: x.line }),
                /* @__PURE__ */ e("span", { className: "w-4 shrink-0 select-none font-bold text-rose-400", children: "-" }),
                /* @__PURE__ */ e("pre", { className: "whitespace-pre", children: x.code })
              ]
            },
            `rem-${k}`
          )),
          r.map((x, k) => /* @__PURE__ */ t(
            "div",
            {
              className: v(
                "flex items-start px-2 py-0.5 rounded",
                x.type === "added" ? "bg-emerald-950/50 text-emerald-200 border-l-2 border-emerald-500" : "text-slate-400"
              ),
              children: [
                /* @__PURE__ */ e("span", { className: "w-8 shrink-0 text-slate-600 select-none tabular-nums", children: x.line }),
                /* @__PURE__ */ e("span", { className: "w-4 shrink-0 select-none font-bold text-emerald-400", children: x.type === "added" ? "+" : " " }),
                /* @__PURE__ */ e("pre", { className: "whitespace-pre", children: x.code })
              ]
            },
            `add-${k}`
          ))
        ] })
      ]
    }
  );
}
const dt = [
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
function Ht({
  mode: o = "inline",
  // 'inline' | 'drawer'
  isOpen: d = !0,
  onClose: s,
  incidentId: l = "RCA-2026-SAP-089",
  title: n = "Purchase Order #4500012345 Approval Timeout Diagnosis",
  targetObject: r = "CBO Program: ZMM_PO_CONFIRM_PROC",
  confidence: c = 98.4,
  engineMode: i = "Deterministic AST + Hybrid LLM",
  summary: a = "Unindexed nested READ TABLE on EKPO (1.2M rows) triggered RFC worker pool exhaustion during peak MM batch closing.",
  evidenceChain: m = dt,
  onPrimaryAction: p,
  primaryActionLabel: f = "Open in Clean Studio (1-Click Refactor)",
  className: u = ""
}) {
  if (o === "drawer" && !d) return null;
  const b = /* @__PURE__ */ t(
    "div",
    {
      className: v(
        "rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] shadow-bds-card overflow-hidden border-t-2 border-t-[#00C2FF]",
        o === "drawer" && "w-full max-w-xl h-full rounded-none border-t-0 border-l flex flex-col justify-between shadow-2xl",
        u
      ),
      children: [
        /* @__PURE__ */ t("div", { children: [
          /* @__PURE__ */ t("div", { className: "p-5 border-b border-slate-100 dark:border-[#1C284E] bg-slate-50/60 dark:bg-[#111C3D]/60 flex items-start justify-between gap-3", children: [
            /* @__PURE__ */ t("div", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ e("div", { className: "p-2.5 rounded-lg bg-[#0066FF] text-white shrink-0 shadow-sm", children: /* @__PURE__ */ e(O, { className: "w-4 h-4" }) }),
              /* @__PURE__ */ t("div", { children: [
                /* @__PURE__ */ t("div", { className: "flex items-center gap-2 flex-wrap", children: [
                  /* @__PURE__ */ e("span", { className: "font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[#060B18] text-[#00C2FF] border border-[#1C284E]", children: l }),
                  /* @__PURE__ */ t("span", { className: "font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70 tabular-nums", children: [
                    "Confidence ",
                    c,
                    "%"
                  ] })
                ] }),
                /* @__PURE__ */ e("h3", { className: "text-sm font-bold text-slate-900 dark:text-white mt-1.5 tracking-tight", children: n }),
                /* @__PURE__ */ e("p", { className: "text-[11px] font-mono text-[#0066FF] dark:text-[#00C2FF] font-semibold mt-0.5", children: r })
              ] })
            ] }),
            s && /* @__PURE__ */ e(
              "button",
              {
                type: "button",
                onClick: s,
                className: "p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-[#1C284E] transition",
                children: /* @__PURE__ */ e(D, { className: "w-4 h-4" })
              }
            )
          ] }),
          /* @__PURE__ */ t("div", { className: "p-5 space-y-4", children: [
            /* @__PURE__ */ t("div", { className: "p-3.5 rounded-lg bg-slate-50 dark:bg-[#060B18] border border-slate-200/80 dark:border-[#1C284E] space-y-1.5", children: [
              /* @__PURE__ */ t("div", { className: "flex items-center justify-between text-[10px] font-mono text-slate-400", children: [
                /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1.5 font-bold text-rose-500 dark:text-rose-400", children: [
                  /* @__PURE__ */ e(Re, { className: "w-3.5 h-3.5" }),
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
              /* @__PURE__ */ e("div", { className: "space-y-2", children: m.map((h, x) => /* @__PURE__ */ t(
                "div",
                {
                  className: "p-3 rounded-lg border border-slate-200/80 dark:border-[#1C284E] bg-white dark:bg-[#111C3D]/40 flex items-start gap-3 text-xs",
                  children: [
                    /* @__PURE__ */ e("span", { className: "font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#060B18] text-[#0066FF] dark:text-[#00C2FF] border border-slate-200 dark:border-[#1C284E] tabular-nums shrink-0", children: h.step }),
                    /* @__PURE__ */ t("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ t("div", { className: "flex items-center justify-between gap-2", children: [
                        /* @__PURE__ */ e("span", { className: "font-bold text-slate-800 dark:text-slate-100", children: h.layer }),
                        h.status === "critical" && /* @__PURE__ */ e(T, { className: "w-3.5 h-3.5 text-rose-500 shrink-0" }),
                        h.status === "warning" && /* @__PURE__ */ e(le, { className: "w-3.5 h-3.5 text-amber-500 shrink-0" }),
                        h.status === "resolved" && /* @__PURE__ */ e($, { className: "w-3.5 h-3.5 text-emerald-500 shrink-0" })
                      ] }),
                      /* @__PURE__ */ e("p", { className: "text-[11px] font-mono text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed", children: h.detail })
                    ] })
                  ]
                },
                x
              )) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { className: "px-5 py-3.5 border-t border-slate-100 dark:border-[#1C284E] bg-slate-50/70 dark:bg-[#060B18]/80 flex flex-wrap items-center justify-between gap-3", children: [
          /* @__PURE__ */ t("span", { className: "inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-500 dark:text-slate-400", children: [
            /* @__PURE__ */ e(G, { className: "w-3.5 h-3.5 text-[#0066FF] dark:text-[#00C2FF]" }),
            "Fail-Safe Rollback Snapshot Ready"
          ] }),
          p && /* @__PURE__ */ t(
            "button",
            {
              type: "button",
              onClick: p,
              className: "px-4 py-2 rounded-lg bg-[#0066FF] hover:bg-[#0052CC] text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm transition",
              children: [
                /* @__PURE__ */ e("span", { children: f }),
                /* @__PURE__ */ e(L, { className: "w-3.5 h-3.5" })
              ]
            }
          )
        ] })
      ]
    }
  );
  return o === "drawer" ? /* @__PURE__ */ e(
    "div",
    {
      role: "dialog",
      "aria-modal": "true",
      className: "fixed inset-0 z-50 flex justify-end bg-[#060B18]/70 backdrop-blur-sm animate-fadeIn",
      onClick: s,
      children: /* @__PURE__ */ e("div", { onClick: (h) => h.stopPropagation(), className: "h-full", children: b })
    }
  ) : b;
}
const nt = [
  { id: "overview", label: "Executive Cockpit", icon: de, badge: null },
  { id: "sap-erp", label: "SAP S/4HANA Ledger", icon: je, badge: "Fiori" },
  { id: "sentinel", label: "Sentinel Telemetry", icon: le, badge: "LIVE" },
  { id: "clean-studio", label: "Clean ABAP Studio", icon: O, badge: "AI" },
  { id: "audit-logs", label: "RFC Audit Console", icon: G, badge: null }
];
function Vt({
  appName: o = "BLUEWARD ENTERPRISE",
  appSubtitle: d = "SAP Clean Core & AIOps Suite",
  environment: s = "PRD-S4HANA-01",
  systemStatus: l = "online",
  navItems: n = nt,
  activeNavId: r = "overview",
  onNavChange: c,
  onCommandTrigger: i,
  headerActions: a,
  children: m,
  className: p = ""
}) {
  var f;
  return /* @__PURE__ */ t(
    "div",
    {
      className: v(
        "rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-[#F8FAFC] dark:bg-[#060B18] overflow-hidden shadow-bds-elevated grid grid-cols-1 lg:grid-cols-12 min-h-[420px]",
        p
      ),
      children: [
        /* @__PURE__ */ t("aside", { className: "lg:col-span-3 xl:col-span-2 bg-[#0B132B] text-slate-200 border-b lg:border-b-0 lg:border-r border-[#1C284E] flex flex-col justify-between p-4", children: [
          /* @__PURE__ */ t("div", { className: "space-y-5", children: [
            /* @__PURE__ */ t("div", { className: "flex items-center gap-2.5 pb-4 border-b border-[#1C284E]", children: [
              /* @__PURE__ */ e("div", { className: "w-8 h-8 rounded-lg bg-[#0066FF] text-white flex items-center justify-center font-bold shadow-sm shrink-0", children: /* @__PURE__ */ e(Me, { className: "w-4 h-4" }) }),
              /* @__PURE__ */ t("div", { className: "min-w-0", children: [
                /* @__PURE__ */ e("div", { className: "text-xs font-extrabold tracking-tight text-white truncate", children: o }),
                /* @__PURE__ */ e("div", { className: "text-[10px] font-mono text-[#00C2FF] truncate", children: d })
              ] })
            ] }),
            /* @__PURE__ */ e("nav", { className: "space-y-1", children: n.map((u) => {
              const b = u.icon || de, h = u.id === r;
              return /* @__PURE__ */ t(
                "button",
                {
                  type: "button",
                  onClick: () => c && c(u.id),
                  className: v(
                    "w-full px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between transition",
                    h ? "bg-[#0066FF] text-white shadow-sm" : "text-slate-400 hover:bg-[#111C3D] hover:text-slate-100"
                  ),
                  children: [
                    /* @__PURE__ */ t("span", { className: "flex items-center gap-2.5 truncate", children: [
                      /* @__PURE__ */ e(b, { className: "w-3.5 h-3.5 shrink-0" }),
                      /* @__PURE__ */ e("span", { className: "truncate", children: u.label })
                    ] }),
                    u.badge && /* @__PURE__ */ e(
                      "span",
                      {
                        className: v(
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
            /* @__PURE__ */ e(oe, { status: l, label: "RFC & Sentinel Bridge", size: "sm", className: "w-full justify-center" })
          ] })
        ] }),
        /* @__PURE__ */ t("div", { className: "lg:col-span-9 xl:col-span-10 flex flex-col min-w-0", children: [
          /* @__PURE__ */ t("header", { className: "px-5 py-3 bg-white dark:bg-[#0B132B] border-b border-slate-200 dark:border-[#1C284E] flex flex-wrap items-center justify-between gap-3", children: [
            /* @__PURE__ */ t("div", { className: "flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-medium", children: [
              /* @__PURE__ */ e("span", { className: "font-mono text-[11px] font-bold text-[#0066FF] dark:text-[#00C2FF]", children: s }),
              /* @__PURE__ */ e(re, { className: "w-3.5 h-3.5 text-slate-400" }),
              /* @__PURE__ */ e("span", { className: "font-bold text-slate-900 dark:text-white", children: ((f = n.find((u) => u.id === r)) == null ? void 0 : f.label) || "Workspace" })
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
                      /* @__PURE__ */ e(Ie, { className: "w-3.5 h-3.5 text-[#0066FF] dark:text-[#00C2FF]" }),
                      /* @__PURE__ */ e("span", { children: "Search T-Code, PO, or CBO..." })
                    ] }),
                    /* @__PURE__ */ e("kbd", { className: "px-1.5 py-0.5 rounded bg-white dark:bg-[#111C3D] border border-slate-200 dark:border-[#1C284E] font-mono text-[10px] font-bold text-slate-600 dark:text-slate-300", children: "Ctrl+K" })
                  ]
                }
              ),
              a
            ] })
          ] }),
          /* @__PURE__ */ e("div", { className: "p-5 flex-1 bg-[#F8FAFC] dark:bg-[#060B18]", children: m })
        ] })
      ]
    }
  );
}
export {
  Dt as BdsActivityFeed,
  Vt as BdsAppShell,
  We as BdsAvatar,
  $t as BdsAvatarGroup,
  ut as BdsBadge,
  pt as BdsButton,
  gt as BdsCard,
  Ut as BdsCodeDiff,
  wt as BdsDataTable,
  Lt as BdsDateRangePicker,
  Tt as BdsEmptyState,
  yt as BdsFilterBar,
  jt as BdsGrid,
  It as BdsGridCol,
  Gt as BdsIncidentBanner,
  ht as BdsInput,
  Ot as BdsLogConsole,
  Bt as BdsMessageStrip,
  Q as BdsMetricGauge,
  Ft as BdsModal,
  _t as BdsNodeMonitorCard,
  vt as BdsObjectHeader,
  Ct as BdsProcessTimeline,
  At as BdsProgressBar,
  Ht as BdsRcaDrawer,
  Nt as BdsSelect,
  kt as BdsSlider,
  St as BdsStatCard,
  oe as BdsStatusBeacon,
  ft as BdsSwitch,
  Pt as BdsTabs,
  Rt as BdsThemeProvider,
  Et as BdsValueHelp,
  v as cn,
  _e as colors,
  xt as theme,
  Oe as typography,
  Mt as useBdsTheme
};
