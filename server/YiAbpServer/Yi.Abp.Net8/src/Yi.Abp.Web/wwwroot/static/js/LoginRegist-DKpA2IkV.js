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
    var step = (x2) => x2.done ? resolve(x2.value) : Promise.resolve(x2.value).then(fulfilled, rejected);
    step((generator = generator.apply(__this, __arguments)).next());
  });
};
import { M as d, __tla as __tla_0 } from "./motion-C_Ci1RyN.js";
import { d as T, a6 as $, q as x, y as D, r as p, o as E, h as N, i as o, b as l, e, B as f, $ as m, f as z, g as c, U as g, ax as h, ay as F, __tla as __tla_1 } from "./index-DwPguoBM.js";
import { u as q, __tla as __tla_2 } from "./rule-DDAaRctL.js";
import { u as b, I as A, __tla as __tla_3 } from "./iphone-NYJrBbEl.js";
import { u as _, __tla as __tla_4 } from "./hooks-WLoYvQD6.js";
import { d as k } from "./lock-fill-BZPnsoM7.js";
import { d as G } from "./user-3-fill-xIOYikcN.js";
let X;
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
  let M;
  M = {
    class: "w-full flex justify-between"
  };
  X = T({
    __name: "LoginRegist",
    setup(W) {
      const { t: n } = $(), V = x(false), i = x(false), s = D({
        username: "",
        phone: "",
        verifyCode: "",
        password: "",
        repeatPassword: ""
      }), v = x(), { isDisabled: P, text: C } = b(), R = [
        {
          validator: (y, a, t) => {
            a === "" ? t(new Error(f(m("login.purePassWordSureReg")))) : s.password !== a ? t(new Error(f(m("login.purePassWordDifferentReg")))) : t();
          },
          trigger: "blur"
        }
      ], U = (y) => __async(this, null, function* () {
        i.value = true, y && (yield y.validate((a) => {
          a ? V.value ? setTimeout(() => {
            h(f(m("login.pureRegisterSuccess")), {
              type: "success"
            }), i.value = false;
          }, 2e3) : (i.value = false, h(f(m("login.pureTickPrivacy")), {
            type: "warning"
          })) : i.value = false;
        }));
      });
      function S() {
        b().end(), F().SET_CURRENTPAGE(0);
      }
      return (y, a) => {
        const t = p("el-input"), u = p("el-form-item"), w = p("el-button"), B = p("el-checkbox"), I = p("el-form");
        return E(), N(I, {
          ref_key: "ruleFormRef",
          ref: v,
          model: s,
          rules: e(q),
          size: "large"
        }, {
          default: o(() => [
            l(e(d), null, {
              default: o(() => [
                l(u, {
                  rules: [
                    {
                      required: true,
                      message: e(f)(e(m)("login.pureUsernameReg")),
                      trigger: "blur"
                    }
                  ],
                  prop: "username"
                }, {
                  default: o(() => [
                    l(t, {
                      modelValue: s.username,
                      "onUpdate:modelValue": a[0] || (a[0] = (r) => s.username = r),
                      clearable: "",
                      placeholder: e(n)("login.pureUsername"),
                      "prefix-icon": e(_)(e(G))
                    }, null, 8, [
                      "modelValue",
                      "placeholder",
                      "prefix-icon"
                    ])
                  ]),
                  _: 1
                }, 8, [
                  "rules"
                ])
              ]),
              _: 1
            }),
            l(e(d), {
              delay: 100
            }, {
              default: o(() => [
                l(u, {
                  prop: "phone"
                }, {
                  default: o(() => [
                    l(t, {
                      modelValue: s.phone,
                      "onUpdate:modelValue": a[1] || (a[1] = (r) => s.phone = r),
                      clearable: "",
                      placeholder: e(n)("login.purePhone"),
                      "prefix-icon": e(_)(e(A))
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
            l(e(d), {
              delay: 150
            }, {
              default: o(() => [
                l(u, {
                  prop: "verifyCode"
                }, {
                  default: o(() => [
                    z("div", M, [
                      l(t, {
                        modelValue: s.verifyCode,
                        "onUpdate:modelValue": a[2] || (a[2] = (r) => s.verifyCode = r),
                        clearable: "",
                        placeholder: e(n)("login.pureSmsVerifyCode"),
                        "prefix-icon": e(_)("ri:shield-keyhole-line")
                      }, null, 8, [
                        "modelValue",
                        "placeholder",
                        "prefix-icon"
                      ]),
                      l(w, {
                        disabled: e(P),
                        class: "ml-2",
                        onClick: a[3] || (a[3] = (r) => e(b)().start(v.value, "phone"))
                      }, {
                        default: o(() => [
                          c(g(e(C).length > 0 ? e(C) + e(n)("login.pureInfo") : e(n)("login.pureGetVerifyCode")), 1)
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
            l(e(d), {
              delay: 200
            }, {
              default: o(() => [
                l(u, {
                  prop: "password"
                }, {
                  default: o(() => [
                    l(t, {
                      modelValue: s.password,
                      "onUpdate:modelValue": a[4] || (a[4] = (r) => s.password = r),
                      clearable: "",
                      "show-password": "",
                      placeholder: e(n)("login.purePassword"),
                      "prefix-icon": e(_)(e(k))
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
            l(e(d), {
              delay: 250
            }, {
              default: o(() => [
                l(u, {
                  rules: R,
                  prop: "repeatPassword"
                }, {
                  default: o(() => [
                    l(t, {
                      modelValue: s.repeatPassword,
                      "onUpdate:modelValue": a[5] || (a[5] = (r) => s.repeatPassword = r),
                      clearable: "",
                      "show-password": "",
                      placeholder: e(n)("login.pureSure"),
                      "prefix-icon": e(_)(e(k))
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
            l(e(d), {
              delay: 300
            }, {
              default: o(() => [
                l(u, null, {
                  default: o(() => [
                    l(B, {
                      modelValue: V.value,
                      "onUpdate:modelValue": a[6] || (a[6] = (r) => V.value = r)
                    }, {
                      default: o(() => [
                        c(g(e(n)("login.pureReadAccept")), 1)
                      ]),
                      _: 1
                    }, 8, [
                      "modelValue"
                    ]),
                    l(w, {
                      link: "",
                      type: "primary"
                    }, {
                      default: o(() => [
                        c(g(e(n)("login.purePrivacyPolicy")), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            l(e(d), {
              delay: 350
            }, {
              default: o(() => [
                l(u, null, {
                  default: o(() => [
                    l(w, {
                      class: "w-full",
                      size: "default",
                      type: "primary",
                      loading: i.value,
                      onClick: a[7] || (a[7] = (r) => U(v.value))
                    }, {
                      default: o(() => [
                        c(g(e(n)("login.pureDefinite")), 1)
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
            l(e(d), {
              delay: 400
            }, {
              default: o(() => [
                l(u, null, {
                  default: o(() => [
                    l(w, {
                      class: "w-full",
                      size: "default",
                      onClick: S
                    }, {
                      default: o(() => [
                        c(g(e(n)("login.pureBack")), 1)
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
  X as default
};
