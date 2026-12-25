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
import { d as M, u as A, q as p, ad as c, ai as B, ao as N, h as d, i as t, r as n, o as i, e, b as a, f as l, g as k, U as f, c as T, R, Q as z, V as b, a5 as D, S as O, a1 as U, a2 as F, _ as P, __tla as __tla_0 } from "./index-DwPguoBM.js";
import { d as q, R as y, _ as E, __tla as __tla_1 } from "./index-Sq20cx-W.js";
import { _ as K, __tla as __tla_2 } from "./Profile.vue_vue_type_script_setup_true_lang-CTcH_tGA.js";
import L, { __tla as __tla_3 } from "./AccountManagement-CC_-P_SJ.js";
import { u as Q, __tla as __tla_4 } from "./useDataThemeChange-BjxgXg_G.js";
import { g as j, u as G, __tla as __tla_5 } from "./file-D-Yi-nyg.js";
import { g as J, __tla as __tla_6 } from "./user-CjGXYEbK.js";
import { __tla as __tla_7 } from "./file-BKdyWA7u.js";
import "./upload-line-ClmDKJCy.js";
import { __tla as __tla_8 } from "./epTheme-Bfrcrj51.js";
let ve;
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
  })(),
  (() => {
    try {
      return __tla_5;
    } catch (e2) {
    }
  })(),
  (() => {
    try {
      return __tla_6;
    } catch (e2) {
    }
  })(),
  (() => {
    try {
      return __tla_7;
    } catch (e2) {
    }
  })(),
  (() => {
    try {
      return __tla_8;
    } catch (e2) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  let W, X, Y, ee, ae, oe, te, ne, se;
  W = {
    width: 24,
    height: 24,
    body: '<path fill="currentColor" d="M20 22h-2v-2a3 3 0 0 0-3-3H9a3 3 0 0 0-3 3v2H4v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2Zm-8-9a6 6 0 1 1 0-12a6 6 0 0 1 0 12Zm0-2a4 4 0 1 0 0-8a4 4 0 0 0 0 8Z"/>'
  };
  X = {
    width: 24,
    height: 24,
    body: '<path fill="currentColor" d="M21.008 3c.548 0 .992.445.992.993v16.014a1 1 0 0 1-.992.993H2.992A.993.993 0 0 1 2 20.007V3.993A1 1 0 0 1 2.992 3h18.016ZM20 5H4v14h16V5Zm-2 10v2H6v-2h12Zm-6-8v6H6V7h6Zm6 4v2h-4v-2h4Zm-8-2H8v2h2V9Zm8-2v2h-4V7h4Z"/>'
  };
  Y = (r) => (U("data-v-ab024ae1"), r = r(), F(), r);
  ee = {
    class: "flex items-center"
  };
  ae = Y(() => l("span", {
    class: "ml-2"
  }, "\u8FD4\u56DE", -1));
  oe = {
    class: "flex items-center ml-8 mt-4 mb-4"
  };
  te = {
    class: "ml-4 flex flex-col max-w-[130px]"
  };
  ne = {
    class: "flex items-center z-10"
  };
  se = M({
    name: "AccountSettings",
    __name: "index",
    setup(r) {
      const C = A(), s = p(!c()), { $storage: V } = B();
      N(() => {
        var _a;
        Q().dataThemeChange((_a = V.layout) == null ? void 0 : _a.overallStyle);
      });
      const u = p({
        icon: "",
        userName: "",
        nick: ""
      }), v = [
        {
          key: "profile",
          label: "\u4E2A\u4EBA\u4FE1\u606F",
          icon: W,
          component: K
        },
        {
          key: "accountManagement",
          label: "\u8D26\u6237\u7BA1\u7406",
          icon: X,
          component: L
        }
      ], _ = p("profile");
      return J().then((h) => {
        u.value = h.data.user;
      }), (h, m) => {
        const x = n("IconifyIconOffline"), g = n("el-menu-item"), Z = n("el-avatar"), w = n("el-icon"), I = n("el-menu"), H = n("el-aside"), S = n("el-main"), $ = n("el-container");
        return i(), d($, {
          class: "h-full"
        }, {
          default: t(() => [
            s.value ? (i(), d(H, {
              key: 0,
              class: "pure-account-settings overflow-hidden px-2 dark:!bg-[var(--el-bg-color)] border-r-[1px] border-[var(--pure-border-color)]",
              width: e(c)() ? "180px" : "240px"
            }, {
              default: t(() => [
                a(I, {
                  "default-active": _.value,
                  class: "pure-account-settings-menu"
                }, {
                  default: t(() => [
                    a(g, {
                      class: "hover:!transition-all hover:!duration-200 hover:!text-base !h-[50px]",
                      onClick: m[0] || (m[0] = (o) => e(C).go(-1))
                    }, {
                      default: t(() => [
                        l("div", ee, [
                          a(x, {
                            icon: e(q)
                          }, null, 8, [
                            "icon"
                          ]),
                          ae
                        ])
                      ]),
                      _: 1
                    }),
                    l("div", oe, [
                      a(Z, {
                        size: 48,
                        src: e(j)(u.value.icon, e(G))
                      }, null, 8, [
                        "src"
                      ]),
                      l("div", te, [
                        a(e(y), {
                          class: "font-bold !self-baseline"
                        }, {
                          default: t(() => [
                            k(f(u.value.nick), 1)
                          ]),
                          _: 1
                        }),
                        a(e(y), {
                          class: "!self-baseline",
                          type: "info"
                        }, {
                          default: t(() => [
                            k(f(u.value.nick), 1)
                          ]),
                          _: 1
                        })
                      ])
                    ]),
                    (i(), T(z, null, R(v, (o) => a(g, {
                      key: o.key,
                      index: o.key,
                      onClick: () => {
                        _.value = o.key, e(c)() && (s.value = !s.value);
                      }
                    }, {
                      default: t(() => [
                        l("div", ne, [
                          a(w, null, {
                            default: t(() => [
                              a(x, {
                                icon: o.icon
                              }, null, 8, [
                                "icon"
                              ])
                            ]),
                            _: 2
                          }, 1024),
                          l("span", null, f(o.label), 1)
                        ])
                      ]),
                      _: 2
                    }, 1032, [
                      "index",
                      "onClick"
                    ])), 64))
                  ]),
                  _: 1
                }, 8, [
                  "default-active"
                ])
              ]),
              _: 1
            }, 8, [
              "width"
            ])) : b("", true),
            a(S, null, {
              default: t(() => [
                e(c)() ? (i(), d(E, {
                  key: 0,
                  class: "px-0",
                  "is-active": s.value,
                  onToggleClick: m[1] || (m[1] = (o) => s.value = !s.value)
                }, null, 8, [
                  "is-active"
                ])) : b("", true),
                (i(), d(D(v.find((o) => o.key === _.value).component), {
                  class: O([
                    !e(c)() && "ml-[120px]"
                  ])
                }, null, 8, [
                  "class"
                ]))
              ]),
              _: 1
            })
          ]),
          _: 1
        });
      };
    }
  });
  ve = P(se, [
    [
      "__scopeId",
      "data-v-ab024ae1"
    ]
  ]);
}));
export {
  __tla,
  ve as default
};
