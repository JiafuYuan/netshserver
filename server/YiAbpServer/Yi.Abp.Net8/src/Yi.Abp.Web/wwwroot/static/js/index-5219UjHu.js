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
import { aT as r, __tla as __tla_0 } from "./index-DwPguoBM.js";
let P, x, m, c, d, s, q, i, l, b, p, a, n, y, g, u;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch (e) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  s = (t) => r.request("get", "/port-proxy", {
    params: t
  });
  p = (t) => r.request("post", "/port-proxy", {
    data: t
  });
  u = (t, e) => r.request("put", `/port-proxy/${t}`, {
    data: e
  });
  n = (t) => r.request("delete", "/port-proxy", {
    params: {
      ids: t
    }
  });
  y = (t, e) => r.request("put", `/port-proxy/${t}/enable/${e}`);
  a = (t) => r.request("post", `/port-proxy/${t}/apply`);
  x = (t) => r.request("get", "/port-proxy/system-rules", {
    params: t ? {
      proxyType: t
    } : {}
  });
  l = () => r.request("post", "/port-proxy/import-from-system");
  P = () => r.request("post", "/port-proxy/apply-all");
  c = (t) => r.request("post", "/port-proxy/delete-system-rule", {
    data: t
  });
  g = (t) => r.request("post", "/port-proxy/test-connectivity", {
    data: t
  });
  q = () => r.request("get", "/port-proxy/dashboard");
  m = (t) => r.request("get", "/port-proxy/logs", {
    params: t
  });
  d = () => r.request("delete", "/port-proxy/logs/clear");
  i = () => r.request("get", "/port-proxy/groups");
  b = () => r.request("get", "/port-proxy/host-info");
}));
export {
  __tla,
  P as a,
  x as b,
  m as c,
  c as d,
  d as e,
  s as f,
  q as g,
  i as h,
  l as i,
  b as j,
  p as k,
  a as l,
  n as m,
  y as s,
  g as t,
  u
};
