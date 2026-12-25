var __async = (__this, __arguments, generator) => {
  return new Promise((resolve, reject) => {
    var fulfilled = (value) => {
      try {
        step(generator.next(value));
      } catch (e2) {
        reject(e2);
      }
    };
    var rejected = (value) => {
      try {
        step(generator.throw(value));
      } catch (e2) {
        reject(e2);
      }
    };
    var step = (x) => x.done ? resolve(x.value) : Promise.resolve(x.value).then(fulfilled, rejected);
    step((generator = generator.apply(__this, __arguments)).next());
  });
};
import { useColumns as d, __tla as __tla_0 } from "./columns-CpmvQecD.js";
import { u as g, __tla as __tla_1 } from "./hooks-WLoYvQD6.js";
import { d as f, r as o, o as C, h, i as t, b as a, e, _ as b, __tla as __tla_2 } from "./index-DwPguoBM.js";
let B;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch (e2) {
    }
  })(),
  (() => {
    try {
      return __tla_1;
    } catch (e2) {
    }
  })(),
  (() => {
    try {
      return __tla_2;
    } catch (e2) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  let x;
  x = f({
    __name: "index",
    setup(y) {
      const { loading: i, columns: r, dataList: s, pagination: n, Empty: c, onCurrentChange: l } = d();
      return (k, w) => {
        const p = o("el-empty"), m = o("el-button"), _ = o("pure-table");
        return C(), h(_, {
          "row-key": "id",
          alignWhole: "center",
          showOverflowTooltip: "",
          loading: e(i),
          "loading-config": {
            background: "transparent"
          },
          data: e(s).slice((e(n).currentPage - 1) * e(n).pageSize, e(n).currentPage * e(n).pageSize),
          columns: e(r),
          pagination: e(n),
          onPageCurrentChange: e(l)
        }, {
          empty: t(() => [
            a(p, {
              description: "\u6682\u65E0\u6570\u636E",
              "image-size": 60
            }, {
              image: t(() => [
                a(e(c))
              ]),
              _: 1
            })
          ]),
          operation: t(({ row: u }) => [
            a(m, {
              plain: "",
              circle: "",
              size: "small",
              title: `\u67E5\u770B\u5E8F\u53F7\u4E3A${u.id}\u7684\u8BE6\u60C5`,
              icon: e(g)("ri:search-line")
            }, null, 8, [
              "title",
              "icon"
            ])
          ]),
          _: 1
        }, 8, [
          "loading",
          "data",
          "columns",
          "pagination",
          "onPageCurrentChange"
        ]);
      };
    }
  });
  B = b(x, [
    [
      "__scopeId",
      "data-v-db81b3a6"
    ]
  ]);
}));
export {
  __tla,
  B as default
};
