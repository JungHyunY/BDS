"use client";
import { clsx as be } from "clsx";
import { twMerge as ue } from "tailwind-merge";
import me, { useEffect as ne, useState as y, createContext as he, useContext as pe } from "react";
import { X as G, ChevronDown as O, Search as z, Download as ge, CheckSquare as te, Square as re, ChevronUp as de, XCircle as oe, Clock as fe, Check as J, Filter as ke, RotateCcw as je, ExternalLink as ve, Info as Ne, AlertTriangle as we, CheckCircle2 as ye, TrendingUp as Ce, TrendingDown as Se, Minus as Ee, Inbox as Ae, Calendar as Te } from "lucide-react";
const Re = {
  brand: {
    primary: {
      name: "Blueward Core Blue",
      hex: "#0066FF",
      rgb: "0, 102, 255",
      desc: "메인 브랜드 아이덴티티, 핵심 액션, 신뢰성(Trust) 및 우량 가치(Blue Chip) 상징"
    },
    electric: {
      name: "Forward Electric Cyan",
      hex: "#00C2FF",
      rgb: "0, 194, 255",
      desc: "디지털 혁신, 미래 방향성(-ward), 능동적 인터랙션 및 첨단 클라우드 기술 상징"
    }
  },
  sapphireDark: {
    950: { name: "Void Dark", hex: "#060B18", desc: "루트 캔버스 베이스" },
    900: { name: "Deep Sapphire", hex: "#0B132B", desc: "메인 다크 서피스" },
    850: { name: "Elevated Sapphire", hex: "#111C3D", desc: "플로팅 카드 레이어" },
    800: { name: "Divider Navy", hex: "#1C284E", desc: "기본 다크 외곽선" }
  },
  lightSurface: {
    canvas: { name: "Light Canvas", hex: "#F8FAFC", desc: "라이트 모드 배경" },
    card: { name: "Pure White Card", hex: "#FFFFFF", desc: "메인 화이트 카드 컨테이너" },
    border: { name: "Border Slate", hex: "#E2E8F0", desc: "라이트 모드 외곽선" },
    muted: { name: "Muted Slate", hex: "#F1F5F9", desc: "입력 필드 배경" }
  },
  semantic: {
    success: { name: "Success Mint", hex: "#10B981", desc: "정상 상태, 색인 완료" },
    warning: { name: "Warning Amber", hex: "#F59E0B", desc: "주의, 처리 대기" },
    danger: { name: "Danger Rose", hex: "#EF4444", desc: "오류, 장애 발생" },
    ai: { name: "AI Purple", hex: "#8B5CF6", desc: "AI 자율 추론, 신경망 분석" }
  }
}, Ie = Re, Le = {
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
};
function W(...n) {
  return ue(be(n));
}
var D = { exports: {} }, P = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var se;
function Pe() {
  if (se) return P;
  se = 1;
  var n = Symbol.for("react.transitional.element"), d = Symbol.for("react.fragment");
  function a(l, s, r) {
    var o = null;
    if (r !== void 0 && (o = "" + r), s.key !== void 0 && (o = "" + s.key), "key" in s) {
      r = {};
      for (var c in s)
        c !== "key" && (r[c] = s[c]);
    } else r = s;
    return s = r.ref, {
      $$typeof: n,
      type: l,
      key: o,
      ref: s !== void 0 ? s : null,
      props: r
    };
  }
  return P.Fragment = d, P.jsx = a, P.jsxs = a, P;
}
var _ = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ae;
function _e() {
  return ae || (ae = 1, process.env.NODE_ENV !== "production" && (function() {
    function n(t) {
      if (t == null) return null;
      if (typeof t == "function")
        return t.$$typeof === A ? null : t.displayName || t.name || null;
      if (typeof t == "string") return t;
      switch (t) {
        case E:
          return "Fragment";
        case R:
          return "Profiler";
        case $:
          return "StrictMode";
        case L:
          return "Suspense";
        case B:
          return "SuspenseList";
        case j:
          return "Activity";
      }
      if (typeof t == "object")
        switch (typeof t.tag == "number" && console.error(
          "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
        ), t.$$typeof) {
          case f:
            return "Portal";
          case M:
            return t.displayName || "Context";
          case S:
            return (t._context.displayName || "Context") + ".Consumer";
          case I:
            var u = t.render;
            return t = t.displayName, t || (t = u.displayName || u.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
          case b:
            return u = t.displayName || null, u !== null ? u : n(t.type) || "Memo";
          case w:
            u = t._payload, t = t._init;
            try {
              return n(t(u));
            } catch {
            }
        }
      return null;
    }
    function d(t) {
      return "" + t;
    }
    function a(t) {
      try {
        d(t);
        var u = !1;
      } catch {
        u = !0;
      }
      if (u) {
        u = console;
        var k = u.error, v = typeof Symbol == "function" && Symbol.toStringTag && t[Symbol.toStringTag] || t.constructor.name || "Object";
        return k.call(
          u,
          "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
          v
        ), d(t);
      }
    }
    function l(t) {
      if (t === E) return "<>";
      if (typeof t == "object" && t !== null && t.$$typeof === w)
        return "<...>";
      try {
        var u = n(t);
        return u ? "<" + u + ">" : "<...>";
      } catch {
        return "<...>";
      }
    }
    function s() {
      var t = V.A;
      return t === null ? null : t.getOwner();
    }
    function r() {
      return Error("react-stack-top-frame");
    }
    function o(t) {
      if (q.call(t, "key")) {
        var u = Object.getOwnPropertyDescriptor(t, "key").get;
        if (u && u.isReactWarning) return !1;
      }
      return t.key !== void 0;
    }
    function c(t, u) {
      function k() {
        K || (K = !0, console.error(
          "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
          u
        ));
      }
      k.isReactWarning = !0, Object.defineProperty(t, "key", {
        get: k,
        configurable: !0
      });
    }
    function i() {
      var t = n(this.type);
      return Q[t] || (Q[t] = !0, console.error(
        "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
      )), t = this.props.ref, t !== void 0 ? t : null;
    }
    function x(t, u, k, v, F, H) {
      var N = k.ref;
      return t = {
        $$typeof: C,
        type: t,
        key: u,
        props: k,
        _owner: v
      }, (N !== void 0 ? N : null) !== null ? Object.defineProperty(t, "ref", {
        enumerable: !1,
        get: i
      }) : Object.defineProperty(t, "ref", { enumerable: !1, value: null }), t._store = {}, Object.defineProperty(t._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: 0
      }), Object.defineProperty(t, "_debugInfo", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: null
      }), Object.defineProperty(t, "_debugStack", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: F
      }), Object.defineProperty(t, "_debugTask", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: H
      }), Object.freeze && (Object.freeze(t.props), Object.freeze(t)), t;
    }
    function g(t, u, k, v, F, H) {
      var N = u.children;
      if (N !== void 0)
        if (v)
          if (ce(N)) {
            for (v = 0; v < N.length; v++)
              p(N[v]);
            Object.freeze && Object.freeze(N);
          } else
            console.error(
              "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
            );
        else p(N);
      if (q.call(u, "key")) {
        N = n(t);
        var T = Object.keys(u).filter(function(xe) {
          return xe !== "key";
        });
        v = 0 < T.length ? "{key: someKey, " + T.join(": ..., ") + ": ...}" : "{key: someKey}", ee[N + v] || (T = 0 < T.length ? "{" + T.join(": ..., ") + ": ...}" : "{}", console.error(
          `A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`,
          v,
          N,
          T,
          N
        ), ee[N + v] = !0);
      }
      if (N = null, k !== void 0 && (a(k), N = "" + k), o(u) && (a(u.key), N = "" + u.key), "key" in u) {
        k = {};
        for (var U in u)
          U !== "key" && (k[U] = u[U]);
      } else k = u;
      return N && c(
        k,
        typeof t == "function" ? t.displayName || t.name || "Unknown" : t
      ), x(
        t,
        N,
        k,
        s(),
        F,
        H
      );
    }
    function p(t) {
      m(t) ? t._store && (t._store.validated = 1) : typeof t == "object" && t !== null && t.$$typeof === w && (t._payload.status === "fulfilled" ? m(t._payload.value) && t._payload.value._store && (t._payload.value._store.validated = 1) : t._store && (t._store.validated = 1));
    }
    function m(t) {
      return typeof t == "object" && t !== null && t.$$typeof === C;
    }
    var h = me, C = Symbol.for("react.transitional.element"), f = Symbol.for("react.portal"), E = Symbol.for("react.fragment"), $ = Symbol.for("react.strict_mode"), R = Symbol.for("react.profiler"), S = Symbol.for("react.consumer"), M = Symbol.for("react.context"), I = Symbol.for("react.forward_ref"), L = Symbol.for("react.suspense"), B = Symbol.for("react.suspense_list"), b = Symbol.for("react.memo"), w = Symbol.for("react.lazy"), j = Symbol.for("react.activity"), A = Symbol.for("react.client.reference"), V = h.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, q = Object.prototype.hasOwnProperty, ce = Array.isArray, Y = console.createTask ? console.createTask : function() {
      return null;
    };
    h = {
      react_stack_bottom_frame: function(t) {
        return t();
      }
    };
    var K, Q = {}, X = h.react_stack_bottom_frame.bind(
      h,
      r
    )(), Z = Y(l(r)), ee = {};
    _.Fragment = E, _.jsx = function(t, u, k) {
      var v = 1e4 > V.recentlyCreatedOwnerStacks++;
      return g(
        t,
        u,
        k,
        !1,
        v ? Error("react-stack-top-frame") : X,
        v ? Y(l(t)) : Z
      );
    }, _.jsxs = function(t, u, k) {
      var v = 1e4 > V.recentlyCreatedOwnerStacks++;
      return g(
        t,
        u,
        k,
        !0,
        v ? Error("react-stack-top-frame") : X,
        v ? Y(l(t)) : Z
      );
    };
  })()), _;
}
var le;
function $e() {
  return le || (le = 1, process.env.NODE_ENV === "production" ? D.exports = Pe() : D.exports = _e()), D.exports;
}
var e = $e();
function Ve({
  children: n,
  variant: d = "primary",
  // 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost'
  size: a = "md",
  // 'sm' | 'md' | 'lg'
  icon: l,
  disabled: s = !1,
  loading: r = !1,
  onClick: o,
  className: c = "",
  type: i = "button",
  ...x
}) {
  const g = "inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 focus:outline-none disabled:opacity-40 disabled:cursor-not-allowed select-none active:scale-[0.98]", p = {
    sm: "px-3 py-1.5 text-[11px] gap-1.5",
    md: "px-4 py-2 text-xs gap-2",
    lg: "px-5 py-2.5 text-sm gap-2.5"
  }, m = {
    primary: "bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white shadow-md shadow-blue-500/25 border border-white/10 hover:shadow-blue-500/40",
    secondary: "bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 shadow-sm",
    outline: "bg-transparent hover:bg-blue-50 dark:hover:bg-blue-950/40 text-blue-600 dark:text-blue-400 border border-blue-300 dark:border-blue-500/40 hover:border-blue-500",
    danger: "bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/60 dark:hover:bg-rose-900/80 text-rose-700 dark:text-rose-300 border border-rose-300 dark:border-rose-800/60",
    ghost: "bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800/60 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
  };
  return /* @__PURE__ */ e.jsxs(
    "button",
    {
      type: i,
      disabled: s || r,
      onClick: o,
      className: `${g} ${p[a] || p.md} ${m[d] || m.primary} ${c}`,
      ...x,
      children: [
        r ? /* @__PURE__ */ e.jsx("span", { className: "w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" }) : l && /* @__PURE__ */ e.jsx(l, { className: "w-3.5 h-3.5 shrink-0" }),
        /* @__PURE__ */ e.jsx("span", { children: n })
      ]
    }
  );
}
function Ye({
  children: n,
  variant: d = "brand",
  // 'brand' | 'forward' | 'success' | 'warning' | 'danger' | 'neutral'
  size: a = "md",
  // 'sm' | 'md'
  icon: l,
  className: s = ""
}) {
  const r = {
    sm: "text-[9px] px-1.5 py-0.5 gap-1",
    md: "text-[10px] px-2.5 py-0.5 gap-1.5"
  }, o = {
    brand: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/80 dark:text-blue-300 dark:border-blue-800/60",
    forward: "bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-950/80 dark:text-cyan-300 dark:border-cyan-800/60 font-semibold",
    success: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/80 dark:text-emerald-300 dark:border-emerald-800/60",
    warning: "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/80 dark:text-amber-300 dark:border-amber-800/60",
    danger: "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/80 dark:text-rose-300 dark:border-rose-800/60",
    neutral: "bg-slate-100 text-slate-700 border-slate-300 dark:bg-slate-800/80 dark:text-slate-300 dark:border-slate-700/60"
  };
  return /* @__PURE__ */ e.jsxs(
    "span",
    {
      className: `inline-flex items-center font-mono rounded-full tracking-wide shadow-sm border ${r[a] || r.md} ${o[d] || o.brand} ${s}`,
      children: [
        l && /* @__PURE__ */ e.jsx(l, { className: "w-2.5 h-2.5 shrink-0" }),
        /* @__PURE__ */ e.jsx("span", { children: n })
      ]
    }
  );
}
function He({
  children: n,
  title: d,
  subtitle: a,
  icon: l,
  badge: s,
  action: r,
  className: o = "",
  headerClassName: c = "",
  bodyClassName: i = ""
}) {
  return /* @__PURE__ */ e.jsxs("div", { className: `bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col ${o}`, children: [
    (d || l || s || r) && /* @__PURE__ */ e.jsxs("div", { className: `px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-950/40 ${c}`, children: [
      /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2.5", children: [
        l && /* @__PURE__ */ e.jsx("div", { className: "w-7 h-7 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0", children: /* @__PURE__ */ e.jsx(l, { className: "w-3.5 h-3.5" }) }),
        /* @__PURE__ */ e.jsxs("div", { children: [
          /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2", children: [
            d && /* @__PURE__ */ e.jsx("h3", { className: "text-xs font-bold text-slate-900 dark:text-slate-200 uppercase tracking-wider", children: d }),
            s
          ] }),
          a && /* @__PURE__ */ e.jsx("p", { className: "text-[11px] text-slate-500 dark:text-slate-400", children: a })
        ] })
      ] }),
      r && /* @__PURE__ */ e.jsx("div", { children: r })
    ] }),
    /* @__PURE__ */ e.jsx("div", { className: `p-4 flex-1 ${i}`, children: n })
  ] });
}
function Ue({
  label: n,
  helperText: d,
  error: a,
  icon: l,
  type: s = "text",
  placeholder: r,
  value: o,
  onChange: c,
  disabled: i = !1,
  className: x = "",
  ...g
}) {
  return /* @__PURE__ */ e.jsxs("div", { className: "w-full space-y-1.5 text-xs", children: [
    n && /* @__PURE__ */ e.jsx("label", { className: "block font-semibold text-slate-700 dark:text-slate-300", children: n }),
    /* @__PURE__ */ e.jsxs("div", { className: "relative flex items-center", children: [
      l && /* @__PURE__ */ e.jsx("div", { className: "absolute left-3.5 pointer-events-none text-slate-400", children: /* @__PURE__ */ e.jsx(l, { className: "w-4 h-4" }) }),
      /* @__PURE__ */ e.jsx(
        "input",
        {
          type: s,
          value: o,
          onChange: c,
          placeholder: r,
          disabled: i,
          className: `w-full rounded-xl py-2.5 text-xs font-medium outline-none transition ${l ? "pl-10 pr-3.5" : "px-3.5"} ${a ? "bg-rose-50 border border-rose-300 text-rose-900 dark:bg-rose-950/50 dark:border-rose-800 dark:text-rose-100" : "bg-slate-50 border border-slate-300 text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:bg-white dark:bg-slate-950 dark:border-slate-800 dark:text-slate-100 dark:placeholder-slate-600 dark:focus:border-blue-500"} ${i ? "opacity-50 cursor-not-allowed" : ""} ${x}`,
          ...g
        }
      )
    ] }),
    a ? /* @__PURE__ */ e.jsx("p", { className: "text-[11px] text-rose-600 dark:text-rose-400 font-medium", children: a }) : d ? /* @__PURE__ */ e.jsx("p", { className: "text-[11px] text-slate-500 dark:text-slate-400", children: d }) : null
  ] });
}
function We({ checked: n = !1, onChange: d, label: a, description: l, disabled: s = !1 }) {
  return /* @__PURE__ */ e.jsxs("label", { className: "flex items-start gap-3 cursor-pointer select-none", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "relative inline-flex items-center mt-0.5", children: [
      /* @__PURE__ */ e.jsx(
        "input",
        {
          type: "checkbox",
          checked: n,
          onChange: (r) => !s && d && d(r.target.checked),
          disabled: s,
          className: "sr-only peer"
        }
      ),
      /* @__PURE__ */ e.jsx("div", { className: "w-9 h-5 bg-slate-300 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600" })
    ] }),
    (a || l) && /* @__PURE__ */ e.jsxs("div", { children: [
      a && /* @__PURE__ */ e.jsx("span", { className: "block text-xs font-semibold text-slate-800 dark:text-slate-200", children: a }),
      l && /* @__PURE__ */ e.jsx("span", { className: "block text-[11px] text-slate-500 dark:text-slate-400", children: l })
    ] })
  ] });
}
function Ge({
  label: n,
  value: d,
  min: a = 0,
  max: l = 100,
  step: s = 1,
  unit: r = "",
  onChange: o,
  disabled: c = !1
}) {
  return /* @__PURE__ */ e.jsxs("div", { className: "w-full space-y-1.5 text-xs", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex justify-between items-center font-medium", children: [
      /* @__PURE__ */ e.jsx("span", { className: "text-slate-700 dark:text-slate-300", children: n }),
      /* @__PURE__ */ e.jsxs("span", { className: "font-mono font-bold text-blue-600 dark:text-blue-400", children: [
        d,
        r
      ] })
    ] }),
    /* @__PURE__ */ e.jsx(
      "input",
      {
        type: "range",
        min: a,
        max: l,
        step: s,
        value: d,
        onChange: (i) => o && o(Number(i.target.value)),
        disabled: c,
        className: "w-full accent-blue-600 cursor-pointer disabled:opacity-50"
      }
    )
  ] });
}
function ze({
  isOpen: n = !1,
  onClose: d,
  title: a = "Modal Dialog",
  children: l,
  footer: s,
  size: r = "md",
  // 'sm' | 'md' | 'lg' | 'xl'
  className: o = ""
}) {
  if (ne(() => {
    const i = (x) => {
      x.key === "Escape" && n && d && d();
    };
    return window.addEventListener("keydown", i), () => window.removeEventListener("keydown", i);
  }, [n, d]), !n) return null;
  const c = {
    sm: "max-w-md",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl"
  };
  return /* @__PURE__ */ e.jsx(
    "div",
    {
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": "bds-modal-title",
      className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fadeIn",
      onClick: d,
      children: /* @__PURE__ */ e.jsxs(
        "div",
        {
          className: W(
            "w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] transition-all",
            c[r],
            o
          ),
          onClick: (i) => i.stopPropagation(),
          children: [
            /* @__PURE__ */ e.jsxs("div", { className: "p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between", children: [
              /* @__PURE__ */ e.jsx("h3", { id: "bds-modal-title", className: "text-base font-bold text-slate-900 dark:text-white", children: a }),
              /* @__PURE__ */ e.jsx(
                "button",
                {
                  type: "button",
                  onClick: d,
                  "aria-label": "Close Dialog",
                  className: "p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition",
                  children: /* @__PURE__ */ e.jsx(G, { className: "w-4 h-4" })
                }
              )
            ] }),
            /* @__PURE__ */ e.jsx("div", { className: "p-5 overflow-y-auto text-xs leading-relaxed text-slate-700 dark:text-slate-300", children: l }),
            s && /* @__PURE__ */ e.jsx("div", { className: "p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 flex items-center justify-end gap-2", children: s })
          ]
        }
      )
    }
  );
}
function Je({
  label: n,
  value: d,
  onChange: a,
  options: l = [],
  placeholder: s = "Select an option...",
  disabled: r = !1,
  className: o = ""
}) {
  return /* @__PURE__ */ e.jsxs("div", { className: `space-y-1 ${o}`, children: [
    n && /* @__PURE__ */ e.jsx("label", { className: "text-[11px] font-semibold text-slate-500 uppercase tracking-wider block", children: n }),
    /* @__PURE__ */ e.jsxs("div", { className: "relative", children: [
      /* @__PURE__ */ e.jsxs(
        "select",
        {
          value: d,
          onChange: (c) => a && a(c.target.value),
          disabled: r,
          className: "w-full appearance-none rounded-xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-xs px-3 py-2 pr-8 outline-none focus:border-blue-600 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition",
          children: [
            s && /* @__PURE__ */ e.jsx("option", { value: "", children: s }),
            l.map((c) => /* @__PURE__ */ e.jsx("option", { value: c.value || c, children: c.label || c }, c.value || c))
          ]
        }
      ),
      /* @__PURE__ */ e.jsx(O, { className: "w-4 h-4 text-slate-400 absolute right-2.5 top-2.5 pointer-events-none" })
    ] })
  ] });
}
function qe({
  title: n = "PO-2026-08892",
  subtitle: d = "Global Supply Chain Purchase Order",
  status: a = { label: "Approved", variant: "success" },
  attributes: l = [
    { label: "Vendor", value: "Blueward Tech Co., Ltd." },
    { label: "Created By", value: "Sarah Jenkins (Procurement)" },
    { label: "Posting Date", value: "2026-09-02" },
    { label: "Payment Terms", value: "Net 30 Days" }
  ],
  kpis: s = [
    { label: "Total Value", value: "₩ 42,500,000", change: "+12.5%", isPositive: !0 },
    { label: "Delivered Qty", value: "92.4%", subtext: "462 / 500 EA" }
  ],
  actions: r,
  className: o = ""
}) {
  const c = (i) => {
    switch (i) {
      case "success":
        return "bg-emerald-50 text-emerald-700 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800";
      case "warning":
        return "bg-amber-50 text-amber-700 border-amber-300 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800";
      case "error":
        return "bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-950 dark:text-rose-300 dark:border-rose-800";
      default:
        return "bg-blue-50 text-blue-700 border-blue-300 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800";
    }
  };
  return /* @__PURE__ */ e.jsxs("div", { className: `p-6 rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm transition-all ${o}`, children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-start justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800", children: [
      /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ e.jsx("h2", { className: "text-xl font-extrabold text-slate-900 dark:text-white tracking-tight font-sans", children: n }),
          a && /* @__PURE__ */ e.jsx("span", { className: `text-xs px-2.5 py-0.5 rounded-full font-bold border ${c(a.variant)}`, children: a.label })
        ] }),
        d && /* @__PURE__ */ e.jsx("p", { className: "text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium", children: d })
      ] }),
      r && /* @__PURE__ */ e.jsx("div", { className: "flex items-center gap-2", children: r })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "grid grid-cols-12 gap-6 pt-5", children: [
      /* @__PURE__ */ e.jsx("div", { className: "col-span-8 grid grid-cols-2 gap-y-3.5 gap-x-6", children: l.map((i, x) => /* @__PURE__ */ e.jsxs("div", { className: "flex flex-col", children: [
        /* @__PURE__ */ e.jsx("span", { className: "text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider", children: i.label }),
        /* @__PURE__ */ e.jsx("span", { className: "text-xs font-bold text-slate-800 dark:text-slate-200 mt-0.5 font-sans", children: i.value })
      ] }, x)) }),
      /* @__PURE__ */ e.jsx("div", { className: "col-span-4 flex items-center justify-end gap-3 border-l border-slate-100 dark:border-slate-800 pl-6", children: s.map((i, x) => /* @__PURE__ */ e.jsxs("div", { className: "p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 text-right min-w-[120px]", children: [
        /* @__PURE__ */ e.jsx("span", { className: "text-[10px] font-semibold text-slate-400 dark:text-slate-500 block", children: i.label }),
        /* @__PURE__ */ e.jsx("span", { className: "text-base font-extrabold text-slate-900 dark:text-white font-mono block mt-0.5", children: i.value }),
        i.change && /* @__PURE__ */ e.jsx("span", { className: `text-[10px] font-bold font-mono ${i.isPositive ? "text-emerald-600" : "text-rose-600"}`, children: i.change }),
        i.subtext && /* @__PURE__ */ e.jsx("span", { className: "text-[10px] text-slate-400 block font-mono", children: i.subtext })
      ] }, x)) })
    ] })
  ] });
}
function Ke({
  columns: n = [
    { key: "id", title: "Document ID", sortable: !0, width: "130px" },
    { key: "name", title: "Material / Description", sortable: !0 },
    { key: "costCenter", title: "Cost Center", sortable: !0 },
    { key: "amount", title: "Net Amount", sortable: !0, align: "right" },
    { key: "status", title: "Posting Status", sortable: !0, width: "120px" }
  ],
  data: d = [],
  selectable: a = !0,
  onSelectRow: l,
  pageSize: s = 5,
  className: r = ""
}) {
  var B;
  const [o, c] = y(""), [i, x] = y(((B = n[0]) == null ? void 0 : B.key) || ""), [g, p] = y("asc"), [m, h] = y([]), [C, f] = y(1), E = d.filter((b) => {
    if (!o) return !0;
    const w = o.toLowerCase();
    return Object.values(b).some((j) => String(j).toLowerCase().includes(w));
  }), $ = [...E].sort((b, w) => {
    if (!i) return 0;
    const j = b[i], A = w[i];
    return typeof j == "number" ? g === "asc" ? j - A : A - j : g === "asc" ? String(j).localeCompare(String(A)) : String(A).localeCompare(String(j));
  }), R = Math.ceil($.length / s) || 1, S = $.slice((C - 1) * s, C * s), M = (b) => {
    i === b ? p(g === "asc" ? "desc" : "asc") : (x(b), p("asc"));
  }, I = () => {
    if (m.length === S.length)
      h([]), l && l([]);
    else {
      const b = S.map((w) => w.id);
      h(b), l && l(b);
    }
  }, L = (b) => {
    let w;
    m.includes(b) ? w = m.filter((j) => j !== b) : w = [...m, b], h(w), l && l(w);
  };
  return /* @__PURE__ */ e.jsxs("div", { className: `rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col ${r}`, children: [
    /* @__PURE__ */ e.jsxs("div", { className: "p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "relative flex-1 max-w-sm", children: [
        /* @__PURE__ */ e.jsx(z, { className: "w-4 h-4 absolute left-3.5 top-3 text-slate-400" }),
        /* @__PURE__ */ e.jsx(
          "input",
          {
            type: "text",
            value: o,
            onChange: (b) => {
              c(b.target.value), f(1);
            },
            placeholder: "Search items, cost centers, codes...",
            className: "w-full bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs outline-none focus:border-blue-600 dark:focus:border-blue-500 text-slate-800 dark:text-slate-100 placeholder-slate-400 transition"
          }
        )
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ e.jsx("span", { className: "text-xs text-slate-500 font-medium", children: m.length > 0 ? `${m.length} items selected` : `Total ${E.length} entries` }),
        /* @__PURE__ */ e.jsxs(
          "button",
          {
            onClick: () => alert(`Exported ${E.length} records to Excel/CSV`),
            className: "flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:bg-slate-50 transition",
            children: [
              /* @__PURE__ */ e.jsx(ge, { className: "w-3.5 h-3.5 text-blue-600" }),
              "Export"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ e.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ e.jsxs("table", { className: "w-full text-left text-xs border-collapse", children: [
      /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsxs("tr", { className: "border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 text-slate-500 dark:text-slate-400 uppercase tracking-wider font-bold", children: [
        a && /* @__PURE__ */ e.jsx("th", { className: "p-3.5 w-10 text-center", children: /* @__PURE__ */ e.jsx("button", { onClick: I, className: "text-slate-400 hover:text-blue-600", children: m.length === S.length && S.length > 0 ? /* @__PURE__ */ e.jsx(te, { className: "w-4 h-4 text-blue-600" }) : /* @__PURE__ */ e.jsx(re, { className: "w-4 h-4" }) }) }),
        n.map((b) => /* @__PURE__ */ e.jsx(
          "th",
          {
            style: { width: b.width },
            onClick: () => b.sortable && M(b.key),
            className: `p-3.5 ${b.sortable ? "cursor-pointer select-none hover:text-blue-600 transition" : ""} ${b.align === "right" ? "text-right" : "text-left"}`,
            children: /* @__PURE__ */ e.jsxs("div", { className: `flex items-center gap-1.5 ${b.align === "right" ? "justify-end" : "justify-start"}`, children: [
              /* @__PURE__ */ e.jsx("span", { children: b.title }),
              b.sortable && i === b.key && (g === "asc" ? /* @__PURE__ */ e.jsx(de, { className: "w-3.5 h-3.5 text-blue-600" }) : /* @__PURE__ */ e.jsx(O, { className: "w-3.5 h-3.5 text-blue-600" }))
            ] })
          },
          b.key
        ))
      ] }) }),
      /* @__PURE__ */ e.jsx("tbody", { className: "divide-y divide-slate-100 dark:divide-slate-800", children: S.length === 0 ? /* @__PURE__ */ e.jsx("tr", { children: /* @__PURE__ */ e.jsx("td", { colSpan: n.length + (a ? 1 : 0), className: "p-8 text-center text-slate-400", children: "No matching records found." }) }) : S.map((b) => {
        const w = m.includes(b.id);
        return /* @__PURE__ */ e.jsxs(
          "tr",
          {
            className: `transition-colors ${w ? "bg-blue-50/60 dark:bg-blue-950/30" : "hover:bg-slate-50/60 dark:hover:bg-slate-800/40"}`,
            children: [
              a && /* @__PURE__ */ e.jsx("td", { className: "p-3.5 text-center", children: /* @__PURE__ */ e.jsx("button", { onClick: () => L(b.id), className: "text-slate-400 hover:text-blue-600", children: w ? /* @__PURE__ */ e.jsx(te, { className: "w-4 h-4 text-blue-600" }) : /* @__PURE__ */ e.jsx(re, { className: "w-4 h-4" }) }) }),
              n.map((j) => /* @__PURE__ */ e.jsx(
                "td",
                {
                  className: `p-3.5 text-slate-800 dark:text-slate-200 font-sans ${j.align === "right" ? "text-right font-mono font-bold" : ""}`,
                  children: j.key === "status" ? /* @__PURE__ */ e.jsx(
                    "span",
                    {
                      className: `px-2 py-0.5 rounded-full text-[10px] font-bold border ${b[j.key] === "Posted" || b[j.key] === "Active" ? "bg-emerald-50 text-emerald-700 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-300" : b[j.key] === "Pending" ? "bg-amber-50 text-amber-700 border-amber-300 dark:bg-amber-950 dark:text-amber-300" : "bg-slate-100 text-slate-700 border-slate-300 dark:bg-slate-800 dark:text-slate-300"}`,
                      children: b[j.key]
                    }
                  ) : b[j.key]
                },
                j.key
              ))
            ]
          },
          b.id
        );
      }) })
    ] }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "p-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500", children: [
      /* @__PURE__ */ e.jsxs("span", { children: [
        "Page ",
        C,
        " of ",
        R
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ e.jsx(
          "button",
          {
            onClick: () => f((b) => Math.max(b - 1, 1)),
            disabled: C === 1,
            className: "px-3 py-1 rounded-lg border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-950 disabled:opacity-40 hover:bg-slate-50 transition",
            children: "Prev"
          }
        ),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            onClick: () => f((b) => Math.min(b + 1, R)),
            disabled: C === R,
            className: "px-3 py-1 rounded-lg border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-950 disabled:opacity-40 hover:bg-slate-50 transition",
            children: "Next"
          }
        )
      ] })
    ] })
  ] });
}
function Qe({
  steps: n = [
    { id: 1, title: "Purchase Requisition Created", actor: "John Doe", timestamp: "2026-09-01 09:15", status: "completed" },
    { id: 2, title: "Department Manager Approved", actor: "Finance Mgr. Kim", timestamp: "2026-09-01 14:30", status: "completed" },
    { id: 3, title: "ERP Automatic Budget Validation", actor: "SAP S/4HANA System", timestamp: "2026-09-02 08:00", status: "in_progress", message: "Verifying Q3 Cost Center limits..." },
    { id: 4, title: "Vendor PO Transmission", actor: "EDI Gateway", status: "pending" }
  ],
  orientation: d = "vertical",
  // 'vertical' | 'horizontal'
  className: a = ""
}) {
  const l = (s) => {
    switch (s) {
      case "completed":
        return /* @__PURE__ */ e.jsx("div", { className: "w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/20", children: /* @__PURE__ */ e.jsx(J, { className: "w-4 h-4" }) });
      case "in_progress":
        return /* @__PURE__ */ e.jsx("div", { className: "w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-500/25 animate-pulse", children: /* @__PURE__ */ e.jsx(fe, { className: "w-4 h-4" }) });
      case "rejected":
        return /* @__PURE__ */ e.jsx("div", { className: "w-8 h-8 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-md shadow-rose-500/20", children: /* @__PURE__ */ e.jsx(oe, { className: "w-4 h-4" }) });
      default:
        return /* @__PURE__ */ e.jsx("div", { className: "w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-400 flex items-center justify-center", children: /* @__PURE__ */ e.jsx("span", { className: "w-2 h-2 rounded-full bg-slate-400" }) });
    }
  };
  return /* @__PURE__ */ e.jsxs("div", { className: `p-6 rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm ${a}`, children: [
    /* @__PURE__ */ e.jsx("h3", { className: "text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-6", children: "Business Approval & Transaction Process Flow" }),
    /* @__PURE__ */ e.jsx("div", { className: "space-y-6 relative before:absolute before:left-4 before:top-4 before:bottom-4 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800", children: n.map((s, r) => /* @__PURE__ */ e.jsxs("div", { className: "flex items-start gap-4 relative z-10 group", children: [
      l(s.status),
      /* @__PURE__ */ e.jsxs("div", { className: "flex-1 bg-slate-50 dark:bg-slate-950/60 p-4 rounded-xl border border-slate-200/80 dark:border-slate-800", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ e.jsx("h4", { className: "text-xs font-bold text-slate-900 dark:text-white", children: s.title }),
          s.timestamp && /* @__PURE__ */ e.jsx("span", { className: "text-[10px] font-mono text-slate-400", children: s.timestamp })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2 mt-1", children: [
          /* @__PURE__ */ e.jsxs("span", { className: "text-[11px] text-slate-500 font-medium", children: [
            "Actor: ",
            /* @__PURE__ */ e.jsx("strong", { children: s.actor })
          ] }),
          /* @__PURE__ */ e.jsx(
            "span",
            {
              className: `text-[10px] px-2 py-0.2 rounded-full font-bold uppercase ${s.status === "completed" ? "text-emerald-700 bg-emerald-50 dark:bg-emerald-950 dark:text-emerald-300" : s.status === "in_progress" ? "text-blue-700 bg-blue-50 dark:bg-blue-950 dark:text-blue-300" : "text-slate-500 bg-slate-100 dark:bg-slate-800"}`,
              children: s.status
            }
          )
        ] }),
        s.message && /* @__PURE__ */ e.jsx("p", { className: "text-[11px] text-blue-600 dark:text-blue-400 mt-2 font-mono bg-blue-50/50 dark:bg-blue-950/40 p-2 rounded-lg border border-blue-200/50 dark:border-blue-900/40", children: s.message })
      ] })
    ] }, s.id || r)) })
  ] });
}
function Xe({
  onSearch: n,
  onReset: d,
  className: a = ""
}) {
  const [l, s] = y(!0), [r, o] = y({
    companyCode: "1000 - Blueward HQ",
    costCenter: "",
    fiscalYear: "2026",
    documentType: "All",
    postingDateFrom: "2026-09-01",
    postingDateTo: "2026-09-30"
  }), c = (x, g) => {
    o((p) => ({ ...p, [x]: g }));
  }, i = () => {
    o({
      companyCode: "1000 - Blueward HQ",
      costCenter: "",
      fiscalYear: "2026",
      documentType: "All",
      postingDateFrom: "",
      postingDateTo: ""
    }), d && d();
  };
  return /* @__PURE__ */ e.jsxs("div", { className: `p-5 rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm transition ${a}`, children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2 text-slate-800 dark:text-slate-200 font-bold text-xs", children: [
        /* @__PURE__ */ e.jsx(ke, { className: "w-4 h-4 text-blue-600" }),
        /* @__PURE__ */ e.jsx("span", { children: "Enterprise Adaptable Filter Bar (SAP Fiori Spec)" })
      ] }),
      /* @__PURE__ */ e.jsxs(
        "button",
        {
          onClick: () => s(!l),
          className: "flex items-center gap-1 text-xs text-slate-500 hover:text-blue-600 font-medium",
          children: [
            /* @__PURE__ */ e.jsx("span", { children: l ? "Hide Filters" : "Show Filters" }),
            l ? /* @__PURE__ */ e.jsx(de, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ e.jsx(O, { className: "w-3.5 h-3.5" })
          ]
        }
      )
    ] }),
    l && /* @__PURE__ */ e.jsxs("div", { className: "pt-4 space-y-4", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "grid grid-cols-3 gap-4", children: [
        /* @__PURE__ */ e.jsxs("div", { children: [
          /* @__PURE__ */ e.jsx("label", { className: "text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-1", children: "Company Code" }),
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              value: r.companyCode,
              onChange: (x) => c("companyCode", x.target.value),
              className: "w-full text-xs p-2 rounded-xl border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 outline-none focus:border-blue-600"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { children: [
          /* @__PURE__ */ e.jsx("label", { className: "text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-1", children: "Cost Center / WBS Element" }),
          /* @__PURE__ */ e.jsx(
            "input",
            {
              type: "text",
              value: r.costCenter,
              placeholder: "e.g. CC-DEV-2026",
              onChange: (x) => c("costCenter", x.target.value),
              className: "w-full text-xs p-2 rounded-xl border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 outline-none focus:border-blue-600"
            }
          )
        ] }),
        /* @__PURE__ */ e.jsxs("div", { children: [
          /* @__PURE__ */ e.jsx("label", { className: "text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-1", children: "Document Type" }),
          /* @__PURE__ */ e.jsxs(
            "select",
            {
              value: r.documentType,
              onChange: (x) => c("documentType", x.target.value),
              className: "w-full text-xs p-2 rounded-xl border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 outline-none focus:border-blue-600 cursor-pointer",
              children: [
                /* @__PURE__ */ e.jsx("option", { value: "All", children: "All Types" }),
                /* @__PURE__ */ e.jsx("option", { value: "KR", children: "KR - Vendor Invoice" }),
                /* @__PURE__ */ e.jsx("option", { value: "KZ", children: "KZ - Vendor Payment" }),
                /* @__PURE__ */ e.jsx("option", { value: "DR", children: "DR - Customer Invoice" }),
                /* @__PURE__ */ e.jsx("option", { value: "SA", children: "SA - General GL Entry" })
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between pt-2", children: [
        /* @__PURE__ */ e.jsx("span", { className: "text-[11px] text-slate-400 font-mono", children: "6 Filter Criteria Configured" }),
        /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              onClick: i,
              className: "flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-300 text-xs font-semibold hover:bg-slate-50 transition",
              children: [
                /* @__PURE__ */ e.jsx(je, { className: "w-3.5 h-3.5" }),
                "Reset"
              ]
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              onClick: () => n && n(r),
              className: "flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-md shadow-blue-500/25 transition",
              children: [
                /* @__PURE__ */ e.jsx(z, { className: "w-3.5 h-3.5" }),
                "Execute Query (Go)"
              ]
            }
          )
        ] })
      ] })
    ] })
  ] });
}
function Ze({
  label: n = "General Ledger Account (F4 Help)",
  value: d = "",
  onChange: a,
  options: l = [
    { code: "1000100", name: "Cash on Hand (KRW)", category: "Assets", balance: "₩ 1,240,000,000" },
    { code: "1000200", name: "Standard Chartered Bank Account", category: "Assets", balance: "₩ 8,920,000,000" },
    { code: "2100100", name: "Accounts Payable - Domestic Trade", category: "Liabilities", balance: "₩ 450,000,000" },
    { code: "5000100", name: "Software Cloud License Expenses", category: "Expenses", balance: "₩ 68,000,000" },
    { code: "5000200", name: "AI Infrastructure & GPU Cloud", category: "Expenses", balance: "₩ 125,000,000" }
  ],
  placeholder: s = "Select Master Data Code..."
}) {
  const [r, o] = y(!1), [c, i] = y(""), [x, g] = y(null), p = l.filter(
    (h) => h.code.toLowerCase().includes(c.toLowerCase()) || h.name.toLowerCase().includes(c.toLowerCase())
  ), m = () => {
    x && a && a(x.code, x), o(!1);
  };
  return /* @__PURE__ */ e.jsxs("div", { className: "space-y-1", children: [
    n && /* @__PURE__ */ e.jsx("label", { className: "text-[11px] font-semibold text-slate-500 uppercase tracking-wider block", children: n }),
    /* @__PURE__ */ e.jsxs("div", { className: "relative flex items-center", children: [
      /* @__PURE__ */ e.jsx(
        "input",
        {
          type: "text",
          value: d,
          readOnly: !0,
          onClick: () => o(!0),
          placeholder: s,
          className: "w-full text-xs font-mono font-bold p-2.5 pr-10 rounded-xl border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 cursor-pointer hover:border-blue-500 transition"
        }
      ),
      /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          onClick: () => o(!0),
          className: "absolute right-2 p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-slate-200 dark:hover:bg-slate-800 transition",
          title: "F4 Master Data Value Help",
          children: /* @__PURE__ */ e.jsx(ve, { className: "w-4 h-4" })
        }
      )
    ] }),
    r && /* @__PURE__ */ e.jsx("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fadeIn", children: /* @__PURE__ */ e.jsxs("div", { className: "w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between", children: [
        /* @__PURE__ */ e.jsxs("div", { children: [
          /* @__PURE__ */ e.jsx("h3", { className: "text-sm font-bold text-slate-900 dark:text-white", children: "Master Data Search Help (F4 Value Help)" }),
          /* @__PURE__ */ e.jsx("p", { className: "text-[11px] text-slate-500", children: "Select an authorized Master Record to populate the document field" })
        ] }),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            onClick: () => o(!1),
            className: "p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400",
            children: /* @__PURE__ */ e.jsx(G, { className: "w-4 h-4" })
          }
        )
      ] }),
      /* @__PURE__ */ e.jsx("div", { className: "p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950", children: /* @__PURE__ */ e.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ e.jsx(z, { className: "w-4 h-4 absolute left-3.5 top-3 text-slate-400" }),
        /* @__PURE__ */ e.jsx(
          "input",
          {
            type: "text",
            value: c,
            onChange: (h) => i(h.target.value),
            placeholder: "Filter by account code, name, category...",
            className: "w-full text-xs pl-9 pr-4 py-2 rounded-xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 outline-none focus:border-blue-600",
            autoFocus: !0
          }
        )
      ] }) }),
      /* @__PURE__ */ e.jsx("div", { className: "flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 p-2", children: p.map((h) => /* @__PURE__ */ e.jsxs(
        "div",
        {
          onClick: () => g(h),
          onDoubleClick: () => {
            g(h), a && a(h.code, h), o(!1);
          },
          className: `p-3 rounded-xl cursor-pointer flex items-center justify-between transition ${(x == null ? void 0 : x.code) === h.code ? "bg-blue-50 dark:bg-blue-950/60 border border-blue-300 dark:border-blue-800" : "hover:bg-slate-50 dark:hover:bg-slate-800/60"}`,
          children: [
            /* @__PURE__ */ e.jsxs("div", { children: [
              /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ e.jsx("span", { className: "font-mono font-bold text-xs text-blue-600 dark:text-blue-400", children: h.code }),
                /* @__PURE__ */ e.jsx("span", { className: "font-bold text-xs text-slate-900 dark:text-white", children: h.name })
              ] }),
              /* @__PURE__ */ e.jsxs("span", { className: "text-[10px] text-slate-400 block mt-0.5 font-sans", children: [
                "Category: ",
                h.category
              ] })
            ] }),
            /* @__PURE__ */ e.jsx("span", { className: "font-mono text-xs font-bold text-slate-700 dark:text-slate-300", children: h.balance })
          ]
        },
        h.code
      )) }),
      /* @__PURE__ */ e.jsxs("div", { className: "p-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950", children: [
        /* @__PURE__ */ e.jsx("span", { className: "text-xs text-slate-500 font-mono", children: x ? `Selected: ${x.code} (${x.name})` : "Select an item to continue" }),
        /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ e.jsx(
            "button",
            {
              onClick: () => o(!1),
              className: "px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-800 text-xs font-semibold hover:bg-slate-100",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ e.jsxs(
            "button",
            {
              onClick: m,
              disabled: !x,
              className: "flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-bold shadow-md transition",
              children: [
                /* @__PURE__ */ e.jsx(J, { className: "w-3.5 h-3.5" }),
                "Select & Apply"
              ]
            }
          )
        ] })
      ] })
    ] }) })
  ] });
}
function et({
  type: n = "info",
  // 'info' | 'success' | 'warning' | 'error'
  title: d,
  children: a = "SAP S/4HANA Cloud synchronized 4,200 transaction records successfully.",
  onClose: l,
  actionButton: s,
  className: r = ""
}) {
  const c = ((i) => {
    switch (i) {
      case "success":
        return {
          wrapper: "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200",
          icon: /* @__PURE__ */ e.jsx(ye, { className: "w-4 h-4 text-emerald-600 shrink-0" })
        };
      case "warning":
        return {
          wrapper: "bg-amber-50 dark:bg-amber-950/60 border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200",
          icon: /* @__PURE__ */ e.jsx(we, { className: "w-4 h-4 text-amber-600 shrink-0" })
        };
      case "error":
        return {
          wrapper: "bg-rose-50 dark:bg-rose-950/60 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200",
          icon: /* @__PURE__ */ e.jsx(oe, { className: "w-4 h-4 text-rose-600 shrink-0" })
        };
      default:
        return {
          wrapper: "bg-blue-50 dark:bg-blue-950/60 border-blue-300 dark:border-blue-800 text-blue-900 dark:text-blue-200",
          icon: /* @__PURE__ */ e.jsx(Ne, { className: "w-4 h-4 text-blue-600 shrink-0" })
        };
    }
  })(n);
  return /* @__PURE__ */ e.jsxs("div", { className: `p-3.5 rounded-xl border flex items-start justify-between gap-3 text-xs ${c.wrapper} ${r}`, children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-start gap-2.5 flex-1", children: [
      c.icon,
      /* @__PURE__ */ e.jsxs("div", { children: [
        d && /* @__PURE__ */ e.jsx("h5", { className: "font-bold text-xs mb-0.5", children: d }),
        /* @__PURE__ */ e.jsx("div", { className: "font-medium text-[11px] leading-relaxed", children: a })
      ] })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
      s,
      l && /* @__PURE__ */ e.jsx("button", { onClick: l, className: "p-1 rounded-lg opacity-60 hover:opacity-100 transition", children: /* @__PURE__ */ e.jsx(G, { className: "w-3.5 h-3.5" }) })
    ] })
  ] });
}
function tt({
  title: n = "Total Revenue",
  value: d = "₩ 248,500,000",
  change: a = "+14.2%",
  changeType: l = "increase",
  // 'increase' | 'decrease' | 'neutral'
  changePeriod: s = "vs last month",
  icon: r,
  iconColor: o = "blue",
  // 'blue' | 'emerald' | 'amber' | 'purple' | 'rose'
  progress: c,
  // number 0~100 optional
  sparklineData: i = [35, 45, 40, 60, 55, 75, 70, 90],
  // optional
  className: x = ""
}) {
  const g = (m) => {
    switch (m) {
      case "emerald":
        return "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/80 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800";
      case "amber":
        return "bg-amber-50 text-amber-600 dark:bg-amber-950/80 dark:text-amber-400 border-amber-200 dark:border-amber-800";
      case "rose":
        return "bg-rose-50 text-rose-600 dark:bg-rose-950/80 dark:text-rose-400 border-rose-200 dark:border-rose-800";
      case "purple":
        return "bg-purple-50 text-purple-600 dark:bg-purple-950/80 dark:text-purple-400 border-purple-200 dark:border-purple-800";
      default:
        return "bg-blue-50 text-blue-600 dark:bg-blue-950/80 dark:text-blue-400 border-blue-200 dark:border-blue-800";
    }
  }, p = (m) => m === "increase" ? /* @__PURE__ */ e.jsxs("span", { className: "inline-flex items-center gap-1 text-[11px] font-bold font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-900", children: [
    /* @__PURE__ */ e.jsx(Ce, { className: "w-3 h-3" }),
    a
  ] }) : m === "decrease" ? /* @__PURE__ */ e.jsxs("span", { className: "inline-flex items-center gap-1 text-[11px] font-bold font-mono text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 px-2 py-0.5 rounded-full border border-rose-200 dark:border-rose-900", children: [
    /* @__PURE__ */ e.jsx(Se, { className: "w-3 h-3" }),
    a
  ] }) : /* @__PURE__ */ e.jsxs("span", { className: "inline-flex items-center gap-1 text-[11px] font-bold font-mono text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full border border-slate-200 dark:border-slate-700", children: [
    /* @__PURE__ */ e.jsx(Ee, { className: "w-3 h-3" }),
    a
  ] });
  return /* @__PURE__ */ e.jsxs("div", { className: `p-5 rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between ${x}`, children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
      /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("span", { className: "text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block", children: n }),
        /* @__PURE__ */ e.jsx("h3", { className: "text-2xl font-extrabold text-slate-900 dark:text-white font-mono mt-1 tracking-tight", children: d })
      ] }),
      r && /* @__PURE__ */ e.jsx("div", { className: `w-11 h-11 rounded-2xl flex items-center justify-center border shadow-sm ${g(o)}`, children: /* @__PURE__ */ e.jsx(r, { className: "w-5 h-5" }) })
    ] }),
    i && i.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "h-9 flex items-end gap-1.5 my-3 pt-2", children: i.map((m, h) => {
      const C = Math.max(...i), f = Math.max(m / C * 100, 15);
      return /* @__PURE__ */ e.jsx(
        "div",
        {
          className: "flex-1 bg-blue-100 dark:bg-blue-950 hover:bg-blue-500 dark:hover:bg-blue-400 rounded-t transition-all duration-200",
          style: { height: `${f}%` },
          title: `Value: ${m}`
        },
        h
      );
    }) }),
    typeof c == "number" && /* @__PURE__ */ e.jsxs("div", { className: "my-3 space-y-1", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "flex justify-between text-[11px] font-mono text-slate-400", children: [
        /* @__PURE__ */ e.jsx("span", { children: "Progress Target" }),
        /* @__PURE__ */ e.jsxs("strong", { className: "text-slate-700 dark:text-slate-200", children: [
          c,
          "%"
        ] })
      ] }),
      /* @__PURE__ */ e.jsx("div", { className: "h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden", children: /* @__PURE__ */ e.jsx(
        "div",
        {
          className: "h-full bg-blue-600 dark:bg-blue-500 rounded-full transition-all duration-500",
          style: { width: `${c}%` }
        }
      ) })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/80 text-xs", children: [
      a && p(l),
      s && /* @__PURE__ */ e.jsx("span", { className: "text-[11px] text-slate-400 dark:text-slate-500", children: s })
    ] })
  ] });
}
function rt({
  value: n = 65,
  max: d = 100,
  label: a,
  showValue: l = !0,
  size: s = "md",
  // 'sm' | 'md' | 'lg'
  variant: r = "primary",
  // 'primary' | 'success' | 'warning' | 'danger' | 'gradient'
  striped: o = !1,
  animated: c = !1,
  className: i = ""
}) {
  const x = Math.min(Math.max(n / d * 100, 0), 100), g = {
    sm: "h-1.5",
    md: "h-2.5",
    lg: "h-4 text-[10px]"
  }, p = (m) => {
    switch (m) {
      case "success":
        return "bg-emerald-500";
      case "warning":
        return "bg-amber-500";
      case "danger":
        return "bg-rose-500";
      case "gradient":
        return "bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-400";
      default:
        return "bg-blue-600 dark:bg-blue-500";
    }
  };
  return /* @__PURE__ */ e.jsxs("div", { className: `space-y-1.5 ${i}`, children: [
    (a || l) && /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between text-xs", children: [
      a && /* @__PURE__ */ e.jsx("span", { className: "font-semibold text-slate-700 dark:text-slate-300", children: a }),
      l && /* @__PURE__ */ e.jsxs("span", { className: "font-mono font-bold text-slate-500 dark:text-slate-400", children: [
        x.toFixed(0),
        "%"
      ] })
    ] }),
    /* @__PURE__ */ e.jsx("div", { className: `w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden ${g[s]} border border-slate-200/60 dark:border-slate-800/80`, children: /* @__PURE__ */ e.jsx(
      "div",
      {
        className: `h-full rounded-full transition-all duration-500 ease-out flex items-center justify-center font-bold font-mono text-white ${p(r)} ${c ? "animate-pulse" : ""}`,
        style: { width: `${x}%` },
        children: s === "lg" && x > 15 && `${x.toFixed(0)}%`
      }
    ) })
  ] });
}
function st({
  title: n = "System Activity & Audit Stream",
  items: d = [
    { id: 1, user: "Admin (System)", action: "Automated nightly database backup completed", time: "5m ago", type: "success" },
    { id: 2, user: "Sarah Jenkins", action: "Approved purchase invoice #INV-2026-901", time: "24m ago", type: "info" },
    { id: 3, user: "AI Sentinel", action: "High memory spike detected on Node-04", time: "1h ago", type: "warning" },
    { id: 4, user: "Michael Chang", action: "Deployed release v1.2.0 to Staging", time: "3h ago", type: "info" }
  ],
  maxHeight: a = "360px",
  className: l = ""
}) {
  const s = (r) => {
    switch (r) {
      case "success":
        return "bg-emerald-500 ring-4 ring-emerald-50 dark:ring-emerald-950/60";
      case "warning":
        return "bg-amber-500 ring-4 ring-amber-50 dark:ring-amber-950/60";
      case "error":
        return "bg-rose-500 ring-4 ring-rose-50 dark:ring-rose-950/60";
      default:
        return "bg-blue-600 ring-4 ring-blue-50 dark:ring-blue-950/60";
    }
  };
  return /* @__PURE__ */ e.jsxs("div", { className: `p-5 rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm flex flex-col ${l}`, children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-4", children: [
      /* @__PURE__ */ e.jsx("h3", { className: "text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200", children: n }),
      /* @__PURE__ */ e.jsx("span", { className: "text-[10px] font-mono text-slate-400", children: "Live Telemetry" })
    ] }),
    /* @__PURE__ */ e.jsx("div", { className: "overflow-y-auto space-y-4 pr-1", style: { maxHeight: a }, children: d.map((r) => /* @__PURE__ */ e.jsxs("div", { className: "flex items-start gap-3 group", children: [
      /* @__PURE__ */ e.jsx("span", { className: `w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${s(r.type)}` }),
      /* @__PURE__ */ e.jsxs("div", { className: "flex-1 text-xs", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ e.jsx("span", { className: "font-bold text-slate-800 dark:text-slate-200 font-sans", children: r.user }),
          /* @__PURE__ */ e.jsx("span", { className: "text-[10px] text-slate-400 font-mono shrink-0", children: r.time })
        ] }),
        /* @__PURE__ */ e.jsx("p", { className: "text-slate-600 dark:text-slate-400 text-[11px] mt-0.5 leading-relaxed", children: r.action })
      ] })
    ] }, r.id)) })
  ] });
}
function at({
  tabs: n = [
    { id: "overview", label: "Overview", count: null },
    { id: "analytics", label: "Analytics", count: "12" },
    { id: "reports", label: "Reports", count: null },
    { id: "settings", label: "Settings", count: null }
  ],
  activeTab: d,
  onChange: a,
  variant: l = "pills",
  // 'pills' | 'underline' | 'boxed'
  className: s = ""
}) {
  return l === "underline" ? /* @__PURE__ */ e.jsx("div", { className: `flex items-center gap-6 border-b border-slate-200 dark:border-slate-800 ${s}`, children: n.map((r) => {
    const o = d === r.id;
    return /* @__PURE__ */ e.jsxs(
      "button",
      {
        onClick: () => a && a(r.id),
        className: `pb-3 text-xs font-bold transition-all relative flex items-center gap-2 ${o ? "text-blue-600 dark:text-blue-400" : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"}`,
        children: [
          /* @__PURE__ */ e.jsx("span", { children: r.label }),
          r.count !== null && r.count !== void 0 && /* @__PURE__ */ e.jsx("span", { className: `px-1.5 py-0.2 rounded-full text-[10px] font-mono ${o ? "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300" : "bg-slate-100 text-slate-500 dark:bg-slate-800"}`, children: r.count }),
          o && /* @__PURE__ */ e.jsx("span", { className: "absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 dark:bg-blue-500 rounded-full" })
        ]
      },
      r.id
    );
  }) }) : /* @__PURE__ */ e.jsx("div", { className: `inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-950 rounded-xl border border-slate-200/80 dark:border-slate-800 ${s}`, children: n.map((r) => {
    const o = d === r.id;
    return /* @__PURE__ */ e.jsxs(
      "button",
      {
        onClick: () => a && a(r.id),
        className: `px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${o ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm" : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"}`,
        children: [
          /* @__PURE__ */ e.jsx("span", { children: r.label }),
          r.count !== null && r.count !== void 0 && /* @__PURE__ */ e.jsx("span", { className: "px-1.5 py-0.2 rounded-full text-[10px] font-mono bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300", children: r.count })
        ]
      },
      r.id
    );
  }) });
}
function Be({
  name: n = "Sarah Jenkins",
  src: d,
  size: a = "md",
  // 'sm' | 'md' | 'lg' | 'xl'
  status: l,
  // 'online' | 'offline' | 'busy' | 'away'
  className: s = ""
}) {
  const r = {
    sm: "w-7 h-7 text-[10px]",
    md: "w-9 h-9 text-xs",
    lg: "w-11 h-11 text-sm",
    xl: "w-14 h-14 text-base font-bold"
  }, o = (i) => {
    if (!i) return "BW";
    const x = i.split(" ");
    return x.length >= 2 ? `${x[0][0]}${x[1][0]}`.toUpperCase() : i.slice(0, 2).toUpperCase();
  }, c = (i) => {
    switch (i) {
      case "online":
        return "bg-emerald-500 ring-2 ring-white dark:ring-slate-900";
      case "busy":
        return "bg-rose-500 ring-2 ring-white dark:ring-slate-900";
      case "away":
        return "bg-amber-500 ring-2 ring-white dark:ring-slate-900";
      default:
        return "bg-slate-400 ring-2 ring-white dark:ring-slate-900";
    }
  };
  return /* @__PURE__ */ e.jsxs("div", { className: `relative inline-flex items-center justify-center shrink-0 ${s}`, children: [
    d ? /* @__PURE__ */ e.jsx(
      "img",
      {
        src: d,
        alt: n,
        className: `rounded-full object-cover border border-slate-200 dark:border-slate-800 ${r[a]}`
      }
    ) : /* @__PURE__ */ e.jsx("div", { className: `rounded-full bg-gradient-to-tr from-blue-600 to-cyan-500 text-white font-bold flex items-center justify-center shadow-sm ${r[a]}`, children: o(n) }),
    l && /* @__PURE__ */ e.jsx("span", { className: `absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full ${c(l)}` })
  ] });
}
function lt({ avatars: n = [], max: d = 4, size: a = "md", className: l = "" }) {
  const s = n.slice(0, d), r = n.length - d;
  return /* @__PURE__ */ e.jsxs("div", { className: `flex items-center -space-x-2 overflow-hidden ${l}`, children: [
    s.map((o, c) => /* @__PURE__ */ e.jsx(Be, { ...o, size: a, className: "ring-2 ring-white dark:ring-slate-900" }, c)),
    r > 0 && /* @__PURE__ */ e.jsxs("div", { className: "w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-mono text-xs font-bold flex items-center justify-center ring-2 ring-white dark:ring-slate-900 shadow-sm", children: [
      "+",
      r
    ] })
  ] });
}
function nt({
  title: n = "No Data Available",
  description: d = "There are currently no items matching your filter criteria.",
  icon: a = Ae,
  action: l,
  className: s = ""
}) {
  return /* @__PURE__ */ e.jsxs("div", { className: `p-10 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 text-center flex flex-col items-center justify-center space-y-3 ${s}`, children: [
    /* @__PURE__ */ e.jsx("div", { className: "w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800/80 text-slate-400 dark:text-slate-500 flex items-center justify-center shadow-inner", children: /* @__PURE__ */ e.jsx(a, { className: "w-6 h-6" }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "max-w-sm", children: [
      /* @__PURE__ */ e.jsx("h4", { className: "text-sm font-bold text-slate-800 dark:text-slate-200", children: n }),
      /* @__PURE__ */ e.jsx("p", { className: "text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed", children: d })
    ] }),
    l && /* @__PURE__ */ e.jsx("div", { className: "pt-2", children: l })
  ] });
}
function dt({
  startDate: n = "2026-09-01",
  endDate: d = "2026-09-30",
  onChange: a,
  presets: l = [
    { label: "Today (오늘)", range: ["2026-09-02", "2026-09-02"] },
    { label: "Yesterday (어제)", range: ["2026-09-01", "2026-09-01"] },
    { label: "Last 7 Days (최근 7일)", range: ["2026-08-26", "2026-09-02"] },
    { label: "Month to Date (당월)", range: ["2026-09-01", "2026-09-30"] },
    { label: "Q3 Fiscal Period (3분기)", range: ["2026-07-01", "2026-09-30"] },
    { label: "Year to Date (연간 누적)", range: ["2026-01-01", "2026-09-02"] }
  ],
  className: s = ""
}) {
  const [r, o] = y(!1), [c, i] = y("Month to Date (당월)"), [x, g] = y(n), [p, m] = y(d), h = (f) => {
    i(f.label), g(f.range[0]), m(f.range[1]), a && a(f.range[0], f.range[1]), o(!1);
  }, C = () => {
    i("Custom Range"), a && a(x, p), o(!1);
  };
  return /* @__PURE__ */ e.jsxs("div", { className: W("relative inline-block text-xs", s), children: [
    /* @__PURE__ */ e.jsxs(
      "button",
      {
        type: "button",
        onClick: () => o(!r),
        "aria-haspopup": "dialog",
        "aria-expanded": r,
        className: "flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:border-blue-500 shadow-sm transition",
        children: [
          /* @__PURE__ */ e.jsx(Te, { className: "w-4 h-4 text-blue-600 dark:text-blue-400" }),
          /* @__PURE__ */ e.jsxs("span", { className: "font-mono font-bold", children: [
            x,
            " ~ ",
            p
          ] }),
          /* @__PURE__ */ e.jsx("span", { className: "text-[10px] px-2 py-0.5 rounded-full font-semibold bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300 border border-blue-200 dark:border-blue-800", children: c }),
          /* @__PURE__ */ e.jsx(O, { className: "w-3.5 h-3.5 text-slate-400" })
        ]
      }
    ),
    r && /* @__PURE__ */ e.jsxs(
      "div",
      {
        role: "dialog",
        "aria-modal": "true",
        className: "absolute left-0 mt-2 z-50 w-80 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden p-4 space-y-4 animate-fadeIn",
        children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("span", { className: "text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2", children: "Preset Fiscal Periods" }),
            /* @__PURE__ */ e.jsx("div", { className: "grid grid-cols-2 gap-1.5", children: l.map((f) => /* @__PURE__ */ e.jsxs(
              "button",
              {
                type: "button",
                onClick: () => h(f),
                className: W(
                  "p-2 rounded-lg text-left text-[11px] font-semibold transition flex items-center justify-between",
                  c === f.label ? "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300 border border-blue-300 dark:border-blue-800" : "hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
                ),
                children: [
                  /* @__PURE__ */ e.jsx("span", { className: "truncate", children: f.label }),
                  c === f.label && /* @__PURE__ */ e.jsx(J, { className: "w-3 h-3 text-blue-600" })
                ]
              },
              f.label
            )) })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2", children: [
            /* @__PURE__ */ e.jsx("span", { className: "text-[10px] font-bold text-slate-400 uppercase tracking-wider block", children: "Custom Date Range" }),
            /* @__PURE__ */ e.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "date",
                  value: x,
                  onChange: (f) => g(f.target.value),
                  className: "w-full text-xs font-mono p-1.5 rounded-lg border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 outline-none"
                }
              ),
              /* @__PURE__ */ e.jsx(
                "input",
                {
                  type: "date",
                  value: p,
                  onChange: (f) => m(f.target.value),
                  className: "w-full text-xs font-mono p-1.5 rounded-lg border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 outline-none"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800", children: [
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                onClick: () => o(!1),
                className: "px-3 py-1 rounded-lg border border-slate-300 dark:border-slate-800 text-xs font-semibold hover:bg-slate-100",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ e.jsx(
              "button",
              {
                type: "button",
                onClick: C,
                className: "px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-sm transition",
                children: "Apply Range"
              }
            )
          ] })
        ]
      }
    )
  ] });
}
const ie = he({
  theme: "light",
  toggleTheme: () => {
  },
  primaryColor: "#2563EB",
  setPrimaryColor: () => {
  },
  borderRadius: "12px",
  setBorderRadius: () => {
  }
});
function ot({
  children: n,
  defaultTheme: d = "light",
  defaultPrimaryColor: a = "#2563EB",
  defaultBorderRadius: l = "12px"
}) {
  const [s, r] = y(d), [o, c] = y(a), [i, x] = y(l);
  ne(() => {
    const p = document.documentElement;
    s === "dark" ? p.classList.add("dark") : p.classList.remove("dark"), p.style.setProperty("--bds-primary", o), p.style.setProperty("--bds-radius", i);
  }, [s, o, i]);
  const g = () => r((p) => p === "light" ? "dark" : "light");
  return /* @__PURE__ */ e.jsx(
    ie.Provider,
    {
      value: {
        theme: s,
        toggleTheme: g,
        primaryColor: o,
        setPrimaryColor: c,
        borderRadius: i,
        setBorderRadius: x
      },
      children: n
    }
  );
}
const it = () => pe(ie);
export {
  st as BdsActivityFeed,
  Be as BdsAvatar,
  lt as BdsAvatarGroup,
  Ye as BdsBadge,
  Ve as BdsButton,
  He as BdsCard,
  Ke as BdsDataTable,
  dt as BdsDateRangePicker,
  nt as BdsEmptyState,
  Xe as BdsFilterBar,
  Ue as BdsInput,
  et as BdsMessageStrip,
  ze as BdsModal,
  qe as BdsObjectHeader,
  Qe as BdsProcessTimeline,
  rt as BdsProgressBar,
  Je as BdsSelect,
  Ge as BdsSlider,
  tt as BdsStatCard,
  We as BdsSwitch,
  at as BdsTabs,
  ot as BdsThemeProvider,
  Ze as BdsValueHelp,
  W as cn,
  Re as colors,
  Ie as theme,
  Le as typography,
  it as useBdsTheme
};
