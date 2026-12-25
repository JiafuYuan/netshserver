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
import { q as s, aO as o, __tla as __tla_0 } from "./index-DwPguoBM.js";
let I, h;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch (e) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  let l, e, t, c;
  l = s(false);
  e = s(null);
  t = s("");
  h = () => ({
    isDisabled: l,
    timer: e,
    text: t,
    start: (n, r, a = 60) => __async(void 0, null, function* () {
      if (!n) return;
      const u = o(a, true);
      yield n.validateField(r, (v) => {
        v && (clearInterval(e.value), l.value = true, t.value = `${a}`, e.value = setInterval(() => {
          a > 0 ? (a -= 1, t.value = `${a}`) : (t.value = "", l.value = false, clearInterval(e.value), a = u);
        }, 1e3));
      });
    }),
    end: () => {
      t.value = "", l.value = false, clearInterval(e.value);
    }
  });
  c = {
    width: 1024,
    height: 1024,
    body: '<path fill="currentColor" d="M224 768v96.064a64 64 0 0 0 64 64h448a64 64 0 0 0 64-64V768H224zm0-64h576V160a64 64 0 0 0-64-64H288a64 64 0 0 0-64 64v544zm32 288a96 96 0 0 1-96-96V128a96 96 0 0 1 96-96h512a96 96 0 0 1 96 96v768a96 96 0 0 1-96 96H256zm304-144a48 48 0 1 1-96 0a48 48 0 0 1 96 0z"/>'
  };
  I = c;
}));
export {
  I,
  __tla,
  h as u
};
