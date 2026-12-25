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
import { d as ue, q as m, y as L, A as pe, r as u, o as T, c as U, h as W, V as j, b as a, i as n, aQ as me, Q as fe, R as ye, e as c, g as d, f as w, U as v, a4 as ge, aS as ve, ad as _e, al as be, ax as f, aR as M, _ as he, __tla as __tla_0 } from "./index-DwPguoBM.js";
import { R as xe, P as Ce, __tla as __tla_1 } from "./refresh-TegmChlF.js";
import { u as _, __tla as __tla_2 } from "./hooks-WLoYvQD6.js";
import { _ as Pe, __tla as __tla_3 } from "./form.vue_vue_type_script_setup_true_lang-Dr2642z0.js";
import { f as ke, h as $e, j as Ae, k as Se, u as Te, s as Ee, l as Re, t as we, m as q, a as Ne, i as Ie, __tla as __tla_4 } from "./index-5219UjHu.js";
import { A as Ve, E as Be } from "./edit-pen-BgDQqdRv.js";
import { D as K } from "./delete-BUVqmax5.js";
import "./sortable.esm-DI2ApVGn.js";
import { __tla as __tla_5 } from "./epTheme-Bfrcrj51.js";
let Ye;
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
  let We, Me, De, Oe, Fe, ze;
  We = {
    class: "main"
  };
  Me = {
    class: "flex items-center justify-center gap-1.5"
  };
  De = {
    class: "font-medium"
  };
  Oe = {
    class: "font-mono text-xs px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300"
  };
  Fe = {
    class: "font-mono text-xs px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300"
  };
  ze = ue({
    name: "PortProxyRules",
    __name: "index",
    setup(Le) {
      const D = m(), O = m(), E = m(false), y = m(false), F = m([]), b = m([]), R = m([]), x = m(null), N = m({}), C = m({}), s = L({
        keyword: "",
        groupName: "",
        proxyType: "",
        isEnabled: void 0,
        skipCount: 1,
        maxResultCount: 15
      }), k = L({
        total: 0,
        pageSize: 15,
        currentPage: 1,
        background: true
      }), I = {
        Active: {
          label: "\u5DF2\u751F\u6548",
          type: "success",
          tip: "\u5DF2\u5728 Windows netsh \u4E2D\u751F\u6548\u4E14\u914D\u7F6E\u4E00\u81F4"
        },
        Disabled: {
          label: "\u5DF2\u505C\u7528",
          type: "info",
          tip: "\u89C4\u5219\u5DF2\u505C\u7528\uFF0C\u7CFB\u7EDF\u4E2D\u65E0\u5BF9\u5E94\u76D1\u542C"
        },
        MissingInSystem: {
          label: "\u672A\u751F\u6548",
          type: "warning",
          tip: "\u6570\u636E\u5E93\u4E3A\u542F\u7528\u72B6\u6001\uFF0C\u4F46 Windows \u7CFB\u7EDF\u4E2D\u672A\u627E\u5230\u8BE5\u89C4\u5219\uFF0C\u53EF\u70B9\u51FB\u540C\u6B65\u5E94\u7528"
        },
        Mismatch: {
          label: "\u76EE\u6807\u4E0D\u4E00\u81F4",
          type: "danger",
          tip: "\u7CFB\u7EDF\u76D1\u542C\u7AEF\u53E3\u5B58\u5728\uFF0C\u4F46\u8F6C\u53D1\u76EE\u6807\u4E0E\u6570\u636E\u5E93\u914D\u7F6E\u4E0D\u4E00\u81F4"
        },
        ResidualInSystem: {
          label: "\u7CFB\u7EDF\u6B8B\u7559",
          type: "danger",
          tip: "\u6570\u636E\u5E93\u5DF2\u505C\u7528\uFF0C\u4F46 Windows \u7CFB\u7EDF\u4E2D\u4ECD\u5B58\u5728\u8BE5\u8F6C\u53D1\u89C4\u5219"
        },
        Unmanaged: {
          label: "\u672A\u7EB3\u7BA1",
          type: "warning",
          tip: "\u4EC5\u5B58\u5728\u4E8E\u7CFB\u7EDF"
        }
      }, Q = [
        {
          type: "selection",
          width: 48,
          align: "center"
        },
        {
          label: "\u89C4\u5219\u540D\u79F0",
          prop: "name",
          minWidth: 150,
          slot: "name"
        },
        {
          label: "\u7C7B\u578B",
          prop: "proxyType",
          width: 90,
          slot: "proxyType"
        },
        {
          label: "\u76D1\u542C\u5730\u5740 : \u7AEF\u53E3",
          minWidth: 185,
          slot: "listen"
        },
        {
          label: "\u76EE\u6807\u5730\u5740 : \u7AEF\u53E3",
          minWidth: 185,
          slot: "connect"
        },
        {
          label: "\u542F\u7528\u72B6\u6001",
          width: 100,
          slot: "isEnabled"
        },
        {
          label: "\u7CFB\u7EDF\u5B9E\u65F6\u72B6\u6001",
          width: 120,
          slot: "syncStatus"
        },
        {
          label: "\u5907\u6CE8",
          prop: "remark",
          minWidth: 140,
          showOverflowTooltip: true
        },
        {
          label: "\u64CD\u4F5C",
          fixed: "right",
          width: 290,
          slot: "operation"
        }
      ];
      function r() {
        return __async(this, null, function* () {
          E.value = true;
          try {
            const e = __spreadValues({}, ge(s));
            (e.isEnabled === void 0 || e.isEnabled === "") && delete e.isEnabled;
            const t = yield ke(e);
            F.value = t.data.items, k.total = t.data.totalCount;
          } finally {
            E.value = false;
          }
        });
      }
      function $() {
        return __async(this, null, function* () {
          const [e, t] = yield Promise.all([
            $e(),
            Ae()
          ]);
          R.value = e.data || [], x.value = t.data;
        });
      }
      function G() {
        var _a;
        (_a = D.value) == null ? void 0 : _a.resetFields(), s.keyword = "", s.groupName = "", s.proxyType = "", s.isEnabled = void 0, s.skipCount = 1, k.currentPage = 1, r();
      }
      function H(e) {
        s.maxResultCount = e, k.pageSize = e, r();
      }
      function J(e) {
        s.skipCount = e, k.currentPage = e, r();
      }
      function X(e) {
        b.value = e.map((t) => t.id);
      }
      function z(e = "\u65B0\u589E", t) {
        var _a, _b, _c, _d, _e2, _f, _g, _h, _i, _j, _k, _l, _m, _n;
        const A = ((_b = (_a = x.value) == null ? void 0 : _a.localAddresses.find((p) => p.addressFamily === "IPv4" && p.address !== "0.0.0.0" && p.address !== "127.0.0.1")) == null ? void 0 : _b.address) || "0.0.0.0", h = {
          name: (_c = t == null ? void 0 : t.name) != null ? _c : "",
          groupName: (_d = t == null ? void 0 : t.groupName) != null ? _d : "",
          proxyType: (_e2 = t == null ? void 0 : t.proxyType) != null ? _e2 : "v4tov4",
          listenAddress: (_f = t == null ? void 0 : t.listenAddress) != null ? _f : A,
          listenPort: (_g = t == null ? void 0 : t.listenPort) != null ? _g : 35600,
          connectAddress: (_h = t == null ? void 0 : t.connectAddress) != null ? _h : "",
          connectPort: (_i = t == null ? void 0 : t.connectPort) != null ? _i : 80,
          isEnabled: (_j = t == null ? void 0 : t.isEnabled) != null ? _j : true,
          orderNum: (_k = t == null ? void 0 : t.orderNum) != null ? _k : 0,
          remark: (_l = t == null ? void 0 : t.remark) != null ? _l : ""
        };
        ve({
          title: `${e}\u7AEF\u53E3\u8F6C\u53D1\u89C4\u5219`,
          props: {
            formInline: h,
            localAddresses: (_n = (_m = x.value) == null ? void 0 : _m.localAddresses) != null ? _n : [],
            groupOptions: R.value
          },
          width: "640px",
          draggable: true,
          fullscreen: _e(),
          fullscreenIcon: true,
          closeOnClickModal: false,
          contentRenderer: () => {
            var _a2, _b2;
            return be(Pe, {
              ref: O,
              formInline: h,
              localAddresses: (_b2 = (_a2 = x.value) == null ? void 0 : _a2.localAddresses) != null ? _b2 : [],
              groupOptions: R.value
            });
          },
          beforeSure: (p, { options: g }) => {
            const S = O.value.getRef(), i = g.props.formInline;
            S.validate((V) => __async(this, null, function* () {
              if (V) try {
                e === "\u65B0\u589E" ? (yield Se(i), f(`\u5DF2\u65B0\u589E\u8F6C\u53D1\u89C4\u5219\u300C${i.name}\u300D`, {
                  type: "success"
                })) : t && (yield Te(t.id, i), f(`\u5DF2\u66F4\u65B0\u8F6C\u53D1\u89C4\u5219\u300C${i.name}\u300D`, {
                  type: "success"
                })), p(), yield Promise.all([
                  r(),
                  $()
                ]);
              } catch (e2) {
              }
            }));
          }
        });
      }
      function Y(e, t) {
        return __async(this, null, function* () {
          N.value[e.id] = true;
          try {
            yield Ee(e.id, t), f(t ? `\u5DF2\u542F\u7528\u5E76\u5199\u5165\u7CFB\u7EDF\uFF1A${e.listenAddress}:${e.listenPort}` : `\u5DF2\u505C\u7528\u5E76\u4ECE\u7CFB\u7EDF\u79FB\u9664\uFF1A${e.listenAddress}:${e.listenPort}`, {
              type: "success"
            }), yield r();
          } catch (e2) {
            e.isEnabled = !t;
          } finally {
            N.value[e.id] = false;
          }
        });
      }
      function Z(e) {
        return __async(this, null, function* () {
          C.value[e.id] = true;
          try {
            yield Re(e.id), f(`\u5DF2\u5C06\u89C4\u5219\u300C${e.name}\u300D\u540C\u6B65\u5230 Windows \u7CFB\u7EDF`, {
              type: "success"
            }), yield r();
          } finally {
            C.value[e.id] = false;
          }
        });
      }
      function ee(e) {
        return __async(this, null, function* () {
          C.value[e.id] = true;
          try {
            const t = yield we({
              host: e.connectAddress,
              port: e.connectPort,
              timeoutMs: 3e3
            });
            f(`${e.connectAddress}:${e.connectPort} -> ${t.data.message}`, {
              type: t.data.isReachable ? "success" : "error"
            });
          } finally {
            C.value[e.id] = false;
          }
        });
      }
      function te(e) {
        return __async(this, null, function* () {
          const t = `${e.addCommand}
${e.deleteCommand}`;
          try {
            yield navigator.clipboard.writeText(e.addCommand), f("\u5DF2\u590D\u5236 netsh add \u547D\u4EE4\u5230\u526A\u8D34\u677F", {
              type: "success"
            });
          } catch (e2) {
            M.alert(t, "Netsh \u547D\u4EE4", {
              confirmButtonText: "\u5173\u95ED"
            });
          }
        });
      }
      function ae(e) {
        return __async(this, null, function* () {
          yield q([
            e.id
          ]), f(`\u5DF2\u5220\u9664\u89C4\u5219\u300C${e.name}\u300D`, {
            type: "success"
          }), yield Promise.all([
            r(),
            $()
          ]);
        });
      }
      function ne() {
        return __async(this, null, function* () {
          if (b.value.length) {
            yield M.confirm(`\u786E\u8BA4\u5220\u9664\u9009\u4E2D\u7684 ${b.value.length} \u6761\u8F6C\u53D1\u89C4\u5219\uFF1F\u5220\u9664\u540E\u540C\u65F6\u4F1A\u4ECE Windows netsh \u79FB\u9664\u751F\u6548\u89C4\u5219\u3002`, "\u6279\u91CF\u5220\u9664\u786E\u8BA4", {
              type: "warning",
              confirmButtonText: "\u786E\u8BA4\u5220\u9664",
              cancelButtonText: "\u53D6\u6D88"
            }), y.value = true;
            try {
              yield q(b.value), f(`\u6210\u529F\u5220\u9664 ${b.value.length} \u6761\u89C4\u5219`, {
                type: "success"
              }), b.value = [], yield Promise.all([
                r(),
                $()
              ]);
            } finally {
              y.value = false;
            }
          }
        });
      }
      function le() {
        return __async(this, null, function* () {
          yield M.confirm("\u5C06\u6570\u636E\u5E93\u4E2D\u6240\u6709\u201C\u5DF2\u542F\u7528\u201D\u7684\u89C4\u5219\u91CD\u65B0\u6267\u884C netsh add \u5199\u5165 Windows \u7CFB\u7EDF\uFF0C\u786E\u8BA4\u7EE7\u7EED\uFF1F", "\u4E00\u952E\u540C\u6B65\u5230\u7CFB\u7EDF", {
            type: "info",
            confirmButtonText: "\u5F00\u59CB\u540C\u6B65",
            cancelButtonText: "\u53D6\u6D88"
          }), y.value = true;
          try {
            const e = yield Ne(), { totalCount: t, successCount: A, failedCount: h } = e.data;
            f(`\u540C\u6B65\u5B8C\u6210\uFF1A\u5171 ${t} \u6761\uFF0C\u6210\u529F ${A} \u6761\uFF0C\u5931\u8D25 ${h} \u6761`, {
              type: h === 0 ? "success" : "warning"
            }), yield r();
          } finally {
            y.value = false;
          }
        });
      }
      function oe() {
        return __async(this, null, function* () {
          y.value = true;
          try {
            const e = yield Ie();
            f(`\u7CFB\u7EDF\u626B\u63CF ${e.data.totalSystemCount} \u6761\uFF0C\u65B0\u5BFC\u5165 ${e.data.importedCount} \u6761\uFF0C\u8DF3\u8FC7\u5DF2\u5B58\u5728 ${e.data.skippedCount} \u6761`, {
              type: "success"
            }), yield Promise.all([
              r(),
              $()
            ]);
          } finally {
            y.value = false;
          }
        });
      }
      return pe(() => __async(this, null, function* () {
        yield Promise.all([
          $(),
          r()
        ]);
      })), (e, t) => {
        const A = u("el-alert"), h = u("el-input"), p = u("el-form-item"), g = u("el-option"), S = u("el-select"), i = u("el-button"), V = u("el-form"), B = u("el-tag"), se = u("el-switch"), ie = u("el-tooltip"), re = u("el-popconfirm"), ce = u("pure-table");
        return T(), U("div", We, [
          x.value && !x.value.isAdministrator ? (T(), W(A, {
            key: 0,
            class: "mb-3",
            title: "\u5F53\u524D\u670D\u52A1\u7AEF\u975E\u7BA1\u7406\u5458\u6743\u9650\u8FD0\u884C\uFF1A\u65B0\u589E\u542F\u7528/\u4FEE\u6539/\u5220\u9664\u7CFB\u7EDF netsh \u89C4\u5219\u65F6\u53EF\u80FD\u88AB Windows \u62D2\u7EDD\uFF0C\u5EFA\u8BAE\u4EE5\u7BA1\u7406\u5458\u8EAB\u4EFD\u542F\u52A8\u540E\u7AEF\u670D\u52A1\uFF08\u65B0\u5EFA\u65F6\u53D6\u6D88\u201C\u7ACB\u5373\u542F\u7528\u201D\u53EF\u5148\u4EC5\u4FDD\u5B58\u81F3\u6570\u636E\u5E93\uFF09\u3002",
            type: "warning",
            "show-icon": "",
            closable: false
          })) : j("", true),
          a(V, {
            ref_key: "searchFormRef",
            ref: D,
            inline: true,
            model: s,
            class: "search-form bg-bg_color w-[99/100] pl-6 pt-[12px] overflow-auto"
          }, {
            default: n(() => [
              a(p, {
                label: "\u5173\u952E\u8BCD\uFF1A",
                prop: "keyword"
              }, {
                default: n(() => [
                  a(h, {
                    modelValue: s.keyword,
                    "onUpdate:modelValue": t[0] || (t[0] = (o) => s.keyword = o),
                    placeholder: "\u540D\u79F0 / IP / \u5907\u6CE8",
                    clearable: "",
                    class: "!w-[190px]",
                    onKeyup: me(r, [
                      "enter"
                    ])
                  }, null, 8, [
                    "modelValue"
                  ])
                ]),
                _: 1
              }),
              a(p, {
                label: "\u5206\u7EC4\uFF1A",
                prop: "groupName"
              }, {
                default: n(() => [
                  a(S, {
                    modelValue: s.groupName,
                    "onUpdate:modelValue": t[1] || (t[1] = (o) => s.groupName = o),
                    placeholder: "\u5168\u90E8\u5206\u7EC4",
                    clearable: "",
                    class: "!w-[140px]"
                  }, {
                    default: n(() => [
                      (T(true), U(fe, null, ye(R.value, (o) => (T(), W(g, {
                        key: o,
                        label: o,
                        value: o
                      }, null, 8, [
                        "label",
                        "value"
                      ]))), 128))
                    ]),
                    _: 1
                  }, 8, [
                    "modelValue"
                  ])
                ]),
                _: 1
              }),
              a(p, {
                label: "\u7C7B\u578B\uFF1A",
                prop: "proxyType"
              }, {
                default: n(() => [
                  a(S, {
                    modelValue: s.proxyType,
                    "onUpdate:modelValue": t[2] || (t[2] = (o) => s.proxyType = o),
                    placeholder: "\u5168\u90E8\u7C7B\u578B",
                    clearable: "",
                    class: "!w-[120px]"
                  }, {
                    default: n(() => [
                      a(g, {
                        label: "v4tov4",
                        value: "v4tov4"
                      }),
                      a(g, {
                        label: "v4tov6",
                        value: "v4tov6"
                      }),
                      a(g, {
                        label: "v6tov4",
                        value: "v6tov4"
                      }),
                      a(g, {
                        label: "v6tov6",
                        value: "v6tov6"
                      })
                    ]),
                    _: 1
                  }, 8, [
                    "modelValue"
                  ])
                ]),
                _: 1
              }),
              a(p, {
                label: "\u72B6\u6001\uFF1A",
                prop: "isEnabled"
              }, {
                default: n(() => [
                  a(S, {
                    modelValue: s.isEnabled,
                    "onUpdate:modelValue": t[3] || (t[3] = (o) => s.isEnabled = o),
                    placeholder: "\u5168\u90E8",
                    clearable: "",
                    class: "!w-[110px]"
                  }, {
                    default: n(() => [
                      a(g, {
                        label: "\u5DF2\u542F\u7528",
                        value: true
                      }),
                      a(g, {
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
              a(p, null, {
                default: n(() => [
                  a(i, {
                    type: "primary",
                    icon: c(_)("ri:search-line"),
                    loading: E.value,
                    onClick: r
                  }, {
                    default: n(() => [
                      d(" \u641C\u7D22 ")
                    ]),
                    _: 1
                  }, 8, [
                    "icon",
                    "loading"
                  ]),
                  a(i, {
                    icon: c(_)(c(xe)),
                    onClick: G
                  }, {
                    default: n(() => [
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
          a(c(Ce), {
            title: "Windows Netsh \u7AEF\u53E3\u8F6C\u53D1\u89C4\u5219\u7BA1\u7406",
            columns: Q,
            onRefresh: r
          }, {
            buttons: n(() => [
              a(i, {
                type: "primary",
                icon: c(_)(c(Ve)),
                onClick: t[4] || (t[4] = (o) => z("\u65B0\u589E"))
              }, {
                default: n(() => [
                  d(" \u65B0\u589E\u89C4\u5219 ")
                ]),
                _: 1
              }, 8, [
                "icon"
              ]),
              a(i, {
                type: "success",
                plain: "",
                loading: y.value,
                icon: c(_)("ri:refresh-line"),
                onClick: le
              }, {
                default: n(() => [
                  d(" \u4E00\u952E\u540C\u6B65\u5230\u7CFB\u7EDF ")
                ]),
                _: 1
              }, 8, [
                "loading",
                "icon"
              ]),
              a(i, {
                type: "warning",
                plain: "",
                loading: y.value,
                icon: c(_)("ri:download-cloud-2-line"),
                onClick: oe
              }, {
                default: n(() => [
                  d(" \u4ECE\u7CFB\u7EDF\u5BFC\u5165 ")
                ]),
                _: 1
              }, 8, [
                "loading",
                "icon"
              ]),
              a(i, {
                type: "danger",
                plain: "",
                disabled: !b.value.length,
                loading: y.value,
                icon: c(_)(c(K)),
                onClick: ne
              }, {
                default: n(() => [
                  d(" \u6279\u91CF\u5220\u9664 ")
                ]),
                _: 1
              }, 8, [
                "disabled",
                "loading",
                "icon"
              ])
            ]),
            default: n(({ size: o, dynamicColumns: de }) => [
              a(ce, {
                "align-whole": "center",
                showOverflowTooltip: "",
                "table-layout": "auto",
                loading: E.value,
                size: o,
                adaptive: "",
                adaptiveConfig: {
                  offsetBottom: 108
                },
                data: F.value,
                columns: de,
                pagination: __spreadProps(__spreadValues({}, k), {
                  size: o
                }),
                "header-cell-style": {
                  background: "var(--el-fill-color-light)",
                  color: "var(--el-text-color-primary)"
                },
                onSelectionChange: X,
                onPageSizeChange: H,
                onPageCurrentChange: J
              }, {
                name: n(({ row: l }) => [
                  w("div", Me, [
                    w("span", De, v(l.name), 1),
                    l.groupName ? (T(), W(B, {
                      key: 0,
                      size: "small",
                      type: "info",
                      effect: "plain"
                    }, {
                      default: n(() => [
                        d(v(l.groupName), 1)
                      ]),
                      _: 2
                    }, 1024)) : j("", true)
                  ])
                ]),
                proxyType: n(({ row: l }) => [
                  a(B, {
                    size: "small",
                    effect: "plain"
                  }, {
                    default: n(() => [
                      d(v(l.proxyType), 1)
                    ]),
                    _: 2
                  }, 1024)
                ]),
                listen: n(({ row: l }) => [
                  w("span", Oe, v(l.listenAddress) + ":" + v(l.listenPort), 1)
                ]),
                connect: n(({ row: l }) => [
                  w("span", Fe, v(l.connectAddress) + ":" + v(l.connectPort), 1)
                ]),
                isEnabled: n(({ row: l }) => [
                  a(se, {
                    "model-value": l.isEnabled,
                    loading: N.value[l.id],
                    "inline-prompt": "",
                    "active-text": "\u542F\u7528",
                    "inactive-text": "\u505C\u7528",
                    onChange: (P) => Y(l, !!P)
                  }, null, 8, [
                    "model-value",
                    "loading",
                    "onChange"
                  ])
                ]),
                syncStatus: n(({ row: l }) => {
                  var _a;
                  return [
                    a(ie, {
                      content: l.syncStatus === "Mismatch" ? `\u7CFB\u7EDF\u5B9E\u9645\u8F6C\u53D1\u81F3 ${l.systemConnectAddress}:${l.systemConnectPort}` : (_a = I[l.syncStatus]) == null ? void 0 : _a.tip,
                      placement: "top"
                    }, {
                      default: n(() => {
                        var _a2, _b;
                        return [
                          a(B, {
                            size: "small",
                            type: (_b = (_a2 = I[l.syncStatus]) == null ? void 0 : _a2.type) != null ? _b : "info"
                          }, {
                            default: n(() => {
                              var _a3, _b2;
                              return [
                                d(v((_b2 = (_a3 = I[l.syncStatus]) == null ? void 0 : _a3.label) != null ? _b2 : l.syncStatus), 1)
                              ];
                            }),
                            _: 2
                          }, 1032, [
                            "type"
                          ])
                        ];
                      }),
                      _: 2
                    }, 1032, [
                      "content"
                    ])
                  ];
                }),
                operation: n(({ row: l }) => [
                  a(i, {
                    class: "reset-margin",
                    link: "",
                    type: "primary",
                    size: o,
                    icon: c(_)(c(Be)),
                    onClick: (P) => z("\u4FEE\u6539", l)
                  }, {
                    default: n(() => [
                      d(" \u7F16\u8F91 ")
                    ]),
                    _: 2
                  }, 1032, [
                    "size",
                    "icon",
                    "onClick"
                  ]),
                  a(i, {
                    class: "reset-margin",
                    link: "",
                    type: "success",
                    size: o,
                    loading: C.value[l.id],
                    onClick: (P) => Z(l)
                  }, {
                    default: n(() => [
                      d(" \u540C\u6B65 ")
                    ]),
                    _: 2
                  }, 1032, [
                    "size",
                    "loading",
                    "onClick"
                  ]),
                  a(i, {
                    class: "reset-margin",
                    link: "",
                    type: "warning",
                    size: o,
                    loading: C.value[l.id],
                    onClick: (P) => ee(l)
                  }, {
                    default: n(() => [
                      d(" \u6D4B\u901A ")
                    ]),
                    _: 2
                  }, 1032, [
                    "size",
                    "loading",
                    "onClick"
                  ]),
                  a(i, {
                    class: "reset-margin",
                    link: "",
                    type: "info",
                    size: o,
                    onClick: (P) => te(l)
                  }, {
                    default: n(() => [
                      d(" \u547D\u4EE4 ")
                    ]),
                    _: 2
                  }, 1032, [
                    "size",
                    "onClick"
                  ]),
                  a(re, {
                    title: `\u786E\u8BA4\u5220\u9664\u300C${l.name}\u300D\u5E76\u79FB\u9664\u5BF9\u5E94\u7CFB\u7EDF\u8F6C\u53D1\u89C4\u5219\uFF1F`,
                    onConfirm: (P) => ae(l)
                  }, {
                    reference: n(() => [
                      a(i, {
                        class: "reset-margin",
                        link: "",
                        type: "danger",
                        size: o,
                        icon: c(_)(c(K))
                      }, {
                        default: n(() => [
                          d(" \u5220\u9664 ")
                        ]),
                        _: 2
                      }, 1032, [
                        "size",
                        "icon"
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
                "data",
                "columns",
                "pagination"
              ])
            ]),
            _: 1
          })
        ]);
      };
    }
  });
  Ye = he(ze, [
    [
      "__scopeId",
      "data-v-141ab35e"
    ]
  ]);
}));
export {
  __tla,
  Ye as default
};
