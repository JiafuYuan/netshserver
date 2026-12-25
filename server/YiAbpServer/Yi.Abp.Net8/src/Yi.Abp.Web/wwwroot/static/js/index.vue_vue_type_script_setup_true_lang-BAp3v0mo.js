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
import { R as s, __tla as __tla_0 } from "./index-BDzxq9K1.js";
import { y as B, aP as F, aX as P, d as S, q as k, r as d, o as p, h as v, i as a, b as e, e as u, V as c, c as V, Q as y, R as N, f as D, U as b, P as E, g as L, __tla as __tla_1 } from "./index-DwPguoBM.js";
import { u as Q, __tla as __tla_2 } from "./hooks-DqpqC505.js";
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
  })()
]).then(() => __async(void 0, null, function* () {
  let z, H;
  z = B({
    nick: [
      {
        required: true,
        message: "\u7528\u6237\u6635\u79F0\u4E3A\u5FC5\u586B\u9879",
        trigger: "blur"
      }
    ],
    userName: [
      {
        required: true,
        message: "\u7528\u6237\u540D\u79F0\u4E3A\u5FC5\u586B\u9879",
        trigger: "blur"
      }
    ],
    password: [
      {
        required: true,
        message: "\u7528\u6237\u5BC6\u7801\u4E3A\u5FC5\u586B\u9879",
        trigger: "blur"
      }
    ],
    phone: [
      {
        required: true,
        message: "\u624B\u673A\u53F7\u4E3A\u5FC5\u586B\u9879",
        trigger: "blur"
      },
      {
        validator: (_, m, n) => {
          m === "" || F(m) ? n() : n(new Error("\u8BF7\u8F93\u5165\u6B63\u786E\u7684\u624B\u673A\u53F7\u7801\u683C\u5F0F"));
        },
        trigger: "blur"
      }
    ],
    email: [
      {
        validator: (_, m, n) => {
          m === "" || P(m) ? n() : n(new Error("\u8BF7\u8F93\u5165\u6B63\u786E\u7684\u90AE\u7BB1\u683C\u5F0F"));
        },
        trigger: "blur"
      }
    ]
  });
  H = {
    key: 0
  };
  X = S({
    __name: "index",
    props: {
      formInline: {
        default: () => ({
          title: "\u65B0\u589E",
          higherDeptOptions: [],
          deptId: null,
          nick: "",
          userName: "",
          password: "",
          phone: "",
          email: "",
          sex: "",
          state: true,
          remark: "",
          roleIds: [],
          roleOptions: []
        })
      }
    },
    setup(_, { expose: m }) {
      const n = _, U = [
        {
          value: "Male",
          label: "\u7537"
        },
        {
          value: "Woman",
          label: "\u5973"
        },
        {
          value: "Unknown",
          label: "\u672A\u77E5"
        }
      ], g = k(), { switchStyle: h } = Q(), t = k(n.formInline);
      function I() {
        return g.value;
      }
      return m({
        getRef: I
      }), (J, o) => {
        const i = d("el-input"), r = d("el-form-item"), x = d("el-option"), w = d("el-select"), R = d("el-cascader"), q = d("el-switch"), C = d("el-row"), O = d("el-form");
        return p(), v(O, {
          ref_key: "ruleFormRef",
          ref: g,
          model: t.value,
          rules: u(z),
          "label-width": "82px"
        }, {
          default: a(() => [
            e(C, {
              gutter: 30
            }, {
              default: a(() => [
                e(u(s), {
                  value: 12,
                  xs: 24,
                  sm: 24
                }, {
                  default: a(() => [
                    e(r, {
                      label: "\u7528\u6237\u6635\u79F0",
                      prop: "nick"
                    }, {
                      default: a(() => [
                        e(i, {
                          modelValue: t.value.nick,
                          "onUpdate:modelValue": o[0] || (o[0] = (l) => t.value.nick = l),
                          clearable: "",
                          placeholder: "\u8BF7\u8F93\u5165\u7528\u6237\u6635\u79F0"
                        }, null, 8, [
                          "modelValue"
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                e(u(s), {
                  value: 12,
                  xs: 24,
                  sm: 24
                }, {
                  default: a(() => [
                    e(r, {
                      label: "\u7528\u6237\u540D\u79F0",
                      prop: "userName"
                    }, {
                      default: a(() => [
                        e(i, {
                          modelValue: t.value.userName,
                          "onUpdate:modelValue": o[1] || (o[1] = (l) => t.value.userName = l),
                          clearable: "",
                          placeholder: "\u8BF7\u8F93\u5165\u7528\u6237\u540D\u79F0"
                        }, null, 8, [
                          "modelValue"
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                t.value.title === "\u65B0\u589E" ? (p(), v(u(s), {
                  key: 0,
                  value: 12,
                  xs: 24,
                  sm: 24
                }, {
                  default: a(() => [
                    e(r, {
                      label: "\u7528\u6237\u5BC6\u7801",
                      prop: "password"
                    }, {
                      default: a(() => [
                        e(i, {
                          modelValue: t.value.password,
                          "onUpdate:modelValue": o[2] || (o[2] = (l) => t.value.password = l),
                          clearable: "",
                          placeholder: "\u8BF7\u8F93\u5165\u7528\u6237\u5BC6\u7801"
                        }, null, 8, [
                          "modelValue"
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })) : c("", true),
                e(u(s), {
                  value: 12,
                  xs: 24,
                  sm: 24
                }, {
                  default: a(() => [
                    e(r, {
                      label: "\u624B\u673A\u53F7",
                      prop: "phone"
                    }, {
                      default: a(() => [
                        e(i, {
                          modelValue: t.value.phone,
                          "onUpdate:modelValue": o[3] || (o[3] = (l) => t.value.phone = l),
                          clearable: "",
                          placeholder: "\u8BF7\u8F93\u5165\u624B\u673A\u53F7"
                        }, null, 8, [
                          "modelValue"
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                e(u(s), {
                  value: 12,
                  xs: 24,
                  sm: 24
                }, {
                  default: a(() => [
                    e(r, {
                      label: "\u90AE\u7BB1",
                      prop: "email"
                    }, {
                      default: a(() => [
                        e(i, {
                          modelValue: t.value.email,
                          "onUpdate:modelValue": o[4] || (o[4] = (l) => t.value.email = l),
                          clearable: "",
                          placeholder: "\u8BF7\u8F93\u5165\u90AE\u7BB1"
                        }, null, 8, [
                          "modelValue"
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                e(u(s), {
                  value: 12,
                  xs: 24,
                  sm: 24
                }, {
                  default: a(() => [
                    e(r, {
                      label: "\u7528\u6237\u6027\u522B"
                    }, {
                      default: a(() => [
                        e(w, {
                          modelValue: t.value.sex,
                          "onUpdate:modelValue": o[5] || (o[5] = (l) => t.value.sex = l),
                          placeholder: "\u8BF7\u9009\u62E9\u7528\u6237\u6027\u522B",
                          class: "w-full",
                          clearable: ""
                        }, {
                          default: a(() => [
                            (p(), V(y, null, N(U, (l, f) => e(x, {
                              key: f,
                              label: l.label,
                              value: l.value
                            }, null, 8, [
                              "label",
                              "value"
                            ])), 64))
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
                e(u(s), {
                  value: 12,
                  xs: 24,
                  sm: 24
                }, {
                  default: a(() => [
                    e(r, {
                      label: "\u5F52\u5C5E\u90E8\u95E8"
                    }, {
                      default: a(() => [
                        e(R, {
                          modelValue: t.value.deptId,
                          "onUpdate:modelValue": o[6] || (o[6] = (l) => t.value.deptId = l),
                          class: "w-full",
                          options: t.value.higherDeptOptions,
                          props: {
                            value: "id",
                            label: "deptName",
                            emitPath: false,
                            checkStrictly: true
                          },
                          clearable: "",
                          filterable: "",
                          placeholder: "\u8BF7\u9009\u62E9\u5F52\u5C5E\u90E8\u95E8"
                        }, {
                          default: a(({ node: l, data: f }) => [
                            D("span", null, b(f.deptName), 1),
                            l.isLeaf ? c("", true) : (p(), V("span", H, " (" + b(f.children.length) + ") ", 1))
                          ]),
                          _: 1
                        }, 8, [
                          "modelValue",
                          "options"
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                t.value.title === "\u65B0\u589E" ? (p(), v(u(s), {
                  key: 1,
                  value: 12,
                  xs: 24,
                  sm: 24
                }, {
                  default: a(() => [
                    e(r, {
                      label: "\u7528\u6237\u72B6\u6001"
                    }, {
                      default: a(() => [
                        e(q, {
                          modelValue: t.value.state,
                          "onUpdate:modelValue": o[7] || (o[7] = (l) => t.value.state = l),
                          "inline-prompt": "",
                          "active-value": true,
                          "inactive-value": false,
                          "active-text": "\u542F\u7528",
                          "inactive-text": "\u505C\u7528",
                          style: E(u(h))
                        }, null, 8, [
                          "modelValue",
                          "style"
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })) : c("", true),
                e(u(s), null, {
                  default: a(() => [
                    e(r, {
                      label: "\u89D2\u8272\u5217\u8868",
                      prop: "ids"
                    }, {
                      default: a(() => [
                        e(w, {
                          modelValue: t.value.roleIds,
                          "onUpdate:modelValue": o[8] || (o[8] = (l) => t.value.roleIds = l),
                          placeholder: "\u8BF7\u9009\u62E9",
                          class: "w-full",
                          clearable: "",
                          multiple: ""
                        }, {
                          default: a(() => [
                            (p(true), V(y, null, N(t.value.roleOptions, (l, f) => (p(), v(x, {
                              key: f,
                              value: l.id,
                              label: l.roleName
                            }, {
                              default: a(() => [
                                L(b(l.roleName), 1)
                              ]),
                              _: 2
                            }, 1032, [
                              "value",
                              "label"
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
                e(u(s), null, {
                  default: a(() => [
                    e(r, {
                      label: "\u5907\u6CE8"
                    }, {
                      default: a(() => [
                        e(i, {
                          modelValue: t.value.remark,
                          "onUpdate:modelValue": o[9] || (o[9] = (l) => t.value.remark = l),
                          placeholder: "\u8BF7\u8F93\u5165\u5907\u6CE8\u4FE1\u606F",
                          type: "textarea"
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
  X as _,
  __tla
};
