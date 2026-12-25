var __async = (__this, __arguments, generator) => {
  return new Promise((resolve, reject) => {
    var fulfilled = (value) => {
      try {
        step(generator.next(value));
      } catch (e2) {
        reject(e2);
      }
    };
    var rejected = (value) => {
      try {
        step(generator.throw(value));
      } catch (e2) {
        reject(e2);
      }
    };
    var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
    step((generator = generator.apply(__this, __arguments)).next());
  });
};
import { aT as e, __tla as __tla_0 } from "./index-DwPguoBM.js";
let a, u, p, d;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch (e2) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  p = (t) => e.request("get", "/dept", {
    data: t
  });
  a = (t) => e.request("post", "/dept", {
    data: t
  });
  d = (t, s) => e.request("put", `/dept/${t}`, {
    data: s
  });
  u = (t) => e.request("delete", "/dept", {
    params: {
      ids: t
    }
  });
}));
export {
  __tla,
  a,
  u as d,
  p as g,
  d as u
};
