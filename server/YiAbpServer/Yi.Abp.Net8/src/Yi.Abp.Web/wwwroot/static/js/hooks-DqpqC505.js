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
import { am as a, v as o, __tla as __tla_0 } from "./index-DwPguoBM.js";
let f;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch (e) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  f = function() {
    const { isDark: e } = a(), t = o(() => ({
      "--el-switch-on-color": "#6abe39",
      "--el-switch-off-color": "#e84749"
    })), l = o(() => (r) => r === 1 ? {
      "--el-tag-text-color": e.value ? "#6abe39" : "#389e0d",
      "--el-tag-bg-color": e.value ? "#172412" : "#f6ffed",
      "--el-tag-border-color": e.value ? "#274a17" : "#b7eb8f"
    } : {
      "--el-tag-text-color": e.value ? "#e84749" : "#cf1322",
      "--el-tag-bg-color": e.value ? "#2b1316" : "#fff1f0",
      "--el-tag-border-color": e.value ? "#58191c" : "#ffa39e"
    });
    return {
      isDark: e,
      switchStyle: t,
      tagStyle: l
    };
  };
}));
export {
  __tla,
  f as u
};
