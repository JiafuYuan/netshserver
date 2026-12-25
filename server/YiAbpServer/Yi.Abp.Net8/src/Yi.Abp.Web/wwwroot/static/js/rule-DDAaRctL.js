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
import { y as g, B as o, aP as n, $ as i, __tla as __tla_0 } from "./index-DwPguoBM.js";
let f, l, p;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch (e) {
    }
  })()
]).then(() => __async(void 0, null, function* () {
  let t, u;
  t = /^\d{6}$/;
  u = /^[\s\S]{6,127}$/;
  f = g({
    password: [
      {
        validator: (s, e, r) => {
          e === "" ? r(new Error(o(i("login.purePassWordReg")))) : r();
        },
        trigger: "blur"
      }
    ],
    verifyCode: [
      {
        validator: (s, e, r) => {
          e === "" ? r(new Error(o(i("login.pureVerifyCodeReg")))) : r();
        },
        trigger: "blur"
      }
    ]
  });
  l = g({
    phone: [
      {
        validator: (s, e, r) => {
          e === "" ? r(new Error(o(i("login.purePhoneReg")))) : n(e) ? r() : r(new Error(o(i("login.purePhoneCorrectReg"))));
        },
        trigger: "blur"
      }
    ],
    verifyCode: [
      {
        validator: (s, e, r) => {
          e === "" ? r(new Error(o(i("login.pureVerifyCodeReg")))) : t.test(e) ? r() : r(new Error(o(i("login.pureVerifyCodeSixReg"))));
        },
        trigger: "blur"
      }
    ]
  });
  p = g({
    phone: [
      {
        validator: (s, e, r) => {
          e === "" ? r(new Error(o(i("login.purePhoneReg")))) : n(e) ? r() : r(new Error(o(i("login.purePhoneCorrectReg"))));
        },
        trigger: "blur"
      }
    ],
    verifyCode: [
      {
        validator: (s, e, r) => {
          e === "" ? r(new Error(o(i("login.pureVerifyCodeReg")))) : t.test(e) ? r() : r(new Error(o(i("login.pureVerifyCodeSixReg"))));
        },
        trigger: "blur"
      }
    ],
    password: [
      {
        validator: (s, e, r) => {
          e === "" ? r(new Error(o(i("login.purePassWordReg")))) : u.test(e) ? r() : r(new Error(o(i("login.purePassWordRuleReg"))));
        },
        trigger: "blur"
      }
    ]
  });
}));
export {
  __tla,
  f as l,
  l as p,
  p as u
};
