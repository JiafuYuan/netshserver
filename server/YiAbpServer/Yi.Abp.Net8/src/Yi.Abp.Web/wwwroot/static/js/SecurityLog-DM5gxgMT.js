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
import { d as i, q as t, y as p, A as m, r as c, o as u, c as d, b as _, S as b, e as f, ad as g, f as y, aM as h, __tla as __tla_0 } from "./index-DwPguoBM.js";
let S;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch (e) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  let v;
  v = y("h3", {
    class: "my-8"
  }, "\u5B89\u5168\u65E5\u5FD7", -1);
  S = i({
    name: "SecurityLog",
    __name: "SecurityLog",
    setup(x) {
      const a = t(true), o = t([]), n = p({
        total: 0,
        pageSize: 10,
        currentPage: 1,
        background: true,
        layout: "prev, pager, next"
      }), s = [
        {
          label: "\u8BE6\u60C5",
          prop: "summary",
          minWidth: 140
        },
        {
          label: "IP \u5730\u5740",
          prop: "ip",
          minWidth: 100
        },
        {
          label: "\u5730\u70B9",
          prop: "address",
          minWidth: 140
        },
        {
          label: "\u64CD\u4F5C\u7CFB\u7EDF",
          prop: "system",
          minWidth: 100
        },
        {
          label: "\u6D4F\u89C8\u5668\u7C7B\u578B",
          prop: "browser",
          minWidth: 100
        },
        {
          label: "\u65F6\u95F4",
          prop: "operatingTime",
          minWidth: 180,
          formatter: ({ operatingTime: e }) => h(e).format("YYYY-MM-DD HH:mm:ss")
        }
      ];
      function r() {
        return __async(this, null, function* () {
          a.value = true, setTimeout(() => {
            a.value = false;
          }, 200);
        });
      }
      return m(() => {
        r();
      }), (e, W) => {
        const l = c("pure-table");
        return u(), d("div", {
          class: b([
            "min-w-[180px]",
            f(g)() ? "max-w-[100%]" : "max-w-[70%]"
          ])
        }, [
          v,
          _(l, {
            "row-key": "id",
            "table-layout": "auto",
            loading: a.value,
            data: o.value,
            columns: s,
            pagination: n
          }, null, 8, [
            "loading",
            "data",
            "pagination"
          ])
        ], 2);
      };
    }
  });
}));
export {
  __tla,
  S as default
};
