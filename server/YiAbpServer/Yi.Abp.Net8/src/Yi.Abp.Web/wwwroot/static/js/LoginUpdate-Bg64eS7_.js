var __async = (__this, __arguments, generator) => {
  return new Promise((resolve, reject) => {
    var fulfilled = (value) => {
      try {
        step(generator.next(value));
      } catch (e2) {
        reject(e2);
      }
    };
    var rejected = (value) => {
      try {
        step(generator.throw(value));
      } catch (e2) {
        reject(e2);
      }
    };
    var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
    step((generator = generator.apply(__this, __arguments)).next());
  });
};
import { M as u, __tla as __tla_0 } from "./motion-C_Ci1RyN.js";
import { d as B, a6 as I, q as C, y as S, r as f, o as D, h as E, i as a, b as o, e, f as N, g, U as w, B as y, $ as V, ax as T, ay as $, __tla as __tla_1 } from "./index-DwPguoBM.js";
import { u as z, __tla as __tla_2 } from "./rule-DDAaRctL.js";
import { u as v, I as F, __tla as __tla_3 } from "./iphone-NYJrBbEl.js";
import { u as m, __tla as __tla_4 } from "./hooks-WLoYvQD6.js";
import { d as h } from "./lock-fill-BZPnsoM7.js";
let J;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch (e2) {
    }
  })(),
  (() => {
    try {
      return __tla_1;
    } catch (e2) {
    }
  })(),
  (() => {
    try {
      return __tla_2;
    } catch (e2) {
    }
  })(),
  (() => {
    try {
      return __tla_3;
    } catch (e2) {
    }
  })(),
  (() => {
    try {
      return __tla_4;
    } catch (e2) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  let W;
  W = {
    class: "w-full flex justify-between"
  };
  J = B({
    __name: "LoginUpdate",
    setup(G) {
      const { t } = I(), i = C(false), r = S({
        phone: "",
        verifyCode: "",
        password: "",
        repeatPassword: ""
      }), c = C(), { isDisabled: P, text: x } = v(), b = [
        {
          validator: (p, l, n) => {
            l === "" ? n(new Error(y(V("login.purePassWordSureReg")))) : r.password !== l ? n(new Error(y(V("login.purePassWordDifferentReg")))) : n();
          },
          trigger: "blur"
        }
      ], R = (p) => __async(this, null, function* () {
        i.value = true, p && (yield p.validate((l) => {
          l ? setTimeout(() => {
            T(y(V("login.purePassWordUpdateReg")), {
              type: "success"
            }), i.value = false;
          }, 2e3) : i.value = false;
        }));
      });
      function U() {
        v().end(), $().SET_CURRENTPAGE(0);
      }
      return (p, l) => {
        const n = f("el-input"), d = f("el-form-item"), _ = f("el-button"), k = f("el-form");
        return D(), E(k, {
          ref_key: "ruleFormRef",
          ref: c,
          model: r,
          rules: e(z),
          size: "large"
        }, {
          default: a(() => [
            o(e(u), null, {
              default: a(() => [
                o(d, {
                  prop: "phone"
                }, {
                  default: a(() => [
                    o(n, {
                      modelValue: r.phone,
                      "onUpdate:modelValue": l[0] || (l[0] = (s) => r.phone = s),
                      clearable: "",
                      placeholder: e(t)("login.purePhone"),
                      "prefix-icon": e(m)(e(F))
                    }, null, 8, [
                      "modelValue",
                      "placeholder",
                      "prefix-icon"
                    ])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            o(e(u), {
              delay: 100
            }, {
              default: a(() => [
                o(d, {
                  prop: "verifyCode"
                }, {
                  default: a(() => [
                    N("div", W, [
                      o(n, {
                        modelValue: r.verifyCode,
                        "onUpdate:modelValue": l[1] || (l[1] = (s) => r.verifyCode = s),
                        clearable: "",
                        placeholder: e(t)("login.pureSmsVerifyCode"),
                        "prefix-icon": e(m)("ri:shield-keyhole-line")
                      }, null, 8, [
                        "modelValue",
                        "placeholder",
                        "prefix-icon"
                      ]),
                      o(_, {
                        disabled: e(P),
                        class: "ml-2",
                        onClick: l[2] || (l[2] = (s) => e(v)().start(c.value, "phone"))
                      }, {
                        default: a(() => [
                          g(w(e(x).length > 0 ? e(x) + e(t)("login.pureInfo") : e(t)("login.pureGetVerifyCode")), 1)
                        ]),
                        _: 1
                      }, 8, [
                        "disabled"
                      ])
                    ])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            o(e(u), {
              delay: 150
            }, {
              default: a(() => [
                o(d, {
                  prop: "password"
                }, {
                  default: a(() => [
                    o(n, {
                      modelValue: r.password,
                      "onUpdate:modelValue": l[3] || (l[3] = (s) => r.password = s),
                      clearable: "",
                      "show-password": "",
                      placeholder: e(t)("login.purePassword"),
                      "prefix-icon": e(m)(e(h))
                    }, null, 8, [
                      "modelValue",
                      "placeholder",
                      "prefix-icon"
                    ])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            o(e(u), {
              delay: 200
            }, {
              default: a(() => [
                o(d, {
                  rules: b,
                  prop: "repeatPassword"
                }, {
                  default: a(() => [
                    o(n, {
                      modelValue: r.repeatPassword,
                      "onUpdate:modelValue": l[4] || (l[4] = (s) => r.repeatPassword = s),
                      clearable: "",
                      "show-password": "",
                      placeholder: e(t)("login.pureSure"),
                      "prefix-icon": e(m)(e(h))
                    }, null, 8, [
                      "modelValue",
                      "placeholder",
                      "prefix-icon"
                    ])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            o(e(u), {
              delay: 250
            }, {
              default: a(() => [
                o(d, null, {
                  default: a(() => [
                    o(_, {
                      class: "w-full",
                      size: "default",
                      type: "primary",
                      loading: i.value,
                      onClick: l[5] || (l[5] = (s) => R(c.value))
                    }, {
                      default: a(() => [
                        g(w(e(t)("login.pureDefinite")), 1)
                      ]),
                      _: 1
                    }, 8, [
                      "loading"
                    ])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            o(e(u), {
              delay: 300
            }, {
              default: a(() => [
                o(d, null, {
                  default: a(() => [
                    o(_, {
                      class: "w-full",
                      size: "default",
                      onClick: U
                    }, {
                      default: a(() => [
                        g(w(e(t)("login.pureBack")), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, [
          "model",
          "rules"
        ]);
      };
    }
  });
}));
export {
  __tla,
  J as default
};
