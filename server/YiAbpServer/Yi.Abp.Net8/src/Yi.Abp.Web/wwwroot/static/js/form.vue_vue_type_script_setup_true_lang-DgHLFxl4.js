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
import { y as c, d as v, q as d, r as m, o as V, h as b, i as a, b as o, e as C, __tla as __tla_0 } from "./index-DwPguoBM.js";
let x;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch (e) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  let g;
  g = c({
    roleName: [
      {
        required: true,
        message: "\u89D2\u8272\u540D\u79F0\u4E3A\u5FC5\u586B\u9879",
        trigger: "blur"
      }
    ],
    roleCode: [
      {
        required: true,
        message: "\u89D2\u8272\u6807\u8BC6\u4E3A\u5FC5\u586B\u9879",
        trigger: "blur"
      }
    ]
  });
  x = v({
    __name: "form",
    props: {
      formInline: {
        default: () => ({
          id: "",
          roleName: "",
          roleCode: "",
          remark: "",
          deptIds: [],
          menuIds: [],
          orderNum: 0,
          dataScope: "ALL"
        })
      }
    },
    setup(s, { expose: p }) {
      const f = s, n = d(), e = d(f.formInline);
      function i() {
        return n.value;
      }
      return p({
        getRef: i
      }), (N, l) => {
        const t = m("el-input"), u = m("el-form-item"), _ = m("el-form");
        return V(), b(_, {
          ref_key: "ruleFormRef",
          ref: n,
          model: e.value,
          rules: C(g),
          "label-width": "82px"
        }, {
          default: a(() => [
            o(u, {
              label: "\u89D2\u8272\u540D\u79F0",
              prop: "roleName"
            }, {
              default: a(() => [
                o(t, {
                  modelValue: e.value.roleName,
                  "onUpdate:modelValue": l[0] || (l[0] = (r) => e.value.roleName = r),
                  clearable: "",
                  placeholder: "\u8BF7\u8F93\u5165\u89D2\u8272\u540D\u79F0"
                }, null, 8, [
                  "modelValue"
                ])
              ]),
              _: 1
            }),
            o(u, {
              label: "\u89D2\u8272\u6807\u8BC6",
              prop: "roleCode"
            }, {
              default: a(() => [
                o(t, {
                  modelValue: e.value.roleCode,
                  "onUpdate:modelValue": l[1] || (l[1] = (r) => e.value.roleCode = r),
                  clearable: "",
                  placeholder: "\u8BF7\u8F93\u5165\u89D2\u8272\u6807\u8BC6"
                }, null, 8, [
                  "modelValue"
                ])
              ]),
              _: 1
            }),
            o(u, {
              label: "\u5907\u6CE8"
            }, {
              default: a(() => [
                o(t, {
                  modelValue: e.value.remark,
                  "onUpdate:modelValue": l[2] || (l[2] = (r) => e.value.remark = r),
                  placeholder: "\u8BF7\u8F93\u5165\u5907\u6CE8\u4FE1\u606F",
                  type: "textarea"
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
  x as _,
  __tla
};
