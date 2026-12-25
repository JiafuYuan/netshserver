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
const import_meta = {};
import { u as U, aB as j, aC as O, H as J, m as h, v as s, ay as i, Z as K, ai as N, z as Z, a3 as q, B as d, aD as v, F as G, aE as Q, a6 as V, n as W, J as X, ao as Y, __tla as __tla_0 } from "./index-DwPguoBM.js";
import { g as _, u as ee, __tla as __tla_1 } from "./file-D-Yi-nyg.js";
import { a as te, __tla as __tla_2 } from "./useDataThemeChange-BjxgXg_G.js";
import { u as ne, __tla as __tla_3 } from "./epTheme-Bfrcrj51.js";
let le, S, re;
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
  })()
]).then(() => __async(void 0, null, function* () {
  function oe(t) {
    return {
      all: t = t || /* @__PURE__ */ new Map(),
      on: function(o, a) {
        var n = t.get(o);
        n ? n.push(a) : t.set(o, [
          a
        ]);
      },
      off: function(o, a) {
        var n = t.get(o);
        n && (a ? n.splice(n.indexOf(a) >>> 0, 1) : t.set(o, []));
      },
      emit: function(o, a) {
        var n = t.get(o);
        n && n.slice().map(function(r) {
          r(a);
        }), (n = t.get("*")) && n.slice().map(function(r) {
          r(o, a);
        });
      }
    };
  }
  let ae;
  S = oe();
  ae = "The current routing configuration is incorrect, please check the configuration";
  re = function() {
    var _a, _b;
    const t = te(), o = U().options.routes, { isFullscreen: a, toggle: n } = j(), { wholeMenus: r } = O(J()), f = (_b = (_a = h()) == null ? void 0 : _a.TooltipEffect) != null ? _b : "light", c = s(() => ({
      width: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      overflow: "hidden"
    })), g = s(() => {
      var _a2;
      return _((_a2 = i()) == null ? void 0 : _a2.avatar, ee);
    }), l = s(() => {
      var _a2, _b2, _c;
      return K((_a2 = i()) == null ? void 0 : _a2.nickname) ? (_b2 = i()) == null ? void 0 : _b2.username : (_c = i()) == null ? void 0 : _c.nickname;
    }), T = s(() => (e, u) => ({
      background: e === u ? ne().epThemeColor : "",
      color: e === u ? "#f4f4f5" : "#000"
    })), y = s(() => (e, u) => e === u ? "" : "dark:hover:!text-primary"), R = s(() => l.value ? {
      marginRight: "10px"
    } : ""), k = s(() => !t.getSidebarStatus), w = s(() => t.getDevice), { $storage: m, $config: C } = N(), z = s(() => {
      var _a2;
      return (_a2 = m == null ? void 0 : m.layout) == null ? void 0 : _a2.layout;
    }), A = s(() => C.Title);
    function $(e) {
      const u = h().Title;
      u ? document.title = `${d(e.title)} | ${u}` : document.title = d(e.title);
    }
    function E(e) {
      e && (document.title = e);
    }
    function F() {
      i().logOut();
    }
    function I() {
      var _a2;
      v.push((_a2 = G()) == null ? void 0 : _a2.path);
    }
    function x() {
      S.emit("openPanel");
    }
    function B() {
      v.push({
        name: "AccountSettings"
      });
    }
    function D() {
      t.toggleSideBar();
    }
    function H(e) {
      e == null ? void 0 : e.handleResize();
    }
    function M(e) {
      var _a2;
      if (!e.children) return console.error(ae);
      const u = /^http(s?):\/\//, p = (_a2 = e.children[0]) == null ? void 0 : _a2.path;
      return u.test(p) ? e.path + "/" + p : p;
    }
    function P(e) {
      r.value.length === 0 || b(e) || S.emit("changLayoutRoute", e);
    }
    function b(e) {
      return Q.includes(e);
    }
    function L() {
      return new URL("/logo.svg", import_meta.url).href;
    }
    return {
      title: A,
      device: w,
      layout: z,
      logout: F,
      routers: o,
      $storage: m,
      isFullscreen: a,
      Fullscreen: Z,
      ExitFullscreen: q,
      toggle: n,
      backTopMenu: I,
      onPanel: x,
      getDivStyle: c,
      changeTitle: $,
      setTitle: E,
      toggleSideBar: D,
      menuSelect: P,
      handleResize: H,
      resolvePath: M,
      getLogo: L,
      isCollapse: k,
      pureApp: t,
      username: l,
      userAvatar: g,
      avatarsStyle: R,
      tooltipEffect: f,
      toAccountSettings: B,
      getDropdownItemStyle: T,
      getDropdownItemClass: y
    };
  };
  le = function(t) {
    const { $storage: o, changeTitle: a, handleResize: n } = re(), { locale: r, t: f } = V(), c = W();
    function g() {
      o.locale = {
        locale: "zh"
      }, r.value = "zh", t && n(t.value);
    }
    function l() {
      o.locale = {
        locale: "en"
      }, r.value = "en", t && n(t.value);
    }
    return X(() => r.value, () => {
      a(c.meta);
    }), Y(() => {
      var _a, _b;
      r.value = (_b = (_a = o.locale) == null ? void 0 : _a.locale) != null ? _b : "zh";
    }), {
      t: f,
      route: c,
      locale: r,
      translationCh: g,
      translationEn: l
    };
  };
}));
export {
  __tla,
  le as a,
  S as e,
  re as u
};
