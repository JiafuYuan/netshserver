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
import { d as s, am as n, v as c, q as l, bk as p, J as d, Y as f, o as m, c as u, __tla as __tla_0 } from "./index-DwPguoBM.js";
let b;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch (e) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  b = s({
    __name: "ChartBar",
    props: {
      requireData: {
        type: Array,
        default: () => []
      },
      questionData: {
        type: Array,
        default: () => []
      }
    },
    setup(a) {
      const e = a, { isDark: r } = n(), o = c(() => r.value ? "dark" : "light"), t = l(), { setOptions: i } = p(t, {
        theme: o
      });
      return d(() => e, () => __async(this, null, function* () {
        yield f(), i({
          container: ".bar-card",
          color: [
            "#41b6ff",
            "#e85f33"
          ],
          tooltip: {
            trigger: "axis",
            axisPointer: {
              type: "none"
            }
          },
          grid: {
            top: "20px",
            left: "50px",
            right: 0
          },
          legend: {
            data: [
              "\u9700\u6C42\u4EBA\u6570",
              "\u63D0\u95EE\u6570\u91CF"
            ],
            textStyle: {
              color: "#606266",
              fontSize: "0.875rem"
            },
            bottom: 0
          },
          xAxis: [
            {
              type: "category",
              data: [
                "\u5468\u4E00",
                "\u5468\u4E8C",
                "\u5468\u4E09",
                "\u5468\u56DB",
                "\u5468\u4E94",
                "\u5468\u516D",
                "\u5468\u65E5"
              ],
              axisLabel: {
                fontSize: "0.875rem"
              },
              axisPointer: {
                type: "shadow"
              }
            }
          ],
          yAxis: [
            {
              type: "value",
              axisLabel: {
                fontSize: "0.875rem"
              },
              splitLine: {
                show: false
              }
            }
          ],
          series: [
            {
              name: "\u9700\u6C42\u4EBA\u6570",
              type: "bar",
              barWidth: 10,
              itemStyle: {
                color: "#41b6ff",
                borderRadius: [
                  10,
                  10,
                  0,
                  0
                ]
              },
              data: e.requireData
            },
            {
              name: "\u63D0\u95EE\u6570\u91CF",
              type: "bar",
              barWidth: 10,
              itemStyle: {
                color: "#e86033ce",
                borderRadius: [
                  10,
                  10,
                  0,
                  0
                ]
              },
              data: e.questionData
            }
          ]
        });
      }), {
        deep: true,
        immediate: true
      }), (y, h) => (m(), u("div", {
        ref_key: "chartRef",
        ref: t,
        style: {
          width: "100%",
          height: "365px"
        }
      }, null, 512));
    }
  });
}));
export {
  __tla,
  b as default
};
