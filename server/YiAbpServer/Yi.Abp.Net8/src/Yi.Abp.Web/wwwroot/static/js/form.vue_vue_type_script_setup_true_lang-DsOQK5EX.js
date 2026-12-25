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
import { y as R, d as S, q as d, r as u, o as U, h as w, i as t, b as a, e as c, a_ as z, aZ as B, g as E, f as I, a$ as T, b0 as A, __tla as __tla_0 } from "./index-DwPguoBM.js";
let L;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch (e) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  let C, q;
  C = R({
    fileName: [
      {
        required: true,
        message: "\u6587\u4EF6\u540D\u79F0\u4E3A\u5FC5\u586B\u9879",
        trigger: "blur"
      }
    ],
    file: [
      {
        required: true,
        message: "\u8BF7\u4E0A\u4F20\u6587\u4EF6",
        trigger: "change"
      }
    ]
  });
  q = I("div", {
    class: "el-upload__tip text-red"
  }, " \u53EA\u5141\u8BB8\u6DFB\u52A0\u4E00\u4E2A\u6587\u4EF6\uFF0C\u65B0\u6587\u4EF6\u5C06\u8986\u76D6\u65E7\u6587\u4EF6 ", -1);
  L = S({
    __name: "form",
    props: {
      formInline: {
        default: () => ({
          id: "",
          file: [],
          fileName: "",
          fileType: "",
          fileSize: "",
          fileExtension: "",
          fileGuidName: "",
          tag: "",
          isActive: true,
          isAuthorization: true
        })
      }
    },
    setup(_, { expose: g }) {
      const V = _, v = d(), e = d(V.formInline), f = d([]);
      e.value.id && (e.value.file = e.value.fileName);
      const N = (n, l) => {
        e.value.fileName = "", e.value.file = [], f.value = [];
      }, m = d(), b = (n) => {
        m.value.clearFiles();
        const l = n[0];
        l.uid = T(), m.value.handleStart(l);
      };
      function h(n, l, i) {
        A.warning("\u4E0A\u4F20\u5931\u8D25");
      }
      function x(n, l) {
        const i = l.name.split("."), p = i[0], r = i[i.length - 1];
        e.value.fileType = l.raw.type, e.value.fileName = p, e.value.fileSize = l.size / 1024 / 1024, e.value.fileExtension = r, e.value.fileGuidName = n;
      }
      const F = (n) => {
        e.value.file = n;
      };
      function k() {
        return v.value;
      }
      return g({
        getRef: k
      }), (n, l) => {
        const i = u("el-button"), p = u("el-upload"), r = u("el-form-item"), s = u("el-input"), y = u("el-form");
        return U(), w(y, {
          ref_key: "ruleFormRef",
          ref: v,
          model: e.value,
          rules: c(C),
          "label-width": "82px"
        }, {
          default: t(() => [
            a(r, {
              label: "\u6587\u4EF6",
              prop: "file"
            }, {
              default: t(() => [
                a(p, {
                  "file-list": f.value,
                  "onUpdate:fileList": l[0] || (l[0] = (o) => f.value = o),
                  ref_key: "upload",
                  ref: m,
                  name: "input",
                  "on-success": x,
                  "on-remove": N,
                  limit: 1,
                  headers: {
                    Authorization: "Bearer " + c(z)().accessToken
                  },
                  action: c(B)().getApiBaseUrl + "/fileRecord/uploadFile",
                  "on-exceed": b,
                  "on-change": F,
                  "on-error": h
                }, {
                  trigger: t(() => [
                    a(i, {
                      type: "primary"
                    }, {
                      default: t(() => [
                        E("\u4E0A\u4F20\u6587\u4EF6")
                      ]),
                      _: 1
                    })
                  ]),
                  tip: t(() => [
                    q
                  ]),
                  _: 1
                }, 8, [
                  "file-list",
                  "headers",
                  "action"
                ])
              ]),
              _: 1
            }),
            a(r, {
              label: "\u6587\u4EF6\u540D",
              prop: "fileName"
            }, {
              default: t(() => [
                a(s, {
                  modelValue: e.value.fileName,
                  "onUpdate:modelValue": l[1] || (l[1] = (o) => e.value.fileName = o),
                  clearable: "",
                  placeholder: "\u8BF7\u8F93\u5165\u6587\u4EF6\u540D"
                }, null, 8, [
                  "modelValue"
                ])
              ]),
              _: 1
            }),
            a(r, {
              label: "\u7248\u672C",
              prop: "version"
            }, {
              default: t(() => [
                a(s, {
                  modelValue: e.value.version,
                  "onUpdate:modelValue": l[2] || (l[2] = (o) => e.value.version = o),
                  placeholder: "\u8BF7\u8F93\u5165\u7248\u672C"
                }, null, 8, [
                  "modelValue"
                ])
              ]),
              _: 1
            }),
            a(r, {
              label: "\u6807\u7B7E"
            }, {
              default: t(() => [
                a(s, {
                  modelValue: e.value.tag,
                  "onUpdate:modelValue": l[3] || (l[3] = (o) => e.value.tag = o),
                  placeholder: "\u8BF7\u8F93\u5165\u6807\u7B7E"
                }, null, 8, [
                  "modelValue"
                ])
              ]),
              _: 1
            }),
            a(r, {
              label: "\u5907\u6CE8"
            }, {
              default: t(() => [
                a(s, {
                  modelValue: e.value.remark,
                  "onUpdate:modelValue": l[4] || (l[4] = (o) => e.value.remark = o),
                  placeholder: "\u8BF7\u8F93\u5165\u5907\u6CE8"
                }, null, 8, [
                  "modelValue"
                ])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, [
          "model",
          "rules"
        ]);
      };
    }
  });
}));
export {
  L as _,
  __tla
};
