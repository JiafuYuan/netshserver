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
import { R as n, __tla as __tla_0 } from "./index-BDzxq9K1.js";
import { y as C, aP as U, aX as k, d as I, q as _, r as s, o as V, h as R, i as l, b as e, e as u, f as B, U as c, c as P, V as S, P as q, __tla as __tla_1 } from "./index-DwPguoBM.js";
import { u as D, __tla as __tla_2 } from "./hooks-DqpqC505.js";
let L;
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
  let E, F;
  E = C({
    deptName: [
      {
        required: true,
        message: "\u90E8\u95E8\u540D\u79F0\u4E3A\u5FC5\u586B\u9879",
        trigger: "blur"
      }
    ],
    deptCode: [
      {
        required: true,
        message: "\u90E8\u95E8\u7F16\u7801\u4E3A\u5FC5\u586B\u9879",
        trigger: "blur"
      }
    ],
    phone: [
      {
        validator: (i, m, r) => {
          m === "" || U(m) ? r() : r(new Error("\u8BF7\u8F93\u5165\u6B63\u786E\u7684\u624B\u673A\u53F7\u7801\u683C\u5F0F"));
        },
        trigger: "blur"
      }
    ],
    email: [
      {
        validator: (i, m, r) => {
          m === "" || k(m) ? r() : r(new Error("\u8BF7\u8F93\u5165\u6B63\u786E\u7684\u90AE\u7BB1\u683C\u5F0F"));
        },
        trigger: "blur"
      }
    ]
  });
  F = {
    key: 0
  };
  L = I({
    __name: "form",
    props: {
      formInline: {
        default: () => ({
          id: "",
          deptCode: "",
          higherDeptOptions: [],
          parentId: "00000000-0000-0000-0000-000000000000",
          deptName: "",
          leader: "",
          phone: "",
          email: "",
          orderNum: 0,
          state: true,
          remark: ""
        })
      }
    },
    setup(i, { expose: m }) {
      const r = i, f = _(), { switchStyle: b } = D(), a = _(r.formInline);
      function g() {
        return f.value;
      }
      return m({
        getRef: g
      }), (O, o) => {
        const x = s("el-cascader"), d = s("el-form-item"), p = s("el-input"), N = s("el-input-number"), w = s("el-switch"), h = s("el-row"), y = s("el-form");
        return V(), R(y, {
          ref_key: "ruleFormRef",
          ref: f,
          model: a.value,
          rules: u(E),
          "label-width": "82px"
        }, {
          default: l(() => [
            e(h, {
              gutter: 30
            }, {
              default: l(() => [
                e(u(n), null, {
                  default: l(() => [
                    e(d, {
                      label: "\u4E0A\u7EA7\u7EC4\u7EC7\u673A\u6784"
                    }, {
                      default: l(() => [
                        e(x, {
                          modelValue: a.value.parentId,
                          "onUpdate:modelValue": o[0] || (o[0] = (t) => a.value.parentId = t),
                          class: "w-full",
                          options: a.value.higherDeptOptions,
                          props: {
                            value: "id",
                            label: "deptName",
                            emitPath: false,
                            checkStrictly: true
                          },
                          clearable: "",
                          filterable: "",
                          placeholder: "\u8BF7\u9009\u62E9\u4E0A\u7EA7\u7EC4\u7EC7\u673A\u6784"
                        }, {
                          default: l(({ node: t, data: v }) => [
                            B("span", null, c(v.deptName), 1),
                            t.isLeaf ? S("", true) : (V(), P("span", F, " (" + c(v.children.length) + ") ", 1))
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
                e(u(n), {
                  value: 12,
                  xs: 24,
                  sm: 24
                }, {
                  default: l(() => [
                    e(d, {
                      label: "\u7EC4\u7EC7\u673A\u6784\u540D\u79F0",
                      prop: "deptName"
                    }, {
                      default: l(() => [
                        e(p, {
                          modelValue: a.value.deptName,
                          "onUpdate:modelValue": o[1] || (o[1] = (t) => a.value.deptName = t),
                          clearable: "",
                          placeholder: "\u8BF7\u8F93\u5165\u7EC4\u7EC7\u673A\u6784\u540D\u79F0"
                        }, null, 8, [
                          "modelValue"
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                e(u(n), {
                  value: 12,
                  xs: 24,
                  sm: 24
                }, {
                  default: l(() => [
                    e(d, {
                      label: "\u7EC4\u7EC7\u673A\u6784\u7F16\u7801",
                      prop: "deptCode"
                    }, {
                      default: l(() => [
                        e(p, {
                          modelValue: a.value.deptCode,
                          "onUpdate:modelValue": o[2] || (o[2] = (t) => a.value.deptCode = t),
                          clearable: "",
                          placeholder: "\u8BF7\u8F93\u5165\u7EC4\u7EC7\u673A\u6784\u7F16\u7801"
                        }, null, 8, [
                          "modelValue"
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                e(u(n), {
                  value: 12,
                  xs: 24,
                  sm: 24
                }, {
                  default: l(() => [
                    e(d, {
                      label: "\u7EC4\u7EC7\u673A\u6784\u8D1F\u8D23\u4EBA"
                    }, {
                      default: l(() => [
                        e(p, {
                          modelValue: a.value.leader,
                          "onUpdate:modelValue": o[3] || (o[3] = (t) => a.value.leader = t),
                          clearable: "",
                          placeholder: "\u8BF7\u8F93\u5165\u7EC4\u7EC7\u673A\u6784\u8D1F\u8D23\u4EBA"
                        }, null, 8, [
                          "modelValue"
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                e(u(n), {
                  value: 12,
                  xs: 24,
                  sm: 24
                }, {
                  default: l(() => [
                    e(d, {
                      label: "\u624B\u673A\u53F7",
                      prop: "phone"
                    }, {
                      default: l(() => [
                        e(p, {
                          modelValue: a.value.phone,
                          "onUpdate:modelValue": o[4] || (o[4] = (t) => a.value.phone = t),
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
                e(u(n), {
                  value: 12,
                  xs: 24,
                  sm: 24
                }, {
                  default: l(() => [
                    e(d, {
                      label: "\u90AE\u7BB1",
                      prop: "email"
                    }, {
                      default: l(() => [
                        e(p, {
                          modelValue: a.value.email,
                          "onUpdate:modelValue": o[5] || (o[5] = (t) => a.value.email = t),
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
                e(u(n), {
                  value: 12,
                  xs: 24,
                  sm: 24
                }, {
                  default: l(() => [
                    e(d, {
                      label: "\u6392\u5E8F"
                    }, {
                      default: l(() => [
                        e(N, {
                          modelValue: a.value.orderNum,
                          "onUpdate:modelValue": o[6] || (o[6] = (t) => a.value.orderNum = t),
                          class: "!w-full",
                          min: 0,
                          max: 9999,
                          "controls-position": "right"
                        }, null, 8, [
                          "modelValue"
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                e(u(n), {
                  value: 12,
                  xs: 24,
                  sm: 24
                }, {
                  default: l(() => [
                    e(d, {
                      label: "\u7EC4\u7EC7\u673A\u6784\u72B6\u6001"
                    }, {
                      default: l(() => [
                        e(w, {
                          modelValue: a.value.state,
                          "onUpdate:modelValue": o[7] || (o[7] = (t) => a.value.state = t),
                          "inline-prompt": "",
                          "active-value": true,
                          "inactive-value": false,
                          "active-text": "\u542F\u7528",
                          "inactive-text": "\u505C\u7528",
                          style: q(u(b))
                        }, null, 8, [
                          "modelValue",
                          "style"
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                e(u(n), null, {
                  default: l(() => [
                    e(d, {
                      label: "\u5907\u6CE8"
                    }, {
                      default: l(() => [
                        e(p, {
                          modelValue: a.value.remark,
                          "onUpdate:modelValue": o[8] || (o[8] = (t) => a.value.remark = t),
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
  L as _,
  __tla
};
