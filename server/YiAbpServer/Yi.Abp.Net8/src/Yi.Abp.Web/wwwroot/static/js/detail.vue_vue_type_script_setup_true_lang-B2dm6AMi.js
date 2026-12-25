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
import { v as ue, g as se, b as x, d as ne, y as de, q as oe, J as pe, aV as he, r as D, o as H, c as $, i as E, Q as fe, R as ye, h as me, e as ve, __tla as __tla_0 } from "./index-DwPguoBM.js";
let Se;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch (e) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  var _ = {
    d: (e, t) => {
      for (var n in t) _.o(t, n) && !_.o(e, n) && Object.defineProperty(e, n, {
        enumerable: true,
        get: t[n]
      });
    },
    o: (e, t) => Object.prototype.hasOwnProperty.call(e, t)
  }, ae = {};
  function R(e, t) {
    (t == null || t > e.length) && (t = e.length);
    for (var n = 0, l = new Array(t); n < t; n++) l[n] = e[n];
    return l;
  }
  function re(e, t) {
    if (e) {
      if (typeof e == "string") return R(e, t);
      var n = Object.prototype.toString.call(e).slice(8, -1);
      return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? R(e, t) : void 0;
    }
  }
  function F(e) {
    return function(t) {
      if (Array.isArray(t)) return R(t);
    }(e) || function(t) {
      if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
    }(e) || re(e) || function() {
      throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
    }();
  }
  function I(e, t, n) {
    return t in e ? Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    }) : e[t] = n, e;
  }
  _.d(ae, {
    Z: () => we
  });
  const a = (W = {
    computed: () => ue,
    createTextVNode: () => se,
    createVNode: () => x,
    defineComponent: () => ne,
    reactive: () => de,
    ref: () => oe,
    watch: () => pe,
    watchEffect: () => he
  }, M = {}, _.d(M, W), M), ge = (0, a.defineComponent)({
    props: {
      data: {
        required: true,
        type: String
      },
      onClick: Function
    },
    render: function() {
      var e = this.data, t = this.onClick;
      return (0, a.createVNode)("span", {
        class: "vjs-tree-brackets",
        onClick: t
      }, [
        e
      ]);
    }
  }), be = (0, a.defineComponent)({
    emits: [
      "change",
      "update:modelValue"
    ],
    props: {
      checked: {
        type: Boolean,
        default: false
      },
      isMultiple: Boolean,
      onChange: Function
    },
    setup: function(e, t) {
      var n = t.emit;
      return {
        uiType: (0, a.computed)(function() {
          return e.isMultiple ? "checkbox" : "radio";
        }),
        model: (0, a.computed)({
          get: function() {
            return e.checked;
          },
          set: function(l) {
            return n("update:modelValue", l);
          }
        })
      };
    },
    render: function() {
      var e = this.uiType, t = this.model, n = this.$emit;
      return (0, a.createVNode)("label", {
        class: [
          "vjs-check-controller",
          t ? "is-checked" : ""
        ],
        onClick: function(l) {
          return l.stopPropagation();
        }
      }, [
        (0, a.createVNode)("span", {
          class: "vjs-check-controller-inner is-".concat(e)
        }, null),
        (0, a.createVNode)("input", {
          checked: t,
          class: "vjs-check-controller-original is-".concat(e),
          type: e,
          onChange: function() {
            return n("change", t);
          }
        }, null)
      ]);
    }
  }), Ce = (0, a.defineComponent)({
    props: {
      nodeType: {
        required: true,
        type: String
      },
      onClick: Function
    },
    render: function() {
      var e = this.nodeType, t = this.onClick, n = e === "objectStart" || e === "arrayStart";
      return n || e === "objectCollapsed" || e === "arrayCollapsed" ? (0, a.createVNode)("span", {
        class: "vjs-carets vjs-carets-".concat(n ? "open" : "close"),
        onClick: t
      }, [
        (0, a.createVNode)("svg", {
          viewBox: "0 0 1024 1024",
          focusable: "false",
          "data-icon": "caret-down",
          width: "1em",
          height: "1em",
          fill: "currentColor",
          "aria-hidden": "true"
        }, [
          (0, a.createVNode)("path", {
            d: "M840.4 300H183.6c-19.7 0-30.7 20.8-18.5 35l328.4 380.8c9.4 10.9 27.5 10.9 37 0L858.9 335c12.2-14.2 1.2-35-18.5-35z"
          }, null)
        ])
      ]) : null;
    }
  });
  var W, M;
  function Q(e) {
    return Q = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
      return typeof t;
    } : function(t) {
      return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
    }, Q(e);
  }
  function le(e) {
    return Object.prototype.toString.call(e).slice(8, -1).toLowerCase();
  }
  function O(e) {
    var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "root", n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 0, l = arguments.length > 3 ? arguments[3] : void 0, p = l || {}, y = p.key, C = p.index, s = p.type, g = s === void 0 ? "content" : s, f = p.showComma, m = f !== void 0 && f, k = p.length, N = k === void 0 ? 1 : k, V = le(e);
    if (V === "array") {
      var T = G(e.map(function(b, u, o) {
        return O(b, "".concat(t, "[").concat(u, "]"), n + 1, {
          index: u,
          showComma: u !== o.length - 1,
          length: N,
          type: g
        });
      }));
      return [
        O("[", t, n, {
          showComma: false,
          key: y,
          length: e.length,
          type: "arrayStart"
        })[0]
      ].concat(T, O("]", t, n, {
        showComma: m,
        length: e.length,
        type: "arrayEnd"
      })[0]);
    }
    if (V === "object") {
      var S = Object.keys(e), L = G(S.map(function(b, u, o) {
        return O(e[b], /^[a-zA-Z_]\w*$/.test(b) ? "".concat(t, ".").concat(b) : "".concat(t, '["').concat(b, '"]'), n + 1, {
          key: b,
          showComma: u !== o.length - 1,
          length: N,
          type: g
        });
      }));
      return [
        O("{", t, n, {
          showComma: false,
          key: y,
          index: C,
          length: S.length,
          type: "objectStart"
        })[0]
      ].concat(L, O("}", t, n, {
        showComma: m,
        length: S.length,
        type: "objectEnd"
      })[0]);
    }
    return [
      {
        content: e,
        level: n,
        key: y,
        index: C,
        path: t,
        showComma: m,
        length: N,
        type: g
      }
    ];
  }
  function G(e) {
    if (typeof Array.prototype.flat == "function") return e.flat();
    for (var t = F(e), n = []; t.length; ) {
      var l = t.shift();
      Array.isArray(l) ? t.unshift.apply(t, F(l)) : n.push(l);
    }
    return n;
  }
  function J(e) {
    var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : /* @__PURE__ */ new WeakMap();
    if (e == null) return e;
    if (e instanceof Date) return new Date(e);
    if (e instanceof RegExp) return new RegExp(e);
    if (Q(e) !== "object") return e;
    if (t.get(e)) return t.get(e);
    if (Array.isArray(e)) {
      var n = e.map(function(y) {
        return J(y, t);
      });
      return t.set(e, n), n;
    }
    var l = {};
    for (var p in e) l[p] = J(e[p], t);
    return t.set(e, l), l;
  }
  function X(e, t) {
    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var l = Object.getOwnPropertySymbols(e);
      t && (l = l.filter(function(p) {
        return Object.getOwnPropertyDescriptor(e, p).enumerable;
      })), n.push.apply(n, l);
    }
    return n;
  }
  function ee(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t] != null ? arguments[t] : {};
      t % 2 ? X(Object(n), true).forEach(function(l) {
        I(e, l, n[l]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : X(Object(n)).forEach(function(l) {
        Object.defineProperty(e, l, Object.getOwnPropertyDescriptor(n, l));
      });
    }
    return e;
  }
  var ce = {
    showLength: {
      type: Boolean,
      default: false
    },
    showDoubleQuotes: {
      type: Boolean,
      default: true
    },
    renderNodeKey: Function,
    renderNodeValue: Function,
    selectableType: String,
    showSelectController: {
      type: Boolean,
      default: false
    },
    showLine: {
      type: Boolean,
      default: true
    },
    showLineNumber: {
      type: Boolean,
      default: false
    },
    selectOnClickNode: {
      type: Boolean,
      default: true
    },
    nodeSelectable: {
      type: Function,
      default: function() {
        return true;
      }
    },
    highlightSelectedNode: {
      type: Boolean,
      default: true
    },
    showIcon: {
      type: Boolean,
      default: false
    },
    theme: {
      type: String,
      default: "light"
    },
    showKeyValueSpace: {
      type: Boolean,
      default: true
    },
    editable: {
      type: Boolean,
      default: false
    },
    editableTrigger: {
      type: String,
      default: "click"
    },
    onNodeClick: {
      type: Function
    },
    onBracketsClick: {
      type: Function
    },
    onIconClick: {
      type: Function
    },
    onValueChange: {
      type: Function
    }
  };
  const ke = (0, a.defineComponent)({
    name: "TreeNode",
    props: ee(ee({}, ce), {}, {
      node: {
        type: Object,
        required: true
      },
      collapsed: Boolean,
      checked: Boolean,
      style: Object,
      onSelectedChange: {
        type: Function
      }
    }),
    emits: [
      "nodeClick",
      "bracketsClick",
      "iconClick",
      "selectedChange",
      "valueChange"
    ],
    setup: function(e, t) {
      var n = t.emit, l = (0, a.computed)(function() {
        return le(e.node.content);
      }), p = (0, a.computed)(function() {
        return "vjs-value vjs-value-".concat(l.value);
      }), y = (0, a.computed)(function() {
        return e.showDoubleQuotes ? '"'.concat(e.node.key, '"') : e.node.key;
      }), C = (0, a.computed)(function() {
        return e.selectableType === "multiple";
      }), s = (0, a.computed)(function() {
        return e.selectableType === "single";
      }), g = (0, a.computed)(function() {
        return e.nodeSelectable(e.node) && (C.value || s.value);
      }), f = (0, a.reactive)({
        editing: false
      }), m = function(u) {
        var o, r, c = (r = (o = u.target) === null || o === void 0 ? void 0 : o.value) === "null" ? null : r === "undefined" ? void 0 : r === "true" || r !== "false" && (r[0] + r[r.length - 1] === '""' || r[0] + r[r.length - 1] === "''" ? r.slice(1, -1) : typeof Number(r) == "number" && !isNaN(Number(r)) || r === "NaN" ? Number(r) : r);
        n("valueChange", c, e.node.path);
      }, k = (0, a.computed)(function() {
        var u, o = (u = e.node) === null || u === void 0 ? void 0 : u.content;
        return o === null ? o = "null" : o === void 0 && (o = "undefined"), l.value === "string" ? '"'.concat(o, '"') : o + "";
      }), N = function() {
        var u = e.renderNodeValue;
        return u ? u({
          node: e.node,
          defaultValue: k.value
        }) : k.value;
      }, V = function() {
        n("bracketsClick", !e.collapsed, e.node);
      }, T = function() {
        n("iconClick", !e.collapsed, e.node);
      }, S = function() {
        n("selectedChange", e.node);
      }, L = function() {
        n("nodeClick", e.node), g.value && e.selectOnClickNode && n("selectedChange", e.node);
      }, b = function(u) {
        if (e.editable && !f.editing) {
          f.editing = true;
          var o = function r(c) {
            var i;
            c.target !== u.target && ((i = c.target) === null || i === void 0 ? void 0 : i.parentElement) !== u.target && (f.editing = false, document.removeEventListener("click", r));
          };
          document.removeEventListener("click", o), document.addEventListener("click", o);
        }
      };
      return function() {
        var u, o = e.node;
        return (0, a.createVNode)("div", {
          class: {
            "vjs-tree-node": true,
            "has-selector": e.showSelectController,
            "has-carets": e.showIcon,
            "is-highlight": e.highlightSelectedNode && e.checked,
            dark: e.theme === "dark"
          },
          onClick: L,
          style: e.style
        }, [
          e.showLineNumber && (0, a.createVNode)("span", {
            class: "vjs-node-index"
          }, [
            o.id + 1
          ]),
          e.showSelectController && g.value && o.type !== "objectEnd" && o.type !== "arrayEnd" && (0, a.createVNode)(be, {
            isMultiple: C.value,
            checked: e.checked,
            onChange: S
          }, null),
          (0, a.createVNode)("div", {
            class: "vjs-indent"
          }, [
            Array.from(Array(o.level)).map(function(r, c) {
              return (0, a.createVNode)("div", {
                key: c,
                class: {
                  "vjs-indent-unit": true,
                  "has-line": e.showLine
                }
              }, null);
            }),
            e.showIcon && (0, a.createVNode)(Ce, {
              nodeType: o.type,
              onClick: T
            }, null)
          ]),
          o.key && (0, a.createVNode)("span", {
            class: "vjs-key"
          }, [
            (u = e.renderNodeKey, u ? u({
              node: e.node,
              defaultKey: y.value || ""
            }) : y.value),
            (0, a.createVNode)("span", {
              class: "vjs-colon"
            }, [
              ":".concat(e.showKeyValueSpace ? " " : "")
            ])
          ]),
          (0, a.createVNode)("span", null, [
            o.type !== "content" && o.content ? (0, a.createVNode)(ge, {
              data: o.content.toString(),
              onClick: V
            }, null) : (0, a.createVNode)("span", {
              class: p.value,
              onClick: !e.editable || e.editableTrigger && e.editableTrigger !== "click" ? void 0 : b,
              onDblclick: e.editable && e.editableTrigger === "dblclick" ? b : void 0
            }, [
              e.editable && f.editing ? (0, a.createVNode)("input", {
                value: k.value,
                onChange: m,
                style: {
                  padding: "3px 8px",
                  border: "1px solid #eee",
                  boxShadow: "none",
                  boxSizing: "border-box",
                  borderRadius: 5,
                  fontFamily: "inherit"
                }
              }, null) : N()
            ]),
            o.showComma && (0, a.createVNode)("span", null, [
              ","
            ]),
            e.showLength && e.collapsed && (0, a.createVNode)("span", {
              class: "vjs-comment"
            }, [
              (0, a.createTextVNode)(" // "),
              o.length,
              (0, a.createTextVNode)(" items ")
            ])
          ])
        ]);
      };
    }
  });
  function te(e, t) {
    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var l = Object.getOwnPropertySymbols(e);
      t && (l = l.filter(function(p) {
        return Object.getOwnPropertyDescriptor(e, p).enumerable;
      })), n.push.apply(n, l);
    }
    return n;
  }
  function v(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t] != null ? arguments[t] : {};
      t % 2 ? te(Object(n), true).forEach(function(l) {
        I(e, l, n[l]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : te(Object(n)).forEach(function(l) {
        Object.defineProperty(e, l, Object.getOwnPropertyDescriptor(n, l));
      });
    }
    return e;
  }
  const we = (0, a.defineComponent)({
    name: "Tree",
    props: v(v({}, ce), {}, {
      data: {
        type: [
          String,
          Number,
          Boolean,
          Array,
          Object
        ],
        default: null
      },
      collapsedNodeLength: {
        type: Number,
        default: 1 / 0
      },
      deep: {
        type: Number,
        default: 1 / 0
      },
      pathCollapsible: {
        type: Function,
        default: function() {
          return false;
        }
      },
      rootPath: {
        type: String,
        default: "root"
      },
      virtual: {
        type: Boolean,
        default: false
      },
      height: {
        type: Number,
        default: 400
      },
      itemHeight: {
        type: Number,
        default: 20
      },
      selectedValue: {
        type: [
          String,
          Array
        ],
        default: function() {
          return "";
        }
      },
      collapsedOnClickBrackets: {
        type: Boolean,
        default: true
      },
      style: Object,
      onSelectedChange: {
        type: Function
      },
      theme: {
        type: String,
        default: "light"
      }
    }),
    slots: [
      "renderNodeKey",
      "renderNodeValue"
    ],
    emits: [
      "nodeClick",
      "bracketsClick",
      "iconClick",
      "selectedChange",
      "update:selectedValue",
      "update:data"
    ],
    setup: function(e, t) {
      var n = t.emit, l = t.slots, p = (0, a.ref)(), y = (0, a.computed)(function() {
        return O(e.data, e.rootPath);
      }), C = function(o, r) {
        return y.value.reduce(function(c, i) {
          var d, h = i.level >= o || i.length >= r, w = (d = e.pathCollapsible) === null || d === void 0 ? void 0 : d.call(e, i);
          return i.type !== "objectStart" && i.type !== "arrayStart" || !h && !w ? c : v(v({}, c), {}, I({}, i.path, 1));
        }, {});
      }, s = (0, a.reactive)({
        translateY: 0,
        visibleData: null,
        hiddenPaths: C(e.deep, e.collapsedNodeLength)
      }), g = (0, a.computed)(function() {
        for (var o = null, r = [], c = y.value.length, i = 0; i < c; i++) {
          var d = v(v({}, y.value[i]), {}, {
            id: i
          }), h = s.hiddenPaths[d.path];
          if (o && o.path === d.path) {
            var w = o.type === "objectStart", A = v(v(v({}, d), o), {}, {
              showComma: d.showComma,
              content: w ? "{...}" : "[...]",
              type: w ? "objectCollapsed" : "arrayCollapsed"
            });
            o = null, r.push(A);
          } else {
            if (h && !o) {
              o = d;
              continue;
            }
            if (o) continue;
            r.push(d);
          }
        }
        return r;
      }), f = (0, a.computed)(function() {
        var o = e.selectedValue;
        return o && e.selectableType === "multiple" && Array.isArray(o) ? o : [
          o
        ];
      }), m = (0, a.computed)(function() {
        return !e.selectableType || e.selectOnClickNode || e.showSelectController ? "" : "When selectableType is not null, selectOnClickNode and showSelectController cannot be false at the same time, because this will cause the selection to fail.";
      }), k = function() {
        var o = g.value;
        if (e.virtual) {
          var r, c = e.height / e.itemHeight, i = ((r = p.value) === null || r === void 0 ? void 0 : r.scrollTop) || 0, d = Math.floor(i / e.itemHeight), h = d < 0 ? 0 : d + c > o.length ? o.length - c : d;
          h < 0 && (h = 0);
          var w = h + c;
          s.translateY = h * e.itemHeight, s.visibleData = o.filter(function(A, B) {
            return B >= h && B < w;
          });
        } else s.visibleData = o;
      }, N = function() {
        k();
      }, V = function(o) {
        var r, c, i = o.path, d = e.selectableType;
        if (d === "multiple") {
          var h = f.value.findIndex(function(j) {
            return j === i;
          }), w = F(f.value);
          h !== -1 ? w.splice(h, 1) : w.push(i), n("update:selectedValue", w), n("selectedChange", w, F(f.value));
        } else if (d === "single" && f.value[0] !== i) {
          var A = (r = f.value, c = 1, function(j) {
            if (Array.isArray(j)) return j;
          }(r) || function(j, Y) {
            var P = j == null ? null : typeof Symbol < "u" && j[Symbol.iterator] || j["@@iterator"];
            if (P != null) {
              var z, U, q = [], K = true, Z = false;
              try {
                for (P = P.call(j); !(K = (z = P.next()).done) && (q.push(z.value), !Y || q.length !== Y); K = true) ;
              } catch (ie) {
                Z = true, U = ie;
              } finally {
                try {
                  K || P.return == null || P.return();
                } finally {
                  if (Z) throw U;
                }
              }
              return q;
            }
          }(r, c) || re(r, c) || function() {
            throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
          }())[0], B = i;
          n("update:selectedValue", B), n("selectedChange", B, A);
        }
      }, T = function(o) {
        n("nodeClick", o);
      }, S = function(o, r) {
        if (o) s.hiddenPaths = v(v({}, s.hiddenPaths), {}, I({}, r, 1));
        else {
          var c = v({}, s.hiddenPaths);
          delete c[r], s.hiddenPaths = c;
        }
      }, L = function(o, r) {
        e.collapsedOnClickBrackets && S(o, r.path), n("bracketsClick", o, r);
      }, b = function(o, r) {
        S(o, r.path), n("iconClick", o, r);
      }, u = function(o, r) {
        var c = J(e.data), i = e.rootPath;
        new Function("data", "val", "data".concat(r.slice(i.length), "=val"))(c, o), n("update:data", c);
      };
      return (0, a.watchEffect)(function() {
        m.value && function(o) {
          throw new Error("[VueJSONPretty] ".concat(o));
        }(m.value);
      }), (0, a.watchEffect)(function() {
        g.value && k();
      }), (0, a.watch)(function() {
        return e.deep;
      }, function(o) {
        o && (s.hiddenPaths = C(o, e.collapsedNodeLength));
      }), (0, a.watch)(function() {
        return e.collapsedNodeLength;
      }, function(o) {
        o && (s.hiddenPaths = C(e.deep, o));
      }), function() {
        var o, r, c = (o = e.renderNodeKey) !== null && o !== void 0 ? o : l.renderNodeKey, i = (r = e.renderNodeValue) !== null && r !== void 0 ? r : l.renderNodeValue, d = s.visibleData && s.visibleData.map(function(h) {
          return (0, a.createVNode)(ke, {
            key: h.id,
            node: h,
            collapsed: !!s.hiddenPaths[h.path],
            theme: e.theme,
            showDoubleQuotes: e.showDoubleQuotes,
            showLength: e.showLength,
            checked: f.value.includes(h.path),
            selectableType: e.selectableType,
            showLine: e.showLine,
            showLineNumber: e.showLineNumber,
            showSelectController: e.showSelectController,
            selectOnClickNode: e.selectOnClickNode,
            nodeSelectable: e.nodeSelectable,
            highlightSelectedNode: e.highlightSelectedNode,
            editable: e.editable,
            editableTrigger: e.editableTrigger,
            showIcon: e.showIcon,
            showKeyValueSpace: e.showKeyValueSpace,
            renderNodeKey: c,
            renderNodeValue: i,
            onNodeClick: T,
            onBracketsClick: L,
            onIconClick: b,
            onSelectedChange: V,
            onValueChange: u,
            style: e.itemHeight && e.itemHeight !== 20 ? {
              lineHeight: "".concat(e.itemHeight, "px")
            } : {}
          }, null);
        });
        return (0, a.createVNode)("div", {
          ref: p,
          class: {
            "vjs-tree": true,
            "is-virtual": e.virtual,
            dark: e.theme === "dark"
          },
          onScroll: e.virtual ? N : void 0,
          style: e.showLineNumber ? v({
            paddingLeft: "".concat(12 * Number(y.value.length.toString().length), "px")
          }, e.style) : e.style
        }, [
          e.virtual ? (0, a.createVNode)("div", {
            class: "vjs-tree-list",
            style: {
              height: "".concat(e.height, "px")
            }
          }, [
            (0, a.createVNode)("div", {
              class: "vjs-tree-list-holder",
              style: {
                height: "".concat(g.value.length * e.itemHeight, "px")
              }
            }, [
              (0, a.createVNode)("div", {
                class: "vjs-tree-list-holder-inner",
                style: {
                  transform: "translateY(".concat(s.translateY, "px)")
                }
              }, [
                d
              ])
            ])
          ]) : d
        ]);
      };
    }
  });
  var Ne = ae.Z;
  Se = ne({
    __name: "detail",
    props: {
      data: {
        type: Array,
        default: () => []
      }
    },
    setup(e) {
      const t = e, n = [
        {
          label: "IP \u5730\u5740",
          prop: "operIp"
        },
        {
          label: "\u5730\u70B9",
          prop: "operLocation"
        },
        {
          label: "\u6240\u5C5E\u6A21\u5757",
          prop: "title"
        },
        {
          label: "\u8BF7\u6C42\u65F6\u95F4",
          prop: "creationTime"
        },
        {
          label: "\u8BF7\u6C42\u65B9\u6CD5",
          prop: "requestMethod"
        },
        {
          label: "\u8BF7\u6C42\u63A5\u53E3",
          prop: "method",
          copy: true
        }
      ], l = oe([
        {
          title: "\u54CD\u5E94\u4F53",
          name: "requestResult",
          data: t.data[0].requestResult == null ? "" : JSON.parse(t.data[0].requestResult)
        },
        {
          title: "\u8BF7\u6C42\u4F53",
          name: "requestParam",
          data: t.data[0].requestParam == null ? "" : JSON.parse(t.data[0].requestParam)
        }
      ]);
      return (p, y) => {
        const C = D("PureDescriptions"), s = D("el-scrollbar"), g = D("el-tab-pane"), f = D("el-tabs");
        return H(), $("div", null, [
          x(s, null, {
            default: E(() => [
              x(C, {
                border: "",
                data: e.data,
                columns: n,
                column: 5
              }, null, 8, [
                "data"
              ])
            ]),
            _: 1
          }),
          x(f, {
            modelValue: "requestResult",
            type: "border-card",
            class: "mt-4"
          }, {
            default: E(() => [
              (H(true), $(fe, null, ye(l.value, (m, k) => (H(), me(g, {
                key: k,
                name: m.name,
                label: m.title
              }, {
                default: E(() => [
                  x(s, {
                    "max-height": "calc(100vh - 240px)"
                  }, {
                    default: E(() => [
                      x(ve(Ne), {
                        data: m.data,
                        "onUpdate:data": (N) => m.data = N
                      }, null, 8, [
                        "data",
                        "onUpdate:data"
                      ])
                    ]),
                    _: 2
                  }, 1024)
                ]),
                _: 2
              }, 1032, [
                "name",
                "label"
              ]))), 128))
            ]),
            _: 1
          })
        ]);
      };
    }
  });
}));
export {
  Se as _,
  __tla
};
