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
import { o as n, c as a, f as t, d as r, u as l, b as i, e as c, a1 as _, a2 as p, _ as u, __tla as __tla_0 } from "./index-DwPguoBM.js";
let F;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch (e) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  const h = {
    width: "32",
    height: "32",
    viewBox: "0 0 48 48"
  }, f = t("path", {
    fill: "#2F88FF",
    "fill-rule": "evenodd",
    stroke: "#000",
    "stroke-linejoin": "round",
    "stroke-width": "4",
    d: "M44 40.836q-7.34-8.96-13.036-10.168t-10.846-.365V41L4 23.545 20.118 7v10.167q9.523.075 16.192 6.833 6.668 6.758 7.69 16.836Z",
    "clip-rule": "evenodd"
  }, null, -1), v = [
    f
  ];
  function x(e, o) {
    return n(), a("svg", h, [
      ...v
    ]);
  }
  let k, d, m, w, b, B;
  k = {
    render: x
  };
  d = (e) => (_("data-v-b1cd7caf"), e = e(), p(), e);
  m = {
    class: "w-full h-full text-center"
  };
  w = d(() => t("h1", null, "\u4E1A\u52A1\u5185\u5BB9\u6A21\u5757", -1));
  b = d(() => t("p", null, "\u4F7F\u7528\u573A\u666F\uFF1A\u9700\u8981\u5916\u5D4C\u5E73\u53F0\u67D0\u4E2A\u9875\u9762\uFF0C\u4E0D\u9700\u8981\u5C55\u793A\u83DC\u5355\u5BFC\u822A\u4EE5\u53CA\u989D\u5916\u6A21\u5757", -1));
  B = r({
    name: "Empty",
    __name: "index",
    setup(e) {
      const o = l();
      return (I, s) => (n(), a("div", m, [
        w,
        b,
        t("div", {
          class: "back",
          title: "\u8FD4\u56DE\u4E0A\u4E00\u9875",
          onClick: s[0] || (s[0] = ($) => c(o).go(-1))
        }, [
          i(c(k), {
            class: "w-[80px] h-[80px]"
          })
        ])
      ]));
    }
  });
  F = u(B, [
    [
      "__scopeId",
      "data-v-b1cd7caf"
    ]
  ]);
}));
export {
  __tla,
  F as default
};
