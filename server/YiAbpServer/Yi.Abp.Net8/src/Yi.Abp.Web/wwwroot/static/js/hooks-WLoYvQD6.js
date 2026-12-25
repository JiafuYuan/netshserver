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
import { d as r, al as f, b3 as l, b4 as c, b5 as u, __tla as __tla_0 } from "./index-DwPguoBM.js";
let d;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch (e) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  d = function(e, o) {
    const t = /^IF-/;
    if (t.test(e)) {
      const n = e.split(t)[1], s = n.slice(0, n.indexOf(" ") == -1 ? n.length : n.indexOf(" ")), i = n.slice(n.indexOf(" ") + 1, n.length);
      return r({
        name: "FontIcon",
        render() {
          return f(l, __spreadValues({
            icon: s,
            iconType: i
          }, o));
        }
      });
    } else return typeof e == "function" || typeof (e == null ? void 0 : e.render) == "function" ? o ? f(e, __spreadValues({}, o)) : e : typeof e == "object" ? r({
      name: "OfflineIcon",
      render() {
        return f(c, __spreadValues({
          icon: e
        }, o));
      }
    }) : r({
      name: "Icon",
      render() {
        const n = e && e.includes(":") ? u : c;
        return f(n, __spreadValues({
          icon: e
        }, o));
      }
    });
  };
}));
export {
  __tla,
  d as u
};
