var __defProp = Object.defineProperty;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b2) => {
  for (var prop in b2 || (b2 = {}))
    if (__hasOwnProp.call(b2, prop))
      __defNormalProp(a, prop, b2[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b2)) {
      if (__propIsEnum.call(b2, prop))
        __defNormalProp(a, prop, b2[prop]);
    }
  return a;
};
var __async = (__this, __arguments, generator) => {
  return new Promise((resolve, reject) => {
    var fulfilled = (value) => {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    };
    var rejected = (value) => {
      try {
        step(generator.throw(value));
      } catch (e) {
        reject(e);
      }
    };
    var step = (x2) => x2.done ? resolve(x2.value) : Promise.resolve(x2.value).then(fulfilled, rejected);
    step((generator = generator.apply(__this, __arguments)).next());
  });
};
import { d, a6 as m, r as h, o as u, c as v, b as C, e as i, aF as g, q as p, A as _, aG as y, h as b, i as k, aw as x, T as M, al as Z, ah as H, aH as w, __tla as __tla_0 } from "./index-DwPguoBM.js";
let E, S, T, B;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch (e) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  let $, I, P;
  B = {
    width: 24,
    height: 24,
    body: '<path fill="currentColor" d="m10.828 12l4.95 4.95l-1.414 1.415L8 12l6.364-6.364l1.414 1.414l-4.95 4.95Z"/>'
  };
  T = {
    width: 24,
    height: 24,
    body: '<path fill="currentColor" d="M21 18v2H3v-2h18ZM6.95 3.55v9.9L2 8.5l4.95-4.95ZM21 11v2h-9v-2h9Zm0-7v2h-9V4h9Z"/>'
  };
  $ = {
    width: 24,
    height: 24,
    body: '<path fill="currentColor" d="M21 18v2H3v-2h18ZM17.05 3.55L22 8.5l-4.95 4.95v-9.9ZM12 11v2H3v-2h9Zm0-7v2H3V4h9Z"/>'
  };
  I = [
    "title"
  ];
  S = d({
    __name: "SidebarTopCollapse",
    props: {
      isActive: {
        type: Boolean,
        default: false
      }
    },
    emits: [
      "toggleClick"
    ],
    setup(l, { emit: s }) {
      const { t: o } = m(), n = s, t = () => {
        n("toggleClick");
      };
      return (a, r) => {
        const c = h("IconifyIconOffline");
        return u(), v("div", {
          class: "px-3 mr-1 navbar-bg-hover",
          title: a.isActive ? i(o)("buttons.pureClickCollapse") : i(o)("buttons.pureClickExpand"),
          onClick: t
        }, [
          C(c, {
            icon: a.isActive ? i(T) : i($),
            class: "inline-block align-middle hover:text-primary dark:hover:!text-white"
          }, null, 8, [
            "icon"
          ])
        ], 8, I);
      };
    }
  });
  P = d({
    name: "ReText",
    __name: "index",
    props: {
      lineClamp: {
        type: [
          String,
          Number
        ]
      },
      tippyProps: {
        type: Object,
        default: () => ({})
      }
    },
    setup(l) {
      const s = l, o = g(), n = p(), t = p(), a = (e) => s.lineClamp ? e.scrollHeight > e.clientHeight : e.scrollWidth > e.clientWidth, r = () => __spreadValues({
        content: Z(o.content || o.default)
      }, s.tippyProps);
      function c(e) {
        a(e.target) ? (t.value.setProps(r()), t.value.enable()) : t.value.disable();
      }
      return _(() => {
        var _a;
        t.value = y((_a = n.value) == null ? void 0 : _a.$el, r());
      }), (e, R) => {
        const f = h("el-text");
        return u(), b(f, x(__spreadValues({
          truncated: !l.lineClamp,
          lineClamp: l.lineClamp
        }, e.$attrs), {
          ref_key: "textRef",
          ref: n,
          onMouseover: M(c, [
            "self"
          ])
        }), {
          default: k(() => [
            H(e.$slots, "default")
          ]),
          _: 3
        }, 16);
      };
    }
  });
  E = w(P);
}));
export {
  E as R,
  S as _,
  __tla,
  T as a,
  B as d
};
