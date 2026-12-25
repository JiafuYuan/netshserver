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
let i, g, p, o, a, n, U, q, d, c, f;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch (e) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  a = (e) => t.request("get", "/user", {
    params: e
  });
  n = (e) => t.request("get", `/user/${e}`, {});
  o = (e) => t.request("delete", "/user", {
    params: {
      ids: e
    }
  });
  c = (e, s) => t.request("put", `/account/rest-password/${e}`, {
    data: {
      password: s
    }
  });
  p = (e, s) => t.request("put", `/user/${e}/${s}`, {});
  d = (e, s) => t.request("put", `/user/${e}`, {
    data: s
  });
  q = (e) => t.request("post", "/user", {
    data: e
  });
  U = () => t.request("get", "/account", {});
  g = (e) => t.request("put", "/user/profile", {
    data: e
  });
  i = (e) => t.request("put", "/account/icon", {
    data: e
  });
  f = (e, s) => {
    const r = {
      oldPassword: e,
      newPassword: s
    };
    return t.request("put", "/account/password", {
      data: r
    });
  };
}));
export {
  __tla,
  i as a,
  g as b,
  p as c,
  o as d,
  a as e,
  n as f,
  U as g,
  q as h,
  d as i,
  c as r,
  f as u
};
