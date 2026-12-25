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
import { y as N, q as t, A as J, aU as Q, aW as G, J as x, B as I, b as X, r as Z, aM as ee, aR as ae, ax as c, Y as p, a4 as te, aS as se, ad as ne, al as le, __tla as __tla_0 } from "./index-DwPguoBM.js";
import { _ as oe, __tla as __tla_1 } from "./form.vue_vue_type_script_setup_true_lang-DgHLFxl4.js";
import { u as re, __tla as __tla_2 } from "./hooks-DqpqC505.js";
import { c as ue, d as ie, g as ce, a as M, b as de, u as R, e as me, __tla as __tla_3 } from "./role-gFKKpVHd.js";
import { f as fe, __tla as __tla_4 } from "./menu-DYh5P282.js";
let Ce;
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
  Ce = function(n) {
    const r = N({
      roleName: "",
      roleCode: "",
      state: true,
      skipCount: 1,
      maxResultCount: 10
    }), s = t(), v = t(), h = t([]), d = t([]), y = t([]), m = t(false), f = t(false), w = t(false), $ = t(), u = t({}), C = t(false), S = t(false), { switchStyle: D } = re(), L = {
      value: "id",
      label: "menuName",
      children: "children"
    }, i = N({
      total: 0,
      pageSize: 10,
      currentPage: 1,
      background: true
    }), F = [
      {
        label: "\u89D2\u8272\u540D\u79F0",
        prop: "roleName"
      },
      {
        label: "\u89D2\u8272\u6807\u8BC6",
        prop: "roleCode"
      },
      {
        label: "\u72B6\u6001",
        cellRenderer: (e) => {
          var _a;
          return X(Z("el-switch"), {
            size: e.props.size === "small" ? "small" : "default",
            loading: (_a = u.value[e.index]) == null ? void 0 : _a.loading,
            modelValue: e.row.state,
            "onUpdate:modelValue": (a) => e.row.state = a,
            "active-value": true,
            "inactive-value": false,
            "active-text": "\u5DF2\u542F\u7528",
            "inactive-text": "\u5DF2\u505C\u7528",
            "inline-prompt": true,
            style: D.value,
            onChange: () => K(e)
          }, null);
        },
        minWidth: 90
      },
      {
        label: "\u5907\u6CE8",
        prop: "remark",
        minWidth: 160
      },
      {
        sortable: "custom",
        label: "\u521B\u5EFA\u65F6\u95F4",
        prop: "creationTime",
        minWidth: 160,
        formatter: ({ creationTime: e }) => ee(e).format("YYYY-MM-DD HH:mm:ss")
      },
      {
        label: "\u64CD\u4F5C",
        fixed: "right",
        width: 210,
        slot: "operation"
      }
    ];
    function K(_0) {
      return __async(this, arguments, function* ({ row: e, index: a }) {
        ae.confirm(`\u786E\u8BA4\u8981<strong>${e.state === false ? "\u505C\u7528" : "\u542F\u7528"}</strong><strong style='color:var(--el-color-primary)'>${e.roleName}</strong>\u5417?`, "\u7CFB\u7EDF\u63D0\u793A", {
          confirmButtonText: "\u786E\u5B9A",
          cancelButtonText: "\u53D6\u6D88",
          type: "warning",
          dangerouslyUseHTMLString: true,
          draggable: true
        }).then(() => __async(this, null, function* () {
          u.value[a] = Object.assign({}, u.value[a], {
            loading: true
          }), yield ue(e.id, e.state), u.value[a] = Object.assign({}, u.value[a], {
            loading: false
          }), c(`\u5DF2${e.state === false ? "\u505C\u7528" : "\u542F\u7528"}${e.roleName}`, {
            type: "success"
          });
        })).catch(() => {
          e.state === false ? e.state = true : e.state = false;
        });
      });
    }
    function T(e) {
      return __async(this, null, function* () {
        yield ie([
          e.id
        ]), c(`\u60A8\u5220\u9664\u4E86\u89D2\u8272\u540D\u79F0\u4E3A${e.roleName}\u7684\u8FD9\u6761\u6570\u636E`, {
          type: "success"
        }), l();
      });
    }
    function z(e) {
      r.maxResultCount = e, i.pageSize = e, p(() => {
        l();
      });
    }
    function A(e) {
      r.skipCount = e, i.currentPage = e, p(() => {
        l();
      });
    }
    function Y(e) {
    }
    function B({ prop: e, order: a }) {
      r.sorting = `${e} ${a === "ascending" ? "ASC" : "DESC"}`, l();
    }
    function l() {
      return __async(this, null, function* () {
        f.value = true;
        const { data: e } = yield ce(te(r));
        h.value = e.items, i.total = e.totalCount, f.value = false;
      });
    }
    const E = (e) => {
      e && (e.resetFields(), l());
    };
    function H(e = "\u65B0\u589E", a) {
      return __async(this, null, function* () {
        var _a, _b, _c, _d, _e, _f, _g;
        let o = null;
        e == "\u4FEE\u6539" && (o = (yield M(a == null ? void 0 : a.id)).data), se({
          title: `${e}\u89D2\u8272`,
          props: {
            formInline: {
              roleName: (_a = a == null ? void 0 : a.roleName) != null ? _a : "",
              roleCode: (_b = a == null ? void 0 : a.roleCode) != null ? _b : "",
              remark: (_c = a == null ? void 0 : a.remark) != null ? _c : "",
              deptIds: (_d = o == null ? void 0 : o.deptIds) != null ? _d : [],
              menuIds: (_e = o == null ? void 0 : o.menuIds) != null ? _e : [],
              orderNum: (_f = o == null ? void 0 : o.orderNum) != null ? _f : 0,
              dataScope: (_g = o == null ? void 0 : o.dataScope) != null ? _g : "ALL"
            }
          },
          width: "40%",
          draggable: true,
          fullscreen: ne(),
          fullscreenIcon: true,
          closeOnClickModal: false,
          contentRenderer: () => le(oe, {
            ref: v
          }),
          beforeSure: (b, { options: U }) => {
            const _ = v.value.getRef(), g = U.props.formInline;
            function k() {
              c(`\u60A8${e}\u4E86\u89D2\u8272\u540D\u79F0\u4E3A${g.roleName}\u7684\u8FD9\u6761\u6570\u636E`, {
                type: "success"
              }), b(), l();
            }
            _.validate((q) => __async(this, null, function* () {
              q && (e === "\u65B0\u589E" ? (yield de(g), k()) : (yield R(a == null ? void 0 : a.id, g), k()));
            }));
          }
        });
      });
    }
    function O(e) {
      return __async(this, null, function* () {
        const { id: a } = e;
        a ? (s.value = (yield M(a)).data, s.value.menuIds = (yield me(a)).data.map((o) => o.id), m.value = true, p(() => __async(this, null, function* () {
          n.value.setCheckedKeys(s.value.menuIds);
        }))) : (s.value = null, m.value = false);
      });
    }
    function P({ row: { id: e } }) {
      var _a;
      return {
        cursor: "pointer",
        background: e === ((_a = s.value) == null ? void 0 : _a.id) ? "var(--el-fill-color-light)" : ""
      };
    }
    function V() {
      return __async(this, null, function* () {
        const { id: e, roleName: a } = s.value;
        s.value.menuIds = n.value.getCheckedKeys(), yield R(e, s.value), c(`\u89D2\u8272\u540D\u79F0\u4E3A${a}\u7684\u83DC\u5355\u6743\u9650\u4FEE\u6539\u6210\u529F`, {
          type: "success"
        });
      });
    }
    const W = (e) => {
      n.value.filter(e);
    }, j = (e, a) => I(a.title).includes(e);
    return J(() => __async(this, null, function* () {
      const e = (yield fe({
        menusource: "pure"
      })).data.items;
      d.value = Q(e, "id"), y.value = G(e);
    })), x(C, (e) => {
      e ? n.value.setExpandedKeys(d.value) : n.value.setExpandedKeys([]);
    }), x(S, (e) => {
      e ? n.value.setCheckedKeys(d.value) : n.value.setCheckedKeys([]);
    }), {
      form: r,
      isShow: m,
      curRow: s,
      loading: f,
      columns: F,
      rowStyle: P,
      dataList: h,
      treeData: y,
      treeProps: L,
      isLinkage: w,
      pagination: i,
      isExpandAll: C,
      isSelectAll: S,
      treeSearchValue: $,
      onSearch: l,
      resetForm: E,
      openDialog: H,
      handleMenu: O,
      handleSave: V,
      handleDelete: T,
      filterMethod: j,
      transformI18n: I,
      onQueryChanged: W,
      handleSortChange: B,
      handleSizeChange: z,
      handleCurrentChange: A,
      handleSelectionChange: Y
    };
  };
}));
export {
  __tla,
  Ce as useRole
};
