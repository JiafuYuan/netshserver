var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __pow = Math.pow;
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
    var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
    step((generator = generator.apply(__this, __arguments)).next());
  });
};
import { y as G, q as D, v as Fe, J as $e, Z as We, A as ze, aW as re, ad as $, b as I, r as q, bf as Ye, aM as Ge, aR as qe, ax as L, Y as ae, aU as Be, a4 as He, aS as B, al as ie, aL as Ve, bg as Ze, bh as Xe, bi as Ke, bj as Je, Q as Qe, __tla as __tla_0 } from "./index-DwPguoBM.js";
import { _ as et, __tla as __tla_1 } from "./index.vue_vue_type_script_setup_true_lang-BAp3v0mo.js";
import { g as H, u as V, __tla as __tla_2 } from "./file-D-Yi-nyg.js";
import { u as tt, __tla as __tla_3 } from "./hooks-DqpqC505.js";
import { R as st, u as nt, __tla as __tla_4 } from "./file-BKdyWA7u.js";
import { c as rt, d as oe, e as at, f as it, h as ot, i as ct, a as lt, r as ut, __tla as __tla_5 } from "./user-CjGXYEbK.js";
import { f as ht, __tla as __tla_6 } from "./role-gFKKpVHd.js";
import { g as dt, __tla as __tla_7 } from "./dept-ByKpcuDL.js";
import { __tla as __tla_8 } from "./index-BDzxq9K1.js";
let Os;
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
  })(),
  (() => {
    try {
      return __tla_8;
    } catch (e) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  const K = (r, e) => r.push.apply(r, e), O = (r) => r.sort((e, t) => e.i - t.i || e.j - t.j), ce = (r) => {
    const e = {};
    let t = 1;
    return r.forEach((s) => {
      e[s] = t, t += 1;
    }), e;
  };
  var ft = {
    4: [
      [
        1,
        2
      ],
      [
        2,
        3
      ]
    ],
    5: [
      [
        1,
        3
      ],
      [
        2,
        3
      ],
      [
        2,
        4
      ]
    ],
    6: [
      [
        1,
        2
      ],
      [
        2,
        4
      ],
      [
        4,
        5
      ]
    ],
    7: [
      [
        1,
        3
      ],
      [
        2,
        3
      ],
      [
        4,
        5
      ],
      [
        4,
        6
      ]
    ],
    8: [
      [
        2,
        4
      ],
      [
        4,
        6
      ]
    ]
  };
  const le = 2050, ue = 1e3, gt = ft, pt = 10, mt = 1e4, me = 10, be = 50, ye = 20, Me = /^[A-Z\xbf-\xdf][^A-Z\xbf-\xdf]+$/, bt = /^[^A-Z\xbf-\xdf]+[A-Z\xbf-\xdf]$/, yt = /^[A-Z\xbf-\xdf]+$/, ve = /^[^a-z\xdf-\xff]+$/, Mt = /^[a-z\xdf-\xff]+$/, vt = /^[^A-Z\xbf-\xdf]+$/, xt = /[a-z\xdf-\xff]/, kt = /[A-Z\xbf-\xdf]/, St = /[^A-Za-z\xbf-\xdf]/gi, wt = /^\d+$/, Q = (/* @__PURE__ */ new Date()).getFullYear(), Dt = {
    recentYear: /19\d\d|200\d|201\d|202\d/g
  }, xe = [
    " ",
    ",",
    ";",
    ":",
    "|",
    "/",
    "\\",
    "_",
    ".",
    "-"
  ], Et = xe.length;
  class Tt {
    match({ password: e }) {
      const t = [
        ...this.getMatchesWithoutSeparator(e),
        ...this.getMatchesWithSeparator(e)
      ], s = this.filterNoise(t);
      return O(s);
    }
    getMatchesWithSeparator(e) {
      const t = [], s = /^(\d{1,4})([\s/\\_.-])(\d{1,2})\2(\d{1,4})$/;
      for (let n = 0; n <= Math.abs(e.length - 6); n += 1) for (let a = n + 5; a <= n + 9 && !(a >= e.length); a += 1) {
        const i = e.slice(n, +a + 1 || 9e9), o = s.exec(i);
        if (o != null) {
          const c = this.mapIntegersToDayMonthYear([
            parseInt(o[1], 10),
            parseInt(o[3], 10),
            parseInt(o[4], 10)
          ]);
          c != null && t.push({
            pattern: "date",
            token: i,
            i: n,
            j: a,
            separator: o[2],
            year: c.year,
            month: c.month,
            day: c.day
          });
        }
      }
      return t;
    }
    getMatchesWithoutSeparator(e) {
      const t = [], s = /^\d{4,8}$/, n = (a) => Math.abs(a.year - Q);
      for (let a = 0; a <= Math.abs(e.length - 4); a += 1) for (let i = a + 3; i <= a + 7 && !(i >= e.length); i += 1) {
        const o = e.slice(a, +i + 1 || 9e9);
        if (s.exec(o)) {
          const c = [], u = o.length;
          if (gt[u].forEach(([g, b]) => {
            const y = this.mapIntegersToDayMonthYear([
              parseInt(o.slice(0, g), 10),
              parseInt(o.slice(g, b), 10),
              parseInt(o.slice(b), 10)
            ]);
            y != null && c.push(y);
          }), c.length > 0) {
            let g = c[0], b = n(c[0]);
            c.slice(1).forEach((y) => {
              const f = n(y);
              f < b && (g = y, b = f);
            }), t.push({
              pattern: "date",
              token: o,
              i: a,
              j: i,
              separator: "",
              year: g.year,
              month: g.month,
              day: g.day
            });
          }
        }
      }
      return t;
    }
    filterNoise(e) {
      return e.filter((t) => {
        let s = false;
        const n = e.length;
        for (let a = 0; a < n; a += 1) {
          const i = e[a];
          if (t !== i && i.i <= t.i && i.j >= t.j) {
            s = true;
            break;
          }
        }
        return !s;
      });
    }
    mapIntegersToDayMonthYear(e) {
      if (e[1] > 31 || e[1] <= 0) return null;
      let t = 0, s = 0, n = 0;
      for (let a = 0, i = e.length; a < i; a += 1) {
        const o = e[a];
        if (o > 99 && o < ue || o > le) return null;
        o > 31 && (s += 1), o > 12 && (t += 1), o <= 0 && (n += 1);
      }
      return s >= 2 || t === 3 || n >= 2 ? null : this.getDayMonth(e);
    }
    getDayMonth(e) {
      const t = [
        [
          e[2],
          e.slice(0, 2)
        ],
        [
          e[0],
          e.slice(1, 3)
        ]
      ], s = t.length;
      for (let n = 0; n < s; n += 1) {
        const [a, i] = t[n];
        if (ue <= a && a <= le) {
          const o = this.mapIntegersToDayMonth(i);
          return o != null ? {
            year: a,
            month: o.month,
            day: o.day
          } : null;
        }
      }
      for (let n = 0; n < s; n += 1) {
        const [a, i] = t[n], o = this.mapIntegersToDayMonth(i);
        if (o != null) return {
          year: this.twoToFourDigitYear(a),
          month: o.month,
          day: o.day
        };
      }
      return null;
    }
    mapIntegersToDayMonth(e) {
      const t = [
        e,
        e.slice().reverse()
      ];
      for (let s = 0; s < t.length; s += 1) {
        const n = t[s], a = n[0], i = n[1];
        if (a >= 1 && a <= 31 && i >= 1 && i <= 12) return {
          day: a,
          month: i
        };
      }
      return null;
    }
    twoToFourDigitYear(e) {
      return e > 99 ? e : e > 50 ? e + 1900 : e + 2e3;
    }
  }
  const R = new Uint32Array(65536), At = (r, e) => {
    const t = r.length, s = e.length, n = 1 << t - 1;
    let a = -1, i = 0, o = t, c = t;
    for (; c--; ) R[r.charCodeAt(c)] |= 1 << c;
    for (c = 0; c < s; c++) {
      let u = R[e.charCodeAt(c)];
      const h = u | i;
      u |= (u & a) + a ^ a, i |= ~(u | a), a &= u, i & n && o++, a & n && o--, i = i << 1 | 1, a = a << 1 | ~(h | i), i &= h;
    }
    for (c = t; c--; ) R[r.charCodeAt(c)] = 0;
    return o;
  }, Ct = (r, e) => {
    const t = e.length, s = r.length, n = [], a = [], i = Math.ceil(t / 32), o = Math.ceil(s / 32);
    for (let f = 0; f < i; f++) a[f] = -1, n[f] = 0;
    let c = 0;
    for (; c < o - 1; c++) {
      let f = 0, v = -1;
      const T = c * 32, x = Math.min(32, s) + T;
      for (let m = T; m < x; m++) R[r.charCodeAt(m)] |= 1 << m;
      for (let m = 0; m < t; m++) {
        const k = R[e.charCodeAt(m)], S = a[m / 32 | 0] >>> m & 1, A = n[m / 32 | 0] >>> m & 1, _ = k | f, F = ((k | A) & v) + v ^ v | k | A;
        let P = f | ~(F | v), N = v & F;
        P >>> 31 ^ S && (a[m / 32 | 0] ^= 1 << m), N >>> 31 ^ A && (n[m / 32 | 0] ^= 1 << m), P = P << 1 | S, N = N << 1 | A, v = N | ~(_ | P), f = P & _;
      }
      for (let m = T; m < x; m++) R[r.charCodeAt(m)] = 0;
    }
    let u = 0, h = -1;
    const g = c * 32, b = Math.min(32, s - g) + g;
    for (let f = g; f < b; f++) R[r.charCodeAt(f)] |= 1 << f;
    let y = s;
    for (let f = 0; f < t; f++) {
      const v = R[e.charCodeAt(f)], T = a[f / 32 | 0] >>> f & 1, x = n[f / 32 | 0] >>> f & 1, m = v | u, k = ((v | x) & h) + h ^ h | v | x;
      let S = u | ~(k | h), A = h & k;
      y += S >>> s - 1 & 1, y -= A >>> s - 1 & 1, S >>> 31 ^ T && (a[f / 32 | 0] ^= 1 << f), A >>> 31 ^ x && (n[f / 32 | 0] ^= 1 << f), S = S << 1 | T, A = A << 1 | x, h = A | ~(m | S), u = S & m;
    }
    for (let f = g; f < b; f++) R[r.charCodeAt(f)] = 0;
    return y;
  }, It = (r, e) => {
    if (r.length < e.length) {
      const t = e;
      e = r, r = t;
    }
    return e.length === 0 ? r.length : r.length <= 32 ? At(r, e) : Ct(r, e);
  }, Rt = (r, e, t) => {
    const s = r.length <= e.length, n = r.length <= t;
    return s || n ? Math.ceil(r.length / 4) : t;
  }, Pt = (r, e, t) => {
    let s = 0;
    const n = Object.keys(e).find((a) => {
      const i = Rt(r, a, t);
      if (Math.abs(r.length - a.length) > i) return false;
      const o = It(r, a), c = o <= i;
      return c && (s = o), c;
    });
    return n ? {
      levenshteinDistance: s,
      levenshteinDistanceEntry: n
    } : {};
  };
  var he = {
    a: [
      "4",
      "@"
    ],
    b: [
      "8"
    ],
    c: [
      "(",
      "{",
      "[",
      "<"
    ],
    d: [
      "6",
      "|)"
    ],
    e: [
      "3"
    ],
    f: [
      "#"
    ],
    g: [
      "6",
      "9",
      "&"
    ],
    h: [
      "#",
      "|-|"
    ],
    i: [
      "1",
      "!",
      "|"
    ],
    k: [
      "<",
      "|<"
    ],
    l: [
      "!",
      "1",
      "|",
      "7"
    ],
    m: [
      "^^",
      "nn",
      "2n",
      "/\\\\/\\\\"
    ],
    n: [
      "//"
    ],
    o: [
      "0",
      "()"
    ],
    q: [
      "9"
    ],
    u: [
      "|_|"
    ],
    s: [
      "$",
      "5"
    ],
    t: [
      "+",
      "7"
    ],
    v: [
      "<",
      ">",
      "/"
    ],
    w: [
      "^/",
      "uu",
      "vv",
      "2u",
      "2v",
      "\\\\/\\\\/"
    ],
    x: [
      "%",
      "><"
    ],
    z: [
      "2"
    ]
  }, Z = {
    warnings: {
      straightRow: "straightRow",
      keyPattern: "keyPattern",
      simpleRepeat: "simpleRepeat",
      extendedRepeat: "extendedRepeat",
      sequences: "sequences",
      recentYears: "recentYears",
      dates: "dates",
      topTen: "topTen",
      topHundred: "topHundred",
      common: "common",
      similarToCommon: "similarToCommon",
      wordByItself: "wordByItself",
      namesByThemselves: "namesByThemselves",
      commonNames: "commonNames",
      userInputs: "userInputs",
      pwned: "pwned"
    },
    suggestions: {
      l33t: "l33t",
      reverseWords: "reverseWords",
      allUppercase: "allUppercase",
      capitalization: "capitalization",
      dates: "dates",
      recentYears: "recentYears",
      associatedYears: "associatedYears",
      sequences: "sequences",
      repeated: "repeated",
      longerKeyboardPattern: "longerKeyboardPattern",
      anotherWord: "anotherWord",
      useWords: "useWords",
      noNeed: "noNeed",
      pwned: "pwned"
    },
    timeEstimation: {
      ltSecond: "ltSecond",
      second: "second",
      seconds: "seconds",
      minute: "minute",
      minutes: "minutes",
      hour: "hour",
      hours: "hours",
      day: "day",
      days: "days",
      month: "month",
      months: "months",
      year: "year",
      years: "years",
      centuries: "centuries"
    }
  };
  class U {
    constructor(e = []) {
      this.parents = e, this.children = /* @__PURE__ */ new Map();
    }
    addSub(e, ...t) {
      const s = e.charAt(0);
      this.children.has(s) || this.children.set(s, new U([
        ...this.parents,
        s
      ]));
      let n = this.children.get(s);
      for (let a = 1; a < e.length; a += 1) {
        const i = e.charAt(a);
        n.hasChild(i) || n.addChild(i), n = n.getChild(i);
      }
      return n.subs = (n.subs || []).concat(t), this;
    }
    getChild(e) {
      return this.children.get(e);
    }
    isTerminal() {
      return !!this.subs;
    }
    addChild(e) {
      this.hasChild(e) || this.children.set(e, new U([
        ...this.parents,
        e
      ]));
    }
    hasChild(e) {
      return this.children.has(e);
    }
  }
  var de = (r, e) => (Object.entries(r).forEach(([t, s]) => {
    s.forEach((n) => {
      e.addSub(n, t);
    });
  }), e);
  class Lt {
    constructor() {
      this.matchers = {}, this.l33tTable = he, this.trieNodeRoot = de(he, new U()), this.dictionary = {
        userInputs: []
      }, this.rankedDictionaries = {}, this.rankedDictionariesMaxWordSize = {}, this.translations = Z, this.graphs = {}, this.useLevenshteinDistance = false, this.levenshteinThreshold = 2, this.l33tMaxSubstitutions = 100, this.maxLength = 256, this.setRankedDictionaries();
    }
    setOptions(e = {}) {
      e.l33tTable && (this.l33tTable = e.l33tTable, this.trieNodeRoot = de(e.l33tTable, new U())), e.dictionary && (this.dictionary = e.dictionary, this.setRankedDictionaries()), e.translations && this.setTranslations(e.translations), e.graphs && (this.graphs = e.graphs), e.useLevenshteinDistance !== void 0 && (this.useLevenshteinDistance = e.useLevenshteinDistance), e.levenshteinThreshold !== void 0 && (this.levenshteinThreshold = e.levenshteinThreshold), e.l33tMaxSubstitutions !== void 0 && (this.l33tMaxSubstitutions = e.l33tMaxSubstitutions), e.maxLength !== void 0 && (this.maxLength = e.maxLength);
    }
    setTranslations(e) {
      if (this.checkCustomTranslations(e)) this.translations = e;
      else throw new Error("Invalid translations object fallback to keys");
    }
    checkCustomTranslations(e) {
      let t = true;
      return Object.keys(Z).forEach((s) => {
        if (s in e) {
          const n = s;
          Object.keys(Z[n]).forEach((a) => {
            a in e[n] || (t = false);
          });
        } else t = false;
      }), t;
    }
    setRankedDictionaries() {
      const e = {}, t = {};
      Object.keys(this.dictionary).forEach((s) => {
        e[s] = ce(this.dictionary[s]), t[s] = this.getRankedDictionariesMaxWordSize(this.dictionary[s]);
      }), this.rankedDictionaries = e, this.rankedDictionariesMaxWordSize = t;
    }
    getRankedDictionariesMaxWordSize(e) {
      const t = e.map((s) => typeof s != "string" ? s.toString().length : s.length);
      return t.length === 0 ? 0 : t.reduce((s, n) => Math.max(s, n), -1 / 0);
    }
    buildSanitizedRankedDictionary(e) {
      const t = [];
      return e.forEach((s) => {
        const n = typeof s;
        (n === "string" || n === "number" || n === "boolean") && t.push(s.toString().toLowerCase());
      }), ce(t);
    }
    extendUserInputsDictionary(e) {
      this.dictionary.userInputs || (this.dictionary.userInputs = []);
      const t = [
        ...this.dictionary.userInputs,
        ...e
      ];
      this.rankedDictionaries.userInputs = this.buildSanitizedRankedDictionary(t), this.rankedDictionariesMaxWordSize.userInputs = this.getRankedDictionariesMaxWordSize(t);
    }
    addMatcher(e, t) {
      this.matchers[e] ? console.info(`Matcher ${e} already exists`) : this.matchers[e] = t;
    }
  }
  const d = new Lt();
  class jt {
    constructor(e) {
      this.defaultMatch = e;
    }
    match({ password: e }) {
      const t = e.split("").reverse().join("");
      return this.defaultMatch({
        password: t
      }).map((s) => __spreadProps(__spreadValues({}, s), {
        token: s.token.split("").reverse().join(""),
        reversed: true,
        i: e.length - 1 - s.j,
        j: e.length - 1 - s.i
      }));
    }
  }
  class Nt {
    constructor({ substr: e, limit: t, trieRoot: s }) {
      this.buffer = [], this.finalPasswords = [], this.substr = e, this.limit = t, this.trieRoot = s;
    }
    getAllPossibleSubsAtIndex(e) {
      const t = [];
      let s = this.trieRoot;
      for (let n = e; n < this.substr.length; n += 1) {
        const a = this.substr.charAt(n);
        if (s = s.getChild(a), !s) break;
        t.push(s);
      }
      return t;
    }
    helper({ onlyFullSub: e, isFullSub: t, index: s, subIndex: n, changes: a, lastSubLetter: i, consecutiveSubCount: o }) {
      if (this.finalPasswords.length >= this.limit) return;
      if (s === this.substr.length) {
        e === t && this.finalPasswords.push({
          password: this.buffer.join(""),
          changes: a
        });
        return;
      }
      const c = [
        ...this.getAllPossibleSubsAtIndex(s)
      ];
      let u = false;
      for (let h = s + c.length - 1; h >= s; h -= 1) {
        const g = c[h - s];
        if (g.isTerminal()) {
          if (i === g.parents.join("") && o >= 3) continue;
          u = true;
          const b = g.subs;
          for (const y of b) {
            this.buffer.push(y);
            const f = a.concat({
              i: n,
              letter: y,
              substitution: g.parents.join("")
            });
            if (this.helper({
              onlyFullSub: e,
              isFullSub: t,
              index: h + 1,
              subIndex: n + y.length,
              changes: f,
              lastSubLetter: g.parents.join(""),
              consecutiveSubCount: i === g.parents.join("") ? o + 1 : 1
            }), this.buffer.pop(), this.finalPasswords.length >= this.limit) return;
          }
        }
      }
      if (!e || !u) {
        const h = this.substr.charAt(s);
        this.buffer.push(h), this.helper({
          onlyFullSub: e,
          isFullSub: t && !u,
          index: s + 1,
          subIndex: n + 1,
          changes: a,
          lastSubLetter: i,
          consecutiveSubCount: o
        }), this.buffer.pop();
      }
    }
    getAll() {
      return this.helper({
        onlyFullSub: true,
        isFullSub: true,
        index: 0,
        subIndex: 0,
        changes: [],
        lastSubLetter: void 0,
        consecutiveSubCount: 0
      }), this.helper({
        onlyFullSub: false,
        isFullSub: true,
        index: 0,
        subIndex: 0,
        changes: [],
        lastSubLetter: void 0,
        consecutiveSubCount: 0
      }), this.finalPasswords;
    }
  }
  const Ot = (r, e, t) => new Nt({
    substr: r,
    limit: e,
    trieRoot: t
  }).getAll(), Ut = (r, e, t) => {
    const n = r.changes.filter((u) => u.i < e).reduce((u, h) => u - h.letter.length + h.substitution.length, e), a = r.changes.filter((u) => u.i >= e && u.i <= t), i = a.reduce((u, h) => u - h.letter.length + h.substitution.length, t - e + n), o = [], c = [];
    return a.forEach((u) => {
      o.findIndex((g) => g.letter === u.letter && g.substitution === u.substitution) < 0 && (o.push({
        letter: u.letter,
        substitution: u.substitution
      }), c.push(`${u.substitution} -> ${u.letter}`));
    }), {
      i: n,
      j: i,
      subs: o,
      subDisplay: c.join(", ")
    };
  };
  class _t {
    constructor(e) {
      this.defaultMatch = e;
    }
    isAlreadyIncluded(e, t) {
      return e.some((s) => Object.entries(s).every(([n, a]) => n === "subs" || a === t[n]));
    }
    match({ password: e }) {
      const t = [], s = Ot(e, d.l33tMaxSubstitutions, d.trieNodeRoot);
      let n = false, a = true;
      return s.forEach((i) => {
        if (n) return;
        const o = this.defaultMatch({
          password: i.password,
          useLevenshtein: a
        });
        a = false, o.forEach((c) => {
          n || (n = c.i === 0 && c.j === e.length - 1);
          const u = Ut(i, c.i, c.j), h = e.slice(u.i, +u.j + 1 || 9e9), g = __spreadValues(__spreadProps(__spreadValues({}, c), {
            l33t: true,
            token: h
          }), u), b = this.isAlreadyIncluded(t, g);
          h.toLowerCase() !== c.matchedWord && !b && t.push(g);
        });
      }), t.filter((i) => i.token.length > 1);
    }
  }
  class Ft {
    constructor() {
      this.l33t = new _t(this.defaultMatch), this.reverse = new jt(this.defaultMatch);
    }
    match({ password: e }) {
      const t = [
        ...this.defaultMatch({
          password: e
        }),
        ...this.reverse.match({
          password: e
        }),
        ...this.l33t.match({
          password: e
        })
      ];
      return O(t);
    }
    defaultMatch({ password: e, useLevenshtein: t = true }) {
      const s = [], n = e.length, a = e.toLowerCase();
      return Object.keys(d.rankedDictionaries).forEach((i) => {
        const o = d.rankedDictionaries[i], c = d.rankedDictionariesMaxWordSize[i], u = Math.min(c, n);
        for (let h = 0; h < n; h += 1) {
          const g = Math.min(h + u, n);
          for (let b = h; b < g; b += 1) {
            const y = a.slice(h, +b + 1 || 9e9), f = y in o;
            let v = {};
            const T = h === 0 && b === n - 1;
            d.useLevenshteinDistance && T && !f && t && (v = Pt(y, o, d.levenshteinThreshold));
            const x = Object.keys(v).length !== 0;
            if (f || x) {
              const m = x ? v.levenshteinDistanceEntry : y, k = o[m];
              s.push(__spreadValues({
                pattern: "dictionary",
                i: h,
                j: b,
                token: e.slice(h, +b + 1 || 9e9),
                matchedWord: y,
                rank: k,
                dictionaryName: i,
                reversed: false,
                l33t: false
              }, v));
            }
          }
        }
      }), s;
    }
  }
  class $t {
    match({ password: e, regexes: t = Dt }) {
      const s = [];
      return Object.keys(t).forEach((n) => {
        const a = t[n];
        a.lastIndex = 0;
        let i;
        for (; i = a.exec(e); ) if (i) {
          const o = i[0];
          s.push({
            pattern: "regex",
            token: o,
            i: i.index,
            j: i.index + i[0].length - 1,
            regexName: n,
            regexMatch: i
          });
        }
      }), O(s);
    }
  }
  var j = {
    nCk(r, e) {
      let t = r;
      if (e > t) return 0;
      if (e === 0) return 1;
      let s = 1;
      for (let n = 1; n <= e; n += 1) s *= t, s /= n, t -= 1;
      return s;
    },
    log10(r) {
      return r === 0 ? 0 : Math.log(r) / Math.log(10);
    },
    log2(r) {
      return Math.log(r) / Math.log(2);
    },
    factorial(r) {
      let e = 1;
      for (let t = 2; t <= r; t += 1) e *= t;
      return e;
    }
  }, Wt = ({ token: r }) => {
    let e = __pow(pt, r.length);
    e === Number.POSITIVE_INFINITY && (e = Number.MAX_VALUE);
    let t;
    return r.length === 1 ? t = me + 1 : t = be + 1, Math.max(e, t);
  }, zt = ({ year: r, separator: e }) => {
    let s = Math.max(Math.abs(r - Q), ye) * 365;
    return e && (s *= 4), s;
  };
  const Yt = (r) => {
    const e = r.split(""), t = e.filter((i) => i.match(kt)).length, s = e.filter((i) => i.match(xt)).length;
    let n = 0;
    const a = Math.min(t, s);
    for (let i = 1; i <= a; i += 1) n += j.nCk(t + s, i);
    return n;
  };
  var Gt = (r) => {
    const e = r.replace(St, "");
    if (e.match(vt) || e.toLowerCase() === e) return 1;
    const t = [
      Me,
      bt,
      ve
    ], s = t.length;
    for (let n = 0; n < s; n += 1) {
      const a = t[n];
      if (e.match(a)) return 2;
    }
    return Yt(e);
  };
  const fe = (r, e) => {
    let t = 0, s = r.indexOf(e);
    for (; s >= 0; ) t += 1, s = r.indexOf(e, s + e.length);
    return t;
  }, qt = ({ sub: r, token: e }) => {
    const t = e.toLowerCase(), s = fe(t, r.substitution), n = fe(t, r.letter);
    return {
      subbedCount: s,
      unsubbedCount: n
    };
  };
  var Bt = ({ l33t: r, subs: e, token: t }) => {
    if (!r) return 1;
    let s = 1;
    return e.forEach((n) => {
      const { subbedCount: a, unsubbedCount: i } = qt({
        sub: n,
        token: t
      });
      if (a === 0 || i === 0) s *= 2;
      else {
        const o = Math.min(i, a);
        let c = 0;
        for (let u = 1; u <= o; u += 1) c += j.nCk(i + a, u);
        s *= c;
      }
    }), s;
  }, Ht = ({ rank: r, reversed: e, l33t: t, subs: s, token: n, dictionaryName: a }) => {
    const i = r, o = Gt(n), c = Bt({
      l33t: t,
      subs: s,
      token: n
    }), u = e && 2 || 1;
    let h;
    return a === "diceware" ? h = __pow(6, 5) / 2 : h = i * o * c * u, {
      baseGuesses: i,
      uppercaseVariations: o,
      l33tVariations: c,
      calculation: h
    };
  }, Vt = ({ regexName: r, regexMatch: e, token: t }) => {
    const s = {
      alphaLower: 26,
      alphaUpper: 26,
      alpha: 52,
      alphanumeric: 62,
      digits: 10,
      symbols: 33
    };
    if (r in s) return __pow(s[r], t.length);
    switch (r) {
      case "recentYear":
        return Math.max(Math.abs(parseInt(e[0], 10) - Q), ye);
    }
    return 0;
  }, Zt = ({ baseGuesses: r, repeatCount: e }) => r * e, Xt = ({ token: r, ascending: e }) => {
    const t = r.charAt(0);
    let s = 0;
    return [
      "a",
      "A",
      "z",
      "Z",
      "0",
      "1",
      "9"
    ].includes(t) ? s = 4 : t.match(/\d/) ? s = 10 : s = 26, e || (s *= 2), s * r.length;
  };
  const Kt = (r) => {
    let e = 0;
    return Object.keys(r).forEach((t) => {
      const s = r[t];
      e += s.filter((n) => !!n).length;
    }), e /= Object.entries(r).length, e;
  }, Jt = ({ token: r, graph: e, turns: t }) => {
    const s = Object.keys(d.graphs[e]).length, n = Kt(d.graphs[e]);
    let a = 0;
    const i = r.length;
    for (let o = 2; o <= i; o += 1) {
      const c = Math.min(t, o - 1);
      for (let u = 1; u <= c; u += 1) a += j.nCk(o - 1, u - 1) * s * __pow(n, u);
    }
    return a;
  };
  var Qt = ({ graph: r, token: e, shiftedCount: t, turns: s }) => {
    let n = Jt({
      token: e,
      graph: r,
      turns: s
    });
    if (t) {
      const a = e.length - t;
      if (t === 0 || a === 0) n *= 2;
      else {
        let i = 0;
        for (let o = 1; o <= Math.min(t, a); o += 1) i += j.nCk(t + a, o);
        n *= i;
      }
    }
    return Math.round(n);
  }, es = () => Et;
  const ts = (r, e) => {
    let t = 1;
    return r.token.length < e.length && (r.token.length === 1 ? t = me : t = be), t;
  }, ge = {
    bruteforce: Wt,
    date: zt,
    dictionary: Ht,
    regex: Vt,
    repeat: Zt,
    sequence: Xt,
    spatial: Qt,
    separator: es
  }, ss = (r, e) => ge[r] ? ge[r](e) : d.matchers[r] && "scoring" in d.matchers[r] ? d.matchers[r].scoring(e) : 0;
  var ns = (r, e) => {
    const t = {};
    if ("guesses" in r && r.guesses != null) return r;
    const s = ts(r, e), n = ss(r.pattern, r);
    let a = 0;
    typeof n == "number" ? a = n : r.pattern === "dictionary" && (a = n.calculation, t.baseGuesses = n.baseGuesses, t.uppercaseVariations = n.uppercaseVariations, t.l33tVariations = n.l33tVariations);
    const i = Math.max(a, s);
    return __spreadProps(__spreadValues(__spreadValues({}, r), t), {
      guesses: i,
      guessesLog10: j.log10(i)
    });
  };
  const E = {
    password: "",
    optimal: {},
    excludeAdditive: false,
    separatorRegex: void 0,
    fillArray(r, e) {
      const t = [];
      for (let s = 0; s < r; s += 1) {
        let n = [];
        e === "object" && (n = {}), t.push(n);
      }
      return t;
    },
    makeBruteforceMatch(r, e) {
      return {
        pattern: "bruteforce",
        token: this.password.slice(r, +e + 1 || 9e9),
        i: r,
        j: e
      };
    },
    update(r, e) {
      const t = r.j, s = ns(r, this.password);
      let n = s.guesses;
      e > 1 && (n *= this.optimal.pi[s.i - 1][e - 1]);
      let a = j.factorial(e) * n;
      this.excludeAdditive || (a += __pow(mt, e - 1));
      let i = false;
      Object.keys(this.optimal.g[t]).forEach((o) => {
        const c = this.optimal.g[t][o];
        parseInt(o, 10) <= e && c <= a && (i = true);
      }), i || (this.optimal.g[t][e] = a, this.optimal.m[t][e] = s, this.optimal.pi[t][e] = n);
    },
    bruteforceUpdate(r) {
      let e = this.makeBruteforceMatch(0, r);
      this.update(e, 1);
      for (let t = 1; t <= r; t += 1) {
        e = this.makeBruteforceMatch(t, r);
        const s = this.optimal.m[t - 1];
        Object.keys(s).forEach((n) => {
          s[n].pattern !== "bruteforce" && this.update(e, parseInt(n, 10) + 1);
        });
      }
    },
    unwind(r) {
      const e = [];
      let t = r - 1, s = 0, n = 1 / 0;
      const a = this.optimal.g[t];
      for (a && Object.keys(a).forEach((i) => {
        const o = a[i];
        o < n && (s = parseInt(i, 10), n = o);
      }); t >= 0; ) {
        const i = this.optimal.m[t][s];
        e.unshift(i), t = i.i - 1, s -= 1;
      }
      return e;
    }
  };
  var J = {
    mostGuessableMatchSequence(r, e, t = false) {
      E.password = r, E.excludeAdditive = t;
      const s = r.length;
      let n = E.fillArray(s, "array");
      e.forEach((c) => {
        n[c.j].push(c);
      }), n = n.map((c) => c.sort((u, h) => u.i - h.i)), E.optimal = {
        m: E.fillArray(s, "object"),
        pi: E.fillArray(s, "object"),
        g: E.fillArray(s, "object")
      };
      for (let c = 0; c < s; c += 1) n[c].forEach((u) => {
        u.i > 0 ? Object.keys(E.optimal.m[u.i - 1]).forEach((h) => {
          E.update(u, parseInt(h, 10) + 1);
        }) : E.update(u, 1);
      }), E.bruteforceUpdate(c);
      const a = E.unwind(s), i = a.length, o = this.getGuesses(r, i);
      return {
        password: r,
        guesses: o,
        guessesLog10: j.log10(o),
        sequence: a
      };
    },
    getGuesses(r, e) {
      const t = r.length;
      let s = 0;
      return r.length === 0 ? s = 1 : s = E.optimal.g[t - 1][e], s;
    }
  };
  class rs {
    match({ password: e, omniMatch: t }) {
      const s = [];
      let n = 0;
      for (; n < e.length; ) {
        const i = this.getGreedyMatch(e, n), o = this.getLazyMatch(e, n);
        if (i == null) break;
        const { match: c, baseToken: u } = this.setMatchToken(i, o);
        if (c) {
          const h = c.index + c[0].length - 1, g = this.getBaseGuesses(u, t);
          s.push(this.normalizeMatch(u, h, c, g)), n = h + 1;
        }
      }
      return s.some((i) => i instanceof Promise) ? Promise.all(s) : s;
    }
    normalizeMatch(e, t, s, n) {
      const a = {
        pattern: "repeat",
        i: s.index,
        j: t,
        token: s[0],
        baseToken: e,
        baseGuesses: 0,
        repeatCount: s[0].length / e.length
      };
      return n instanceof Promise ? n.then((i) => __spreadProps(__spreadValues({}, a), {
        baseGuesses: i
      })) : __spreadProps(__spreadValues({}, a), {
        baseGuesses: n
      });
    }
    getGreedyMatch(e, t) {
      const s = /(.+)\1+/g;
      return s.lastIndex = t, s.exec(e);
    }
    getLazyMatch(e, t) {
      const s = /(.+?)\1+/g;
      return s.lastIndex = t, s.exec(e);
    }
    setMatchToken(e, t) {
      const s = /^(.+?)\1+$/;
      let n, a = "";
      if (t && e[0].length > t[0].length) {
        n = e;
        const i = s.exec(n[0]);
        i && (a = i[1]);
      } else n = t, n && (a = n[1]);
      return {
        match: n,
        baseToken: a
      };
    }
    getBaseGuesses(e, t) {
      const s = t.match(e);
      return s instanceof Promise ? s.then((a) => J.mostGuessableMatchSequence(e, a).guesses) : J.mostGuessableMatchSequence(e, s).guesses;
    }
  }
  class as {
    constructor() {
      this.MAX_DELTA = 5;
    }
    match({ password: e }) {
      const t = [];
      if (e.length === 1) return [];
      let s = 0, n = null;
      const a = e.length;
      for (let i = 1; i < a; i += 1) {
        const o = e.charCodeAt(i) - e.charCodeAt(i - 1);
        if (n == null && (n = o), o !== n) {
          const c = i - 1;
          this.update({
            i: s,
            j: c,
            delta: n,
            password: e,
            result: t
          }), s = c, n = o;
        }
      }
      return this.update({
        i: s,
        j: a - 1,
        delta: n,
        password: e,
        result: t
      }), t;
    }
    update({ i: e, j: t, delta: s, password: n, result: a }) {
      if (t - e > 1 || Math.abs(s) === 1) {
        const i = Math.abs(s);
        if (i > 0 && i <= this.MAX_DELTA) {
          const o = n.slice(e, +t + 1 || 9e9), { sequenceName: c, sequenceSpace: u } = this.getSequence(o);
          return a.push({
            pattern: "sequence",
            i: e,
            j: t,
            token: n.slice(e, +t + 1 || 9e9),
            sequenceName: c,
            sequenceSpace: u,
            ascending: s > 0
          });
        }
      }
      return null;
    }
    getSequence(e) {
      let t = "unicode", s = 26;
      return Mt.test(e) ? (t = "lower", s = 26) : yt.test(e) ? (t = "upper", s = 26) : wt.test(e) && (t = "digits", s = 10), {
        sequenceName: t,
        sequenceSpace: s
      };
    }
  }
  class is {
    constructor() {
      this.SHIFTED_RX = /[~!@#$%^&*()_+QWERTYUIOP{}|ASDFGHJKL:"ZXCVBNM<>?]/;
    }
    match({ password: e }) {
      const t = [];
      return Object.keys(d.graphs).forEach((s) => {
        const n = d.graphs[s];
        K(t, this.helper(e, n, s));
      }), O(t);
    }
    checkIfShifted(e, t, s) {
      return !e.includes("keypad") && this.SHIFTED_RX.test(t.charAt(s)) ? 1 : 0;
    }
    helper(e, t, s) {
      let n;
      const a = [];
      let i = 0;
      const o = e.length;
      for (; i < o - 1; ) {
        let c = i + 1, u = null, h = 0;
        for (n = this.checkIfShifted(s, e, i); ; ) {
          const g = e.charAt(c - 1), b = t[g] || [];
          let y = false, f = -1, v = -1;
          if (c < o) {
            const T = e.charAt(c), x = b.length;
            for (let m = 0; m < x; m += 1) {
              const k = b[m];
              if (v += 1, k) {
                const S = k.indexOf(T);
                if (S !== -1) {
                  y = true, f = v, S === 1 && (n += 1), u !== f && (h += 1, u = f);
                  break;
                }
              }
            }
          }
          if (y) c += 1;
          else {
            c - i > 2 && a.push({
              pattern: "spatial",
              i,
              j: c - 1,
              token: e.slice(i, c),
              graph: s,
              turns: h,
              shiftedCount: n
            }), i = c;
            break;
          }
        }
      }
      return a;
    }
  }
  const os = new RegExp(`[${xe.join("")}]`);
  class W {
    static getMostUsedSeparatorChar(e) {
      const t = [
        ...e.split("").filter((n) => os.test(n)).reduce((n, a) => {
          const i = n.get(a);
          return i ? n.set(a, i + 1) : n.set(a, 1), n;
        }, /* @__PURE__ */ new Map()).entries()
      ].sort(([n, a], [i, o]) => o - a);
      if (!t.length) return;
      const s = t[0];
      if (!(s[1] < 2)) return s[0];
    }
    static getSeparatorRegex(e) {
      return new RegExp(`([^${e}
])(${e})(?!${e})`, "g");
    }
    match({ password: e }) {
      const t = [];
      if (e.length === 0) return t;
      const s = W.getMostUsedSeparatorChar(e);
      if (s === void 0) return t;
      const n = W.getSeparatorRegex(s);
      for (const a of e.matchAll(n)) {
        if (a.index === void 0) continue;
        const i = a.index + 1;
        t.push({
          pattern: "separator",
          token: s,
          i,
          j: i
        });
      }
      return t;
    }
  }
  class cs {
    constructor() {
      this.matchers = {
        date: Tt,
        dictionary: Ft,
        regex: $t,
        repeat: rs,
        sequence: as,
        spatial: is,
        separator: W
      };
    }
    match(e) {
      const t = [], s = [];
      return [
        ...Object.keys(this.matchers),
        ...Object.keys(d.matchers)
      ].forEach((a) => {
        if (!this.matchers[a] && !d.matchers[a]) return;
        const i = this.matchers[a] ? this.matchers[a] : d.matchers[a].Matching, c = new i().match({
          password: e,
          omniMatch: this
        });
        c instanceof Promise ? (c.then((u) => {
          K(t, u);
        }), s.push(c)) : K(t, c);
      }), s.length > 0 ? new Promise((a, i) => {
        Promise.all(s).then(() => {
          a(O(t));
        }).catch((o) => {
          i(o);
        });
      }) : O(t);
    }
  }
  const ke = 1, Se = ke * 60, we = Se * 60, De = we * 24, Ee = De * 31, Te = Ee * 12, ls = Te * 100, X = {
    second: ke,
    minute: Se,
    hour: we,
    day: De,
    month: Ee,
    year: Te,
    century: ls
  };
  class us {
    translate(e, t) {
      let s = e;
      t !== void 0 && t !== 1 && (s += "s");
      const { timeEstimation: n } = d.translations;
      return n[s].replace("{base}", `${t}`);
    }
    estimateAttackTimes(e) {
      const t = {
        onlineThrottling100PerHour: e / 0.027777777777777776,
        onlineNoThrottling10PerSecond: e / 10,
        offlineSlowHashing1e4PerSecond: e / 1e4,
        offlineFastHashing1e10PerSecond: e / 1e10
      }, s = {
        onlineThrottling100PerHour: "",
        onlineNoThrottling10PerSecond: "",
        offlineSlowHashing1e4PerSecond: "",
        offlineFastHashing1e10PerSecond: ""
      };
      return Object.keys(t).forEach((n) => {
        const a = t[n];
        s[n] = this.displayTime(a);
      }), {
        crackTimesSeconds: t,
        crackTimesDisplay: s,
        score: this.guessesToScore(e)
      };
    }
    guessesToScore(e) {
      return e < 1005 ? 0 : e < 1000005 ? 1 : e < 100000005 ? 2 : e < 1e10 + 5 ? 3 : 4;
    }
    displayTime(e) {
      let t = "centuries", s;
      const n = Object.keys(X), a = n.findIndex((i) => e < X[i]);
      return a > -1 && (t = n[a - 1], a !== 0 ? s = Math.round(e / X[t]) : t = "ltSecond"), this.translate(t, s);
    }
  }
  var hs = () => null, ds = () => ({
    warning: d.translations.warnings.dates,
    suggestions: [
      d.translations.suggestions.dates
    ]
  });
  const fs = (r, e) => {
    let t = null;
    return e && !r.l33t && !r.reversed ? r.rank <= 10 ? t = d.translations.warnings.topTen : r.rank <= 100 ? t = d.translations.warnings.topHundred : t = d.translations.warnings.common : r.guessesLog10 <= 4 && (t = d.translations.warnings.similarToCommon), t;
  }, gs = (r, e) => {
    let t = null;
    return e && (t = d.translations.warnings.wordByItself), t;
  }, ps = (r, e) => e ? d.translations.warnings.namesByThemselves : d.translations.warnings.commonNames, ms = (r, e) => {
    let t = null;
    const s = r.dictionaryName, n = s === "lastnames" || s.toLowerCase().includes("firstnames");
    return s === "passwords" ? t = fs(r, e) : s.includes("wikipedia") ? t = gs(r, e) : n ? t = ps(r, e) : s === "userInputs" && (t = d.translations.warnings.userInputs), t;
  };
  var bs = (r, e) => {
    const t = ms(r, e), s = [], n = r.token;
    return n.match(Me) ? s.push(d.translations.suggestions.capitalization) : n.match(ve) && n.toLowerCase() !== n && s.push(d.translations.suggestions.allUppercase), r.reversed && r.token.length >= 4 && s.push(d.translations.suggestions.reverseWords), r.l33t && s.push(d.translations.suggestions.l33t), {
      warning: t,
      suggestions: s
    };
  }, ys = (r) => r.regexName === "recentYear" ? {
    warning: d.translations.warnings.recentYears,
    suggestions: [
      d.translations.suggestions.recentYears,
      d.translations.suggestions.associatedYears
    ]
  } : {
    warning: null,
    suggestions: []
  }, Ms = (r) => {
    let e = d.translations.warnings.extendedRepeat;
    return r.baseToken.length === 1 && (e = d.translations.warnings.simpleRepeat), {
      warning: e,
      suggestions: [
        d.translations.suggestions.repeated
      ]
    };
  }, vs = () => ({
    warning: d.translations.warnings.sequences,
    suggestions: [
      d.translations.suggestions.sequences
    ]
  }), xs = (r) => {
    let e = d.translations.warnings.keyPattern;
    return r.turns === 1 && (e = d.translations.warnings.straightRow), {
      warning: e,
      suggestions: [
        d.translations.suggestions.longerKeyboardPattern
      ]
    };
  }, ks = () => null;
  const pe = {
    warning: null,
    suggestions: []
  };
  class Ss {
    constructor() {
      this.matchers = {
        bruteforce: hs,
        date: ds,
        dictionary: bs,
        regex: ys,
        repeat: Ms,
        sequence: vs,
        spatial: xs,
        separator: ks
      }, this.defaultFeedback = {
        warning: null,
        suggestions: []
      }, this.setDefaultSuggestions();
    }
    setDefaultSuggestions() {
      this.defaultFeedback.suggestions.push(d.translations.suggestions.useWords, d.translations.suggestions.noNeed);
    }
    getFeedback(e, t) {
      if (t.length === 0) return this.defaultFeedback;
      if (e > 2) return pe;
      const s = d.translations.suggestions.anotherWord, n = this.getLongestMatch(t);
      let a = this.getMatchFeedback(n, t.length === 1);
      return a != null ? a.suggestions.unshift(s) : a = {
        warning: null,
        suggestions: [
          s
        ]
      }, a;
    }
    getLongestMatch(e) {
      let t = e[0];
      return e.slice(1).forEach((n) => {
        n.token.length > t.token.length && (t = n);
      }), t;
    }
    getMatchFeedback(e, t) {
      return this.matchers[e.pattern] ? this.matchers[e.pattern](e, t) : d.matchers[e.pattern] && "feedback" in d.matchers[e.pattern] ? d.matchers[e.pattern].feedback(e, t) : pe;
    }
  }
  const Ae = () => (/* @__PURE__ */ new Date()).getTime(), ws = (r, e, t) => {
    const s = new Ss(), n = new us(), a = J.mostGuessableMatchSequence(e, r), i = Ae() - t, o = n.estimateAttackTimes(a.guesses);
    return __spreadProps(__spreadValues(__spreadValues({
      calcTime: i
    }, a), o), {
      feedback: s.getFeedback(o.score, a.sequence)
    });
  }, Ds = (r, e) => new cs().match(r), Es = (r, e) => {
    const t = Ae(), s = Ds(r);
    if (s instanceof Promise) throw new Error("You are using a Promised matcher, please use `zxcvbnAsync` for it.");
    return ws(s, r, t);
  };
  Os = function(r, e) {
    const t = G({
      deptId: "",
      userName: "",
      phone: "",
      state: true,
      skipCount: 1,
      maxResultCount: 10
    }), s = D(), n = D(), a = D([]), i = D(false), o = D(), c = D({}), { switchStyle: u } = tt(), h = D(), g = D([]), b = D(true), y = D(0), f = G({
      total: 0,
      pageSize: 10,
      currentPage: 1,
      background: true
    }), v = [
      {
        label: "\u7528\u6237\u5934\u50CF",
        prop: "avatar",
        cellRenderer: ({ row: l }) => I(q("el-image"), {
          fit: "cover",
          "preview-teleported": true,
          src: H(l.icon, V),
          "preview-src-list": Array.of(H(l.avatar, V)),
          class: "w-[24px] h-[24px] rounded-full align-middle"
        }, null)
      },
      {
        label: "\u7528\u6237\u8D26\u53F7",
        prop: "userName"
      },
      {
        label: "\u7528\u6237\u6635\u79F0",
        prop: "nick"
      },
      {
        label: "\u6027\u522B",
        prop: "sex",
        cellRenderer: ({ row: l, props: p }) => I(q("el-tag"), {
          size: p.size,
          type: l.sex === "Woman" ? "danger" : null,
          effect: "plain"
        }, {
          default: () => [
            l.sex === "Woman" ? "\u5973" : "\u7537"
          ]
        })
      },
      {
        label: "\u90E8\u95E8",
        prop: "deptName"
      },
      {
        label: "\u624B\u673A\u53F7\u7801",
        prop: "phone",
        formatter: ({ phone: l }) => l == null ? "-" : Ye(l, {
          start: 3,
          end: 6
        })
      },
      {
        label: "\u72B6\u6001",
        prop: "state",
        cellRenderer: (l) => {
          var _a;
          return I(q("el-switch"), {
            size: l.props.size === "small" ? "small" : "default",
            loading: (_a = c.value[l.index]) == null ? void 0 : _a.loading,
            modelValue: l.row.state,
            "onUpdate:modelValue": (p) => l.row.state = p,
            "active-value": true,
            "inactive-value": false,
            "active-text": "\u5DF2\u542F\u7528",
            "inactive-text": "\u5DF2\u505C\u7528",
            "inline-prompt": true,
            style: u.value,
            onChange: () => A(l)
          }, null);
        }
      },
      {
        sortable: "custom",
        label: "\u521B\u5EFA\u65F6\u95F4",
        prop: "creationTime",
        formatter: ({ creationTime: l }) => Ge(l).format("YYYY-MM-DD HH:mm:ss")
      },
      {
        label: "\u64CD\u4F5C",
        fixed: "right",
        width: 180,
        slot: "operation"
      }
    ], T = Fe(() => [
      "!h-[20px]",
      "reset-margin",
      "!text-gray-500",
      "dark:!text-white",
      "dark:hover:!text-primary"
    ]), x = G({
      password: ""
    }), m = [
      {
        color: "#e74242",
        text: "\u975E\u5E38\u5F31"
      },
      {
        color: "#EFBD47",
        text: "\u5F31"
      },
      {
        color: "#ffa500",
        text: "\u4E00\u822C"
      },
      {
        color: "#1bbf1b",
        text: "\u5F3A"
      },
      {
        color: "#008000",
        text: "\u975E\u5E38\u5F3A"
      }
    ], k = D(), S = D([]);
    function A({ row: l, index: p }) {
      qe.confirm(`\u786E\u8BA4\u8981<strong>${l.state === 0 ? "\u505C\u7528" : "\u542F\u7528"}</strong><strong style='color:var(--el-color-primary)'>${l.userName}</strong>\u7528\u6237\u5417?`, "\u7CFB\u7EDF\u63D0\u793A", {
        confirmButtonText: "\u786E\u5B9A",
        cancelButtonText: "\u53D6\u6D88",
        type: "warning",
        dangerouslyUseHTMLString: true,
        draggable: true
      }).then(() => __async(this, null, function* () {
        c.value[p] = Object.assign({}, c.value[p], {
          loading: true
        }), yield rt(l.id, l.state), c.value[p] = Object.assign({}, c.value[p], {
          loading: false
        }), L("\u5DF2\u6210\u529F\u4FEE\u6539\u7528\u6237\u72B6\u6001", {
          type: "success"
        });
      })).catch(() => {
        l.state === 0 ? l.state = 1 : l.state = 0;
      });
    }
    function _(l) {
    }
    function F(l) {
      return __async(this, null, function* () {
        yield oe([
          l.id
        ]), L(`\u60A8\u5220\u9664\u4E86\u7528\u6237\u7F16\u53F7\u4E3A${l.id}\u7684\u8FD9\u6761\u6570\u636E`, {
          type: "success"
        }), C();
      });
    }
    function P(l) {
      t.maxResultCount = l, f.pageSize = l, ae(() => {
        C();
      });
    }
    function N(l) {
      t.skipCount = l, f.currentPage = l, ae(() => {
        C();
      });
    }
    function Ce({ prop: l, order: p }) {
      t.sorting = `${l} ${p === "ascending" ? "ASC" : "DESC"}`, C();
    }
    function Ie(l) {
      y.value = l.length, r.value.setAdaptive();
    }
    function Re() {
      y.value = 0, r.value.getTableRef().clearSelection();
    }
    function Pe() {
      return __async(this, null, function* () {
        const l = r.value.getTableRef().getSelectionRows(), p = Be(l, "id");
        yield oe(p), L(`\u5DF2\u5220\u9664\u7528\u6237\u7F16\u53F7\u4E3A ${p} \u7684\u6570\u636E`, {
          type: "success"
        }), r.value.getTableRef().clearSelection(), C();
      });
    }
    function C() {
      return __async(this, null, function* () {
        i.value = true;
        const { data: l } = yield at(He(t));
        a.value = l.items, f.total = l.totalCount, setTimeout(() => {
          i.value = false;
        }, 500);
      });
    }
    const Le = (l) => {
      l && (l.resetFields(), t.deptId = null, e.value.onTreeReset(), C());
    };
    function je({ id: l, selected: p }) {
      t.deptId = p ? l : null, C();
    }
    function ee(l) {
      if (!l || !l.length) return;
      const p = [];
      for (let M = 0; M < l.length; M++) l[M].disabled = l[M].state === 0, ee(l[M].children), p.push(l[M]);
      return p;
    }
    function Ne(l = "\u65B0\u589E", p) {
      return __async(this, null, function* () {
        var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
        let M = null;
        l == "\u4FEE\u6539" && (M = (yield it(p == null ? void 0 : p.id)).data), B({
          title: `${l}\u7528\u6237`,
          props: {
            formInline: {
              title: l,
              higherDeptOptions: ee(h.value),
              deptId: (_a = M == null ? void 0 : M.deptId) != null ? _a : null,
              nick: (_b = M == null ? void 0 : M.nick) != null ? _b : "",
              userName: (_c = M == null ? void 0 : M.userName) != null ? _c : "",
              password: (_d = M == null ? void 0 : M.password) != null ? _d : "",
              phone: (_e = M == null ? void 0 : M.phone) != null ? _e : null,
              email: (_f = M == null ? void 0 : M.email) != null ? _f : "",
              sex: (_g = M == null ? void 0 : M.sex) != null ? _g : "Unknown",
              state: (_h = M == null ? void 0 : M.state) != null ? _h : true,
              remark: (_i = M == null ? void 0 : M.remark) != null ? _i : "",
              roleIds: (_j = M == null ? void 0 : M.roles) == null ? void 0 : _j.map((w) => w.id),
              roleOptions: S.value
            }
          },
          width: "46%",
          draggable: true,
          fullscreen: $(),
          fullscreenIcon: true,
          closeOnClickModal: false,
          contentRenderer: () => ie(et, {
            ref: s
          }),
          beforeSure: (w, { options: z }) => {
            const se = s.value.getRef(), Y = z.props.formInline;
            function ne() {
              L(`\u60A8${l}\u4E86\u7528\u6237\u540D\u79F0\u4E3A${Y.userName}\u7684\u7528\u6237`, {
                type: "success"
              }), w(), C();
            }
            se.validate((_e2) => __async(this, null, function* () {
              _e2 && (l === "\u65B0\u589E" ? (yield ot(Y), ne()) : (yield ct(p == null ? void 0 : p.id, Y), ne()));
            }));
          }
        });
      });
    }
    const te = D();
    function Oe(l) {
      B({
        title: "\u88C1\u526A\u3001\u4E0A\u4F20\u5934\u50CF",
        width: "40%",
        closeOnClickModal: false,
        fullscreen: $(),
        contentRenderer: () => ie(st, {
          ref: te,
          imgSrc: H(l.icon, V),
          onCropper: (p) => o.value = p
        }),
        beforeSure: (p) => {
          const M = Ve({
            file: o.value
          });
          nt(M).then((w) => __async(this, null, function* () {
            let z = {
              userId: l.id,
              icon: w.data[0].id
            };
            lt(z).then((se) => {
              L("\u5934\u50CF\u66F4\u65B0\u6210\u529F", {
                type: "success"
              }), p(), C();
            });
          })).catch((w) => {
            L(`\u5934\u50CF\u66F4\u65B0\u5F02\u5E38 ${w}`, {
              type: "error"
            });
          });
        },
        closeCallBack: () => te.value.hidePopover()
      });
    }
    $e(x, ({ password: l }) => k.value = We(l) ? -1 : Es(l).score);
    function Ue(l) {
      B({
        title: `\u91CD\u7F6E ${l.userName} \u7528\u6237\u7684\u5BC6\u7801`,
        width: "30%",
        draggable: true,
        closeOnClickModal: false,
        fullscreen: $(),
        contentRenderer: () => I(Qe, null, [
          I(Ze, {
            ref: n,
            model: x
          }, {
            default: () => [
              I(Xe, {
                prop: "password",
                rules: [
                  {
                    required: true,
                    message: "\u8BF7\u8F93\u5165\u65B0\u5BC6\u7801",
                    trigger: "blur"
                  }
                ]
              }, {
                default: () => [
                  I(Ke, {
                    clearable: true,
                    "show-password": true,
                    type: "password",
                    modelValue: x.password,
                    "onUpdate:modelValue": (p) => x.password = p,
                    placeholder: "\u8BF7\u8F93\u5165\u65B0\u5BC6\u7801"
                  }, null)
                ]
              })
            ]
          }),
          I("div", {
            class: "mt-4 flex"
          }, [
            m.map(({ color: p, text: M }, w) => I("div", {
              class: "w-[19vw]",
              style: {
                marginLeft: w !== 0 ? "4px" : 0
              }
            }, [
              I(Je, {
                striped: true,
                "striped-flow": true,
                duration: k.value === w ? 6 : 0,
                percentage: k.value >= w ? 100 : 0,
                color: p,
                "stroke-width": 10,
                "show-text": false
              }, null),
              I("p", {
                class: "text-center",
                style: {
                  color: k.value === w ? p : ""
                }
              }, [
                M
              ])
            ]))
          ])
        ]),
        closeCallBack: () => x.password = "",
        beforeSure: (p) => {
          n.value.validate((M) => __async(this, null, function* () {
            M && (yield ut(l.id, x.password), L(`\u5DF2\u6210\u529F\u91CD\u7F6E ${l.userName} \u7528\u6237\u7684\u5BC6\u7801`, {
              type: "success"
            }), p(), C());
          }));
        }
      });
    }
    return ze(() => __async(this, null, function* () {
      b.value = true;
      const { data: l } = yield dt();
      h.value = re(l.items), g.value = re(l.items), b.value = false, S.value = (yield ht()).data.items;
    })), {
      form: t,
      loading: i,
      columns: v,
      dataList: a,
      treeData: g,
      treeLoading: b,
      selectedNum: y,
      pagination: f,
      buttonClass: T,
      deviceDetection: $,
      onSearch: C,
      resetForm: Le,
      onbatchDel: Pe,
      openDialog: Ne,
      onTreeSelect: je,
      handleUpdate: _,
      handleDelete: F,
      handleUpload: Oe,
      handleReset: Ue,
      handleSortChange: Ce,
      handleSizeChange: P,
      onSelectionCancel: Re,
      handleCurrentChange: N,
      handleSelectionChange: Ie
    };
  };
}));
export {
  __tla,
  Os as useUser
};
