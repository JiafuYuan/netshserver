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
import { d as B, q as u, y as C, r, o as N, c as z, b as o, i as t, e as c, g as b, f as w, ad as R, S as E, aL as T, ay as D, ax as _, __tla as __tla_0 } from "./index-DwPguoBM.js";
import { R as $, u as j, __tla as __tla_1 } from "./file-BKdyWA7u.js";
import { d as H } from "./upload-line-ClmDKJCy.js";
import { g as M, a as G, b as J, __tla as __tla_2 } from "./user-CjGXYEbK.js";
import { g as K, u as Q, __tla as __tla_3 } from "./file-D-Yi-nyg.js";
let se;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch (e) {
    }
  })(),
  (() => {
    try {
      return __tla_1;
    } catch (e) {
    }
  })(),
  (() => {
    try {
      return __tla_2;
    } catch (e) {
    }
  })(),
  (() => {
    try {
      return __tla_3;
    } catch (e) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  let W, X, Y;
  W = w("h3", {
    class: "my-8"
  }, "\u4E2A\u4EBA\u4FE1\u606F", -1);
  X = w("span", {
    class: "ml-2"
  }, "\u66F4\u65B0\u5934\u50CF", -1);
  Y = {
    class: "dialog-footer"
  };
  se = B({
    name: "Profile",
    __name: "Profile",
    setup(Z) {
      const y = u(""), V = u(), h = u(), k = u(), f = u(false), x = u(), a = C({
        id: "",
        icon: "",
        nick: "",
        email: "",
        phone: "",
        introduction: ""
      }), U = C({
        userName: [
          {
            required: true,
            message: "\u7528\u6237\u540D\u5FC5\u586B",
            trigger: "blur"
          }
        ],
        nick: [
          {
            required: true,
            message: "\u6635\u79F0\u5FC5\u586B",
            trigger: "blur"
          }
        ]
      });
      function I(l, e) {
        const n = [
          {
            value: "@qq.com"
          },
          {
            value: "@126.com"
          },
          {
            value: "@163.com"
          }
        ];
        let p = [], i = [];
        n.map((m) => i.push({
          value: l.split("@")[0] + m.value
        })), p = l ? i.filter((m) => m.value.toLowerCase().indexOf(l.toLowerCase()) === 0) : i, e(p);
      }
      const F = (l) => {
        const e = new FileReader();
        e.onload = (n) => {
          y.value = n.target.result, f.value = true;
        }, e.readAsDataURL(l.raw);
      }, g = () => {
        h.value.hidePopover(), k.value.clearFiles(), f.value = false;
      }, S = ({ blob: l }) => V.value = l, A = () => {
        const l = T({
          files: new File([
            V.value
          ], "file")
        });
        j(l).then((_0) => __async(this, [_0], function* ({ status: e, data: n }) {
          e == 200 ? (yield G({
            icon: n[0].id,
            userId: a.id
          }), D().SET_AVATAR(n[0].id), _("\u66F4\u65B0\u5934\u50CF\u6210\u529F", {
            type: "success"
          }), g()) : _("\u66F4\u65B0\u5934\u50CF\u5931\u8D25");
        })).catch((e) => {
          _(`\u63D0\u4EA4\u5F02\u5E38 ${e}`, {
            type: "error"
          });
        });
      }, L = (l) => __async(this, null, function* () {
        yield l.validate((e, n) => __async(this, null, function* () {
          e && (yield J(a), _("\u66F4\u65B0\u4FE1\u606F\u6210\u529F", {
            type: "success"
          }));
        }));
      });
      return M().then((l) => {
        Object.assign(a, l.data.user);
      }), (l, e) => {
        const n = r("el-avatar"), p = r("IconifyIconOffline"), i = r("el-button"), m = r("el-upload"), d = r("el-form-item"), v = r("el-input"), P = r("el-autocomplete"), q = r("el-form"), O = r("el-dialog");
        return N(), z("div", {
          class: E([
            "min-w-[180px]",
            c(R)() ? "max-w-[100%]" : "max-w-[70%]"
          ])
        }, [
          W,
          o(q, {
            ref_key: "userInfoFormRef",
            ref: x,
            "label-position": "top",
            rules: U,
            model: a
          }, {
            default: t(() => [
              o(d, {
                label: "\u5934\u50CF"
              }, {
                default: t(() => [
                  o(n, {
                    size: 80,
                    src: c(K)(a.icon, c(Q))
                  }, null, 8, [
                    "src"
                  ]),
                  o(m, {
                    ref_key: "uploadRef",
                    ref: k,
                    accept: "image/*",
                    action: "#",
                    limit: 1,
                    "auto-upload": false,
                    "show-file-list": false,
                    "on-change": F
                  }, {
                    default: t(() => [
                      o(i, {
                        plain: "",
                        class: "ml-4"
                      }, {
                        default: t(() => [
                          o(p, {
                            icon: c(H)
                          }, null, 8, [
                            "icon"
                          ]),
                          X
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 512)
                ]),
                _: 1
              }),
              o(d, {
                label: "\u6635\u79F0",
                prop: "nickname"
              }, {
                default: t(() => [
                  o(v, {
                    modelValue: a.nick,
                    "onUpdate:modelValue": e[0] || (e[0] = (s) => a.nick = s),
                    placeholder: "\u8BF7\u8F93\u5165\u6635\u79F0"
                  }, null, 8, [
                    "modelValue"
                  ])
                ]),
                _: 1
              }),
              o(d, {
                label: "\u90AE\u7BB1",
                prop: "email"
              }, {
                default: t(() => [
                  o(P, {
                    modelValue: a.email,
                    "onUpdate:modelValue": e[1] || (e[1] = (s) => a.email = s),
                    "fetch-suggestions": I,
                    "trigger-on-focus": false,
                    placeholder: "\u8BF7\u8F93\u5165\u90AE\u7BB1",
                    clearable: "",
                    class: "w-full"
                  }, null, 8, [
                    "modelValue"
                  ])
                ]),
                _: 1
              }),
              o(d, {
                label: "\u8054\u7CFB\u7535\u8BDD"
              }, {
                default: t(() => [
                  o(v, {
                    modelValue: a.phone,
                    "onUpdate:modelValue": e[2] || (e[2] = (s) => a.phone = s),
                    placeholder: "\u8BF7\u8F93\u5165\u8054\u7CFB\u7535\u8BDD",
                    clearable: ""
                  }, null, 8, [
                    "modelValue"
                  ])
                ]),
                _: 1
              }),
              o(d, {
                label: "\u7B80\u4ECB"
              }, {
                default: t(() => [
                  o(v, {
                    modelValue: a.introduction,
                    "onUpdate:modelValue": e[3] || (e[3] = (s) => a.introduction = s),
                    placeholder: "\u8BF7\u8F93\u5165\u7B80\u4ECB",
                    type: "textarea",
                    autosize: {
                      minRows: 6,
                      maxRows: 8
                    },
                    maxlength: "56",
                    "show-word-limit": ""
                  }, null, 8, [
                    "modelValue"
                  ])
                ]),
                _: 1
              }),
              o(i, {
                type: "primary",
                onClick: e[4] || (e[4] = (s) => L(x.value))
              }, {
                default: t(() => [
                  b(" \u66F4\u65B0\u4FE1\u606F ")
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, [
            "rules",
            "model"
          ]),
          o(O, {
            modelValue: f.value,
            "onUpdate:modelValue": e[5] || (e[5] = (s) => f.value = s),
            width: "40%",
            title: "\u7F16\u8F91\u5934\u50CF",
            "destroy-on-close": "",
            closeOnClickModal: false,
            "before-close": g,
            fullscreen: c(R)()
          }, {
            footer: t(() => [
              w("div", Y, [
                o(i, {
                  bg: "",
                  text: "",
                  onClick: g
                }, {
                  default: t(() => [
                    b("\u53D6\u6D88")
                  ]),
                  _: 1
                }),
                o(i, {
                  bg: "",
                  text: "",
                  type: "primary",
                  onClick: A
                }, {
                  default: t(() => [
                    b(" \u786E\u5B9A ")
                  ]),
                  _: 1
                })
              ])
            ]),
            default: t(() => [
              o(c($), {
                ref_key: "cropRef",
                ref: h,
                imgSrc: y.value,
                onCropper: S
              }, null, 8, [
                "imgSrc"
              ])
            ]),
            _: 1
          }, 8, [
            "modelValue",
            "fullscreen"
          ])
        ], 2);
      };
    }
  });
}));
export {
  se as _,
  __tla
};
