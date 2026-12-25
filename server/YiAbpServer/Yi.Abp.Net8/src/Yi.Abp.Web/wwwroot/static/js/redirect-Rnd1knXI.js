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
import { d as c, u as s, e as p, c as u, o as _, __tla as __tla_0 } from "./index-DwPguoBM.js";
let l;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch (e) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  l = c({
    name: "Redirect",
    __name: "redirect",
    setup(i) {
      const { currentRoute: r, replace: t } = s(), { params: a, query: n } = p(r), { path: e } = a, o = Array.isArray(e) ? e.join("/") : e;
      return t({
        path: "/" + o,
        query: n
      }), (m, d) => (_(), u("div"));
    }
  });
}));
export {
  __tla,
  l as default
};
