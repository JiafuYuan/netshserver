var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a2, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a2, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a2, prop, b[prop]);
    }
  return a2;
};
var __spreadProps = (a2, b) => __defProps(a2, __getOwnPropDescs(b));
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
import { useRole as fe, __tla as __tla_0 } from "./hook-DH1Er-pw.js";
import { R as _e, P as he, __tla as __tla_1 } from "./refresh-TegmChlF.js";
import { u as c, __tla as __tla_2 } from "./hooks-WLoYvQD6.js";
import { d as ge, v as ve, q as p, A as be, X as Ce, Y as xe, K as ye, be as ke, r as n, j as O, o as m, c as L, b as l, i as a, e, g as d, f as r, w as u, h as V, S as g, ad as X, U as q, ac as v, V as we, _ as Ve, __tla as __tla_3 } from "./index-DwPguoBM.js";
import { D as Se } from "./delete-BUVqmax5.js";
import { A as Re, E as $e } from "./edit-pen-BgDQqdRv.js";
import { d as De, a as Ie, b as Ne } from "./check-uFUgSLpJ.js";
import { __tla as __tla_4 } from "./form.vue_vue_type_script_setup_true_lang-DgHLFxl4.js";
import { __tla as __tla_5 } from "./hooks-DqpqC505.js";
import { __tla as __tla_6 } from "./role-gFKKpVHd.js";
import { __tla as __tla_7 } from "./menu-DYh5P282.js";
import "./sortable.esm-DI2ApVGn.js";
import { __tla as __tla_8 } from "./epTheme-Bfrcrj51.js";
let eo;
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
  let Pe, Ue, Be, ze, Ae, Te, Ee;
  Pe = {
    class: "main"
  };
  Ue = {
    key: 0,
    class: "!min-w-[calc(100vw-60vw-268px)] w-full mt-2 px-2 pb-2 bg-bg_color ml-2 overflow-auto"
  };
  Be = {
    class: "flex justify-between w-full px-3 pt-5 pb-4"
  };
  ze = {
    class: "flex"
  };
  Ae = {
    class: "font-bold truncate"
  };
  Te = {
    class: "flex flex-wrap"
  };
  Ee = ge({
    name: "SystemRole",
    __name: "index",
    setup(je) {
      const S = ve(() => [
        "w-[22px]",
        "h-[22px]",
        "flex",
        "justify-center",
        "items-center",
        "outline-none",
        "rounded-[4px]",
        "cursor-pointer",
        "transition-colors",
        "hover:bg-[#0000000f]",
        "dark:hover:bg-[#ffffff1f]",
        "dark:hover:text-[#ffffffd9]"
      ]), R = p(), $ = p(), D = p(), I = p(), N = p(), { form: s, isShow: P, curRow: U, loading: B, columns: H, rowStyle: K, dataList: Q, treeData: W, treeProps: Y, isLinkage: f, pagination: G, isExpandAll: b, isSelectAll: C, treeSearchValue: x, onSearch: z, resetForm: J, openDialog: A, handleMenu: T, handleSave: Z, handleDelete: ee, filterMethod: oe, transformI18n: le, onQueryChanged: te, handleSortChange: ae, handleSizeChange: ne, handleCurrentChange: re, handleSelectionChange: se } = fe(R);
      return be(() => {
        Ce(I, () => __async(this, null, function* () {
          yield xe(), ye(60).then(() => {
            N.value = parseFloat(ke(D.value.getTableDoms().tableWrapper.style.height, "px"));
          });
        }));
      }), (Fe, t) => {
        var _a;
        const y = n("el-input"), _ = n("el-form-item"), E = n("el-option"), ie = n("el-select"), i = n("el-button"), ce = n("el-form"), de = n("el-popconfirm"), pe = n("pure-table"), j = n("IconifyIconOffline"), k = n("el-checkbox"), me = n("el-tree-v2"), w = O("perms"), F = O("tippy");
        return m(), L("div", Pe, [
          l(ce, {
            ref_key: "formRef",
            ref: $,
            inline: true,
            model: e(s),
            class: "search-form bg-bg_color w-[99/100] pl-8 pt-[12px] overflow-auto"
          }, {
            default: a(() => [
              l(_, {
                label: "\u89D2\u8272\u540D\u79F0\uFF1A",
                prop: "roleName"
              }, {
                default: a(() => [
                  l(y, {
                    modelValue: e(s).roleName,
                    "onUpdate:modelValue": t[0] || (t[0] = (o) => e(s).roleName = o),
                    placeholder: "\u8BF7\u8F93\u5165\u89D2\u8272\u540D\u79F0",
                    clearable: "",
                    class: "!w-[180px]"
                  }, null, 8, [
                    "modelValue"
                  ])
                ]),
                _: 1
              }),
              l(_, {
                label: "\u89D2\u8272\u6807\u8BC6\uFF1A",
                prop: "roleCode"
              }, {
                default: a(() => [
                  l(y, {
                    modelValue: e(s).roleCode,
                    "onUpdate:modelValue": t[1] || (t[1] = (o) => e(s).roleCode = o),
                    placeholder: "\u8BF7\u8F93\u5165\u89D2\u8272\u6807\u8BC6",
                    clearable: "",
                    class: "!w-[180px]"
                  }, null, 8, [
                    "modelValue"
                  ])
                ]),
                _: 1
              }),
              l(_, {
                label: "\u72B6\u6001\uFF1A",
                prop: "state"
              }, {
                default: a(() => [
                  l(ie, {
                    modelValue: e(s).state,
                    "onUpdate:modelValue": t[2] || (t[2] = (o) => e(s).state = o),
                    placeholder: "\u8BF7\u9009\u62E9\u72B6\u6001",
                    clearable: "",
                    class: "!w-[180px]"
                  }, {
                    default: a(() => [
                      l(E, {
                        label: "\u5DF2\u542F\u7528",
                        value: true
                      }),
                      l(E, {
                        label: "\u5DF2\u505C\u7528",
                        value: false
                      })
                    ]),
                    _: 1
                  }, 8, [
                    "modelValue"
                  ])
                ]),
                _: 1
              }),
              l(_, null, {
                default: a(() => [
                  l(i, {
                    type: "primary",
                    icon: e(c)("ri:search-line"),
                    loading: e(B),
                    onClick: e(z)
                  }, {
                    default: a(() => [
                      d(" \u641C\u7D22 ")
                    ]),
                    _: 1
                  }, 8, [
                    "icon",
                    "loading",
                    "onClick"
                  ]),
                  l(i, {
                    icon: e(c)(e(_e)),
                    onClick: t[3] || (t[3] = (o) => e(J)($.value))
                  }, {
                    default: a(() => [
                      d(" \u91CD\u7F6E ")
                    ]),
                    _: 1
                  }, 8, [
                    "icon"
                  ])
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, [
            "model"
          ]),
          r("div", {
            ref_key: "contentRef",
            ref: I,
            class: g([
              "flex",
              e(X)() ? "flex-wrap" : ""
            ])
          }, [
            l(e(he), {
              class: g([
                e(P) && !e(X)() ? "!w-[60vw]" : "w-full"
              ]),
              style: {
                transition: "width 220ms cubic-bezier(0.4, 0, 0.2, 1)"
              },
              title: "\u89D2\u8272\u7BA1\u7406",
              columns: e(H),
              onRefresh: e(z)
            }, {
              buttons: a(() => [
                u((m(), V(i, {
                  type: "primary",
                  icon: e(c)(e(Re)),
                  onClick: t[4] || (t[4] = (o) => e(A)())
                }, {
                  default: a(() => [
                    d(" \u65B0\u589E\u89D2\u8272 ")
                  ]),
                  _: 1
                }, 8, [
                  "icon"
                ])), [
                  [
                    w,
                    "system:role:add"
                  ]
                ])
              ]),
              default: a(({ size: o, dynamicColumns: ue }) => [
                l(pe, {
                  ref_key: "tableRef",
                  ref: D,
                  "align-whole": "center",
                  showOverflowTooltip: "",
                  "table-layout": "auto",
                  loading: e(B),
                  size: o,
                  adaptive: "",
                  "row-style": e(K),
                  adaptiveConfig: {
                    offsetBottom: 108
                  },
                  data: e(Q),
                  columns: ue,
                  pagination: __spreadProps(__spreadValues({}, e(G)), {
                    size: o
                  }),
                  "header-cell-style": {
                    background: "var(--el-fill-color-light)",
                    color: "var(--el-text-color-primary)"
                  },
                  onSortChange: e(ae),
                  onSelectionChange: e(se),
                  onPageSizeChange: e(ne),
                  onPageCurrentChange: e(re)
                }, {
                  operation: a(({ row: h }) => [
                    u((m(), V(i, {
                      class: "reset-margin",
                      link: "",
                      type: "primary",
                      size: o,
                      icon: e(c)(e($e)),
                      onClick: (M) => e(A)("\u4FEE\u6539", h)
                    }, {
                      default: a(() => [
                        d(" \u4FEE\u6539 ")
                      ]),
                      _: 2
                    }, 1032, [
                      "size",
                      "icon",
                      "onClick"
                    ])), [
                      [
                        w,
                        "system:role:edit"
                      ]
                    ]),
                    l(de, {
                      title: `\u662F\u5426\u786E\u8BA4\u5220\u9664\u89D2\u8272\u540D\u79F0\u4E3A${h.roleName}\u7684\u8FD9\u6761\u6570\u636E`,
                      onConfirm: (M) => e(ee)(h)
                    }, {
                      reference: a(() => [
                        u((m(), V(i, {
                          class: "reset-margin",
                          link: "",
                          type: "primary",
                          size: o,
                          icon: e(c)(e(Se))
                        }, {
                          default: a(() => [
                            d(" \u5220\u9664 ")
                          ]),
                          _: 2
                        }, 1032, [
                          "size",
                          "icon"
                        ])), [
                          [
                            w,
                            "system:role:remove"
                          ]
                        ])
                      ]),
                      _: 2
                    }, 1032, [
                      "title",
                      "onConfirm"
                    ]),
                    l(i, {
                      class: "reset-margin",
                      link: "",
                      type: "primary",
                      size: o,
                      icon: e(c)(e(De)),
                      onClick: (M) => e(T)(h)
                    }, {
                      default: a(() => [
                        d(" \u6743\u9650 ")
                      ]),
                      _: 2
                    }, 1032, [
                      "size",
                      "icon",
                      "onClick"
                    ])
                  ]),
                  _: 2
                }, 1032, [
                  "loading",
                  "size",
                  "row-style",
                  "data",
                  "columns",
                  "pagination",
                  "onSortChange",
                  "onSelectionChange",
                  "onPageSizeChange",
                  "onPageCurrentChange"
                ])
              ]),
              _: 1
            }, 8, [
              "class",
              "columns",
              "onRefresh"
            ]),
            e(P) ? (m(), L("div", Ue, [
              r("div", Be, [
                r("div", ze, [
                  r("span", {
                    class: g(S.value)
                  }, [
                    u(l(j, {
                      class: "dark:text-white",
                      width: "18px",
                      height: "18px",
                      icon: e(Ie),
                      onClick: e(T)
                    }, null, 8, [
                      "icon",
                      "onClick"
                    ]), [
                      [
                        F,
                        {
                          content: "\u5173\u95ED"
                        }
                      ]
                    ])
                  ], 2),
                  r("span", {
                    class: g([
                      S.value,
                      "ml-2"
                    ])
                  }, [
                    u(l(j, {
                      class: "dark:text-white",
                      width: "18px",
                      height: "18px",
                      icon: e(Ne),
                      onClick: e(Z)
                    }, null, 8, [
                      "icon",
                      "onClick"
                    ]), [
                      [
                        F,
                        {
                          content: "\u4FDD\u5B58\u83DC\u5355\u6743\u9650"
                        }
                      ]
                    ])
                  ], 2)
                ]),
                r("p", Ae, " \u83DC\u5355\u6743\u9650 " + q(`${((_a = e(U)) == null ? void 0 : _a.name) ? `\uFF08${e(U).name}\uFF09` : ""}`), 1)
              ]),
              l(y, {
                modelValue: e(x),
                "onUpdate:modelValue": t[5] || (t[5] = (o) => v(x) ? x.value = o : null),
                placeholder: "\u8BF7\u8F93\u5165\u83DC\u5355\u8FDB\u884C\u641C\u7D22",
                class: "mb-1",
                clearable: "",
                onInput: e(te)
              }, null, 8, [
                "modelValue",
                "onInput"
              ]),
              r("div", Te, [
                l(k, {
                  modelValue: e(b),
                  "onUpdate:modelValue": t[6] || (t[6] = (o) => v(b) ? b.value = o : null),
                  label: "\u5C55\u5F00/\u6298\u53E0"
                }, null, 8, [
                  "modelValue"
                ]),
                l(k, {
                  modelValue: e(C),
                  "onUpdate:modelValue": t[7] || (t[7] = (o) => v(C) ? C.value = o : null),
                  label: "\u5168\u9009/\u5168\u4E0D\u9009"
                }, null, 8, [
                  "modelValue"
                ]),
                l(k, {
                  modelValue: e(f),
                  "onUpdate:modelValue": t[8] || (t[8] = (o) => v(f) ? f.value = o : null),
                  label: "\u7236\u5B50\u8054\u52A8"
                }, null, 8, [
                  "modelValue"
                ])
              ]),
              l(me, {
                ref_key: "treeRef",
                ref: R,
                "show-checkbox": "",
                data: e(W),
                props: e(Y),
                height: N.value,
                "check-strictly": !e(f),
                "filter-method": e(oe)
              }, {
                default: a(({ node: o }) => [
                  r("span", null, q(e(le)(o.label)), 1)
                ]),
                _: 1
              }, 8, [
                "data",
                "props",
                "height",
                "check-strictly",
                "filter-method"
              ])
            ])) : we("", true)
          ], 2)
        ]);
      };
    }
  });
  eo = Ve(Ee, [
    [
      "__scopeId",
      "data-v-add31eea"
    ]
  ]);
}));
export {
  __tla,
  eo as default
};
