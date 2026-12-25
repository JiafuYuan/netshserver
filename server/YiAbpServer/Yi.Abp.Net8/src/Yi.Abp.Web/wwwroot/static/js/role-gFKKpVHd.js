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
import { aT as t, __tla as __tla_0 } from "./index-DwPguoBM.js";
let n, a, c, g, p, o, u, l;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch (e) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  o = () => t.request("get", "/role", {});
  u = (e) => t.request("get", "/role", {
    params: e
  });
  n = (e) => t.request("get", `/role/${e}`, {});
  a = (e) => t.request("post", "/role", {
    data: e
  });
  l = (e, r) => t.request("put", `/role/${e}`, {
    data: r
  });
  c = (e, r) => t.request("put", `/role/${e}/${r}`, {});
  g = (e) => t.request("delete", "/role", {
    params: {
      ids: e
    }
  });
  p = (e) => t.request("get", `/menu/role-id/${e}`, {});
}));
export {
  __tla,
  n as a,
  a as b,
  c,
  g as d,
  p as e,
  o as f,
  u as g,
  l as u
};
