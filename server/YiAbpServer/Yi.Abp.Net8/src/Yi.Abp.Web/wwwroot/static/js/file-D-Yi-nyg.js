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
import { Z as t, aZ as s, __tla as __tla_0 } from "./index-DwPguoBM.js";
let n, o;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch (e) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  o = "/static/png/user-C_FJ_LYd.png";
  n = function(r, e) {
    return t(r) ? e : `${s().getApiBaseUrl}/file/${r}`;
  };
}));
export {
  __tla,
  n as g,
  o as u
};
