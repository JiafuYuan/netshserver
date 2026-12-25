var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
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
import { o as z, c as H, f as N, a as Ae, d as Et, q as V, v as vt, A as Le, ap as Be, X as Ie, e as Tt, K as ke, b as S, w as k, an as ze, aG as He, az as $e, b6 as Pe, b7 as Xe, b8 as Ye, j as R, b9 as We, O as de, a7 as Ve, aH as pe, i as Gt, r as qt, h as Ue, V as Ft, U as mt, ba as je, aT as Ge, __tla as __tla_0 } from "./index-DwPguoBM.js";
let dr, pr;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch (e) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  function Kt(a, t) {
    var i = Object.keys(a);
    if (Object.getOwnPropertySymbols) {
      var e = Object.getOwnPropertySymbols(a);
      t && (e = e.filter(function(n) {
        return Object.getOwnPropertyDescriptor(a, n).enumerable;
      })), i.push.apply(i, e);
    }
    return i;
  }
  function fe(a) {
    for (var t = 1; t < arguments.length; t++) {
      var i = arguments[t] != null ? arguments[t] : {};
      t % 2 ? Kt(Object(i), true).forEach(function(e) {
        Qe(a, e, i[e]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(a, Object.getOwnPropertyDescriptors(i)) : Kt(Object(i)).forEach(function(e) {
        Object.defineProperty(a, e, Object.getOwnPropertyDescriptor(i, e));
      });
    }
    return a;
  }
  function qe(a, t) {
    if (typeof a != "object" || !a) return a;
    var i = a[Symbol.toPrimitive];
    if (i !== void 0) {
      var e = i.call(a, t || "default");
      if (typeof e != "object") return e;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (t === "string" ? String : Number)(a);
  }
  function ge(a) {
    var t = qe(a, "string");
    return typeof t == "symbol" ? t : t + "";
  }
  function Ot(a) {
    "@babel/helpers - typeof";
    return Ot = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
      return typeof t;
    } : function(t) {
      return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
    }, Ot(a);
  }
  function Fe(a, t) {
    if (!(a instanceof t)) throw new TypeError("Cannot call a class as a function");
  }
  function Qt(a, t) {
    for (var i = 0; i < t.length; i++) {
      var e = t[i];
      e.enumerable = e.enumerable || false, e.configurable = true, "value" in e && (e.writable = true), Object.defineProperty(a, ge(e.key), e);
    }
  }
  function Ke(a, t, i) {
    return t && Qt(a.prototype, t), i && Qt(a, i), Object.defineProperty(a, "prototype", {
      writable: false
    }), a;
  }
  function Qe(a, t, i) {
    return t = ge(t), t in a ? Object.defineProperty(a, t, {
      value: i,
      enumerable: true,
      configurable: true,
      writable: true
    }) : a[t] = i, a;
  }
  function ve(a) {
    return Ze(a) || Je(a) || ti(a) || ei();
  }
  function Ze(a) {
    if (Array.isArray(a)) return Rt(a);
  }
  function Je(a) {
    if (typeof Symbol < "u" && a[Symbol.iterator] != null || a["@@iterator"] != null) return Array.from(a);
  }
  function ti(a, t) {
    if (a) {
      if (typeof a == "string") return Rt(a, t);
      var i = Object.prototype.toString.call(a).slice(8, -1);
      if (i === "Object" && a.constructor && (i = a.constructor.name), i === "Map" || i === "Set") return Array.from(a);
      if (i === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i)) return Rt(a, t);
    }
  }
  function Rt(a, t) {
    (t == null || t > a.length) && (t = a.length);
    for (var i = 0, e = new Array(t); i < t; i++) e[i] = a[i];
    return e;
  }
  function ei() {
    throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
  }
  var xt = typeof window < "u" && typeof window.document < "u", F = xt ? window : {}, Ht = xt && F.document.documentElement ? "ontouchstart" in F.document.documentElement : false, $t = xt ? "PointerEvent" in F : false, D = "cropper", Pt = "all", me = "crop", we = "move", be = "zoom", tt = "e", et = "w", at = "s", K = "n", ht = "ne", ct = "nw", lt = "se", ut = "sw", St = "".concat(D, "-crop"), Zt = "".concat(D, "-disabled"), W = "".concat(D, "-hidden"), Jt = "".concat(D, "-hide"), ii = "".concat(D, "-invisible"), yt = "".concat(D, "-modal"), Nt = "".concat(D, "-move"), pt = "".concat(D, "Action"), wt = "".concat(D, "Preview"), Xt = "crop", ye = "move", xe = "none", At = "crop", Lt = "cropend", Bt = "cropmove", It = "cropstart", te = "dblclick", ai = Ht ? "touchstart" : "mousedown", ri = Ht ? "touchmove" : "mousemove", ni = Ht ? "touchend touchcancel" : "mouseup", ee = $t ? "pointerdown" : ai, ie = $t ? "pointermove" : ri, ae = $t ? "pointerup pointercancel" : ni, re = "ready", ne = "resize", oe = "wheel", kt = "zoom", se = "image/jpeg", oi = /^e|w|s|n|se|sw|ne|nw|all|crop|move|zoom$/, si = /^data:/, hi = /^data:image\/jpeg;base64,/, ci = /^img|canvas$/i, _e = 200, De = 100, he = {
    viewMode: 0,
    dragMode: Xt,
    initialAspectRatio: NaN,
    aspectRatio: NaN,
    data: null,
    preview: "",
    responsive: true,
    restore: true,
    checkCrossOrigin: true,
    checkOrientation: true,
    modal: true,
    guides: true,
    center: true,
    highlight: true,
    background: true,
    autoCrop: true,
    autoCropArea: 0.8,
    movable: true,
    rotatable: true,
    scalable: true,
    zoomable: true,
    zoomOnTouch: true,
    zoomOnWheel: true,
    wheelZoomRatio: 0.1,
    cropBoxMovable: true,
    cropBoxResizable: true,
    toggleDragModeOnDblclick: true,
    minCanvasWidth: 0,
    minCanvasHeight: 0,
    minCropBoxWidth: 0,
    minCropBoxHeight: 0,
    minContainerWidth: _e,
    minContainerHeight: De,
    ready: null,
    cropstart: null,
    cropmove: null,
    cropend: null,
    crop: null,
    zoom: null
  }, li = '<div class="cropper-container" touch-action="none"><div class="cropper-wrap-box"><div class="cropper-canvas"></div></div><div class="cropper-drag-box"></div><div class="cropper-crop-box"><span class="cropper-view-box"></span><span class="cropper-dashed dashed-h"></span><span class="cropper-dashed dashed-v"></span><span class="cropper-center"></span><span class="cropper-face"></span><span class="cropper-line line-e" data-cropper-action="e"></span><span class="cropper-line line-n" data-cropper-action="n"></span><span class="cropper-line line-w" data-cropper-action="w"></span><span class="cropper-line line-s" data-cropper-action="s"></span><span class="cropper-point point-e" data-cropper-action="e"></span><span class="cropper-point point-n" data-cropper-action="n"></span><span class="cropper-point point-w" data-cropper-action="w"></span><span class="cropper-point point-s" data-cropper-action="s"></span><span class="cropper-point point-ne" data-cropper-action="ne"></span><span class="cropper-point point-nw" data-cropper-action="nw"></span><span class="cropper-point point-sw" data-cropper-action="sw"></span><span class="cropper-point point-se" data-cropper-action="se"></span></div></div>', ui = Number.isNaN || F.isNaN;
  function m(a) {
    return typeof a == "number" && !ui(a);
  }
  var ce = function(t) {
    return t > 0 && t < 1 / 0;
  };
  function Ct(a) {
    return typeof a > "u";
  }
  function it(a) {
    return Ot(a) === "object" && a !== null;
  }
  var di = Object.prototype.hasOwnProperty;
  function rt(a) {
    if (!it(a)) return false;
    try {
      var t = a.constructor, i = t.prototype;
      return t && i && di.call(i, "isPrototypeOf");
    } catch (e) {
      return false;
    }
  }
  function Y(a) {
    return typeof a == "function";
  }
  var pi = Array.prototype.slice;
  function Ce(a) {
    return Array.from ? Array.from(a) : pi.call(a);
  }
  function A(a, t) {
    return a && Y(t) && (Array.isArray(a) || m(a.length) ? Ce(a).forEach(function(i, e) {
      t.call(a, i, e, a);
    }) : it(a) && Object.keys(a).forEach(function(i) {
      t.call(a, a[i], i, a);
    })), a;
  }
  var C = Object.assign || function(t) {
    for (var i = arguments.length, e = new Array(i > 1 ? i - 1 : 0), n = 1; n < i; n++) e[n - 1] = arguments[n];
    return it(t) && e.length > 0 && e.forEach(function(r) {
      it(r) && Object.keys(r).forEach(function(o) {
        t[o] = r[o];
      });
    }), t;
  }, fi = /\.\d*(?:0|9){12}\d*$/;
  function ot(a) {
    var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1e11;
    return fi.test(a) ? Math.round(a * t) / t : a;
  }
  var gi = /^width|height|left|top|marginLeft|marginTop$/;
  function Q(a, t) {
    var i = a.style;
    A(t, function(e, n) {
      gi.test(n) && m(e) && (e = "".concat(e, "px")), i[n] = e;
    });
  }
  function vi(a, t) {
    return a.classList ? a.classList.contains(t) : a.className.indexOf(t) > -1;
  }
  function I(a, t) {
    if (t) {
      if (m(a.length)) {
        A(a, function(e) {
          I(e, t);
        });
        return;
      }
      if (a.classList) {
        a.classList.add(t);
        return;
      }
      var i = a.className.trim();
      i ? i.indexOf(t) < 0 && (a.className = "".concat(i, " ").concat(t)) : a.className = t;
    }
  }
  function q(a, t) {
    if (t) {
      if (m(a.length)) {
        A(a, function(i) {
          q(i, t);
        });
        return;
      }
      if (a.classList) {
        a.classList.remove(t);
        return;
      }
      a.className.indexOf(t) >= 0 && (a.className = a.className.replace(t, ""));
    }
  }
  function nt(a, t, i) {
    if (t) {
      if (m(a.length)) {
        A(a, function(e) {
          nt(e, t, i);
        });
        return;
      }
      i ? I(a, t) : q(a, t);
    }
  }
  var mi = /([a-z\d])([A-Z])/g;
  function Yt(a) {
    return a.replace(mi, "$1-$2").toLowerCase();
  }
  function zt(a, t) {
    return it(a[t]) ? a[t] : a.dataset ? a.dataset[t] : a.getAttribute("data-".concat(Yt(t)));
  }
  function ft(a, t, i) {
    it(i) ? a[t] = i : a.dataset ? a.dataset[t] = i : a.setAttribute("data-".concat(Yt(t)), i);
  }
  function wi(a, t) {
    if (it(a[t])) try {
      delete a[t];
    } catch (e) {
      a[t] = void 0;
    }
    else if (a.dataset) try {
      delete a.dataset[t];
    } catch (e) {
      a.dataset[t] = void 0;
    }
    else a.removeAttribute("data-".concat(Yt(t)));
  }
  var Me = /\s\s*/, Ee = function() {
    var a = false;
    if (xt) {
      var t = false, i = function() {
      }, e = Object.defineProperty({}, "once", {
        get: function() {
          return a = true, t;
        },
        set: function(r) {
          t = r;
        }
      });
      F.addEventListener("test", i, e), F.removeEventListener("test", i, e);
    }
    return a;
  }();
  function G(a, t, i) {
    var e = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {}, n = i;
    t.trim().split(Me).forEach(function(r) {
      if (!Ee) {
        var o = a.listeners;
        o && o[r] && o[r][i] && (n = o[r][i], delete o[r][i], Object.keys(o[r]).length === 0 && delete o[r], Object.keys(o).length === 0 && delete a.listeners);
      }
      a.removeEventListener(r, n, e);
    });
  }
  function j(a, t, i) {
    var e = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {}, n = i;
    t.trim().split(Me).forEach(function(r) {
      if (e.once && !Ee) {
        var o = a.listeners, s = o === void 0 ? {} : o;
        n = function() {
          delete s[r][i], a.removeEventListener(r, n, e);
          for (var l = arguments.length, c = new Array(l), h = 0; h < l; h++) c[h] = arguments[h];
          i.apply(a, c);
        }, s[r] || (s[r] = {}), s[r][i] && a.removeEventListener(r, s[r][i], e), s[r][i] = n, a.listeners = s;
      }
      a.addEventListener(r, n, e);
    });
  }
  function st(a, t, i) {
    var e;
    return Y(Event) && Y(CustomEvent) ? e = new CustomEvent(t, {
      detail: i,
      bubbles: true,
      cancelable: true
    }) : (e = document.createEvent("CustomEvent"), e.initCustomEvent(t, true, true, i)), a.dispatchEvent(e);
  }
  function Te(a) {
    var t = a.getBoundingClientRect();
    return {
      left: t.left + (window.pageXOffset - document.documentElement.clientLeft),
      top: t.top + (window.pageYOffset - document.documentElement.clientTop)
    };
  }
  var Mt = F.location, bi = /^(\w+:)\/\/([^:/?#]*):?(\d*)/i;
  function le(a) {
    var t = a.match(bi);
    return t !== null && (t[1] !== Mt.protocol || t[2] !== Mt.hostname || t[3] !== Mt.port);
  }
  function ue(a) {
    var t = "timestamp=".concat((/* @__PURE__ */ new Date()).getTime());
    return a + (a.indexOf("?") === -1 ? "?" : "&") + t;
  }
  function dt(a) {
    var t = a.rotate, i = a.scaleX, e = a.scaleY, n = a.translateX, r = a.translateY, o = [];
    m(n) && n !== 0 && o.push("translateX(".concat(n, "px)")), m(r) && r !== 0 && o.push("translateY(".concat(r, "px)")), m(t) && t !== 0 && o.push("rotate(".concat(t, "deg)")), m(i) && i !== 1 && o.push("scaleX(".concat(i, ")")), m(e) && e !== 1 && o.push("scaleY(".concat(e, ")"));
    var s = o.length ? o.join(" ") : "none";
    return {
      WebkitTransform: s,
      msTransform: s,
      transform: s
    };
  }
  function yi(a) {
    var t = fe({}, a), i = 0;
    return A(a, function(e, n) {
      delete t[n], A(t, function(r) {
        var o = Math.abs(e.startX - r.startX), s = Math.abs(e.startY - r.startY), d = Math.abs(e.endX - r.endX), l = Math.abs(e.endY - r.endY), c = Math.sqrt(o * o + s * s), h = Math.sqrt(d * d + l * l), u = (h - c) / c;
        Math.abs(u) > Math.abs(i) && (i = u);
      });
    }), i;
  }
  function bt(a, t) {
    var i = a.pageX, e = a.pageY, n = {
      endX: i,
      endY: e
    };
    return t ? n : fe({
      startX: i,
      startY: e
    }, n);
  }
  function xi(a) {
    var t = 0, i = 0, e = 0;
    return A(a, function(n) {
      var r = n.startX, o = n.startY;
      t += r, i += o, e += 1;
    }), t /= e, i /= e, {
      pageX: t,
      pageY: i
    };
  }
  function Z(a) {
    var t = a.aspectRatio, i = a.height, e = a.width, n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "contain", r = ce(e), o = ce(i);
    if (r && o) {
      var s = i * t;
      n === "contain" && s > e || n === "cover" && s < e ? i = e / t : e = i * t;
    } else r ? i = e / t : o && (e = i * t);
    return {
      width: e,
      height: i
    };
  }
  function _i(a) {
    var t = a.width, i = a.height, e = a.degree;
    if (e = Math.abs(e) % 180, e === 90) return {
      width: i,
      height: t
    };
    var n = e % 90 * Math.PI / 180, r = Math.sin(n), o = Math.cos(n), s = t * o + i * r, d = t * r + i * o;
    return e > 90 ? {
      width: d,
      height: s
    } : {
      width: s,
      height: d
    };
  }
  function Di(a, t, i, e) {
    var n = t.aspectRatio, r = t.naturalWidth, o = t.naturalHeight, s = t.rotate, d = s === void 0 ? 0 : s, l = t.scaleX, c = l === void 0 ? 1 : l, h = t.scaleY, u = h === void 0 ? 1 : h, g = i.aspectRatio, v = i.naturalWidth, x = i.naturalHeight, f = e.fillColor, E = f === void 0 ? "transparent" : f, T = e.imageSmoothingEnabled, _ = T === void 0 ? true : T, U = e.imageSmoothingQuality, $ = U === void 0 ? "low" : U, p = e.maxWidth, w = p === void 0 ? 1 / 0 : p, O = e.maxHeight, P = O === void 0 ? 1 / 0 : O, y = e.minWidth, b = y === void 0 ? 0 : y, M = e.minHeight, L = M === void 0 ? 0 : M, B = document.createElement("canvas"), X = B.getContext("2d"), J = Z({
      aspectRatio: g,
      width: w,
      height: P
    }), gt = Z({
      aspectRatio: g,
      width: b,
      height: L
    }, "cover"), _t = Math.min(J.width, Math.max(gt.width, v)), Dt = Math.min(J.height, Math.max(gt.height, x)), Wt = Z({
      aspectRatio: n,
      width: w,
      height: P
    }), Vt = Z({
      aspectRatio: n,
      width: b,
      height: L
    }, "cover"), Ut = Math.min(Wt.width, Math.max(Vt.width, r)), jt = Math.min(Wt.height, Math.max(Vt.height, o)), Se = [
      -Ut / 2,
      -jt / 2,
      Ut,
      jt
    ];
    return B.width = ot(_t), B.height = ot(Dt), X.fillStyle = E, X.fillRect(0, 0, _t, Dt), X.save(), X.translate(_t / 2, Dt / 2), X.rotate(d * Math.PI / 180), X.scale(c, u), X.imageSmoothingEnabled = _, X.imageSmoothingQuality = $, X.drawImage.apply(X, [
      a
    ].concat(ve(Se.map(function(Ne) {
      return Math.floor(ot(Ne));
    })))), X.restore(), B;
  }
  var Oe = String.fromCharCode;
  function Ci(a, t, i) {
    var e = "";
    i += t;
    for (var n = t; n < i; n += 1) e += Oe(a.getUint8(n));
    return e;
  }
  var Mi = /^data:.*,/;
  function Ei(a) {
    var t = a.replace(Mi, ""), i = atob(t), e = new ArrayBuffer(i.length), n = new Uint8Array(e);
    return A(n, function(r, o) {
      n[o] = i.charCodeAt(o);
    }), e;
  }
  function Ti(a, t) {
    for (var i = [], e = 8192, n = new Uint8Array(a); n.length > 0; ) i.push(Oe.apply(null, Ce(n.subarray(0, e)))), n = n.subarray(e);
    return "data:".concat(t, ";base64,").concat(btoa(i.join("")));
  }
  function Oi(a) {
    var t = new DataView(a), i;
    try {
      var e, n, r;
      if (t.getUint8(0) === 255 && t.getUint8(1) === 216) for (var o = t.byteLength, s = 2; s + 1 < o; ) {
        if (t.getUint8(s) === 255 && t.getUint8(s + 1) === 225) {
          n = s;
          break;
        }
        s += 1;
      }
      if (n) {
        var d = n + 4, l = n + 10;
        if (Ci(t, d, 4) === "Exif") {
          var c = t.getUint16(l);
          if (e = c === 18761, (e || c === 19789) && t.getUint16(l + 2, e) === 42) {
            var h = t.getUint32(l + 4, e);
            h >= 8 && (r = l + h);
          }
        }
      }
      if (r) {
        var u = t.getUint16(r, e), g, v;
        for (v = 0; v < u; v += 1) if (g = r + v * 12 + 2, t.getUint16(g, e) === 274) {
          g += 8, i = t.getUint16(g, e), t.setUint16(g, 1, e);
          break;
        }
      }
    } catch (e2) {
      i = 1;
    }
    return i;
  }
  function Ri(a) {
    var t = 0, i = 1, e = 1;
    switch (a) {
      case 2:
        i = -1;
        break;
      case 3:
        t = -180;
        break;
      case 4:
        e = -1;
        break;
      case 5:
        t = 90, e = -1;
        break;
      case 6:
        t = 90;
        break;
      case 7:
        t = 90, i = -1;
        break;
      case 8:
        t = -90;
        break;
    }
    return {
      rotate: t,
      scaleX: i,
      scaleY: e
    };
  }
  var Si = {
    render: function() {
      this.initContainer(), this.initCanvas(), this.initCropBox(), this.renderCanvas(), this.cropped && this.renderCropBox();
    },
    initContainer: function() {
      var t = this.element, i = this.options, e = this.container, n = this.cropper, r = Number(i.minContainerWidth), o = Number(i.minContainerHeight);
      I(n, W), q(t, W);
      var s = {
        width: Math.max(e.offsetWidth, r >= 0 ? r : _e),
        height: Math.max(e.offsetHeight, o >= 0 ? o : De)
      };
      this.containerData = s, Q(n, {
        width: s.width,
        height: s.height
      }), I(t, W), q(n, W);
    },
    initCanvas: function() {
      var t = this.containerData, i = this.imageData, e = this.options.viewMode, n = Math.abs(i.rotate) % 180 === 90, r = n ? i.naturalHeight : i.naturalWidth, o = n ? i.naturalWidth : i.naturalHeight, s = r / o, d = t.width, l = t.height;
      t.height * s > t.width ? e === 3 ? d = t.height * s : l = t.width / s : e === 3 ? l = t.width / s : d = t.height * s;
      var c = {
        aspectRatio: s,
        naturalWidth: r,
        naturalHeight: o,
        width: d,
        height: l
      };
      this.canvasData = c, this.limited = e === 1 || e === 2, this.limitCanvas(true, true), c.width = Math.min(Math.max(c.width, c.minWidth), c.maxWidth), c.height = Math.min(Math.max(c.height, c.minHeight), c.maxHeight), c.left = (t.width - c.width) / 2, c.top = (t.height - c.height) / 2, c.oldLeft = c.left, c.oldTop = c.top, this.initialCanvasData = C({}, c);
    },
    limitCanvas: function(t, i) {
      var e = this.options, n = this.containerData, r = this.canvasData, o = this.cropBoxData, s = e.viewMode, d = r.aspectRatio, l = this.cropped && o;
      if (t) {
        var c = Number(e.minCanvasWidth) || 0, h = Number(e.minCanvasHeight) || 0;
        s > 1 ? (c = Math.max(c, n.width), h = Math.max(h, n.height), s === 3 && (h * d > c ? c = h * d : h = c / d)) : s > 0 && (c ? c = Math.max(c, l ? o.width : 0) : h ? h = Math.max(h, l ? o.height : 0) : l && (c = o.width, h = o.height, h * d > c ? c = h * d : h = c / d));
        var u = Z({
          aspectRatio: d,
          width: c,
          height: h
        });
        c = u.width, h = u.height, r.minWidth = c, r.minHeight = h, r.maxWidth = 1 / 0, r.maxHeight = 1 / 0;
      }
      if (i) if (s > (l ? 0 : 1)) {
        var g = n.width - r.width, v = n.height - r.height;
        r.minLeft = Math.min(0, g), r.minTop = Math.min(0, v), r.maxLeft = Math.max(0, g), r.maxTop = Math.max(0, v), l && this.limited && (r.minLeft = Math.min(o.left, o.left + (o.width - r.width)), r.minTop = Math.min(o.top, o.top + (o.height - r.height)), r.maxLeft = o.left, r.maxTop = o.top, s === 2 && (r.width >= n.width && (r.minLeft = Math.min(0, g), r.maxLeft = Math.max(0, g)), r.height >= n.height && (r.minTop = Math.min(0, v), r.maxTop = Math.max(0, v))));
      } else r.minLeft = -r.width, r.minTop = -r.height, r.maxLeft = n.width, r.maxTop = n.height;
    },
    renderCanvas: function(t, i) {
      var e = this.canvasData, n = this.imageData;
      if (i) {
        var r = _i({
          width: n.naturalWidth * Math.abs(n.scaleX || 1),
          height: n.naturalHeight * Math.abs(n.scaleY || 1),
          degree: n.rotate || 0
        }), o = r.width, s = r.height, d = e.width * (o / e.naturalWidth), l = e.height * (s / e.naturalHeight);
        e.left -= (d - e.width) / 2, e.top -= (l - e.height) / 2, e.width = d, e.height = l, e.aspectRatio = o / s, e.naturalWidth = o, e.naturalHeight = s, this.limitCanvas(true, false);
      }
      (e.width > e.maxWidth || e.width < e.minWidth) && (e.left = e.oldLeft), (e.height > e.maxHeight || e.height < e.minHeight) && (e.top = e.oldTop), e.width = Math.min(Math.max(e.width, e.minWidth), e.maxWidth), e.height = Math.min(Math.max(e.height, e.minHeight), e.maxHeight), this.limitCanvas(false, true), e.left = Math.min(Math.max(e.left, e.minLeft), e.maxLeft), e.top = Math.min(Math.max(e.top, e.minTop), e.maxTop), e.oldLeft = e.left, e.oldTop = e.top, Q(this.canvas, C({
        width: e.width,
        height: e.height
      }, dt({
        translateX: e.left,
        translateY: e.top
      }))), this.renderImage(t), this.cropped && this.limited && this.limitCropBox(true, true);
    },
    renderImage: function(t) {
      var i = this.canvasData, e = this.imageData, n = e.naturalWidth * (i.width / i.naturalWidth), r = e.naturalHeight * (i.height / i.naturalHeight);
      C(e, {
        width: n,
        height: r,
        left: (i.width - n) / 2,
        top: (i.height - r) / 2
      }), Q(this.image, C({
        width: e.width,
        height: e.height
      }, dt(C({
        translateX: e.left,
        translateY: e.top
      }, e)))), t && this.output();
    },
    initCropBox: function() {
      var t = this.options, i = this.canvasData, e = t.aspectRatio || t.initialAspectRatio, n = Number(t.autoCropArea) || 0.8, r = {
        width: i.width,
        height: i.height
      };
      e && (i.height * e > i.width ? r.height = r.width / e : r.width = r.height * e), this.cropBoxData = r, this.limitCropBox(true, true), r.width = Math.min(Math.max(r.width, r.minWidth), r.maxWidth), r.height = Math.min(Math.max(r.height, r.minHeight), r.maxHeight), r.width = Math.max(r.minWidth, r.width * n), r.height = Math.max(r.minHeight, r.height * n), r.left = i.left + (i.width - r.width) / 2, r.top = i.top + (i.height - r.height) / 2, r.oldLeft = r.left, r.oldTop = r.top, this.initialCropBoxData = C({}, r);
    },
    limitCropBox: function(t, i) {
      var e = this.options, n = this.containerData, r = this.canvasData, o = this.cropBoxData, s = this.limited, d = e.aspectRatio;
      if (t) {
        var l = Number(e.minCropBoxWidth) || 0, c = Number(e.minCropBoxHeight) || 0, h = s ? Math.min(n.width, r.width, r.width + r.left, n.width - r.left) : n.width, u = s ? Math.min(n.height, r.height, r.height + r.top, n.height - r.top) : n.height;
        l = Math.min(l, n.width), c = Math.min(c, n.height), d && (l && c ? c * d > l ? c = l / d : l = c * d : l ? c = l / d : c && (l = c * d), u * d > h ? u = h / d : h = u * d), o.minWidth = Math.min(l, h), o.minHeight = Math.min(c, u), o.maxWidth = h, o.maxHeight = u;
      }
      i && (s ? (o.minLeft = Math.max(0, r.left), o.minTop = Math.max(0, r.top), o.maxLeft = Math.min(n.width, r.left + r.width) - o.width, o.maxTop = Math.min(n.height, r.top + r.height) - o.height) : (o.minLeft = 0, o.minTop = 0, o.maxLeft = n.width - o.width, o.maxTop = n.height - o.height));
    },
    renderCropBox: function() {
      var t = this.options, i = this.containerData, e = this.cropBoxData;
      (e.width > e.maxWidth || e.width < e.minWidth) && (e.left = e.oldLeft), (e.height > e.maxHeight || e.height < e.minHeight) && (e.top = e.oldTop), e.width = Math.min(Math.max(e.width, e.minWidth), e.maxWidth), e.height = Math.min(Math.max(e.height, e.minHeight), e.maxHeight), this.limitCropBox(false, true), e.left = Math.min(Math.max(e.left, e.minLeft), e.maxLeft), e.top = Math.min(Math.max(e.top, e.minTop), e.maxTop), e.oldLeft = e.left, e.oldTop = e.top, t.movable && t.cropBoxMovable && ft(this.face, pt, e.width >= i.width && e.height >= i.height ? we : Pt), Q(this.cropBox, C({
        width: e.width,
        height: e.height
      }, dt({
        translateX: e.left,
        translateY: e.top
      }))), this.cropped && this.limited && this.limitCanvas(true, true), this.disabled || this.output();
    },
    output: function() {
      this.preview(), st(this.element, At, this.getData());
    }
  }, Ni = {
    initPreview: function() {
      var t = this.element, i = this.crossOrigin, e = this.options.preview, n = i ? this.crossOriginUrl : this.url, r = t.alt || "The image to preview", o = document.createElement("img");
      if (i && (o.crossOrigin = i), o.src = n, o.alt = r, this.viewBox.appendChild(o), this.viewBoxImage = o, !!e) {
        var s = e;
        typeof e == "string" ? s = t.ownerDocument.querySelectorAll(e) : e.querySelector && (s = [
          e
        ]), this.previews = s, A(s, function(d) {
          var l = document.createElement("img");
          ft(d, wt, {
            width: d.offsetWidth,
            height: d.offsetHeight,
            html: d.innerHTML
          }), i && (l.crossOrigin = i), l.src = n, l.alt = r, l.style.cssText = 'display:block;width:100%;height:auto;min-width:0!important;min-height:0!important;max-width:none!important;max-height:none!important;image-orientation:0deg!important;"', d.innerHTML = "", d.appendChild(l);
        });
      }
    },
    resetPreview: function() {
      A(this.previews, function(t) {
        var i = zt(t, wt);
        Q(t, {
          width: i.width,
          height: i.height
        }), t.innerHTML = i.html, wi(t, wt);
      });
    },
    preview: function() {
      var t = this.imageData, i = this.canvasData, e = this.cropBoxData, n = e.width, r = e.height, o = t.width, s = t.height, d = e.left - i.left - t.left, l = e.top - i.top - t.top;
      !this.cropped || this.disabled || (Q(this.viewBoxImage, C({
        width: o,
        height: s
      }, dt(C({
        translateX: -d,
        translateY: -l
      }, t)))), A(this.previews, function(c) {
        var h = zt(c, wt), u = h.width, g = h.height, v = u, x = g, f = 1;
        n && (f = u / n, x = r * f), r && x > g && (f = g / r, v = n * f, x = g), Q(c, {
          width: v,
          height: x
        }), Q(c.getElementsByTagName("img")[0], C({
          width: o * f,
          height: s * f
        }, dt(C({
          translateX: -d * f,
          translateY: -l * f
        }, t))));
      }));
    }
  }, Ai = {
    bind: function() {
      var t = this.element, i = this.options, e = this.cropper;
      Y(i.cropstart) && j(t, It, i.cropstart), Y(i.cropmove) && j(t, Bt, i.cropmove), Y(i.cropend) && j(t, Lt, i.cropend), Y(i.crop) && j(t, At, i.crop), Y(i.zoom) && j(t, kt, i.zoom), j(e, ee, this.onCropStart = this.cropStart.bind(this)), i.zoomable && i.zoomOnWheel && j(e, oe, this.onWheel = this.wheel.bind(this), {
        passive: false,
        capture: true
      }), i.toggleDragModeOnDblclick && j(e, te, this.onDblclick = this.dblclick.bind(this)), j(t.ownerDocument, ie, this.onCropMove = this.cropMove.bind(this)), j(t.ownerDocument, ae, this.onCropEnd = this.cropEnd.bind(this)), i.responsive && j(window, ne, this.onResize = this.resize.bind(this));
    },
    unbind: function() {
      var t = this.element, i = this.options, e = this.cropper;
      Y(i.cropstart) && G(t, It, i.cropstart), Y(i.cropmove) && G(t, Bt, i.cropmove), Y(i.cropend) && G(t, Lt, i.cropend), Y(i.crop) && G(t, At, i.crop), Y(i.zoom) && G(t, kt, i.zoom), G(e, ee, this.onCropStart), i.zoomable && i.zoomOnWheel && G(e, oe, this.onWheel, {
        passive: false,
        capture: true
      }), i.toggleDragModeOnDblclick && G(e, te, this.onDblclick), G(t.ownerDocument, ie, this.onCropMove), G(t.ownerDocument, ae, this.onCropEnd), i.responsive && G(window, ne, this.onResize);
    }
  }, Li = {
    resize: function() {
      if (!this.disabled) {
        var t = this.options, i = this.container, e = this.containerData, n = i.offsetWidth / e.width, r = i.offsetHeight / e.height, o = Math.abs(n - 1) > Math.abs(r - 1) ? n : r;
        if (o !== 1) {
          var s, d;
          t.restore && (s = this.getCanvasData(), d = this.getCropBoxData()), this.render(), t.restore && (this.setCanvasData(A(s, function(l, c) {
            s[c] = l * o;
          })), this.setCropBoxData(A(d, function(l, c) {
            d[c] = l * o;
          })));
        }
      }
    },
    dblclick: function() {
      this.disabled || this.options.dragMode === xe || this.setDragMode(vi(this.dragBox, St) ? ye : Xt);
    },
    wheel: function(t) {
      var i = this, e = Number(this.options.wheelZoomRatio) || 0.1, n = 1;
      this.disabled || (t.preventDefault(), !this.wheeling && (this.wheeling = true, setTimeout(function() {
        i.wheeling = false;
      }, 50), t.deltaY ? n = t.deltaY > 0 ? 1 : -1 : t.wheelDelta ? n = -t.wheelDelta / 120 : t.detail && (n = t.detail > 0 ? 1 : -1), this.zoom(-n * e, t)));
    },
    cropStart: function(t) {
      var i = t.buttons, e = t.button;
      if (!(this.disabled || (t.type === "mousedown" || t.type === "pointerdown" && t.pointerType === "mouse") && (m(i) && i !== 1 || m(e) && e !== 0 || t.ctrlKey))) {
        var n = this.options, r = this.pointers, o;
        t.changedTouches ? A(t.changedTouches, function(s) {
          r[s.identifier] = bt(s);
        }) : r[t.pointerId || 0] = bt(t), Object.keys(r).length > 1 && n.zoomable && n.zoomOnTouch ? o = be : o = zt(t.target, pt), oi.test(o) && st(this.element, It, {
          originalEvent: t,
          action: o
        }) !== false && (t.preventDefault(), this.action = o, this.cropping = false, o === me && (this.cropping = true, I(this.dragBox, yt)));
      }
    },
    cropMove: function(t) {
      var i = this.action;
      if (!(this.disabled || !i)) {
        var e = this.pointers;
        t.preventDefault(), st(this.element, Bt, {
          originalEvent: t,
          action: i
        }) !== false && (t.changedTouches ? A(t.changedTouches, function(n) {
          C(e[n.identifier] || {}, bt(n, true));
        }) : C(e[t.pointerId || 0] || {}, bt(t, true)), this.change(t));
      }
    },
    cropEnd: function(t) {
      if (!this.disabled) {
        var i = this.action, e = this.pointers;
        t.changedTouches ? A(t.changedTouches, function(n) {
          delete e[n.identifier];
        }) : delete e[t.pointerId || 0], i && (t.preventDefault(), Object.keys(e).length || (this.action = ""), this.cropping && (this.cropping = false, nt(this.dragBox, yt, this.cropped && this.options.modal)), st(this.element, Lt, {
          originalEvent: t,
          action: i
        }));
      }
    }
  }, Bi = {
    change: function(t) {
      var i = this.options, e = this.canvasData, n = this.containerData, r = this.cropBoxData, o = this.pointers, s = this.action, d = i.aspectRatio, l = r.left, c = r.top, h = r.width, u = r.height, g = l + h, v = c + u, x = 0, f = 0, E = n.width, T = n.height, _ = true, U;
      !d && t.shiftKey && (d = h && u ? h / u : 1), this.limited && (x = r.minLeft, f = r.minTop, E = x + Math.min(n.width, e.width, e.left + e.width), T = f + Math.min(n.height, e.height, e.top + e.height));
      var $ = o[Object.keys(o)[0]], p = {
        x: $.endX - $.startX,
        y: $.endY - $.startY
      }, w = function(P) {
        switch (P) {
          case tt:
            g + p.x > E && (p.x = E - g);
            break;
          case et:
            l + p.x < x && (p.x = x - l);
            break;
          case K:
            c + p.y < f && (p.y = f - c);
            break;
          case at:
            v + p.y > T && (p.y = T - v);
            break;
        }
      };
      switch (s) {
        case Pt:
          l += p.x, c += p.y;
          break;
        case tt:
          if (p.x >= 0 && (g >= E || d && (c <= f || v >= T))) {
            _ = false;
            break;
          }
          w(tt), h += p.x, h < 0 && (s = et, h = -h, l -= h), d && (u = h / d, c += (r.height - u) / 2);
          break;
        case K:
          if (p.y <= 0 && (c <= f || d && (l <= x || g >= E))) {
            _ = false;
            break;
          }
          w(K), u -= p.y, c += p.y, u < 0 && (s = at, u = -u, c -= u), d && (h = u * d, l += (r.width - h) / 2);
          break;
        case et:
          if (p.x <= 0 && (l <= x || d && (c <= f || v >= T))) {
            _ = false;
            break;
          }
          w(et), h -= p.x, l += p.x, h < 0 && (s = tt, h = -h, l -= h), d && (u = h / d, c += (r.height - u) / 2);
          break;
        case at:
          if (p.y >= 0 && (v >= T || d && (l <= x || g >= E))) {
            _ = false;
            break;
          }
          w(at), u += p.y, u < 0 && (s = K, u = -u, c -= u), d && (h = u * d, l += (r.width - h) / 2);
          break;
        case ht:
          if (d) {
            if (p.y <= 0 && (c <= f || g >= E)) {
              _ = false;
              break;
            }
            w(K), u -= p.y, c += p.y, h = u * d;
          } else w(K), w(tt), p.x >= 0 ? g < E ? h += p.x : p.y <= 0 && c <= f && (_ = false) : h += p.x, p.y <= 0 ? c > f && (u -= p.y, c += p.y) : (u -= p.y, c += p.y);
          h < 0 && u < 0 ? (s = ut, u = -u, h = -h, c -= u, l -= h) : h < 0 ? (s = ct, h = -h, l -= h) : u < 0 && (s = lt, u = -u, c -= u);
          break;
        case ct:
          if (d) {
            if (p.y <= 0 && (c <= f || l <= x)) {
              _ = false;
              break;
            }
            w(K), u -= p.y, c += p.y, h = u * d, l += r.width - h;
          } else w(K), w(et), p.x <= 0 ? l > x ? (h -= p.x, l += p.x) : p.y <= 0 && c <= f && (_ = false) : (h -= p.x, l += p.x), p.y <= 0 ? c > f && (u -= p.y, c += p.y) : (u -= p.y, c += p.y);
          h < 0 && u < 0 ? (s = lt, u = -u, h = -h, c -= u, l -= h) : h < 0 ? (s = ht, h = -h, l -= h) : u < 0 && (s = ut, u = -u, c -= u);
          break;
        case ut:
          if (d) {
            if (p.x <= 0 && (l <= x || v >= T)) {
              _ = false;
              break;
            }
            w(et), h -= p.x, l += p.x, u = h / d;
          } else w(at), w(et), p.x <= 0 ? l > x ? (h -= p.x, l += p.x) : p.y >= 0 && v >= T && (_ = false) : (h -= p.x, l += p.x), p.y >= 0 ? v < T && (u += p.y) : u += p.y;
          h < 0 && u < 0 ? (s = ht, u = -u, h = -h, c -= u, l -= h) : h < 0 ? (s = lt, h = -h, l -= h) : u < 0 && (s = ct, u = -u, c -= u);
          break;
        case lt:
          if (d) {
            if (p.x >= 0 && (g >= E || v >= T)) {
              _ = false;
              break;
            }
            w(tt), h += p.x, u = h / d;
          } else w(at), w(tt), p.x >= 0 ? g < E ? h += p.x : p.y >= 0 && v >= T && (_ = false) : h += p.x, p.y >= 0 ? v < T && (u += p.y) : u += p.y;
          h < 0 && u < 0 ? (s = ct, u = -u, h = -h, c -= u, l -= h) : h < 0 ? (s = ut, h = -h, l -= h) : u < 0 && (s = ht, u = -u, c -= u);
          break;
        case we:
          this.move(p.x, p.y), _ = false;
          break;
        case be:
          this.zoom(yi(o), t), _ = false;
          break;
        case me:
          if (!p.x || !p.y) {
            _ = false;
            break;
          }
          U = Te(this.cropper), l = $.startX - U.left, c = $.startY - U.top, h = r.minWidth, u = r.minHeight, p.x > 0 ? s = p.y > 0 ? lt : ht : p.x < 0 && (l -= h, s = p.y > 0 ? ut : ct), p.y < 0 && (c -= u), this.cropped || (q(this.cropBox, W), this.cropped = true, this.limited && this.limitCropBox(true, true));
          break;
      }
      _ && (r.width = h, r.height = u, r.left = l, r.top = c, this.action = s, this.renderCropBox()), A(o, function(O) {
        O.startX = O.endX, O.startY = O.endY;
      });
    }
  }, Ii = {
    crop: function() {
      return this.ready && !this.cropped && !this.disabled && (this.cropped = true, this.limitCropBox(true, true), this.options.modal && I(this.dragBox, yt), q(this.cropBox, W), this.setCropBoxData(this.initialCropBoxData)), this;
    },
    reset: function() {
      return this.ready && !this.disabled && (this.imageData = C({}, this.initialImageData), this.canvasData = C({}, this.initialCanvasData), this.cropBoxData = C({}, this.initialCropBoxData), this.renderCanvas(), this.cropped && this.renderCropBox()), this;
    },
    clear: function() {
      return this.cropped && !this.disabled && (C(this.cropBoxData, {
        left: 0,
        top: 0,
        width: 0,
        height: 0
      }), this.cropped = false, this.renderCropBox(), this.limitCanvas(true, true), this.renderCanvas(), q(this.dragBox, yt), I(this.cropBox, W)), this;
    },
    replace: function(t) {
      var i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
      return !this.disabled && t && (this.isImg && (this.element.src = t), i ? (this.url = t, this.image.src = t, this.ready && (this.viewBoxImage.src = t, A(this.previews, function(e) {
        e.getElementsByTagName("img")[0].src = t;
      }))) : (this.isImg && (this.replaced = true), this.options.data = null, this.uncreate(), this.load(t))), this;
    },
    enable: function() {
      return this.ready && this.disabled && (this.disabled = false, q(this.cropper, Zt)), this;
    },
    disable: function() {
      return this.ready && !this.disabled && (this.disabled = true, I(this.cropper, Zt)), this;
    },
    destroy: function() {
      var t = this.element;
      return t[D] ? (t[D] = void 0, this.isImg && this.replaced && (t.src = this.originalUrl), this.uncreate(), this) : this;
    },
    move: function(t) {
      var i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : t, e = this.canvasData, n = e.left, r = e.top;
      return this.moveTo(Ct(t) ? t : n + Number(t), Ct(i) ? i : r + Number(i));
    },
    moveTo: function(t) {
      var i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : t, e = this.canvasData, n = false;
      return t = Number(t), i = Number(i), this.ready && !this.disabled && this.options.movable && (m(t) && (e.left = t, n = true), m(i) && (e.top = i, n = true), n && this.renderCanvas(true)), this;
    },
    zoom: function(t, i) {
      var e = this.canvasData;
      return t = Number(t), t < 0 ? t = 1 / (1 - t) : t = 1 + t, this.zoomTo(e.width * t / e.naturalWidth, null, i);
    },
    zoomTo: function(t, i, e) {
      var n = this.options, r = this.canvasData, o = r.width, s = r.height, d = r.naturalWidth, l = r.naturalHeight;
      if (t = Number(t), t >= 0 && this.ready && !this.disabled && n.zoomable) {
        var c = d * t, h = l * t;
        if (st(this.element, kt, {
          ratio: t,
          oldRatio: o / d,
          originalEvent: e
        }) === false) return this;
        if (e) {
          var u = this.pointers, g = Te(this.cropper), v = u && Object.keys(u).length ? xi(u) : {
            pageX: e.pageX,
            pageY: e.pageY
          };
          r.left -= (c - o) * ((v.pageX - g.left - r.left) / o), r.top -= (h - s) * ((v.pageY - g.top - r.top) / s);
        } else rt(i) && m(i.x) && m(i.y) ? (r.left -= (c - o) * ((i.x - r.left) / o), r.top -= (h - s) * ((i.y - r.top) / s)) : (r.left -= (c - o) / 2, r.top -= (h - s) / 2);
        r.width = c, r.height = h, this.renderCanvas(true);
      }
      return this;
    },
    rotate: function(t) {
      return this.rotateTo((this.imageData.rotate || 0) + Number(t));
    },
    rotateTo: function(t) {
      return t = Number(t), m(t) && this.ready && !this.disabled && this.options.rotatable && (this.imageData.rotate = t % 360, this.renderCanvas(true, true)), this;
    },
    scaleX: function(t) {
      var i = this.imageData.scaleY;
      return this.scale(t, m(i) ? i : 1);
    },
    scaleY: function(t) {
      var i = this.imageData.scaleX;
      return this.scale(m(i) ? i : 1, t);
    },
    scale: function(t) {
      var i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : t, e = this.imageData, n = false;
      return t = Number(t), i = Number(i), this.ready && !this.disabled && this.options.scalable && (m(t) && (e.scaleX = t, n = true), m(i) && (e.scaleY = i, n = true), n && this.renderCanvas(true, true)), this;
    },
    getData: function() {
      var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : false, i = this.options, e = this.imageData, n = this.canvasData, r = this.cropBoxData, o;
      if (this.ready && this.cropped) {
        o = {
          x: r.left - n.left,
          y: r.top - n.top,
          width: r.width,
          height: r.height
        };
        var s = e.width / e.naturalWidth;
        if (A(o, function(c, h) {
          o[h] = c / s;
        }), t) {
          var d = Math.round(o.y + o.height), l = Math.round(o.x + o.width);
          o.x = Math.round(o.x), o.y = Math.round(o.y), o.width = l - o.x, o.height = d - o.y;
        }
      } else o = {
        x: 0,
        y: 0,
        width: 0,
        height: 0
      };
      return i.rotatable && (o.rotate = e.rotate || 0), i.scalable && (o.scaleX = e.scaleX || 1, o.scaleY = e.scaleY || 1), o;
    },
    setData: function(t) {
      var i = this.options, e = this.imageData, n = this.canvasData, r = {};
      if (this.ready && !this.disabled && rt(t)) {
        var o = false;
        i.rotatable && m(t.rotate) && t.rotate !== e.rotate && (e.rotate = t.rotate, o = true), i.scalable && (m(t.scaleX) && t.scaleX !== e.scaleX && (e.scaleX = t.scaleX, o = true), m(t.scaleY) && t.scaleY !== e.scaleY && (e.scaleY = t.scaleY, o = true)), o && this.renderCanvas(true, true);
        var s = e.width / e.naturalWidth;
        m(t.x) && (r.left = t.x * s + n.left), m(t.y) && (r.top = t.y * s + n.top), m(t.width) && (r.width = t.width * s), m(t.height) && (r.height = t.height * s), this.setCropBoxData(r);
      }
      return this;
    },
    getContainerData: function() {
      return this.ready ? C({}, this.containerData) : {};
    },
    getImageData: function() {
      return this.sized ? C({}, this.imageData) : {};
    },
    getCanvasData: function() {
      var t = this.canvasData, i = {};
      return this.ready && A([
        "left",
        "top",
        "width",
        "height",
        "naturalWidth",
        "naturalHeight"
      ], function(e) {
        i[e] = t[e];
      }), i;
    },
    setCanvasData: function(t) {
      var i = this.canvasData, e = i.aspectRatio;
      return this.ready && !this.disabled && rt(t) && (m(t.left) && (i.left = t.left), m(t.top) && (i.top = t.top), m(t.width) ? (i.width = t.width, i.height = t.width / e) : m(t.height) && (i.height = t.height, i.width = t.height * e), this.renderCanvas(true)), this;
    },
    getCropBoxData: function() {
      var t = this.cropBoxData, i;
      return this.ready && this.cropped && (i = {
        left: t.left,
        top: t.top,
        width: t.width,
        height: t.height
      }), i || {};
    },
    setCropBoxData: function(t) {
      var i = this.cropBoxData, e = this.options.aspectRatio, n, r;
      return this.ready && this.cropped && !this.disabled && rt(t) && (m(t.left) && (i.left = t.left), m(t.top) && (i.top = t.top), m(t.width) && t.width !== i.width && (n = true, i.width = t.width), m(t.height) && t.height !== i.height && (r = true, i.height = t.height), e && (n ? i.height = i.width / e : r && (i.width = i.height * e)), this.renderCropBox()), this;
    },
    getCroppedCanvas: function() {
      var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
      if (!this.ready || !window.HTMLCanvasElement) return null;
      var i = this.canvasData, e = Di(this.image, this.imageData, i, t);
      if (!this.cropped) return e;
      var n = this.getData(t.rounded), r = n.x, o = n.y, s = n.width, d = n.height, l = e.width / Math.floor(i.naturalWidth);
      l !== 1 && (r *= l, o *= l, s *= l, d *= l);
      var c = s / d, h = Z({
        aspectRatio: c,
        width: t.maxWidth || 1 / 0,
        height: t.maxHeight || 1 / 0
      }), u = Z({
        aspectRatio: c,
        width: t.minWidth || 0,
        height: t.minHeight || 0
      }, "cover"), g = Z({
        aspectRatio: c,
        width: t.width || (l !== 1 ? e.width : s),
        height: t.height || (l !== 1 ? e.height : d)
      }), v = g.width, x = g.height;
      v = Math.min(h.width, Math.max(u.width, v)), x = Math.min(h.height, Math.max(u.height, x));
      var f = document.createElement("canvas"), E = f.getContext("2d");
      f.width = ot(v), f.height = ot(x), E.fillStyle = t.fillColor || "transparent", E.fillRect(0, 0, v, x);
      var T = t.imageSmoothingEnabled, _ = T === void 0 ? true : T, U = t.imageSmoothingQuality;
      E.imageSmoothingEnabled = _, U && (E.imageSmoothingQuality = U);
      var $ = e.width, p = e.height, w = r, O = o, P, y, b, M, L, B;
      w <= -s || w > $ ? (w = 0, P = 0, b = 0, L = 0) : w <= 0 ? (b = -w, w = 0, P = Math.min($, s + w), L = P) : w <= $ && (b = 0, P = Math.min(s, $ - w), L = P), P <= 0 || O <= -d || O > p ? (O = 0, y = 0, M = 0, B = 0) : O <= 0 ? (M = -O, O = 0, y = Math.min(p, d + O), B = y) : O <= p && (M = 0, y = Math.min(d, p - O), B = y);
      var X = [
        w,
        O,
        P,
        y
      ];
      if (L > 0 && B > 0) {
        var J = v / s;
        X.push(b * J, M * J, L * J, B * J);
      }
      return E.drawImage.apply(E, [
        e
      ].concat(ve(X.map(function(gt) {
        return Math.floor(ot(gt));
      })))), f;
    },
    setAspectRatio: function(t) {
      var i = this.options;
      return !this.disabled && !Ct(t) && (i.aspectRatio = Math.max(0, t) || NaN, this.ready && (this.initCropBox(), this.cropped && this.renderCropBox())), this;
    },
    setDragMode: function(t) {
      var i = this.options, e = this.dragBox, n = this.face;
      if (this.ready && !this.disabled) {
        var r = t === Xt, o = i.movable && t === ye;
        t = r || o ? t : xe, i.dragMode = t, ft(e, pt, t), nt(e, St, r), nt(e, Nt, o), i.cropBoxMovable || (ft(n, pt, t), nt(n, St, r), nt(n, Nt, o));
      }
      return this;
    }
  }, ki = F.Cropper, Re = function() {
    function a(t) {
      var i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
      if (Fe(this, a), !t || !ci.test(t.tagName)) throw new Error("The first argument is required and must be an <img> or <canvas> element.");
      this.element = t, this.options = C({}, he, rt(i) && i), this.cropped = false, this.disabled = false, this.pointers = {}, this.ready = false, this.reloading = false, this.replaced = false, this.sized = false, this.sizing = false, this.init();
    }
    return Ke(a, [
      {
        key: "init",
        value: function() {
          var i = this.element, e = i.tagName.toLowerCase(), n;
          if (!i[D]) {
            if (i[D] = this, e === "img") {
              if (this.isImg = true, n = i.getAttribute("src") || "", this.originalUrl = n, !n) return;
              n = i.src;
            } else e === "canvas" && window.HTMLCanvasElement && (n = i.toDataURL());
            this.load(n);
          }
        }
      },
      {
        key: "load",
        value: function(i) {
          var e = this;
          if (i) {
            this.url = i, this.imageData = {};
            var n = this.element, r = this.options;
            if (!r.rotatable && !r.scalable && (r.checkOrientation = false), !r.checkOrientation || !window.ArrayBuffer) {
              this.clone();
              return;
            }
            if (si.test(i)) {
              hi.test(i) ? this.read(Ei(i)) : this.clone();
              return;
            }
            var o = new XMLHttpRequest(), s = this.clone.bind(this);
            this.reloading = true, this.xhr = o, o.onabort = s, o.onerror = s, o.ontimeout = s, o.onprogress = function() {
              o.getResponseHeader("content-type") !== se && o.abort();
            }, o.onload = function() {
              e.read(o.response);
            }, o.onloadend = function() {
              e.reloading = false, e.xhr = null;
            }, r.checkCrossOrigin && le(i) && n.crossOrigin && (i = ue(i)), o.open("GET", i, true), o.responseType = "arraybuffer", o.withCredentials = n.crossOrigin === "use-credentials", o.send();
          }
        }
      },
      {
        key: "read",
        value: function(i) {
          var e = this.options, n = this.imageData, r = Oi(i), o = 0, s = 1, d = 1;
          if (r > 1) {
            this.url = Ti(i, se);
            var l = Ri(r);
            o = l.rotate, s = l.scaleX, d = l.scaleY;
          }
          e.rotatable && (n.rotate = o), e.scalable && (n.scaleX = s, n.scaleY = d), this.clone();
        }
      },
      {
        key: "clone",
        value: function() {
          var i = this.element, e = this.url, n = i.crossOrigin, r = e;
          this.options.checkCrossOrigin && le(e) && (n || (n = "anonymous"), r = ue(e)), this.crossOrigin = n, this.crossOriginUrl = r;
          var o = document.createElement("img");
          n && (o.crossOrigin = n), o.src = r || e, o.alt = i.alt || "The image to crop", this.image = o, o.onload = this.start.bind(this), o.onerror = this.stop.bind(this), I(o, Jt), i.parentNode.insertBefore(o, i.nextSibling);
        }
      },
      {
        key: "start",
        value: function() {
          var i = this, e = this.image;
          e.onload = null, e.onerror = null, this.sizing = true;
          var n = F.navigator && /(?:iPad|iPhone|iPod).*?AppleWebKit/i.test(F.navigator.userAgent), r = function(l, c) {
            C(i.imageData, {
              naturalWidth: l,
              naturalHeight: c,
              aspectRatio: l / c
            }), i.initialImageData = C({}, i.imageData), i.sizing = false, i.sized = true, i.build();
          };
          if (e.naturalWidth && !n) {
            r(e.naturalWidth, e.naturalHeight);
            return;
          }
          var o = document.createElement("img"), s = document.body || document.documentElement;
          this.sizingImage = o, o.onload = function() {
            r(o.width, o.height), n || s.removeChild(o);
          }, o.src = e.src, n || (o.style.cssText = "left:0;max-height:none!important;max-width:none!important;min-height:0!important;min-width:0!important;opacity:0;position:absolute;top:0;z-index:-1;", s.appendChild(o));
        }
      },
      {
        key: "stop",
        value: function() {
          var i = this.image;
          i.onload = null, i.onerror = null, i.parentNode.removeChild(i), this.image = null;
        }
      },
      {
        key: "build",
        value: function() {
          if (!(!this.sized || this.ready)) {
            var i = this.element, e = this.options, n = this.image, r = i.parentNode, o = document.createElement("div");
            o.innerHTML = li;
            var s = o.querySelector(".".concat(D, "-container")), d = s.querySelector(".".concat(D, "-canvas")), l = s.querySelector(".".concat(D, "-drag-box")), c = s.querySelector(".".concat(D, "-crop-box")), h = c.querySelector(".".concat(D, "-face"));
            this.container = r, this.cropper = s, this.canvas = d, this.dragBox = l, this.cropBox = c, this.viewBox = s.querySelector(".".concat(D, "-view-box")), this.face = h, d.appendChild(n), I(i, W), r.insertBefore(s, i.nextSibling), q(n, Jt), this.initPreview(), this.bind(), e.initialAspectRatio = Math.max(0, e.initialAspectRatio) || NaN, e.aspectRatio = Math.max(0, e.aspectRatio) || NaN, e.viewMode = Math.max(0, Math.min(3, Math.round(e.viewMode))) || 0, I(c, W), e.guides || I(c.getElementsByClassName("".concat(D, "-dashed")), W), e.center || I(c.getElementsByClassName("".concat(D, "-center")), W), e.background && I(s, "".concat(D, "-bg")), e.highlight || I(h, ii), e.cropBoxMovable && (I(h, Nt), ft(h, pt, Pt)), e.cropBoxResizable || (I(c.getElementsByClassName("".concat(D, "-line")), W), I(c.getElementsByClassName("".concat(D, "-point")), W)), this.render(), this.ready = true, this.setDragMode(e.dragMode), e.autoCrop && this.crop(), this.setData(e.data), Y(e.ready) && j(i, re, e.ready, {
              once: true
            }), st(i, re);
          }
        }
      },
      {
        key: "unbuild",
        value: function() {
          if (this.ready) {
            this.ready = false, this.unbind(), this.resetPreview();
            var i = this.cropper.parentNode;
            i && i.removeChild(this.cropper), q(this.element, W);
          }
        }
      },
      {
        key: "uncreate",
        value: function() {
          this.ready ? (this.unbuild(), this.ready = false, this.cropped = false) : this.sizing ? (this.sizingImage.onload = null, this.sizing = false, this.sized = false) : this.reloading ? (this.xhr.onabort = null, this.xhr.abort()) : this.image && this.stop();
        }
      }
    ], [
      {
        key: "noConflict",
        value: function() {
          return window.Cropper = ki, a;
        }
      },
      {
        key: "setDefaults",
        value: function(i) {
          C(he, rt(i) && i);
        }
      }
    ]);
  }();
  C(Re.prototype, Si, Ni, Ai, Li, Bi, Ii);
  const zi = {
    xmlns: "http://www.w3.org/2000/svg",
    width: "32",
    height: "32",
    viewBox: "0 0 1024 1024"
  }, Hi = N("path", {
    fill: "currentColor",
    d: "M168 504.2c1-43.7 10-86.1 26.9-126 17.3-41 42.1-77.7 73.7-109.4S337 212.3 378 195c42.4-17.9 87.4-27 133.9-27s91.5 9.1 133.8 27A341.5 341.5 0 0 1 755 268.8c9.9 9.9 19.2 20.4 27.8 31.4l-60.2 47a8 8 0 0 0 3 14.1l175.7 43c5 1.2 9.9-2.6 9.9-7.7l.8-180.9c0-6.7-7.7-10.5-12.9-6.3l-56.4 44.1C765.8 155.1 646.2 92 511.8 92 282.7 92 96.3 275.6 92 503.8a8 8 0 0 0 8 8.2h60c4.4 0 7.9-3.5 8-7.8m756 7.8h-60c-4.4 0-7.9 3.5-8 7.8-1 43.7-10 86.1-26.9 126-17.3 41-42.1 77.8-73.7 109.4A342.45 342.45 0 0 1 512.1 856a342.24 342.24 0 0 1-243.2-100.8c-9.9-9.9-19.2-20.4-27.8-31.4l60.2-47a8 8 0 0 0-3-14.1l-175.7-43c-5-1.2-9.9 2.6-9.9 7.7l-.7 181c0 6.7 7.7 10.5 12.9 6.3l56.4-44.1C258.2 868.9 377.8 932 512.2 932c229.2 0 415.5-183.7 419.8-411.8a8 8 0 0 0-8-8.2"
  }, null, -1), $i = [
    Hi
  ];
  function Pi(a, t) {
    return z(), H("svg", zi, [
      ...$i
    ]);
  }
  const Xi = {
    render: Pi
  }, Yi = {
    xmlns: "http://www.w3.org/2000/svg",
    width: "32",
    height: "32",
    viewBox: "0 0 1024 1024"
  }, Wi = N("path", {
    fill: "currentColor",
    d: "M400 317.7h73.9V656c0 4.4 3.6 8 8 8h60c4.4 0 8-3.6 8-8V317.7H624c6.7 0 10.4-7.7 6.3-12.9L518.3 163a8 8 0 0 0-12.6 0l-112 141.7c-4.1 5.3-.4 13 6.3 13M878 626h-60c-4.4 0-8 3.6-8 8v154H214V634c0-4.4-3.6-8-8-8h-60c-4.4 0-8 3.6-8 8v198c0 17.7 14.3 32 32 32h684c17.7 0 32-14.3 32-32V634c0-4.4-3.6-8-8-8"
  }, null, -1), Vi = [
    Wi
  ];
  function Ui(a, t) {
    return z(), H("svg", Yi, [
      ...Vi
    ]);
  }
  const ji = {
    render: Ui
  }, Gi = {
    xmlns: "http://www.w3.org/2000/svg",
    width: "32",
    height: "32",
    class: "icon",
    viewBox: "0 0 1024 1024"
  }, qi = N("path", {
    d: "m296.992 216.992-272 272L3.008 512l21.984 23.008 272 272 46.016-46.016L126.016 544h772L680.992 760.992l46.016 46.016 272-272L1020.992 512l-21.984-23.008-272-272-46.048 46.048L898.016 480h-772l216.96-216.992z"
  }, null, -1), Fi = [
    qi
  ];
  function Ki(a, t) {
    return z(), H("svg", Gi, [
      ...Fi
    ]);
  }
  const Qi = {
    render: Ki
  }, Zi = {
    xmlns: "http://www.w3.org/2000/svg",
    width: "32",
    height: "32",
    class: "icon",
    viewBox: "0 0 1024 1024"
  }, Ji = N("path", {
    d: "m512 67.008-23.008 21.984-256 256 46.048 46.048L480 190.016v644L279.008 632.96l-46.048 46.08 256 256 23.008 21.984 23.008-21.984 256-256-46.016-46.016L544 834.016v-644l200.992 200.96 46.016-45.984-256-256z"
  }, null, -1), ta = [
    Ji
  ];
  function ea(a, t) {
    return z(), H("svg", Zi, [
      ...ta
    ]);
  }
  const ia = {
    render: ea
  }, aa = {
    xmlns: "http://www.w3.org/2000/svg",
    width: "32",
    height: "32",
    viewBox: "0 0 1024 1024"
  }, ra = N("path", {
    fill: "currentColor",
    d: "M868 545.5 536.1 163a31.96 31.96 0 0 0-48.3 0L156 545.5a7.97 7.97 0 0 0 6 13.2h81c4.6 0 9-2 12.1-5.5L474 300.9V864c0 4.4 3.6 8 8 8h60c4.4 0 8-3.6 8-8V300.9l218.9 252.3c3 3.5 7.4 5.5 12.1 5.5h81c6.8 0 10.5-8 6-13.2"
  }, null, -1), na = [
    ra
  ];
  function oa(a, t) {
    return z(), H("svg", aa, [
      ...na
    ]);
  }
  const sa = {
    render: oa
  }, ha = {
    xmlns: "http://www.w3.org/2000/svg",
    width: "32",
    height: "32",
    class: "icon",
    viewBox: "0 0 1024 1024"
  }, ca = Ae('<path d="M956.8 988.8H585.6c-16 0-25.6-9.6-25.6-28.8V576c0-16 9.6-28.8 25.6-28.8h371.2c16 0 25.6 9.6 25.6 28.8v384c0 16-9.6 28.8-25.6 28.8M608 937.6h326.4V598.4H608zm-121.6 44.8C262.4 982.4 144 848 144 595.2c0-19.2 9.6-28.8 25.6-28.8s25.6 12.8 25.6 28.8c0 220.8 96 326.4 288 326.4 16 0 25.6 12.8 25.6 28.8s-6.4 32-22.4 32"></path><path d="M262.4 694.4c-6.4 0-9.6-3.2-16-6.4L160 601.6c-9.6-9.6-9.6-22.4 0-28.8s22.4-9.6 28.8 0l86.4 86.4c9.6 9.6 9.6 22.4 0 28.8-3.2 3.2-6.4 6.4-12.8 6.4"></path><path d="M86.4 694.4c-6.4 0-9.6-3.2-16-6.4-9.6-9.6-9.6-22.4 0-28.8l86.4-86.4c9.6-9.6 22.4-9.6 28.8 0 9.6 9.6 9.6 22.4 0 28.8L99.2 688c-3.2 3.2-6.4 6.4-12.8 6.4m790.4-249.6c-16 0-28.8-12.8-28.8-32 0-224-99.2-336-300.8-336-16 0-28.8-12.8-28.8-32s9.6-32 28.8-32c233.6 0 355.2 137.6 355.2 396.8 0 22.4-9.6 35.2-25.6 35.2"></path><path d="M876.8 448c-6.4 0-9.6-3.2-16-6.4l-86.4-86.4c-9.6-9.6-9.6-22.4 0-28.8s22.4-9.6 28.8 0l86.4 86.4c9.6 9.6 9.6 22.4 0 28.8 0 3.2-6.4 6.4-12.8 6.4"></path><path d="M876.8 448c-6.4 0-9.6-3.2-16-6.4-9.6-9.6-9.6-22.4 0-28.8l86.4-86.4c9.6-9.6 22.4-9.6 28.8 0s9.6 22.4 0 28.8l-86.4 86.4c-3.2 3.2-6.4 6.4-12.8 6.4M288 524.8C156.8 524.8 48 416 48 278.4S156.8 35.2 288 35.2 528 144 528 281.6 419.2 524.8 288 524.8m-3.2-432c-99.2 0-179.2 83.2-179.2 185.6S185.6 464 284.8 464 464 380.8 464 278.4 384 92.8 284.8 92.8"></path>', 5), la = [
    ca
  ];
  function ua(a, t) {
    return z(), H("svg", ha, [
      ...la
    ]);
  }
  const da = {
    render: ua
  }, pa = {
    xmlns: "http://www.w3.org/2000/svg",
    width: "32",
    height: "32",
    viewBox: "0 0 1024 1024"
  }, fa = N("path", {
    fill: "currentColor",
    d: "M862 465.3h-81c-4.6 0-9 2-12.1 5.5L550 723.1V160c0-4.4-3.6-8-8-8h-60c-4.4 0-8 3.6-8 8v563.1L255.1 470.8c-3-3.5-7.4-5.5-12.1-5.5h-81c-6.8 0-10.5 8.1-6 13.2L487.9 861a31.96 31.96 0 0 0 48.3 0L868 478.5c4.5-5.2.8-13.2-6-13.2"
  }, null, -1), ga = [
    fa
  ];
  function va(a, t) {
    return z(), H("svg", pa, [
      ...ga
    ]);
  }
  const ma = {
    render: va
  }, wa = {
    xmlns: "http://www.w3.org/2000/svg",
    width: "32",
    height: "32",
    viewBox: "0 0 1024 1024"
  }, ba = N("path", {
    fill: "currentColor",
    d: "M872 474H286.9l350.2-304c5.6-4.9 2.2-14-5.2-14h-88.5c-3.9 0-7.6 1.4-10.5 3.9L155 487.8a31.96 31.96 0 0 0 0 48.3L535.1 866c1.5 1.3 3.3 2 5.2 2h91.5c7.4 0 10.8-9.2 5.2-14L286.9 550H872c4.4 0 8-3.6 8-8v-60c0-4.4-3.6-8-8-8"
  }, null, -1), ya = [
    ba
  ];
  function xa(a, t) {
    return z(), H("svg", wa, [
      ...ya
    ]);
  }
  const _a = {
    render: xa
  }, Da = {
    xmlns: "http://www.w3.org/2000/svg",
    width: "32",
    height: "32",
    viewBox: "0 0 1024 1024"
  }, Ca = N("path", {
    fill: "currentColor",
    d: "M505.7 661a8 8 0 0 0 12.6 0l112-141.7c4.1-5.2.4-12.9-6.3-12.9h-74.1V168c0-4.4-3.6-8-8-8h-60c-4.4 0-8 3.6-8 8v338.3H400c-6.7 0-10.4 7.7-6.3 12.9zM878 626h-60c-4.4 0-8 3.6-8 8v154H214V634c0-4.4-3.6-8-8-8h-60c-4.4 0-8 3.6-8 8v198c0 17.7 14.3 32 32 32h684c17.7 0 32-14.3 32-32V634c0-4.4-3.6-8-8-8"
  }, null, -1), Ma = [
    Ca
  ];
  function Ea(a, t) {
    return z(), H("svg", Da, [
      ...Ma
    ]);
  }
  const Ta = {
    render: Ea
  }, Oa = {
    xmlns: "http://www.w3.org/2000/svg",
    width: "32",
    height: "32",
    viewBox: "0 0 1024 1024"
  }, Ra = N("path", {
    fill: "currentColor",
    d: "M869 487.8 491.2 159.9c-2.9-2.5-6.6-3.9-10.5-3.9h-88.5c-7.4 0-10.8 9.2-5.2 14l350.2 304H152c-4.4 0-8 3.6-8 8v60c0 4.4 3.6 8 8 8h585.1L386.9 854c-5.6 4.9-2.2 14 5.2 14h91.5c1.9 0 3.8-.7 5.2-2L869 536.2a32.07 32.07 0 0 0 0-48.4"
  }, null, -1), Sa = [
    Ra
  ];
  function Na(a, t) {
    return z(), H("svg", Oa, [
      ...Sa
    ]);
  }
  const Aa = {
    render: Na
  }, La = {
    xmlns: "http://www.w3.org/2000/svg",
    width: "32",
    height: "32",
    viewBox: "0 0 1024 1024"
  }, Ba = N("path", {
    fill: "currentColor",
    d: "M672 418H144c-17.7 0-32 14.3-32 32v414c0 17.7 14.3 32 32 32h528c17.7 0 32-14.3 32-32V450c0-17.7-14.3-32-32-32m-44 402H188V494h440z"
  }, null, -1), Ia = N("path", {
    fill: "currentColor",
    d: "M819.3 328.5c-78.8-100.7-196-153.6-314.6-154.2l-.2-64c0-6.5-7.6-10.1-12.6-6.1l-128 101c-4 3.1-3.9 9.1 0 12.3L492 318.6c5.1 4 12.7.4 12.6-6.1v-63.9c12.9.1 25.9.9 38.8 2.5 42.1 5.2 82.1 18.2 119 38.7 38.1 21.2 71.2 49.7 98.4 84.3 27.1 34.7 46.7 73.7 58.1 115.8 11 40.7 14 82.7 8.9 124.8-.7 5.4-1.4 10.8-2.4 16.1h74.9c14.8-103.6-11.3-213-81-302.3"
  }, null, -1), ka = [
    Ba,
    Ia
  ];
  function za(a, t) {
    return z(), H("svg", La, [
      ...ka
    ]);
  }
  const Ha = {
    render: za
  }, $a = {
    xmlns: "http://www.w3.org/2000/svg",
    width: "32",
    height: "32",
    viewBox: "0 0 1024 1024"
  }, Pa = N("path", {
    fill: "currentColor",
    d: "M637 443H519V309c0-4.4-3.6-8-8-8h-60c-4.4 0-8 3.6-8 8v134H325c-4.4 0-8 3.6-8 8v60c0 4.4 3.6 8 8 8h118v134c0 4.4 3.6 8 8 8h60c4.4 0 8-3.6 8-8V519h118c4.4 0 8-3.6 8-8v-60c0-4.4-3.6-8-8-8m284 424L775 721c122.1-148.9 113.6-369.5-26-509-148-148.1-388.4-148.1-537 0-148.1 148.6-148.1 389 0 537 139.5 139.6 360.1 148.1 509 26l146 146c3.2 2.8 8.3 2.8 11 0l43-43c2.8-2.7 2.8-7.8 0-11M696 696c-118.8 118.7-311.2 118.7-430 0-118.7-118.8-118.7-311.2 0-430 118.8-118.7 311.2-118.7 430 0 118.7 118.8 118.7 311.2 0 430"
  }, null, -1), Xa = [
    Pa
  ];
  function Ya(a, t) {
    return z(), H("svg", $a, [
      ...Xa
    ]);
  }
  const Wa = {
    render: Ya
  }, Va = {
    xmlns: "http://www.w3.org/2000/svg",
    width: "32",
    height: "32",
    viewBox: "0 0 1024 1024"
  }, Ua = N("path", {
    fill: "currentColor",
    d: "M480.5 251.2c13-1.6 25.9-2.4 38.8-2.5v63.9c0 6.5 7.5 10.1 12.6 6.1L660 217.6c4-3.2 4-9.2 0-12.3l-128-101c-5.1-4-12.6-.4-12.6 6.1l-.2 64c-118.6.5-235.8 53.4-314.6 154.2-69.6 89.2-95.7 198.6-81.1 302.4h74.9c-.9-5.3-1.7-10.7-2.4-16.1-5.1-42.1-2.1-84.1 8.9-124.8 11.4-42.2 31-81.1 58.1-115.8 27.2-34.7 60.3-63.2 98.4-84.3 37-20.6 76.9-33.6 119.1-38.8"
  }, null, -1), ja = N("path", {
    fill: "currentColor",
    d: "M880 418H352c-17.7 0-32 14.3-32 32v414c0 17.7 14.3 32 32 32h528c17.7 0 32-14.3 32-32V450c0-17.7-14.3-32-32-32m-44 402H396V494h440z"
  }, null, -1), Ga = [
    Ua,
    ja
  ];
  function qa(a, t) {
    return z(), H("svg", Va, [
      ...Ga
    ]);
  }
  const Fa = {
    render: qa
  }, Ka = {
    xmlns: "http://www.w3.org/2000/svg",
    width: "32",
    height: "32",
    viewBox: "0 0 1024 1024"
  }, Qa = N("path", {
    fill: "currentColor",
    d: "M637 443H325c-4.4 0-8 3.6-8 8v60c0 4.4 3.6 8 8 8h312c4.4 0 8-3.6 8-8v-60c0-4.4-3.6-8-8-8m284 424L775 721c122.1-148.9 113.6-369.5-26-509-148-148.1-388.4-148.1-537 0-148.1 148.6-148.1 389 0 537 139.5 139.6 360.1 148.1 509 26l146 146c3.2 2.8 8.3 2.8 11 0l43-43c2.8-2.7 2.8-7.8 0-11M696 696c-118.8 118.7-311.2 118.7-430 0-118.7-118.8-118.7-311.2 0-430 118.8-118.7 311.2-118.7 430 0 118.7 118.8 118.7 311.2 0 430"
  }, null, -1), Za = [
    Qa
  ];
  function Ja(a, t) {
    return z(), H("svg", Ka, [
      ...Za
    ]);
  }
  let tr, er, ir, ar, rr, nr, or, sr, hr, cr, lr;
  tr = {
    render: Ja
  };
  er = {
    aspectRatio: 1,
    zoomable: true,
    zoomOnTouch: true,
    zoomOnWheel: true,
    cropBoxMovable: true,
    cropBoxResizable: true,
    toggleDragModeOnDblclick: true,
    autoCrop: true,
    background: true,
    highlight: true,
    center: true,
    responsive: true,
    restore: true,
    checkCrossOrigin: true,
    checkOrientation: true,
    scalable: true,
    modal: true,
    guides: true,
    movable: true,
    rotatable: true
  };
  ir = {
    src: {
      type: String,
      required: true
    },
    alt: {
      type: String
    },
    circled: {
      type: Boolean,
      default: false
    },
    isClose: {
      type: Boolean,
      default: true
    },
    realTimePreview: {
      type: Boolean,
      default: true
    },
    height: {
      type: [
        String,
        Number
      ],
      default: "360px"
    },
    crossorigin: {
      type: String,
      default: void 0
    },
    imageStyle: {
      type: Object,
      default: () => ({})
    },
    options: {
      type: Object,
      default: () => ({})
    }
  };
  ar = Et({
    name: "ReCropper",
    props: ir,
    setup(a, { attrs: t, emit: i }) {
      const e = V(), n = V(), r = V(), o = V(a.circled), s = V(a.isClose), d = V(a.src), l = V(false), c = V();
      let h = 1, u = 1;
      const g = ze(_, 80), v = vt(() => __spreadValues({
        height: a.height,
        maxWidth: "100%"
      }, a.imageStyle)), x = vt(() => [
        t.class,
        {
          "re-circled": o.value
        }
      ]), f = vt(() => [
        "p-[6px]",
        "h-[30px]",
        "w-[30px]",
        "outline-none",
        "rounded-[4px]",
        "cursor-pointer",
        "hover:bg-[rgba(0,0,0,0.06)]"
      ]), E = vt(() => ({
        height: `${a.height}`.replace(/px/, "") + "px"
      }));
      Le(T), Be(() => {
        var _a2;
        (_a2 = r.value) == null ? void 0 : _a2.destroy(), l.value = false, r.value = null, c.value = "", h = 1, u = 1;
      }), Ie(e, () => p("reset"));
      function T() {
        return __async(this, null, function* () {
          const y = Tt(n);
          y && (r.value = new Re(y, __spreadValues(__spreadProps(__spreadValues({}, er), {
            ready: () => {
              l.value = true, _(), ke(400).then(() => i("readied", r.value));
            },
            crop() {
              g();
            },
            zoom() {
              g();
            },
            cropmove() {
              g();
            }
          }), a.options)));
        });
      }
      function _() {
        a.realTimePreview && U();
      }
      function U() {
        if (!r.value) return;
        (o.value ? $() : r.value.getCroppedCanvas()).toBlob((b) => {
          if (!b) return;
          const M = new FileReader();
          M.readAsDataURL(b), M.onloadend = (L) => {
            var _a2;
            !((_a2 = L.target) == null ? void 0 : _a2.result) || !b || (c.value = L.target.result, i("cropper", {
              base64: L.target.result,
              blob: b,
              info: __spreadValues({
                size: b.size
              }, r.value.getData())
            }));
          }, M.onerror = () => {
            i("error");
          };
        });
      }
      function $() {
        const y = r.value.getCroppedCanvas(), b = document.createElement("canvas"), M = b.getContext("2d"), L = y.width, B = y.height;
        return b.width = L, b.height = B, M.imageSmoothingEnabled = true, M.drawImage(y, 0, 0, L, B), M.globalCompositeOperation = "destination-in", M.beginPath(), M.arc(L / 2, B / 2, Math.min(L, B) / 2, 0, 2 * Math.PI, true), M.fill(), b;
      }
      function p(y, b) {
        var _a2, _b, _c, _d;
        y === "scaleX" && (h = b = h === -1 ? 1 : -1), y === "scaleY" && (u = b = u === -1 ? 1 : -1), b && Ve(b) ? (_b = (_a2 = r.value) == null ? void 0 : _a2[y]) == null ? void 0 : _b.call(_a2, ...b) : (_d = (_c = r.value) == null ? void 0 : _c[y]) == null ? void 0 : _d.call(_c, b);
      }
      function w(y) {
        const b = new FileReader();
        return b.readAsDataURL(y), d.value = "", b.onload = (M) => {
          var _a2;
          d.value = (_a2 = M.target) == null ? void 0 : _a2.result;
        }, b.onloadend = () => {
          T();
        }, false;
      }
      const O = Et({
        directives: {
          tippy: Pe,
          longpress: Xe
        },
        setup() {
          return () => S("div", {
            class: "flex flex-wrap w-[60px] justify-between"
          }, [
            S(Ye, {
              accept: "image/*",
              "show-file-list": false,
              "before-upload": w
            }, {
              default: () => [
                k(S(ji, {
                  class: f.value
                }, null), [
                  [
                    R("tippy"),
                    {
                      content: "\u4E0A\u4F20",
                      placement: "left-start"
                    }
                  ]
                ])
              ]
            }),
            k(S(Ta, {
              class: f.value,
              onClick: () => We(c.value, "cropping.png")
            }, null), [
              [
                R("tippy"),
                {
                  content: "\u4E0B\u8F7D",
                  placement: "right-start"
                }
              ]
            ]),
            k(S(da, {
              class: f.value,
              onClick: () => {
                o.value = !o.value, _();
              }
            }, null), [
              [
                R("tippy"),
                {
                  content: "\u5706\u5F62\u3001\u77E9\u5F62\u88C1\u526A",
                  placement: "left-start"
                }
              ]
            ]),
            k(S(Xi, {
              class: f.value,
              onClick: () => p("reset")
            }, null), [
              [
                R("tippy"),
                {
                  content: "\u91CD\u7F6E",
                  placement: "right-start"
                }
              ]
            ]),
            k(S(sa, {
              class: f.value
            }, null), [
              [
                R("tippy"),
                {
                  content: "\u4E0A\u79FB\uFF08\u53EF\u957F\u6309\uFF09",
                  placement: "left-start"
                }
              ],
              [
                R("longpress"),
                () => p("move", [
                  0,
                  -10
                ]),
                "0:100"
              ]
            ]),
            k(S(ma, {
              class: f.value
            }, null), [
              [
                R("tippy"),
                {
                  content: "\u4E0B\u79FB\uFF08\u53EF\u957F\u6309\uFF09",
                  placement: "right-start"
                }
              ],
              [
                R("longpress"),
                () => p("move", [
                  0,
                  10
                ]),
                "0:100"
              ]
            ]),
            k(S(_a, {
              class: f.value
            }, null), [
              [
                R("tippy"),
                {
                  content: "\u5DE6\u79FB\uFF08\u53EF\u957F\u6309\uFF09",
                  placement: "left-start"
                }
              ],
              [
                R("longpress"),
                () => p("move", [
                  -10,
                  0
                ]),
                "0:100"
              ]
            ]),
            k(S(Aa, {
              class: f.value
            }, null), [
              [
                R("tippy"),
                {
                  content: "\u53F3\u79FB\uFF08\u53EF\u957F\u6309\uFF09",
                  placement: "right-start"
                }
              ],
              [
                R("longpress"),
                () => p("move", [
                  10,
                  0
                ]),
                "0:100"
              ]
            ]),
            k(S(Qi, {
              class: f.value,
              onClick: () => p("scaleX", -1)
            }, null), [
              [
                R("tippy"),
                {
                  content: "\u6C34\u5E73\u7FFB\u8F6C",
                  placement: "left-start"
                }
              ]
            ]),
            k(S(ia, {
              class: f.value,
              onClick: () => p("scaleY", -1)
            }, null), [
              [
                R("tippy"),
                {
                  content: "\u5782\u76F4\u7FFB\u8F6C",
                  placement: "right-start"
                }
              ]
            ]),
            k(S(Ha, {
              class: f.value,
              onClick: () => p("rotate", -45)
            }, null), [
              [
                R("tippy"),
                {
                  content: "\u9006\u65F6\u9488\u65CB\u8F6C",
                  placement: "left-start"
                }
              ]
            ]),
            k(S(Fa, {
              class: f.value,
              onClick: () => p("rotate", 45)
            }, null), [
              [
                R("tippy"),
                {
                  content: "\u987A\u65F6\u9488\u65CB\u8F6C",
                  placement: "right-start"
                }
              ]
            ]),
            k(S(Wa, {
              class: f.value
            }, null), [
              [
                R("tippy"),
                {
                  content: "\u653E\u5927\uFF08\u53EF\u957F\u6309\uFF09",
                  placement: "left-start"
                }
              ],
              [
                R("longpress"),
                () => p("zoom", 0.1),
                "0:100"
              ]
            ]),
            k(S(tr, {
              class: f.value
            }, null), [
              [
                R("tippy"),
                {
                  content: "\u7F29\u5C0F\uFF08\u53EF\u957F\u6309\uFF09",
                  placement: "right-start"
                }
              ],
              [
                R("longpress"),
                () => p("zoom", -0.1),
                "0:100"
              ]
            ])
          ]);
        }
      });
      function P(y) {
        y.preventDefault();
        const { show: b, setProps: M, destroy: L, state: B } = He(e, {
          content: O,
          arrow: false,
          theme: "light",
          trigger: "manual",
          interactive: true,
          appendTo: "parent",
          placement: "bottom-end"
        });
        if (M({
          getReferenceClientRect: () => ({
            width: 0,
            height: 0,
            top: y.clientY,
            bottom: y.clientY,
            left: y.clientX,
            right: y.clientX
          })
        }), b(), s.value) {
          if (!B.value.isShown && !B.value.isVisible) return;
          $e(e, "click", L);
        }
      }
      return {
        inSrc: d,
        props: a,
        imgElRef: n,
        tippyElRef: e,
        getClass: x,
        getWrapperStyle: E,
        getImageStyle: v,
        isReady: l,
        croppered: U,
        onContextmenu: P
      };
    },
    render() {
      const { inSrc: a, isReady: t, getClass: i, getImageStyle: e, onContextmenu: n, getWrapperStyle: r } = this, { alt: o, crossorigin: s } = this.props;
      return a ? S("div", {
        ref: "tippyElRef",
        class: i,
        style: r,
        onContextmenu: (d) => n(d)
      }, [
        k(S("img", {
          ref: "imgElRef",
          style: e,
          src: a,
          alt: o,
          crossorigin: s
        }, null), [
          [
            de,
            t
          ]
        ])
      ]) : null;
    }
  });
  rr = pe(ar);
  nr = {
    "element-loading-background": "transparent"
  };
  or = {
    class: "w-[18vw]"
  };
  sr = {
    class: "mt-1 text-center"
  };
  hr = {
    class: "flex flex-wrap justify-center items-center text-center"
  };
  cr = {
    key: 1,
    class: "mt-1"
  };
  lr = Et({
    name: "ReCropperPreview",
    __name: "index",
    props: {
      imgSrc: String
    },
    emits: [
      "cropper"
    ],
    setup(a, { expose: t, emit: i }) {
      const e = i, n = V(), r = V(), o = V(), s = V(false), d = V("");
      function l({ base64: h, blob: u, info: g }) {
        n.value = g, d.value = h, e("cropper", {
          base64: h,
          blob: u,
          info: g
        });
      }
      function c() {
        r.value.hide();
      }
      return t({
        hidePopover: c
      }), (h, u) => {
        const g = qt("el-image"), v = qt("el-popover"), x = R("loading");
        return k((z(), H("div", nr, [
          S(v, {
            ref_key: "popoverRef",
            ref: r,
            visible: s.value,
            placement: "right",
            width: "18vw"
          }, {
            reference: Gt(() => [
              N("div", or, [
                S(Tt(rr), {
                  ref_key: "refCropper",
                  ref: o,
                  src: a.imgSrc,
                  circled: "",
                  onCropper: l,
                  onReadied: u[0] || (u[0] = (f) => s.value = true)
                }, null, 8, [
                  "src"
                ]),
                k(N("p", sr, " \u6E29\u99A8\u63D0\u793A\uFF1A\u53F3\u952E\u4E0A\u65B9\u88C1\u526A\u533A\u53EF\u5F00\u542F\u529F\u80FD\u83DC\u5355 ", 512), [
                  [
                    de,
                    s.value
                  ]
                ])
              ])
            ]),
            default: Gt(() => [
              N("div", hr, [
                d.value ? (z(), Ue(g, {
                  key: 0,
                  src: d.value,
                  "preview-src-list": Array.of(d.value),
                  fit: "cover"
                }, null, 8, [
                  "src",
                  "preview-src-list"
                ])) : Ft("", true),
                n.value ? (z(), H("div", cr, [
                  N("p", null, " \u56FE\u50CF\u5927\u5C0F\uFF1A" + mt(parseInt(n.value.width)) + " \xD7 " + mt(parseInt(n.value.height)) + "\u50CF\u7D20 ", 1),
                  N("p", null, " \u6587\u4EF6\u5927\u5C0F\uFF1A" + mt(Tt(je)(n.value.size)) + "\uFF08" + mt(n.value.size) + " \u5B57\u8282\uFF09 ", 1)
                ])) : Ft("", true)
              ])
            ]),
            _: 1
          }, 8, [
            "visible"
          ])
        ])), [
          [
            x,
            !s.value
          ]
        ]);
      };
    }
  });
  dr = pe(lr);
  pr = (a) => Ge.request("post", "/file", {
    data: a
  }, {
    headers: {
      "Content-Type": "multipart/form-data"
    }
  });
}));
export {
  dr as R,
  __tla,
  pr as u
};
