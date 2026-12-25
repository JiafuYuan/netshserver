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
import { d as x, q as v, r as c, o, c as n, Q as k, R as w, f as t, U as i, b as l, i as g, g as C, S as V, e as y, ad as S, ax as I, a1 as B, a2 as N, _ as P, __tla as __tla_0 } from "./index-DwPguoBM.js";
let L;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch (e) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  let U, b, q, z, D, E;
  U = (s) => (B("data-v-429391e8"), s = s(), N(), s);
  b = U(() => t("h3", {
    class: "my-8"
  }, "\u504F\u597D\u8BBE\u7F6E", -1));
  q = {
    class: "flex items-center"
  };
  z = {
    class: "flex-1"
  };
  D = {
    class: "wp-4"
  };
  E = x({
    name: "Preferences",
    __name: "Preferences",
    setup(s) {
      const d = v([
        {
          title: "\u8D26\u6237\u5BC6\u7801",
          illustrate: "\u5176\u4ED6\u7528\u6237\u7684\u6D88\u606F\u5C06\u4EE5\u7AD9\u5185\u4FE1\u7684\u5F62\u5F0F\u901A\u77E5",
          checked: true
        },
        {
          title: "\u7CFB\u7EDF\u6D88\u606F",
          illustrate: "\u7CFB\u7EDF\u6D88\u606F\u5C06\u4EE5\u7AD9\u5185\u4FE1\u7684\u5F62\u5F0F\u901A\u77E5",
          checked: true
        },
        {
          title: "\u5F85\u529E\u4EFB\u52A1",
          illustrate: "\u5F85\u529E\u4EFB\u52A1\u5C06\u4EE5\u7AD9\u5185\u4FE1\u7684\u5F62\u5F0F\u901A\u77E5",
          checked: true
        }
      ]);
      function _(p, r) {
        I(`${r.title}\u8BBE\u7F6E\u6210\u529F`, {
          type: "success"
        });
      }
      return (p, r) => {
        const u = c("el-text"), m = c("el-switch"), h = c("el-divider");
        return o(), n("div", {
          class: V([
            "min-w-[180px]",
            y(S)() ? "max-w-[100%]" : "max-w-[70%]"
          ])
        }, [
          b,
          (o(true), n(k, null, w(d.value, (e, f) => (o(), n("div", {
            key: f
          }, [
            t("div", q, [
              t("div", z, [
                t("p", null, i(e.title), 1),
                t("p", D, [
                  l(u, {
                    class: "mx-1",
                    type: "info"
                  }, {
                    default: g(() => [
                      C(i(e.illustrate), 1)
                    ]),
                    _: 2
                  }, 1024)
                ])
              ]),
              l(m, {
                modelValue: e.checked,
                "onUpdate:modelValue": (a) => e.checked = a,
                "inline-prompt": "",
                "active-text": "\u662F",
                "inactive-text": "\u5426",
                onChange: (a) => _(a, e)
              }, null, 8, [
                "modelValue",
                "onUpdate:modelValue",
                "onChange"
              ])
            ]),
            l(h)
          ]))), 128))
        ], 2);
      };
    }
  });
  L = P(E, [
    [
      "__scopeId",
      "data-v-429391e8"
    ]
  ]);
}));
export {
  __tla,
  L as default
};
