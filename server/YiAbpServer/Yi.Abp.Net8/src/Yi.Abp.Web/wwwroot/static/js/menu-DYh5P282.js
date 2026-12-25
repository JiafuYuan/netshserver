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
let o, a, g, d, p, r, u, c, m;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch (e) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  r = (e) => t.request("get", "/menu", {
    params: e
  });
  u = (e) => t.request("get", "/menu", {
    params: e
  });
  o = (e) => t.request("get", `/menu/${e}`, {});
  a = (e) => t.request("post", "/menu", {
    data: e
  });
  m = (e, n) => t.request("put", `/menu/${e}`, {
    data: n
  });
  p = (e) => t.request("delete", "/menu", {
    params: {
      ids: e
    }
  });
  c = (e) => t.request("post", "/menu/menuImportExcel ", {
    data: e
  });
  g = (e) => t.request("get", "/menu/getMenusToExcel", {
    params: e
  });
  d = (e) => t.request("get", "/commonFile/downloadFile", {
    params: e,
    responseType: "blob"
  });
}));
export {
  __tla,
  o as a,
  a as b,
  g as c,
  d,
  p as e,
  r as f,
  u as g,
  c as i,
  m as u
};
