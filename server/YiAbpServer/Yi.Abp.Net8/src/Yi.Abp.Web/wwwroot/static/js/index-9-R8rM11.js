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
import { d as B, q as h, A as W, r as d, j as L, o as r, c as v, b as t, i as e, f as i, g as n, U as o, V as x, e as k, h as P, w as U, ax as y, __tla as __tla_0 } from "./index-DwPguoBM.js";
import { u as $, __tla as __tla_1 } from "./hooks-WLoYvQD6.js";
import { b as q, i as E, a as O, d as F, t as G, __tla as __tla_2 } from "./index-5219UjHu.js";
let me;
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
  })()
]).then(() => __async(void 0, null, function* () {
  let H, J, K, Q, X, Y, Z, ee, te, ae, se, ne, le, oe, ie, ce;
  H = {
    class: "main"
  };
  J = {
    class: "flex flex-wrap items-center justify-between gap-3"
  };
  K = {
    class: "flex items-center gap-3 flex-wrap"
  };
  Q = i("span", {
    class: "font-semibold text-base"
  }, "Windows \u5B9E\u65F6\u7AEF\u53E3\u8F6C\u53D1\u5217\u8868", -1);
  X = {
    key: 0,
    class: "text-xs text-gray-400"
  };
  Y = {
    class: "flex items-center gap-2 flex-wrap"
  };
  Z = {
    class: "flex items-center justify-between"
  };
  ee = {
    class: "font-mono text-xs"
  };
  te = {
    class: "font-mono text-xs"
  };
  ae = {
    class: "flex items-center justify-between"
  };
  se = i("span", {
    class: "font-medium"
  }, "\u539F\u59CB\u547D\u4EE4\u8F93\u51FA", -1);
  ne = {
    class: "p-3 rounded bg-gray-900 text-gray-100 font-mono text-xs whitespace-pre-wrap leading-6"
  };
  le = {
    class: "text-green-400 mb-2"
  };
  oe = {
    key: 0
  };
  ie = {
    key: 1,
    class: "text-gray-400"
  };
  ce = {
    key: 2,
    class: "text-red-400 mt-2"
  };
  me = B({
    name: "PortProxyLive",
    __name: "index",
    setup(de) {
      const g = h(false), c = h(false), b = h("v4tov4"), l = h(null), A = {
        Active: {
          label: "\u5DF2\u7EB3\u7BA1 \xB7 \u4E00\u81F4",
          type: "success"
        },
        Disabled: {
          label: "\u5DF2\u505C\u7528",
          type: "info"
        },
        MissingInSystem: {
          label: "\u672A\u751F\u6548",
          type: "warning"
        },
        Mismatch: {
          label: "\u5DF2\u7EB3\u7BA1 \xB7 \u76EE\u6807\u4E0D\u4E00\u81F4",
          type: "danger"
        },
        ResidualInSystem: {
          label: "\u6570\u636E\u5E93\u5DF2\u505C\u7528\uFF08\u6B8B\u7559\uFF09",
          type: "danger"
        },
        Unmanaged: {
          label: "\u672A\u7EB3\u7BA1\u89C4\u5219",
          type: "warning"
        }
      };
      function m() {
        return __async(this, null, function* () {
          g.value = true;
          try {
            const a = yield q(b.value);
            l.value = a.data;
          } finally {
            g.value = false;
          }
        });
      }
      function z() {
        return __async(this, null, function* () {
          c.value = true;
          try {
            const a = yield E();
            y(`\u626B\u63CF ${a.data.totalSystemCount} \u6761\u7CFB\u7EDF\u89C4\u5219\uFF0C\u5BFC\u5165 ${a.data.importedCount} \u6761\uFF0C\u8DF3\u8FC7 ${a.data.skippedCount} \u6761`, {
              type: "success"
            }), yield m();
          } finally {
            c.value = false;
          }
        });
      }
      function T() {
        return __async(this, null, function* () {
          c.value = true;
          try {
            const a = yield O();
            y(`\u540C\u6B65\u5B8C\u6210\uFF1A\u6210\u529F ${a.data.successCount}/${a.data.totalCount} \u6761`, {
              type: a.data.failedCount === 0 ? "success" : "warning"
            }), yield m();
          } finally {
            c.value = false;
          }
        });
      }
      function V(a) {
        return __async(this, null, function* () {
          c.value = true;
          try {
            yield F({
              proxyType: a.proxyType,
              listenAddress: a.listenAddress,
              listenPort: a.listenPort
            }), y(`\u5DF2\u4ECE Windows \u7CFB\u7EDF\u79FB\u9664 ${a.listenAddress}:${a.listenPort}`, {
              type: "success"
            }), yield m();
          } finally {
            c.value = false;
          }
        });
      }
      function I(a) {
        return __async(this, null, function* () {
          const u = yield G({
            host: a.connectAddress,
            port: a.connectPort,
            timeoutMs: 3e3
          });
          y(`${a.connectAddress}:${a.connectPort} -> ${u.data.message}`, {
            type: u.data.isReachable ? "success" : "error"
          });
        });
      }
      function S(a) {
        return __async(this, null, function* () {
          try {
            yield navigator.clipboard.writeText(a), y("\u547D\u4EE4\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F", {
              type: "success"
            });
          } catch (e2) {
            y("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u590D\u5236", {
              type: "warning"
            });
          }
        });
      }
      return W(() => {
        m();
      }), (a, u) => {
        const f = d("el-radio-button"), M = d("el-radio-group"), p = d("el-button"), w = d("el-card"), C = d("el-tag"), _ = d("el-table-column"), N = d("el-popconfirm"), D = d("el-table"), j = L("loading");
        return r(), v("div", H, [
          t(w, {
            shadow: "never",
            class: "mb-4"
          }, {
            default: e(() => [
              i("div", J, [
                i("div", K, [
                  Q,
                  t(M, {
                    modelValue: b.value,
                    "onUpdate:modelValue": u[0] || (u[0] = (s) => b.value = s),
                    size: "small",
                    onChange: m
                  }, {
                    default: e(() => [
                      t(f, {
                        value: "v4tov4"
                      }, {
                        default: e(() => [
                          n("v4tov4")
                        ]),
                        _: 1
                      }),
                      t(f, {
                        value: "all"
                      }, {
                        default: e(() => [
                          n("\u5168\u90E8 (all)")
                        ]),
                        _: 1
                      }),
                      t(f, {
                        value: "v4tov6"
                      }, {
                        default: e(() => [
                          n("v4tov6")
                        ]),
                        _: 1
                      }),
                      t(f, {
                        value: "v6tov4"
                      }, {
                        default: e(() => [
                          n("v6tov4")
                        ]),
                        _: 1
                      }),
                      t(f, {
                        value: "v6tov6"
                      }, {
                        default: e(() => [
                          n("v6tov6")
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, [
                    "modelValue"
                  ]),
                  l.value ? (r(), v("span", X, " \u67E5\u8BE2\u65F6\u95F4\uFF1A" + o(l.value.queryTime), 1)) : x("", true)
                ]),
                i("div", Y, [
                  t(p, {
                    type: "primary",
                    icon: k($)("ep:refresh"),
                    loading: g.value,
                    onClick: m
                  }, {
                    default: e(() => [
                      n(" \u5237\u65B0\u5B9E\u65F6\u72B6\u6001 ")
                    ]),
                    _: 1
                  }, 8, [
                    "icon",
                    "loading"
                  ]),
                  t(p, {
                    type: "warning",
                    plain: "",
                    loading: c.value,
                    icon: k($)("ri:download-cloud-2-line"),
                    onClick: z
                  }, {
                    default: e(() => [
                      n(" \u5BFC\u5165\u672A\u7EB3\u7BA1\u89C4\u5219\u5230\u6570\u636E\u5E93 ")
                    ]),
                    _: 1
                  }, 8, [
                    "loading",
                    "icon"
                  ]),
                  t(p, {
                    type: "success",
                    plain: "",
                    loading: c.value,
                    icon: k($)("ri:refresh-line"),
                    onClick: T
                  }, {
                    default: e(() => [
                      n(" \u540C\u6B65\u6570\u636E\u5E93\u542F\u7528\u89C4\u5219 ")
                    ]),
                    _: 1
                  }, 8, [
                    "loading",
                    "icon"
                  ])
                ])
              ])
            ]),
            _: 1
          }),
          t(w, {
            shadow: "never",
            class: "mb-4"
          }, {
            header: e(() => {
              var _a, _b, _c, _d;
              return [
                i("div", Z, [
                  i("span", null, " \u5B9E\u65F6\u751F\u6548\u6761\u76EE\uFF08\u5171 " + o((_c = (_b = (_a = l.value) == null ? void 0 : _a.items) == null ? void 0 : _b.length) != null ? _c : 0) + " \u6761\uFF09 ", 1),
                  ((_d = l.value) == null ? void 0 : _d.hostInfo) ? (r(), P(C, {
                    key: 0,
                    type: l.value.hostInfo.isAdministrator ? "success" : "warning",
                    size: "small"
                  }, {
                    default: e(() => [
                      n(o(l.value.hostInfo.isAdministrator ? "\u7BA1\u7406\u5458\u6A21\u5F0F" : "\u666E\u901A\u6743\u9650\u6A21\u5F0F\uFF08\u4EC5\u67E5\u8BE2\uFF09"), 1)
                    ]),
                    _: 1
                  }, 8, [
                    "type"
                  ])) : x("", true)
                ])
              ];
            }),
            default: e(() => {
              var _a, _b;
              return [
                U((r(), P(D, {
                  data: (_b = (_a = l.value) == null ? void 0 : _a.items) != null ? _b : [],
                  border: "",
                  stripe: "",
                  "empty-text": "\u5F53\u524D Windows \u7CFB\u7EDF\u4E2D\u6682\u65E0\u751F\u6548\u7684 netsh \u7AEF\u53E3\u8F6C\u53D1\u89C4\u5219"
                }, {
                  default: e(() => [
                    t(_, {
                      label: "\u7C7B\u578B",
                      width: "90",
                      align: "center"
                    }, {
                      default: e(({ row: s }) => [
                        t(C, {
                          size: "small",
                          effect: "plain"
                        }, {
                          default: e(() => [
                            n(o(s.proxyType), 1)
                          ]),
                          _: 2
                        }, 1024)
                      ]),
                      _: 1
                    }),
                    t(_, {
                      label: "\u4FA6\u542C\u5730\u5740 : \u7AEF\u53E3",
                      "min-width": "190",
                      align: "center"
                    }, {
                      default: e(({ row: s }) => [
                        i("span", ee, o(s.listenAddress) + ":" + o(s.listenPort), 1)
                      ]),
                      _: 1
                    }),
                    t(_, {
                      label: "\u76EE\u6807\u5730\u5740 : \u7AEF\u53E3",
                      "min-width": "190",
                      align: "center"
                    }, {
                      default: e(({ row: s }) => [
                        i("span", te, o(s.connectAddress) + ":" + o(s.connectPort), 1)
                      ]),
                      _: 1
                    }),
                    t(_, {
                      label: "\u7EB3\u7BA1\u72B6\u6001",
                      "min-width": "170",
                      align: "center"
                    }, {
                      default: e(({ row: s }) => {
                        var _a2, _b2;
                        return [
                          t(C, {
                            size: "small",
                            type: (_b2 = (_a2 = A[s.syncStatus]) == null ? void 0 : _a2.type) != null ? _b2 : "info"
                          }, {
                            default: e(() => {
                              var _a3, _b3;
                              return [
                                n(o((_b3 = (_a3 = A[s.syncStatus]) == null ? void 0 : _a3.label) != null ? _b3 : s.syncStatus), 1)
                              ];
                            }),
                            _: 2
                          }, 1032, [
                            "type"
                          ])
                        ];
                      }),
                      _: 1
                    }),
                    t(_, {
                      prop: "ruleName",
                      label: "\u5BF9\u5E94\u6570\u636E\u5E93\u89C4\u5219",
                      "min-width": "150",
                      align: "center"
                    }, {
                      default: e(({ row: s }) => [
                        n(o(s.ruleName || "-"), 1)
                      ]),
                      _: 1
                    }),
                    t(_, {
                      label: "\u64CD\u4F5C",
                      width: "230",
                      fixed: "right",
                      align: "center"
                    }, {
                      default: e(({ row: s }) => [
                        t(p, {
                          link: "",
                          type: "warning",
                          size: "small",
                          onClick: (R) => I(s)
                        }, {
                          default: e(() => [
                            n(" \u6D4B\u901A ")
                          ]),
                          _: 2
                        }, 1032, [
                          "onClick"
                        ]),
                        t(p, {
                          link: "",
                          type: "info",
                          size: "small",
                          onClick: (R) => S(s.deleteCommand)
                        }, {
                          default: e(() => [
                            n(" \u590D\u5236\u5220\u9664\u547D\u4EE4 ")
                          ]),
                          _: 2
                        }, 1032, [
                          "onClick"
                        ]),
                        t(N, {
                          title: `\u786E\u8BA4\u76F4\u63A5\u4ECE Windows netsh \u5220\u9664\u76D1\u542C ${s.listenAddress}:${s.listenPort}\uFF1F`,
                          onConfirm: (R) => V(s)
                        }, {
                          reference: e(() => [
                            t(p, {
                              link: "",
                              type: "danger",
                              size: "small"
                            }, {
                              default: e(() => [
                                n(" \u7CFB\u7EDF\u79FB\u9664 ")
                              ]),
                              _: 1
                            })
                          ]),
                          _: 2
                        }, 1032, [
                          "title",
                          "onConfirm"
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, [
                  "data"
                ])), [
                  [
                    j,
                    g.value
                  ]
                ])
              ];
            }),
            _: 1
          }),
          t(w, {
            shadow: "never"
          }, {
            header: e(() => {
              var _a;
              return [
                i("div", ae, [
                  se,
                  ((_a = l.value) == null ? void 0 : _a.command) ? (r(), P(p, {
                    key: 0,
                    size: "small",
                    link: "",
                    type: "primary",
                    onClick: u[1] || (u[1] = (s) => S(l.value.command))
                  }, {
                    default: e(() => [
                      n(" \u590D\u5236\u67E5\u8BE2\u547D\u4EE4 ")
                    ]),
                    _: 1
                  })) : x("", true)
                ])
              ];
            }),
            default: e(() => {
              var _a, _b, _c;
              return [
                i("div", ne, [
                  i("div", le, "> " + o(((_a = l.value) == null ? void 0 : _a.command) || "netsh interface portproxy show v4tov4"), 1),
                  ((_b = l.value) == null ? void 0 : _b.rawOutput) ? (r(), v("div", oe, o(l.value.rawOutput), 1)) : (r(), v("div", ie, "\uFF08\u5F53\u524D\u65E0\u4EFB\u4F55 portproxy \u8F93\u51FA\u8BB0\u5F55\uFF09")),
                  ((_c = l.value) == null ? void 0 : _c.errorMessage) ? (r(), v("div", ce, o(l.value.errorMessage), 1)) : x("", true)
                ])
              ];
            }),
            _: 1
          })
        ]);
      };
    }
  });
}));
export {
  __tla,
  me as default
};
