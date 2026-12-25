var __defProp = Object.defineProperty;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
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
    var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
    step((generator = generator.apply(__this, __arguments)).next());
  });
};
import { u as w, __tla as __tla_0 } from "./hooks-WLoYvQD6.js";
import { d as S, q as n, am as X, p as $, aj as h, b1 as B, J as y, b as s, X as C, Y as i, w as p, j as A, b2 as R, al as k, aH as L, __tla as __tla_1 } from "./index-DwPguoBM.js";
let N;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch (e) {
    }
  })(),
  (() => {
    try {
      return __tla_1;
    } catch (e) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  let j, q;
  j = {
    options: {
      type: Array,
      default: () => []
    },
    modelValue: {
      type: void 0,
      require: false,
      default: "0"
    },
    block: {
      type: Boolean,
      default: false
    },
    size: {
      type: String
    },
    disabled: {
      type: Boolean,
      default: false
    },
    resize: {
      type: Boolean,
      default: false
    }
  };
  q = S({
    name: "ReSegmented",
    props: j,
    emits: [
      "change",
      "update:modelValue"
    ],
    setup(l, { emit: c }) {
      const m = n(0), f = n(0), { isDark: b } = X(), v = n(false), d = n(-1), r = n(""), z = $(), u = h(l.modelValue) ? B(l, "modelValue") : n(0);
      function I({ option: e, index: a }, t) {
        l.disabled || e.disabled || (t.preventDefault(), h(l.modelValue) ? c("update:modelValue", a) : u.value = a, r.value = "", c("change", {
          index: a,
          option: e
        }));
      }
      function V({ option: e, index: a }, t) {
        l.disabled || (t.preventDefault(), d.value = a, e.disabled || u.value === a ? r.value = "" : r.value = b.value ? "#1f1f1f" : "rgba(0, 0, 0, 0.06)");
      }
      function D(e, a) {
        l.disabled || (a.preventDefault(), d.value = -1);
      }
      function g(e = u.value) {
        i(() => {
          var _a;
          const a = (_a = z == null ? void 0 : z.proxy) == null ? void 0 : _a.$refs[`labelRef${e}`];
          a && (m.value = a.clientWidth, f.value = a.offsetLeft, v.value = true);
        });
      }
      function o() {
        C(".pure-segmented", () => {
          i(() => {
            g(u.value);
          });
        });
      }
      (l.block || l.resize) && o(), y(() => u.value, (e) => {
        i(() => {
          g(e);
        });
      }, {
        immediate: true
      }), y(() => l.size, o, {
        immediate: true
      });
      const M = () => l.options.map((e, a) => s("label", {
        ref: `labelRef${a}`,
        class: [
          "pure-segmented-item",
          (l.disabled || (e == null ? void 0 : e.disabled)) && "pure-segmented-item-disabled"
        ],
        style: {
          background: d.value === a ? r.value : "",
          color: l.disabled ? null : !e.disabled && (u.value === a || d.value === a) ? b.value ? "rgba(255, 255, 255, 0.85)" : "rgba(0,0,0,.88)" : ""
        },
        onMouseenter: (t) => V({
          option: e,
          index: a
        }, t),
        onMouseleave: (t) => D({
          option: e,
          index: a
        }, t),
        onClick: (t) => I({
          option: e,
          index: a
        }, t)
      }, [
        s("input", {
          type: "radio",
          name: "segmented"
        }, null),
        p(s("div", {
          class: "pure-segmented-item-label"
        }, [
          e.icon && !R(e.label) ? s("span", {
            class: "pure-segmented-item-icon",
            style: {
              marginRight: e.label ? "6px" : 0
            }
          }, [
            k(w(e.icon, __spreadValues({}, e == null ? void 0 : e.iconAttrs)))
          ]) : null,
          e.label ? R(e.label) ? k(e.label) : s("span", null, [
            e.label
          ]) : null
        ]), [
          [
            A("tippy"),
            {
              content: e == null ? void 0 : e.tip,
              zIndex: 41e3
            }
          ]
        ])
      ]));
      return () => s("div", {
        class: {
          "pure-segmented": true,
          "pure-segmented-block": l.block,
          "pure-segmented--large": l.size === "large",
          "pure-segmented--small": l.size === "small"
        }
      }, [
        s("div", {
          class: "pure-segmented-group"
        }, [
          s("div", {
            class: "pure-segmented-item-selected",
            style: {
              width: `${m.value}px`,
              transform: `translateX(${f.value}px)`,
              display: v.value ? "block" : "none"
            }
          }, null),
          M()
        ])
      ]);
    }
  });
  N = L(q);
}));
export {
  N as R,
  __tla
};
