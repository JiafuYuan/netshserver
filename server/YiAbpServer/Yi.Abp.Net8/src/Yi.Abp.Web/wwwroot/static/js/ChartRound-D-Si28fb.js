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
import { d as n, am as l, v as c, q as i, bk as d, o as f, c as h, __tla as __tla_0 } from "./index-DwPguoBM.js";
let x;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch (e) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  x = n({
    __name: "ChartRound",
    props: {
      data: {
        type: Array,
        default: () => [
          0
        ]
      },
      color: {
        type: String,
        default: "#41b6ff"
      }
    },
    setup(a) {
      const { isDark: o } = l(), s = c(() => o.value ? "dark" : "light"), e = a, t = i(), { setOptions: r } = d(t, {
        theme: s,
        renderer: "svg"
      });
      return r({
        container: ".line-card",
        title: {
          text: e.data[0] + "%",
          left: "47%",
          top: "30%",
          textAlign: "center",
          textStyle: {
            fontSize: "16",
            fontWeight: 600
          }
        },
        polar: {
          radius: [
            "100%",
            "90%"
          ],
          center: [
            "50%",
            "50%"
          ]
        },
        angleAxis: {
          max: 100,
          show: false
        },
        radiusAxis: {
          type: "category",
          show: true,
          axisLabel: {
            show: false
          },
          axisLine: {
            show: false
          },
          axisTick: {
            show: false
          }
        },
        series: [
          {
            type: "bar",
            roundCap: true,
            barWidth: 2,
            showBackground: true,
            backgroundStyle: {
              color: "#dfe7ef"
            },
            data: e.data,
            coordinateSystem: "polar",
            color: "#7846e5",
            itemStyle: {
              shadowBlur: 2,
              shadowColor: "#7846e5",
              shadowOffsetX: 0,
              shadowOffsetY: 0
            }
          }
        ]
      }), (p, u) => (f(), h("div", {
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
  x as default
};
