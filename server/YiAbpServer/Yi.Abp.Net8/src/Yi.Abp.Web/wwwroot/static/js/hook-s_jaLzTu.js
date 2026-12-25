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
    var step = (x2) => x2.done ? resolve(x2.value) : Promise.resolve(x2.value).then(fulfilled, rejected);
    step((generator = generator.apply(__this, __arguments)).next());
  });
};
import { m as O, _ as k, __tla as __tla_0 } from "./form.vue_vue_type_script_setup_true_lang-Cgi0wBkL.js";
import { y as x, q as p, A as j, b as l, al as w, B as r, Q as D, r as F, Z as N, aW as L, aS as _, aa as U, ad as $, a4 as E, ax as f, bb as z, __tla as __tla_1 } from "./index-DwPguoBM.js";
import { g as B, a as P, b as V, u as q, c as A, d as H, e as Q, __tla as __tla_2 } from "./menu-DYh5P282.js";
import { u as W, __tla as __tla_3 } from "./hooks-WLoYvQD6.js";
import { __tla as __tla_4 } from "./index-BDzxq9K1.js";
import { __tla as __tla_5 } from "./index-C1KPKal_.js";
let ne;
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
  })(),
  (() => {
    try {
      return __tla_2;
    } catch (e) {
    }
  })(),
  (() => {
    try {
      return __tla_3;
    } catch (e) {
    }
  })(),
  (() => {
    try {
      return __tla_4;
    } catch (e) {
    }
  })(),
  (() => {
    try {
      return __tla_5;
    } catch (e) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  function Z(t) {
    return typeof t == "function" || Object.prototype.toString.call(t) === "[object Object]" && !z(t);
  }
  ne = function() {
    const t = x({
      menuName: "",
      menuSource: "Pure"
    }), h = p(), u = p([]), c = p(false), y = (e, a = false) => {
      switch (e) {
        case "Catalogue":
          return a ? "\u76EE\u5F55" : "primary";
        case "Menu":
          return a ? "\u83DC\u5355" : "warning";
        case "Component":
          return a ? "\u7EC4\u4EF6" : "info";
      }
    }, T = [
      {
        label: "\u83DC\u5355\u540D\u79F0",
        prop: "menuName",
        align: "left",
        width: 200,
        cellRenderer: ({ row: e }) => l(D, null, [
          l("span", {
            class: "inline-block mr-1"
          }, [
            w(W(e.menuIcon), {
              style: {
                paddingTop: "1px"
              }
            })
          ]),
          l("span", null, [
            r(e.menuName)
          ])
        ])
      },
      {
        label: "\u83DC\u5355\u7C7B\u578B",
        prop: "menuType",
        cellRenderer: ({ row: e, props: a }) => {
          let n;
          return l(F("el-tag"), {
            size: a.size,
            type: y(e.menuType),
            effect: "plain"
          }, Z(n = y(e.menuType, true)) ? n : {
            default: () => [
              n
            ]
          });
        }
      },
      {
        label: "\u8DEF\u7531\u8DEF\u5F84",
        prop: "router"
      },
      {
        label: "\u7EC4\u4EF6\u8DEF\u5F84",
        prop: "component",
        formatter: ({ path: e, component: a }) => N(a) ? e : a
      },
      {
        label: "\u6743\u9650\u6807\u8BC6",
        prop: "permissionCode"
      },
      {
        label: "\u6392\u5E8F",
        prop: "orderNum"
      },
      {
        label: "\u663E\u793A",
        prop: "isShow",
        formatter: ({ isShow: e }) => e ? "\u662F" : "\u5426"
      },
      {
        label: "\u64CD\u4F5C",
        fixed: "right",
        width: 210,
        slot: "operation"
      }
    ];
    function v(e) {
    }
    function M(e) {
      e && (e.resetFields(), s());
    }
    function s() {
      return __async(this, null, function* () {
        c.value = true;
        let a = (yield B(t)).data.items;
        N(t.menuName) || (a = a.filter((n) => r(n.menuName).includes(t.menuName))), u.value = L(a), c.value = false;
      });
    }
    function b(e) {
      if (!e || !e.length) return;
      const a = [];
      for (let n = 0; n < e.length; n++) e[n].title = r(e[n].title), b(e[n].children), a.push(e[n]);
      return a;
    }
    function R(e = "\u65B0\u589E", a) {
      return __async(this, null, function* () {
        var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m;
        let n = null;
        e == "\u4FEE\u6539" && (n = (yield P(a.id)).data), _({
          title: `${e}\u83DC\u5355`,
          props: {
            formInline: {
              menuName: (_a = a == null ? void 0 : a.menuName) != null ? _a : "",
              menuType: (n == null ? void 0 : n.menuType) == null ? 0 : O.findIndex((o) => o.value === (a == null ? void 0 : a.menuType)),
              higherMenuOptions: b(U(u.value)),
              id: (_b = n == null ? void 0 : n.id) != null ? _b : "",
              parentId: (_c = n == null ? void 0 : n.parentId) != null ? _c : "00000000-0000-0000-0000-000000000000",
              router: (_d = n == null ? void 0 : n.router) != null ? _d : "",
              component: (_e = n == null ? void 0 : n.component) != null ? _e : "",
              orderNum: (_f = n == null ? void 0 : n.orderNum) != null ? _f : 0,
              menuIcon: (_g = n == null ? void 0 : n.menuIcon) != null ? _g : "",
              permissionCode: (_h = n == null ? void 0 : n.permissionCode) != null ? _h : "",
              showLink: (_i = n == null ? void 0 : n.isShow) != null ? _i : true,
              isLink: (_j = n == null ? void 0 : n.isLink) != null ? _j : false,
              state: (_k = n == null ? void 0 : n.state) != null ? _k : true,
              routerName: (_l = n == null ? void 0 : n.routerName) != null ? _l : "",
              menuSource: (_m = n == null ? void 0 : n.menuSource) != null ? _m : "Pure"
            }
          },
          width: "45%",
          draggable: true,
          fullscreen: $(),
          fullscreenIcon: true,
          closeOnClickModal: false,
          contentRenderer: () => w(k, {
            ref: h
          }),
          beforeSure: (o, { options: i }) => {
            const m = h.value.getRef(), d = i.props.formInline;
            function g() {
              f(`\u60A8${e}\u4E86\u83DC\u5355\u540D\u79F0\u4E3A${r(d.menuName)}\u7684\u8FD9\u6761\u6570\u636E`, {
                type: "success"
              }), o(), s();
            }
            m.validate((S) => __async(this, null, function* () {
              S && (e === "\u65B0\u589E" ? (yield V(d), g()) : (yield q(a.id, d), g()));
            }));
          }
        });
      });
    }
    const C = () => __async(this, null, function* () {
      const e = (yield A(E(__spreadProps(__spreadValues({}, t), {
        beginTime: t.creationTime ? t.creationTime[0] : "",
        endTime: t.creationTime ? t.creationTime[1] : ""
      })))).data, a = (yield H({
        fileName: e.fileName
      })).data, n = new Blob([
        a
      ], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=utf-8"
      }), o = document.createElement("a"), i = window.URL.createObjectURL(n), m = "\u83DC\u5355";
      o.style.display = "none", o.href = i, o.download = m, document.body.appendChild(o), o.click(), document.body.removeChild(o), window.URL.revokeObjectURL(i), f("\u5BFC\u51FA\u6210\u529F", {
        type: "success"
      });
    });
    function I(e) {
      return __async(this, null, function* () {
        yield Q([
          e.id
        ]), f(`\u60A8\u5220\u9664\u4E86\u83DC\u5355\u540D\u79F0\u4E3A${r(e.menuName)}\u7684\u8FD9\u6761\u6570\u636E`, {
          type: "success"
        }), s();
      });
    }
    return j(() => {
    }), {
      form: t,
      loading: c,
      columns: T,
      dataList: u,
      onSearch: s,
      resetForm: M,
      openDialog: R,
      handleDelete: I,
      handleSelectionChange: v,
      exportExcel: C
    };
  };
}));
export {
  __tla,
  ne as useMenu
};
