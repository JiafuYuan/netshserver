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
      } catch (e) {
        reject(e);
      }
    };
    var rejected = (value) => {
      try {
        step(generator.throw(value));
      } catch (e) {
        reject(e);
      }
    };
    var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
    step((generator = generator.apply(__this, __arguments)).next());
  });
};
import { o as _, c as f, f as p, d as A, q as u, p as U, v as Z, J as P, r as a, j as T, w, b as o, i as s, O as F, S as y, e as c, g as C, U as z, P as J, _ as G, __tla as __tla_0 } from "./index-DwPguoBM.js";
import { u as K, __tla as __tla_1 } from "./hooks-WLoYvQD6.js";
import { d as Q } from "./git-branch-line-BhusJOme.js";
let xe;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch (e) {
    }
  })(),
  (() => {
    try {
      return __tla_1;
    } catch (e) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  const W = {
    width: 24,
    height: 24,
    body: '<path fill="currentColor" d="M12 3c-1.1 0-2 .9-2 2s.9 2 2 2s2-.9 2-2s-.9-2-2-2Zm0 14c-1.1 0-2 .9-2 2s.9 2 2 2s2-.9 2-2s-.9-2-2-2Zm0-7c-1.1 0-2 .9-2 2s.9 2 2 2s2-.9 2-2s-.9-2-2-2Z"/>'
  }, X = W, Y = {
    width: 1024,
    height: 1024,
    body: '<path fill="currentColor" d="M192 128v704h384V128H192zm-32-64h448a32 32 0 0 1 32 32v768a32 32 0 0 1-32 32H160a32 32 0 0 1-32-32V96a32 32 0 0 1 32-32z"/><path fill="currentColor" d="M256 256h256v64H256v-64zm0 192h256v64H256v-64zm0 192h256v64H256v-64zm384-128h128v64H640v-64zm0 128h128v64H640v-64zM64 832h896v64H64v-64z"/><path fill="currentColor" d="M640 384v448h192V384H640zm-32-64h256a32 32 0 0 1 32 32v512a32 32 0 0 1-32 32H608a32 32 0 0 1-32-32V352a32 32 0 0 1 32-32z"/>'
  }, ee = Y, te = {
    width: 1024,
    height: 1024,
    body: '<path fill="currentColor" d="M288 896h448q32 0 32 32t-32 32H288q-32 0-32-32t32-32z"/><path fill="currentColor" d="M800 416a288 288 0 1 0-576 0c0 118.144 94.528 272.128 288 456.576C705.472 688.128 800 534.144 800 416zM512 960C277.312 746.688 160 565.312 160 416a352 352 0 0 1 704 0c0 149.312-117.312 330.688-352 544z"/><path fill="currentColor" d="M544 384h96a32 32 0 1 1 0 64h-96v96a32 32 0 0 1-64 0v-96h-96a32 32 0 0 1 0-64h96v-96a32 32 0 0 1 64 0v96z"/>'
  }, oe = te, le = {
    width: "32",
    height: "32",
    viewBox: "0 0 24 24"
  }, ne = p("path", {
    fill: "currentColor",
    d: "M22 4V2H2v2h9v14.17l-5.5-5.5-1.42 1.41L12 22l7.92-7.92-1.42-1.41-5.5 5.5V4z"
  }, null, -1), ae = [
    ne
  ];
  function re(d, v) {
    return _(), f("svg", le, [
      ...ae
    ]);
  }
  const se = {
    render: re
  }, ie = {
    width: "32",
    height: "32",
    viewBox: "0 0 24 24"
  }, ce = p("path", {
    fill: "currentColor",
    d: "M4 2H2v20h2v-9h14.17l-5.5 5.5 1.41 1.42L22 12l-7.92-7.92-1.41 1.42 5.5 5.5H4z"
  }, null, -1), de = [
    ce
  ];
  function he(d, v) {
    return _(), f("svg", ie, [
      ...de
    ]);
  }
  let ue, pe, ve, _e;
  ue = {
    render: he
  };
  pe = {
    class: "h-full bg-bg_color overflow-auto",
    style: {
      minHeight: "calc(100vh - 141px)"
    }
  };
  ve = {
    class: "flex items-center h-[34px]"
  };
  _e = A({
    __name: "tree",
    props: {
      treeLoading: Boolean,
      treeData: Array
    },
    emits: [
      "tree-select"
    ],
    setup(d, { expose: v, emit: b }) {
      const H = b, m = u(), h = u(true), i = u(""), l = u({}), { proxy: k } = U(), M = {
        children: "children",
        label: "deptName"
      }, V = Z(() => [
        "!h-[20px]",
        "!text-sm",
        "reset-margin",
        "!text-[var(--el-text-color-regular)]",
        "dark:!text-white",
        "dark:hover:!text-primary"
      ]), $ = (t, e) => t ? e.name.includes(t) : true;
      function I(t) {
        var _a, _b;
        const e = t.$treeNodeId;
        l.value[e] = ((_a = l.value[e]) == null ? void 0 : _a.highlight) ? Object.assign({
          id: e
        }, l.value[e], {
          highlight: false
        }) : Object.assign({
          id: e
        }, l.value[e], {
          highlight: true
        }), Object.values(l.value).forEach((n) => {
          n.id !== e && (n.highlight = false);
        }), H("tree-select", ((_b = l.value[e]) == null ? void 0 : _b.highlight) ? Object.assign(__spreadProps(__spreadValues({}, t), {
          selected: true
        })) : Object.assign(__spreadProps(__spreadValues({}, t), {
          selected: false
        })));
      }
      function g(t) {
        h.value = t;
        const e = k.$refs.treeRef.store._getAllNodes();
        for (let n = 0; n < e.length; n++) e[n].expanded = t;
      }
      function O() {
        l.value = {}, i.value = "", g(true);
      }
      return P(i, (t) => {
        m.value.filter(t);
      }), v({
        onTreeReset: O
      }), (t, e) => {
        const n = a("IconifyIconOffline"), N = a("el-icon"), B = a("el-input"), j = a("el-button"), E = a("el-dropdown-item"), R = a("el-dropdown-menu"), D = a("el-dropdown"), L = a("el-divider"), S = a("el-tree"), q = T("loading");
        return w((_(), f("div", pe, [
          p("div", ve, [
            o(B, {
              modelValue: i.value,
              "onUpdate:modelValue": e[0] || (e[0] = (r) => i.value = r),
              class: "ml-2",
              size: "small",
              placeholder: "\u8BF7\u8F93\u5165\u90E8\u95E8\u540D\u79F0",
              clearable: ""
            }, {
              suffix: s(() => [
                o(N, {
                  class: "el-input__icon"
                }, {
                  default: s(() => [
                    w(o(n, {
                      icon: "ri:search-line"
                    }, null, 512), [
                      [
                        F,
                        i.value.length === 0
                      ]
                    ])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, [
              "modelValue"
            ]),
            o(D, {
              "hide-on-click": false
            }, {
              dropdown: s(() => [
                o(R, null, {
                  default: s(() => [
                    o(E, null, {
                      default: s(() => [
                        o(j, {
                          class: y(V.value),
                          link: "",
                          type: "primary",
                          icon: c(K)(h.value ? c(se) : c(ue)),
                          onClick: e[1] || (e[1] = (r) => g(!h.value))
                        }, {
                          default: s(() => [
                            C(z(h.value ? "\u6298\u53E0\u5168\u90E8" : "\u5C55\u5F00\u5168\u90E8"), 1)
                          ]),
                          _: 1
                        }, 8, [
                          "class",
                          "icon"
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              default: s(() => [
                o(n, {
                  class: "w-[28px] cursor-pointer",
                  width: "18px",
                  icon: c(X)
                }, null, 8, [
                  "icon"
                ])
              ]),
              _: 1
            })
          ]),
          o(L),
          o(S, {
            ref_key: "treeRef",
            ref: m,
            data: d.treeData,
            "node-key": "id",
            size: "small",
            props: M,
            "default-expand-all": "",
            "expand-on-click-node": false,
            "filter-node-method": $,
            onNodeClick: I
          }, {
            default: s(({ node: r, data: x }) => {
              var _a, _b, _c;
              return [
                p("span", {
                  class: y([
                    "pl-1",
                    "pr-1",
                    "rounded",
                    "flex",
                    "items-center",
                    "select-none",
                    "hover:text-primary",
                    i.value.trim().length > 0 && r.label.includes(i.value) && "text-red-500",
                    ((_a = l.value[r.id]) == null ? void 0 : _a.highlight) ? "dark:text-primary" : ""
                  ]),
                  style: J({
                    color: ((_b = l.value[r.id]) == null ? void 0 : _b.highlight) ? "var(--el-color-primary)" : "",
                    background: ((_c = l.value[r.id]) == null ? void 0 : _c.highlight) ? "var(--el-color-primary-light-7)" : "transparent"
                  })
                }, [
                  o(n, {
                    icon: x.type === 1 ? c(ee) : x.type === 2 ? c(oe) : c(Q)
                  }, null, 8, [
                    "icon"
                  ]),
                  C(" " + z(r.label), 1)
                ], 6)
              ];
            }),
            _: 1
          }, 8, [
            "data"
          ])
        ])), [
          [
            q,
            d.treeLoading
          ]
        ]);
      };
    }
  });
  xe = G(_e, [
    [
      "__scopeId",
      "data-v-0855232d"
    ]
  ]);
}));
export {
  __tla,
  xe as default
};
