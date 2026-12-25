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
import { d as _, a6 as v, q as c, n as p, e as t, J as h, A as g, j as x, w as I, o as R, c as k, f as L, Y as S, _ as w, __tla as __tla_0 } from "./index-DwPguoBM.js";
let D;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch (e) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  let B, E, P;
  B = [
    "element-loading-text"
  ];
  E = [
    "src"
  ];
  P = _({
    name: "LayFrame",
    __name: "frame",
    props: {
      frameInfo: {}
    },
    setup(i) {
      var _a, _b, _c;
      const r = i, { t: m } = v(), s = c(true), a = p(), n = c(""), l = c(null);
      ((_a = t(a.meta)) == null ? void 0 : _a.frameSrc) && (n.value = (_b = t(a.meta)) == null ? void 0 : _b.frameSrc), ((_c = t(a.meta)) == null ? void 0 : _c.frameLoading) === false && o();
      function o() {
        s.value = false;
      }
      function u() {
        S(() => {
          const e = t(l);
          if (!e) return;
          const f = e;
          f.attachEvent ? f.attachEvent("onload", () => {
            o();
          }) : e.onload = () => {
            o();
          };
        });
      }
      return h(() => a.fullPath, (e) => {
        var _a2, _b2, _c2;
        a.name === "Redirect" && e.includes((_a2 = r.frameInfo) == null ? void 0 : _a2.fullPath) && (n.value = e, s.value = true), ((_b2 = r.frameInfo) == null ? void 0 : _b2.fullPath) === e && (n.value = (_c2 = r.frameInfo) == null ? void 0 : _c2.frameSrc);
      }), g(() => {
        u();
      }), (e, f) => {
        const d = x("loading");
        return I((R(), k("div", {
          class: "frame",
          "element-loading-text": t(m)("status.pureLoad")
        }, [
          L("iframe", {
            ref_key: "frameRef",
            ref: l,
            src: n.value,
            class: "frame-iframe"
          }, null, 8, E)
        ], 8, B)), [
          [
            d,
            s.value
          ]
        ]);
      };
    }
  });
  D = w(P, [
    [
      "__scopeId",
      "data-v-5296aa19"
    ]
  ]);
}));
export {
  __tla,
  D as default
};
