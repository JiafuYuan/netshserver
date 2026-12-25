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
import { y as S, q as d, A as $, b as k, r as I, aM as M, Z as u, aW as R, aS as H, aa as Y, ad as x, al as F, ax as f, __tla as __tla_0 } from "./index-DwPguoBM.js";
import { _ as O, __tla as __tla_1 } from "./form.vue_vue_type_script_setup_true_lang-CRMbqJEZ.js";
import { u as T, __tla as __tla_2 } from "./hooks-DqpqC505.js";
import { g as _, a as j, u as A, d as q, __tla as __tla_3 } from "./dept-ByKpcuDL.js";
import { __tla as __tla_4 } from "./index-BDzxq9K1.js";
let z;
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
  })()
]).then(() => __async(void 0, null, function* () {
  z = function() {
    const n = S({
      deptName: "",
      state: true
    }), i = d(), r = d([]), o = d(false);
    T();
    const m = [
      {
        label: "\u90E8\u95E8\u540D\u79F0",
        prop: "deptName",
        align: "left",
        width: 180
      },
      {
        label: "\u6392\u5E8F",
        prop: "orderNum"
      },
      {
        label: "\u72B6\u6001",
        prop: "state",
        cellRenderer: (e) => k(I("el-tag"), {
          type: e.row.state ? "success" : "danger"
        }, {
          default: () => [
            e.row.state ? "\u542F\u7528" : "\u505C\u7528"
          ]
        })
      },
      {
        label: "\u521B\u5EFA\u65F6\u95F4",
        prop: "creationTime",
        formatter: ({ creationTime: e }) => M(e).format("YYYY-MM-DD HH:mm:ss")
      },
      {
        label: "\u5907\u6CE8",
        prop: "remark"
      },
      {
        label: "\u64CD\u4F5C",
        fixed: "right",
        width: 210,
        slot: "operation"
      }
    ];
    function h(e) {
    }
    function g({ prop: e, order: a }) {
      n.sorting = `${e} ${a === "ascending" ? "ASC" : "DESC"}`, s();
    }
    function D(e) {
      e && (e.resetFields(), s());
    }
    function s() {
      return __async(this, null, function* () {
        o.value = true;
        let a = (yield _()).data.items;
        u(n.deptName) || (a = a.filter((t) => t.deptName.includes(n.deptName))), u(n.state) || (a = a.filter((t) => t.state === n.state)), r.value = R(a), o.value = false;
      });
    }
    function p(e) {
      if (!e || !e.length) return;
      const a = [];
      for (let t = 0; t < e.length; t++) e[t].disabled = e[t].status === 0, p(e[t].children), a.push(e[t]);
      return a;
    }
    function N(e = "\u65B0\u589E", a) {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
      H({
        title: `${e}\u90E8\u95E8`,
        props: {
          formInline: {
            id: (_a = a == null ? void 0 : a.id) != null ? _a : "",
            higherDeptOptions: p(Y(r.value)),
            parentId: (_b = a == null ? void 0 : a.parentId) != null ? _b : "00000000-0000-0000-0000-000000000000",
            deptName: (_c = a == null ? void 0 : a.deptName) != null ? _c : "",
            leader: (_d = a == null ? void 0 : a.leader) != null ? _d : "",
            phone: (_e = a == null ? void 0 : a.phone) != null ? _e : "",
            email: (_f = a == null ? void 0 : a.email) != null ? _f : "",
            orderNum: (_g = a == null ? void 0 : a.orderNum) != null ? _g : 0,
            state: (_h = a == null ? void 0 : a.state) != null ? _h : true,
            remark: (_i = a == null ? void 0 : a.remark) != null ? _i : "",
            deptCode: (_j = a == null ? void 0 : a.deptCode) != null ? _j : ""
          }
        },
        width: "40%",
        draggable: true,
        fullscreen: x(),
        fullscreenIcon: true,
        closeOnClickModal: false,
        contentRenderer: () => F(O, {
          ref: i
        }),
        beforeSure: (t, { options: v }) => {
          const C = i.value.getRef(), l = v.props.formInline;
          function c() {
            f(`\u60A8${e}\u4E86\u90E8\u95E8\u540D\u79F0\u4E3A${l.deptName}\u7684\u8FD9\u6761\u6570\u636E`, {
              type: "success"
            }), t(), s();
          }
          C.validate((y) => __async(this, null, function* () {
            y && (e === "\u65B0\u589E" ? (yield j(l), c()) : (yield A(a.id, l), c()));
          }));
        }
      });
    }
    function b(e) {
      return __async(this, null, function* () {
        yield q([
          e.id
        ]), f(`\u60A8\u5220\u9664\u4E86\u90E8\u95E8\u540D\u79F0\u4E3A${e.deptName}\u7684\u8FD9\u6761\u6570\u636E`, {
          type: "success"
        }), s();
      });
    }
    return $(() => {
    }), {
      form: n,
      loading: o,
      columns: m,
      dataList: r,
      onSearch: s,
      resetForm: D,
      openDialog: N,
      handleDelete: b,
      handleSelectionChange: h,
      handleSortChange: g
    };
  };
}));
export {
  __tla,
  z as useDept
};
