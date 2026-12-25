var __defProp = Object.defineProperty;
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
import { ai as M, v as y, aI as N, G as A, a6 as I, l as D, N as d, t as g, m, ad as P, s as G, q as p, aJ as R, x as C, aD as j, aK as z, __tla as __tla_0 } from "./index-DwPguoBM.js";
import { u as b, __tla as __tla_1 } from "./epTheme-Bfrcrj51.js";
let V, F, Q, X;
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
  F = function() {
    const { $storage: e, $config: t } = M(), o = () => {
      var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q;
      N().multiTagsCache && (!e.tags || e.tags.length === 0) && (e.tags = A), e.locale || (e.locale = {
        locale: (_a2 = t == null ? void 0 : t.Locale) != null ? _a2 : "zh"
      }, I().locale.value = (_b = t == null ? void 0 : t.Locale) != null ? _b : "zh"), e.layout || (e.layout = {
        layout: (_c = t == null ? void 0 : t.Layout) != null ? _c : "vertical",
        theme: (_d = t == null ? void 0 : t.Theme) != null ? _d : "light",
        darkMode: (_e = t == null ? void 0 : t.DarkMode) != null ? _e : false,
        sidebarStatus: (_f = t == null ? void 0 : t.SidebarStatus) != null ? _f : true,
        epThemeColor: (_g = t == null ? void 0 : t.EpThemeColor) != null ? _g : "#409EFF",
        themeColor: (_h = t == null ? void 0 : t.Theme) != null ? _h : "light",
        overallStyle: (_i = t == null ? void 0 : t.OverallStyle) != null ? _i : "light"
      }), e.configure || (e.configure = {
        grey: (_j = t == null ? void 0 : t.Grey) != null ? _j : false,
        weak: (_k = t == null ? void 0 : t.Weak) != null ? _k : false,
        hideTabs: (_l = t == null ? void 0 : t.HideTabs) != null ? _l : false,
        hideFooter: (_m = t.HideFooter) != null ? _m : true,
        showLogo: (_n = t == null ? void 0 : t.ShowLogo) != null ? _n : true,
        showModel: (_o = t == null ? void 0 : t.ShowModel) != null ? _o : "smart",
        multiTagsCache: (_p = t == null ? void 0 : t.MultiTagsCache) != null ? _p : false,
        stretch: (_q = t == null ? void 0 : t.Stretch) != null ? _q : false
      });
    }, a = y(() => e == null ? void 0 : e.layout.layout), u = y(() => e.layout);
    return {
      layout: a,
      layoutTheme: u,
      initStorage: o
    };
  };
  const O = D({
    id: "pure-app",
    state: () => {
      var _a2, _b, _c, _d;
      return {
        sidebar: {
          opened: (_b = (_a2 = d().getItem(`${g()}layout`)) == null ? void 0 : _a2.sidebarStatus) != null ? _b : m().SidebarStatus,
          withoutAnimation: false,
          isClickCollapse: false
        },
        layout: (_d = (_c = d().getItem(`${g()}layout`)) == null ? void 0 : _c.layout) != null ? _d : m().Layout,
        device: P() ? "mobile" : "desktop",
        viewportSize: {
          width: document.documentElement.clientWidth,
          height: document.documentElement.clientHeight
        },
        sortSwap: false
      };
    },
    getters: {
      getSidebarStatus(e) {
        return e.sidebar.opened;
      },
      getDevice(e) {
        return e.device;
      },
      getViewportWidth(e) {
        return e.viewportSize.width;
      },
      getViewportHeight(e) {
        return e.viewportSize.height;
      }
    },
    actions: {
      TOGGLE_SIDEBAR(e, t) {
        const o = d().getItem(`${g()}layout`);
        e && t ? (this.sidebar.withoutAnimation = true, this.sidebar.opened = true, o.sidebarStatus = true) : !e && t ? (this.sidebar.withoutAnimation = true, this.sidebar.opened = false, o.sidebarStatus = false) : !e && !t && (this.sidebar.withoutAnimation = false, this.sidebar.opened = !this.sidebar.opened, this.sidebar.isClickCollapse = !this.sidebar.opened, o.sidebarStatus = this.sidebar.opened), d().setItem(`${g()}layout`, o);
      },
      toggleSideBar(e, t) {
        return __async(this, null, function* () {
          yield this.TOGGLE_SIDEBAR(e, t);
        });
      },
      toggleDevice(e) {
        this.device = e;
      },
      setLayout(e) {
        this.layout = e;
      },
      setViewportSize(e) {
        this.viewportSize = e;
      },
      setSortSwap(e) {
        this.sortSwap = e;
      }
    }
  });
  V = function() {
    return O(G);
  };
  let v, W, _, L, w, q, K, S, k, B;
  v = {
    outputDir: "",
    defaultScopeName: "",
    includeStyleWithColors: [],
    extract: true,
    themeLinkTagId: "theme-link-tag",
    themeLinkTagInjectTo: "head",
    removeCssScopeName: false,
    customThemeCssFileName: null,
    arbitraryMode: false,
    defaultPrimaryColor: "",
    customThemeOutputPath: "E:/Code/SVN/netshserver/web/RTK/node_modules/.pnpm/@pureadmin+theme@3.2.0/node_modules/@pureadmin/theme/setCustomTheme.js",
    styleTagId: "custom-theme-tagid",
    InjectDefaultStyleTagToHtml: true,
    hueDiffControls: {
      low: 0,
      high: 0
    },
    multipleScopeVars: [
      {
        scopeName: "layout-theme-light",
        varsContent: `
        $subMenuActiveText: #000000d9 !default;
        $menuBg: #fff !default;
        $menuHover: #f6f6f6 !default;
        $subMenuBg: #fff !default;
        $subMenuActiveBg: #e0ebf6 !default;
        $menuText: rgb(0 0 0 / 60%) !default;
        $sidebarLogo: #fff !default;
        $menuTitleHover: #000 !default;
        $menuActiveBefore: #4091f7 !default;
      `
      },
      {
        scopeName: "layout-theme-default",
        varsContent: `
        $subMenuActiveText: #fff !default;
        $menuBg: #001529 !default;
        $menuHover: rgb(64 145 247 / 15%) !default;
        $subMenuBg: #0f0303 !default;
        $subMenuActiveBg: #4091f7 !default;
        $menuText: rgb(254 254 254 / 65%) !default;
        $sidebarLogo: #002140 !default;
        $menuTitleHover: #fff !default;
        $menuActiveBefore: #4091f7 !default;
      `
      },
      {
        scopeName: "layout-theme-saucePurple",
        varsContent: `
        $subMenuActiveText: #fff !default;
        $menuBg: #130824 !default;
        $menuHover: rgb(105 58 201 / 15%) !default;
        $subMenuBg: #000 !default;
        $subMenuActiveBg: #693ac9 !default;
        $menuText: #7a80b4 !default;
        $sidebarLogo: #1f0c38 !default;
        $menuTitleHover: #fff !default;
        $menuActiveBefore: #693ac9 !default;
      `
      },
      {
        scopeName: "layout-theme-pink",
        varsContent: `
        $subMenuActiveText: #fff !default;
        $menuBg: #28081a !default;
        $menuHover: rgb(216 68 147 / 15%) !default;
        $subMenuBg: #000 !default;
        $subMenuActiveBg: #d84493 !default;
        $menuText: #7a80b4 !default;
        $sidebarLogo: #3f0d29 !default;
        $menuTitleHover: #fff !default;
        $menuActiveBefore: #d84493 !default;
      `
      },
      {
        scopeName: "layout-theme-dusk",
        varsContent: `
        $subMenuActiveText: #fff !default;
        $menuBg: #2a0608 !default;
        $menuHover: rgb(225 60 57 / 15%) !default;
        $subMenuBg: #000 !default;
        $subMenuActiveBg: #e13c39 !default;
        $menuText: rgb(254 254 254 / 65.1%) !default;
        $sidebarLogo: #42090c !default;
        $menuTitleHover: #fff !default;
        $menuActiveBefore: #e13c39 !default;
      `
      },
      {
        scopeName: "layout-theme-volcano",
        varsContent: `
        $subMenuActiveText: #fff !default;
        $menuBg: #2b0e05 !default;
        $menuHover: rgb(232 95 51 / 15%) !default;
        $subMenuBg: #0f0603 !default;
        $subMenuActiveBg: #e85f33 !default;
        $menuText: rgb(254 254 254 / 65%) !default;
        $sidebarLogo: #441708 !default;
        $menuTitleHover: #fff !default;
        $menuActiveBefore: #e85f33 !default;
      `
      },
      {
        scopeName: "layout-theme-mingQing",
        varsContent: `
        $subMenuActiveText: #fff !default;
        $menuBg: #032121 !default;
        $menuHover: rgb(89 191 193 / 15%) !default;
        $subMenuBg: #000 !default;
        $subMenuActiveBg: #59bfc1 !default;
        $menuText: #7a80b4 !default;
        $sidebarLogo: #053434 !default;
        $menuTitleHover: #fff !default;
        $menuActiveBefore: #59bfc1 !default;
      `
      },
      {
        scopeName: "layout-theme-auroraGreen",
        varsContent: `
        $subMenuActiveText: #fff !default;
        $menuBg: #0b1e15 !default;
        $menuHover: rgb(96 172 128 / 15%) !default;
        $subMenuBg: #000 !default;
        $subMenuActiveBg: #60ac80 !default;
        $menuText: #7a80b4 !default;
        $sidebarLogo: #112f21 !default;
        $menuTitleHover: #fff !default;
        $menuActiveBefore: #60ac80 !default;
      `
      }
    ]
  };
  W = "/";
  _ = "assets";
  L = (e) => {
    let t = e.replace("#", "").match(/../g);
    for (let o = 0; o < 3; o++) t[o] = parseInt(t[o], 16);
    return t;
  };
  w = (e, t, o) => {
    let a = [
      e.toString(16),
      t.toString(16),
      o.toString(16)
    ];
    for (let u = 0; u < 3; u++) a[u].length == 1 && (a[u] = `0${a[u]}`);
    return `#${a.join("")}`;
  };
  q = (e, t) => {
    let o = L(e);
    for (let a = 0; a < 3; a++) o[a] = Math.floor(o[a] * (1 - t));
    return w(o[0], o[1], o[2]);
  };
  K = (e, t) => {
    let o = L(e);
    for (let a = 0; a < 3; a++) o[a] = Math.floor((255 - o[a]) * t + o[a]);
    return w(o[0], o[1], o[2]);
  };
  S = (e) => `(^${e}\\s+|\\s+${e}\\s+|\\s+${e}$|^${e}$)`;
  k = ({ scopeName: e, multipleScopeVars: t }) => {
    const o = Array.isArray(t) && t.length ? t : v.multipleScopeVars;
    let a = document.documentElement.className;
    new RegExp(S(e)).test(a) || (o.forEach((u) => {
      a = a.replace(new RegExp(S(u.scopeName), "g"), ` ${e} `);
    }), document.documentElement.className = a.replace(/(^\s+|\s+$)/g, ""));
  };
  B = ({ id: e, href: t }) => {
    const o = document.createElement("link");
    return o.rel = "stylesheet", o.href = t, o.id = e, o;
  };
  Q = (e) => {
    const t = __spreadValues({
      scopeName: "theme-default",
      customLinkHref: (r) => r
    }, e), o = t.themeLinkTagId || v.themeLinkTagId;
    let a = document.getElementById(o);
    const u = t.customLinkHref(`${W.replace(/\/$/, "")}${`/${_}/${t.scopeName}.css`.replace(/\/+(?=\/)/g, "")}`);
    if (a) {
      a.id = `${o}_old`;
      const r = B({
        id: o,
        href: u
      });
      a.nextSibling ? a.parentNode.insertBefore(r, a.nextSibling) : a.parentNode.appendChild(r), r.onload = () => {
        setTimeout(() => {
          a.parentNode.removeChild(a), a = null;
        }, 60), k(t);
      };
      return;
    }
    a = B({
      id: o,
      href: u
    }), k(t), document[(t.themeLinkTagInjectTo || v.themeLinkTagInjectTo || "").replace("-prepend", "")].appendChild(a);
  };
  X = function() {
    var _a2, _b;
    const { layoutTheme: e, layout: t } = F(), o = p([
      {
        color: "#ffffff",
        themeColor: "light"
      },
      {
        color: "#1b2a47",
        themeColor: "default"
      },
      {
        color: "#722ed1",
        themeColor: "saucePurple"
      },
      {
        color: "#eb2f96",
        themeColor: "pink"
      },
      {
        color: "#f5222d",
        themeColor: "dusk"
      },
      {
        color: "#fa541c",
        themeColor: "volcano"
      },
      {
        color: "#13c2c2",
        themeColor: "mingQing"
      },
      {
        color: "#52c41a",
        themeColor: "auroraGreen"
      }
    ]), { $storage: a } = M(), u = p((_a2 = a == null ? void 0 : a.layout) == null ? void 0 : _a2.darkMode), r = p((_b = a == null ? void 0 : a.layout) == null ? void 0 : _b.overallStyle), H = document.documentElement;
    function $(n, l, s) {
      const f = s || document.body;
      let { className: i } = f;
      i = i.replace(l, "").trim(), f.className = n ? `${i} ${l}` : i;
    }
    function c(n = ((_c) => (_c = m().Theme) != null ? _c : "light")(), l = true) {
      var _a3, _b2;
      e.value.theme = n, Q({
        scopeName: `layout-theme-${n}`
      });
      const s = a.layout.themeColor;
      if (a.layout = {
        layout: t.value,
        theme: n,
        darkMode: u.value,
        sidebarStatus: (_a3 = a.layout) == null ? void 0 : _a3.sidebarStatus,
        epThemeColor: (_b2 = a.layout) == null ? void 0 : _b2.epThemeColor,
        themeColor: l ? n : s,
        overallStyle: r.value
      }, n === "default" || n === "light") h(m().EpThemeColor);
      else {
        const f = o.value.find((i) => i.themeColor === n);
        h(f.color);
      }
    }
    function T(n, l, s) {
      document.documentElement.style.setProperty(`--el-color-primary-${n}-${l}`, u.value ? q(s, l / 10) : K(s, l / 10));
    }
    const h = (n) => {
      b().setEpThemeColor(n), document.documentElement.style.setProperty("--el-color-primary", n);
      for (let l = 1; l <= 2; l++) T("dark", l, n);
      for (let l = 1; l <= 9; l++) T("light", l, n);
    };
    function x(n) {
      r.value = n, b().epTheme === "light" && u.value ? c("default", false) : c(b().epTheme, false), u.value ? document.documentElement.classList.add("dark") : (a.layout.themeColor === "light" && c("light", false), document.documentElement.classList.remove("dark"));
    }
    function E() {
      R(), d().clear();
      const { Grey: n, Weak: l, MultiTagsCache: s, EpThemeColor: f, Layout: i } = m();
      V().setLayout(i), h(f), C().multiTagsCacheChange(s), $(n, "html-grey", document.querySelector("html")), $(l, "html-weakness", document.querySelector("html")), j.push("/login"), C().handleTags("equal", [
        ...A
      ]), z();
    }
    return {
      body: H,
      dataTheme: u,
      overallStyle: r,
      layoutTheme: e,
      themeColors: o,
      onReset: E,
      toggleClass: $,
      dataThemeChange: x,
      setEpThemeColor: h,
      setLayoutThemeColor: c
    };
  };
}));
export {
  __tla,
  V as a,
  F as b,
  Q as t,
  X as u
};
