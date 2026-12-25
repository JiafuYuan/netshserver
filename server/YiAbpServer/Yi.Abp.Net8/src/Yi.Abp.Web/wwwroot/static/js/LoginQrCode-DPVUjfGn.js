var __defProp = Object.defineProperty;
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
import { M as ht, __tla as __tla_0 } from "./motion-C_Ci1RyN.js";
import { d as Jt, q as Ot, v as Lt, J as me, b as I, w as pe, j as we, e as P, r as vt, Q as Yt, Y as be, aa as ve, aN as jt, aH as Ce, a6 as Ee, o as Te, c as Be, i as W, f as Ae, U as Dt, ay as Se, g as Ne, __tla as __tla_1 } from "./index-DwPguoBM.js";
import { d as Pe } from "./refresh-right-Du3ZsAuC.js";
let Xn;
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
  function kt(t) {
    return Object.prototype.toString.call(t) === "[object Object]";
  }
  function Ie(t) {
    var e, o;
    return kt(t) === false ? false : (e = t.constructor, e === void 0 ? true : (o = e.prototype, !(kt(o) === false || o.hasOwnProperty("isPrototypeOf") === false)));
  }
  function X() {
    return X = Object.assign ? Object.assign.bind() : function(t) {
      for (var e = 1; e < arguments.length; e++) {
        var o = arguments[e];
        for (var n in o) Object.prototype.hasOwnProperty.call(o, n) && (t[n] = o[n]);
      }
      return t;
    }, X.apply(this, arguments);
  }
  function Kt(t, e) {
    if (t == null) return {};
    var o = {};
    for (var n in t) if (Object.prototype.hasOwnProperty.call(t, n)) {
      if (e.indexOf(n) >= 0) continue;
      o[n] = t[n];
    }
    return o;
  }
  const _e = {
    silent: false,
    logLevel: "warn"
  }, Me = [
    "validator"
  ], qt = Object.prototype, Qt = qt.toString, Re = qt.hasOwnProperty, Gt = /^\s*function (\w+)/;
  function Ut(t) {
    var e;
    const o = (e = t == null ? void 0 : t.type) !== null && e !== void 0 ? e : t;
    if (o) {
      const n = o.toString().match(Gt);
      return n ? n[1] : "";
    }
    return "";
  }
  const U = Ie;
  function Oe() {
  }
  let A = Oe;
  const V = (t, e) => Re.call(t, e), Le = Number.isInteger || function(t) {
    return typeof t == "number" && isFinite(t) && Math.floor(t) === t;
  }, z = Array.isArray || function(t) {
    return Qt.call(t) === "[object Array]";
  }, H = (t) => Qt.call(t) === "[object Function]", st = (t, e) => U(t) && V(t, "_vueTypes_name") && (!e || t._vueTypes_name === e), Wt = (t) => U(t) && (V(t, "type") || [
    "_vueTypes_name",
    "validator",
    "default",
    "required"
  ].some((e) => V(t, e)));
  function At(t, e) {
    return Object.defineProperty(t.bind(e), "__original", {
      value: t
    });
  }
  function F(t, e, o = false) {
    let n, r = true, i = "";
    n = U(t) ? t : {
      type: t
    };
    const s = st(n) ? n._vueTypes_name + " - " : "";
    if (Wt(n) && n.type !== null) {
      if (n.type === void 0 || n.type === true || !n.required && e == null) return r;
      z(n.type) ? (r = n.type.some((u) => F(u, e, true) === true), i = n.type.map((u) => Ut(u)).join(" or ")) : (i = Ut(n), r = i === "Array" ? z(e) : i === "Object" ? U(e) : i === "String" || i === "Number" || i === "Boolean" || i === "Function" ? function(u) {
        if (u == null) return "";
        const a = u.constructor.toString().match(Gt);
        return a ? a[1].replace(/^Async/, "") : "";
      }(e) === i : e instanceof n.type);
    }
    if (!r) {
      const u = `${s}value "${e}" should be of type "${i}"`;
      return o === false ? (A(u), false) : u;
    }
    if (V(n, "validator") && H(n.validator)) {
      const u = A, a = [];
      if (A = (l) => {
        a.push(l);
      }, r = n.validator(e), A = u, !r) {
        const l = (a.length > 1 ? "* " : "") + a.join(`
* `);
        return a.length = 0, o === false ? (A(l), r) : l;
      }
    }
    return r;
  }
  function M(t, e) {
    const o = Object.defineProperties(e, {
      _vueTypes_name: {
        value: t,
        writable: true
      },
      isRequired: {
        get() {
          return this.required = true, this;
        }
      },
      def: {
        value(r) {
          return r === void 0 ? this.type === Boolean || Array.isArray(this.type) && this.type.includes(Boolean) ? void (this.default = void 0) : (V(this, "default") && delete this.default, this) : H(r) || F(this, r, true) === true ? (this.default = z(r) ? () => [
            ...r
          ] : U(r) ? () => Object.assign({}, r) : r, this) : (A(`${this._vueTypes_name} - invalid default value: "${r}"`), this);
        }
      }
    }), { validator: n } = o;
    return H(n) && (o.validator = At(n, o)), o;
  }
  function O(t, e) {
    const o = M(t, e);
    return Object.defineProperty(o, "validate", {
      value(n) {
        return H(this.validator) && A(`${this._vueTypes_name} - calling .validate() will overwrite the current custom validator function. Validator info:
${JSON.stringify(this)}`), this.validator = At(n, this), this;
      }
    });
  }
  function Ft(t, e, o) {
    const n = function(a) {
      const l = {};
      return Object.getOwnPropertyNames(a).forEach((c) => {
        l[c] = Object.getOwnPropertyDescriptor(a, c);
      }), Object.defineProperties({}, l);
    }(e);
    if (n._vueTypes_name = t, !U(o)) return n;
    const { validator: r } = o, i = Kt(o, Me);
    if (H(r)) {
      let { validator: a } = n;
      a && (a = (u = (s = a).__original) !== null && u !== void 0 ? u : s), n.validator = At(a ? function(l) {
        return a.call(this, l) && r.call(this, l);
      } : r, n);
    }
    var s, u;
    return Object.assign(n, i);
  }
  function lt(t) {
    return t.replace(/^(?!\s*$)/gm, "  ");
  }
  const je = () => O("any", {}), De = () => O("function", {
    type: Function
  }), $t = () => O("boolean", {
    type: Boolean
  }), ke = () => O("string", {
    type: String
  }), Ue = () => O("number", {
    type: Number
  }), Fe = () => O("array", {
    type: Array
  }), $e = () => O("object", {
    type: Object
  }), Ve = () => M("integer", {
    type: Number,
    validator(t) {
      const e = Le(t);
      return e === false && A(`integer - "${t}" is not an integer`), e;
    }
  }), ze = () => M("symbol", {
    validator(t) {
      const e = typeof t == "symbol";
      return e === false && A(`symbol - invalid value "${t}"`), e;
    }
  }), He = () => Object.defineProperty({
    type: null,
    validator(t) {
      const e = t === null;
      return e === false && A("nullable - value should be null"), e;
    }
  }, "_vueTypes_name", {
    value: "nullable"
  });
  function Je(t, e = "custom validation failed") {
    if (typeof t != "function") throw new TypeError("[VueTypes error]: You must provide a function as argument");
    return M(t.name || "<<anonymous function>>", {
      type: null,
      validator(o) {
        const n = t(o);
        return n || A(`${this._vueTypes_name} - ${e}`), n;
      }
    });
  }
  function Ye(t) {
    if (!z(t)) throw new TypeError("[VueTypes error]: You must provide an array as argument.");
    const e = `oneOf - value should be one of "${t.map((n) => typeof n == "symbol" ? n.toString() : n).join('", "')}".`, o = {
      validator(n) {
        const r = t.indexOf(n) !== -1;
        return r || A(e), r;
      }
    };
    if (t.indexOf(null) === -1) {
      const n = t.reduce((r, i) => {
        if (i != null) {
          const s = i.constructor;
          r.indexOf(s) === -1 && r.push(s);
        }
        return r;
      }, []);
      n.length > 0 && (o.type = n);
    }
    return M("oneOf", o);
  }
  function Ke(t) {
    if (!z(t)) throw new TypeError("[VueTypes error]: You must provide an array as argument");
    let e = false, o = false, n = [];
    for (let i = 0; i < t.length; i += 1) {
      const s = t[i];
      if (Wt(s)) {
        if (H(s.validator) && (e = true), st(s, "oneOf") && s.type) {
          n = n.concat(s.type);
          continue;
        }
        if (st(s, "nullable")) {
          o = true;
          continue;
        }
        if (s.type === true || !s.type) {
          A('oneOfType - invalid usage of "true" and "null" as types.');
          continue;
        }
        n = n.concat(s.type);
      } else n.push(s);
    }
    n = n.filter((i, s) => n.indexOf(i) === s);
    const r = o === false && n.length > 0 ? n : null;
    return M("oneOfType", e ? {
      type: r,
      validator(i) {
        const s = [], u = t.some((a) => {
          const l = F(a, i, true);
          return typeof l == "string" && s.push(l), l === true;
        });
        return u || A(`oneOfType - provided value does not match any of the ${s.length} passed-in validators:
${lt(s.join(`
`))}`), u;
      }
    } : {
      type: r
    });
  }
  function qe(t) {
    return M("arrayOf", {
      type: Array,
      validator(e) {
        let o = "";
        const n = e.every((r) => (o = F(t, r, true), o === true));
        return n || A(`arrayOf - value validation error:
${lt(o)}`), n;
      }
    });
  }
  function Qe(t) {
    return M("instanceOf", {
      type: t
    });
  }
  function Ge(t) {
    return M("objectOf", {
      type: Object,
      validator(e) {
        let o = "";
        const n = Object.keys(e).every((r) => (o = F(t, e[r], true), o === true));
        return n || A(`objectOf - value validation error:
${lt(o)}`), n;
      }
    });
  }
  function We(t) {
    const e = Object.keys(t), o = e.filter((r) => {
      var i;
      return !((i = t[r]) === null || i === void 0 || !i.required);
    }), n = M("shape", {
      type: Object,
      validator(r) {
        if (!U(r)) return false;
        const i = Object.keys(r);
        if (o.length > 0 && o.some((s) => i.indexOf(s) === -1)) {
          const s = o.filter((u) => i.indexOf(u) === -1);
          return A(s.length === 1 ? `shape - required property "${s[0]}" is not defined.` : `shape - required properties "${s.join('", "')}" are not defined.`), false;
        }
        return i.every((s) => {
          if (e.indexOf(s) === -1) return this._vueTypes_isLoose === true || (A(`shape - shape definition does not include a "${s}" property. Allowed keys: "${e.join('", "')}".`), false);
          const u = F(t[s], r[s], true);
          return typeof u == "string" && A(`shape - "${s}" property validation error:
 ${lt(u)}`), u === true;
        });
      }
    });
    return Object.defineProperty(n, "_vueTypes_isLoose", {
      writable: true,
      value: false
    }), Object.defineProperty(n, "loose", {
      get() {
        return this._vueTypes_isLoose = true, this;
      }
    }), n;
  }
  const Xe = [
    "name",
    "validate",
    "getter"
  ], Ze = ((t) => ((t = class {
    static get any() {
      return je();
    }
    static get func() {
      return De().def(this.defaults.func);
    }
    static get bool() {
      return this.defaults.bool === void 0 ? $t() : $t().def(this.defaults.bool);
    }
    static get string() {
      return ke().def(this.defaults.string);
    }
    static get number() {
      return Ue().def(this.defaults.number);
    }
    static get array() {
      return Fe().def(this.defaults.array);
    }
    static get object() {
      return $e().def(this.defaults.object);
    }
    static get integer() {
      return Ve().def(this.defaults.integer);
    }
    static get symbol() {
      return ze();
    }
    static get nullable() {
      return He();
    }
    static extend(e) {
      if (A("VueTypes.extend is deprecated. Use the ES6+ method instead. See https://dwightjack.github.io/vue-types/advanced/extending-vue-types.html#extending-namespaced-validators-in-es6 for details."), z(e)) return e.forEach((a) => this.extend(a)), this;
      const { name: o, validate: n = false, getter: r = false } = e, i = Kt(e, Xe);
      if (V(this, o)) throw new TypeError(`[VueTypes error]: Type "${o}" already defined`);
      const { type: s } = i;
      if (st(s)) return delete i.type, Object.defineProperty(this, o, r ? {
        get: () => Ft(o, s, i)
      } : {
        value(...a) {
          const l = Ft(o, s, i);
          return l.validator && (l.validator = l.validator.bind(l, ...a)), l;
        }
      });
      let u;
      return u = r ? {
        get() {
          const a = Object.assign({}, i);
          return n ? O(o, a) : M(o, a);
        },
        enumerable: true
      } : {
        value(...a) {
          const l = Object.assign({}, i);
          let c;
          return c = n ? O(o, l) : M(o, l), l.validator && (c.validator = l.validator.bind(c, ...a)), c;
        },
        enumerable: true
      }, Object.defineProperty(this, o, u);
    }
  }).defaults = {}, t.sensibleDefaults = void 0, t.config = _e, t.custom = Je, t.oneOf = Ye, t.instanceOf = Qe, t.oneOfType = Ke, t.arrayOf = qe, t.objectOf = Ge, t.shape = We, t.utils = {
    validate: (e, o) => F(o, e, true) === true,
    toType: (e, o, n = false) => n ? O(e, o) : M(e, o)
  }, t))();
  function Xt(t = {
    func: () => {
    },
    bool: true,
    string: "",
    number: 0,
    array: () => [],
    object: () => ({}),
    integer: 0
  }) {
    var e;
    return (e = class extends Ze {
      static get sensibleDefaults() {
        return X({}, this.defaults);
      }
      static set sensibleDefaults(o) {
        this.defaults = o !== false ? X({}, o !== true ? o : t) : {};
      }
    }).defaults = X({}, t), e;
  }
  class Wn extends Xt() {
  }
  const xe = Xt({
    func: void 0,
    bool: void 0,
    string: void 0,
    number: void 0,
    object: void 0,
    integer: void 0
  });
  class rt extends xe {
    static get style() {
      return O("style", {
        type: [
          String,
          Object
        ]
      });
    }
    static get VNodeChild() {
      return O("VNodeChild", {
        type: void 0
      });
    }
  }
  var tt = {}, tn = function() {
    return typeof Promise == "function" && Promise.prototype && Promise.prototype.then;
  }, Zt = {}, R = {};
  let St;
  const en = [
    0,
    26,
    44,
    70,
    100,
    134,
    172,
    196,
    242,
    292,
    346,
    404,
    466,
    532,
    581,
    655,
    733,
    815,
    901,
    991,
    1085,
    1156,
    1258,
    1364,
    1474,
    1588,
    1706,
    1828,
    1921,
    2051,
    2185,
    2323,
    2465,
    2611,
    2761,
    2876,
    3034,
    3196,
    3362,
    3532,
    3706
  ];
  R.getSymbolSize = function(e) {
    if (!e) throw new Error('"version" cannot be null or undefined');
    if (e < 1 || e > 40) throw new Error('"version" should be in range from 1 to 40');
    return e * 4 + 17;
  };
  R.getSymbolTotalCodewords = function(e) {
    return en[e];
  };
  R.getBCHDigit = function(t) {
    let e = 0;
    for (; t !== 0; ) e++, t >>>= 1;
    return e;
  };
  R.setToSJISFunction = function(e) {
    if (typeof e != "function") throw new Error('"toSJISFunc" is not a valid function.');
    St = e;
  };
  R.isKanjiModeEnabled = function() {
    return typeof St < "u";
  };
  R.toSJIS = function(e) {
    return St(e);
  };
  var ct = {};
  (function(t) {
    t.L = {
      bit: 1
    }, t.M = {
      bit: 0
    }, t.Q = {
      bit: 3
    }, t.H = {
      bit: 2
    };
    function e(o) {
      if (typeof o != "string") throw new Error("Param is not a string");
      switch (o.toLowerCase()) {
        case "l":
        case "low":
          return t.L;
        case "m":
        case "medium":
          return t.M;
        case "q":
        case "quartile":
          return t.Q;
        case "h":
        case "high":
          return t.H;
        default:
          throw new Error("Unknown EC Level: " + o);
      }
    }
    t.isValid = function(n) {
      return n && typeof n.bit < "u" && n.bit >= 0 && n.bit < 4;
    }, t.from = function(n, r) {
      if (t.isValid(n)) return n;
      try {
        return e(n);
      } catch (e2) {
        return r;
      }
    };
  })(ct);
  function xt() {
    this.buffer = [], this.length = 0;
  }
  xt.prototype = {
    get: function(t) {
      const e = Math.floor(t / 8);
      return (this.buffer[e] >>> 7 - t % 8 & 1) === 1;
    },
    put: function(t, e) {
      for (let o = 0; o < e; o++) this.putBit((t >>> e - o - 1 & 1) === 1);
    },
    getLengthInBits: function() {
      return this.length;
    },
    putBit: function(t) {
      const e = Math.floor(this.length / 8);
      this.buffer.length <= e && this.buffer.push(0), t && (this.buffer[e] |= 128 >>> this.length % 8), this.length++;
    }
  };
  var nn = xt;
  function et(t) {
    if (!t || t < 1) throw new Error("BitMatrix size must be defined and greater than 0");
    this.size = t, this.data = new Uint8Array(t * t), this.reservedBit = new Uint8Array(t * t);
  }
  et.prototype.set = function(t, e, o, n) {
    const r = t * this.size + e;
    this.data[r] = o, n && (this.reservedBit[r] = true);
  };
  et.prototype.get = function(t, e) {
    return this.data[t * this.size + e];
  };
  et.prototype.xor = function(t, e, o) {
    this.data[t * this.size + e] ^= o;
  };
  et.prototype.isReserved = function(t, e) {
    return this.reservedBit[t * this.size + e];
  };
  var rn = et, te = {};
  (function(t) {
    const e = R.getSymbolSize;
    t.getRowColCoords = function(n) {
      if (n === 1) return [];
      const r = Math.floor(n / 7) + 2, i = e(n), s = i === 145 ? 26 : Math.ceil((i - 13) / (2 * r - 2)) * 2, u = [
        i - 7
      ];
      for (let a = 1; a < r - 1; a++) u[a] = u[a - 1] - s;
      return u.push(6), u.reverse();
    }, t.getPositions = function(n) {
      const r = [], i = t.getRowColCoords(n), s = i.length;
      for (let u = 0; u < s; u++) for (let a = 0; a < s; a++) u === 0 && a === 0 || u === 0 && a === s - 1 || u === s - 1 && a === 0 || r.push([
        i[u],
        i[a]
      ]);
      return r;
    };
  })(te);
  var ee = {};
  const on = R.getSymbolSize, Vt = 7;
  ee.getPositions = function(e) {
    const o = on(e);
    return [
      [
        0,
        0
      ],
      [
        o - Vt,
        0
      ],
      [
        0,
        o - Vt
      ]
    ];
  };
  var ne = {};
  (function(t) {
    t.Patterns = {
      PATTERN000: 0,
      PATTERN001: 1,
      PATTERN010: 2,
      PATTERN011: 3,
      PATTERN100: 4,
      PATTERN101: 5,
      PATTERN110: 6,
      PATTERN111: 7
    };
    const e = {
      N1: 3,
      N2: 3,
      N3: 40,
      N4: 10
    };
    t.isValid = function(r) {
      return r != null && r !== "" && !isNaN(r) && r >= 0 && r <= 7;
    }, t.from = function(r) {
      return t.isValid(r) ? parseInt(r, 10) : void 0;
    }, t.getPenaltyN1 = function(r) {
      const i = r.size;
      let s = 0, u = 0, a = 0, l = null, c = null;
      for (let C = 0; C < i; C++) {
        u = a = 0, l = c = null;
        for (let p = 0; p < i; p++) {
          let y = r.get(C, p);
          y === l ? u++ : (u >= 5 && (s += e.N1 + (u - 5)), l = y, u = 1), y = r.get(p, C), y === c ? a++ : (a >= 5 && (s += e.N1 + (a - 5)), c = y, a = 1);
        }
        u >= 5 && (s += e.N1 + (u - 5)), a >= 5 && (s += e.N1 + (a - 5));
      }
      return s;
    }, t.getPenaltyN2 = function(r) {
      const i = r.size;
      let s = 0;
      for (let u = 0; u < i - 1; u++) for (let a = 0; a < i - 1; a++) {
        const l = r.get(u, a) + r.get(u, a + 1) + r.get(u + 1, a) + r.get(u + 1, a + 1);
        (l === 4 || l === 0) && s++;
      }
      return s * e.N2;
    }, t.getPenaltyN3 = function(r) {
      const i = r.size;
      let s = 0, u = 0, a = 0;
      for (let l = 0; l < i; l++) {
        u = a = 0;
        for (let c = 0; c < i; c++) u = u << 1 & 2047 | r.get(l, c), c >= 10 && (u === 1488 || u === 93) && s++, a = a << 1 & 2047 | r.get(c, l), c >= 10 && (a === 1488 || a === 93) && s++;
      }
      return s * e.N3;
    }, t.getPenaltyN4 = function(r) {
      let i = 0;
      const s = r.data.length;
      for (let a = 0; a < s; a++) i += r.data[a];
      return Math.abs(Math.ceil(i * 100 / s / 5) - 10) * e.N4;
    };
    function o(n, r, i) {
      switch (n) {
        case t.Patterns.PATTERN000:
          return (r + i) % 2 === 0;
        case t.Patterns.PATTERN001:
          return r % 2 === 0;
        case t.Patterns.PATTERN010:
          return i % 3 === 0;
        case t.Patterns.PATTERN011:
          return (r + i) % 3 === 0;
        case t.Patterns.PATTERN100:
          return (Math.floor(r / 2) + Math.floor(i / 3)) % 2 === 0;
        case t.Patterns.PATTERN101:
          return r * i % 2 + r * i % 3 === 0;
        case t.Patterns.PATTERN110:
          return (r * i % 2 + r * i % 3) % 2 === 0;
        case t.Patterns.PATTERN111:
          return (r * i % 3 + (r + i) % 2) % 2 === 0;
        default:
          throw new Error("bad maskPattern:" + n);
      }
    }
    t.applyMask = function(r, i) {
      const s = i.size;
      for (let u = 0; u < s; u++) for (let a = 0; a < s; a++) i.isReserved(a, u) || i.xor(a, u, o(r, a, u));
    }, t.getBestMask = function(r, i) {
      const s = Object.keys(t.Patterns).length;
      let u = 0, a = 1 / 0;
      for (let l = 0; l < s; l++) {
        i(l), t.applyMask(l, r);
        const c = t.getPenaltyN1(r) + t.getPenaltyN2(r) + t.getPenaltyN3(r) + t.getPenaltyN4(r);
        t.applyMask(l, r), c < a && (a = c, u = l);
      }
      return u;
    };
  })(ne);
  var ft = {};
  const D = ct, ot = [
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    2,
    2,
    1,
    2,
    2,
    4,
    1,
    2,
    4,
    4,
    2,
    4,
    4,
    4,
    2,
    4,
    6,
    5,
    2,
    4,
    6,
    6,
    2,
    5,
    8,
    8,
    4,
    5,
    8,
    8,
    4,
    5,
    8,
    11,
    4,
    8,
    10,
    11,
    4,
    9,
    12,
    16,
    4,
    9,
    16,
    16,
    6,
    10,
    12,
    18,
    6,
    10,
    17,
    16,
    6,
    11,
    16,
    19,
    6,
    13,
    18,
    21,
    7,
    14,
    21,
    25,
    8,
    16,
    20,
    25,
    8,
    17,
    23,
    25,
    9,
    17,
    23,
    34,
    9,
    18,
    25,
    30,
    10,
    20,
    27,
    32,
    12,
    21,
    29,
    35,
    12,
    23,
    34,
    37,
    12,
    25,
    34,
    40,
    13,
    26,
    35,
    42,
    14,
    28,
    38,
    45,
    15,
    29,
    40,
    48,
    16,
    31,
    43,
    51,
    17,
    33,
    45,
    54,
    18,
    35,
    48,
    57,
    19,
    37,
    51,
    60,
    19,
    38,
    53,
    63,
    20,
    40,
    56,
    66,
    21,
    43,
    59,
    70,
    22,
    45,
    62,
    74,
    24,
    47,
    65,
    77,
    25,
    49,
    68,
    81
  ], it = [
    7,
    10,
    13,
    17,
    10,
    16,
    22,
    28,
    15,
    26,
    36,
    44,
    20,
    36,
    52,
    64,
    26,
    48,
    72,
    88,
    36,
    64,
    96,
    112,
    40,
    72,
    108,
    130,
    48,
    88,
    132,
    156,
    60,
    110,
    160,
    192,
    72,
    130,
    192,
    224,
    80,
    150,
    224,
    264,
    96,
    176,
    260,
    308,
    104,
    198,
    288,
    352,
    120,
    216,
    320,
    384,
    132,
    240,
    360,
    432,
    144,
    280,
    408,
    480,
    168,
    308,
    448,
    532,
    180,
    338,
    504,
    588,
    196,
    364,
    546,
    650,
    224,
    416,
    600,
    700,
    224,
    442,
    644,
    750,
    252,
    476,
    690,
    816,
    270,
    504,
    750,
    900,
    300,
    560,
    810,
    960,
    312,
    588,
    870,
    1050,
    336,
    644,
    952,
    1110,
    360,
    700,
    1020,
    1200,
    390,
    728,
    1050,
    1260,
    420,
    784,
    1140,
    1350,
    450,
    812,
    1200,
    1440,
    480,
    868,
    1290,
    1530,
    510,
    924,
    1350,
    1620,
    540,
    980,
    1440,
    1710,
    570,
    1036,
    1530,
    1800,
    570,
    1064,
    1590,
    1890,
    600,
    1120,
    1680,
    1980,
    630,
    1204,
    1770,
    2100,
    660,
    1260,
    1860,
    2220,
    720,
    1316,
    1950,
    2310,
    750,
    1372,
    2040,
    2430
  ];
  ft.getBlocksCount = function(e, o) {
    switch (o) {
      case D.L:
        return ot[(e - 1) * 4 + 0];
      case D.M:
        return ot[(e - 1) * 4 + 1];
      case D.Q:
        return ot[(e - 1) * 4 + 2];
      case D.H:
        return ot[(e - 1) * 4 + 3];
      default:
        return;
    }
  };
  ft.getTotalCodewordsCount = function(e, o) {
    switch (o) {
      case D.L:
        return it[(e - 1) * 4 + 0];
      case D.M:
        return it[(e - 1) * 4 + 1];
      case D.Q:
        return it[(e - 1) * 4 + 2];
      case D.H:
        return it[(e - 1) * 4 + 3];
      default:
        return;
    }
  };
  var re = {}, dt = {};
  const Z = new Uint8Array(512), at = new Uint8Array(256);
  (function() {
    let e = 1;
    for (let o = 0; o < 255; o++) Z[o] = e, at[e] = o, e <<= 1, e & 256 && (e ^= 285);
    for (let o = 255; o < 512; o++) Z[o] = Z[o - 255];
  })();
  dt.log = function(e) {
    if (e < 1) throw new Error("log(" + e + ")");
    return at[e];
  };
  dt.exp = function(e) {
    return Z[e];
  };
  dt.mul = function(e, o) {
    return e === 0 || o === 0 ? 0 : Z[at[e] + at[o]];
  };
  (function(t) {
    const e = dt;
    t.mul = function(n, r) {
      const i = new Uint8Array(n.length + r.length - 1);
      for (let s = 0; s < n.length; s++) for (let u = 0; u < r.length; u++) i[s + u] ^= e.mul(n[s], r[u]);
      return i;
    }, t.mod = function(n, r) {
      let i = new Uint8Array(n);
      for (; i.length - r.length >= 0; ) {
        const s = i[0];
        for (let a = 0; a < r.length; a++) i[a] ^= e.mul(r[a], s);
        let u = 0;
        for (; u < i.length && i[u] === 0; ) u++;
        i = i.slice(u);
      }
      return i;
    }, t.generateECPolynomial = function(n) {
      let r = new Uint8Array([
        1
      ]);
      for (let i = 0; i < n; i++) r = t.mul(r, new Uint8Array([
        1,
        e.exp(i)
      ]));
      return r;
    };
  })(re);
  const oe = re;
  function Nt(t) {
    this.genPoly = void 0, this.degree = t, this.degree && this.initialize(this.degree);
  }
  Nt.prototype.initialize = function(e) {
    this.degree = e, this.genPoly = oe.generateECPolynomial(this.degree);
  };
  Nt.prototype.encode = function(e) {
    if (!this.genPoly) throw new Error("Encoder not initialized");
    const o = new Uint8Array(e.length + this.degree);
    o.set(e);
    const n = oe.mod(o, this.genPoly), r = this.degree - n.length;
    if (r > 0) {
      const i = new Uint8Array(this.degree);
      return i.set(n, r), i;
    }
    return n;
  };
  var sn = Nt, ie = {}, k = {}, Pt = {};
  Pt.isValid = function(e) {
    return !isNaN(e) && e >= 1 && e <= 40;
  };
  var L = {};
  const se = "[0-9]+", an = "[A-Z $%*+\\-./:]+";
  let x = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
  x = x.replace(/u/g, "\\u");
  const un = "(?:(?![A-Z0-9 $%*+\\-./:]|" + x + `)(?:.|[\r
]))+`;
  L.KANJI = new RegExp(x, "g");
  L.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
  L.BYTE = new RegExp(un, "g");
  L.NUMERIC = new RegExp(se, "g");
  L.ALPHANUMERIC = new RegExp(an, "g");
  const ln = new RegExp("^" + x + "$"), cn = new RegExp("^" + se + "$"), fn = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
  L.testKanji = function(e) {
    return ln.test(e);
  };
  L.testNumeric = function(e) {
    return cn.test(e);
  };
  L.testAlphanumeric = function(e) {
    return fn.test(e);
  };
  (function(t) {
    const e = Pt, o = L;
    t.NUMERIC = {
      id: "Numeric",
      bit: 1,
      ccBits: [
        10,
        12,
        14
      ]
    }, t.ALPHANUMERIC = {
      id: "Alphanumeric",
      bit: 2,
      ccBits: [
        9,
        11,
        13
      ]
    }, t.BYTE = {
      id: "Byte",
      bit: 4,
      ccBits: [
        8,
        16,
        16
      ]
    }, t.KANJI = {
      id: "Kanji",
      bit: 8,
      ccBits: [
        8,
        10,
        12
      ]
    }, t.MIXED = {
      bit: -1
    }, t.getCharCountIndicator = function(i, s) {
      if (!i.ccBits) throw new Error("Invalid mode: " + i);
      if (!e.isValid(s)) throw new Error("Invalid version: " + s);
      return s >= 1 && s < 10 ? i.ccBits[0] : s < 27 ? i.ccBits[1] : i.ccBits[2];
    }, t.getBestModeForData = function(i) {
      return o.testNumeric(i) ? t.NUMERIC : o.testAlphanumeric(i) ? t.ALPHANUMERIC : o.testKanji(i) ? t.KANJI : t.BYTE;
    }, t.toString = function(i) {
      if (i && i.id) return i.id;
      throw new Error("Invalid mode");
    }, t.isValid = function(i) {
      return i && i.bit && i.ccBits;
    };
    function n(r) {
      if (typeof r != "string") throw new Error("Param is not a string");
      switch (r.toLowerCase()) {
        case "numeric":
          return t.NUMERIC;
        case "alphanumeric":
          return t.ALPHANUMERIC;
        case "kanji":
          return t.KANJI;
        case "byte":
          return t.BYTE;
        default:
          throw new Error("Unknown mode: " + r);
      }
    }
    t.from = function(i, s) {
      if (t.isValid(i)) return i;
      try {
        return n(i);
      } catch (e2) {
        return s;
      }
    };
  })(k);
  (function(t) {
    const e = R, o = ft, n = ct, r = k, i = Pt, s = 7973, u = e.getBCHDigit(s);
    function a(p, y, w) {
      for (let f = 1; f <= 40; f++) if (y <= t.getCapacity(f, w, p)) return f;
    }
    function l(p, y) {
      return r.getCharCountIndicator(p, y) + 4;
    }
    function c(p, y) {
      let w = 0;
      return p.forEach(function(f) {
        const b = l(f.mode, y);
        w += b + f.getBitsLength();
      }), w;
    }
    function C(p, y) {
      for (let w = 1; w <= 40; w++) if (c(p, w) <= t.getCapacity(w, y, r.MIXED)) return w;
    }
    t.from = function(y, w) {
      return i.isValid(y) ? parseInt(y, 10) : w;
    }, t.getCapacity = function(y, w, f) {
      if (!i.isValid(y)) throw new Error("Invalid QR Code version");
      typeof f > "u" && (f = r.BYTE);
      const b = e.getSymbolTotalCodewords(y), d = o.getTotalCodewordsCount(y, w), m = (b - d) * 8;
      if (f === r.MIXED) return m;
      const h = m - l(f, y);
      switch (f) {
        case r.NUMERIC:
          return Math.floor(h / 10 * 3);
        case r.ALPHANUMERIC:
          return Math.floor(h / 11 * 2);
        case r.KANJI:
          return Math.floor(h / 13);
        case r.BYTE:
        default:
          return Math.floor(h / 8);
      }
    }, t.getBestVersionForData = function(y, w) {
      let f;
      const b = n.from(w, n.M);
      if (Array.isArray(y)) {
        if (y.length > 1) return C(y, b);
        if (y.length === 0) return 1;
        f = y[0];
      } else f = y;
      return a(f.mode, f.getLength(), b);
    }, t.getEncodedBits = function(y) {
      if (!i.isValid(y) || y < 7) throw new Error("Invalid QR Code version");
      let w = y << 12;
      for (; e.getBCHDigit(w) - u >= 0; ) w ^= s << e.getBCHDigit(w) - u;
      return y << 12 | w;
    };
  })(ie);
  var ae = {};
  const Ct = R, ue = 1335, dn = 21522, zt = Ct.getBCHDigit(ue);
  ae.getEncodedBits = function(e, o) {
    const n = e.bit << 3 | o;
    let r = n << 10;
    for (; Ct.getBCHDigit(r) - zt >= 0; ) r ^= ue << Ct.getBCHDigit(r) - zt;
    return (n << 10 | r) ^ dn;
  };
  var le = {};
  const gn = k;
  function J(t) {
    this.mode = gn.NUMERIC, this.data = t.toString();
  }
  J.getBitsLength = function(e) {
    return 10 * Math.floor(e / 3) + (e % 3 ? e % 3 * 3 + 1 : 0);
  };
  J.prototype.getLength = function() {
    return this.data.length;
  };
  J.prototype.getBitsLength = function() {
    return J.getBitsLength(this.data.length);
  };
  J.prototype.write = function(e) {
    let o, n, r;
    for (o = 0; o + 3 <= this.data.length; o += 3) n = this.data.substr(o, 3), r = parseInt(n, 10), e.put(r, 10);
    const i = this.data.length - o;
    i > 0 && (n = this.data.substr(o), r = parseInt(n, 10), e.put(r, i * 3 + 1));
  };
  var hn = J;
  const yn = k, yt = [
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "A",
    "B",
    "C",
    "D",
    "E",
    "F",
    "G",
    "H",
    "I",
    "J",
    "K",
    "L",
    "M",
    "N",
    "O",
    "P",
    "Q",
    "R",
    "S",
    "T",
    "U",
    "V",
    "W",
    "X",
    "Y",
    "Z",
    " ",
    "$",
    "%",
    "*",
    "+",
    "-",
    ".",
    "/",
    ":"
  ];
  function Y(t) {
    this.mode = yn.ALPHANUMERIC, this.data = t;
  }
  Y.getBitsLength = function(e) {
    return 11 * Math.floor(e / 2) + 6 * (e % 2);
  };
  Y.prototype.getLength = function() {
    return this.data.length;
  };
  Y.prototype.getBitsLength = function() {
    return Y.getBitsLength(this.data.length);
  };
  Y.prototype.write = function(e) {
    let o;
    for (o = 0; o + 2 <= this.data.length; o += 2) {
      let n = yt.indexOf(this.data[o]) * 45;
      n += yt.indexOf(this.data[o + 1]), e.put(n, 11);
    }
    this.data.length % 2 && e.put(yt.indexOf(this.data[o]), 6);
  };
  var mn = Y;
  const pn = k;
  function K(t) {
    this.mode = pn.BYTE, typeof t == "string" ? this.data = new TextEncoder().encode(t) : this.data = new Uint8Array(t);
  }
  K.getBitsLength = function(e) {
    return e * 8;
  };
  K.prototype.getLength = function() {
    return this.data.length;
  };
  K.prototype.getBitsLength = function() {
    return K.getBitsLength(this.data.length);
  };
  K.prototype.write = function(t) {
    for (let e = 0, o = this.data.length; e < o; e++) t.put(this.data[e], 8);
  };
  var wn = K;
  const bn = k, vn = R;
  function q(t) {
    this.mode = bn.KANJI, this.data = t;
  }
  q.getBitsLength = function(e) {
    return e * 13;
  };
  q.prototype.getLength = function() {
    return this.data.length;
  };
  q.prototype.getBitsLength = function() {
    return q.getBitsLength(this.data.length);
  };
  q.prototype.write = function(t) {
    let e;
    for (e = 0; e < this.data.length; e++) {
      let o = vn.toSJIS(this.data[e]);
      if (o >= 33088 && o <= 40956) o -= 33088;
      else if (o >= 57408 && o <= 60351) o -= 49472;
      else throw new Error("Invalid SJIS character: " + this.data[e] + `
Make sure your charset is UTF-8`);
      o = (o >>> 8 & 255) * 192 + (o & 255), t.put(o, 13);
    }
  };
  var Cn = q, ce = {
    exports: {}
  };
  (function(t) {
    var e = {
      single_source_shortest_paths: function(o, n, r) {
        var i = {}, s = {};
        s[n] = 0;
        var u = e.PriorityQueue.make();
        u.push(n, 0);
        for (var a, l, c, C, p, y, w, f, b; !u.empty(); ) {
          a = u.pop(), l = a.value, C = a.cost, p = o[l] || {};
          for (c in p) p.hasOwnProperty(c) && (y = p[c], w = C + y, f = s[c], b = typeof s[c] > "u", (b || f > w) && (s[c] = w, u.push(c, w), i[c] = l));
        }
        if (typeof r < "u" && typeof s[r] > "u") {
          var d = [
            "Could not find a path from ",
            n,
            " to ",
            r,
            "."
          ].join("");
          throw new Error(d);
        }
        return i;
      },
      extract_shortest_path_from_predecessor_list: function(o, n) {
        for (var r = [], i = n; i; ) r.push(i), o[i], i = o[i];
        return r.reverse(), r;
      },
      find_path: function(o, n, r) {
        var i = e.single_source_shortest_paths(o, n, r);
        return e.extract_shortest_path_from_predecessor_list(i, r);
      },
      PriorityQueue: {
        make: function(o) {
          var n = e.PriorityQueue, r = {}, i;
          o = o || {};
          for (i in n) n.hasOwnProperty(i) && (r[i] = n[i]);
          return r.queue = [], r.sorter = o.sorter || n.default_sorter, r;
        },
        default_sorter: function(o, n) {
          return o.cost - n.cost;
        },
        push: function(o, n) {
          var r = {
            value: o,
            cost: n
          };
          this.queue.push(r), this.queue.sort(this.sorter);
        },
        pop: function() {
          return this.queue.shift();
        },
        empty: function() {
          return this.queue.length === 0;
        }
      }
    };
    t.exports = e;
  })(ce);
  var En = ce.exports;
  (function(t) {
    const e = k, o = hn, n = mn, r = wn, i = Cn, s = L, u = R, a = En;
    function l(d) {
      return unescape(encodeURIComponent(d)).length;
    }
    function c(d, m, h) {
      const g = [];
      let v;
      for (; (v = d.exec(h)) !== null; ) g.push({
        data: v[0],
        index: v.index,
        mode: m,
        length: v[0].length
      });
      return g;
    }
    function C(d) {
      const m = c(s.NUMERIC, e.NUMERIC, d), h = c(s.ALPHANUMERIC, e.ALPHANUMERIC, d);
      let g, v;
      return u.isKanjiModeEnabled() ? (g = c(s.BYTE, e.BYTE, d), v = c(s.KANJI, e.KANJI, d)) : (g = c(s.BYTE_KANJI, e.BYTE, d), v = []), m.concat(h, g, v).sort(function(T, _) {
        return T.index - _.index;
      }).map(function(T) {
        return {
          data: T.data,
          mode: T.mode,
          length: T.length
        };
      });
    }
    function p(d, m) {
      switch (m) {
        case e.NUMERIC:
          return o.getBitsLength(d);
        case e.ALPHANUMERIC:
          return n.getBitsLength(d);
        case e.KANJI:
          return i.getBitsLength(d);
        case e.BYTE:
          return r.getBitsLength(d);
      }
    }
    function y(d) {
      return d.reduce(function(m, h) {
        const g = m.length - 1 >= 0 ? m[m.length - 1] : null;
        return g && g.mode === h.mode ? (m[m.length - 1].data += h.data, m) : (m.push(h), m);
      }, []);
    }
    function w(d) {
      const m = [];
      for (let h = 0; h < d.length; h++) {
        const g = d[h];
        switch (g.mode) {
          case e.NUMERIC:
            m.push([
              g,
              {
                data: g.data,
                mode: e.ALPHANUMERIC,
                length: g.length
              },
              {
                data: g.data,
                mode: e.BYTE,
                length: g.length
              }
            ]);
            break;
          case e.ALPHANUMERIC:
            m.push([
              g,
              {
                data: g.data,
                mode: e.BYTE,
                length: g.length
              }
            ]);
            break;
          case e.KANJI:
            m.push([
              g,
              {
                data: g.data,
                mode: e.BYTE,
                length: l(g.data)
              }
            ]);
            break;
          case e.BYTE:
            m.push([
              {
                data: g.data,
                mode: e.BYTE,
                length: l(g.data)
              }
            ]);
        }
      }
      return m;
    }
    function f(d, m) {
      const h = {}, g = {
        start: {}
      };
      let v = [
        "start"
      ];
      for (let E = 0; E < d.length; E++) {
        const T = d[E], _ = [];
        for (let N = 0; N < T.length; N++) {
          const S = T[N], j = "" + E + N;
          _.push(j), h[j] = {
            node: S,
            lastCount: 0
          }, g[j] = {};
          for (let $ = 0; $ < v.length; $++) {
            const B = v[$];
            h[B] && h[B].node.mode === S.mode ? (g[B][j] = p(h[B].lastCount + S.length, S.mode) - p(h[B].lastCount, S.mode), h[B].lastCount += S.length) : (h[B] && (h[B].lastCount = S.length), g[B][j] = p(S.length, S.mode) + 4 + e.getCharCountIndicator(S.mode, m));
          }
        }
        v = _;
      }
      for (let E = 0; E < v.length; E++) g[v[E]].end = 0;
      return {
        map: g,
        table: h
      };
    }
    function b(d, m) {
      let h;
      const g = e.getBestModeForData(d);
      if (h = e.from(m, g), h !== e.BYTE && h.bit < g.bit) throw new Error('"' + d + '" cannot be encoded with mode ' + e.toString(h) + `.
 Suggested mode is: ` + e.toString(g));
      switch (h === e.KANJI && !u.isKanjiModeEnabled() && (h = e.BYTE), h) {
        case e.NUMERIC:
          return new o(d);
        case e.ALPHANUMERIC:
          return new n(d);
        case e.KANJI:
          return new i(d);
        case e.BYTE:
          return new r(d);
      }
    }
    t.fromArray = function(m) {
      return m.reduce(function(h, g) {
        return typeof g == "string" ? h.push(b(g, null)) : g.data && h.push(b(g.data, g.mode)), h;
      }, []);
    }, t.fromString = function(m, h) {
      const g = C(m, u.isKanjiModeEnabled()), v = w(g), E = f(v, h), T = a.find_path(E.map, "start", "end"), _ = [];
      for (let N = 1; N < T.length - 1; N++) _.push(E.table[T[N]].node);
      return t.fromArray(y(_));
    }, t.rawSplit = function(m) {
      return t.fromArray(C(m, u.isKanjiModeEnabled()));
    };
  })(le);
  const gt = R, mt = ct, Tn = nn, Bn = rn, An = te, Sn = ee, Et = ne, Tt = ft, Nn = sn, ut = ie, Pn = ae, In = k, pt = le;
  function _n(t, e) {
    const o = t.size, n = Sn.getPositions(e);
    for (let r = 0; r < n.length; r++) {
      const i = n[r][0], s = n[r][1];
      for (let u = -1; u <= 7; u++) if (!(i + u <= -1 || o <= i + u)) for (let a = -1; a <= 7; a++) s + a <= -1 || o <= s + a || (u >= 0 && u <= 6 && (a === 0 || a === 6) || a >= 0 && a <= 6 && (u === 0 || u === 6) || u >= 2 && u <= 4 && a >= 2 && a <= 4 ? t.set(i + u, s + a, true, true) : t.set(i + u, s + a, false, true));
    }
  }
  function Mn(t) {
    const e = t.size;
    for (let o = 8; o < e - 8; o++) {
      const n = o % 2 === 0;
      t.set(o, 6, n, true), t.set(6, o, n, true);
    }
  }
  function Rn(t, e) {
    const o = An.getPositions(e);
    for (let n = 0; n < o.length; n++) {
      const r = o[n][0], i = o[n][1];
      for (let s = -2; s <= 2; s++) for (let u = -2; u <= 2; u++) s === -2 || s === 2 || u === -2 || u === 2 || s === 0 && u === 0 ? t.set(r + s, i + u, true, true) : t.set(r + s, i + u, false, true);
    }
  }
  function On(t, e) {
    const o = t.size, n = ut.getEncodedBits(e);
    let r, i, s;
    for (let u = 0; u < 18; u++) r = Math.floor(u / 3), i = u % 3 + o - 8 - 3, s = (n >> u & 1) === 1, t.set(r, i, s, true), t.set(i, r, s, true);
  }
  function wt(t, e, o) {
    const n = t.size, r = Pn.getEncodedBits(e, o);
    let i, s;
    for (i = 0; i < 15; i++) s = (r >> i & 1) === 1, i < 6 ? t.set(i, 8, s, true) : i < 8 ? t.set(i + 1, 8, s, true) : t.set(n - 15 + i, 8, s, true), i < 8 ? t.set(8, n - i - 1, s, true) : i < 9 ? t.set(8, 15 - i - 1 + 1, s, true) : t.set(8, 15 - i - 1, s, true);
    t.set(n - 8, 8, 1, true);
  }
  function Ln(t, e) {
    const o = t.size;
    let n = -1, r = o - 1, i = 7, s = 0;
    for (let u = o - 1; u > 0; u -= 2) for (u === 6 && u--; ; ) {
      for (let a = 0; a < 2; a++) if (!t.isReserved(r, u - a)) {
        let l = false;
        s < e.length && (l = (e[s] >>> i & 1) === 1), t.set(r, u - a, l), i--, i === -1 && (s++, i = 7);
      }
      if (r += n, r < 0 || o <= r) {
        r -= n, n = -n;
        break;
      }
    }
  }
  function jn(t, e, o) {
    const n = new Tn();
    o.forEach(function(a) {
      n.put(a.mode.bit, 4), n.put(a.getLength(), In.getCharCountIndicator(a.mode, t)), a.write(n);
    });
    const r = gt.getSymbolTotalCodewords(t), i = Tt.getTotalCodewordsCount(t, e), s = (r - i) * 8;
    for (n.getLengthInBits() + 4 <= s && n.put(0, 4); n.getLengthInBits() % 8 !== 0; ) n.putBit(0);
    const u = (s - n.getLengthInBits()) / 8;
    for (let a = 0; a < u; a++) n.put(a % 2 ? 17 : 236, 8);
    return Dn(n, t, e);
  }
  function Dn(t, e, o) {
    const n = gt.getSymbolTotalCodewords(e), r = Tt.getTotalCodewordsCount(e, o), i = n - r, s = Tt.getBlocksCount(e, o), u = n % s, a = s - u, l = Math.floor(n / s), c = Math.floor(i / s), C = c + 1, p = l - c, y = new Nn(p);
    let w = 0;
    const f = new Array(s), b = new Array(s);
    let d = 0;
    const m = new Uint8Array(t.buffer);
    for (let T = 0; T < s; T++) {
      const _ = T < a ? c : C;
      f[T] = m.slice(w, w + _), b[T] = y.encode(f[T]), w += _, d = Math.max(d, _);
    }
    const h = new Uint8Array(n);
    let g = 0, v, E;
    for (v = 0; v < d; v++) for (E = 0; E < s; E++) v < f[E].length && (h[g++] = f[E][v]);
    for (v = 0; v < p; v++) for (E = 0; E < s; E++) h[g++] = b[E][v];
    return h;
  }
  function kn(t, e, o, n) {
    let r;
    if (Array.isArray(t)) r = pt.fromArray(t);
    else if (typeof t == "string") {
      let l = e;
      if (!l) {
        const c = pt.rawSplit(t);
        l = ut.getBestVersionForData(c, o);
      }
      r = pt.fromString(t, l || 40);
    } else throw new Error("Invalid data");
    const i = ut.getBestVersionForData(r, o);
    if (!i) throw new Error("The amount of data is too big to be stored in a QR Code");
    if (!e) e = i;
    else if (e < i) throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: ` + i + `.
`);
    const s = jn(e, o, r), u = gt.getSymbolSize(e), a = new Bn(u);
    return _n(a, e), Mn(a), Rn(a, e), wt(a, o, 0), e >= 7 && On(a, e), Ln(a, s), isNaN(n) && (n = Et.getBestMask(a, wt.bind(null, a, o))), Et.applyMask(n, a), wt(a, o, n), {
      modules: a,
      version: e,
      errorCorrectionLevel: o,
      maskPattern: n,
      segments: r
    };
  }
  Zt.create = function(e, o) {
    if (typeof e > "u" || e === "") throw new Error("No input text");
    let n = mt.M, r, i;
    return typeof o < "u" && (n = mt.from(o.errorCorrectionLevel, mt.M), r = ut.from(o.version), i = Et.from(o.maskPattern), o.toSJISFunc && gt.setToSJISFunction(o.toSJISFunc)), kn(e, r, n, i);
  };
  var fe = {}, It = {};
  (function(t) {
    function e(o) {
      if (typeof o == "number" && (o = o.toString()), typeof o != "string") throw new Error("Color should be defined as hex string");
      let n = o.slice().replace("#", "").split("");
      if (n.length < 3 || n.length === 5 || n.length > 8) throw new Error("Invalid hex color: " + o);
      (n.length === 3 || n.length === 4) && (n = Array.prototype.concat.apply([], n.map(function(i) {
        return [
          i,
          i
        ];
      }))), n.length === 6 && n.push("F", "F");
      const r = parseInt(n.join(""), 16);
      return {
        r: r >> 24 & 255,
        g: r >> 16 & 255,
        b: r >> 8 & 255,
        a: r & 255,
        hex: "#" + n.slice(0, 6).join("")
      };
    }
    t.getOptions = function(n) {
      n || (n = {}), n.color || (n.color = {});
      const r = typeof n.margin > "u" || n.margin === null || n.margin < 0 ? 4 : n.margin, i = n.width && n.width >= 21 ? n.width : void 0, s = n.scale || 4;
      return {
        width: i,
        scale: i ? 4 : s,
        margin: r,
        color: {
          dark: e(n.color.dark || "#000000ff"),
          light: e(n.color.light || "#ffffffff")
        },
        type: n.type,
        rendererOpts: n.rendererOpts || {}
      };
    }, t.getScale = function(n, r) {
      return r.width && r.width >= n + r.margin * 2 ? r.width / (n + r.margin * 2) : r.scale;
    }, t.getImageWidth = function(n, r) {
      const i = t.getScale(n, r);
      return Math.floor((n + r.margin * 2) * i);
    }, t.qrToImageData = function(n, r, i) {
      const s = r.modules.size, u = r.modules.data, a = t.getScale(s, i), l = Math.floor((s + i.margin * 2) * a), c = i.margin * a, C = [
        i.color.light,
        i.color.dark
      ];
      for (let p = 0; p < l; p++) for (let y = 0; y < l; y++) {
        let w = (p * l + y) * 4, f = i.color.light;
        if (p >= c && y >= c && p < l - c && y < l - c) {
          const b = Math.floor((p - c) / a), d = Math.floor((y - c) / a);
          f = C[u[b * s + d] ? 1 : 0];
        }
        n[w++] = f.r, n[w++] = f.g, n[w++] = f.b, n[w] = f.a;
      }
    };
  })(It);
  (function(t) {
    const e = It;
    function o(r, i, s) {
      r.clearRect(0, 0, i.width, i.height), i.style || (i.style = {}), i.height = s, i.width = s, i.style.height = s + "px", i.style.width = s + "px";
    }
    function n() {
      try {
        return document.createElement("canvas");
      } catch (e2) {
        throw new Error("You need to specify a canvas element");
      }
    }
    t.render = function(i, s, u) {
      let a = u, l = s;
      typeof a > "u" && (!s || !s.getContext) && (a = s, s = void 0), s || (l = n()), a = e.getOptions(a);
      const c = e.getImageWidth(i.modules.size, a), C = l.getContext("2d"), p = C.createImageData(c, c);
      return e.qrToImageData(p.data, i, a), o(C, l, c), C.putImageData(p, 0, 0), l;
    }, t.renderToDataURL = function(i, s, u) {
      let a = u;
      typeof a > "u" && (!s || !s.getContext) && (a = s, s = void 0), a || (a = {});
      const l = t.render(i, s, a), c = a.type || "image/png", C = a.rendererOpts || {};
      return l.toDataURL(c, C.quality);
    };
  })(fe);
  var de = {};
  const Un = It;
  function Ht(t, e) {
    const o = t.a / 255, n = e + '="' + t.hex + '"';
    return o < 1 ? n + " " + e + '-opacity="' + o.toFixed(2).slice(1) + '"' : n;
  }
  function bt(t, e, o) {
    let n = t + e;
    return typeof o < "u" && (n += " " + o), n;
  }
  function Fn(t, e, o) {
    let n = "", r = 0, i = false, s = 0;
    for (let u = 0; u < t.length; u++) {
      const a = Math.floor(u % e), l = Math.floor(u / e);
      !a && !i && (i = true), t[u] ? (s++, u > 0 && a > 0 && t[u - 1] || (n += i ? bt("M", a + o, 0.5 + l + o) : bt("m", r, 0), r = 0, i = false), a + 1 < e && t[u + 1] || (n += bt("h", s), s = 0)) : r++;
    }
    return n;
  }
  de.render = function(e, o, n) {
    const r = Un.getOptions(o), i = e.modules.size, s = e.modules.data, u = i + r.margin * 2, a = r.color.light.a ? "<path " + Ht(r.color.light, "fill") + ' d="M0 0h' + u + "v" + u + 'H0z"/>' : "", l = "<path " + Ht(r.color.dark, "stroke") + ' d="' + Fn(s, i, r.margin) + '"/>', c = 'viewBox="0 0 ' + u + " " + u + '"', p = '<svg xmlns="http://www.w3.org/2000/svg" ' + (r.width ? 'width="' + r.width + '" height="' + r.width + '" ' : "") + c + ' shape-rendering="crispEdges">' + a + l + `</svg>
`;
    return typeof n == "function" && n(null, p), p;
  };
  const $n = tn, Bt = Zt, ge = fe, Vn = de;
  function _t(t, e, o, n, r) {
    const i = [].slice.call(arguments, 1), s = i.length, u = typeof i[s - 1] == "function";
    if (!u && !$n()) throw new Error("Callback required as last argument");
    if (u) {
      if (s < 2) throw new Error("Too few arguments provided");
      s === 2 ? (r = o, o = e, e = n = void 0) : s === 3 && (e.getContext && typeof r > "u" ? (r = n, n = void 0) : (r = n, n = o, o = e, e = void 0));
    } else {
      if (s < 1) throw new Error("Too few arguments provided");
      return s === 1 ? (o = e, e = n = void 0) : s === 2 && !e.getContext && (n = o, o = e, e = void 0), new Promise(function(a, l) {
        try {
          const c = Bt.create(o, n);
          a(t(c, e, n));
        } catch (c) {
          l(c);
        }
      });
    }
    try {
      const a = Bt.create(o, n);
      r(null, t(a, e, n));
    } catch (a) {
      r(a);
    }
  }
  tt.create = Bt.create;
  tt.toCanvas = _t.bind(null, ge.render);
  tt.toDataURL = _t.bind(null, ge.renderToDataURL);
  tt.toString = _t.bind(null, function(t, e, o) {
    return Vn.render(t, o);
  });
  let zn, Hn, Jn, Yn, Kn;
  zn = {
    tag: rt.string.validate((t) => [
      "canvas",
      "img"
    ].includes(t)).def("canvas"),
    text: {
      type: [
        String,
        Array
      ],
      default: null
    },
    options: {
      type: Object,
      default: () => ({})
    },
    width: rt.number.def(200),
    logo: {
      type: [
        String,
        Object
      ],
      default: () => ""
    },
    disabled: rt.bool.def(false),
    disabledText: rt.string.def("")
  };
  Hn = Jt({
    name: "ReQrcode",
    props: zn,
    emits: [
      "done",
      "click",
      "disabled-click"
    ],
    setup(t, { emit: e }) {
      const { toCanvas: o, toDataURL: n } = tt, r = Ot(true), i = Ot(null), s = Lt(() => String(t.text)), u = Lt(() => ({
        width: t.width + "px",
        height: t.width + "px"
      })), a = () => __async(this, null, function* () {
        yield be();
        const f = ve(t.options || {});
        if (t.tag === "canvas") {
          f.errorCorrectionLevel = f.errorCorrectionLevel || C(P(s));
          const b = yield c(P(s), f);
          f.scale = t.width === 0 ? void 0 : t.width / b * 4;
          const d = yield o(P(i), P(s), f);
          if (t.logo) {
            const m = yield l(d);
            e("done", m), r.value = false;
          } else e("done", d.toDataURL()), r.value = false;
        } else {
          const b = yield n(s.value, __spreadValues({
            errorCorrectionLevel: "H",
            width: t.width
          }, f));
          P(i).src = b, e("done", b), r.value = false;
        }
      });
      me(() => s.value, (f) => {
        f && a();
      }, {
        deep: true,
        immediate: true
      });
      const l = (f) => {
        const b = f.width, d = Object.assign({
          logoSize: 0.15,
          bgColor: "#ffffff",
          borderSize: 0.05,
          crossOrigin: "anonymous",
          borderRadius: 8,
          logoRadius: 0
        }, jt(t.logo) ? {} : t.logo), { logoSize: m = 0.15, bgColor: h = "#ffffff", borderSize: g = 0.05, crossOrigin: v = "anonymous", borderRadius: E = 8, logoRadius: T = 0 } = d, _ = jt(t.logo) ? t.logo : t.logo.src, N = b * m, S = b * (1 - m) / 2, j = b * (m + g), $ = b * (1 - m - g) / 2, B = f.getContext("2d");
        if (!B) return;
        p(B)($, $, j, j, E), B.fillStyle = h, B.fill();
        const Q = new Image();
        (v || T) && Q.setAttribute("crossOrigin", v), Q.src = _;
        const he = (G) => {
          B.drawImage(G, S, S, N, N);
        }, ye = (G) => {
          const nt = document.createElement("canvas");
          nt.width = S + N, nt.height = S + N;
          const Mt = nt.getContext("2d");
          if (!Mt || !B || (Mt.drawImage(G, S, S, N, N), p(B)(S, S, N, N, T), !B)) return;
          const Rt = B.createPattern(nt, "no-repeat");
          Rt && (B.fillStyle = Rt, B.fill());
        };
        return new Promise((G) => {
          Q.onload = () => {
            T ? ye(Q) : he(Q), G(f.toDataURL());
          };
        });
      }, c = (f, b) => __async(this, null, function* () {
        const d = document.createElement("canvas");
        return yield o(d, f, b), d.width;
      }), C = (f) => f.length > 36 ? "M" : f.length > 16 ? "Q" : "H", p = (f) => (b, d, m, h, g) => {
        const v = Math.min(m, h);
        return g > v / 2 && (g = v / 2), f.beginPath(), f.moveTo(b + g, d), f.arcTo(b + m, d, b + m, d + h, g), f.arcTo(b + m, d + h, b, d + h, g), f.arcTo(b, d + h, b, d, g), f.arcTo(b, d, b + m, d, g), f.closePath(), f;
      }, y = () => {
        e("click");
      }, w = () => {
        e("disabled-click");
      };
      return () => I(Yt, null, [
        pe(I("div", {
          class: "qrcode relative inline-block",
          style: P(u)
        }, [
          t.tag === "canvas" ? I("canvas", {
            ref: i,
            onClick: y
          }, null) : I("img", {
            ref: i,
            onClick: y
          }, null),
          t.disabled && I("div", {
            class: "qrcode--disabled absolute top-0 left-0 flex w-full h-full items-center justify-center",
            onClick: w
          }, [
            I("div", {
              class: "absolute top-[50%] left-[50%] font-bold"
            }, [
              I(vt("iconify-icon-offline"), {
                class: "cursor-pointer",
                icon: Pe,
                width: "30",
                color: "var(--el-color-primary)"
              }, null),
              I("div", null, [
                t.disabledText
              ])
            ])
          ])
        ]), [
          [
            we("loading"),
            P(r)
          ]
        ])
      ]);
    }
  });
  Jn = Ce(Hn);
  Yn = Jn;
  Kn = {
    class: "text-gray-500 text-xs"
  };
  Xn = Jt({
    __name: "LoginQrCode",
    setup(t) {
      const { t: e } = Ee();
      return (o, n) => {
        const r = vt("el-divider"), i = vt("el-button");
        return Te(), Be(Yt, null, [
          I(P(ht), {
            class: "-mt-2 -mb-2"
          }, {
            default: W(() => [
              I(P(Yn), {
                text: P(e)("login.pureTest")
              }, null, 8, [
                "text"
              ])
            ]),
            _: 1
          }),
          I(P(ht), {
            delay: 100
          }, {
            default: W(() => [
              I(r, null, {
                default: W(() => [
                  Ae("p", Kn, Dt(P(e)("login.pureTip")), 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          I(P(ht), {
            delay: 150
          }, {
            default: W(() => [
              I(i, {
                class: "w-full mt-4",
                onClick: n[0] || (n[0] = (s) => P(Se)().SET_CURRENTPAGE(0))
              }, {
                default: W(() => [
                  Ne(Dt(P(e)("login.pureBack")), 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          })
        ], 64);
      };
    }
  });
}));
export {
  __tla,
  Xn as default
};
