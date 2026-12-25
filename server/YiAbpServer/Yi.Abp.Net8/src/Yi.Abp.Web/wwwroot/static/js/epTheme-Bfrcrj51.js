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
import { l as s, N as o, t as r, m, s as h, __tla as __tla_0 } from "./index-DwPguoBM.js";
let a;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch (e) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  const p = s({
    id: "pure-epTheme",
    state: () => {
      var _a, _b, _c, _d;
      return {
        epThemeColor: (_b = (_a = o().getItem(`${r()}layout`)) == null ? void 0 : _a.epThemeColor) != null ? _b : m().EpThemeColor,
        epTheme: (_d = (_c = o().getItem(`${r()}layout`)) == null ? void 0 : _c.theme) != null ? _d : m().Theme
      };
    },
    getters: {
      getEpThemeColor(e) {
        return e.epThemeColor;
      },
      fill(e) {
        return e.epTheme === "light" ? "#409eff" : "#fff";
      }
    },
    actions: {
      setEpThemeColor(e) {
        const t = o().getItem(`${r()}layout`);
        this.epTheme = t == null ? void 0 : t.theme, this.epThemeColor = e, t && (t.epThemeColor = e, o().setItem(`${r()}layout`, t));
      }
    }
  });
  a = function() {
    return p(h);
  };
}));
export {
  __tla,
  a as u
};
