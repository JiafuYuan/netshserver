var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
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
import { useFile as O, __tla as __tla_0 } from "./hook-DmUEewhG.js";
import { R as G, P as H, __tla as __tla_1 } from "./refresh-TegmChlF.js";
import { u as r, __tla as __tla_2 } from "./hooks-WLoYvQD6.js";
import { d as J, v as K, q as d, r as i, j as M, o as f, c as Q, b as n, i as o, e, g as s, f as W, w as u, h as _, S as w, ad as x, _ as X, __tla as __tla_3 } from "./index-DwPguoBM.js";
import { D as Y } from "./delete-BUVqmax5.js";
import { A as Z, E as ee } from "./edit-pen-BgDQqdRv.js";
import { D as oe } from "./download-Bg7JF14Q.js";
import { __tla as __tla_4 } from "./form.vue_vue_type_script_setup_true_lang-DsOQK5EX.js";
import { __tla as __tla_5 } from "./hooks-DqpqC505.js";
import "./sortable.esm-DI2ApVGn.js";
import { __tla as __tla_6 } from "./epTheme-Bfrcrj51.js";
let he;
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
  })()
]).then(() => __async(void 0, null, function* () {
  let te, ne;
  te = {
    class: "main"
  };
  ne = J({
    name: "SystemRole",
    __name: "index",
    setup(le) {
      K(() => [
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
      ]), d();
      const h = d(), S = d(), R = d(), { form: c, isShow: D, loading: C, columns: V, rowStyle: P, dataList: B, pagination: $, onSearch: v, resetForm: z, openDialog: y, handleDelete: N, handleDownload: E, transformI18n: ae, handleSortChange: F, handleSizeChange: I, handleCurrentChange: T } = O();
      return (j, l) => {
        const b = i("el-input"), g = i("el-form-item"), a = i("el-button"), A = i("el-form"), U = i("el-popconfirm"), q = i("pure-table"), m = M("perms");
        return f(), Q("div", te, [
          n(A, {
            ref_key: "formRef",
            ref: h,
            inline: true,
            model: e(c),
            class: "search-form bg-bg_color w-[99/100] pl-8 pt-[12px] overflow-auto"
          }, {
            default: o(() => [
              n(g, {
                label: "\u6587\u4EF6\u540D\u79F0\uFF1A",
                prop: "filter"
              }, {
                default: o(() => [
                  n(b, {
                    modelValue: e(c).filter,
                    "onUpdate:modelValue": l[0] || (l[0] = (t) => e(c).filter = t),
                    placeholder: "\u8BF7\u8F93\u5165\u6587\u4EF6\u540D\u79F0",
                    clearable: "",
                    class: "!w-[180px]"
                  }, null, 8, [
                    "modelValue"
                  ])
                ]),
                _: 1
              }),
              n(g, {
                label: "\u6587\u4EF6\u6807\u7B7E\uFF1A",
                prop: "tag"
              }, {
                default: o(() => [
                  n(b, {
                    modelValue: e(c).tag,
                    "onUpdate:modelValue": l[1] || (l[1] = (t) => e(c).tag = t),
                    placeholder: "\u8BF7\u8F93\u5165\u6587\u4EF6\u6807\u7B7E",
                    clearable: "",
                    class: "!w-[180px]"
                  }, null, 8, [
                    "modelValue"
                  ])
                ]),
                _: 1
              }),
              n(g, null, {
                default: o(() => [
                  n(a, {
                    type: "primary",
                    icon: e(r)("ri:search-line"),
                    loading: e(C),
                    onClick: e(v)
                  }, {
                    default: o(() => [
                      s(" \u641C\u7D22 ")
                    ]),
                    _: 1
                  }, 8, [
                    "icon",
                    "loading",
                    "onClick"
                  ]),
                  n(a, {
                    icon: e(r)(e(G)),
                    onClick: l[2] || (l[2] = (t) => e(z)(h.value))
                  }, {
                    default: o(() => [
                      s(" \u91CD\u7F6E ")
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
          W("div", {
            ref_key: "contentRef",
            ref: R,
            class: w([
              "flex",
              e(x)() ? "flex-wrap" : ""
            ])
          }, [
            n(e(H), {
              class: w([
                e(D) && !e(x)() ? "!w-[60vw]" : "w-full"
              ]),
              style: {
                transition: "width 220ms cubic-bezier(0.4, 0, 0.2, 1)"
              },
              title: "\u6587\u4EF6\u7BA1\u7406",
              columns: e(V),
              onRefresh: e(v)
            }, {
              buttons: o(() => [
                u((f(), _(a, {
                  type: "primary",
                  icon: e(r)(e(Z)),
                  onClick: l[3] || (l[3] = (t) => e(y)())
                }, {
                  default: o(() => [
                    s(" \u65B0\u589E\u6587\u4EF6 ")
                  ]),
                  _: 1
                }, 8, [
                  "icon"
                ])), [
                  [
                    m,
                    "system:role:add"
                  ]
                ])
              ]),
              default: o(({ size: t, dynamicColumns: L }) => [
                n(q, {
                  ref_key: "tableRef",
                  ref: S,
                  "align-whole": "center",
                  showOverflowTooltip: "",
                  "table-layout": "auto",
                  adaptive: "",
                  loading: e(C),
                  size: t,
                  "row-style": e(P),
                  adaptiveConfig: {
                    offsetBottom: 108
                  },
                  data: e(B),
                  columns: L,
                  pagination: __spreadProps(__spreadValues({}, e($)), {
                    size: t
                  }),
                  "header-cell-style": {
                    background: "var(--el-fill-color-light)",
                    color: "var(--el-text-color-primary)"
                  },
                  onSortChange: e(F),
                  onSelectionChange: j.handleSelectionChange,
                  onPageSizeChange: e(I),
                  onPageCurrentChange: e(T)
                }, {
                  operation: o(({ row: p }) => [
                    u((f(), _(a, {
                      class: "reset-margin",
                      link: "",
                      type: "primary",
                      size: t,
                      icon: e(r)(e(oe)),
                      onClick: (k) => e(E)(p)
                    }, {
                      default: o(() => [
                        s(" \u4E0B\u8F7D ")
                      ]),
                      _: 2
                    }, 1032, [
                      "size",
                      "icon",
                      "onClick"
                    ])), [
                      [
                        m,
                        "system:role:edit"
                      ]
                    ]),
                    u((f(), _(a, {
                      class: "reset-margin",
                      link: "",
                      type: "primary",
                      size: t,
                      icon: e(r)(e(ee)),
                      onClick: (k) => e(y)("\u4FEE\u6539", p)
                    }, {
                      default: o(() => [
                        s(" \u4FEE\u6539 ")
                      ]),
                      _: 2
                    }, 1032, [
                      "size",
                      "icon",
                      "onClick"
                    ])), [
                      [
                        m,
                        "system:role:edit"
                      ]
                    ]),
                    n(U, {
                      title: `\u662F\u5426\u786E\u8BA4\u5220\u9664\u6587\u4EF6\u540D\u79F0\u4E3A${p.fileName}\u7684\u8FD9\u6761\u6570\u636E`,
                      onConfirm: (k) => e(N)(p)
                    }, {
                      reference: o(() => [
                        u((f(), _(a, {
                          class: "reset-margin",
                          link: "",
                          type: "primary",
                          size: t,
                          icon: e(r)(e(Y))
                        }, {
                          default: o(() => [
                            s(" \u5220\u9664 ")
                          ]),
                          _: 2
                        }, 1032, [
                          "size",
                          "icon"
                        ])), [
                          [
                            m,
                            "system:role:remove"
                          ]
                        ])
                      ]),
                      _: 2
                    }, 1032, [
                      "title",
                      "onConfirm"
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
            ])
          ], 2)
        ]);
      };
    }
  });
  he = X(ne, [
    [
      "__scopeId",
      "data-v-06474167"
    ]
  ]);
}));
export {
  __tla,
  he as default
};
