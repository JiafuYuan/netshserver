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
import { d as O, q as v, v as A, r as s, o as p, h as f, i as l, b as e, c as N, Q as k, R as I, g as _, f as d, U as x, V as L, ax as M, __tla as __tla_0 } from "./index-DwPguoBM.js";
import { t as Q, __tla as __tla_1 } from "./index-5219UjHu.js";
let Y;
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
  })()
]).then(() => __async(void 0, null, function* () {
  let S, W, j, G, H, J;
  S = d("span", {
    class: "ml-2 text-xs text-gray-400"
  }, " \u542F\u7528\u5C06\u7ACB\u5373\u5199\u5165 Windows netsh ", -1);
  W = {
    class: "flex items-center gap-3 flex-wrap"
  };
  j = {
    class: "w-full p-2.5 rounded bg-gray-900 text-green-400 font-mono text-xs leading-5 break-all"
  };
  G = d("div", null, "# \u6DFB\u52A0 / \u66F4\u65B0\uFF1A", -1);
  H = d("div", {
    class: "mt-1 text-gray-400"
  }, "# \u5220\u9664\uFF1A", -1);
  J = {
    class: "text-amber-300"
  };
  Y = O({
    __name: "form",
    props: {
      formInline: {},
      localAddresses: {},
      groupOptions: {}
    },
    setup(U, { expose: C }) {
      const $ = U, P = v(), a = v($.formInline), g = v(false), m = v(null), h = {
        name: [
          {
            required: true,
            message: "\u8BF7\u8F93\u5165\u89C4\u5219\u540D\u79F0",
            trigger: "blur"
          }
        ],
        proxyType: [
          {
            required: true,
            message: "\u8BF7\u9009\u62E9\u8F6C\u53D1\u7C7B\u578B",
            trigger: "change"
          }
        ],
        listenAddress: [
          {
            required: true,
            message: "\u8BF7\u8F93\u5165\u6216\u9009\u62E9\u76D1\u542C\u5730\u5740",
            trigger: "blur"
          }
        ],
        listenPort: [
          {
            required: true,
            message: "\u8BF7\u8F93\u5165\u76D1\u542C\u7AEF\u53E3",
            trigger: "blur"
          },
          {
            type: "number",
            min: 1,
            max: 65535,
            message: "\u7AEF\u53E3\u8303\u56F4\u4E3A 1 ~ 65535",
            trigger: "blur"
          }
        ],
        connectAddress: [
          {
            required: true,
            message: "\u8BF7\u8F93\u5165\u76EE\u6807\u8FDE\u63A5\u5730\u5740",
            trigger: "blur"
          }
        ],
        connectPort: [
          {
            required: true,
            message: "\u8BF7\u8F93\u5165\u76EE\u6807\u8FDE\u63A5\u7AEF\u53E3",
            trigger: "blur"
          },
          {
            type: "number",
            min: 1,
            max: 65535,
            message: "\u7AEF\u53E3\u8303\u56F4\u4E3A 1 ~ 65535",
            trigger: "blur"
          }
        ]
      }, T = A(() => {
        const n = a.value;
        return `netsh interface portproxy add ${n.proxyType || "v4tov4"} listenaddress=${n.listenAddress || "<listenaddress>"} listenport=${n.listenPort || "<listenport>"} connectaddress=${n.connectAddress || "<connectaddress>"} connectport=${n.connectPort || "<connectport>"}`;
      }), q = A(() => {
        const n = a.value;
        return `netsh interface portproxy delete ${n.proxyType || "v4tov4"} listenaddress=${n.listenAddress || "<listenaddress>"} listenport=${n.listenPort || "<listenport>"}`;
      });
      function R() {
        return __async(this, null, function* () {
          if (!a.value.connectAddress || !a.value.connectPort) {
            M("\u8BF7\u5148\u586B\u5199\u76EE\u6807\u5730\u5740\u548C\u76EE\u6807\u7AEF\u53E3", {
              type: "warning"
            });
            return;
          }
          g.value = true, m.value = null;
          try {
            const n = yield Q({
              host: a.value.connectAddress,
              port: Number(a.value.connectPort),
              timeoutMs: 3e3
            });
            m.value = {
              reachable: n.data.isReachable,
              text: n.data.message
            };
          } finally {
            g.value = false;
          }
        });
      }
      function B() {
        return P.value;
      }
      return C({
        getRef: B
      }), (n, o) => {
        const b = s("el-input"), r = s("el-form-item"), u = s("el-col"), i = s("el-option"), y = s("el-select"), c = s("el-row"), E = s("el-switch"), w = s("el-divider"), V = s("el-input-number"), D = s("el-button"), F = s("el-tag"), z = s("el-form");
        return p(), f(z, {
          ref_key: "ruleFormRef",
          ref: P,
          model: a.value,
          rules: h,
          "label-width": "100px"
        }, {
          default: l(() => [
            e(c, {
              gutter: 16
            }, {
              default: l(() => [
                e(u, {
                  span: 12
                }, {
                  default: l(() => [
                    e(r, {
                      label: "\u89C4\u5219\u540D\u79F0",
                      prop: "name"
                    }, {
                      default: l(() => [
                        e(b, {
                          modelValue: a.value.name,
                          "onUpdate:modelValue": o[0] || (o[0] = (t) => a.value.name = t),
                          placeholder: "\u4F8B\u5982\uFF1A\u5185\u7F51\u670D\u52A1\u6620\u5C04",
                          clearable: ""
                        }, null, 8, [
                          "modelValue"
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                e(u, {
                  span: 12
                }, {
                  default: l(() => [
                    e(r, {
                      label: "\u5206\u7EC4",
                      prop: "groupName"
                    }, {
                      default: l(() => [
                        e(y, {
                          modelValue: a.value.groupName,
                          "onUpdate:modelValue": o[1] || (o[1] = (t) => a.value.groupName = t),
                          placeholder: "\u9009\u62E9\u6216\u8F93\u5165\u5206\u7EC4\u540D",
                          filterable: "",
                          "allow-create": "",
                          "default-first-option": "",
                          clearable: "",
                          class: "w-full"
                        }, {
                          default: l(() => [
                            (p(true), N(k, null, I(n.groupOptions, (t) => (p(), f(i, {
                              key: t,
                              label: t,
                              value: t
                            }, null, 8, [
                              "label",
                              "value"
                            ]))), 128))
                          ]),
                          _: 1
                        }, 8, [
                          "modelValue"
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            e(c, {
              gutter: 16
            }, {
              default: l(() => [
                e(u, {
                  span: 12
                }, {
                  default: l(() => [
                    e(r, {
                      label: "\u8F6C\u53D1\u7C7B\u578B",
                      prop: "proxyType"
                    }, {
                      default: l(() => [
                        e(y, {
                          modelValue: a.value.proxyType,
                          "onUpdate:modelValue": o[2] || (o[2] = (t) => a.value.proxyType = t),
                          class: "w-full"
                        }, {
                          default: l(() => [
                            e(i, {
                              label: "v4tov4 (IPv4 \u2192 IPv4)",
                              value: "v4tov4"
                            }),
                            e(i, {
                              label: "v4tov6 (IPv4 \u2192 IPv6)",
                              value: "v4tov6"
                            }),
                            e(i, {
                              label: "v6tov4 (IPv6 \u2192 IPv4)",
                              value: "v6tov4"
                            }),
                            e(i, {
                              label: "v6tov6 (IPv6 \u2192 IPv6)",
                              value: "v6tov6"
                            })
                          ]),
                          _: 1
                        }, 8, [
                          "modelValue"
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                e(u, {
                  span: 12
                }, {
                  default: l(() => [
                    e(r, {
                      label: "\u7ACB\u5373\u542F\u7528",
                      prop: "isEnabled"
                    }, {
                      default: l(() => [
                        e(E, {
                          modelValue: a.value.isEnabled,
                          "onUpdate:modelValue": o[3] || (o[3] = (t) => a.value.isEnabled = t),
                          "inline-prompt": "",
                          "active-text": "\u542F\u7528",
                          "inactive-text": "\u505C\u7528"
                        }, null, 8, [
                          "modelValue"
                        ]),
                        S
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            e(w, {
              "content-position": "left"
            }, {
              default: l(() => [
                _("\u76D1\u542C\u914D\u7F6E\uFF08\u672C\u673A\u5165\u53E3\uFF09")
              ]),
              _: 1
            }),
            e(c, {
              gutter: 16
            }, {
              default: l(() => [
                e(u, {
                  span: 14
                }, {
                  default: l(() => [
                    e(r, {
                      label: "\u76D1\u542C\u5730\u5740",
                      prop: "listenAddress"
                    }, {
                      default: l(() => [
                        e(y, {
                          modelValue: a.value.listenAddress,
                          "onUpdate:modelValue": o[4] || (o[4] = (t) => a.value.listenAddress = t),
                          placeholder: "\u9009\u62E9\u672C\u673A IP \u6216\u624B\u52A8\u8F93\u5165",
                          filterable: "",
                          "allow-create": "",
                          "default-first-option": "",
                          class: "w-full"
                        }, {
                          default: l(() => [
                            (p(true), N(k, null, I(n.localAddresses, (t) => (p(), f(i, {
                              key: t.address + t.interfaceName,
                              label: `${t.address} (${t.interfaceName})`,
                              value: t.address
                            }, null, 8, [
                              "label",
                              "value"
                            ]))), 128))
                          ]),
                          _: 1
                        }, 8, [
                          "modelValue"
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                e(u, {
                  span: 10
                }, {
                  default: l(() => [
                    e(r, {
                      label: "\u76D1\u542C\u7AEF\u53E3",
                      prop: "listenPort"
                    }, {
                      default: l(() => [
                        e(V, {
                          modelValue: a.value.listenPort,
                          "onUpdate:modelValue": o[5] || (o[5] = (t) => a.value.listenPort = t),
                          min: 1,
                          max: 65535,
                          "controls-position": "right",
                          class: "!w-full"
                        }, null, 8, [
                          "modelValue"
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            e(w, {
              "content-position": "left"
            }, {
              default: l(() => [
                _("\u76EE\u6807\u914D\u7F6E\uFF08\u8F6C\u53D1\u53BB\u5411\uFF09")
              ]),
              _: 1
            }),
            e(c, {
              gutter: 16
            }, {
              default: l(() => [
                e(u, {
                  span: 14
                }, {
                  default: l(() => [
                    e(r, {
                      label: "\u76EE\u6807\u5730\u5740",
                      prop: "connectAddress"
                    }, {
                      default: l(() => [
                        e(b, {
                          modelValue: a.value.connectAddress,
                          "onUpdate:modelValue": o[6] || (o[6] = (t) => a.value.connectAddress = t),
                          placeholder: "\u4F8B\u5982\uFF1A192.168.30.115",
                          clearable: ""
                        }, null, 8, [
                          "modelValue"
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                e(u, {
                  span: 10
                }, {
                  default: l(() => [
                    e(r, {
                      label: "\u76EE\u6807\u7AEF\u53E3",
                      prop: "connectPort"
                    }, {
                      default: l(() => [
                        e(V, {
                          modelValue: a.value.connectPort,
                          "onUpdate:modelValue": o[7] || (o[7] = (t) => a.value.connectPort = t),
                          min: 1,
                          max: 65535,
                          "controls-position": "right",
                          class: "!w-full"
                        }, null, 8, [
                          "modelValue"
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            e(r, {
              label: "\u8FDE\u901A\u6027\u68C0\u6D4B"
            }, {
              default: l(() => [
                d("div", W, [
                  e(D, {
                    size: "small",
                    type: "primary",
                    plain: "",
                    loading: g.value,
                    onClick: R
                  }, {
                    default: l(() => [
                      _(" \u6D4B\u8BD5\u76EE\u6807 TCP \u8FDE\u901A\u6027 ")
                    ]),
                    _: 1
                  }, 8, [
                    "loading"
                  ]),
                  m.value ? (p(), f(F, {
                    key: 0,
                    type: m.value.reachable ? "success" : "danger",
                    size: "small"
                  }, {
                    default: l(() => [
                      _(x(m.value.text), 1)
                    ]),
                    _: 1
                  }, 8, [
                    "type"
                  ])) : L("", true)
                ])
              ]),
              _: 1
            }),
            e(c, {
              gutter: 16
            }, {
              default: l(() => [
                e(u, {
                  span: 12
                }, {
                  default: l(() => [
                    e(r, {
                      label: "\u6392\u5E8F\u53F7",
                      prop: "orderNum"
                    }, {
                      default: l(() => [
                        e(V, {
                          modelValue: a.value.orderNum,
                          "onUpdate:modelValue": o[8] || (o[8] = (t) => a.value.orderNum = t),
                          min: 0,
                          max: 9999,
                          "controls-position": "right",
                          class: "!w-full"
                        }, null, 8, [
                          "modelValue"
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                e(u, {
                  span: 12
                }, {
                  default: l(() => [
                    e(r, {
                      label: "\u5907\u6CE8",
                      prop: "remark"
                    }, {
                      default: l(() => [
                        e(b, {
                          modelValue: a.value.remark,
                          "onUpdate:modelValue": o[9] || (o[9] = (t) => a.value.remark = t),
                          placeholder: "\u53EF\u9009\u5907\u6CE8\u8BF4\u660E",
                          clearable: ""
                        }, null, 8, [
                          "modelValue"
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            e(r, {
              label: "\u547D\u4EE4\u9884\u89C8"
            }, {
              default: l(() => [
                d("div", j, [
                  G,
                  d("div", null, x(T.value), 1),
                  H,
                  d("div", J, x(q.value), 1)
                ])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, [
          "model"
        ]);
      };
    }
  });
}));
export {
  Y as _,
  __tla
};
