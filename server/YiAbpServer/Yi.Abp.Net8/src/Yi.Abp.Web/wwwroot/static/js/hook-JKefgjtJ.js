var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b2) => {
  for (var prop in b2 || (b2 = {}))
    if (__hasOwnProp.call(b2, prop))
      __defNormalProp(a, prop, b2[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b2)) {
      if (__propIsEnum.call(b2, prop))
        __defNormalProp(a, prop, b2[prop]);
    }
  return a;
};
var __spreadProps = (a, b2) => __defProps(a, __getOwnPropDescs(b2));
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
import { aT as m, aM as g, y as h, q as d, A as R, b as p, r as y, Y as w, ax as l, aU as W, a4 as b, aS as z, __tla as __tla_0 } from "./index-DwPguoBM.js";
import { u as P, __tla as __tla_1 } from "./hooks-DqpqC505.js";
import { _ as U, __tla as __tla_2 } from "./detail.vue_vue_type_script_setup_true_lang-B2dm6AMi.js";
let B, V, N;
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
  })()
]).then(() => __async(void 0, null, function* () {
  let _, E, j, q;
  _ = (e) => m.request("get", "/operation-log", {
    params: e
  });
  E = (e) => m.request("get", "/operationLog/getoperationLogToExcel", {
    params: e
  });
  j = (e) => m.request("get", "/commonFile/downloadFile", {
    params: e,
    responseType: "blob"
  });
  B = () => [
    {
      text: "\u4ECA\u5929",
      value: () => {
        const e = /* @__PURE__ */ new Date();
        e.setHours(0, 0, 0, 0);
        const t = /* @__PURE__ */ new Date();
        return t.setHours(23, 59, 59, 999), [
          e,
          t
        ];
      }
    },
    {
      text: "\u6628\u5929",
      value: () => {
        const e = /* @__PURE__ */ new Date();
        e.setDate(e.getDate() - 1), e.setHours(0, 0, 0, 0);
        const t = /* @__PURE__ */ new Date();
        return t.setDate(t.getDate() - 1), t.setHours(23, 59, 59, 999), [
          e,
          t
        ];
      }
    },
    {
      text: "\u524D\u5929",
      value: () => {
        const e = /* @__PURE__ */ new Date();
        e.setDate(e.getDate() - 2), e.setHours(0, 0, 0, 0);
        const t = /* @__PURE__ */ new Date();
        return t.setDate(t.getDate() - 2), t.setHours(23, 59, 59, 999), [
          e,
          t
        ];
      }
    },
    {
      text: "\u672C\u5468",
      value: () => {
        const e = /* @__PURE__ */ new Date(), t = new Date(e.getFullYear(), e.getMonth(), e.getDate() - e.getDay() + (e.getDay() === 0 ? -6 : 1));
        t.setHours(0, 0, 0, 0);
        const o = new Date(t.getTime() + 6 * 24 * 60 * 60 * 1e3 + 23 * 60 * 60 * 1e3 + 59 * 60 * 1e3 + 59 * 1e3 + 999);
        return [
          t,
          o
        ];
      }
    },
    {
      text: "\u4E0A\u5468",
      value: () => {
        const e = /* @__PURE__ */ new Date(), t = new Date(e.getFullYear(), e.getMonth(), e.getDate() - e.getDay() - 7 + (e.getDay() === 0 ? -6 : 1));
        t.setHours(0, 0, 0, 0);
        const o = new Date(t.getTime() + 6 * 24 * 60 * 60 * 1e3 + 23 * 60 * 60 * 1e3 + 59 * 60 * 1e3 + 59 * 1e3 + 999);
        return [
          t,
          o
        ];
      }
    },
    {
      text: "\u672C\u6708",
      value: () => {
        const e = /* @__PURE__ */ new Date(), t = new Date(e.getFullYear(), e.getMonth(), 1);
        t.setHours(0, 0, 0, 0);
        const o = new Date(e.getFullYear(), e.getMonth() + 1, 0);
        return o.setHours(23, 59, 59, 999), [
          t,
          o
        ];
      }
    },
    {
      text: "\u4E0A\u4E2A\u6708",
      value: () => {
        const e = /* @__PURE__ */ new Date(), t = new Date(e.getFullYear(), e.getMonth() - 1, 1);
        t.setHours(0, 0, 0, 0);
        const o = new Date(e.getFullYear(), e.getMonth(), 0);
        return o.setHours(23, 59, 59, 999), [
          t,
          o
        ];
      }
    },
    {
      text: "\u672C\u5E74",
      value: () => {
        const e = /* @__PURE__ */ new Date(), t = new Date(e.getFullYear(), 0, 1);
        t.setHours(0, 0, 0, 0);
        const o = new Date(e.getFullYear(), 11, 31);
        return o.setHours(23, 59, 59, 999), [
          t,
          o
        ];
      }
    }
  ];
  q = () => [
    g().format("YYYY-MM-DD 00:00:00"),
    g().format("YYYY-MM-DD 23:59:59")
  ];
  N = function(e) {
    const t = h({
      operUser: "",
      creationTime: q(),
      skipCount: 1,
      maxResultCount: 10
    }), o = d([]), c = d(false), i = d(0), { tagStyle: f } = P(), n = h({
      total: 0,
      pageSize: 10,
      currentPage: 1,
      background: true
    }), T = [
      {
        label: "\u5E8F\u53F7",
        width: 80,
        cellRenderer: (a) => p("span", null, [
          (n.currentPage - 1) * n.pageSize + a.$index + 1
        ])
      },
      {
        label: "\u64CD\u4F5C\u4EBA\u5458",
        prop: "operUser",
        minWidth: 100
      },
      {
        label: "\u6240\u5C5E\u6A21\u5757",
        prop: "title",
        minWidth: 140
      },
      {
        label: "\u64CD\u4F5C\u7C7B\u578B",
        prop: "operType",
        minWidth: 100,
        cellRenderer: ({ row: a, props: u }) => p(y("el-tag"), {
          size: u.size,
          style: f.value(1)
        }, {
          default: () => [
            a.operType
          ]
        })
      },
      {
        label: "\u64CD\u4F5C IP",
        prop: "operIp",
        minWidth: 100
      },
      {
        label: "\u64CD\u4F5C\u5730\u70B9",
        prop: "operLocation",
        minWidth: 140
      },
      {
        label: "\u64CD\u4F5C\u72B6\u6001",
        prop: "status",
        minWidth: 100,
        cellRenderer: ({ props: a }) => p(y("el-tag"), {
          size: a.size,
          style: f.value(1)
        }, {
          default: () => [
            "\u6210\u529F"
          ]
        })
      },
      {
        label: "\u64CD\u4F5C\u65F6\u95F4",
        prop: "creationTime",
        minWidth: 180,
        formatter: ({ creationTime: a }) => g(a).format("YYYY-MM-DD HH:mm:ss")
      },
      {
        label: "\u64CD\u4F5C",
        fixed: "right",
        slot: "operation"
      }
    ];
    function Y(a) {
      t.maxResultCount = a, n.pageSize = a, w(() => {
        s();
      });
    }
    function v(a) {
      t.skipCount = a, n.currentPage = a, w(() => {
        s();
      });
    }
    function x(a) {
      i.value = a.length, e.value.setAdaptive();
    }
    function M() {
      i.value = 0, e.value.getTableRef().clearSelection();
    }
    function H() {
      const a = e.value.getTableRef().getSelectionRows();
      l(`\u5DF2\u5220\u9664\u5E8F\u53F7\u4E3A ${W(a, "id")} \u7684\u6570\u636E`, {
        type: "success"
      }), e.value.getTableRef().clearSelection(), s();
    }
    function O() {
      l("\u5DF2\u5220\u9664\u6240\u6709\u65E5\u5FD7\u6570\u636E", {
        type: "success"
      }), s();
    }
    function s() {
      return __async(this, null, function* () {
        c.value = true;
        const { data: a } = yield _(b(__spreadProps(__spreadValues({}, t), {
          startTime: t.creationTime ? t.creationTime[0] : "",
          endTime: t.creationTime ? t.creationTime[1] : ""
        })));
        o.value = a.items, n.total = a.totalCount, c.value = false;
      });
    }
    const S = (a) => {
      a && (a.resetFields(), s());
    }, F = () => __async(this, null, function* () {
      l("\u6B63\u5728\u5BFC\u51FA", {
        type: "info"
      });
      const a = (yield E(b(__spreadProps(__spreadValues({}, t), {
        startTime: t.creationTime ? t.creationTime[0] : "",
        endTime: t.creationTime ? t.creationTime[1] : ""
      })))).data, u = (yield j({
        fileName: a.fileName
      })).data, k = new Blob([
        u
      ], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      }), r = document.createElement("a"), D = window.URL.createObjectURL(k), C = "\u5BA1\u8BA1\u65E5\u5FD7";
      r.style.display = "none", r.href = D, r.download = C, document.body.appendChild(r), r.click(), document.body.removeChild(r), window.URL.revokeObjectURL(D), l("\u5BFC\u51FA\u6210\u529F", {
        type: "success",
        duration: 3500
      });
    });
    function L(a) {
      z({
        title: "\u64CD\u4F5C\u65E5\u5FD7\u8BE6\u60C5",
        fullscreen: true,
        hideFooter: true,
        contentRenderer: () => U,
        props: {
          data: [
            a
          ]
        }
      });
    }
    return R(() => {
    }), {
      form: t,
      loading: c,
      columns: T,
      dataList: o,
      pagination: n,
      selectedNum: i,
      onDetail: L,
      exportExcel: F,
      onSearch: s,
      clearAll: O,
      resetForm: S,
      onbatchDel: H,
      handleSizeChange: Y,
      onSelectionCancel: M,
      handleCurrentChange: v,
      handleSelectionChange: x
    };
  };
  V = Object.freeze(Object.defineProperty({
    __proto__: null,
    useRole: N
  }, Symbol.toStringTag, {
    value: "Module"
  }));
}));
export {
  __tla,
  B as g,
  V as h,
  N as u
};
