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
import { y as U, d as S, q as g, r as s, o as i, h as v, i as a, b as e, e as t, f as R, U as c, B as O, c as q, V as b, w as d, bd as L, O as p, __tla as __tla_0 } from "./index-DwPguoBM.js";
import { R as r, __tla as __tla_1 } from "./index-BDzxq9K1.js";
import { R as f, __tla as __tla_2 } from "./index-C1KPKal_.js";
let G, B;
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
  let h, F, M, D, P;
  h = U({
    menuName: [
      {
        required: true,
        message: "\u83DC\u5355\u540D\u79F0\u4E3A\u5FC5\u586B\u9879",
        trigger: "blur"
      }
    ],
    name: [
      {
        required: true,
        message: "\u8DEF\u7531\u540D\u79F0\u4E3A\u5FC5\u586B\u9879",
        trigger: "blur"
      }
    ],
    router: [
      {
        required: true,
        message: "\u8DEF\u7531\u8DEF\u5F84\u4E3A\u5FC5\u586B\u9879",
        trigger: "blur"
      }
    ],
    orderNum: [
      {
        required: true,
        message: "\u83DC\u5355\u6392\u5E8F\u4E3A\u5FC5\u586B\u9879",
        trigger: "blur"
      }
    ],
    permissionCode: [
      {
        required: true,
        message: "\u6743\u9650\u6807\u8BC6\u4E3A\u5FC5\u586B\u9879",
        trigger: "blur"
      }
    ]
  });
  B = [
    {
      label: "\u76EE\u5F55",
      value: "Catalogue"
    },
    {
      label: "\u83DC\u5355",
      value: "Menu"
    },
    {
      label: "\u7EC4\u4EF6",
      value: "Component"
    }
  ];
  F = [
    {
      label: "\u542F\u7528",
      tip: "\u542F\u7528\u83DC\u5355",
      value: true
    },
    {
      label: "\u7981\u7528",
      tip: "\u7981\u7528\u83DC\u5355",
      value: false
    }
  ];
  M = [
    {
      label: "\u975E\u5916\u94FE",
      tip: "\u4F7F\u7528\u672C\u5730\u8DEF\u7531",
      value: false
    },
    {
      label: "\u5916\u94FE",
      tip: "\u94FE\u63A5\u5230\u5176\u4ED6\u5730\u5740",
      value: true
    }
  ];
  D = [
    {
      label: "\u663E\u793A",
      tip: "\u4F1A\u5728\u83DC\u5355\u4E2D\u663E\u793A",
      value: true
    },
    {
      label: "\u9690\u85CF",
      tip: "\u4E0D\u4F1A\u5728\u83DC\u5355\u4E2D\u663E\u793A",
      value: false
    }
  ];
  P = {
    key: 0
  };
  G = S({
    __name: "form",
    props: {
      formInline: {
        default: () => ({
          menuType: 0,
          higherMenuOptions: [],
          parentId: "00000000-0000-0000-0000-000000000000",
          menuName: "",
          router: "",
          component: "",
          orderNum: 0,
          menuIcon: "",
          permissionCode: "",
          isShow: true,
          isLink: false,
          state: true,
          routerName: "",
          menuSource: "Pure"
        })
      }
    },
    setup(y, { expose: N }) {
      const w = y, V = g(), l = g(w.formInline);
      function x() {
        return V.value;
      }
      return N({
        getRef: x
      }), (E, o) => {
        const n = s("el-form-item"), C = s("el-cascader"), m = s("el-input"), k = s("el-input-number"), I = s("el-row"), T = s("el-form");
        return i(), v(T, {
          ref_key: "ruleFormRef",
          ref: V,
          model: l.value,
          rules: t(h),
          "label-width": "82px"
        }, {
          default: a(() => [
            e(I, {
              gutter: 30
            }, {
              default: a(() => [
                e(t(r), null, {
                  default: a(() => [
                    e(n, {
                      label: "\u83DC\u5355\u7C7B\u578B"
                    }, {
                      default: a(() => [
                        e(t(f), {
                          modelValue: l.value.menuType,
                          "onUpdate:modelValue": o[0] || (o[0] = (u) => l.value.menuType = u),
                          options: t(B)
                        }, null, 8, [
                          "modelValue",
                          "options"
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                e(t(r), null, {
                  default: a(() => [
                    e(n, {
                      label: "\u4E0A\u7EA7\u83DC\u5355"
                    }, {
                      default: a(() => [
                        e(C, {
                          modelValue: l.value.parentId,
                          "onUpdate:modelValue": o[1] || (o[1] = (u) => l.value.parentId = u),
                          class: "w-full",
                          options: l.value.higherMenuOptions,
                          props: {
                            value: "id",
                            label: "menuName",
                            emitPath: false,
                            checkStrictly: true
                          },
                          clearable: "",
                          filterable: "",
                          placeholder: "\u8BF7\u9009\u62E9\u4E0A\u7EA7\u83DC\u5355"
                        }, {
                          default: a(({ node: u, data: _ }) => [
                            R("span", null, c(t(O)(_.menuName)), 1),
                            u.isLeaf ? b("", true) : (i(), q("span", P, " (" + c(_.children.length) + ") ", 1))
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
                d(e(t(r), {
                  value: 24,
                  xs: 12,
                  sm: 12
                }, {
                  default: a(() => [
                    e(n, {
                      label: "\u83DC\u5355\u56FE\u6807"
                    }, {
                      default: a(() => [
                        e(t(L), {
                          modelValue: l.value.menuIcon,
                          "onUpdate:modelValue": o[2] || (o[2] = (u) => l.value.menuIcon = u),
                          class: "w-full"
                        }, null, 8, [
                          "modelValue"
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 512), [
                  [
                    p,
                    l.value.menuType !== 2
                  ]
                ]),
                d(e(t(r), {
                  value: 24,
                  xs: 12,
                  sm: 12
                }, {
                  default: a(() => [
                    e(n, {
                      label: "\u8DEF\u7531\u540D\u79F0"
                    }, {
                      default: a(() => [
                        e(m, {
                          modelValue: l.value.routerName,
                          "onUpdate:modelValue": o[3] || (o[3] = (u) => l.value.routerName = u),
                          clearable: "",
                          placeholder: "\u8BF7\u8F93\u5165\u8DEF\u7531\u540D\u79F0",
                          class: "w-full"
                        }, null, 8, [
                          "modelValue"
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 512), [
                  [
                    p,
                    l.value.menuType !== 2
                  ]
                ]),
                e(t(r), {
                  value: 12,
                  xs: 24,
                  sm: 24
                }, {
                  default: a(() => [
                    e(n, {
                      label: "\u83DC\u5355\u540D\u79F0",
                      prop: "menuName"
                    }, {
                      default: a(() => [
                        e(m, {
                          modelValue: l.value.menuName,
                          "onUpdate:modelValue": o[4] || (o[4] = (u) => l.value.menuName = u),
                          clearable: "",
                          placeholder: "\u8BF7\u8F93\u5165\u83DC\u5355\u540D\u79F0"
                        }, null, 8, [
                          "modelValue"
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                e(t(r), {
                  value: 12,
                  xs: 24,
                  sm: 24
                }, {
                  default: a(() => [
                    e(n, {
                      label: "\u83DC\u5355\u6392\u5E8F",
                      prop: "orderNum"
                    }, {
                      default: a(() => [
                        e(k, {
                          modelValue: l.value.orderNum,
                          "onUpdate:modelValue": o[5] || (o[5] = (u) => l.value.orderNum = u),
                          class: "!w-full",
                          min: 1,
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
                d(e(t(r), {
                  value: 12,
                  xs: 24,
                  sm: 24
                }, {
                  default: a(() => [
                    e(n, {
                      label: "\u662F\u5426\u4E3A\u5916\u94FE"
                    }, {
                      default: a(() => [
                        e(t(f), {
                          modelValue: !l.value.isLink,
                          options: t(M),
                          onChange: o[6] || (o[6] = ({ option: { value: u } }) => {
                            l.value.isLink = u;
                          })
                        }, null, 8, [
                          "modelValue",
                          "options"
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 512), [
                  [
                    p,
                    l.value.menuType !== 2
                  ]
                ]),
                d(e(t(r), {
                  value: 12,
                  xs: 24,
                  sm: 24
                }, {
                  default: a(() => [
                    e(n, {
                      label: "\u7EC4\u4EF6\u8DEF\u5F84"
                    }, {
                      default: a(() => [
                        e(m, {
                          modelValue: l.value.component,
                          "onUpdate:modelValue": o[7] || (o[7] = (u) => l.value.component = u),
                          clearable: "",
                          placeholder: "\u8BF7\u8F93\u5165\u7EC4\u4EF6\u8DEF\u5F84"
                        }, null, 8, [
                          "modelValue"
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 512), [
                  [
                    p,
                    l.value.menuType === 1
                  ]
                ]),
                l.value.menuType !== 2 ? (i(), v(t(r), {
                  key: 0,
                  value: 12,
                  xs: 24,
                  sm: 24
                }, {
                  default: a(() => [
                    e(n, {
                      label: "\u8DEF\u7531\u8DEF\u5F84",
                      prop: "router"
                    }, {
                      default: a(() => [
                        e(m, {
                          modelValue: l.value.router,
                          "onUpdate:modelValue": o[8] || (o[8] = (u) => l.value.router = u),
                          clearable: "",
                          placeholder: "\u8BF7\u8F93\u5165\u8DEF\u7531\u8DEF\u5F84"
                        }, null, 8, [
                          "modelValue"
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })) : b("", true),
                l.value.menuType !== 0 ? (i(), v(t(r), {
                  key: 1,
                  value: 12,
                  xs: 24,
                  sm: 24
                }, {
                  default: a(() => [
                    e(n, {
                      label: "\u6743\u9650\u6807\u8BC6",
                      prop: "permissionCode"
                    }, {
                      default: a(() => [
                        e(m, {
                          modelValue: l.value.permissionCode,
                          "onUpdate:modelValue": o[9] || (o[9] = (u) => l.value.permissionCode = u),
                          clearable: "",
                          placeholder: "\u8BF7\u8F93\u5165\u6743\u9650\u6807\u8BC6"
                        }, null, 8, [
                          "modelValue"
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })) : b("", true),
                d(e(t(r), {
                  value: 12,
                  xs: 24,
                  sm: 24
                }, {
                  default: a(() => [
                    e(n, {
                      label: "\u662F\u5426\u663E\u793A"
                    }, {
                      default: a(() => [
                        e(t(f), {
                          modelValue: !l.value.isShow,
                          options: t(D),
                          onChange: o[10] || (o[10] = ({ option: { value: u } }) => {
                            l.value.isShow = u;
                          })
                        }, null, 8, [
                          "modelValue",
                          "options"
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 512), [
                  [
                    p,
                    l.value.menuType !== "Component"
                  ]
                ]),
                e(t(r), {
                  value: 12,
                  xs: 24,
                  sm: 24
                }, {
                  default: a(() => [
                    e(n, {
                      label: "\u662F\u5426\u542F\u7528"
                    }, {
                      default: a(() => [
                        e(t(f), {
                          modelValue: !l.value.state,
                          options: t(F),
                          onChange: o[11] || (o[11] = ({ option: { value: u } }) => {
                            l.value.state = u;
                          })
                        }, null, 8, [
                          "modelValue",
                          "options"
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
  G as _,
  __tla,
  B as m
};
