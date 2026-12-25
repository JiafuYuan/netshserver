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
import { d as H, q as g, r as t, j as L, o as c, c as Z, b as n, i as o, e, g as r, w as p, h as u, a_ as G, aZ as J, O as K, B as Q, ax as D, _ as W, __tla as __tla_0 } from "./index-DwPguoBM.js";
import { useMenu as X, __tla as __tla_1 } from "./hook-s_jaLzTu.js";
import { R as Y, P as ee, __tla as __tla_2 } from "./refresh-TegmChlF.js";
import { u as s, __tla as __tla_3 } from "./hooks-WLoYvQD6.js";
import { i as oe, __tla as __tla_4 } from "./menu-DYh5P282.js";
import { D as ne } from "./download-Bg7JF14Q.js";
import { D as te } from "./delete-BUVqmax5.js";
import { A as h, E as le } from "./edit-pen-BgDQqdRv.js";
import { __tla as __tla_5 } from "./form.vue_vue_type_script_setup_true_lang-Cgi0wBkL.js";
import { __tla as __tla_6 } from "./index-BDzxq9K1.js";
import { __tla as __tla_7 } from "./index-C1KPKal_.js";
import "./sortable.esm-DI2ApVGn.js";
import { __tla as __tla_8 } from "./epTheme-Bfrcrj51.js";
let be;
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
  let ae, re;
  ae = {
    class: "main"
  };
  re = H({
    name: "SystemMenu",
    __name: "index",
    setup(ie) {
      const k = g(), b = g(), f = g(), { form: _, loading: C, columns: $, dataList: E, onSearch: w, resetForm: N, openDialog: y, handleDelete: T, handleSelectionChange: A, exportExcel: F } = X();
      function V(R, l) {
        oe({
          fileName: R
        }).then((v) => {
          D("\u4E0A\u4F20\u6210\u529F", {
            type: "success",
            duration: 3500
          }), f.value.clearFiles(), window.location.reload();
        }).catch((v) => {
          x();
        });
      }
      function x() {
        f.value.clearFiles(), D("\u4E0A\u4F20\u5931\u8D25", {
          type: "error"
        });
      }
      return (R, l) => {
        var _a;
        const v = t("el-input"), S = t("el-form-item"), i = t("el-button"), I = t("el-form"), M = t("el-upload"), P = t("el-dropdown-item"), z = t("el-dropdown-menu"), O = t("el-dropdown"), U = t("el-popconfirm"), j = t("pure-table"), d = L("perms");
        return c(), Z("div", ae, [
          n(I, {
            ref_key: "formRef",
            ref: k,
            inline: true,
            model: e(_),
            class: "search-form bg-bg_color w-[99/100] pl-8 pt-[12px] overflow-auto"
          }, {
            default: o(() => [
              n(S, {
                label: "\u83DC\u5355\u540D\u79F0\uFF1A",
                prop: "menuName"
              }, {
                default: o(() => [
                  n(v, {
                    modelValue: e(_).menuName,
                    "onUpdate:modelValue": l[0] || (l[0] = (a) => e(_).menuName = a),
                    placeholder: "\u8BF7\u8F93\u5165\u83DC\u5355\u540D\u79F0",
                    clearable: "",
                    class: "!w-[180px]"
                  }, null, 8, [
                    "modelValue"
                  ])
                ]),
                _: 1
              }),
              n(S, null, {
                default: o(() => [
                  n(i, {
                    type: "primary",
                    icon: e(s)("ri:search-line"),
                    loading: e(C),
                    onClick: e(w)
                  }, {
                    default: o(() => [
                      r(" \u641C\u7D22 ")
                    ]),
                    _: 1
                  }, 8, [
                    "icon",
                    "loading",
                    "onClick"
                  ]),
                  n(i, {
                    icon: e(s)(e(Y)),
                    onClick: l[1] || (l[1] = (a) => e(N)(k.value))
                  }, {
                    default: o(() => [
                      r(" \u91CD\u7F6E ")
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
          n(e(ee), {
            title: "\u83DC\u5355\u7BA1\u7406",
            columns: e($),
            isExpandAll: false,
            tableRef: (_a = b.value) == null ? void 0 : _a.getTableRef(),
            onRefresh: e(w)
          }, {
            buttons: o(() => [
              p((c(), u(i, {
                type: "primary",
                icon: e(s)(e(h)),
                onClick: l[2] || (l[2] = (a) => e(y)())
              }, {
                default: o(() => [
                  r(" \u65B0\u589E\u83DC\u5355 ")
                ]),
                _: 1
              }, 8, [
                "icon"
              ])), [
                [
                  d,
                  "system:menu:add"
                ]
              ]),
              p((c(), u(O, {
                style: {
                  margin: "0 10px"
                }
              }, {
                dropdown: o(() => [
                  n(z, null, {
                    default: o(() => [
                      n(P, null, {
                        default: o(() => [
                          n(M, {
                            ref_key: "upload",
                            ref: f,
                            name: "input",
                            headers: {
                              Authorization: "Bearer " + e(G)().accessToken
                            },
                            action: e(J)().getApiBaseUrl + "/commonFile/uploadExcel",
                            limit: 1,
                            "show-file-list": false,
                            "on-success": V,
                            "on-error": x
                          }, {
                            default: o(() => [
                              r(" \u4E0A\u4F20\u6587\u4EF6 ")
                            ]),
                            _: 1
                          }, 8, [
                            "headers",
                            "action"
                          ])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ]),
                default: o(() => [
                  n(i, {
                    icon: e(s)(e(h))
                  }, {
                    default: o(() => [
                      r(" \u6279\u91CF\u5BFC\u5165 ")
                    ]),
                    _: 1
                  }, 8, [
                    "icon"
                  ])
                ]),
                _: 1
              })), [
                [
                  d,
                  "system:menu:import"
                ]
              ]),
              n(i, {
                type: "primary",
                icon: e(s)(e(ne)),
                onClick: l[3] || (l[3] = (a) => e(F)())
              }, {
                default: o(() => [
                  r(" \u5BFC\u51FA ")
                ]),
                _: 1
              }, 8, [
                "icon"
              ])
            ]),
            default: o(({ size: a, dynamicColumns: q }) => [
              n(j, {
                ref_key: "tableRef",
                ref: b,
                adaptiveConfig: {
                  offsetBottom: 45
                },
                "align-whole": "center",
                showOverflowTooltip: "",
                "table-layout": "auto",
                adaptive: "",
                "row-key": "id",
                loading: e(C),
                size: a,
                data: e(E),
                columns: q,
                "header-cell-style": {
                  background: "var(--el-fill-color-light)",
                  color: "var(--el-text-color-primary)"
                },
                onSelectionChange: e(A)
              }, {
                operation: o(({ row: m }) => {
                  var _a2;
                  return [
                    p((c(), u(i, {
                      class: "reset-margin",
                      link: "",
                      type: "primary",
                      size: a,
                      icon: e(s)(e(le)),
                      onClick: (B) => e(y)("\u4FEE\u6539", m)
                    }, {
                      default: o(() => [
                        r(" \u4FEE\u6539 ")
                      ]),
                      _: 2
                    }, 1032, [
                      "size",
                      "icon",
                      "onClick"
                    ])), [
                      [
                        d,
                        "system:menu:edit"
                      ]
                    ]),
                    p((c(), u(i, {
                      class: "reset-margin",
                      link: "",
                      type: "primary",
                      size: a,
                      icon: e(s)(e(h)),
                      onClick: (B) => e(y)("\u65B0\u589E", {
                        parentId: m.id
                      })
                    }, {
                      default: o(() => [
                        r(" \u65B0\u589E ")
                      ]),
                      _: 2
                    }, 1032, [
                      "size",
                      "icon",
                      "onClick"
                    ])), [
                      [
                        d,
                        "system:menu:add"
                      ],
                      [
                        K,
                        m.menuType !== 3
                      ]
                    ]),
                    n(U, {
                      title: `\u662F\u5426\u786E\u8BA4\u5220\u9664\u83DC\u5355\u540D\u79F0\u4E3A${e(Q)(m.menuName)}\u7684\u8FD9\u6761\u6570\u636E${((_a2 = m == null ? void 0 : m.children) == null ? void 0 : _a2.length) > 0 ? "\u3002\u6CE8\u610F\u4E0B\u7EA7\u83DC\u5355\u4E5F\u4F1A\u4E00\u5E76\u5220\u9664\uFF0C\u8BF7\u8C28\u614E\u64CD\u4F5C" : ""}`,
                      onConfirm: (B) => e(T)(m)
                    }, {
                      reference: o(() => [
                        p((c(), u(i, {
                          class: "reset-margin",
                          link: "",
                          type: "primary",
                          size: a,
                          icon: e(s)(e(te))
                        }, {
                          default: o(() => [
                            r(" \u5220\u9664 ")
                          ]),
                          _: 2
                        }, 1032, [
                          "size",
                          "icon"
                        ])), [
                          [
                            d,
                            "system:menu:remove"
                          ]
                        ])
                      ]),
                      _: 2
                    }, 1032, [
                      "title",
                      "onConfirm"
                    ])
                  ];
                }),
                _: 2
              }, 1032, [
                "loading",
                "size",
                "data",
                "columns",
                "onSelectionChange"
              ])
            ]),
            _: 1
          }, 8, [
            "columns",
            "tableRef",
            "onRefresh"
          ])
        ]);
      };
    }
  });
  be = W(re, [
    [
      "__scopeId",
      "data-v-6a249322"
    ]
  ]);
}));
export {
  __tla,
  be as default
};
