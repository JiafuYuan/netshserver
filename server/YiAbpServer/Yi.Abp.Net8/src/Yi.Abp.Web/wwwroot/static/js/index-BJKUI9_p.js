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
import { d as U, u as q, q as I, v as Q, A as G, w as J, c as h, h as m, V as z, b as s, i as e, r as i, j as K, o as r, Q as R, R as N, e as u, f as a, U as n, P, a5 as X, g as o, ax as w, __tla as __tla_0 } from "./index-DwPguoBM.js";
import { g as Y, a as Z, i as ee, __tla as __tla_1 } from "./index-5219UjHu.js";
import { u as v, __tla as __tla_2 } from "./hooks-WLoYvQD6.js";
let ke;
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
  let te, se, le, ae, ne, oe, ie, re, ce, ue, de, pe, me, fe, _e, ye, ve, ge, be;
  te = {
    class: "p-1"
  };
  se = {
    class: "flex items-center justify-between"
  };
  le = {
    class: "text-sm text-gray-500"
  };
  ae = {
    class: "text-3xl font-bold mt-2 mb-1"
  };
  ne = {
    class: "text-xs text-gray-400"
  };
  oe = {
    class: "flex items-center justify-between"
  };
  ie = a("span", {
    class: "font-semibold"
  }, "\u4E3B\u673A\u4E0E Netsh \u8FD0\u884C\u73AF\u5883", -1);
  re = {
    class: "flex flex-wrap gap-2"
  };
  ce = a("span", {
    class: "font-semibold"
  }, "\u5FEB\u6377\u64CD\u4F5C", -1);
  ue = {
    class: "grid grid-cols-2 gap-3"
  };
  de = a("div", {
    class: "mt-4 p-3 rounded bg-gray-50 dark:bg-gray-800 text-xs text-gray-500 leading-6"
  }, [
    a("div", null, "\u5E38\u7528\u547D\u4EE4\u53C2\u8003\uFF1A"),
    a("div", {
      class: "font-mono text-gray-700 dark:text-gray-300 truncate"
    }, " netsh interface portproxy show v4tov4 "),
    a("div", {
      class: "font-mono text-gray-700 dark:text-gray-300 truncate"
    }, " netsh interface portproxy add v4tov4 listenaddress=... ")
  ], -1);
  pe = {
    class: "flex items-center justify-between"
  };
  me = a("span", {
    class: "font-semibold"
  }, "\u8F6C\u53D1\u89C4\u5219\u4E00\u89C8", -1);
  fe = {
    class: "font-mono text-xs"
  };
  _e = {
    class: "flex items-center justify-between"
  };
  ye = a("span", {
    class: "font-semibold"
  }, "\u6700\u8FD1\u547D\u4EE4\u6267\u884C\u65E5\u5FD7", -1);
  ve = {
    class: "text-xs"
  };
  ge = {
    class: "font-mono break-all text-gray-600 dark:text-gray-300"
  };
  be = {
    key: 0,
    class: "text-red-500 mt-1"
  };
  ke = U({
    name: "Welcome",
    __name: "index",
    setup(xe) {
      const g = q(), $ = I(false), _ = I(false), l = I(null), j = Q(() => {
        var _a, _b, _c, _d, _e2, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r;
        return [
          {
            title: "\u5DF2\u914D\u7F6E\u89C4\u5219\u603B\u6570",
            value: (_b = (_a = l.value) == null ? void 0 : _a.totalRuleCount) != null ? _b : 0,
            sub: `\u5DF2\u542F\u7528 ${(_d = (_c = l.value) == null ? void 0 : _c.enabledRuleCount) != null ? _d : 0} \u6761`,
            icon: "ri:route-line",
            color: "#409EFF",
            bg: "#ecf5ff",
            route: "/portproxy/rules/index"
          },
          {
            title: "\u7CFB\u7EDF\u5B9E\u65F6\u751F\u6548",
            value: (_f = (_e2 = l.value) == null ? void 0 : _e2.activeInSystemCount) != null ? _f : 0,
            sub: `\u672A\u7EB3\u7BA1 ${(_h = (_g = l.value) == null ? void 0 : _g.unmanagedSystemRuleCount) != null ? _h : 0} \u6761`,
            icon: "ri:terminal-box-line",
            color: "#67C23A",
            bg: "#f0f9eb",
            route: "/portproxy/live/index"
          },
          {
            title: "\u5F85\u540C\u6B65 / \u5F02\u5E38\u89C4\u5219",
            value: (_j = (_i = l.value) == null ? void 0 : _i.outOfSyncCount) != null ? _j : 0,
            sub: ((_l = (_k = l.value) == null ? void 0 : _k.outOfSyncCount) != null ? _l : 0) === 0 ? "\u6570\u636E\u5E93\u4E0E\u7CFB\u7EDF\u4E00\u81F4" : "\u5EFA\u8BAE\u6267\u884C\u4E00\u952E\u540C\u6B65",
            icon: "ri:alert-line",
            color: ((_n = (_m = l.value) == null ? void 0 : _m.outOfSyncCount) != null ? _n : 0) > 0 ? "#E6A23C" : "#67C23A",
            bg: ((_p = (_o = l.value) == null ? void 0 : _o.outOfSyncCount) != null ? _p : 0) > 0 ? "#fdf6ec" : "#f0f9eb",
            route: "/portproxy/rules/index"
          },
          {
            title: "\u4ECA\u65E5\u6267\u884C\u547D\u4EE4",
            value: (_r = (_q = l.value) == null ? void 0 : _q.todayLogCount) != null ? _r : 0,
            sub: "netsh \u64CD\u4F5C\u5BA1\u8BA1\u8BB0\u5F55",
            icon: "ri:file-list-3-line",
            color: "#7846e5",
            bg: "#f6f4fe",
            route: "/portproxy/logs/index"
          }
        ];
      }), D = {
        Active: {
          label: "\u5DF2\u751F\u6548",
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
          label: "\u76EE\u6807\u4E0D\u4E00\u81F4",
          type: "danger"
        },
        ResidualInSystem: {
          label: "\u7CFB\u7EDF\u6B8B\u7559",
          type: "danger"
        },
        Unmanaged: {
          label: "\u672A\u7EB3\u7BA1",
          type: "warning"
        }
      };
      function C() {
        return __async(this, null, function* () {
          $.value = true;
          try {
            const c = yield Y();
            l.value = c.data;
          } finally {
            $.value = false;
          }
        });
      }
      function M() {
        return __async(this, null, function* () {
          _.value = true;
          try {
            const c = yield Z(), { totalCount: d, successCount: k, failedCount: p } = c.data;
            p === 0 ? w(`\u5DF2\u540C\u6B65 ${k}/${d} \u6761\u542F\u7528\u89C4\u5219\u5230 Windows \u7CFB\u7EDF`, {
              type: "success"
            }) : w(`\u540C\u6B65\u5B8C\u6210\uFF1A\u6210\u529F ${k} \u6761\uFF0C\u5931\u8D25 ${p} \u6761\uFF0C\u8BF7\u67E5\u770B\u6267\u884C\u65E5\u5FD7`, {
              type: "warning"
            }), yield C();
          } finally {
            _.value = false;
          }
        });
      }
      function L() {
        return __async(this, null, function* () {
          _.value = true;
          try {
            const c = yield ee();
            w(`\u626B\u63CF\u7CFB\u7EDF\u89C4\u5219 ${c.data.totalSystemCount} \u6761\uFF0C\u65B0\u5BFC\u5165 ${c.data.importedCount} \u6761\uFF0C\u8DF3\u8FC7 ${c.data.skippedCount} \u6761`, {
              type: "success"
            }), yield C();
          } finally {
            _.value = false;
          }
        });
      }
      function T(c) {
        return __async(this, null, function* () {
          try {
            yield navigator.clipboard.writeText(c), w(`\u5DF2\u590D\u5236\uFF1A${c}`, {
              type: "success"
            });
          } catch (e2) {
            w("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u590D\u5236", {
              type: "warning"
            });
          }
        });
      }
      return G(() => {
        C();
      }), (c, d) => {
        const k = i("el-alert"), p = i("el-card"), b = i("el-col"), A = i("el-row"), f = i("el-button"), x = i("el-descriptions-item"), y = i("el-tag"), V = i("el-descriptions"), S = i("el-table-column"), B = i("el-table"), E = i("el-empty"), F = i("el-timeline-item"), O = i("el-timeline"), H = K("loading");
        return J((r(), h("div", te, [
          l.value && !l.value.hostInfo.isAdministrator ? (r(), m(k, {
            key: 0,
            class: "mb-4",
            title: "\u5F53\u524D\u540E\u7AEF\u670D\u52A1\u672A\u4EE5\u7BA1\u7406\u5458\u8EAB\u4EFD\u8FD0\u884C",
            type: "warning",
            "show-icon": "",
            closable: false,
            description: "Windows \u6267\u884C netsh interface portproxy add/delete \u547D\u4EE4\u9700\u8981\u7BA1\u7406\u5458\u6743\u9650\u3002\u5F53\u524D\u53EF\u6B63\u5E38\u67E5\u8BE2\u5B9E\u65F6\u8F6C\u53D1\u72B6\u6001\u4E0E\u7BA1\u7406\u6570\u636E\u5E93\u914D\u7F6E\uFF0C\u82E5\u9700\u5199\u5165\u7CFB\u7EDF\u8F6C\u53D1\u89C4\u5219\u8BF7\u4EE5\u7BA1\u7406\u5458\u6743\u9650\u542F\u52A8\u670D\u52A1\u7AEF\u3002"
          })) : z("", true),
          s(A, {
            gutter: 16,
            class: "mb-4"
          }, {
            default: e(() => [
              (r(true), h(R, null, N(j.value, (t) => (r(), m(b, {
                key: t.title,
                xs: 24,
                sm: 12,
                lg: 6,
                class: "mb-3 lg:mb-0"
              }, {
                default: e(() => [
                  s(p, {
                    shadow: "hover",
                    class: "cursor-pointer transition-all",
                    onClick: (W) => u(g).push(t.route)
                  }, {
                    default: e(() => [
                      a("div", se, [
                        a("div", null, [
                          a("div", le, n(t.title), 1),
                          a("div", ae, n(t.value), 1),
                          a("div", ne, n(t.sub), 1)
                        ]),
                        a("div", {
                          class: "w-14 h-14 rounded-lg flex items-center justify-center",
                          style: P({
                            backgroundColor: t.bg
                          })
                        }, [
                          (r(), m(X(u(v)(t.icon)), {
                            style: P({
                              color: t.color,
                              fontSize: "28px"
                            })
                          }, null, 8, [
                            "style"
                          ]))
                        ], 4)
                      ])
                    ]),
                    _: 2
                  }, 1032, [
                    "onClick"
                  ])
                ]),
                _: 2
              }, 1024))), 128))
            ]),
            _: 1
          }),
          s(A, {
            gutter: 16,
            class: "mb-4"
          }, {
            default: e(() => [
              s(b, {
                xs: 24,
                lg: 15,
                class: "mb-4 lg:mb-0"
              }, {
                default: e(() => [
                  s(p, {
                    shadow: "never"
                  }, {
                    header: e(() => [
                      a("div", oe, [
                        ie,
                        s(f, {
                          size: "small",
                          icon: u(v)("ep:refresh"),
                          onClick: C
                        }, {
                          default: e(() => [
                            o(" \u5237\u65B0\u72B6\u6001 ")
                          ]),
                          _: 1
                        }, 8, [
                          "icon"
                        ])
                      ])
                    ]),
                    default: e(() => [
                      l.value ? (r(), m(V, {
                        key: 0,
                        column: 2,
                        border: "",
                        size: "small"
                      }, {
                        default: e(() => [
                          s(x, {
                            label: "\u4E3B\u673A\u540D\u79F0"
                          }, {
                            default: e(() => [
                              o(n(l.value.hostInfo.machineName), 1)
                            ]),
                            _: 1
                          }),
                          s(x, {
                            label: "\u64CD\u4F5C\u7CFB\u7EDF"
                          }, {
                            default: e(() => [
                              o(n(l.value.hostInfo.osDescription), 1)
                            ]),
                            _: 1
                          }),
                          s(x, {
                            label: "\u7BA1\u7406\u5458\u6743\u9650"
                          }, {
                            default: e(() => [
                              s(y, {
                                type: l.value.hostInfo.isAdministrator ? "success" : "danger",
                                size: "small"
                              }, {
                                default: e(() => [
                                  o(n(l.value.hostInfo.isAdministrator ? "\u5DF2\u5177\u5907\u7BA1\u7406\u5458\u6743\u9650" : "\u975E\u7BA1\u7406\u5458\uFF08\u4EC5\u53EA\u8BFB/\u4FDD\u5B58\u914D\u7F6E\uFF09"), 1)
                                ]),
                                _: 1
                              }, 8, [
                                "type"
                              ])
                            ]),
                            _: 1
                          }),
                          s(x, {
                            label: "IP Helper \u670D\u52A1 (iphlpsvc)"
                          }, {
                            default: e(() => [
                              s(y, {
                                type: l.value.hostInfo.ipHelperServiceStatus === "Running" ? "success" : "warning",
                                size: "small"
                              }, {
                                default: e(() => [
                                  o(n(l.value.hostInfo.ipHelperServiceStatus), 1)
                                ]),
                                _: 1
                              }, 8, [
                                "type"
                              ])
                            ]),
                            _: 1
                          }),
                          s(x, {
                            label: "\u53EF\u7528\u76D1\u542C\u5730\u5740",
                            span: 2
                          }, {
                            default: e(() => [
                              a("div", re, [
                                (r(true), h(R, null, N(l.value.hostInfo.localAddresses, (t) => (r(), m(y, {
                                  key: t.address + t.interfaceName,
                                  size: "small",
                                  effect: "plain",
                                  class: "cursor-pointer",
                                  onClick: (W) => T(t.address)
                                }, {
                                  default: e(() => [
                                    o(n(t.address) + " (" + n(t.interfaceName) + ") ", 1)
                                  ]),
                                  _: 2
                                }, 1032, [
                                  "onClick"
                                ]))), 128))
                              ])
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })) : z("", true)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }),
              s(b, {
                xs: 24,
                lg: 9
              }, {
                default: e(() => [
                  s(p, {
                    shadow: "never",
                    class: "h-full"
                  }, {
                    header: e(() => [
                      ce
                    ]),
                    default: e(() => [
                      a("div", ue, [
                        s(f, {
                          type: "primary",
                          icon: u(v)("ri:arrow-left-right-line"),
                          onClick: d[0] || (d[0] = (t) => u(g).push("/portproxy/rules/index"))
                        }, {
                          default: e(() => [
                            o(" \u7BA1\u7406\u8F6C\u53D1\u89C4\u5219 ")
                          ]),
                          _: 1
                        }, 8, [
                          "icon"
                        ]),
                        s(f, {
                          type: "success",
                          plain: "",
                          loading: _.value,
                          icon: u(v)("ri:refresh-line"),
                          onClick: M
                        }, {
                          default: e(() => [
                            o(" \u4E00\u952E\u540C\u6B65\u5230\u7CFB\u7EDF ")
                          ]),
                          _: 1
                        }, 8, [
                          "loading",
                          "icon"
                        ]),
                        s(f, {
                          type: "warning",
                          plain: "",
                          loading: _.value,
                          icon: u(v)("ri:download-cloud-2-line"),
                          onClick: L
                        }, {
                          default: e(() => [
                            o(" \u4ECE\u7CFB\u7EDF\u5BFC\u5165\u89C4\u5219 ")
                          ]),
                          _: 1
                        }, 8, [
                          "loading",
                          "icon"
                        ]),
                        s(f, {
                          plain: "",
                          icon: u(v)("ri:terminal-box-line"),
                          onClick: d[1] || (d[1] = (t) => u(g).push("/portproxy/live/index"))
                        }, {
                          default: e(() => [
                            o(" \u67E5\u770B\u7CFB\u7EDF\u5B9E\u65F6\u8868 ")
                          ]),
                          _: 1
                        }, 8, [
                          "icon"
                        ])
                      ]),
                      de
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          s(A, {
            gutter: 16
          }, {
            default: e(() => [
              s(b, {
                xs: 24,
                lg: 14,
                class: "mb-4 lg:mb-0"
              }, {
                default: e(() => [
                  s(p, {
                    shadow: "never"
                  }, {
                    header: e(() => [
                      a("div", pe, [
                        me,
                        s(f, {
                          link: "",
                          type: "primary",
                          onClick: d[2] || (d[2] = (t) => u(g).push("/portproxy/rules/index"))
                        }, {
                          default: e(() => [
                            o(" \u67E5\u770B\u5168\u90E8 ")
                          ]),
                          _: 1
                        })
                      ])
                    ]),
                    default: e(() => {
                      var _a, _b;
                      return [
                        s(B, {
                          data: (_b = (_a = l.value) == null ? void 0 : _a.recentRules) != null ? _b : [],
                          size: "small",
                          "empty-text": "\u6682\u65E0\u8F6C\u53D1\u89C4\u5219\uFF0C\u70B9\u51FB\u4E0A\u65B9\u201C\u7BA1\u7406\u8F6C\u53D1\u89C4\u5219\u201D\u65B0\u589E\u6216\u4ECE\u7CFB\u7EDF\u5BFC\u5165"
                        }, {
                          default: e(() => [
                            s(S, {
                              prop: "name",
                              label: "\u89C4\u5219\u540D\u79F0",
                              "min-width": "120",
                              "show-overflow-tooltip": ""
                            }),
                            s(S, {
                              label: "\u7C7B\u578B",
                              width: "80",
                              align: "center"
                            }, {
                              default: e(({ row: t }) => [
                                s(y, {
                                  size: "small",
                                  effect: "plain"
                                }, {
                                  default: e(() => [
                                    o(n(t.proxyType), 1)
                                  ]),
                                  _: 2
                                }, 1024)
                              ]),
                              _: 1
                            }),
                            s(S, {
                              label: "\u76D1\u542C \u2192 \u76EE\u6807",
                              "min-width": "240"
                            }, {
                              default: e(({ row: t }) => [
                                a("span", fe, n(t.listenAddress) + ":" + n(t.listenPort) + " \u2192 " + n(t.connectAddress) + ":" + n(t.connectPort), 1)
                              ]),
                              _: 1
                            }),
                            s(S, {
                              label: "\u7CFB\u7EDF\u72B6\u6001",
                              width: "100",
                              align: "center"
                            }, {
                              default: e(({ row: t }) => {
                                var _a2, _b2;
                                return [
                                  s(y, {
                                    size: "small",
                                    type: (_b2 = (_a2 = D[t.syncStatus]) == null ? void 0 : _a2.type) != null ? _b2 : "info"
                                  }, {
                                    default: e(() => {
                                      var _a3, _b3;
                                      return [
                                        o(n((_b3 = (_a3 = D[t.syncStatus]) == null ? void 0 : _a3.label) != null ? _b3 : t.syncStatus), 1)
                                      ];
                                    }),
                                    _: 2
                                  }, 1032, [
                                    "type"
                                  ])
                                ];
                              }),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, [
                          "data"
                        ])
                      ];
                    }),
                    _: 1
                  })
                ]),
                _: 1
              }),
              s(b, {
                xs: 24,
                lg: 10
              }, {
                default: e(() => [
                  s(p, {
                    shadow: "never"
                  }, {
                    header: e(() => [
                      a("div", _e, [
                        ye,
                        s(f, {
                          link: "",
                          type: "primary",
                          onClick: d[3] || (d[3] = (t) => u(g).push("/portproxy/logs/index"))
                        }, {
                          default: e(() => [
                            o(" \u66F4\u591A\u65E5\u5FD7 ")
                          ]),
                          _: 1
                        })
                      ])
                    ]),
                    default: e(() => {
                      var _a, _b;
                      return [
                        ((_b = (_a = l.value) == null ? void 0 : _a.recentLogs) == null ? void 0 : _b.length) ? (r(), m(O, {
                          key: 1,
                          class: "pl-1 max-h-[340px] overflow-auto"
                        }, {
                          default: e(() => [
                            (r(true), h(R, null, N(l.value.recentLogs, (t) => (r(), m(F, {
                              key: t.id,
                              type: t.isSuccess ? "success" : "danger",
                              timestamp: `${t.creationTime} \xB7 ${t.operatorName || "system"}`,
                              placement: "top"
                            }, {
                              default: e(() => [
                                a("div", ve, [
                                  s(y, {
                                    size: "small",
                                    type: t.isSuccess ? "success" : "danger",
                                    class: "mr-1"
                                  }, {
                                    default: e(() => [
                                      o(n(t.action), 1)
                                    ]),
                                    _: 2
                                  }, 1032, [
                                    "type"
                                  ]),
                                  a("span", ge, n(t.command), 1),
                                  t.errorMessage ? (r(), h("div", be, n(t.errorMessage), 1)) : z("", true)
                                ])
                              ]),
                              _: 2
                            }, 1032, [
                              "type",
                              "timestamp"
                            ]))), 128))
                          ]),
                          _: 1
                        })) : (r(), m(E, {
                          key: 0,
                          description: "\u6682\u65E0\u6267\u884C\u8BB0\u5F55",
                          "image-size": 60
                        }))
                      ];
                    }),
                    _: 1
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          })
        ])), [
          [
            H,
            $.value
          ]
        ]);
      };
    }
  });
}));
export {
  __tla,
  ke as default
};
