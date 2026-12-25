var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __typeError = (msg) => {
  throw TypeError(msg);
};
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
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);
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
import { M as D, __tla as __tla_0 } from "./motion-C_Ci1RyN.js";
import { d as K, q as v, A as fe, b as d, o as x, c as F, f as y, a as pe, u as me, v as ye, ay as I, a6 as ge, y as be, az as ve, J as B, e as h, h as Z, a5 as we, a4 as _e, i as g, V as Se, r as L, B as Te, $ as Ce, g as Ee, U as Ie, a1 as Me, a2 as xe, aA as Pe, F as Ne, ax as O, an as De, _ as Le, __tla as __tla_1 } from "./index-DwPguoBM.js";
import { l as Ae, __tla as __tla_2 } from "./rule-DDAaRctL.js";
import { u as ke, a as Re, __tla as __tla_3 } from "./useTranslationLang-cOrvS3-L.js";
import { b as $e, u as qe, __tla as __tla_4 } from "./useDataThemeChange-BjxgXg_G.js";
import { u as W, __tla as __tla_5 } from "./hooks-WLoYvQD6.js";
import { d as Be } from "./lock-fill-BZPnsoM7.js";
import { d as Fe } from "./user-3-fill-xIOYikcN.js";
import { __tla as __tla_6 } from "./file-D-Yi-nyg.js";
import { __tla as __tla_7 } from "./epTheme-Bfrcrj51.js";
let Yt;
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
  })(),
  (() => {
    try {
      return __tla_6;
    } catch (e) {
    }
  })(),
  (() => {
    try {
      return __tla_7;
    } catch (e) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  var _dt_instances, b_fn, i_fn, d_fn, v_fn, f_fn, p_fn, m_fn, u_fn, e_fn, w_fn, a_fn, r_fn, __fn, _S, T_fn, C_fn, y_fn, h_fn, n_fn, c_fn, s_fn, l_get, o_get, g_get, t_get, _a;
  const ee = (t) => Array.isArray(t), te = (t) => ee(t) ? t : [
    t
  ];
  let He = function(t) {
    let e = function(u) {
      return te(u).forEach((m) => {
        var _a2;
        return c.set(Symbol((_a2 = m.char) == null ? void 0 : _a2.innerText), a(__spreadValues({}, m)));
      }), this;
    }, s = () => o().filter((u) => u.typeable), i = function(u, m) {
      let U = [
        ...c.keys()
      ];
      c.set(U[u], a(m));
    }, a = (u) => (u.shouldPauseCursor = function() {
      return !!(this.typeable || this.cursorable || this.deletable);
    }, u), r = function() {
      c.forEach((u) => delete u.done);
    }, l = function() {
      c = /* @__PURE__ */ new Map(), e(t);
    }, n = () => c, o = () => Array.from(c.values()), f = (u) => c.delete(u), T = (u = false) => u ? o() : o().filter((m) => !m.done), w = (u, m = false) => m ? c.delete(u) : c.get(u).done = true, c = /* @__PURE__ */ new Map();
    return e(t), {
      add: e,
      set: i,
      wipe: l,
      done: w,
      reset: r,
      destroy: f,
      getItems: T,
      getQueue: n,
      getTypeable: s
    };
  };
  const se = "data-typeit-id", S = "ti-cursor", Ve = "END", ze = {
    started: false,
    completed: false,
    frozen: false,
    destroyed: false
  }, E = {
    breakLines: true,
    cursor: {
      autoPause: true,
      autoPauseDelay: 500,
      animation: {
        frames: [
          0,
          0,
          1
        ].map((t) => ({
          opacity: t
        })),
        options: {
          iterations: 1 / 0,
          easing: "steps(2, start)",
          fill: "forwards"
        }
      }
    },
    cursorChar: "|",
    cursorSpeed: 1e3,
    deleteSpeed: null,
    html: true,
    lifeLike: true,
    loop: false,
    loopDelay: 750,
    nextStringDelay: 750,
    speed: 100,
    startDelay: 250,
    startDelete: false,
    strings: [],
    waitUntilVisible: false,
    beforeString: () => {
    },
    afterString: () => {
    },
    beforeStep: () => {
    },
    afterStep: () => {
    },
    afterComplete: () => {
    }
  }, Ue = `[${se}]:before {content: '.'; display: inline-block; width: 0; visibility: hidden;}`, k = (t) => document.createElement(t), H = (t) => document.createTextNode(t), ie = (t, e = "") => {
    let s = k("style");
    s.id = e, s.appendChild(H(t)), document.head.appendChild(s);
  }, j = (t) => (ee(t) || (t = [
    t / 2,
    t / 2
  ]), t), J = (t, e) => Math.abs(Math.random() * (t + e - (t - e)) + (t - e));
  let Y = (t) => t / 2;
  function Qe(t) {
    let { speed: e, deleteSpeed: s, lifeLike: i } = t;
    return s = s !== null ? s : e / 3, i ? [
      J(e, Y(e)),
      J(s, Y(s))
    ] : [
      e,
      s
    ];
  }
  const ae = (t) => Array.from(t);
  let V = (t) => ([
    ...t.childNodes
  ].forEach((e) => {
    if (e.nodeValue) {
      [
        ...e.nodeValue
      ].forEach((s) => {
        e.parentNode.insertBefore(H(s), e);
      }), e.remove();
      return;
    }
    V(e);
  }), t);
  const re = (t) => {
    let e = document.implementation.createHTMLDocument();
    return e.body.innerHTML = t, V(e.body);
  };
  function ne(t, e = false, s = false) {
    let i = t.querySelector(`.${S}`), a = document.createTreeWalker(t, NodeFilter.SHOW_ALL, {
      acceptNode: (n) => {
        var _a2, _b;
        if (i && s) {
          if ((_a2 = n.classList) == null ? void 0 : _a2.contains(S)) return NodeFilter.FILTER_ACCEPT;
          if (i.contains(n)) return NodeFilter.FILTER_REJECT;
        }
        return ((_b = n.classList) == null ? void 0 : _b.contains(S)) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    }), r, l = [];
    for (; r = a.nextNode(); ) r.originalParent || (r.originalParent = r.parentNode), l.push(r);
    return e ? l.reverse() : l;
  }
  function Ze(t) {
    return ne(re(t));
  }
  function Oe(t, e = true) {
    return e ? Ze(t) : ae(t).map(H);
  }
  const We = ({ index: t, newIndex: e, queueItems: s, cleanUp: i }) => {
    for (let a = t + 1; a < e + 1; a++) i(s[a][0]);
  }, le = (t) => Number.isInteger(t), G = ({ queueItems: t, selector: e, cursorPosition: s, to: i }) => {
    if (le(e)) return e * -1;
    let a = new RegExp(Ve, "i").test(i), r = e ? [
      ...t
    ].reverse().findIndex(({ char: n }) => {
      let o = n.parentElement, f = o.matches(e);
      return a && f ? true : f && o.firstChild.isSameNode(n);
    }) : -1;
    r < 0 && (r = a ? 0 : t.length - 1);
    let l = a ? 0 : 1;
    return r - s + l;
  }, je = (t) => (t.forEach(clearTimeout), []), A = (t, e) => new Array(e).fill(t);
  let R = (t) => new Promise((e) => {
    requestAnimationFrame(() => __async(void 0, null, function* () {
      e(yield t());
    }));
  }), oe = (t) => t == null ? void 0 : t.getAnimations().find((e) => e.id === t.dataset.tiAnimationId), ue = ({ cursor: t, frames: e, options: s }) => {
    let i = t.animate(e, s);
    return i.pause(), i.id = t.dataset.tiAnimationId, R(() => {
      R(() => {
        i.play();
      });
    }), i;
  }, Je = ({ cursor: t, options: e, cursorOptions: s }) => {
    if (!t || !s) return;
    let i = oe(t), a;
    i && (e.delay = i.effect.getComputedTiming().delay, a = i.currentTime, i.cancel());
    let r = ue({
      cursor: t,
      frames: s.animation.frames,
      options: e
    });
    return a && (r.currentTime = a), r;
  }, X = (t) => {
    var _a2;
    return (_a2 = t.func) == null ? void 0 : _a2.call(null);
  }, Ye = (_0) => __async(void 0, [_0], function* ({ index: t, queueItems: e, wait: s, cursor: i, cursorOptions: a }) {
    let r = e[t][1], l = [], n = t, o = r, f = () => o && !o.delay, T = r.shouldPauseCursor() && a.autoPause;
    for (; f(); ) l.push(o), f() && n++, o = e[n] ? e[n][1] : null;
    if (l.length) return yield R(() => __async(void 0, null, function* () {
      for (let u of l) yield X(u);
    })), n - 1;
    let w = oe(i), c;
    return w && (c = __spreadProps(__spreadValues({}, w.effect.getComputedTiming()), {
      delay: T ? a.autoPauseDelay : 0
    })), yield s(() => __async(void 0, null, function* () {
      w && T && w.cancel(), yield R(() => {
        X(r);
      });
    }), r.delay), yield Je({
      cursor: i,
      options: c,
      cursorOptions: a
    }), t;
  });
  const Ge = (t, e) => {
    new IntersectionObserver((i, a) => {
      i.forEach((r) => {
        r.isIntersecting && (e(), a.unobserve(t));
      });
    }, {
      threshold: 1
    }).observe(t);
  }, Xe = () => Math.random().toString().substring(2, 9), $ = (t) => "value" in t;
  let Ke = (t) => $(t) ? ae(t.value) : ne(t, true).filter((e) => !(e.childNodes.length > 0)), C = (t) => typeof t == "function" ? t() : t, z = (t, e = document, s = false) => e[`querySelector${s ? "All" : ""}`](t), et = (t) => /body/i.test(t == null ? void 0 : t.tagName), tt = (t, e) => {
    if ($(t)) {
      t.value = `${t.value}${e.textContent}`;
      return;
    }
    e.innerHTML = "";
    let s = et(e.originalParent) ? t : e.originalParent || t;
    s.insertBefore(e, z("." + S, s) || null);
  };
  const st = (t) => /<(.+)>(.*?)<\/(.+)>/.test(t.outerHTML), M = (t, e) => Object.assign({}, t, e);
  let it = (t) => {
    var _a2, _b, _c;
    if (typeof t == "object") {
      let e = {}, { frames: s, options: i } = E.cursor.animation;
      return e.animation = t.animation || {}, e.animation.frames = ((_a2 = t.animation) == null ? void 0 : _a2.frames) || s, e.animation.options = M(i, ((_b = t.animation) == null ? void 0 : _b.options) || {}), e.autoPause = (_c = t.autoPause) != null ? _c : E.cursor.autoPause, e.autoPauseDelay = t.autoPauseDelay || E.cursor.autoPauseDelay, e;
    }
    return t === true ? E.cursor : t;
  };
  const at = (t, e) => {
    if (!t) return;
    let s = t.parentNode;
    (s.childNodes.length > 1 || s.isSameNode(e) ? t : s).remove();
  }, rt = (t, e, s) => {
    let i = e[s - 1], a = z(`.${S}`, t);
    t = (i == null ? void 0 : i.parentNode) || t, t.insertBefore(a, i || null);
  };
  function nt(t) {
    return typeof t == "string" ? z(t) : t;
  }
  let lt = {
    "font-family": "",
    "font-weight": "",
    "font-size": "",
    "font-style": "",
    "line-height": "",
    color: "",
    transform: "translateX(-.125em)"
  }, ot = (t, e) => {
    let i = `${`[${se}='${t}']`} .${S}`, a = getComputedStyle(e), r = Object.entries(lt).reduce((l, [n, o]) => `${l} ${n}: var(--ti-cursor-${n}, ${o || a[n]});`, "");
    ie(`${i} { display: inline-block; width: 0; ${r} }`, t);
  };
  function ut(t) {
    return t.replace(/<!--(.+?)-->/g, "").trim().split(/<br(?:\s*?)(?:\/)?>/);
  }
  let ht = (t, e, s) => Math.min(Math.max(e + t, 0), s.length), ct = (t, e, s) => new Promise((i) => {
    let a = () => __async(void 0, null, function* () {
      yield t(), i();
    });
    s.push(setTimeout(a, e || 0));
  }), dt = (_a = class {
    constructor(e, s = {}) {
      __privateAdd(this, _dt_instances);
      __publicField(this, "element");
      __publicField(this, "timeouts");
      __publicField(this, "cursorPosition");
      __publicField(this, "predictedCursorPosition");
      __publicField(this, "statuses", {
        started: false,
        completed: false,
        frozen: false,
        destroyed: false
      });
      __publicField(this, "opts");
      __publicField(this, "id");
      __publicField(this, "queue");
      __publicField(this, "cursor");
      __publicField(this, "unfreeze", () => {
      });
      __publicField(this, "is", function(e) {
        return this.statuses[e];
      });
      __privateAdd(this, _S, (e) => {
        var _a2;
        e.cursor = it((_a2 = e.cursor) != null ? _a2 : E.cursor), this.opts.strings = __privateMethod(this, _dt_instances, T_fn).call(this, te(this.opts.strings)), this.opts = M(this.opts, {
          html: !__privateGet(this, _dt_instances, o_get) && this.opts.html,
          nextStringDelay: j(this.opts.nextStringDelay),
          loopDelay: j(this.opts.loopDelay)
        });
      });
      this.opts = M(E, s), this.element = nt(e), this.timeouts = [], this.cursorPosition = 0, this.unfreeze = () => {
      }, this.predictedCursorPosition = null, this.statuses = M({}, ze), this.id = Xe(), this.queue = He([
        {
          delay: this.opts.startDelay
        }
      ]), __privateGet(this, _S).call(this, s), this.cursor = __privateMethod(this, _dt_instances, C_fn).call(this), this.element.dataset.typeitId = this.id, ie(Ue), this.opts.strings.length && __privateMethod(this, _dt_instances, __fn).call(this);
    }
    go() {
      return this.statuses.started ? this : (__privateMethod(this, _dt_instances, m_fn).call(this), this.opts.waitUntilVisible ? (Ge(this.element, __privateMethod(this, _dt_instances, i_fn).bind(this)), this) : (__privateMethod(this, _dt_instances, i_fn).call(this), this));
    }
    destroy(e = true) {
      this.timeouts = je(this.timeouts), C(e) && this.cursor && __privateMethod(this, _dt_instances, c_fn).call(this, this.cursor), this.statuses.destroyed = true;
    }
    reset(e) {
      !this.is("destroyed") && this.destroy(), e ? (this.queue.wipe(), e(this)) : this.queue.reset(), this.cursorPosition = 0;
      for (let s in this.statuses) this.statuses[s] = false;
      return this.element[__privateMethod(this, _dt_instances, u_fn).call(this) ? "value" : "innerHTML"] = "", this;
    }
    type(e, s = {}) {
      e = C(e);
      let { instant: i } = s, a = __privateMethod(this, _dt_instances, a_fn).call(this, s), l = Oe(e, this.opts.html).map((o) => ({
        func: () => __privateMethod(this, _dt_instances, h_fn).call(this, o),
        char: o,
        delay: i || st(o) ? 0 : __privateMethod(this, _dt_instances, s_fn).call(this),
        typeable: o.nodeType === Node.TEXT_NODE
      })), n = [
        a[0],
        {
          func: () => __async(this, null, function* () {
            return yield this.opts.beforeString(e, this);
          })
        },
        ...l,
        {
          func: () => __async(this, null, function* () {
            return yield this.opts.afterString(e, this);
          })
        },
        a[1]
      ];
      return __privateMethod(this, _dt_instances, e_fn).call(this, n, s);
    }
    break(e = {}) {
      return __privateMethod(this, _dt_instances, e_fn).call(this, {
        func: () => __privateMethod(this, _dt_instances, h_fn).call(this, k("BR")),
        typeable: true
      }, e);
    }
    move(e, s = {}) {
      e = C(e);
      let i = __privateMethod(this, _dt_instances, a_fn).call(this, s), { instant: a, to: r } = s, l = G({
        queueItems: this.queue.getTypeable(),
        selector: e === null ? "" : e,
        to: r,
        cursorPosition: __privateGet(this, _dt_instances, l_get)
      }), n = l < 0 ? -1 : 1;
      return this.predictedCursorPosition = __privateGet(this, _dt_instances, l_get) + l, __privateMethod(this, _dt_instances, e_fn).call(this, [
        i[0],
        ...A({
          func: () => __privateMethod(this, _dt_instances, d_fn).call(this, n),
          delay: a ? 0 : __privateMethod(this, _dt_instances, s_fn).call(this),
          cursorable: true
        }, Math.abs(l)),
        i[1]
      ], s);
    }
    exec(e, s = {}) {
      let i = __privateMethod(this, _dt_instances, a_fn).call(this, s);
      return __privateMethod(this, _dt_instances, e_fn).call(this, [
        i[0],
        {
          func: () => e(this)
        },
        i[1]
      ], s);
    }
    options(e, s = {}) {
      return e = C(e), __privateMethod(this, _dt_instances, r_fn).call(this, e), __privateMethod(this, _dt_instances, e_fn).call(this, {}, s);
    }
    pause(e, s = {}) {
      return __privateMethod(this, _dt_instances, e_fn).call(this, {
        delay: C(e)
      }, s);
    }
    delete(e = null, s = {}) {
      e = C(e);
      let i = __privateMethod(this, _dt_instances, a_fn).call(this, s), a = e, { instant: r, to: l } = s, n = this.queue.getTypeable(), o = a === null ? n.length : le(a) ? a : G({
        queueItems: n,
        selector: a,
        cursorPosition: __privateGet(this, _dt_instances, l_get),
        to: l
      });
      return __privateMethod(this, _dt_instances, e_fn).call(this, [
        i[0],
        ...A({
          func: __privateMethod(this, _dt_instances, n_fn).bind(this),
          delay: r ? 0 : __privateMethod(this, _dt_instances, s_fn).call(this, 1),
          deletable: true
        }, o),
        i[1]
      ], s);
    }
    freeze() {
      this.statuses.frozen = true;
    }
    flush(e = () => {
    }) {
      return __privateMethod(this, _dt_instances, m_fn).call(this), __privateMethod(this, _dt_instances, i_fn).call(this, false).then(e), this;
    }
    getQueue() {
      return this.queue;
    }
    getOptions() {
      return this.opts;
    }
    updateOptions(e) {
      return __privateMethod(this, _dt_instances, r_fn).call(this, e);
    }
    getElement() {
      return this.element;
    }
    empty(e = {}) {
      return __privateMethod(this, _dt_instances, e_fn).call(this, {
        func: __privateMethod(this, _dt_instances, b_fn).bind(this)
      }, e);
    }
  }, _dt_instances = new WeakSet(), b_fn = function() {
    return __async(this, null, function* () {
      if (__privateMethod(this, _dt_instances, u_fn).call(this)) {
        this.element.value = "";
        return;
      }
      __privateGet(this, _dt_instances, t_get).forEach(__privateMethod(this, _dt_instances, c_fn).bind(this));
    });
  }, i_fn = function(e = true) {
    return __async(this, null, function* () {
      this.statuses.started = true;
      let s = (i) => {
        this.queue.done(i, !e);
      };
      try {
        let i = [
          ...this.queue.getQueue()
        ];
        for (let r = 0; r < i.length; r++) {
          let [l, n] = i[r];
          if (!n.done) {
            if (!n.deletable || n.deletable && __privateGet(this, _dt_instances, t_get).length) {
              let o = yield __privateMethod(this, _dt_instances, f_fn).call(this, r, i);
              We({
                index: r,
                newIndex: o,
                queueItems: i,
                cleanUp: s
              }), r = o;
            }
            s(l);
          }
        }
        if (!e) return this;
        if (this.statuses.completed = true, yield this.opts.afterComplete(this), !this.opts.loop) throw "";
        let a = this.opts.loopDelay;
        __privateMethod(this, _dt_instances, p_fn).call(this, () => __async(this, null, function* () {
          yield __privateMethod(this, _dt_instances, v_fn).call(this, a[0]), __privateMethod(this, _dt_instances, i_fn).call(this);
        }), a[1]);
      } catch (e2) {
      }
      return this;
    });
  }, d_fn = function(e) {
    return __async(this, null, function* () {
      this.cursorPosition = ht(e, this.cursorPosition, __privateGet(this, _dt_instances, t_get)), rt(this.element, __privateGet(this, _dt_instances, t_get), this.cursorPosition);
    });
  }, v_fn = function(e) {
    return __async(this, null, function* () {
      let s = __privateGet(this, _dt_instances, l_get);
      s && (yield __privateMethod(this, _dt_instances, d_fn).call(this, {
        value: s
      }));
      let i = __privateGet(this, _dt_instances, t_get).map((a) => [
        Symbol(),
        {
          func: __privateMethod(this, _dt_instances, n_fn).bind(this),
          delay: __privateMethod(this, _dt_instances, s_fn).call(this, 1),
          deletable: true,
          shouldPauseCursor: () => true
        }
      ]);
      for (let a = 0; a < i.length; a++) yield __privateMethod(this, _dt_instances, f_fn).call(this, a, i);
      this.queue.reset(), this.queue.set(0, {
        delay: e
      });
    });
  }, f_fn = function(e, s) {
    return Ye({
      index: e,
      queueItems: s,
      wait: __privateMethod(this, _dt_instances, p_fn).bind(this),
      cursor: this.cursor,
      cursorOptions: this.opts.cursor
    });
  }, p_fn = function(e, s, i = false) {
    return __async(this, null, function* () {
      this.statuses.frozen && (yield new Promise((a) => {
        this.unfreeze = () => {
          this.statuses.frozen = false, a();
        };
      })), i || (yield this.opts.beforeStep(this)), yield ct(e, s, this.timeouts), i || (yield this.opts.afterStep(this));
    });
  }, m_fn = function() {
    return __async(this, null, function* () {
      if (!__privateMethod(this, _dt_instances, u_fn).call(this) && this.cursor && this.element.appendChild(this.cursor), __privateGet(this, _dt_instances, g_get)) {
        ot(this.id, this.element), this.cursor.dataset.tiAnimationId = this.id;
        let { animation: e } = this.opts.cursor, { frames: s, options: i } = e;
        ue({
          frames: s,
          cursor: this.cursor,
          options: __spreadValues({
            duration: this.opts.cursorSpeed
          }, i)
        });
      }
    });
  }, u_fn = function() {
    return $(this.element);
  }, e_fn = function(e, s) {
    return this.queue.add(e), __privateMethod(this, _dt_instances, w_fn).call(this, s), this;
  }, w_fn = function(e = {}) {
    let s = e.delay;
    s && this.queue.add({
      delay: s
    });
  }, a_fn = function(e = {}) {
    return [
      {
        func: () => __privateMethod(this, _dt_instances, r_fn).call(this, e)
      },
      {
        func: () => __privateMethod(this, _dt_instances, r_fn).call(this, this.opts)
      }
    ];
  }, r_fn = function(e) {
    return __async(this, null, function* () {
      this.opts = M(this.opts, e);
    });
  }, __fn = function() {
    let e = this.opts.strings.filter((s) => !!s);
    e.forEach((s, i) => {
      if (this.type(s), i + 1 === e.length) return;
      let a = this.opts.breakLines ? [
        {
          func: () => __privateMethod(this, _dt_instances, h_fn).call(this, k("BR")),
          typeable: true
        }
      ] : A({
        func: __privateMethod(this, _dt_instances, n_fn).bind(this),
        delay: __privateMethod(this, _dt_instances, s_fn).call(this, 1)
      }, this.queue.getTypeable().length);
      __privateMethod(this, _dt_instances, y_fn).call(this, a);
    });
  }, _S = new WeakMap(), T_fn = function(e) {
    let s = this.element.innerHTML;
    return s ? (this.element.innerHTML = "", this.opts.startDelete ? (this.element.innerHTML = s, V(this.element), __privateMethod(this, _dt_instances, y_fn).call(this, A({
      func: __privateMethod(this, _dt_instances, n_fn).bind(this),
      delay: __privateMethod(this, _dt_instances, s_fn).call(this, 1),
      deletable: true
    }, __privateGet(this, _dt_instances, t_get).length)), e) : ut(s).concat(e)) : e;
  }, C_fn = function() {
    if (__privateGet(this, _dt_instances, o_get)) return null;
    let e = k("span");
    return e.className = S, __privateGet(this, _dt_instances, g_get) ? (e.innerHTML = re(this.opts.cursorChar).innerHTML, e) : (e.style.visibility = "hidden", e);
  }, y_fn = function(e) {
    let s = this.opts.nextStringDelay;
    this.queue.add([
      {
        delay: s[0]
      },
      ...e,
      {
        delay: s[1]
      }
    ]);
  }, h_fn = function(e) {
    tt(this.element, e);
  }, n_fn = function() {
    __privateGet(this, _dt_instances, t_get).length && (__privateGet(this, _dt_instances, o_get) ? this.element.value = this.element.value.slice(0, -1) : __privateMethod(this, _dt_instances, c_fn).call(this, __privateGet(this, _dt_instances, t_get)[this.cursorPosition]));
  }, c_fn = function(e) {
    at(e, this.element);
  }, s_fn = function(e = 0) {
    return Qe(this.opts)[e];
  }, l_get = function() {
    var _a2;
    return (_a2 = this.predictedCursorPosition) != null ? _a2 : this.cursorPosition;
  }, o_get = function() {
    return $(this.element);
  }, g_get = function() {
    return !!this.opts.cursor && !__privateGet(this, _dt_instances, o_get);
  }, t_get = function() {
    return Ke(this.element);
  }, _a);
  const ft = K({
    name: "TypeIt",
    props: {
      options: {
        type: Object,
        default: () => ({})
      }
    },
    setup(t, { slots: e, expose: s }) {
      function i(l) {
        throw new TypeError(l);
      }
      function a() {
        return navigator.language;
      }
      const r = v(null);
      return fe(() => {
        const l = r.value.querySelector(".type-it");
        if (!l) {
          const o = a() === "zh-CN" ? "\u8BF7\u786E\u4FDD\u6709\u4E14\u53EA\u6709\u4E00\u4E2A\u5177\u6709class\u5C5E\u6027\u4E3A 'type-it' \u7684\u5143\u7D20" : "Please make sure that there is only one element with a Class attribute with 'type-it'";
          i(o);
        }
        const n = new dt(l, t.options).go();
        s({
          typeIt: n
        });
      }), () => {
        var _a2, _b;
        return d("div", {
          ref: r
        }, [
          (_b = (_a2 = e.default) == null ? void 0 : _a2.call(e)) != null ? _b : d("span", {
            class: "type-it"
          }, null)
        ]);
      };
    }
  }), pt = ft, mt = "/static/png/bg-oEDCYcDF.png", yt = {
    xmlns: "http://www.w3.org/2000/svg",
    width: "32",
    height: "32",
    class: "icon",
    viewBox: "0 0 1024 1024"
  }, gt = y("path", {
    fill: "#386BF3",
    d: "M410.558.109c0 210.974-300.876 361.752-300.876 633.548 0 174.943 134.704 316.787 300.876 316.787s300.877-141.817 300.877-316.787C711.408 361.752 410.558 210.974 410.558.109"
  }, null, -1), bt = y("path", {
    fill: "#C3D2FB",
    d: "M613.469 73.665c0 211.055-300.877 361.914-300.877 633.547C312.592 882.156 447.296 1024 613.47 1024s300.876-141.817 300.876-316.788C914.29 435.58 613.469 284.72 613.469 73.665"
  }, null, -1), vt = y("path", {
    fill: "#303F5B",
    d: "M312.592 707.212c0-183.713 137.636-312.171 226.723-441.39 81.702 106.112 172.12 218.74 172.12 367.726A309.755 309.755 0 0 1 420.36 950.064a323.1 323.1 0 0 1-107.769-242.852z"
  }, null, -1), wt = [
    gt,
    bt,
    vt
  ];
  function _t(t, e) {
    return x(), F("svg", yt, [
      ...wt
    ]);
  }
  const St = {
    render: _t
  }, Tt = {
    xmlns: "http://www.w3.org/2000/svg",
    width: "500",
    height: "380",
    viewBox: "0 0 897.318 556.975"
  }, Ct = pe('<path fill="#f2f2f2" d="m217.339 502.047.998-22.434a72.46 72.46 0 0 1 33.795-8.555c-16.231 13.27-14.203 38.85-25.207 56.696a43.58 43.58 0 0 1-31.96 20.14l-13.583 8.317a73.03 73.03 0 0 1 15.393-59.18 70.5 70.5 0 0 1 12.965-12.045c3.253 8.578 7.599 17.06 7.599 17.06"></path><path fill="#cacaca" d="M796.921 36.552H164.598a1.016 1.016 0 0 1 0-2.03h632.324a1.016 1.016 0 0 1 0 2.03"></path><ellipse cx="186.953" cy="11.169" fill="#3f3d56" rx="10.925" ry="11.169"></ellipse><ellipse cx="224.695" cy="11.169" fill="#3f3d56" rx="10.925" ry="11.169"></ellipse><ellipse cx="262.437" cy="11.169" fill="#3f3d56" rx="10.925" ry="11.169"></ellipse><path fill="#3f3d56" d="M774.304 2.768h-26.81a2.03 2.03 0 0 0 0 4.06h26.81a2.03 2.03 0 0 0 0-4.06m0 7.62h-26.81a2.03 2.03 0 0 0 0 4.06h26.81a2.03 2.03 0 0 0 0-4.06m0 7.61h-26.81a2.03 2.03 0 0 0 0 4.06h26.81a2.03 2.03 0 0 0 0-4.06m-117.591 98.143h-434.01a8.07 8.07 0 0 0-8.07 8.06v204.87a8.08 8.08 0 0 0 8.07 8.07h434.01a8.077 8.077 0 0 0 8.06-8.07v-204.87a8.07 8.07 0 0 0-8.06-8.06"></path><path fill="#589ff8" d="M542.073 214.842a8.07 8.07 0 0 0-8.06 8.06v57.87a8.077 8.077 0 0 0 8.06 8.07h122.7v-74Z"></path><path fill="#589ff8" d="M871.088 288.837h-329.01a8.076 8.076 0 0 1-8.067-8.066v-57.868a8.075 8.075 0 0 1 8.067-8.066h329.01a8.075 8.075 0 0 1 8.066 8.066v57.868a8.076 8.076 0 0 1-8.066 8.066" opacity=".5"></path><circle cx="586.571" cy="255.537" r="13.089" fill="#fff"></circle><path fill="#fff" d="M860.894 251.734H624.38a3.898 3.898 0 1 1 0-7.796h236.514a3.898 3.898 0 1 1 0 7.796m-89.831 15.401H624.38a3.898 3.898 0 1 1 0-7.795h146.683a3.898 3.898 0 0 1 0 7.795"></path><path fill="#ffb6b6" d="m151.406 545.537 11.328-.001 5.389-43.693h-16.719z"></path><path fill="#2f2e41" d="M148.517 541.838h3.188l12.449-5.062 6.671 5.061h.001a14.22 14.22 0 0 1 14.217 14.217v.462l-36.526.001Z"></path><path fill="#ffb6b6" d="m49.051 530.809 10.139 5.053 24.314-36.701-14.963-7.458z"></path><path fill="#2f2e41" d="m48.115 526.21 2.854 1.422 13.4 1.022 3.712 7.507h.001a14.22 14.22 0 0 1 6.382 19.066l-.206.413-32.69-16.292Zm108.31-179.114-72.026 1.88 1.253 35.073s-1.253 9.395 1.252 11.9 3.758 2.505 2.506 6.89-4.491 46.273-4.491 46.273-29.562 52.27-28.31 53.522 2.506 0 1.253 3.132-2.505 1.879-1.252 3.132a46 46 0 0 1 3.131 3.757h20.416s1.142-6.263 1.142-6.889 1.252-4.384 1.252-5.01 35.67-38.418 35.67-38.418l7.515-62.631 18.163 61.378s0 53.863 1.253 55.116 1.252.626.626 3.132-3.132 1.878-1.253 3.757 2.505-1.252 1.88 1.88l-.627 3.13 24.062.27s2.506-5.28 1.253-7.159-1.178-1.366.35-4.44 2.155-3.702 1.529-4.328-.626-3.958-.626-3.958-9.031-123.183-9.031-125.062a6.25 6.25 0 0 1 .52-2.818v-2.55l-2.4-9.038Z"></path><path fill="#589ff8" d="M869.68 238.348a27.638 27.638 0 1 1 27.638-27.638 27.64 27.64 0 0 1-27.638 27.638"></path><path fill="#fff" d="M880.586 207.984h-8.18v-8.18a2.726 2.726 0 0 0-5.452 0v8.18h-8.179a2.726 2.726 0 1 0 0 5.452h8.18v8.18a2.726 2.726 0 0 0 5.452 0v-8.18h8.179a2.726 2.726 0 1 0 0-5.452"></path><path fill="#589ff8" d="M447.883 289.212h-105.01a8.08 8.08 0 0 0-8.07 8.07v39.86h121.14v-39.86a8.077 8.077 0 0 0-8.06-8.07"></path><path fill="#589ff8" d="M447.88 401.212H342.87a8.076 8.076 0 0 1-8.067-8.067v-95.867a8.075 8.075 0 0 1 8.067-8.067h105.01a8.075 8.075 0 0 1 8.066 8.067v95.867a8.076 8.076 0 0 1-8.066 8.067" opacity=".5"></path><circle cx="373.808" cy="321.563" r="13.089" fill="#fff"></circle><path fill="#fff" d="M426.131 354.547h-61.514a3.898 3.898 0 1 1 0-7.795h61.514a3.898 3.898 0 1 1 0 7.795M394.3 369.95h-29.683a3.898 3.898 0 0 1 0-7.797H394.3a3.898 3.898 0 0 1 0 7.796"></path><path fill="#589ff8" d="M340.68 429.348a27.638 27.638 0 1 1 27.638-27.638 27.64 27.64 0 0 1-27.638 27.638"></path><path fill="#fff" d="M351.586 398.984h-8.18v-8.18a2.726 2.726 0 1 0-5.452 0v8.18h-8.179a2.726 2.726 0 1 0 0 5.452h8.18v8.18a2.726 2.726 0 1 0 5.452 0v-8.18h8.179a2.726 2.726 0 1 0 0-5.452"></path><path fill="#589ff8" d="M327.887 228.266h-105.01a8.076 8.076 0 0 1-8.067-8.066v-95.867a8.075 8.075 0 0 1 8.067-8.067h105.01a8.075 8.075 0 0 1 8.066 8.067V220.2a8.076 8.076 0 0 1-8.066 8.066"></path><circle cx="253.816" cy="156.618" r="13.089" fill="#589ff8"></circle><path fill="#589ff8" d="M306.139 185.602h-61.514a3.898 3.898 0 1 1 0-7.795h61.514a3.898 3.898 0 1 1 0 7.795m-31.831 15.402h-29.683a3.898 3.898 0 1 1 0-7.796h29.683a3.898 3.898 0 1 1 0 7.796"></path><path fill="#589ff8" d="M327.887 228.266h-105.01a8.076 8.076 0 0 1-8.067-8.066v-95.867a8.075 8.075 0 0 1 8.067-8.067h105.01a8.075 8.075 0 0 1 8.066 8.067V220.2a8.076 8.076 0 0 1-8.066 8.066" opacity=".5"></path><circle cx="253.816" cy="156.618" r="13.089" fill="#fff"></circle><path fill="#fff" d="M306.139 185.602h-61.514a3.898 3.898 0 1 1 0-7.795h61.514a3.898 3.898 0 1 1 0 7.795m-31.831 15.402h-29.683a3.898 3.898 0 1 1 0-7.796h29.683a3.898 3.898 0 1 1 0 7.796"></path><circle cx="225.043" cy="115.951" r="21" fill="#ff6584"></circle><path fill="#ccc" d="M282.67 555.785a1.186 1.186 0 0 1-1.19 1.19H1.19a1.19 1.19 0 0 1 0-2.38h280.29a1.187 1.187 0 0 1 1.19 1.19"></path><path fill="#ffb6b6" d="M220.555 171.576a9.77 9.77 0 0 1-5.759 12.435 9.6 9.6 0 0 1-1.635.451l-5.547 33.96-13.01-12.013 7.262-30.407a9.806 9.806 0 0 1 8.59-10.76 9.55 9.55 0 0 1 10.099 6.334"></path><path fill="#3f3d56" d="M124.54 248.524s10.098-13.341 46.74-12.976l20.797-7.556 4.753-43.57 16.636 3.96-2.377 53.87-35.648 20.596-46.739 9.506Z"></path><circle cx="119.175" cy="198.983" r="21.747" fill="#ffb6b6" data-name="ab6171fa-7d69-4734-b81c-8dff60f9761b"></circle><path fill="#3f3d56" d="M82.367 363.878a.4.4 0 0 1-.114-.016c-.401-.112-.719-.2.73-12.73l1.564-9.903-1.526-8.744-2.568-2.568 4.127-4.127 3.463-9.838-5.993-8.88-6.875-36.317a28.97 28.97 0 0 1 15.91-31.478l7.958-2.325 2.896-5.31a9.52 9.52 0 0 1 8.286-4.962l14.573-.11a9.52 9.52 0 0 1 7.617 3.716l5.084 6.609 21.082 7.161-3.495 75.322a5.233 5.233 0 0 1 .359 7.695c-.22.221-.393.401-.5.52-.356.505.31 4.275 1.134 7.475l1.056 4.902a3.013 3.013 0 0 0-.548 4.398l1.347 1.59a7.6 7.6 0 0 1-6.508 8.536c-19.267 2.622-68.958 9.384-69.059 9.384"></path><path fill="#2f2e41" d="M113.612 219.665q-.14-.307-.278-.615c.036 0 .07.006.106.007Zm-16.789-41.441a6.05 6.05 0 0 1 3.792-1.64c1.406.046 2.832 1.316 2.54 2.693a22.35 22.35 0 0 1 26.896-10.085c3.495 1.233 6.922 3.7 7.725 7.318a6.6 6.6 0 0 0 .83 2.702 3.08 3.08 0 0 0 3.283.832l.034-.01a1.028 1.028 0 0 1 1.242 1.45l-.989 1.844a7.9 7.9 0 0 0 3.776-.08 1.027 1.027 0 0 1 1.09 1.598 17.9 17.9 0 0 1-14.269 7.334c-3.951-.024-7.943-1.386-11.789-.477a10.24 10.24 0 0 0-6.887 14.375c-1.182-1.292-3.466-.986-4.674.28a6.4 6.4 0 0 0-1.4 4.906 22.8 22.8 0 0 0 2.337 7.638 22.836 22.836 0 0 1-13.537-40.678"></path><path fill="#ffb6b6" d="M90.84 395.068a9.77 9.77 0 0 1-2.303-13.509 9.6 9.6 0 0 1 1.092-1.298l-14.675-31.123 17.527 2.525 11.249 29.167a9.806 9.806 0 0 1-.98 13.733 9.55 9.55 0 0 1-11.91.505"></path><path fill="#3f3d56" d="m86.395 378.074-23.352-52.483-.234-41.452 7.361-22.39a23.925 23.925 0 0 1 30.828-15.04l.162.058.068.158c.272.635 6.446 15.907-11.867 47.323l-3.686 21.496 12.933 49.274Z"></path>', 37), Et = [
    Ct
  ];
  function It(t, e) {
    return x(), F("svg", Tt, [
      ...Et
    ]);
  }
  let Mt, xt, Pt, Nt, Dt, Lt, At, kt, Rt, $t, qt;
  Mt = {
    render: It
  };
  xt = (t) => (Me("data-v-a8b73268"), t = t(), xe(), t);
  Pt = {
    class: "select-none"
  };
  Nt = [
    "src"
  ];
  Dt = xt(() => y("div", {
    class: "flex-c absolute right-5 top-3"
  }, null, -1));
  Lt = {
    class: "login-container"
  };
  At = {
    class: "img"
  };
  kt = {
    class: "login-box"
  };
  Rt = {
    class: "login-form"
  };
  $t = {
    class: "outline-none"
  };
  qt = K({
    name: "Login",
    __name: "index",
    setup(t) {
      v("");
      const e = v(""), s = v(7), i = me(), a = v(false), r = v(false), l = v(false), n = v(), o = ye(() => I().currentPage), { t: f } = ge(), { initStorage: T } = $e();
      T();
      const { dataTheme: w, overallStyle: c, dataThemeChange: u } = qe();
      u(c.value);
      const { title: m, getDropdownItemStyle: U, getDropdownItemClass: Bt } = ke();
      Re();
      const _ = be({
        username: "",
        password: "",
        code: "",
        uuid: ""
      }), Q = (p) => __async(this, null, function* () {
        p && (yield p.validate((b) => {
          b && (a.value = true, I().loginByUsername({
            username: _.username,
            password: _.password,
            uuid: "",
            code: ""
          }).then((P) => {
            if (P.status == 200) return Pe().then(() => {
              l.value = true, i.push(Ne(true).path).then(() => {
                O(f("login.pureLoginSuccess"), {
                  type: "success"
                });
              }).finally(() => l.value = false);
            });
            O(f("login.pureLoginFail"), {
              type: "error"
            });
          }).catch(() => {
          }).finally(() => a.value = false));
        }));
      }), he = De((p) => Q(p), 1e3, true);
      return ve(document, "keypress", ({ code: p }) => {
        [
          "Enter",
          "NumpadEnter"
        ].includes(p) && !l.value && !a.value && he(n.value);
      }), B(e, (p) => {
        I().SET_VERIFYCODE(p);
      }), B(r, (p) => {
        I().SET_ISREMEMBERED(p);
      }), B(s, (p) => {
        I().SET_LOGINDAY(p);
      }), (p, b) => {
        const P = L("el-input"), q = L("el-form-item"), ce = L("el-button"), de = L("el-form");
        return x(), F("div", Pt, [
          y("img", {
            src: h(mt),
            class: "wave",
            alt: ""
          }, null, 8, Nt),
          Dt,
          y("div", Lt, [
            y("div", At, [
              (x(), Z(we(_e(h(Mt)))))
            ]),
            y("div", kt, [
              y("div", Rt, [
                d(h(St), {
                  class: "avatar"
                }),
                d(h(D), null, {
                  default: g(() => [
                    y("h2", $t, [
                      d(h(pt), {
                        options: {
                          strings: [
                            h(m)
                          ],
                          cursor: false,
                          speed: 100
                        }
                      }, null, 8, [
                        "options"
                      ])
                    ])
                  ]),
                  _: 1
                }),
                o.value === 0 ? (x(), Z(de, {
                  key: 0,
                  ref_key: "ruleFormRef",
                  ref: n,
                  model: _,
                  rules: h(Ae),
                  size: "large"
                }, {
                  default: g(() => [
                    d(h(D), {
                      delay: 100
                    }, {
                      default: g(() => [
                        d(q, {
                          rules: [
                            {
                              required: true,
                              message: h(Te)(h(Ce)("login.pureUsernameReg")),
                              trigger: "blur"
                            }
                          ],
                          prop: "username"
                        }, {
                          default: g(() => [
                            d(P, {
                              modelValue: _.username,
                              "onUpdate:modelValue": b[0] || (b[0] = (N) => _.username = N),
                              clearable: "",
                              placeholder: h(f)("login.pureUsername"),
                              "prefix-icon": h(W)(h(Fe))
                            }, null, 8, [
                              "modelValue",
                              "placeholder",
                              "prefix-icon"
                            ])
                          ]),
                          _: 1
                        }, 8, [
                          "rules"
                        ])
                      ]),
                      _: 1
                    }),
                    d(h(D), {
                      delay: 150
                    }, {
                      default: g(() => [
                        d(q, {
                          prop: "password"
                        }, {
                          default: g(() => [
                            d(P, {
                              modelValue: _.password,
                              "onUpdate:modelValue": b[1] || (b[1] = (N) => _.password = N),
                              clearable: "",
                              "show-password": "",
                              placeholder: h(f)("login.purePassword"),
                              "prefix-icon": h(W)(h(Be))
                            }, null, 8, [
                              "modelValue",
                              "placeholder",
                              "prefix-icon"
                            ])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    d(h(D), {
                      delay: 250
                    }, {
                      default: g(() => [
                        d(q, null, {
                          default: g(() => [
                            d(ce, {
                              class: "w-full mt-4",
                              size: "default",
                              type: "primary",
                              loading: a.value,
                              disabled: l.value,
                              onClick: b[2] || (b[2] = (N) => Q(n.value))
                            }, {
                              default: g(() => [
                                Ee(Ie(h(f)("login.pureLogin")), 1)
                              ]),
                              _: 1
                            }, 8, [
                              "loading",
                              "disabled"
                            ])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, [
                  "model",
                  "rules"
                ])) : Se("", true)
              ])
            ])
          ])
        ]);
      };
    }
  });
  Yt = Le(qt, [
    [
      "__scopeId",
      "data-v-a8b73268"
    ]
  ]);
}));
export {
  __tla,
  Yt as default
};
