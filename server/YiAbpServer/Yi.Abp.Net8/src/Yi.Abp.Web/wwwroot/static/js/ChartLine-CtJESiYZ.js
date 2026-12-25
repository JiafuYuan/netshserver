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
import { d as n, am as l, v as c, q as d, bk as i, o as p, c as f, __tla as __tla_0 } from "./index-DwPguoBM.js";
let y;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch (e) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  y = n({
    __name: "ChartLine",
    props: {
      data: {
        type: Array,
        default: () => []
      },
      color: {
        type: String,
        default: "#41b6ff"
      }
    },
    setup(o) {
      const e = o, { isDark: a } = l(), s = c(() => a.value ? "dark" : "light"), t = d(), { setOptions: r } = i(t, {
        theme: s,
        renderer: "svg"
      });
      return r({
        container: ".line-card",
        xAxis: {
          type: "category",
          show: false,
          data: e.data
        },
        grid: {
          top: "15px",
          bottom: 0,
          left: 0,
          right: 0
        },
        yAxis: {
          show: false,
          type: "value"
        },
        series: [
          {
            data: e.data,
            type: "line",
            symbol: "none",
            smooth: true,
            color: e.color,
            lineStyle: {
              shadowOffsetY: 3,
              shadowBlur: 7,
              shadowColor: e.color
            }
          }
        ]
      }), (h, m) => (p(), f("div", {
        ref_key: "chartRef",
        ref: t,
        style: {
          width: "100%",
          height: "60px"
        }
      }, null, 512));
    }
  });
}));
export {
  __tla,
  y as default
};
