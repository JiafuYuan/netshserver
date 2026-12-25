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
import { d as o, j as i, w as n, al as a, __tla as __tla_0 } from "./index-DwPguoBM.js";
let r;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch (e) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  r = o({
    name: "Motion",
    props: {
      delay: {
        type: Number,
        default: 50
      }
    },
    render() {
      const { delay: t } = this, e = i("motion");
      return n(a("div", {}, {
        default: () => [
          this.$slots.default()
        ]
      }), [
        [
          e,
          {
            initial: {
              opacity: 0,
              y: 100
            },
            enter: {
              opacity: 1,
              y: 0,
              transition: {
                delay: t
              }
            }
          }
        ]
      ]);
    }
  });
}));
export {
  r as M,
  __tla
};
