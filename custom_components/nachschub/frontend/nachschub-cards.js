/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Dt = globalThis, ke = Dt.ShadowRoot && (Dt.ShadyCSS === void 0 || Dt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, we = Symbol(), Pe = /* @__PURE__ */ new WeakMap();
let ts = class {
  constructor(t, e, s) {
    if (this._$cssResult$ = !0, s !== we) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (ke && t === void 0) {
      const s = e !== void 0 && e.length === 1;
      s && (t = Pe.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), s && Pe.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const Ts = (r) => new ts(typeof r == "string" ? r : r + "", void 0, we), G = (r, ...t) => {
  const e = r.length === 1 ? r[0] : t.reduce((s, i, a) => s + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(i) + r[a + 1], r[0]);
  return new ts(e, r, we);
}, Bs = (r, t) => {
  if (ke) r.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const s = document.createElement("style"), i = Dt.litNonce;
    i !== void 0 && s.setAttribute("nonce", i), s.textContent = e.cssText, r.appendChild(s);
  }
}, Ie = ke ? (r) => r : (r) => r instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const s of t.cssRules) e += s.cssText;
  return Ts(e);
})(r) : r;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: zs, defineProperty: Ls, getOwnPropertyDescriptor: Ds, getOwnPropertyNames: Ps, getOwnPropertySymbols: Is, getPrototypeOf: Os } = Object, ot = globalThis, Oe = ot.trustedTypes, Ns = Oe ? Oe.emptyScript : "", Jt = ot.reactiveElementPolyfillSupport, $t = (r, t) => r, ie = { toAttribute(r, t) {
  switch (t) {
    case Boolean:
      r = r ? Ns : null;
      break;
    case Object:
    case Array:
      r = r == null ? r : JSON.stringify(r);
  }
  return r;
}, fromAttribute(r, t) {
  let e = r;
  switch (t) {
    case Boolean:
      e = r !== null;
      break;
    case Number:
      e = r === null ? null : Number(r);
      break;
    case Object:
    case Array:
      try {
        e = JSON.parse(r);
      } catch {
        e = null;
      }
  }
  return e;
} }, es = (r, t) => !zs(r, t), Ne = { attribute: !0, type: String, converter: ie, reflect: !1, useDefault: !1, hasChanged: es };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), ot.litPropertyMetadata ?? (ot.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let mt = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = Ne) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const s = Symbol(), i = this.getPropertyDescriptor(t, s, e);
      i !== void 0 && Ls(this.prototype, t, i);
    }
  }
  static getPropertyDescriptor(t, e, s) {
    const { get: i, set: a } = Ds(this.prototype, t) ?? { get() {
      return this[e];
    }, set(o) {
      this[e] = o;
    } };
    return { get: i, set(o) {
      const _ = i == null ? void 0 : i.call(this);
      a == null || a.call(this, o), this.requestUpdate(t, _, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? Ne;
  }
  static _$Ei() {
    if (this.hasOwnProperty($t("elementProperties"))) return;
    const t = Os(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty($t("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty($t("properties"))) {
      const e = this.properties, s = [...Ps(e), ...Is(e)];
      for (const i of s) this.createProperty(i, e[i]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const e = litPropertyMetadata.get(t);
      if (e !== void 0) for (const [s, i] of e) this.elementProperties.set(s, i);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [e, s] of this.elementProperties) {
      const i = this._$Eu(e, s);
      i !== void 0 && this._$Eh.set(i, e);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const s = new Set(t.flat(1 / 0).reverse());
      for (const i of s) e.unshift(Ie(i));
    } else t !== void 0 && e.push(Ie(t));
    return e;
  }
  static _$Eu(t, e) {
    const s = e.attribute;
    return s === !1 ? void 0 : typeof s == "string" ? s : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    var t;
    this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), (t = this.constructor.l) == null || t.forEach((e) => e(this));
  }
  addController(t) {
    var e;
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(t), this.renderRoot !== void 0 && this.isConnected && ((e = t.hostConnected) == null || e.call(t));
  }
  removeController(t) {
    var e;
    (e = this._$EO) == null || e.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), e = this.constructor.elementProperties;
    for (const s of e.keys()) this.hasOwnProperty(s) && (t.set(s, this[s]), delete this[s]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Bs(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    var t;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (t = this._$EO) == null || t.forEach((e) => {
      var s;
      return (s = e.hostConnected) == null ? void 0 : s.call(e);
    });
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    var t;
    (t = this._$EO) == null || t.forEach((e) => {
      var s;
      return (s = e.hostDisconnected) == null ? void 0 : s.call(e);
    });
  }
  attributeChangedCallback(t, e, s) {
    this._$AK(t, s);
  }
  _$ET(t, e) {
    var a;
    const s = this.constructor.elementProperties.get(t), i = this.constructor._$Eu(t, s);
    if (i !== void 0 && s.reflect === !0) {
      const o = (((a = s.converter) == null ? void 0 : a.toAttribute) !== void 0 ? s.converter : ie).toAttribute(e, s.type);
      this._$Em = t, o == null ? this.removeAttribute(i) : this.setAttribute(i, o), this._$Em = null;
    }
  }
  _$AK(t, e) {
    var a, o;
    const s = this.constructor, i = s._$Eh.get(t);
    if (i !== void 0 && this._$Em !== i) {
      const _ = s.getPropertyOptions(i), h = typeof _.converter == "function" ? { fromAttribute: _.converter } : ((a = _.converter) == null ? void 0 : a.fromAttribute) !== void 0 ? _.converter : ie;
      this._$Em = i;
      const T = h.fromAttribute(e, _.type);
      this[i] = T ?? ((o = this._$Ej) == null ? void 0 : o.get(i)) ?? T, this._$Em = null;
    }
  }
  requestUpdate(t, e, s, i = !1, a) {
    var o;
    if (t !== void 0) {
      const _ = this.constructor;
      if (i === !1 && (a = this[t]), s ?? (s = _.getPropertyOptions(t)), !((s.hasChanged ?? es)(a, e) || s.useDefault && s.reflect && a === ((o = this._$Ej) == null ? void 0 : o.get(t)) && !this.hasAttribute(_._$Eu(t, s)))) return;
      this.C(t, e, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: s, reflect: i, wrapped: a }, o) {
    s && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t) && (this._$Ej.set(t, o ?? e ?? this[t]), a !== !0 || o !== void 0) || (this._$AL.has(t) || (this.hasUpdated || s || (e = void 0), this._$AL.set(t, e)), i === !0 && this._$Em !== t && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (e) {
      Promise.reject(e);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    var s;
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [a, o] of this._$Ep) this[a] = o;
        this._$Ep = void 0;
      }
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [a, o] of i) {
        const { wrapped: _ } = o, h = this[a];
        _ !== !0 || this._$AL.has(a) || h === void 0 || this.C(a, void 0, o, h);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), (s = this._$EO) == null || s.forEach((i) => {
        var a;
        return (a = i.hostUpdate) == null ? void 0 : a.call(i);
      }), this.update(e)) : this._$EM();
    } catch (i) {
      throw t = !1, this._$EM(), i;
    }
    t && this._$AE(e);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    var e;
    (e = this._$EO) == null || e.forEach((s) => {
      var i;
      return (i = s.hostUpdated) == null ? void 0 : i.call(s);
    }), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((e) => this._$ET(e, this[e]))), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
mt.elementStyles = [], mt.shadowRootOptions = { mode: "open" }, mt[$t("elementProperties")] = /* @__PURE__ */ new Map(), mt[$t("finalized")] = /* @__PURE__ */ new Map(), Jt == null || Jt({ ReactiveElement: mt }), (ot.reactiveElementVersions ?? (ot.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const yt = globalThis, Re = (r) => r, Pt = yt.trustedTypes, He = Pt ? Pt.createPolicy("lit-html", { createHTML: (r) => r }) : void 0, ss = "$lit$", rt = `lit$${Math.random().toFixed(9).slice(2)}$`, is = "?" + rt, Rs = `<${is}>`, ut = document, At = () => ut.createComment(""), St = (r) => r === null || typeof r != "object" && typeof r != "function", $e = Array.isArray, Hs = (r) => $e(r) || typeof (r == null ? void 0 : r[Symbol.iterator]) == "function", Xt = `[ 	
\f\r]`, kt = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Fe = /-->/g, Ue = />/g, ct = RegExp(`>|${Xt}(?:([^\\s"'>=/]+)(${Xt}*=${Xt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), qe = /'/g, je = /"/g, ns = /^(?:script|style|textarea|title)$/i, Fs = (r) => (t, ...e) => ({ _$litType$: r, strings: t, values: e }), c = Fs(1), lt = Symbol.for("lit-noChange"), x = Symbol.for("lit-nothing"), Ge = /* @__PURE__ */ new WeakMap(), ht = ut.createTreeWalker(ut, 129);
function as(r, t) {
  if (!$e(r) || !r.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return He !== void 0 ? He.createHTML(t) : t;
}
const Us = (r, t) => {
  const e = r.length - 1, s = [];
  let i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = kt;
  for (let _ = 0; _ < e; _++) {
    const h = r[_];
    let T, A, L = -1, F = 0;
    for (; F < h.length && (o.lastIndex = F, A = o.exec(h), A !== null); ) F = o.lastIndex, o === kt ? A[1] === "!--" ? o = Fe : A[1] !== void 0 ? o = Ue : A[2] !== void 0 ? (ns.test(A[2]) && (i = RegExp("</" + A[2], "g")), o = ct) : A[3] !== void 0 && (o = ct) : o === ct ? A[0] === ">" ? (o = i ?? kt, L = -1) : A[1] === void 0 ? L = -2 : (L = o.lastIndex - A[2].length, T = A[1], o = A[3] === void 0 ? ct : A[3] === '"' ? je : qe) : o === je || o === qe ? o = ct : o === Fe || o === Ue ? o = kt : (o = ct, i = void 0);
    const C = o === ct && r[_ + 1].startsWith("/>") ? " " : "";
    a += o === kt ? h + Rs : L >= 0 ? (s.push(T), h.slice(0, L) + ss + h.slice(L) + rt + C) : h + rt + (L === -2 ? _ : C);
  }
  return [as(r, a + (r[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), s];
};
class Mt {
  constructor({ strings: t, _$litType$: e }, s) {
    let i;
    this.parts = [];
    let a = 0, o = 0;
    const _ = t.length - 1, h = this.parts, [T, A] = Us(t, e);
    if (this.el = Mt.createElement(T, s), ht.currentNode = this.el.content, e === 2 || e === 3) {
      const L = this.el.content.firstChild;
      L.replaceWith(...L.childNodes);
    }
    for (; (i = ht.nextNode()) !== null && h.length < _; ) {
      if (i.nodeType === 1) {
        if (i.hasAttributes()) for (const L of i.getAttributeNames()) if (L.endsWith(ss)) {
          const F = A[o++], C = i.getAttribute(L).split(rt), U = /([.?@])?(.*)/.exec(F);
          h.push({ type: 1, index: a, name: U[2], strings: C, ctor: U[1] === "." ? js : U[1] === "?" ? Gs : U[1] === "@" ? Ks : Yt }), i.removeAttribute(L);
        } else L.startsWith(rt) && (h.push({ type: 6, index: a }), i.removeAttribute(L));
        if (ns.test(i.tagName)) {
          const L = i.textContent.split(rt), F = L.length - 1;
          if (F > 0) {
            i.textContent = Pt ? Pt.emptyScript : "";
            for (let C = 0; C < F; C++) i.append(L[C], At()), ht.nextNode(), h.push({ type: 2, index: ++a });
            i.append(L[F], At());
          }
        }
      } else if (i.nodeType === 8) if (i.data === is) h.push({ type: 2, index: a });
      else {
        let L = -1;
        for (; (L = i.data.indexOf(rt, L + 1)) !== -1; ) h.push({ type: 7, index: a }), L += rt.length - 1;
      }
      a++;
    }
  }
  static createElement(t, e) {
    const s = ut.createElement("template");
    return s.innerHTML = t, s;
  }
}
function xt(r, t, e = r, s) {
  var o, _;
  if (t === lt) return t;
  let i = s !== void 0 ? (o = e._$Co) == null ? void 0 : o[s] : e._$Cl;
  const a = St(t) ? void 0 : t._$litDirective$;
  return (i == null ? void 0 : i.constructor) !== a && ((_ = i == null ? void 0 : i._$AO) == null || _.call(i, !1), a === void 0 ? i = void 0 : (i = new a(r), i._$AT(r, e, s)), s !== void 0 ? (e._$Co ?? (e._$Co = []))[s] = i : e._$Cl = i), i !== void 0 && (t = xt(r, i._$AS(r, t.values), i, s)), t;
}
class qs {
  constructor(t, e) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = e;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: e }, parts: s } = this._$AD, i = ((t == null ? void 0 : t.creationScope) ?? ut).importNode(e, !0);
    ht.currentNode = i;
    let a = ht.nextNode(), o = 0, _ = 0, h = s[0];
    for (; h !== void 0; ) {
      if (o === h.index) {
        let T;
        h.type === 2 ? T = new zt(a, a.nextSibling, this, t) : h.type === 1 ? T = new h.ctor(a, h.name, h.strings, this, t) : h.type === 6 && (T = new Ws(a, this, t)), this._$AV.push(T), h = s[++_];
      }
      o !== (h == null ? void 0 : h.index) && (a = ht.nextNode(), o++);
    }
    return ht.currentNode = ut, i;
  }
  p(t) {
    let e = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(t, s, e), e += s.strings.length - 2) : s._$AI(t[e])), e++;
  }
}
class zt {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, e, s, i) {
    this.type = 2, this._$AH = x, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = s, this.options = i, this._$Cv = (i == null ? void 0 : i.isConnected) ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const e = this._$AM;
    return e !== void 0 && (t == null ? void 0 : t.nodeType) === 11 && (t = e.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, e = this) {
    t = xt(this, t, e), St(t) ? t === x || t == null || t === "" ? (this._$AH !== x && this._$AR(), this._$AH = x) : t !== this._$AH && t !== lt && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Hs(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== x && St(this._$AH) ? this._$AA.nextSibling.data = t : this.T(ut.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var a;
    const { values: e, _$litType$: s } = t, i = typeof s == "number" ? this._$AC(t) : (s.el === void 0 && (s.el = Mt.createElement(as(s.h, s.h[0]), this.options)), s);
    if (((a = this._$AH) == null ? void 0 : a._$AD) === i) this._$AH.p(e);
    else {
      const o = new qs(i, this), _ = o.u(this.options);
      o.p(e), this.T(_), this._$AH = o;
    }
  }
  _$AC(t) {
    let e = Ge.get(t.strings);
    return e === void 0 && Ge.set(t.strings, e = new Mt(t)), e;
  }
  k(t) {
    $e(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let s, i = 0;
    for (const a of t) i === e.length ? e.push(s = new zt(this.O(At()), this.O(At()), this, this.options)) : s = e[i], s._$AI(a), i++;
    i < e.length && (this._$AR(s && s._$AB.nextSibling, i), e.length = i);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    var s;
    for ((s = this._$AP) == null ? void 0 : s.call(this, !1, !0, e); t !== this._$AB; ) {
      const i = Re(t).nextSibling;
      Re(t).remove(), t = i;
    }
  }
  setConnected(t) {
    var e;
    this._$AM === void 0 && (this._$Cv = t, (e = this._$AP) == null || e.call(this, t));
  }
}
class Yt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, s, i, a) {
    this.type = 1, this._$AH = x, this._$AN = void 0, this.element = t, this.name = e, this._$AM = i, this.options = a, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = x;
  }
  _$AI(t, e = this, s, i) {
    const a = this.strings;
    let o = !1;
    if (a === void 0) t = xt(this, t, e, 0), o = !St(t) || t !== this._$AH && t !== lt, o && (this._$AH = t);
    else {
      const _ = t;
      let h, T;
      for (t = a[0], h = 0; h < a.length - 1; h++) T = xt(this, _[s + h], e, h), T === lt && (T = this._$AH[h]), o || (o = !St(T) || T !== this._$AH[h]), T === x ? t = x : t !== x && (t += (T ?? "") + a[h + 1]), this._$AH[h] = T;
    }
    o && !i && this.j(t);
  }
  j(t) {
    t === x ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class js extends Yt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === x ? void 0 : t;
  }
}
class Gs extends Yt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== x);
  }
}
class Ks extends Yt {
  constructor(t, e, s, i, a) {
    super(t, e, s, i, a), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = xt(this, t, e, 0) ?? x) === lt) return;
    const s = this._$AH, i = t === x && s !== x || t.capture !== s.capture || t.once !== s.once || t.passive !== s.passive, a = t !== x && (s === x || i);
    i && this.element.removeEventListener(this.name, this, s), a && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var e;
    typeof this._$AH == "function" ? this._$AH.call(((e = this.options) == null ? void 0 : e.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Ws {
  constructor(t, e, s) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    xt(this, t);
  }
}
const te = yt.litHtmlPolyfillSupport;
te == null || te(Mt, zt), (yt.litHtmlVersions ?? (yt.litHtmlVersions = [])).push("3.3.3");
const Vs = (r, t, e) => {
  const s = (e == null ? void 0 : e.renderBefore) ?? t;
  let i = s._$litPart$;
  if (i === void 0) {
    const a = (e == null ? void 0 : e.renderBefore) ?? null;
    s._$litPart$ = i = new zt(t.insertBefore(At(), a), a, void 0, e ?? {});
  }
  return i._$AI(r), i;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const dt = globalThis;
let V = class extends mt {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var e;
    const t = super.createRenderRoot();
    return (e = this.renderOptions).renderBefore ?? (e.renderBefore = t.firstChild), t;
  }
  update(t) {
    const e = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Vs(e, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), (t = this._$Do) == null || t.setConnected(!0);
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this._$Do) == null || t.setConnected(!1);
  }
  render() {
    return lt;
  }
};
var Xe;
V._$litElement$ = !0, V.finalized = !0, (Xe = dt.litElementHydrateSupport) == null || Xe.call(dt, { LitElement: V });
const ee = dt.litElementPolyfillSupport;
ee == null || ee({ LitElement: V });
(dt.litElementVersions ?? (dt.litElementVersions = [])).push("4.2.2");
const Ke = "nachschub";
class bt extends Error {
  constructor() {
    super("not connected"), this.name = "NotConnectedError";
  }
}
class We {
  constructor(t, e, s) {
    this.hass = t, this.geraet = e, this.person = s;
  }
  get connected() {
    return this.hass.connected !== !1;
  }
  quelle() {
    return this.geraet ? { quelle: this.geraet } : {};
  }
  whose() {
    return this.person ? { person: this.person } : {};
  }
  async call(t, e) {
    if (!this.connected) throw new bt();
    return this.hass.callService(Ke, t, e);
  }
  async callResponse(t, e) {
    if (!this.connected) throw new bt();
    return (await this.hass.callWS({
      type: "call_service",
      domain: Ke,
      service: t,
      service_data: e,
      return_response: !0
    })).response;
  }
  subscribe(t) {
    return this.hass.connection.subscribeMessage(t, {
      type: "nachschub/subscribe",
      ...this.whose()
    });
  }
  consume(t, e) {
    return this.call("consume", {
      item_id: t,
      ...e !== void 0 ? { menge: e } : {},
      ...this.quelle()
    });
  }
  putInBasket(t, e, s) {
    return this.call("put_in_basket", {
      item_id: t,
      ...e !== void 0 ? { menge: e } : {},
      ...s ? { mhd: s } : {},
      ...this.whose()
    });
  }
  takeFromBasket(t) {
    return this.call("take_from_basket", { item_id: t, ...this.whose() });
  }
  /** Stock to `menge` (absolute); `mhd` dates the added pieces (own batch). */
  restock(t, e, s) {
    return this.call("restock", {
      item_id: t,
      ...e !== void 0 ? { menge: e } : {},
      ...s ? { mhd: s } : {},
      ...this.quelle()
    });
  }
  setStock(t, e) {
    return this.call("set_stock", { item_id: t, menge: e, ...this.quelle() });
  }
  undo(t) {
    return this.call("undo", {
      ...t ? { log_id: t } : {},
      ...t ? this.quelle() : {}
    });
  }
  async addItem(t) {
    return (await this.callResponse("add_item", { ...t })).item;
  }
  async addEan(t, e) {
    return (await this.callResponse("add_ean", { item_id: t, ean: e })).item;
  }
  async mergeItem(t, e) {
    return (await this.callResponse("merge_items", {
      source_id: t,
      target_id: e,
      ...this.quelle()
    })).item;
  }
  async updateItem(t, e) {
    return (await this.callResponse("update_item", {
      item_id: t,
      ...e
    })).item;
  }
  checkStock(t) {
    return this.call("check_stock", { item_id: t, ...this.quelle() });
  }
  async setPhoto(t, e) {
    if (!this.connected) throw new bt();
    await this.hass.callWS({ type: "nachschub/set_photo", item_id: t, data: e });
  }
  getPhotos(t) {
    return this.hass.callWS({
      type: "nachschub/get_photos",
      ids: t
    });
  }
  /** A standard group for every item (Open Food Facts / name); changes nothing. */
  async suggestGroups() {
    if (!this.connected) throw new bt();
    return (await this.hass.callWS({ type: "nachschub/suggest_groups" })).items;
  }
  lookupBarcode(t) {
    if (!this.connected) throw new bt();
    return this.hass.callWS({ type: "nachschub/lookup_barcode", ean: t });
  }
  /** Books the own basket; returns the id of the purchase entry (for undo), null if empty. */
  async finishShopping() {
    const t = await this.callResponse("finish_shopping", {
      ...this.quelle(),
      ...this.whose()
    });
    return (t == null ? void 0 : t.log_id) ?? null;
  }
}
class Zs {
  constructor() {
    this.data = /* @__PURE__ */ new Map(), this.pending = /* @__PURE__ */ new Set();
  }
  get(t) {
    if (!t.foto_v) return;
    const e = this.data.get(t.id);
    return e && e.v === t.foto_v ? e.url : void 0;
  }
  async sync(t, e, s) {
    const i = t.filter(
      (a) => {
        var o;
        return a.foto_v > 0 && ((o = this.data.get(a.id)) == null ? void 0 : o.v) !== a.foto_v && !this.pending.has(a.id + ":" + a.foto_v);
      }
    );
    if (i.length) {
      i.forEach((a) => this.pending.add(a.id + ":" + a.foto_v));
      try {
        const a = await e.getPhotos(i.map((o) => o.id));
        for (const o of i)
          a[o.id] && this.data.set(o.id, { v: o.foto_v, url: a[o.id] });
        s();
      } catch {
      } finally {
        i.forEach((a) => this.pending.delete(a.id + ":" + a.foto_v));
      }
    }
  }
}
async function rs(r, t = 256, e = 0.8) {
  const s = await createImageBitmap(r), i = Math.min(1, t / Math.max(s.width, s.height)), a = document.createElement("canvas");
  return a.width = Math.round(s.width * i), a.height = Math.round(s.height * i), a.getContext("2d").drawImage(s, 0, 0, a.width, a.height), a.toDataURL("image/jpeg", e);
}
const Ce = class Ce extends V {
  constructor() {
    super(), this._config = {}, this.photos = new Zs(), this._subscribing = !1, this._wasConnected = !1, this._error = "", this._connected = !0;
    for (const t of ["keydown", "keyup", "keypress"])
      this.addEventListener(t, (e) => {
        const s = e.composedPath()[0];
        s && (s.tagName === "INPUT" || s.tagName === "TEXTAREA") && e.stopPropagation();
      });
  }
  setConfig(t) {
    this._config = t ?? {}, this.api && (this.api = new We(this.api.hass, this._config.geraet, this._config.person), this._unsub && this._subscribe());
  }
  getCardSize() {
    return 6;
  }
  set hass(t) {
    this.api ? this.api.hass = t : this.api = new We(t, this._config.geraet, this._config.person);
    const e = this.api.connected;
    this._connected = e, e && (!this._unsub || !this._wasConnected) && this._subscribe(), this._wasConnected = e;
  }
  photoOf(t) {
    return this.photos.get(t);
  }
  get lang() {
    var t;
    return ((t = this.api) == null ? void 0 : t.hass.language) ?? "en";
  }
  async _subscribe() {
    var t;
    if (!(this._subscribing || !this.api)) {
      this._subscribing = !0;
      try {
        (t = this._unsub) == null || t.call(this), this._unsub = void 0, this._unsub = await this.api.subscribe((e) => {
          this._snap = e, this.photos.sync(e.items, this.api, () => this.requestUpdate()), this.onSnapshot(e);
        });
      } catch (e) {
        this.showError(e);
      } finally {
        this._subscribing = !1;
      }
    }
  }
  onSnapshot(t) {
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this._unsub) == null || t.call(this), this._unsub = void 0, this._wasConnected = !1;
  }
  showError(t) {
    if (t instanceof bt) return;
    const e = t instanceof Error ? t.message : String(t);
    this._error = e, clearTimeout(this._errTimer), this._errTimer = setTimeout(() => this._error = "", 4e3);
  }
  /** Run an action; failures show a message, the view follows the server. */
  async run(t) {
    try {
      return await t(), !0;
    } catch (e) {
      return this.showError(e), !1;
    }
  }
};
Ce.properties = {
  _snap: { state: !0 },
  _error: { state: !0 },
  _connected: { state: !0 }
};
let X = Ce;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const os = { ATTRIBUTE: 1, CHILD: 2 }, ye = (r) => (...t) => ({ _$litDirective$: r, values: t });
let ls = class {
  constructor(t) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(t, e, s) {
    this._$Ct = t, this._$AM = e, this._$Ci = s;
  }
  _$AS(t, e) {
    return this.update(t, e);
  }
  update(t, e) {
    return this.render(...e);
  }
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
class It extends ls {
  constructor(t) {
    if (super(t), this.it = x, t.type !== os.CHILD) throw Error(this.constructor.directiveName + "() can only be used in child bindings");
  }
  render(t) {
    if (t === x || t == null) return this._t = void 0, this.it = t;
    if (t === lt) return t;
    if (typeof t != "string") throw Error(this.constructor.directiveName + "() called with a non-string value");
    if (t === this.it) return this._t;
    this.it = t;
    const e = [t];
    return e.raw = e, this._t = { _$litType$: this.constructor.resultType, strings: e, values: [] };
  }
}
It.directiveName = "unsafeHTML", It.resultType = 1;
const Ys = ye(It);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
let ne = class extends It {
};
ne.directiveName = "unsafeSVG", ne.resultType = 2;
const Qs = ye(ne), Ee = {
  dose: '<rect x="16" y="14" width="32" height="38" rx="4" fill="#cfd8dc"/><rect x="16" y="26" width="32" height="14" fill="#e53935"/><rect x="14" y="10" width="36" height="6" rx="3" fill="#90a4ae"/><rect x="14" y="50" width="36" height="6" rx="3" fill="#90a4ae"/><circle cx="32" cy="33" r="4" fill="#fff"/>',
  glas: '<rect x="14" y="20" width="36" height="38" rx="9" fill="#ffe0b2"/><rect x="14" y="30" width="36" height="28" rx="9" fill="#c62828"/><rect x="18" y="8" width="28" height="12" rx="3" fill="#f9a825"/><rect x="21" y="36" width="22" height="14" rx="3" fill="#fff"/>',
  tetrapack: '<rect x="14" y="8" width="36" height="7" rx="2" fill="#b0bec5"/><rect x="17" y="15" width="30" height="42" rx="2" fill="#26a69a"/><path d="M32 26c5 6 7 9 7 12a7 7 0 0 1-14 0c0-3 2-6 7-12z" fill="#fff"/>',
  karton: '<path d="M14 24 32 8l18 16z" fill="#ef5350"/><rect x="14" y="24" width="36" height="34" rx="2" fill="#e3f2fd"/><rect x="14" y="34" width="36" height="10" fill="#42a5f5"/><rect x="27" y="5" width="10" height="7" rx="2" fill="#1565c0"/>',
  flasche: '<rect x="27" y="4" width="10" height="7" rx="2" fill="#1565c0"/><rect x="26" y="11" width="12" height="9" fill="#81d4fa"/><path d="M26 20h12l8 11v24a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4V31z" fill="#4fc3f7"/><rect x="20" y="36" width="24" height="12" rx="2" fill="#fff"/>',
  tuete: '<path d="M16 10h32l4 44H12z" fill="#ffcc80"/><path d="M16 10h32v8l-4 3-4-3-4 3-4-3-4 3-4-3-4 3-4-3z" fill="#ffa726"/><circle cx="32" cy="38" r="10" fill="#fff"/><path d="M32 31v14M28 35l4-4 4 4M28 40l4-4 4 4" stroke="#ffa726" stroke-width="2" fill="none"/>',
  ketchup: '<path d="M28 22h8l-2-12h-4z" fill="#fff"/><rect x="29" y="4" width="6" height="8" rx="2" fill="#fdd835"/><rect x="20" y="22" width="24" height="36" rx="9" fill="#e53935"/><rect x="23" y="34" width="18" height="16" rx="3" fill="#fff"/><circle cx="32" cy="42" r="4" fill="#e53935"/>',
  eierkarton: '<ellipse cx="20" cy="29" rx="8" ry="11" fill="#fff3e0"/><ellipse cx="44" cy="29" rx="8" ry="11" fill="#ffe0b2"/><path d="M8 36h24l-4 18H12zM32 36h24l-4 18H36z" fill="#a1887f"/>',
  brot: '<path d="M8 38C8 26 18 16 32 16s24 10 24 22v10a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" fill="#d98e3f"/><path d="M22 28l6 8M32 25l6 8M42 28l6 8" stroke="#f3c48a" stroke-width="3" stroke-linecap="round"/>',
  kaese: '<path d="M6 30 48 14l10 16z" fill="#ffee58"/><rect x="6" y="30" width="52" height="20" rx="2" fill="#fbc02d"/><circle cx="18" cy="40" r="3" fill="#f9a825"/><circle cx="34" cy="39" r="4" fill="#f9a825"/><circle cx="48" cy="42" r="3" fill="#f9a825"/><circle cx="40" cy="23" r="2" fill="#f9a825"/>',
  ei: '<path d="M10 34c0-12 10-20 22-20s24 6 22 20-8 18-22 18S10 46 10 34z" fill="#fff"/><circle cx="30" cy="34" r="10" fill="#ffb300"/><circle cx="27" cy="31" r="3" fill="#ffe082"/>',
  nudeln: '<path d="M14 34c4-8-2-12 2-18M26 34c4-8-2-14 2-22M38 34c4-8-2-12 2-18M50 34c3-6-1-10 1-14" stroke="#ffca28" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M6 32h52c0 14-10 24-26 24S6 46 6 32z" fill="#5c6bc0"/><rect x="6" y="30" width="52" height="4" rx="2" fill="#3949ab"/>',
  reis: '<path d="M10 36c0-12 10-18 22-18s22 6 22 18z" fill="#fff"/><circle cx="24" cy="30" r="1.8" fill="#cfd8dc"/><circle cx="34" cy="26" r="1.8" fill="#cfd8dc"/><circle cx="42" cy="32" r="1.8" fill="#cfd8dc"/><path d="M6 36h52c0 12-10 20-26 20S6 48 6 36z" fill="#e57373"/>',
  mehl: '<rect x="14" y="10" width="36" height="46" rx="4" fill="#f5f5f5"/><rect x="14" y="10" width="36" height="8" rx="3" fill="#bdbdbd"/><path d="M32 26v26" stroke="#c8a04a" stroke-width="2"/><ellipse cx="27" cy="31" rx="3" ry="5" fill="#e0b04c"/><ellipse cx="37" cy="31" rx="3" ry="5" fill="#e0b04c"/><ellipse cx="27" cy="40" rx="3" ry="5" fill="#e0b04c"/><ellipse cx="37" cy="40" rx="3" ry="5" fill="#e0b04c"/><ellipse cx="32" cy="23" rx="3" ry="5" fill="#e0b04c"/>',
  butter: '<path d="M8 30 20 18h38l-2 12z" fill="#fff59d"/><rect x="8" y="30" width="48" height="22" rx="3" fill="#ffe082"/><rect x="8" y="40" width="48" height="12" rx="3" fill="#cfd8dc"/>',
  apfel: '<path d="M32 20c-8-6-22-2-22 14 0 12 8 22 14 22 4 0 5-2 8-2s4 2 8 2c6 0 14-10 14-22 0-16-14-20-22-14z" fill="#e53935"/><rect x="30" y="8" width="4" height="12" rx="2" fill="#6d4c41"/><ellipse cx="42" cy="14" rx="8" ry="4" transform="rotate(-25 42 14)" fill="#43a047"/>',
  karotte: '<path d="M24 22h16l-6 36h-4z" fill="#fb8c00"/><path d="M27 32h6M28 42h5" stroke="#ef6c00" stroke-width="2" stroke-linecap="round"/><path d="M32 22C24 18 22 10 26 6c4 2 6 8 6 16zM32 22c0-8 2-14 6-16 2 6-2 12-6 16zM32 22V4" fill="#43a047" stroke="#43a047" stroke-width="2" stroke-linejoin="round"/>',
  tomate: '<circle cx="32" cy="36" r="20" fill="#e53935"/><ellipse cx="24" cy="28" rx="5" ry="3" transform="rotate(-35 24 28)" fill="#fff" opacity=".35"/><path d="M32 16l-8 5 6 1-2 6 4-3 4 3-2-6 6-1z" fill="#43a047"/>',
  fisch: '<path d="M44 32 60 20v24z" fill="#26c6da"/><ellipse cx="28" cy="32" rx="20" ry="13" fill="#4dd0e1"/><path d="M24 20c6 2 10 6 12 12" stroke="#00acc1" stroke-width="3" fill="none"/><circle cx="16" cy="29" r="3" fill="#fff"/><circle cx="15" cy="29" r="1.5" fill="#263238"/>',
  steak: '<path d="M10 30c0-10 12-16 24-14s20 8 20 20-10 18-24 16S10 42 10 30z" fill="#d84343" stroke="#ffcdd2" stroke-width="4"/><circle cx="40" cy="34" r="6" fill="#fff3e0"/><circle cx="40" cy="34" r="2.5" fill="#f5c6a5"/>',
  wurst: '<rect x="6" y="26" width="52" height="14" rx="7" transform="rotate(-20 32 33)" fill="#bf5b3a"/><path d="M20 38l4-8M30 35l4-8M40 31l4-8" stroke="#8d3b22" stroke-width="2.5" stroke-linecap="round"/>',
  joghurt: '<path d="M14 22h36l-4 34H18z" fill="#eceff1"/><polygon points="16,32 48,32 47,46 17,46" fill="#f48fb1"/><circle cx="32" cy="39" r="4" fill="#e91e63"/><rect x="12" y="14" width="40" height="9" rx="2" fill="#ec407a"/>',
  schokolade: '<rect x="10" y="12" width="44" height="44" rx="4" fill="#6d4c41"/><path d="M25 22v34M39 22v34M10 34h44M10 45h44" stroke="#4e342e" stroke-width="2"/><rect x="10" y="12" width="44" height="12" rx="3" fill="#ef5350"/>',
  kaffee: '<path d="M44 30h4a6 6 0 0 1 0 12h-6" stroke="#8d6e63" stroke-width="4" fill="none"/><path d="M12 26h32v14a14 14 0 0 1-14 14h-4a14 14 0 0 1-14-14z" fill="#8d6e63"/><ellipse cx="28" cy="26" rx="16" ry="4" fill="#4e342e"/><ellipse cx="28" cy="57" rx="20" ry="4" fill="#bcaaa4"/><path d="M22 18c-3-4 3-6 0-10M32 18c-3-4 3-6 0-10" stroke="#b0bec5" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
  banane: '<path d="M12 12c-2 24 12 42 44 38-2 4-8 8-18 8C16 58 4 40 8 14z" fill="#ffd54f"/><path d="M12 12c-2 24 12 42 44 38" stroke="#ffb300" stroke-width="2" fill="none"/><rect x="8" y="8" width="6" height="8" rx="2" fill="#6d4c41"/>',
  zwiebel: '<path d="M32 14c6 8 20 12 20 28 0 10-8 16-20 16S12 52 12 42c0-16 14-20 20-28z" fill="#ba68c8"/><path d="M32 18c-6 10-10 22-6 38M32 18c6 10 10 22 6 38" stroke="#e1bee7" stroke-width="2" fill="none"/><rect x="30" y="6" width="4" height="10" rx="2" fill="#8bc34a"/>',
  spuelmittel: '<rect x="24" y="6" width="16" height="6" rx="2" fill="#f9a825"/><path d="M28 12h8v6h-8z" fill="#fdd835"/><path d="M24 18h16l6 8v28a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4V26z" fill="#66bb6a"/><rect x="20" y="32" width="24" height="14" rx="2" fill="#fff"/><circle cx="32" cy="39" r="4" fill="#fdd835"/>',
  kuechenrolle: '<rect x="14" y="14" width="36" height="42" rx="4" fill="#fff"/><rect x="14" y="14" width="36" height="6" fill="#e0e0e0"/><ellipse cx="32" cy="14" rx="18" ry="6" fill="#f5f5f5"/><ellipse cx="32" cy="14" rx="6" ry="2.5" fill="#bcaaa4"/><path d="M20 30h24M20 38h24M20 46h24" stroke="#90caf9" stroke-width="3" stroke-linecap="round"/>',
  klopapier: '<rect x="12" y="20" width="40" height="34" rx="6" fill="#fff"/><ellipse cx="32" cy="20" rx="20" ry="7" fill="#f5f5f5"/><ellipse cx="32" cy="20" rx="7" ry="3" fill="#bcaaa4"/><path d="M52 40c6 0 8 6 8 12" stroke="#e0e0e0" stroke-width="4" fill="none" stroke-linecap="round"/>',
  seife: '<rect x="8" y="26" width="48" height="26" rx="10" fill="#f48fb1"/><path d="M14 32h22" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/><circle cx="46" cy="18" r="6" fill="#b3e5fc"/><circle cx="36" cy="12" r="4" fill="#e1f5fe"/><circle cx="54" cy="8" r="3" fill="#b3e5fc"/>',
  waschmittel: '<path d="M12 20h40l-3 36H15z" fill="#42a5f5"/><rect x="10" y="10" width="44" height="10" rx="3" fill="#1565c0"/><rect x="18" y="30" width="28" height="16" rx="3" fill="#fff"/><circle cx="32" cy="38" r="5" fill="#90caf9"/>',
  muellbeutel: '<path d="M20 14c0-6 8-6 12-2 4-4 12-4 12 2l-4 6H24z" fill="#455a64"/><path d="M18 22h28l6 30a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6z" fill="#546e7a"/><path d="M26 22v36M38 22v36" stroke="#37474f" stroke-width="2" opacity=".5"/>',
  schwamm: '<rect x="10" y="26" width="44" height="24" rx="6" fill="#fdd835"/><rect x="10" y="40" width="44" height="10" rx="5" fill="#43a047"/><circle cx="20" cy="32" r="2" fill="#f9a825"/><circle cx="32" cy="30" r="2.5" fill="#f9a825"/><circle cx="43" cy="34" r="2" fill="#f9a825"/>',
  shampoo: '<rect x="26" y="4" width="12" height="8" rx="2" fill="#7e57c2"/><rect x="29" y="12" width="6" height="6" fill="#9575cd"/><rect x="18" y="18" width="28" height="40" rx="9" fill="#ab47bc"/><rect x="22" y="30" width="20" height="16" rx="3" fill="#fff"/><path d="M32 33c3 4 4 5 4 7a4 4 0 0 1-8 0c0-2 1-3 4-7z" fill="#ce93d8"/>',
  zahnpasta: '<path d="M12 36 46 24l4 12-34 12z" fill="#fff"/><path d="M12 36l34-12" stroke="#1e88e5" stroke-width="0"/><path d="M10 34 18 32 22 46 12 50z" fill="#1e88e5"/><rect x="46" y="20" width="10" height="16" rx="2" transform="rotate(-20 51 28)" fill="#e53935"/><path d="M22 36l22-8" stroke="#1e88e5" stroke-width="4" stroke-linecap="round"/>'
}, Ct = "nachschub:", Js = {
  Konservendosen: "nachschub:dose",
  Milchprodukte: "nachschub:karton",
  Getränke: "nachschub:flasche",
  Trockenware: "nachschub:tuete",
  Butter: "nachschub:butter",
  "Fleisch & Wurst": "nachschub:steak",
  "Obst & Gemüse": "nachschub:apfel",
  Genuss: "nachschub:schokolade",
  Haushalt: "nachschub:spuelmittel",
  Drogerie: "nachschub:shampoo"
}, Ot = "📦";
function pt(r) {
  const t = r ?? "";
  if (!t.startsWith(Ct)) return t;
  const e = Ee[t.slice(Ct.length)];
  return e ? c`<svg viewBox="0 0 64 64" width="1em" height="1em" style="display:inline-block;vertical-align:-0.12em" aria-hidden="true">${Qs(e)}</svg>` : Ot;
}
const Xs = {
  kind: "Art",
  kind_restock: "Nachkaufen",
  kind_restock_sub: "Fehlt er, kommt er auf die Einkaufsliste",
  kind_stock: "Nur Bestand",
  kind_stock_sub: "Mit MHD, nie auf der Einkaufsliste (z. B. Eingefrorenes)",
  stock_now: "Bestand jetzt",
  mhd_optional: "MHD (optional)",
  add_stock: "Zugang buchen",
  add_stock_sub: "Stücke dazu, mit eigenem MHD",
  add_stock_btn: "+{n} buchen",
  stock_only: "nur Bestand",
  pieces_short: "Stk.",
  perishable_stock: "MHD bei Zugängen vorschlagen",
  kind_toggle_restock: "Wieder nachkaufen",
  kind_toggle_stock: "Nur noch Bestand",
  pause_title: "Nicht mehr überwachen",
  expired: "abgelaufen",
  today: "heute",
  tomorrow: "morgen",
  in_days: "in {n} Tagen",
  empty: "leer",
  lock: "Display sperren",
  unlock: "Entsperren",
  locked_hint: "Gesperrt. Schloss antippen = Erfassen, lange halten = Bearbeiten.",
  capture_hint: "Erfassen: Tippen zieht 1 ab. Schloss lange halten = Bearbeiten.",
  edit_hint: "Bearbeiten: Tippen öffnet das Menü. Es wird nichts abgezogen.",
  hint_vorrat: "Tippen = 1 entnommen · Lang drücken = mehr",
  reorder_open: "{n} Artikel nachkaufen: Einkaufen öffnen",
  stock_of: "Bestand {a} von {b}",
  mhd_short: "MHD {x}",
  stores: "Läden",
  stores_hint: "leer = überall",
  shelf_life: "Haltbarkeit (MHD)",
  perishable: "MHD beim Einkauf abfragen",
  shelf_default: "Standard-Haltbarkeit (Tage)",
  hint_variable: "Gewichtsware: Der Code enthält den Preis. Es zählt nur der Artikelteil, Produktdaten gibt es nicht.",
  days_n: "{n} Tage",
  pause_sub: "Verschwindet aus Vorrat und Einkauf, nichts wird gelöscht",
  archive_sub: "Bestand und Verlauf bleiben im Archiv erhalten",
  set_stock_sub: "Korrigiert nur die Zahl",
  consume_sub: "Einmal −N statt N-mal tippen",
  apply: "Übernehmen",
  set: "Setzen",
  take: "Entnehmen",
  close: "Schließen",
  new_shop: "Neuer Laden",
  new_group: "Neue Gruppe",
  new_symbol: "Eigenes Symbol",
  pack_size: "Stück je Packung",
  pack_hint: "Bestand zählt Einzelstücke, gekauft wird packungsweise: der Haken bucht eine Packung (z. B. +3 bei 3er-Pack Konserven).",
  pack_of: "{n} Packung(en) à {g}",
  add: "Hinzufügen",
  all: "Alle",
  only_at: "{n} Artikel gibt es nur bei {shops}",
  show_all: "Alle zeigen",
  buy_amount_title: "Menge nur für diesen Einkauf",
  buy: "Kaufen",
  buy_note: "{n} Stück kommen dazu. Der Bestand steigt erst mit „Einkauf beenden“.",
  basket_now: "Zuhause {a} / {b} · +{k} im Korb",
  shopping_hint: "Haken = im Korb, nochmal tippen oder − bei 1 = wieder raus · Bestand steigt erst mit „Einkauf beenden“",
  expiry_q: "Wie lange hält es?",
  skip: "Überspringen",
  accept_date: "Übernehmen: {d}",
  expiry_hint: "Vorschlag aus der Standard-Haltbarkeit. Ein Tipp auf Übernehmen reicht.",
  date: "Datum",
  count_mode: "Zählmodus (Inventur)",
  count_title: "Zählmodus: Inventur",
  checked_n: "{a} / {b} geprüft",
  count_hint: "Haken = „stimmt“, Bestand bleibt. Mit −/+ korrigieren.",
  finish: "Beenden",
  all_ok: "Alle übrigen „stimmt“",
  new_item: "Neuer Artikel",
  photo: "Foto aufnehmen",
  photo_no_barcode: "Ohne Barcode: Foto aufnehmen",
  from_off: "Daten von Open Food Facts",
  from_obf: "Daten von Open Beauty Facts",
  from_opf: "Daten von Open Products Facts",
  diag: "Scan-Diagnose",
  diag_scan: "Scan starten",
  diag_check: "Prüfen",
  diag_copy: "Kopieren",
  diag_hint: "Zeigt, was der Scanner liefert und wie Nachschub den Code auswertet.",
  threshold_long: "Schwellwert (Nachkauf bei)",
  hist_consume: "{name} −{n}",
  hist_restock: "{name} gekauft",
  hist_set_stock: "{name} auf {n}",
  hist_undo: "{name} zurückgenommen",
  hist_check: "{name} geprüft",
  hist_merge: "{name} zusammengeführt (Bestand {n})",
  hist_finish: "Einkauf gebucht ({n} Artikel)",
  hist_undo_finish: "Einkauf zurückgenommen",
  merge: "Zusammenführen",
  more_settings: "Weitere Einstellungen",
  scan_buy: "Beim Einkauf scannen",
  assign_ean: "Barcode einem vorhandenen Artikel zuordnen",
  assign_title: "Welcher Artikel hat den Barcode {ean}?",
  toast_home: "Zuhause {a} / {b}",
  toast_bought: "{name} im Korb ✓",
  toast_out_of_basket: "{name} aus dem Korb genommen",
  toast_finished: "Einkauf gebucht, Bestand aktualisiert",
  in_basket_pill: "im Korb",
  toast_in_basket: "{name} liegt schon im Korb",
  toast_not_missing: "{name} steht nicht auf der Liste",
  toast_inactive: "{name} wird nicht überwacht (pausiert/archiviert)",
  buy_anyway: "Trotzdem kaufen",
  pack: "Stück je Packung",
  merge_title: "In welchen Artikel soll dieser aufgehen?",
  merge_filter: "Artikel suchen",
  merge_sum: "„{a}“ geht in „{b}“ auf: Bestand zusammen {s}, Läden und Barcodes werden vereint, „{a}“ wird archiviert.",
  remove_photo: "Foto entfernen",
  day_one: "Tag",
  edit: "Ändern",
  no_items: "Noch keine Artikel. Lege den ersten in der Einkaufen-Ansicht an.",
  stock_label: "Bestand",
  undo: "Rückgängig",
  counted: "gezählt",
  missing_n: "{n} fehlen",
  nothing_missing: "Nichts fehlt",
  all_groups: "Alle",
  search: "Suchen",
  stock_title: "Was ist da?",
  with_empty: "auch leere",
  mhd_first: "MHD zuerst",
  no_group: "Ohne Gruppe",
  stock_empty: "Nichts im Bestand",
  mhd_chip: "MHD",
  mhd_title: "Haltbarkeit",
  mhd_empty: "Keine Artikel mit MHD",
  mhd_in_days: "in {n} Tagen",
  mhd_expired_days: "seit {n} Tagen abgelaufen",
  mhd_change: "MHD ändern",
  mhd_remove: "MHD entfernen",
  mhd_new_date: "Neues Datum",
  no_hits: "Keine Treffer",
  recent: "Zuletzt",
  disconnected: "Keine Verbindung zu Home Assistant. Tipps werden nicht angenommen.",
  action_failed: "Aktion fehlgeschlagen",
  to_buy: "Fehlt",
  progress_n: "{a} von {b} im Korb",
  batches: "Chargen",
  no_date: "ohne Datum",
  search_items: "Artikel suchen …",
  recent_bought: "Zuletzt gekauft",
  create_named: "„{q}“ neu anlegen",
  added_to_basket: "{name} im Korb · Zuhause {a} / {b}",
  all_there: "Alles da",
  all_there_hint: "Nichts fehlt. Tippe in der Vorratsansicht ein Symbol, sobald etwas verbraucht ist.",
  expiry_soon: "{name} läuft bald ab",
  last_shopping: "Letzter Einkauf: {d}",
  in_basket: "Im Korb",
  in_basket_mine: "Mein Korb",
  in_basket_others: "Im Korb bei anderen",
  finish_shopping: "Einkauf beenden",
  add_item: "Artikel anlegen",
  scan_item: "Artikel scannen",
  all_items: "Alle Artikel",
  label: "Etikett drucken",
  label_sub: "QR-Etikett für Dosen, Gläser, Gefrierbeutel; Scannen findet den Artikel",
  label_a4: "A4-Bogen (2 × 6)",
  label_small: "Klein 50 × 25 mm",
  label_count: "Anzahl",
  label_with_date: "Datum aufdrucken",
  label_date: "abgefüllt: {d}",
  label_print: "Drucken",
  label_unknown: "Etikett gehört zu keinem Artikel",
  unit: "Einheit",
  unit_hint: "Wie gezählt wird, z. B. Bund, Netz, Laib, Portion. Leer = Stück.",
  pieces: "Stück",
  group_sort: "Gruppen ordnen",
  group_sort_hint: "Vorschläge nach Warengruppe: per Barcode aus Open Food Facts, sonst nach dem Namen. Haken prüfen, Gruppe bei Bedarf ändern, dann übernehmen.",
  group_loading: "Suche Vorschläge …",
  group_src_ean: "per Barcode",
  group_src_name: "nach Name",
  group_none_found: "Gruppe wählen",
  group_fine: "{n} Artikel passen schon.",
  group_apply: "{n} übernehmen",
  group_done: "{n} Artikel umgruppiert",
  set_stock: "Bestand setzen",
  consume_many: "Mehrere entnommen",
  target: "Sollmenge",
  threshold: "Schwellwert",
  group: "Gruppe",
  name_symbol: "Name / Symbol / Foto",
  name: "Name",
  symbol: "Symbol",
  pause: "Pausieren",
  archive: "Archivieren",
  reactivate: "Reaktivieren",
  save: "Speichern",
  cancel: "Abbrechen",
  amount: "Menge",
  paused: "pausiert",
  archived: "archiviert",
  restored: "Wiederhergestellt",
  scan_title: "Artikel scannen",
  scan_desc: "Barcode des Produkts scannen",
  manual_ean: "EAN eingeben",
  ean: "EAN",
  ok: "OK",
  open: "Öffnen",
  known_item: "Gibt es schon: {name}",
  hint_found: "Aus Open Food Facts{extra}",
  hint_not_found: "Produkt nicht in Open Food Facts gefunden. Bitte Name eingeben.",
  hint_offline: "Open Food Facts nicht erreichbar. Bitte Name eingeben.",
  invalid_ean: "Ungültige EAN",
  looking_up: "Suche Produkt …",
  shopping: "Einkaufen",
  have_target: "da {b} · Soll {s}"
}, Ve = {
  kind: "Kind",
  kind_restock: "Restock",
  kind_restock_sub: "When it runs out it goes on the shopping list",
  kind_stock: "Stock only",
  kind_stock_sub: "With best-before, never on the shopping list (e.g. frozen food)",
  stock_now: "Stock now",
  mhd_optional: "Best before (optional)",
  add_stock: "Add stock",
  add_stock_sub: "Pieces added, with their own best-before",
  add_stock_btn: "Add +{n}",
  stock_only: "stock only",
  pieces_short: "pcs",
  perishable_stock: "Suggest best-before for additions",
  kind_toggle_restock: "Restock again",
  kind_toggle_stock: "Stock only from now on",
  pause_title: "Stop tracking",
  expired: "expired",
  today: "today",
  tomorrow: "tomorrow",
  in_days: "in {n} days",
  empty: "empty",
  lock: "Lock display",
  unlock: "Unlock",
  locked_hint: "Locked. Tap the lock = capture, hold = edit.",
  capture_hint: "Capture: tap removes 1. Hold the lock = edit.",
  edit_hint: "Edit: tap opens the menu. Nothing is removed.",
  hint_vorrat: "Tap = took one · Long press = more",
  reorder_open: "{n} items to buy: open shopping",
  stock_of: "Stock {a} of {b}",
  mhd_short: "best before {x}",
  stores: "Shops",
  stores_hint: "empty = everywhere",
  shelf_life: "Shelf life (best before)",
  perishable: "Ask for best-before when buying",
  shelf_default: "Default shelf life (days)",
  hint_variable: "Weighed goods: the code contains the price. Only the article part counts, no product data available.",
  days_n: "{n} days",
  pause_sub: "Disappears from stock and shopping, nothing is deleted",
  archive_sub: "Stock and history stay in the archive",
  set_stock_sub: "Only corrects the number",
  consume_sub: "Once −N instead of tapping N times",
  apply: "Apply",
  set: "Set",
  take: "Take",
  close: "Close",
  new_shop: "New shop",
  new_group: "New group",
  new_symbol: "Custom symbol",
  pack_size: "Pieces per pack",
  pack_hint: "Stock counts single pieces, buying is by pack: the check adds one pack (e.g. +3 for a 3-pack of cans).",
  pack_of: "{n} pack(s) of {g}",
  add: "Add",
  all: "All",
  only_at: "{n} items are only available at {shops}",
  show_all: "Show all",
  buy_amount_title: "Amount for this shopping trip only",
  buy: "Buy",
  buy_note: "{n} pieces will be added. Stock only rises with “Finish shopping”.",
  basket_now: "At home {a} / {b} · +{k} in basket",
  shopping_hint: "Check = in basket, tap again or − at 1 = remove · stock only rises with “Finish shopping”",
  expiry_q: "How long does it keep?",
  skip: "Skip",
  accept_date: "Accept: {d}",
  expiry_hint: "Suggested from the default shelf life. One tap on Accept is enough.",
  date: "Date",
  count_mode: "Count mode (inventory)",
  count_title: "Count mode: inventory",
  checked_n: "{a} / {b} checked",
  count_hint: "Check = correct, stock stays. Fix with −/+.",
  finish: "Finish",
  all_ok: "Mark all remaining correct",
  new_item: "New item",
  photo: "Take photo",
  photo_no_barcode: "No barcode: take a photo",
  from_off: "Data from Open Food Facts",
  from_obf: "Data from Open Beauty Facts",
  from_opf: "Data from Open Products Facts",
  diag: "Scan diagnosis",
  diag_scan: "Start scan",
  diag_check: "Check",
  diag_copy: "Copy",
  diag_hint: "Shows what the scanner returns and how Nachschub interprets the code.",
  threshold_long: "Threshold (restock at)",
  hist_consume: "{name} −{n}",
  hist_restock: "{name} bought",
  hist_set_stock: "{name} to {n}",
  hist_undo: "{name} undone",
  hist_check: "{name} checked",
  hist_merge: "{name} merged (stock {n})",
  hist_finish: "Shopping booked ({n} items)",
  hist_undo_finish: "Shopping taken back",
  merge: "Merge",
  more_settings: "More settings",
  scan_buy: "Scan while shopping",
  assign_ean: "Assign barcode to an existing item",
  assign_title: "Which item has the barcode {ean}?",
  toast_home: "At home {a} / {b}",
  toast_bought: "{name} in basket ✓",
  toast_out_of_basket: "{name} taken out of the basket",
  toast_finished: "Shopping booked, stock updated",
  in_basket_pill: "in basket",
  toast_in_basket: "{name} is already in the basket",
  toast_not_missing: "{name} is not on the list",
  toast_inactive: "{name} is not tracked (paused/archived)",
  buy_anyway: "Buy anyway",
  pack: "Pieces per pack",
  merge_title: "Which item should this one be merged into?",
  merge_filter: "Search items",
  merge_sum: "“{a}” is merged into “{b}”: combined stock {s}, shops and barcodes are combined, “{a}” is archived.",
  remove_photo: "Remove photo",
  day_one: "day",
  edit: "Edit",
  no_items: "No items yet. Create the first one in the shopping view.",
  stock_label: "Stock",
  undo: "Undo",
  counted: "counted",
  missing_n: "{n} missing",
  nothing_missing: "Nothing missing",
  all_groups: "All",
  search: "Search",
  stock_title: "What do we have?",
  with_empty: "incl. empty",
  mhd_first: "Best before first",
  no_group: "No group",
  stock_empty: "Nothing in stock",
  mhd_chip: "Best before",
  mhd_title: "Shelf life",
  mhd_empty: "No items with a best-before date",
  mhd_in_days: "in {n} days",
  mhd_expired_days: "expired {n} days ago",
  mhd_change: "Change date",
  mhd_remove: "Remove date",
  mhd_new_date: "New date",
  no_hits: "No results",
  recent: "Recent",
  disconnected: "No connection to Home Assistant. Taps are not accepted.",
  action_failed: "Action failed",
  to_buy: "Missing",
  progress_n: "{a} of {b} in basket",
  batches: "Batches",
  no_date: "no date",
  search_items: "Search items …",
  recent_bought: "Recently bought",
  create_named: "Create “{q}”",
  added_to_basket: "{name} in basket · at home {a} / {b}",
  all_there: "All stocked",
  all_there_hint: "Nothing is missing. Tap an item in the stock view as soon as something is used up.",
  expiry_soon: "{name} expires soon",
  last_shopping: "Last shopping: {d}",
  in_basket: "In basket",
  in_basket_mine: "My basket",
  in_basket_others: "In other baskets",
  finish_shopping: "Finish shopping",
  add_item: "Add item",
  scan_item: "Scan item",
  all_items: "All items",
  label: "Print label",
  label_sub: "QR label for tins, jars, freezer bags; scanning finds the item",
  label_a4: "A4 sheet (2 × 6)",
  label_small: "Small 50 × 25 mm",
  label_count: "Number",
  label_with_date: "Print date",
  label_date: "filled: {d}",
  label_print: "Print",
  label_unknown: "This label belongs to no item",
  unit: "Unit",
  unit_hint: "How it is counted, e.g. bunch, net, loaf, portion. Empty = pieces.",
  pieces: "Pieces",
  group_sort: "Sort groups",
  group_sort_hint: "Suggestions by product group: from Open Food Facts via barcode, else from the name. Check the ticks, change a group if needed, then apply.",
  group_loading: "Looking for suggestions …",
  group_src_ean: "by barcode",
  group_src_name: "by name",
  group_none_found: "Choose group",
  group_fine: "{n} items already fit.",
  group_apply: "Apply {n}",
  group_done: "{n} items regrouped",
  set_stock: "Set stock",
  consume_many: "Took several",
  target: "Target quantity",
  threshold: "Threshold",
  group: "Group",
  name_symbol: "Name / symbol / photo",
  name: "Name",
  symbol: "Symbol",
  pause: "Pause",
  archive: "Archive",
  reactivate: "Reactivate",
  save: "Save",
  cancel: "Cancel",
  amount: "Amount",
  paused: "paused",
  archived: "archived",
  restored: "Restored",
  scan_title: "Scan item",
  scan_desc: "Scan the product barcode",
  manual_ean: "Enter EAN",
  ean: "EAN",
  ok: "OK",
  open: "Open",
  known_item: "Already exists: {name}",
  hint_found: "From Open Food Facts{extra}",
  hint_not_found: "Product not found in Open Food Facts. Please enter a name.",
  hint_offline: "Open Food Facts unreachable. Please enter a name.",
  invalid_ean: "Invalid EAN",
  looking_up: "Looking up product …",
  shopping: "Shopping",
  have_target: "have {b} · target {s}"
};
function n(r, t = "en", e = {}) {
  let i = (t.startsWith("de") ? Xs : Ve)[r] ?? Ve[r] ?? r;
  for (const [a, o] of Object.entries(e)) i = i.replace(`{${a}}`, String(o));
  return i;
}
const ti = 864e5, Nt = (r) => `${r.getFullYear()}-${String(r.getMonth() + 1).padStart(2, "0")}-${String(r.getDate()).padStart(2, "0")}`;
function Ae(r) {
  const [t, e, s] = r.split("-").map(Number);
  return new Date(t, e - 1, s);
}
function ae(r, t) {
  return new Date(r.getFullYear(), r.getMonth(), r.getDate() + t);
}
function ft(r, t = /* @__PURE__ */ new Date()) {
  const e = new Date(t.getFullYear(), t.getMonth(), t.getDate());
  return Math.round((Ae(r).getTime() - e.getTime()) / ti);
}
function Se(r, t, e = /* @__PURE__ */ new Date()) {
  if (!r) return;
  const s = ft(r, e);
  if (s < 0) return { text: n("expired", t), level: "red" };
  if (s === 0) return { text: n("today", t), level: "red" };
  if (s === 1) return { text: n("tomorrow", t), level: "yellow" };
  if (s === 2) return { text: n("in_days", t, { n: 2 }), level: "yellow" };
}
function vt(r, t) {
  return `${new Intl.DateTimeFormat(t.startsWith("de") ? "de-DE" : "en-GB", {
    weekday: "short"
  }).format(r).replace(".", "")} ${String(r.getDate()).padStart(2, "0")}.${String(r.getMonth() + 1).padStart(2, "0")}.`;
}
const W = (r) => r.nachkauf !== !1, ei = (r) => W(r) && r.bestand <= r.schwelle, si = (r) => Math.max(0, Math.min(1, r.bestand / Math.max(1, r.soll))), ii = (r) => r.filter((t) => t.status === "aktiv");
function wt(r) {
  return [
    ...new Set(r.map((t) => t.gruppe).filter((t) => !!t))
  ].sort((t, e) => t.localeCompare(e));
}
function Tt(r) {
  if (!/^\d+$/.test(r) || ![8, 12, 13, 14].includes(r.length)) return !1;
  const t = [...r].map(Number), e = t.pop();
  return (10 - t.reverse().reduce((i, a, o) => i + a * (o % 2 === 0 ? 3 : 1), 0) % 10) % 10 === e;
}
const Bt = (r) => r.einheit ? ` ${r.einheit}` : "", cs = ["Bund", "Netz", "Laib", "Portion", "Glas", "Beutel", "Dose", "Flasche", "Packung", "Kopf", "Schale"];
function ni(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
var hs = { exports: {} };
(function(r, t) {
  var e = function() {
    var s = function(M, B) {
      var k = 236, E = 17, p = M, $ = a[B], d = null, l = 0, y = null, v = [], w = {}, O = function(f, g) {
        l = p * 4 + 17, d = function(u) {
          for (var m = new Array(u), b = 0; b < u; b += 1) {
            m[b] = new Array(u);
            for (var S = 0; S < u; S += 1)
              m[b][S] = null;
          }
          return m;
        }(l), N(0, 0), N(l - 7, 0), N(0, l - 7), K(), q(), tt(f, g), p >= 7 && J(f), y == null && (y = Ms(p, $, v)), et(y, g);
      }, N = function(f, g) {
        for (var u = -1; u <= 7; u += 1)
          if (!(f + u <= -1 || l <= f + u))
            for (var m = -1; m <= 7; m += 1)
              g + m <= -1 || l <= g + m || (0 <= u && u <= 6 && (m == 0 || m == 6) || 0 <= m && m <= 6 && (u == 0 || u == 6) || 2 <= u && u <= 4 && 2 <= m && m <= 4 ? d[f + u][g + m] = !0 : d[f + u][g + m] = !1);
      }, R = function() {
        for (var f = 0, g = 0, u = 0; u < 8; u += 1) {
          O(!0, u);
          var m = _.getLostPoint(w);
          (u == 0 || f > m) && (f = m, g = u);
        }
        return g;
      }, q = function() {
        for (var f = 8; f < l - 8; f += 1)
          d[f][6] == null && (d[f][6] = f % 2 == 0);
        for (var g = 8; g < l - 8; g += 1)
          d[6][g] == null && (d[6][g] = g % 2 == 0);
      }, K = function() {
        for (var f = _.getPatternPosition(p), g = 0; g < f.length; g += 1)
          for (var u = 0; u < f.length; u += 1) {
            var m = f[g], b = f[u];
            if (d[m][b] == null)
              for (var S = -2; S <= 2; S += 1)
                for (var P = -2; P <= 2; P += 1)
                  S == -2 || S == 2 || P == -2 || P == 2 || S == 0 && P == 0 ? d[m + S][b + P] = !0 : d[m + S][b + P] = !1;
          }
      }, J = function(f) {
        for (var g = _.getBCHTypeNumber(p), u = 0; u < 18; u += 1) {
          var m = !f && (g >> u & 1) == 1;
          d[Math.floor(u / 3)][u % 3 + l - 8 - 3] = m;
        }
        for (var u = 0; u < 18; u += 1) {
          var m = !f && (g >> u & 1) == 1;
          d[u % 3 + l - 8 - 3][Math.floor(u / 3)] = m;
        }
      }, tt = function(f, g) {
        for (var u = $ << 3 | g, m = _.getBCHTypeInfo(u), b = 0; b < 15; b += 1) {
          var S = !f && (m >> b & 1) == 1;
          b < 6 ? d[b][8] = S : b < 8 ? d[b + 1][8] = S : d[l - 15 + b][8] = S;
        }
        for (var b = 0; b < 15; b += 1) {
          var S = !f && (m >> b & 1) == 1;
          b < 8 ? d[8][l - b - 1] = S : b < 9 ? d[8][15 - b - 1 + 1] = S : d[8][15 - b - 1] = S;
        }
        d[l - 8][8] = !f;
      }, et = function(f, g) {
        for (var u = -1, m = l - 1, b = 7, S = 0, P = _.getMaskFunction(g), D = l - 1; D > 0; D -= 2)
          for (D == 6 && (D -= 1); ; ) {
            for (var H = 0; H < 2; H += 1)
              if (d[m][D - H] == null) {
                var j = !1;
                S < f.length && (j = (f[S] >>> b & 1) == 1);
                var I = P(m, D - H);
                I && (j = !j), d[m][D - H] = j, b -= 1, b == -1 && (S += 1, b = 7);
              }
            if (m += u, m < 0 || l <= m) {
              m -= u, u = -u;
              break;
            }
          }
      }, gt = function(f, g) {
        for (var u = 0, m = 0, b = 0, S = new Array(g.length), P = new Array(g.length), D = 0; D < g.length; D += 1) {
          var H = g[D].dataCount, j = g[D].totalCount - H;
          m = Math.max(m, H), b = Math.max(b, j), S[D] = new Array(H);
          for (var I = 0; I < S[D].length; I += 1)
            S[D][I] = 255 & f.getBuffer()[I + u];
          u += H;
          var Y = _.getErrorCorrectPolynomial(j), Q = T(S[D], Y.getLength() - 1), ze = Q.mod(Y);
          P[D] = new Array(Y.getLength() - 1);
          for (var I = 0; I < P[D].length; I += 1) {
            var Le = I + ze.getLength() - P[D].length;
            P[D][I] = Le >= 0 ? ze.getAt(Le) : 0;
          }
        }
        for (var De = 0, I = 0; I < g.length; I += 1)
          De += g[I].totalCount;
        for (var Qt = new Array(De), Lt = 0, I = 0; I < m; I += 1)
          for (var D = 0; D < g.length; D += 1)
            I < S[D].length && (Qt[Lt] = S[D][I], Lt += 1);
        for (var I = 0; I < b; I += 1)
          for (var D = 0; D < g.length; D += 1)
            I < P[D].length && (Qt[Lt] = P[D][I], Lt += 1);
        return Qt;
      }, Ms = function(f, g, u) {
        for (var m = A.getRSBlocks(f, g), b = L(), S = 0; S < u.length; S += 1) {
          var P = u[S];
          b.put(P.getMode(), 4), b.put(P.getLength(), _.getLengthInBits(P.getMode(), f)), P.write(b);
        }
        for (var D = 0, S = 0; S < m.length; S += 1)
          D += m[S].dataCount;
        if (b.getLengthInBits() > D * 8)
          throw "code length overflow. (" + b.getLengthInBits() + ">" + D * 8 + ")";
        for (b.getLengthInBits() + 4 <= D * 8 && b.put(0, 4); b.getLengthInBits() % 8 != 0; )
          b.putBit(!1);
        for (; !(b.getLengthInBits() >= D * 8 || (b.put(k, 8), b.getLengthInBits() >= D * 8)); )
          b.put(E, 8);
        return gt(b, m);
      };
      w.addData = function(f, g) {
        g = g || "Byte";
        var u = null;
        switch (g) {
          case "Numeric":
            u = F(f);
            break;
          case "Alphanumeric":
            u = C(f);
            break;
          case "Byte":
            u = U(f);
            break;
          case "Kanji":
            u = nt(f);
            break;
          default:
            throw "mode:" + g;
        }
        v.push(u), y = null;
      }, w.isDark = function(f, g) {
        if (f < 0 || l <= f || g < 0 || l <= g)
          throw f + "," + g;
        return d[f][g];
      }, w.getModuleCount = function() {
        return l;
      }, w.make = function() {
        if (p < 1) {
          for (var f = 1; f < 40; f++) {
            for (var g = A.getRSBlocks(f, $), u = L(), m = 0; m < v.length; m++) {
              var b = v[m];
              u.put(b.getMode(), 4), u.put(b.getLength(), _.getLengthInBits(b.getMode(), f)), b.write(u);
            }
            for (var S = 0, m = 0; m < g.length; m++)
              S += g[m].dataCount;
            if (u.getLengthInBits() <= S * 8)
              break;
          }
          p = f;
        }
        O(!1, R());
      }, w.createTableTag = function(f, g) {
        f = f || 2, g = typeof g > "u" ? f * 4 : g;
        var u = "";
        u += '<table style="', u += " border-width: 0px; border-style: none;", u += " border-collapse: collapse;", u += " padding: 0px; margin: " + g + "px;", u += '">', u += "<tbody>";
        for (var m = 0; m < w.getModuleCount(); m += 1) {
          u += "<tr>";
          for (var b = 0; b < w.getModuleCount(); b += 1)
            u += '<td style="', u += " border-width: 0px; border-style: none;", u += " border-collapse: collapse;", u += " padding: 0px; margin: 0px;", u += " width: " + f + "px;", u += " height: " + f + "px;", u += " background-color: ", u += w.isDark(m, b) ? "#000000" : "#ffffff", u += ";", u += '"/>';
          u += "</tr>";
        }
        return u += "</tbody>", u += "</table>", u;
      }, w.createSvgTag = function(f, g, u, m) {
        var b = {};
        typeof arguments[0] == "object" && (b = arguments[0], f = b.cellSize, g = b.margin, u = b.alt, m = b.title), f = f || 2, g = typeof g > "u" ? f * 4 : g, u = typeof u == "string" ? { text: u } : u || {}, u.text = u.text || null, u.id = u.text ? u.id || "qrcode-description" : null, m = typeof m == "string" ? { text: m } : m || {}, m.text = m.text || null, m.id = m.text ? m.id || "qrcode-title" : null;
        var S = w.getModuleCount() * f + g * 2, P, D, H, j, I = "", Y;
        for (Y = "l" + f + ",0 0," + f + " -" + f + ",0 0,-" + f + "z ", I += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"', I += b.scalable ? "" : ' width="' + S + 'px" height="' + S + 'px"', I += ' viewBox="0 0 ' + S + " " + S + '" ', I += ' preserveAspectRatio="xMinYMin meet"', I += m.text || u.text ? ' role="img" aria-labelledby="' + _t([m.id, u.id].join(" ").trim()) + '"' : "", I += ">", I += m.text ? '<title id="' + _t(m.id) + '">' + _t(m.text) + "</title>" : "", I += u.text ? '<description id="' + _t(u.id) + '">' + _t(u.text) + "</description>" : "", I += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>', I += '<path d="', H = 0; H < w.getModuleCount(); H += 1)
          for (j = H * f + g, P = 0; P < w.getModuleCount(); P += 1)
            w.isDark(H, P) && (D = P * f + g, I += "M" + D + "," + j + Y);
        return I += '" stroke="transparent" fill="black"/>', I += "</svg>", I;
      }, w.createDataURL = function(f, g) {
        f = f || 2, g = typeof g > "u" ? f * 4 : g;
        var u = w.getModuleCount() * f + g * 2, m = g, b = u - g;
        return Ss(u, u, function(S, P) {
          if (m <= S && S < b && m <= P && P < b) {
            var D = Math.floor((S - m) / f), H = Math.floor((P - m) / f);
            return w.isDark(H, D) ? 0 : 1;
          } else
            return 1;
        });
      }, w.createImgTag = function(f, g, u) {
        f = f || 2, g = typeof g > "u" ? f * 4 : g;
        var m = w.getModuleCount() * f + g * 2, b = "";
        return b += "<img", b += ' src="', b += w.createDataURL(f, g), b += '"', b += ' width="', b += m, b += '"', b += ' height="', b += m, b += '"', u && (b += ' alt="', b += _t(u), b += '"'), b += "/>", b;
      };
      var _t = function(f) {
        for (var g = "", u = 0; u < f.length; u += 1) {
          var m = f.charAt(u);
          switch (m) {
            case "<":
              g += "&lt;";
              break;
            case ">":
              g += "&gt;";
              break;
            case "&":
              g += "&amp;";
              break;
            case '"':
              g += "&quot;";
              break;
            default:
              g += m;
              break;
          }
        }
        return g;
      }, Cs = function(f) {
        var g = 1;
        f = typeof f > "u" ? g * 2 : f;
        var u = w.getModuleCount() * g + f * 2, m = f, b = u - f, S, P, D, H, j, I = {
          "██": "█",
          "█ ": "▀",
          " █": "▄",
          "  ": " "
        }, Y = {
          "██": "▀",
          "█ ": "▀",
          " █": " ",
          "  ": " "
        }, Q = "";
        for (S = 0; S < u; S += 2) {
          for (D = Math.floor((S - m) / g), H = Math.floor((S + 1 - m) / g), P = 0; P < u; P += 1)
            j = "█", m <= P && P < b && m <= S && S < b && w.isDark(D, Math.floor((P - m) / g)) && (j = " "), m <= P && P < b && m <= S + 1 && S + 1 < b && w.isDark(H, Math.floor((P - m) / g)) ? j += " " : j += "█", Q += f < 1 && S + 1 >= b ? Y[j] : I[j];
          Q += `
`;
        }
        return u % 2 && f > 0 ? Q.substring(0, Q.length - u - 1) + Array(u + 1).join("▀") : Q.substring(0, Q.length - 1);
      };
      return w.createASCII = function(f, g) {
        if (f = f || 1, f < 2)
          return Cs(g);
        f -= 1, g = typeof g > "u" ? f * 2 : g;
        var u = w.getModuleCount() * f + g * 2, m = g, b = u - g, S, P, D, H, j = Array(f + 1).join("██"), I = Array(f + 1).join("  "), Y = "", Q = "";
        for (S = 0; S < u; S += 1) {
          for (D = Math.floor((S - m) / f), Q = "", P = 0; P < u; P += 1)
            H = 1, m <= P && P < b && m <= S && S < b && w.isDark(D, Math.floor((P - m) / f)) && (H = 0), Q += H ? j : I;
          for (D = 0; D < f; D += 1)
            Y += Q + `
`;
        }
        return Y.substring(0, Y.length - 1);
      }, w.renderTo2dContext = function(f, g) {
        g = g || 2;
        for (var u = w.getModuleCount(), m = 0; m < u; m++)
          for (var b = 0; b < u; b++)
            f.fillStyle = w.isDark(m, b) ? "black" : "white", f.fillRect(m * g, b * g, g, g);
      }, w;
    };
    s.stringToBytesFuncs = {
      default: function(M) {
        for (var B = [], k = 0; k < M.length; k += 1) {
          var E = M.charCodeAt(k);
          B.push(E & 255);
        }
        return B;
      }
    }, s.stringToBytes = s.stringToBytesFuncs.default, s.createStringToBytes = function(M, B) {
      var k = function() {
        for (var p = Es(M), $ = function() {
          var q = p.read();
          if (q == -1) throw "eof";
          return q;
        }, d = 0, l = {}; ; ) {
          var y = p.read();
          if (y == -1) break;
          var v = $(), w = $(), O = $(), N = String.fromCharCode(y << 8 | v), R = w << 8 | O;
          l[N] = R, d += 1;
        }
        if (d != B)
          throw d + " != " + B;
        return l;
      }(), E = 63;
      return function(p) {
        for (var $ = [], d = 0; d < p.length; d += 1) {
          var l = p.charCodeAt(d);
          if (l < 128)
            $.push(l);
          else {
            var y = k[p.charAt(d)];
            typeof y == "number" ? (y & 255) == y ? $.push(y) : ($.push(y >>> 8), $.push(y & 255)) : $.push(E);
          }
        }
        return $;
      };
    };
    var i = {
      MODE_NUMBER: 1,
      MODE_ALPHA_NUM: 2,
      MODE_8BIT_BYTE: 4,
      MODE_KANJI: 8
    }, a = {
      L: 1,
      M: 0,
      Q: 3,
      H: 2
    }, o = {
      PATTERN000: 0,
      PATTERN001: 1,
      PATTERN010: 2,
      PATTERN011: 3,
      PATTERN100: 4,
      PATTERN101: 5,
      PATTERN110: 6,
      PATTERN111: 7
    }, _ = function() {
      var M = [
        [],
        [6, 18],
        [6, 22],
        [6, 26],
        [6, 30],
        [6, 34],
        [6, 22, 38],
        [6, 24, 42],
        [6, 26, 46],
        [6, 28, 50],
        [6, 30, 54],
        [6, 32, 58],
        [6, 34, 62],
        [6, 26, 46, 66],
        [6, 26, 48, 70],
        [6, 26, 50, 74],
        [6, 30, 54, 78],
        [6, 30, 56, 82],
        [6, 30, 58, 86],
        [6, 34, 62, 90],
        [6, 28, 50, 72, 94],
        [6, 26, 50, 74, 98],
        [6, 30, 54, 78, 102],
        [6, 28, 54, 80, 106],
        [6, 32, 58, 84, 110],
        [6, 30, 58, 86, 114],
        [6, 34, 62, 90, 118],
        [6, 26, 50, 74, 98, 122],
        [6, 30, 54, 78, 102, 126],
        [6, 26, 52, 78, 104, 130],
        [6, 30, 56, 82, 108, 134],
        [6, 34, 60, 86, 112, 138],
        [6, 30, 58, 86, 114, 142],
        [6, 34, 62, 90, 118, 146],
        [6, 30, 54, 78, 102, 126, 150],
        [6, 24, 50, 76, 102, 128, 154],
        [6, 28, 54, 80, 106, 132, 158],
        [6, 32, 58, 84, 110, 136, 162],
        [6, 26, 54, 82, 110, 138, 166],
        [6, 30, 58, 86, 114, 142, 170]
      ], B = 1335, k = 7973, E = 21522, p = {}, $ = function(d) {
        for (var l = 0; d != 0; )
          l += 1, d >>>= 1;
        return l;
      };
      return p.getBCHTypeInfo = function(d) {
        for (var l = d << 10; $(l) - $(B) >= 0; )
          l ^= B << $(l) - $(B);
        return (d << 10 | l) ^ E;
      }, p.getBCHTypeNumber = function(d) {
        for (var l = d << 12; $(l) - $(k) >= 0; )
          l ^= k << $(l) - $(k);
        return d << 12 | l;
      }, p.getPatternPosition = function(d) {
        return M[d - 1];
      }, p.getMaskFunction = function(d) {
        switch (d) {
          case o.PATTERN000:
            return function(l, y) {
              return (l + y) % 2 == 0;
            };
          case o.PATTERN001:
            return function(l, y) {
              return l % 2 == 0;
            };
          case o.PATTERN010:
            return function(l, y) {
              return y % 3 == 0;
            };
          case o.PATTERN011:
            return function(l, y) {
              return (l + y) % 3 == 0;
            };
          case o.PATTERN100:
            return function(l, y) {
              return (Math.floor(l / 2) + Math.floor(y / 3)) % 2 == 0;
            };
          case o.PATTERN101:
            return function(l, y) {
              return l * y % 2 + l * y % 3 == 0;
            };
          case o.PATTERN110:
            return function(l, y) {
              return (l * y % 2 + l * y % 3) % 2 == 0;
            };
          case o.PATTERN111:
            return function(l, y) {
              return (l * y % 3 + (l + y) % 2) % 2 == 0;
            };
          default:
            throw "bad maskPattern:" + d;
        }
      }, p.getErrorCorrectPolynomial = function(d) {
        for (var l = T([1], 0), y = 0; y < d; y += 1)
          l = l.multiply(T([1, h.gexp(y)], 0));
        return l;
      }, p.getLengthInBits = function(d, l) {
        if (1 <= l && l < 10)
          switch (d) {
            case i.MODE_NUMBER:
              return 10;
            case i.MODE_ALPHA_NUM:
              return 9;
            case i.MODE_8BIT_BYTE:
              return 8;
            case i.MODE_KANJI:
              return 8;
            default:
              throw "mode:" + d;
          }
        else if (l < 27)
          switch (d) {
            case i.MODE_NUMBER:
              return 12;
            case i.MODE_ALPHA_NUM:
              return 11;
            case i.MODE_8BIT_BYTE:
              return 16;
            case i.MODE_KANJI:
              return 10;
            default:
              throw "mode:" + d;
          }
        else if (l < 41)
          switch (d) {
            case i.MODE_NUMBER:
              return 14;
            case i.MODE_ALPHA_NUM:
              return 13;
            case i.MODE_8BIT_BYTE:
              return 16;
            case i.MODE_KANJI:
              return 12;
            default:
              throw "mode:" + d;
          }
        else
          throw "type:" + l;
      }, p.getLostPoint = function(d) {
        for (var l = d.getModuleCount(), y = 0, v = 0; v < l; v += 1)
          for (var w = 0; w < l; w += 1) {
            for (var O = 0, N = d.isDark(v, w), R = -1; R <= 1; R += 1)
              if (!(v + R < 0 || l <= v + R))
                for (var q = -1; q <= 1; q += 1)
                  w + q < 0 || l <= w + q || R == 0 && q == 0 || N == d.isDark(v + R, w + q) && (O += 1);
            O > 5 && (y += 3 + O - 5);
          }
        for (var v = 0; v < l - 1; v += 1)
          for (var w = 0; w < l - 1; w += 1) {
            var K = 0;
            d.isDark(v, w) && (K += 1), d.isDark(v + 1, w) && (K += 1), d.isDark(v, w + 1) && (K += 1), d.isDark(v + 1, w + 1) && (K += 1), (K == 0 || K == 4) && (y += 3);
          }
        for (var v = 0; v < l; v += 1)
          for (var w = 0; w < l - 6; w += 1)
            d.isDark(v, w) && !d.isDark(v, w + 1) && d.isDark(v, w + 2) && d.isDark(v, w + 3) && d.isDark(v, w + 4) && !d.isDark(v, w + 5) && d.isDark(v, w + 6) && (y += 40);
        for (var w = 0; w < l; w += 1)
          for (var v = 0; v < l - 6; v += 1)
            d.isDark(v, w) && !d.isDark(v + 1, w) && d.isDark(v + 2, w) && d.isDark(v + 3, w) && d.isDark(v + 4, w) && !d.isDark(v + 5, w) && d.isDark(v + 6, w) && (y += 40);
        for (var J = 0, w = 0; w < l; w += 1)
          for (var v = 0; v < l; v += 1)
            d.isDark(v, w) && (J += 1);
        var tt = Math.abs(100 * J / l / l - 50) / 5;
        return y += tt * 10, y;
      }, p;
    }(), h = function() {
      for (var M = new Array(256), B = new Array(256), k = 0; k < 8; k += 1)
        M[k] = 1 << k;
      for (var k = 8; k < 256; k += 1)
        M[k] = M[k - 4] ^ M[k - 5] ^ M[k - 6] ^ M[k - 8];
      for (var k = 0; k < 255; k += 1)
        B[M[k]] = k;
      var E = {};
      return E.glog = function(p) {
        if (p < 1)
          throw "glog(" + p + ")";
        return B[p];
      }, E.gexp = function(p) {
        for (; p < 0; )
          p += 255;
        for (; p >= 256; )
          p -= 255;
        return M[p];
      }, E;
    }();
    function T(M, B) {
      if (typeof M.length > "u")
        throw M.length + "/" + B;
      var k = function() {
        for (var p = 0; p < M.length && M[p] == 0; )
          p += 1;
        for (var $ = new Array(M.length - p + B), d = 0; d < M.length - p; d += 1)
          $[d] = M[d + p];
        return $;
      }(), E = {};
      return E.getAt = function(p) {
        return k[p];
      }, E.getLength = function() {
        return k.length;
      }, E.multiply = function(p) {
        for (var $ = new Array(E.getLength() + p.getLength() - 1), d = 0; d < E.getLength(); d += 1)
          for (var l = 0; l < p.getLength(); l += 1)
            $[d + l] ^= h.gexp(h.glog(E.getAt(d)) + h.glog(p.getAt(l)));
        return T($, 0);
      }, E.mod = function(p) {
        if (E.getLength() - p.getLength() < 0)
          return E;
        for (var $ = h.glog(E.getAt(0)) - h.glog(p.getAt(0)), d = new Array(E.getLength()), l = 0; l < E.getLength(); l += 1)
          d[l] = E.getAt(l);
        for (var l = 0; l < p.getLength(); l += 1)
          d[l] ^= h.gexp(h.glog(p.getAt(l)) + $);
        return T(d, 0).mod(p);
      }, E;
    }
    var A = function() {
      var M = [
        // L
        // M
        // Q
        // H
        // 1
        [1, 26, 19],
        [1, 26, 16],
        [1, 26, 13],
        [1, 26, 9],
        // 2
        [1, 44, 34],
        [1, 44, 28],
        [1, 44, 22],
        [1, 44, 16],
        // 3
        [1, 70, 55],
        [1, 70, 44],
        [2, 35, 17],
        [2, 35, 13],
        // 4
        [1, 100, 80],
        [2, 50, 32],
        [2, 50, 24],
        [4, 25, 9],
        // 5
        [1, 134, 108],
        [2, 67, 43],
        [2, 33, 15, 2, 34, 16],
        [2, 33, 11, 2, 34, 12],
        // 6
        [2, 86, 68],
        [4, 43, 27],
        [4, 43, 19],
        [4, 43, 15],
        // 7
        [2, 98, 78],
        [4, 49, 31],
        [2, 32, 14, 4, 33, 15],
        [4, 39, 13, 1, 40, 14],
        // 8
        [2, 121, 97],
        [2, 60, 38, 2, 61, 39],
        [4, 40, 18, 2, 41, 19],
        [4, 40, 14, 2, 41, 15],
        // 9
        [2, 146, 116],
        [3, 58, 36, 2, 59, 37],
        [4, 36, 16, 4, 37, 17],
        [4, 36, 12, 4, 37, 13],
        // 10
        [2, 86, 68, 2, 87, 69],
        [4, 69, 43, 1, 70, 44],
        [6, 43, 19, 2, 44, 20],
        [6, 43, 15, 2, 44, 16],
        // 11
        [4, 101, 81],
        [1, 80, 50, 4, 81, 51],
        [4, 50, 22, 4, 51, 23],
        [3, 36, 12, 8, 37, 13],
        // 12
        [2, 116, 92, 2, 117, 93],
        [6, 58, 36, 2, 59, 37],
        [4, 46, 20, 6, 47, 21],
        [7, 42, 14, 4, 43, 15],
        // 13
        [4, 133, 107],
        [8, 59, 37, 1, 60, 38],
        [8, 44, 20, 4, 45, 21],
        [12, 33, 11, 4, 34, 12],
        // 14
        [3, 145, 115, 1, 146, 116],
        [4, 64, 40, 5, 65, 41],
        [11, 36, 16, 5, 37, 17],
        [11, 36, 12, 5, 37, 13],
        // 15
        [5, 109, 87, 1, 110, 88],
        [5, 65, 41, 5, 66, 42],
        [5, 54, 24, 7, 55, 25],
        [11, 36, 12, 7, 37, 13],
        // 16
        [5, 122, 98, 1, 123, 99],
        [7, 73, 45, 3, 74, 46],
        [15, 43, 19, 2, 44, 20],
        [3, 45, 15, 13, 46, 16],
        // 17
        [1, 135, 107, 5, 136, 108],
        [10, 74, 46, 1, 75, 47],
        [1, 50, 22, 15, 51, 23],
        [2, 42, 14, 17, 43, 15],
        // 18
        [5, 150, 120, 1, 151, 121],
        [9, 69, 43, 4, 70, 44],
        [17, 50, 22, 1, 51, 23],
        [2, 42, 14, 19, 43, 15],
        // 19
        [3, 141, 113, 4, 142, 114],
        [3, 70, 44, 11, 71, 45],
        [17, 47, 21, 4, 48, 22],
        [9, 39, 13, 16, 40, 14],
        // 20
        [3, 135, 107, 5, 136, 108],
        [3, 67, 41, 13, 68, 42],
        [15, 54, 24, 5, 55, 25],
        [15, 43, 15, 10, 44, 16],
        // 21
        [4, 144, 116, 4, 145, 117],
        [17, 68, 42],
        [17, 50, 22, 6, 51, 23],
        [19, 46, 16, 6, 47, 17],
        // 22
        [2, 139, 111, 7, 140, 112],
        [17, 74, 46],
        [7, 54, 24, 16, 55, 25],
        [34, 37, 13],
        // 23
        [4, 151, 121, 5, 152, 122],
        [4, 75, 47, 14, 76, 48],
        [11, 54, 24, 14, 55, 25],
        [16, 45, 15, 14, 46, 16],
        // 24
        [6, 147, 117, 4, 148, 118],
        [6, 73, 45, 14, 74, 46],
        [11, 54, 24, 16, 55, 25],
        [30, 46, 16, 2, 47, 17],
        // 25
        [8, 132, 106, 4, 133, 107],
        [8, 75, 47, 13, 76, 48],
        [7, 54, 24, 22, 55, 25],
        [22, 45, 15, 13, 46, 16],
        // 26
        [10, 142, 114, 2, 143, 115],
        [19, 74, 46, 4, 75, 47],
        [28, 50, 22, 6, 51, 23],
        [33, 46, 16, 4, 47, 17],
        // 27
        [8, 152, 122, 4, 153, 123],
        [22, 73, 45, 3, 74, 46],
        [8, 53, 23, 26, 54, 24],
        [12, 45, 15, 28, 46, 16],
        // 28
        [3, 147, 117, 10, 148, 118],
        [3, 73, 45, 23, 74, 46],
        [4, 54, 24, 31, 55, 25],
        [11, 45, 15, 31, 46, 16],
        // 29
        [7, 146, 116, 7, 147, 117],
        [21, 73, 45, 7, 74, 46],
        [1, 53, 23, 37, 54, 24],
        [19, 45, 15, 26, 46, 16],
        // 30
        [5, 145, 115, 10, 146, 116],
        [19, 75, 47, 10, 76, 48],
        [15, 54, 24, 25, 55, 25],
        [23, 45, 15, 25, 46, 16],
        // 31
        [13, 145, 115, 3, 146, 116],
        [2, 74, 46, 29, 75, 47],
        [42, 54, 24, 1, 55, 25],
        [23, 45, 15, 28, 46, 16],
        // 32
        [17, 145, 115],
        [10, 74, 46, 23, 75, 47],
        [10, 54, 24, 35, 55, 25],
        [19, 45, 15, 35, 46, 16],
        // 33
        [17, 145, 115, 1, 146, 116],
        [14, 74, 46, 21, 75, 47],
        [29, 54, 24, 19, 55, 25],
        [11, 45, 15, 46, 46, 16],
        // 34
        [13, 145, 115, 6, 146, 116],
        [14, 74, 46, 23, 75, 47],
        [44, 54, 24, 7, 55, 25],
        [59, 46, 16, 1, 47, 17],
        // 35
        [12, 151, 121, 7, 152, 122],
        [12, 75, 47, 26, 76, 48],
        [39, 54, 24, 14, 55, 25],
        [22, 45, 15, 41, 46, 16],
        // 36
        [6, 151, 121, 14, 152, 122],
        [6, 75, 47, 34, 76, 48],
        [46, 54, 24, 10, 55, 25],
        [2, 45, 15, 64, 46, 16],
        // 37
        [17, 152, 122, 4, 153, 123],
        [29, 74, 46, 14, 75, 47],
        [49, 54, 24, 10, 55, 25],
        [24, 45, 15, 46, 46, 16],
        // 38
        [4, 152, 122, 18, 153, 123],
        [13, 74, 46, 32, 75, 47],
        [48, 54, 24, 14, 55, 25],
        [42, 45, 15, 32, 46, 16],
        // 39
        [20, 147, 117, 4, 148, 118],
        [40, 75, 47, 7, 76, 48],
        [43, 54, 24, 22, 55, 25],
        [10, 45, 15, 67, 46, 16],
        // 40
        [19, 148, 118, 6, 149, 119],
        [18, 75, 47, 31, 76, 48],
        [34, 54, 24, 34, 55, 25],
        [20, 45, 15, 61, 46, 16]
      ], B = function(p, $) {
        var d = {};
        return d.totalCount = p, d.dataCount = $, d;
      }, k = {}, E = function(p, $) {
        switch ($) {
          case a.L:
            return M[(p - 1) * 4 + 0];
          case a.M:
            return M[(p - 1) * 4 + 1];
          case a.Q:
            return M[(p - 1) * 4 + 2];
          case a.H:
            return M[(p - 1) * 4 + 3];
          default:
            return;
        }
      };
      return k.getRSBlocks = function(p, $) {
        var d = E(p, $);
        if (typeof d > "u")
          throw "bad rs block @ typeNumber:" + p + "/errorCorrectionLevel:" + $;
        for (var l = d.length / 3, y = [], v = 0; v < l; v += 1)
          for (var w = d[v * 3 + 0], O = d[v * 3 + 1], N = d[v * 3 + 2], R = 0; R < w; R += 1)
            y.push(B(O, N));
        return y;
      }, k;
    }(), L = function() {
      var M = [], B = 0, k = {};
      return k.getBuffer = function() {
        return M;
      }, k.getAt = function(E) {
        var p = Math.floor(E / 8);
        return (M[p] >>> 7 - E % 8 & 1) == 1;
      }, k.put = function(E, p) {
        for (var $ = 0; $ < p; $ += 1)
          k.putBit((E >>> p - $ - 1 & 1) == 1);
      }, k.getLengthInBits = function() {
        return B;
      }, k.putBit = function(E) {
        var p = Math.floor(B / 8);
        M.length <= p && M.push(0), E && (M[p] |= 128 >>> B % 8), B += 1;
      }, k;
    }, F = function(M) {
      var B = i.MODE_NUMBER, k = M, E = {};
      E.getMode = function() {
        return B;
      }, E.getLength = function(d) {
        return k.length;
      }, E.write = function(d) {
        for (var l = k, y = 0; y + 2 < l.length; )
          d.put(p(l.substring(y, y + 3)), 10), y += 3;
        y < l.length && (l.length - y == 1 ? d.put(p(l.substring(y, y + 1)), 4) : l.length - y == 2 && d.put(p(l.substring(y, y + 2)), 7));
      };
      var p = function(d) {
        for (var l = 0, y = 0; y < d.length; y += 1)
          l = l * 10 + $(d.charAt(y));
        return l;
      }, $ = function(d) {
        if ("0" <= d && d <= "9")
          return d.charCodeAt(0) - 48;
        throw "illegal char :" + d;
      };
      return E;
    }, C = function(M) {
      var B = i.MODE_ALPHA_NUM, k = M, E = {};
      E.getMode = function() {
        return B;
      }, E.getLength = function($) {
        return k.length;
      }, E.write = function($) {
        for (var d = k, l = 0; l + 1 < d.length; )
          $.put(
            p(d.charAt(l)) * 45 + p(d.charAt(l + 1)),
            11
          ), l += 2;
        l < d.length && $.put(p(d.charAt(l)), 6);
      };
      var p = function($) {
        if ("0" <= $ && $ <= "9")
          return $.charCodeAt(0) - 48;
        if ("A" <= $ && $ <= "Z")
          return $.charCodeAt(0) - 65 + 10;
        switch ($) {
          case " ":
            return 36;
          case "$":
            return 37;
          case "%":
            return 38;
          case "*":
            return 39;
          case "+":
            return 40;
          case "-":
            return 41;
          case ".":
            return 42;
          case "/":
            return 43;
          case ":":
            return 44;
          default:
            throw "illegal char :" + $;
        }
      };
      return E;
    }, U = function(M) {
      var B = i.MODE_8BIT_BYTE, k = s.stringToBytes(M), E = {};
      return E.getMode = function() {
        return B;
      }, E.getLength = function(p) {
        return k.length;
      }, E.write = function(p) {
        for (var $ = 0; $ < k.length; $ += 1)
          p.put(k[$], 8);
      }, E;
    }, nt = function(M) {
      var B = i.MODE_KANJI, k = s.stringToBytesFuncs.SJIS;
      if (!k)
        throw "sjis not supported.";
      (function($, d) {
        var l = k($);
        if (l.length != 2 || (l[0] << 8 | l[1]) != d)
          throw "sjis not supported.";
      })("友", 38726);
      var E = k(M), p = {};
      return p.getMode = function() {
        return B;
      }, p.getLength = function($) {
        return ~~(E.length / 2);
      }, p.write = function($) {
        for (var d = E, l = 0; l + 1 < d.length; ) {
          var y = (255 & d[l]) << 8 | 255 & d[l + 1];
          if (33088 <= y && y <= 40956)
            y -= 33088;
          else if (57408 <= y && y <= 60351)
            y -= 49472;
          else
            throw "illegal char at " + (l + 1) + "/" + y;
          y = (y >>> 8 & 255) * 192 + (y & 255), $.put(y, 13), l += 2;
        }
        if (l < d.length)
          throw "illegal char at " + (l + 1);
      }, p;
    }, z = function() {
      var M = [], B = {};
      return B.writeByte = function(k) {
        M.push(k & 255);
      }, B.writeShort = function(k) {
        B.writeByte(k), B.writeByte(k >>> 8);
      }, B.writeBytes = function(k, E, p) {
        E = E || 0, p = p || k.length;
        for (var $ = 0; $ < p; $ += 1)
          B.writeByte(k[$ + E]);
      }, B.writeString = function(k) {
        for (var E = 0; E < k.length; E += 1)
          B.writeByte(k.charCodeAt(E));
      }, B.toByteArray = function() {
        return M;
      }, B.toString = function() {
        var k = "";
        k += "[";
        for (var E = 0; E < M.length; E += 1)
          E > 0 && (k += ","), k += M[E];
        return k += "]", k;
      }, B;
    }, at = function() {
      var M = 0, B = 0, k = 0, E = "", p = {}, $ = function(l) {
        E += String.fromCharCode(d(l & 63));
      }, d = function(l) {
        if (!(l < 0)) {
          if (l < 26)
            return 65 + l;
          if (l < 52)
            return 97 + (l - 26);
          if (l < 62)
            return 48 + (l - 52);
          if (l == 62)
            return 43;
          if (l == 63)
            return 47;
        }
        throw "n:" + l;
      };
      return p.writeByte = function(l) {
        for (M = M << 8 | l & 255, B += 8, k += 1; B >= 6; )
          $(M >>> B - 6), B -= 6;
      }, p.flush = function() {
        if (B > 0 && ($(M << 6 - B), M = 0, B = 0), k % 3 != 0)
          for (var l = 3 - k % 3, y = 0; y < l; y += 1)
            E += "=";
      }, p.toString = function() {
        return E;
      }, p;
    }, Es = function(M) {
      var B = M, k = 0, E = 0, p = 0, $ = {};
      $.read = function() {
        for (; p < 8; ) {
          if (k >= B.length) {
            if (p == 0)
              return -1;
            throw "unexpected end of file./" + p;
          }
          var l = B.charAt(k);
          if (k += 1, l == "=")
            return p = 0, -1;
          if (l.match(/^\s$/))
            continue;
          E = E << 6 | d(l.charCodeAt(0)), p += 6;
        }
        var y = E >>> p - 8 & 255;
        return p -= 8, y;
      };
      var d = function(l) {
        if (65 <= l && l <= 90)
          return l - 65;
        if (97 <= l && l <= 122)
          return l - 97 + 26;
        if (48 <= l && l <= 57)
          return l - 48 + 52;
        if (l == 43)
          return 62;
        if (l == 47)
          return 63;
        throw "c:" + l;
      };
      return $;
    }, As = function(M, B) {
      var k = M, E = B, p = new Array(M * B), $ = {};
      $.setPixel = function(v, w, O) {
        p[w * k + v] = O;
      }, $.write = function(v) {
        v.writeString("GIF87a"), v.writeShort(k), v.writeShort(E), v.writeByte(128), v.writeByte(0), v.writeByte(0), v.writeByte(0), v.writeByte(0), v.writeByte(0), v.writeByte(255), v.writeByte(255), v.writeByte(255), v.writeString(","), v.writeShort(0), v.writeShort(0), v.writeShort(k), v.writeShort(E), v.writeByte(0);
        var w = 2, O = l(w);
        v.writeByte(w);
        for (var N = 0; O.length - N > 255; )
          v.writeByte(255), v.writeBytes(O, N, 255), N += 255;
        v.writeByte(O.length - N), v.writeBytes(O, N, O.length - N), v.writeByte(0), v.writeString(";");
      };
      var d = function(v) {
        var w = v, O = 0, N = 0, R = {};
        return R.write = function(q, K) {
          if (q >>> K)
            throw "length over";
          for (; O + K >= 8; )
            w.writeByte(255 & (q << O | N)), K -= 8 - O, q >>>= 8 - O, N = 0, O = 0;
          N = q << O | N, O = O + K;
        }, R.flush = function() {
          O > 0 && w.writeByte(N);
        }, R;
      }, l = function(v) {
        for (var w = 1 << v, O = (1 << v) + 1, N = v + 1, R = y(), q = 0; q < w; q += 1)
          R.add(String.fromCharCode(q));
        R.add(String.fromCharCode(w)), R.add(String.fromCharCode(O));
        var K = z(), J = d(K);
        J.write(w, N);
        var tt = 0, et = String.fromCharCode(p[tt]);
        for (tt += 1; tt < p.length; ) {
          var gt = String.fromCharCode(p[tt]);
          tt += 1, R.contains(et + gt) ? et = et + gt : (J.write(R.indexOf(et), N), R.size() < 4095 && (R.size() == 1 << N && (N += 1), R.add(et + gt)), et = gt);
        }
        return J.write(R.indexOf(et), N), J.write(O, N), J.flush(), K.toByteArray();
      }, y = function() {
        var v = {}, w = 0, O = {};
        return O.add = function(N) {
          if (O.contains(N))
            throw "dup key:" + N;
          v[N] = w, w += 1;
        }, O.size = function() {
          return w;
        }, O.indexOf = function(N) {
          return v[N];
        }, O.contains = function(N) {
          return typeof v[N] < "u";
        }, O;
      };
      return $;
    }, Ss = function(M, B, k) {
      for (var E = As(M, B), p = 0; p < B; p += 1)
        for (var $ = 0; $ < M; $ += 1)
          E.setPixel($, p, k($, p));
      var d = z();
      E.write(d);
      for (var l = at(), y = d.toByteArray(), v = 0; v < y.length; v += 1)
        l.writeByte(y[v]);
      return l.flush(), "data:image/gif;base64," + l;
    };
    return s;
  }();
  (function() {
    e.stringToBytesFuncs["UTF-8"] = function(s) {
      function i(a) {
        for (var o = [], _ = 0; _ < a.length; _++) {
          var h = a.charCodeAt(_);
          h < 128 ? o.push(h) : h < 2048 ? o.push(
            192 | h >> 6,
            128 | h & 63
          ) : h < 55296 || h >= 57344 ? o.push(
            224 | h >> 12,
            128 | h >> 6 & 63,
            128 | h & 63
          ) : (_++, h = 65536 + ((h & 1023) << 10 | a.charCodeAt(_) & 1023), o.push(
            240 | h >> 18,
            128 | h >> 12 & 63,
            128 | h >> 6 & 63,
            128 | h & 63
          ));
        }
        return o;
      }
      return i(s);
    };
  })(), function(s) {
    r.exports = s();
  }(function() {
    return e;
  });
})(hs);
var ai = hs.exports;
const ri = /* @__PURE__ */ ni(ai), oi = "NSB:", li = (r) => `${oi}${r}`;
function ci(r) {
  const t = /^NSB:([A-Za-z0-9_-]{1,64})$/.exec((r ?? "").trim());
  return t ? t[1] : null;
}
function hi(r, t) {
  const e = r.filter((s) => s.status !== "archiviert");
  return e.find((s) => s.id === t) ?? e.find((s) => (s.alte_ids ?? []).includes(t)) ?? r.find((s) => s.id === t);
}
function di(r) {
  const t = ri(0, "M");
  return t.addData(r), t.make(), t.createSvgTag({ cellSize: 4, margin: 0, scalable: !0 });
}
const Et = (r) => r.replace(/[&<>"']/g, (t) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[t]);
function ui(r) {
  const t = r ?? "";
  if (!t.startsWith(Ct)) return Et(t || Ot);
  const e = Ee[t.slice(Ct.length)];
  return e ? `<svg viewBox="0 0 64 64" width="1em" height="1em">${e}</svg>` : Ot;
}
const re = 12;
function ds(r, t) {
  const e = [r.gruppe, r.einheit].filter(Boolean).map((i) => Et(i)).join(" · "), s = t.datum ? `<div class="d">${Et(n("label_date", t.lang, { d: (/* @__PURE__ */ new Date(t.datum + "T00:00:00")).toLocaleDateString(t.lang) }))}</div>` : "";
  return `<div class="lbl"><div class="qr">${di(li(r.id))}</div><div class="txt"><div class="sym">${ui(r.symbol)}</div><div class="nm">${Et(r.name)}</div>` + (e ? `<div class="gr">${e}</div>` : "") + s + '<div class="hint">Nachschub</div></div></div>';
}
const us = `
.lbl{display:flex;gap:4mm;align-items:center;box-sizing:border-box;overflow:hidden;font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;color:#000;background:#fff}
.qr{flex:none}.qr svg{display:block;width:100%;height:100%}
.txt{min-width:0}.sym{line-height:1}.sym svg{display:inline-block;vertical-align:-.12em}
.nm{font-weight:800;line-height:1.15;overflow-wrap:anywhere}.gr,.d{color:#444}.hint{color:#999}
.a4 .lbl{height:42mm;padding:3mm;border:.2mm dashed #bbb;border-radius:3mm}.a4 .qr{width:32mm;height:32mm}
.a4 .sym{font-size:20pt}.a4 .nm{font-size:13pt;margin-top:1.5mm}.a4 .gr,.a4 .d{font-size:9pt;margin-top:1mm}.a4 .hint{font-size:7pt;margin-top:2mm}
.small .lbl{width:50mm;height:25mm;padding:2mm;gap:2mm}.small .qr{width:21mm;height:21mm}
.small .sym{display:none}.small .nm{font-size:9pt}.small .gr,.small .d{font-size:7pt;margin-top:.8mm}.small .hint{display:none}
`;
function pi(r, t) {
  const e = ds(r, t), s = Math.max(1, Math.min(t.format === "a4" ? re : 50, Math.round(t.count))), i = t.format === "a4" ? "@page{size:A4;margin:12mm 10mm}.a4{display:grid;grid-template-columns:repeat(2,1fr);gap:3mm 4mm}" : "@page{size:50mm 25mm;margin:0}.small .lbl{break-after:page}";
  return `<!doctype html><html><head><meta charset="utf-8"><title>${Et(r.name)}</title><style>html,body{margin:0;background:#fff}${us}${i}</style></head><body><div class="${t.format}">${e.repeat(s)}</div></body></html>`;
}
function fi(r) {
  const t = document.createElement("iframe");
  t.setAttribute("aria-hidden", "true"), t.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden", t.onload = () => {
    const e = t.contentWindow;
    try {
      e.focus(), e.print();
    } catch {
      const s = URL.createObjectURL(new Blob([r], { type: "text/html" }));
      window.open(s, "_blank"), setTimeout(() => URL.revokeObjectURL(s), 6e4);
    }
    setTimeout(() => t.remove(), 6e4);
  }, t.srcdoc = r, document.body.appendChild(t);
}
const st = G`
  :host {
    display: block;
    font-family: Inter, system-ui, sans-serif;
    /* follows the Home Assistant theme (light/dark); fallbacks = own light look */
    --n-surface: var(--card-background-color, var(--ha-card-background, #fff));
    --n-text: var(--primary-text-color, #1a1f1c);
    --n-muted: var(--secondary-text-color, #4a5650);
    --n-line: var(--outline-color, var(--divider-color, #c9d1cc));
    --n-border: var(--divider-color, #e3e8e4);
    --n-bg: var(--secondary-background-color, #f3f5f2);
    --n-green: #1f8a4c;
    --n-dark: #14532d;
    --n-red: #c62828;
    --n-yellow: #b7791f;
    --n-green-bg: color-mix(in srgb, var(--n-green) 14%, var(--n-surface));
    --n-red-bg: color-mix(in srgb, var(--n-red) 13%, var(--n-surface));
    --n-yellow-bg: color-mix(in srgb, #f2c12e 30%, var(--n-surface));
    /* text on the tinted backgrounds: readable on light and dark themes */
    --n-accent-text: color-mix(in srgb, var(--n-green) 65%, var(--n-text));
    --n-red-text: color-mix(in srgb, var(--n-red) 75%, var(--n-text));
    --n-yellow-text: color-mix(in srgb, #8a5a00 70%, var(--n-text));
    --n-lime-bg: color-mix(in srgb, #8bc34a 24%, var(--n-surface));
    /* strong inverse surfaces (selected chip, undo bar, toast) */
    --n-inverse: var(--n-text);
    --n-on-inverse: var(--n-surface);
    color: var(--n-text);
  }
  button {
    font-family: inherit;
    color: inherit;
    cursor: pointer;
  }
  .banner {
    background: var(--n-red-bg);
    color: var(--n-red-text);
    padding: 10px 16px;
    border-radius: 12px;
    font-weight: 600;
    margin: 8px 0;
  }
  .error {
    background: var(--n-yellow-bg);
    color: var(--n-yellow-text);
    padding: 8px 14px;
    border-radius: 12px;
    margin: 8px 0;
  }
  .chip {
    border: 1px solid var(--n-line);
    height: 44px;
    border-radius: 22px;
    padding: 0 18px;
    background: var(--n-surface);
    color: var(--n-text);
    font-size: 15px;
    font-weight: 600;
  }
  .chip.active {
    background: var(--n-inverse);
    color: var(--n-on-inverse);
    border-color: var(--n-inverse);
  }
  .undo-bar {
    position: sticky;
    bottom: 8px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    background: var(--n-inverse);
    color: var(--n-on-inverse);
    border-radius: 14px;
    padding: 12px 16px;
    font-size: 16px;
    font-weight: 600;
  }
  .undo-bar button {
    background: #f2c12e;
    color: var(--n-text);
    border: 0;
    border-radius: 10px;
    padding: 10px 18px;
    font-weight: 700;
    font-size: 16px;
  }
`;
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ps = "important", gi = " !" + ps, oe = ye(class extends ls {
  constructor(r) {
    var t;
    if (super(r), r.type !== os.ATTRIBUTE || r.name !== "style" || ((t = r.strings) == null ? void 0 : t.length) > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
  }
  render(r) {
    return Object.keys(r).reduce((t, e) => {
      const s = r[e];
      return s == null ? t : t + `${e = e.includes("-") ? e : e.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${s};`;
    }, "");
  }
  update(r, [t]) {
    const { style: e } = r.element;
    if (this.ft === void 0) return this.ft = new Set(Object.keys(t)), this.render(t);
    for (const s of this.ft) t[s] == null && (this.ft.delete(s), s.includes("-") ? e.removeProperty(s) : e[s] = null);
    for (const s in t) {
      const i = t[s];
      if (i != null) {
        this.ft.add(s);
        const a = typeof i == "string" && i.endsWith(gi);
        s.includes("-") || a ? e.setProperty(s, a ? i.slice(0, -11) : i, a ? ps : "") : e[s] = i;
      }
    }
    return lt;
  }
}), Ze = ["#F6E3DC", "#F4E1E3", "#FAF0CF", "#E3ECF6", "#EAE4F4", "#F0EBDD", "#E1F0E5", "#F3E6D8"];
function fs(r) {
  let t = 0;
  for (const e of r) t = t * 31 + e.charCodeAt(0) >>> 0;
  return Ze[t % Ze.length];
}
const Rt = class Rt extends V {
  constructor() {
    super(), this.value = 0, this.min = 0, this.max = 999, this.big = !1, this.compact = !1;
  }
  _set(t) {
    const e = Math.max(this.min, Math.min(this.max, t));
    e !== this.value && this.dispatchEvent(new CustomEvent("change", { detail: e, bubbles: !0, composed: !0 }));
  }
  render() {
    return c`<div class="st ${this.big ? "big" : ""} ${this.compact ? "compact" : ""}">
      <button data-minus aria-label="−" ?disabled=${this.value <= this.min} @click=${() => this._set(this.value - 1)}>−</button>
      <span class="val">${this.value}</span>
      <button data-plus class="plus" aria-label="+" ?disabled=${this.value >= this.max} @click=${() => this._set(this.value + 1)}>+</button>
    </div>`;
  }
};
Rt.properties = {
  value: { type: Number },
  min: { type: Number },
  max: { type: Number },
  big: { type: Boolean },
  compact: { type: Boolean }
}, Rt.styles = G`
    .st {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    button {
      width: 44px;
      height: 44px;
      border-radius: 22px;
      border: 1.5px solid var(--n-line);
      background: var(--n-surface);
      font-size: 22px;
      font-weight: 700;
      color: var(--n-text);
      cursor: pointer;
      padding: 0;
    }
    button.plus {
      background: var(--n-dark);
      border-color: var(--n-dark);
      color: #fff;
    }
    button[disabled] {
      opacity: 0.35;
    }
    .val {
      min-width: 36px;
      text-align: center;
      font-size: 22px;
      font-weight: 700;
    }
    .compact {
      gap: 6px;
    }
    .compact button {
      width: 44px;
      height: 44px;
      font-size: 20px;
    }
    .compact .val {
      min-width: 24px;
      font-size: 20px;
    }
    .big button {
      width: 48px;
      height: 48px;
    }
    .big .val {
      font-size: 28px;
      min-width: 56px;
    }
  `;
let le = Rt;
customElements.define("nachschub-stepper", le);
const Te = class Te extends V {
  close() {
    this.dispatchEvent(new CustomEvent("close", { bubbles: !0, composed: !0 }));
  }
  render() {
    return c`<div class="backdrop" @click=${(t) => t.target === t.currentTarget && this.close()}>
      <div class="sheet"><slot></slot></div>
    </div>`;
  }
};
Te.styles = G`
    .backdrop {
      position: fixed;
      inset: 0;
      background: #1a1f1c99;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 100;
    }
    .sheet {
      background: var(--n-surface);
      border-radius: 24px;
      width: min(92vw, 520px);
      max-height: 90vh;
      overflow: auto;
      box-sizing: border-box;
    }
    @media (max-width: 600px) {
      .backdrop {
        align-items: flex-end;
      }
      .sheet {
        width: 100%;
        border-radius: 24px 24px 0 0;
      }
    }
  `;
let ce = Te;
customElements.define("nachschub-sheet", ce);
function Z(r, t, e = 44) {
  const s = t ? { width: `${e}px`, height: `${e}px`, backgroundImage: `url(${t})` } : { width: `${e}px`, height: `${e}px`, background: fs(r.name), fontSize: `${Math.round(e * 0.6)}px` };
  return c`<div class="thumb ${t ? "photo" : ""}" style=${oe(s)}>${t ? x : pt(r.symbol)}</div>`;
}
const it = G`
  .thumb {
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex: none;
    background-size: cover;
    background-position: center;
  }
  .btn {
    border: 1.5px solid var(--n-line);
    background: var(--n-surface);
    color: var(--n-text);
    border-radius: 14px;
    padding: 14px 18px;
    font-size: 16px;
    font-weight: 700;
    font-family: inherit;
    cursor: pointer;
  }
  .btn.primary {
    background: var(--n-dark);
    border-color: var(--n-dark);
    color: #fff;
  }
  .btn.danger {
    color: var(--n-red-text);
  }
  .btn[disabled] {
    opacity: 0.4;
    cursor: default;
  }
  .chipx {
    border: 1.5px solid var(--n-line);
    border-radius: 20px;
    height: 44px;
    padding: 0 16px;
    background: var(--n-surface);
    color: var(--n-text);
    font-size: 15px;
    font-weight: 600;
    font-family: inherit;
    cursor: pointer;
  }
  .chipx.on {
    background: var(--n-inverse);
    border-color: var(--n-inverse);
    color: var(--n-on-inverse);
  }
  .row-actions {
    display: flex;
    gap: 10px;
  }
  .row-actions .btn {
    flex: 1;
    min-width: 0;
  }
  .row-actions .btn.primary {
    flex: 1.6;
  }
  .row-actions input.field {
    flex: 1;
    width: auto;
    min-width: 0;
  }
  .row-actions .btn[data-add-shop] {
    flex: none;
  }
  input.field {
    width: 100%;
    box-sizing: border-box;
    font-size: 18px;
    padding: 12px;
    border: 1.5px solid var(--n-line);
    border-radius: 12px;
    font-family: inherit;
    background: var(--n-surface);
    color: var(--n-text);
  }
`, gs = [
  ...Object.keys(Ee).map((r) => Ct + r),
  "📦",
  "🥫",
  "🍝",
  "🍚",
  "🥛",
  "🧀",
  "🥚",
  "🍞",
  "🍎",
  "🥕",
  "🍅",
  "🧅",
  "🧂",
  "🫒",
  "☕",
  "🍫",
  "🥜",
  "🌽",
  "🐟",
  "🥩",
  "🥤",
  "🍺",
  "🍷",
  "🧴",
  "🧻",
  "🧼"
], Ht = class Ht extends V {
  constructor() {
    super(), this.options = [], this.value = "", this.placeholder = "", this.addLabel = "+", this.allowNone = !1, this.symbols = !1, this._text = "";
  }
  _set(t) {
    this.value = t, this.dispatchEvent(new CustomEvent("change", { detail: t, bubbles: !0, composed: !0 }));
  }
  _pick(t) {
    this._set(this.value === t && this.allowNone ? "" : t);
  }
  _add() {
    const t = this._text.trim();
    t && (this._text = "", this._set(t));
  }
  render() {
    const t = [.../* @__PURE__ */ new Set([...this.options ?? [], ...this.value ? [this.value] : []])];
    return c`<div class="pick">
      <div class="chips-wrap">
        ${t.map((e) => c`<button class="chipx ${this.symbols ? "sym" : ""} ${e === this.value ? "on" : ""}"
          data-opt=${e} @click=${() => this._pick(e)}>${this.symbols ? pt(e) : e}</button>`)}
      </div>
      <div class="row-actions">
        <input class="field" data-new .value=${this._text} placeholder=${this.placeholder}
          @input=${(e) => this._text = e.target.value}
          @keydown=${(e) => e.key === "Enter" && this._add()} />
        <button class="btn" data-add @click=${() => this._add()}>${this.addLabel}</button>
      </div>
    </div>`;
  }
};
Ht.properties = {
  options: { attribute: !1 },
  value: {},
  placeholder: {},
  addLabel: {},
  allowNone: { type: Boolean },
  symbols: { type: Boolean },
  _text: { state: !0 }
}, Ht.styles = [
  it,
  G`
      :host {
        display: block;
        min-width: 0;
      }
      .pick {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 10px;
        min-width: 0;
      }
      .chips-wrap {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .chipx.sym {
        font-size: 22px;
        padding: 0 10px;
        min-width: 44px;
      }
      .row-actions .btn {
        flex: none;
      }
    `
];
let he = Ht;
customElements.define("nachschub-picker", he);
const Ft = class Ft extends V {
  constructor() {
    super(), this._init = !1, this._mode = "", this._n = 0, this._stock = 0, this._text = "", this._sym = "", this._sel = [], this._perish = !1, this._newShop = "", this._busy = !1, this._err = "", this._date = "", this.groups = [], this.shops = [], this.items = [], this._mergeTo = "", this._more = !1, this._shield = !0;
  }
  connectedCallback() {
    super.connectedCallback(), this._shield = !0, setTimeout(() => this._shield = !1, 400);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._flushStock();
  }
  /** "Bestand setzen" applies itself shortly after the last tap. */
  _setStockSoon(t) {
    this._stock = t, clearTimeout(this._flushTimer), this._flushTimer = setTimeout(() => this._flushStock(), 700);
  }
  _flushStock() {
    this._flushTimer !== void 0 && (clearTimeout(this._flushTimer), this._flushTimer = void 0, this._stock !== this.item.bestand && this._guard(() => this.api.setStock(this.item.id, this._stock)));
  }
  willUpdate() {
    !this._init && this.item && (this._init = !0, this._stock = this.item.bestand);
  }
  _close() {
    this._flushStock(), this.dispatchEvent(new CustomEvent("close", { bubbles: !0, composed: !0 }));
  }
  _open(t) {
    const e = this.item;
    this._mode = t, this._err = "", this._n = t === "target" ? e.soll : t === "threshold" ? e.schwelle : t === "pack" ? e.gebinde : t === "add_stock" || t === "label" ? 1 : e.haltbarkeit_tage ?? 7, this._date = t === "add_stock" && e.haltbarkeit_tage ? Nt(ae(/* @__PURE__ */ new Date(), e.haltbarkeit_tage)) : "", this._text = t === "group" ? e.gruppe ?? "" : t === "merge" ? "" : t === "unit" ? e.einheit ?? "" : e.name, t === "label" && (this._fmt = "small", this._withDate = !W(e) || e.gruppe === "Tiefkühl", this._date = Nt(/* @__PURE__ */ new Date())), this._mergeTo = "", this._sym = e.symbol, this._sel = [...e.laeden], this._perish = e.verderblich, this._newShop = "";
  }
  async _guard(t) {
    this._busy = !0;
    try {
      return await t(), !0;
    } catch (e) {
      return this._err = e instanceof Error ? e.message : String(e), !1;
    } finally {
      this._busy = !1;
    }
  }
  async _doClose(t) {
    this._busy || await this._guard(t) && this._close();
  }
  _valid() {
    return this._mode === "target" || this._mode === "pack" || this._mode === "add_stock" || this._mode === "label" ? this._n >= 1 : this._mode === "name_symbol" ? this._text.trim() !== "" : this._mode === "merge" ? this._mergeTo !== "" : !0;
  }
  _save() {
    if (!this._valid()) return;
    const t = this.item.id, e = {
      target: () => this.api.updateItem(t, { soll: this._n }),
      threshold: () => this.api.updateItem(t, { schwelle: this._n }),
      pack: () => this.api.updateItem(t, { gebinde: this._n }),
      merge: () => this.api.mergeItem(t, this._mergeTo),
      group: () => this.api.updateItem(t, { gruppe: this._text.trim() }),
      name_symbol: () => this.api.updateItem(t, { name: this._text.trim(), symbol: this._sym.trim() || this.item.symbol }),
      stores: () => this.api.updateItem(t, { laeden: this._sel }),
      add_stock: () => this.api.restock(t, this.item.bestand + this._n, this._date || void 0),
      unit: () => this.api.updateItem(t, { einheit: this._text.trim() || null }),
      label: async () => fi(pi(this.item, this._labelOpts())),
      shelf_life: () => this.api.updateItem(t, { verderblich: this._perish, haltbarkeit_tage: this._perish ? this._n : null })
    };
    return this._doClose(e[this._mode]);
  }
  _labelOpts() {
    return { format: this._fmt, count: this._n, datum: this._withDate ? this._date : void 0, lang: this.lang };
  }
  _labelBody() {
    const t = this.lang, e = this._fmt === "a4" ? re : 50;
    return c`<div class="labelbody">
      <div class="chips-wrap">
        ${["small", "a4"].map((s) => c`<button class="chipx ${this._fmt === s ? "on" : ""}" data-label-fmt=${s}
          @click=${() => {
      this._fmt = s, this._n = Math.min(this._n, s === "a4" ? re : 50);
    }}>${n(s === "a4" ? "label_a4" : "label_small", t)}</button>`)}
      </div>
      <div class="mrow"><span>${n("label_count", t)}</span>
        <nachschub-stepper data-label-n .value=${this._n} .min=${1} .max=${e}
          @change=${(s) => this._n = Math.min(e, s.detail)}></nachschub-stepper></div>
      <div class="mrow"><label class="dl inline"><input type="checkbox" data-label-date-on .checked=${this._withDate}
          @change=${(s) => this._withDate = s.target.checked} /> ${n("label_with_date", t)}</label>
        ${this._withDate ? c`<input class="field" type="date" data-label-date .value=${this._date}
              @input=${(s) => this._date = s.target.value} />` : x}</div>
      <div class="preview ${this._fmt}" data-label-preview>
        ${Ys(`<style>${us}</style>` + ds(this.item, this._labelOpts()))}</div>
      <div class="sub">${n("label_sub", t)}</div>
    </div>`;
  }
  async _setStatus(t) {
    const e = this.item.status;
    await this._guard(() => this.api.updateItem(this.item.id, { status: t })) && (this.dispatchEvent(
      new CustomEvent("status-changed", {
        bubbles: !0,
        composed: !0,
        detail: { itemId: this.item.id, name: this.item.name, previous: e }
      })
    ), this._close());
  }
  async _pickPhoto(t) {
    var s;
    const e = (s = t.target.files) == null ? void 0 : s[0];
    e && await this._guard(async () => this.api.setPhoto(this.item.id, await rs(e)));
  }
  _toggleShop(t) {
    this._sel = this._sel.includes(t) ? this._sel.filter((e) => e !== t) : [...this._sel, t];
  }
  _addShop() {
    const t = this._newShop.trim();
    t && (this._sel.includes(t) || (this._sel = [...this._sel, t]), this._newShop = "");
  }
  _sub() {
    const t = this.item, e = this.lang, s = [
      W(t) ? n("stock_of", e, { a: t.bestand, b: `${t.soll}${Bt(t)}` }) : `${n("stock_now", e)} ${t.bestand}${Bt(t)} · ${n("stock_only", e)}`
    ], i = Se(t.mhd, e);
    return t.mhd && s.push(n("mhd_short", e, { x: i ? i.text : t.mhd })), t.laeden.length && s.push(t.laeden.join(", ")), s.join(" · ");
  }
  _editor() {
    const t = this.lang, e = this._mode, s = e === "target" || e === "threshold" || e === "pack" ? c`<nachschub-stepper big .value=${this._n} .min=${e === "threshold" ? 0 : 1}
            @change=${(i) => this._n = i.detail}></nachschub-stepper>
            ${e === "pack" ? c`<div class="sub">${n("pack_hint", t)}</div>` : x}` : e === "group" ? c`<nachschub-picker data-group .allowNone=${!0} .options=${this.groups} .value=${this._text}
                .placeholder=${n("new_group", t)} .addLabel=${n("add", t)}
                @change=${(i) => this._text = i.detail}></nachschub-picker>` : e === "name_symbol" ? c`<div class="ns"><input class="field" data-field="name" .value=${this._text} placeholder=${n("name", t)}
                  @input=${(i) => this._text = i.target.value} />
                <nachschub-picker data-symbol .symbols=${!0} .options=${gs} .value=${this._sym}
                  .placeholder=${n("new_symbol", t)} .addLabel=${n("add", t)}
                  @change=${(i) => this._sym = i.detail || this.item.symbol}></nachschub-picker>
                <label class="btn photo-btn">${n("photo", t)}
                  <input type="file" accept="image/*" capture="environment" hidden data-photo
                    @change=${(i) => this._pickPhoto(i)} /></label>
                ${this.photo ? c`<button class="btn" data-remove-photo @click=${() => this._guard(() => this.api.setPhoto(this.item.id, ""))}>${n("remove_photo", t)}</button>` : x}</div>` : e === "merge" ? this._mergeBody() : e === "label" ? this._labelBody() : e === "unit" ? c`<nachschub-picker data-unit .allowNone=${!0} .options=${[.../* @__PURE__ */ new Set([...cs, ...this.item.einheit ? [this.item.einheit] : []])]}
                    .value=${this._text} .placeholder=${n("unit", t)} .addLabel=${n("add", t)}
                    @change=${(i) => this._text = i.detail}></nachschub-picker>
                  <div class="sub">${n("unit_hint", t)}</div>` : e === "add_stock" ? c`<div class="addstock"><nachschub-stepper big data-add-n .value=${this._n} .min=${1}
                    @change=${(i) => this._n = i.detail}></nachschub-stepper>
                  <label class="dl">${n("mhd_optional", t)}
                    <input class="field" type="date" data-add-mhd .value=${this._date}
                      @input=${(i) => this._date = i.target.value} /></label>
                  <div class="sub">${n("add_stock_sub", t)}</div></div>` : e === "stores" ? c`<div class="chips-wrap">
                    ${[.../* @__PURE__ */ new Set([...this.shops, ...this._sel])].map(
      (i) => c`<button class="chipx ${this._sel.includes(i) ? "on" : ""}" data-shop=${i}
                        @click=${() => this._toggleShop(i)}>${i}</button>`
    )}
                  </div>
                  <div class="row-actions">
                    <input class="field" data-new-shop .value=${this._newShop} placeholder=${n("new_shop", t)}
                      @input=${(i) => this._newShop = i.target.value} />
                    <button class="btn" data-add-shop @click=${() => this._addShop()}>${n("add", t)}</button>
                  </div>
                  <div class="sub">${n("stores_hint", t)}</div>` : c`<div class="sl"><button class="chipx ${this._perish ? "on" : ""}" data-perish
                    @click=${() => this._perish = !this._perish}>${n("perishable", t)}</button>
                  ${this._perish ? c`<div class="mrow"><span>${n("days_n", t, { n: "" }).trim()}</span>
                        <nachschub-stepper big .value=${this._n} .min=${1}
                          @change=${(i) => this._n = i.detail}></nachschub-stepper></div>` : x}</div>`;
    return c`<div class="editor">
      <div class="etitle">${n(e, t)}</div>
      ${s}
      <div class="err">${this._err}</div>
      <div class="row-actions">
        <button class="btn" data-cancel @click=${() => this._mode = ""}>${n("cancel", t)}</button>
        <button class="btn primary" data-save ?disabled=${!this._valid() || this._busy}
          @click=${() => this._save()}>${e === "add_stock" ? n("add_stock_btn", t, { n: this._n }) : n(e === "label" ? "label_print" : "save", t)}</button>
      </div>
    </div>`;
  }
  _mergeBody() {
    const t = this.lang, e = this._text.trim().toLowerCase(), s = (this.items ?? []).filter(
      (a) => a.id !== this.item.id && a.status !== "archiviert" && a.name.toLowerCase().includes(e)
    ), i = (this.items ?? []).find((a) => a.id === this._mergeTo);
    return c`<div class="mergebody"><div class="sub">${n("merge_title", t)}</div>
      <input class="field" data-merge-filter .value=${this._text} placeholder=${n("merge_filter", t)}
        @input=${(a) => this._text = a.target.value} />
      <div class="cands">
        ${s.map((a) => c`<button class="chipx ${a.id === this._mergeTo ? "on" : ""}" data-merge-target=${a.id}
          @click=${() => this._mergeTo = a.id}>${pt(a.symbol)} ${a.name}</button>`)}
      </div>
      ${i ? c`<div class="sub" data-merge-summary>${n("merge_sum", t, {
      a: this.item.name,
      b: i.name,
      s: this.item.bestand + i.bestand
    })}</div>` : x}</div>`;
  }
  /** Read-only list of batches ("2 × Mi 23.12. · 1 × So 27.12."); dates change in the MHD card. */
  _batches(t) {
    if ((t.chargen ?? []).filter((a) => a.mhd).length === 0) return x;
    const s = this.lang, i = (t.chargen ?? []).map((a) => `${a.menge} × ${a.mhd ? vt(Ae(a.mhd), s) : n("no_date", s)}`).join(" · ");
    return c`<div class="mrow" data-batches><span class="ttl">${n("batches", s)}</span><span class="val">${i}</span></div>`;
  }
  _row(t, e, s) {
    return c`<button class="mrow link" data-action=${t} @click=${() => this._open(t)}>
      <span class="ttl">${e}</span><span class="val">${s} ›</span></button>`;
  }
  render() {
    const t = this.lang, e = this.item;
    return c`<div class="shieldwrap">${this._shield ? c`<div class="guard" data-guard></div>` : x}<nachschub-sheet @close=${() => this._close()}>
      <div class="menu">
        <div class="mhead">
          ${Z(e, this.photo, 60)}
          <div class="mtitle"><div class="nm">${e.name}</div><div class="sub">${this._sub()}</div></div>
          <button class="x" data-cancel aria-label=${n("close", t)} @click=${() => this._close()}>✕</button>
        </div>
        ${this._mode ? this._editor() : c`<div class="rows">
              <div class="mrow hl">
                <div><div class="ttl">${n("set_stock", t)}</div><div class="sub">${n("set_stock_sub", t)}</div></div>
                <div class="ctl">
                  <nachschub-stepper .value=${this._stock} .min=${0}
                    @change=${(s) => this._setStockSoon(s.detail)}></nachschub-stepper>
                </div>
              </div>
              ${this._batches(e)}
              <button class="mrow link" data-action="add_stock" @click=${() => this._open("add_stock")}>
                <span><span class="ttl">${n("add_stock", t)}</span><span class="sub block">${n("add_stock_sub", t)}</span></span>
                <span class="val">+ ›</span></button>
              ${W(e) ? this._row("target", n("target", t), String(e.soll)) : x}
              ${W(e) ? this._row("stores", n("stores", t), e.laeden.join(", ") || n("stores_hint", t)) : x}
              ${this._row("shelf_life", n("shelf_life", t), e.verderblich ? n("days_n", t, { n: e.haltbarkeit_tage ?? "?" }) : "–")}
              <button class="mrow link" data-action="label" @click=${() => this._open("label")}>
                <span><span class="ttl">${n("label", t)}</span><span class="sub block">${n("label_sub", t)}</span></span>
                <span class="val">▦ ›</span></button>
              <button class="mrow link" data-action="more" @click=${() => this._more = !this._more}>
                <span class="ttl">${n("more_settings", t)}</span><span class="val">${this._more ? "⌃" : "›"}</span></button>
              ${this._more ? c`<div class="more">
                    ${W(e) ? this._row("threshold", n("threshold", t), String(e.schwelle)) : x}
                    ${W(e) ? this._row("pack", n("pack_size", t), String(e.gebinde)) : x}
                    ${this._row("group", n("group", t), e.gruppe ?? "–")}
                    ${this._row("unit", n("unit", t), e.einheit ?? n("pieces", t))}
                    ${this._row("name_symbol", n("name_symbol", t), e.name)}
                    <button class="mrow link" data-action="kind"
                      @click=${() => this._doClose(() => this.api.updateItem(e.id, { nachkauf: !W(e) }))}>
                      <span><span class="ttl">${n(W(e) ? "kind_toggle_stock" : "kind_toggle_restock", t)}</span>
                        <span class="sub block">${n(W(e) ? "kind_stock_sub" : "kind_restock_sub", t)}</span></span>
                      <span class="val">›</span></button>
                    ${this._row("merge", n("merge", t), "")}
                  </div>` : x}
              <button class="mrow link" data-action="pause" @click=${() => this._setStatus("pausiert")}>
                <span><span class="ttl">${n("pause_title", t)}</span><span class="sub block">${n("pause_sub", t)}</span></span>
                <span class="val">${n("pause", t)} ›</span></button>
              <button class="mrow link danger" data-action="archive" @click=${() => this._setStatus("archiviert")}>
                <span><span class="ttl">${n("archive", t)}</span><span class="sub block">${n("archive_sub", t)}</span></span>
                <span class="val">›</span></button>
              <div class="err">${this._err}</div>
            </div>`}
      </div>
    </nachschub-sheet></div>`;
  }
};
Ft.properties = {
  item: { attribute: !1 },
  api: { attribute: !1 },
  groups: { attribute: !1 },
  shops: { attribute: !1 },
  items: { attribute: !1 },
  _mergeTo: { state: !0 },
  _shield: { state: !0 },
  _more: { state: !0 },
  photo: {},
  lang: {},
  _mode: { state: !0 },
  _n: { state: !0 },
  _stock: { state: !0 },
  _text: { state: !0 },
  _sym: { state: !0 },
  _sel: { state: !0 },
  _perish: { state: !0 },
  _newShop: { state: !0 },
  _busy: { state: !0 },
  _err: { state: !0 },
  _date: { state: !0 },
  _fmt: { state: !0 },
  _withDate: { state: !0 }
}, Ft.styles = [
  st,
  it,
  G`
      .labelbody {
        display: grid;
        gap: 10px;
      }
      .dl.inline {
        display: flex;
        align-items: center;
        gap: 8px;
        font-weight: 600;
      }
      .preview {
        justify-self: center;
        background: #fff;
        border-radius: 8px;
        padding: 6px;
        box-shadow: 0 1px 6px rgba(0, 0, 0, 0.25);
        zoom: 1.6;
      }
      .preview.a4 {
        zoom: 0.9;
        width: 92mm;
      }
      .mhead {
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 18px;
      }
      .mtitle {
        flex: 1;
        min-width: 0;
      }
      .nm {
        font-size: 22px;
        font-weight: 700;
      }
      .sub {
        font-size: 13px;
        color: var(--n-muted);
      }
      .sub.block {
        display: block;
      }
      .x {
        width: 44px;
        height: 44px;
        border-radius: 22px;
        border: 0;
        background: var(--n-bg);
        font-size: 16px;
        cursor: pointer;
      }
      .rows,
      .shieldwrap {
        display: contents;
      }
      .guard {
        position: fixed;
        inset: 0;
        z-index: 1000;
      }
      .more {
        background: color-mix(in srgb, var(--n-bg) 50%, var(--n-surface));
      }
      .addstock {
        display: grid;
        gap: 12px;
        justify-items: start;
      }
      .dl {
        display: grid;
        gap: 4px;
        font-size: 13px;
        font-weight: 600;
        color: var(--n-muted);
        width: 100%;
      }
      .mergebody {
        display: grid;
        gap: 10px;
      }
      .cands {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        max-height: 220px;
        overflow: auto;
      }
      .editor {
        border-top: 1px solid var(--n-border);
      }
      .editor {
        padding: 18px;
        display: grid;
        gap: 12px;
      }
      .etitle {
        font-weight: 700;
        font-size: 18px;
      }
      .mrow {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 12px 18px;
        border: 0;
        border-bottom: 1px solid var(--n-border);
        background: var(--n-surface);
        width: 100%;
        box-sizing: border-box;
        font-family: inherit;
        font-size: 16px;
        text-align: left;
        color: var(--n-text);
      }
      .mrow.hl {
        background: var(--n-bg);
      }
      .mrow.link {
        cursor: pointer;
      }
      .mrow.danger .ttl {
        color: var(--n-red-text);
      }
      .ttl {
        font-weight: 700;
      }
      .val {
        color: var(--n-muted);
      }
      .ctl {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .btn.small {
        padding: 10px 14px;
        font-size: 14px;
        border-radius: 12px;
      }
      .chips-wrap {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .photo-btn {
        text-align: center;
      }
      .err {
        color: var(--n-red-text);
        min-height: 1em;
        padding: 0 18px;
      }
      .editor .err {
        padding: 0;
      }
    `
];
let de = Ft;
customElements.define("nachschub-item-menu", de);
function _s(r, t, e, { ms: s = 600, moveTolerancePx: i = 10 } = {}) {
  let a, o = !1, _ = !1, h = 0, T = 0;
  const A = () => {
    a !== void 0 && clearTimeout(a), a = void 0;
  }, L = (nt) => {
    const z = nt;
    o = !0, _ = !1, h = z.clientX, T = z.clientY, A(), a = setTimeout(() => {
      o && (_ = !0, e());
    }, s);
  }, F = (nt) => {
    if (!o) return;
    const z = nt;
    Math.hypot(z.clientX - h, z.clientY - T) > i && (o = !1, A());
  }, C = () => {
    o && (o = !1, A(), _ || t());
  }, U = () => {
    o = !1, A();
  };
  return r.addEventListener("pointerdown", L), r.addEventListener("pointermove", F), r.addEventListener("pointerup", C), r.addEventListener("pointercancel", U), r.addEventListener("pointerleave", U), () => {
    U(), r.removeEventListener("pointerdown", L), r.removeEventListener("pointermove", F), r.removeEventListener("pointerup", C), r.removeEventListener("pointercancel", U), r.removeEventListener("pointerleave", U);
  };
}
class _i extends HTMLElement {
  connectedCallback() {
    this.detach = _s(
      this,
      () => this.dispatchEvent(new CustomEvent("press-tap", { bubbles: !0 })),
      () => this.dispatchEvent(new CustomEvent("press-long", { bubbles: !0 })),
      { ms: Number(this.getAttribute("ms")) || 600 }
    );
  }
  disconnectedCallback() {
    var t;
    (t = this.detach) == null || t.call(this);
  }
}
customElements.define("nachschub-press", _i);
function ms(r) {
  if (!/^\d{6}$/.test(r)) return;
  const t = 2e3 + Number(r.slice(0, 2)), e = Number(r.slice(2, 4));
  let s = Number(r.slice(4, 6));
  if (!(e < 1 || e > 12))
    return s === 0 && (s = new Date(t, e, 0).getDate()), `${t}-${String(e).padStart(2, "0")}-${String(s).padStart(2, "0")}`;
}
const Ye = (r, t) => Number(r) / 10 ** t, bs = "";
function Qe(r, t) {
  const e = r.indexOf(bs, t);
  return e < 0 ? [r.slice(t), r.length] : [r.slice(t, e), e + 1];
}
function mi(r) {
  const t = {};
  let e = 0;
  for (; e < r.length; ) {
    if (r[e] === bs) {
      e += 1;
      continue;
    }
    const s = r.slice(e, e + 2), i = r.slice(e, e + 4);
    if (s === "01" || s === "02")
      t.gtin ?? (t.gtin = r.slice(e + 2, e + 16)), e += 16;
    else if (s === "15" || s === "17" || s === "11" || s === "13") {
      const a = ms(r.slice(e + 2, e + 8));
      (s === "15" || s === "17") && (t.mhd = a ?? t.mhd), e += 8;
    } else if (/^310\d$/.test(i))
      t.kg = Ye(r.slice(e + 4, e + 10), Number(i[3])), e += 10;
    else if (/^392\d$/.test(i)) {
      const [a, o] = Qe(r, e + 4);
      /^\d+$/.test(a) && (t.preis = Ye(a, Number(i[3]))), e = o;
    } else if (s === "10") {
      const [a, o] = Qe(r, e + 2);
      t.charge = a, e = o;
    } else
      break;
  }
  return t;
}
function bi(r) {
  const t = r.split("/").filter(Boolean), e = /* @__PURE__ */ new Map(), s = t.indexOf("01");
  if (s < 0) return e;
  for (let i = s; i + 1 < t.length; i += 2) e.set(t[i], decodeURIComponent(t[i + 1]));
  return e;
}
function Me(r) {
  const t = r.trim();
  if (!t || /^\d+$/.test(t) && !(t.length >= 16 && t.startsWith("01"))) return null;
  let e = {};
  try {
    const a = new URL(t), o = a.searchParams, _ = bi(a.pathname), h = (T) => o.get(T) ?? _.get(T) ?? null;
    e = {
      gtin: h("01") ?? void 0,
      mhd: ms(h("15") ?? h("17") ?? ""),
      charge: h("10") ?? void 0
    };
  } catch {
    const a = t.replace(/^\][A-Za-z]\d/, "").replace(/^\x1d+/, "").replace(/\((\d{2,4})\)/g, "$1");
    /^0[12]\d{14}/.test(a) && (e = mi(a));
  }
  const s = e.gtin;
  if (!s || !/^\d{8,14}$/.test(s)) return null;
  const i = s.length === 14 && s[0] === "0" ? s.slice(1) : s;
  return Tt(i) ? { ...e, gtin: i } : null;
}
const vs = (r) => {
  var t;
  return ((t = Me(r)) == null ? void 0 : t.gtin) ?? null;
};
function xs(r) {
  const t = r.trim(), e = Me(t);
  return e ? { code: e.gtin, raw: t, gs1: e } : { code: t };
}
let ks;
const ws = (r, t) => {
  ks = { at: (/* @__PURE__ */ new Date()).toISOString(), via: r, raw: typeof t == "string" ? t : JSON.stringify(t) };
}, vi = () => ks;
function xi(r) {
  var e, s;
  const t = (e = r == null ? void 0 : r.auth) == null ? void 0 : e.external;
  return {
    externalBus: !!t && typeof t.sendMessage == "function",
    hasBarCodeScanner: ((s = t == null ? void 0 : t.config) == null ? void 0 : s.hasBarCodeScanner) ?? null,
    barcodeDetector: !!globalThis.BarcodeDetector
  };
}
async function $s(r, t) {
  var s, i;
  const e = (s = r == null ? void 0 : r.auth) == null ? void 0 : s.external;
  if (e && typeof e.sendMessage == "function" && typeof e.addCommandHandler == "function") {
    const a = (i = e.config) == null ? void 0 : i.hasBarCodeScanner;
    if (a !== 0 && a !== !1) return ki(e, t);
  }
  return wi();
}
function ki(r, t) {
  return new Promise((e) => {
    let s = !1;
    r.addCommandHandler((i) => {
      var a, o;
      return s ? !1 : (((i == null ? void 0 : i.command) === "bar_code/scan_result" || (i == null ? void 0 : i.command) === "bar_code/aborted") && ws("app", i), (i == null ? void 0 : i.command) === "bar_code/scan_result" ? (s = !0, r.sendMessage({ type: "bar_code/close" }), e({ status: "ok", ...xs(String(((a = i.payload) == null ? void 0 : a.rawValue) ?? "")) }), !0) : (i == null ? void 0 : i.command) === "bar_code/aborted" ? (s = !0, e(
        ((o = i.payload) == null ? void 0 : o.reason) === "alternative_options" ? { status: "unavailable" } : { status: "cancelled" }
      ), !0) : !1);
    }), r.sendMessage({
      type: "bar_code/scan",
      payload: {
        title: t.title,
        description: t.description,
        ...t.alternativeLabel ? { alternative_option_label: t.alternativeLabel } : {}
      }
    });
  });
}
async function wi() {
  var o;
  const r = globalThis.BarcodeDetector;
  if (!r || !((o = navigator == null ? void 0 : navigator.mediaDevices) != null && o.getUserMedia)) return { status: "unavailable" };
  let t;
  try {
    t = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
  } catch {
    return { status: "unavailable" };
  }
  const e = new r({ formats: ["ean_13", "ean_8", "upc_a", "upc_e"] }), s = document.createElement("div");
  s.style.cssText = "position:fixed;inset:0;z-index:1000;background:#000;display:flex;flex-direction:column";
  const i = document.createElement("video");
  i.style.cssText = "flex:1;min-height:0;object-fit:cover", i.setAttribute("playsinline", ""), i.srcObject = t;
  const a = document.createElement("button");
  return a.textContent = "✕", a.style.cssText = "padding:18px;font-size:20px", s.append(i, a), document.body.appendChild(s), await i.play().catch(() => {
  }), new Promise((_) => {
    let h = !1;
    const T = (L) => {
      h || (h = !0, t.getTracks().forEach((F) => F.stop()), s.remove(), _(L));
    };
    a.onclick = () => T({ status: "cancelled" });
    const A = async () => {
      if (!h) {
        try {
          const L = await e.detect(i);
          if (L.length)
            return ws("camera", { rawValue: L[0].rawValue, format: L[0].format }), T({ status: "ok", ...xs(String(L[0].rawValue)) });
        } catch {
        }
        setTimeout(A, 300);
      }
    };
    A();
  });
}
const $i = /fleisch|wurst|schinken|milch|sahne|rahm|cream|butter|joghurt|quark|käse|kaese|frisch|fisch|geflügel|salat|obst|gemüse|brot|meat|dairy|cheese|fresh|fish/i, Ut = class Ut extends V {
  constructor() {
    super(), this.groups = [], this.shops = [], this._name = "", this._symbol = "📦", this._gruppe = "", this._soll = 1, this._schwelle = 0, this._gebinde = 1, this._perish = !1, this._days = 3, this._sel = [], this._newShop = "", this._err = "", this._busy = !1, this._kind = "restock", this._stock = 1, this._mhd = "", this._unit = "";
  }
  willUpdate(t) {
    var e, s, i, a;
    if (t.has("prefill") && ((e = this.prefill) != null && e.name) && !this._name && (this._name = this.prefill.name), t.has("prefill") && ((s = this.prefill) != null && s.gebinde) && this.prefill.gebinde > 1 && (this._gebinde = this.prefill.gebinde), t.has("prefill") && ((i = this.prefill) != null && i.gruppe) && !this._gruppe) {
      const o = this.prefill.gruppe.toLowerCase();
      this._gruppe = (this.groups ?? []).find((h) => h.toLowerCase() === o) ?? this.prefill.gruppe;
      const _ = Js[this.prefill.gruppe];
      _ && this._symbol === Ot && (this._symbol = _);
    }
    t.has("prefill") && $i.test(((a = this.prefill) == null ? void 0 : a.kategorie) ?? "") && (this._perish = !0);
  }
  _valid() {
    return this._name.trim() !== "" && this._soll >= 1;
  }
  _close() {
    this.dispatchEvent(new CustomEvent("close", { bubbles: !0, composed: !0 }));
  }
  async _pick(t) {
    var s;
    const e = (s = t.target.files) == null ? void 0 : s[0];
    if (e)
      try {
        this._photo = await rs(e);
      } catch (i) {
        this._err = i instanceof Error ? i.message : String(i);
      }
  }
  _toggle(t) {
    this._sel = this._sel.includes(t) ? this._sel.filter((e) => e !== t) : [...this._sel, t];
  }
  _addShop() {
    const t = this._newShop.trim();
    t && !this._sel.includes(t) && (this._sel = [...this._sel, t]), this._newShop = "";
  }
  async _save() {
    if (!(!this._valid() || this._busy)) {
      this._busy = !0;
      try {
        const t = this.prefill, e = this._kind === "stock", s = await this.api.addItem(e ? {
          name: this._name.trim(),
          symbol: this._symbol.trim() || "📦",
          ...this._gruppe.trim() ? { gruppe: this._gruppe.trim() } : {},
          nachkauf: !1,
          ...this._unit.trim() ? { einheit: this._unit.trim() } : {},
          soll: 1,
          bestand: this._stock,
          ...this._mhd ? { mhd: this._mhd } : {},
          ...this._perish ? { verderblich: !0, haltbarkeit_tage: this._days } : {},
          ...t != null && t.ean ? { ean: t.ean } : {},
          ...t != null && t.packung ? { packung: t.packung } : {},
          ...t != null && t.kategorie ? { kategorie: t.kategorie } : {}
        } : {
          name: this._name.trim(),
          symbol: this._symbol.trim() || "📦",
          ...this._gruppe.trim() ? { gruppe: this._gruppe.trim() } : {},
          soll: this._soll,
          ...this._unit.trim() ? { einheit: this._unit.trim() } : {},
          ...this.bought ? { bestand: 0 } : {},
          schwelle: this._schwelle,
          ...this._gebinde > 1 ? { gebinde: this._gebinde } : {},
          ...this._perish ? { verderblich: !0, haltbarkeit_tage: this._days } : {},
          ...this._sel.length ? { laeden: this._sel } : {},
          ...t != null && t.ean ? { ean: t.ean } : {},
          ...t != null && t.packung ? { packung: t.packung } : {},
          ...t != null && t.kategorie ? { kategorie: t.kategorie } : {}
        });
        this._photo && await this.api.setPhoto(s.id, this._photo), this.dispatchEvent(new CustomEvent("saved", { bubbles: !0, composed: !0, detail: s })), this._close();
      } catch (t) {
        this._err = t instanceof Error ? t.message : String(t);
      } finally {
        this._busy = !1;
      }
    }
  }
  _restockFields() {
    const t = this.lang, e = [.../* @__PURE__ */ new Set([...this.shops ?? [], ...this._sel])];
    return c`<div class="fields"><div class="two">
        <div class="card"><div class="lbl">${n("target", t)}</div>
          <nachschub-stepper compact data-soll .value=${this._soll} .min=${1}
            @change=${(s) => this._soll = s.detail}></nachschub-stepper></div>
        <div class="card"><div class="lbl">${n("threshold_long", t)}</div>
          <nachschub-stepper compact data-schwelle .value=${this._schwelle} .min=${0}
            @change=${(s) => this._schwelle = s.detail}></nachschub-stepper></div>
      </div>
      <div class="card">
        <div class="lbl">${n("stores", t)} (${n("stores_hint", t)})</div>
        <div class="chips-wrap">
          ${e.map((s) => c`<button class="chipx ${this._sel.includes(s) ? "on" : ""}" data-shop=${s}
            @click=${() => this._toggle(s)}>${s}</button>`)}
        </div>
        <div class="row-actions">
          <input class="field" data-new-shop .value=${this._newShop} placeholder=${n("new_shop", t)}
            @input=${(s) => this._newShop = s.target.value} />
          <button class="btn" data-add-shop @click=${() => this._addShop()}>${n("add", t)}</button>
        </div>
      </div>
      <div class="card">
        <div class="lbl">${n("pack_size", t)}</div>
        <nachschub-stepper compact data-gebinde .value=${this._gebinde} .min=${1}
          @change=${(s) => this._gebinde = s.detail}></nachschub-stepper>
        <div class="hint">${n("pack_hint", t)}</div>
      </div>
      ${this._perishCard()}</div>`;
  }
  _perishCard() {
    const t = this.lang;
    return c`<div class="card">
        <button class="chipx ${this._perish ? "on" : ""}" data-perish
          @click=${() => this._perish = !this._perish}>${n(this._kind === "stock" ? "perishable_stock" : "perishable", t)}</button>
        <div class="mrow2" ?hidden=${!this._perish}><span>${n("shelf_default", t)}</span>
          <nachschub-stepper compact data-days .value=${this._days} .min=${1}
            @change=${(e) => this._days = e.detail}></nachschub-stepper></div>
      </div>`;
  }
  /** Stock only: how many are there now, and until when are they good. */
  _stockFields() {
    const t = this.lang;
    return c`<div class="fields"><div class="two">
        <div class="card"><div class="lbl">${n("stock_now", t)}</div>
          <nachschub-stepper compact data-stock .value=${this._stock} .min=${0}
            @change=${(e) => this._stock = e.detail}></nachschub-stepper></div>
        <div class="card"><label class="lbl">${n("mhd_optional", t)}
          <input class="field" type="date" data-mhd .value=${this._mhd}
            @input=${(e) => this._mhd = e.target.value} /></label></div>
      </div>
      ${this._perishCard()}</div>`;
  }
  render() {
    const t = this.lang, e = this.prefill, s = { name: this._name || "?", symbol: this._symbol };
    return c`<div class="form">
      <h2>${n("new_item", t)}</h2>
      <div class="card">
        <div class="namerow">
          ${Z(s, this._photo, 56)}
          <label class="grow">${n("name", t)}
            <input class="field" data-field="name" .value=${this._name}
              @input=${(i) => this._name = i.target.value} /></label>
        </div>
        <div class="tags">
          ${e != null && e.packung ? c`<span class="tag">${e.packung}</span>` : x}
          ${e != null && e.kategorie ? c`<span class="tag">${e.kategorie}</span>` : x}
          ${this.hint ? c`<span class="hint">${this.hint}</span>` : x}
        </div>
      </div>
      <div class="kinds" role="radiogroup" aria-label=${n("kind", t)}>
        ${["restock", "stock"].map((i) => c`<button class="kindbtn ${this._kind === i ? "on" : ""}"
          role="radio" aria-checked=${this._kind === i ? "true" : "false"} data-kind=${i}
          @click=${() => this._kind = i}>
          <span class="kt">${n(i === "restock" ? "kind_restock" : "kind_stock", t)}</span>
          <span class="ks">${n(i === "restock" ? "kind_restock_sub" : "kind_stock_sub", t)}</span></button>`)}
      </div>
      ${this._kind === "stock" ? this._stockFields() : this._restockFields()}
      <div class="card">
        <div class="lbl">${n("group", t)}</div>
        <nachschub-picker data-group .allowNone=${!0} .options=${this.groups ?? []} .value=${this._gruppe}
          .placeholder=${n("new_group", t)} .addLabel=${n("add", t)}
          @change=${(i) => this._gruppe = i.detail}></nachschub-picker>
      </div>
      ${e != null && e.ean ? x : c`<div class="card">
            <div class="lbl">${n("unit", t)}</div>
            <nachschub-picker data-unit .allowNone=${!0} .options=${cs} .value=${this._unit}
              .placeholder=${n("unit", t)} .addLabel=${n("add", t)}
              @change=${(i) => this._unit = i.detail}></nachschub-picker>
            <div class="hint">${n("unit_hint", t)}</div>
          </div>`}
      <div class="card">
        <div class="lbl">${n("symbol", t)}</div>
        <nachschub-picker data-symbol .symbols=${!0} .options=${gs} .value=${this._symbol}
          .placeholder=${n("new_symbol", t)} .addLabel=${n("add", t)}
          @change=${(i) => this._symbol = i.detail || "📦"}></nachschub-picker>
      </div>
      <div class="err">${this._err}</div>
      <label class="btn photo">${e != null && e.ean ? n("photo", t) : n("photo_no_barcode", t)}
        <input type="file" accept="image/*" capture="environment" hidden data-photo @change=${(i) => this._pick(i)} /></label>
      <div class="row-actions">
        <button class="btn" data-cancel @click=${() => this._close()}>${n("cancel", t)}</button>
        <button class="btn primary" data-save ?disabled=${!this._valid() || this._busy}
          @click=${() => this._save()}>${n("save", t)}</button>
      </div>
    </div>`;
  }
};
Ut.properties = {
  api: { attribute: !1 },
  groups: { attribute: !1 },
  shops: { attribute: !1 },
  lang: {},
  prefill: { attribute: !1 },
  hint: {},
  bought: { type: Boolean },
  _name: { state: !0 },
  _symbol: { state: !0 },
  _gruppe: { state: !0 },
  _soll: { state: !0 },
  _schwelle: { state: !0 },
  _gebinde: { state: !0 },
  _perish: { state: !0 },
  _days: { state: !0 },
  _sel: { state: !0 },
  _newShop: { state: !0 },
  _photo: { state: !0 },
  _kind: { state: !0 },
  _stock: { state: !0 },
  _mhd: { state: !0 },
  _unit: { state: !0 },
  _err: { state: !0 },
  _busy: { state: !0 }
}, Ut.styles = [
  st,
  it,
  G`
      :host {
        display: block;
        min-width: 0;
      }
      .form {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 12px;
        min-width: 0;
      }
      h2 {
        margin: 0;
        font-size: 28px;
      }
      .card {
        background: var(--n-surface);
        border: 1px solid var(--n-border);
        border-radius: 16px;
        padding: 14px;
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 10px;
        min-width: 0;
      }
      .two {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        gap: 12px;
      }
      .namerow {
        display: flex;
        gap: 12px;
        align-items: flex-end;
      }
      .grow {
        flex: 1;
        min-width: 0;
      }
      label {
        display: grid;
        gap: 4px;
        font-size: 13px;
        font-weight: 600;
        color: var(--n-muted);
      }
      .lbl {
        font-size: 13px;
        font-weight: 700;
      }
      .two .lbl {
        min-height: 2.4em;
      }
      .fields {
        display: contents;
      }
      .kinds {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        gap: 12px;
      }
      .kindbtn {
        display: grid;
        gap: 4px;
        text-align: left;
        padding: 12px 14px;
        min-height: 44px;
        border-radius: 16px;
        border: 2px solid var(--n-border);
        background: var(--n-surface);
        font-family: inherit;
      }
      .kindbtn.on {
        border-color: var(--n-green);
        background: var(--n-green-bg);
      }
      .kt {
        font-weight: 700;
        font-size: 16px;
      }
      .ks {
        font-size: 12.5px;
        color: var(--n-muted);
      }
      .mrow2[hidden] {
        display: none;
      }
      .mrow2 {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        font-size: 14px;
      }
      .tags {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        align-items: center;
      }
      .tag {
        background: var(--n-bg);
        border-radius: 10px;
        padding: 4px 10px;
        font-size: 13px;
        font-weight: 600;
      }
      .hint {
        font-size: 13px;
        color: var(--n-muted);
      }
      .chips-wrap {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .photo {
        text-align: center;
      }
      .err {
        color: var(--n-red-text);
      }
    `
];
let ue = Ut;
customElements.define("nachschub-artikel-form", ue);
const qt = class qt extends V {
  constructor() {
    super(), this.items = [], this.shops = [], this._step = "scanning", this._ean = "", this._err = "", this._filter = "", this.openable = !1, this.mode = "add";
  }
  connectedCallback() {
    super.connectedCallback(), this._scan();
  }
  _close() {
    this.dispatchEvent(new CustomEvent("close", { bubbles: !0, composed: !0 }));
  }
  async _scan() {
    var i;
    this._step = "scanning";
    const t = this.lang, e = await $s((i = this.api) == null ? void 0 : i.hass, {
      title: n("scan_title", t),
      description: n("scan_desc", t),
      alternativeLabel: n("manual_ean", t)
    });
    if (e.status === "cancelled") return this._close();
    if (e.status === "unavailable") {
      this._step = "manual";
      return;
    }
    const s = ci(e.raw ?? e.code);
    if (s) return this._label(s);
    this._ean = e.code, this._gs1 = e.gs1, await this._doLookup();
  }
  /** Own Nachschub label (QR "NSB:<id>"): the item is known without any lookup. */
  _label(t) {
    const e = hi(this.items ?? [], t);
    if (!e) {
      this._err = n("label_unknown", this.lang), this._step = "manual";
      return;
    }
    if (this.mode === "buy" && e.status === "aktiv") {
      this.dispatchEvent(new CustomEvent("item-scanned", { detail: e.id, bubbles: !0, composed: !0 })), this._close();
      return;
    }
    if (this.openable && e.status !== "archiviert") {
      this.dispatchEvent(new CustomEvent("open-item", { detail: e.id, bubbles: !0, composed: !0 })), this._close();
      return;
    }
    this._lookup = { known_item_id: e.id, product: null, lookup_failed: !1 }, this._step = "known";
  }
  async _doLookup() {
    var t;
    if (!Tt(this._ean)) {
      this._err = n("invalid_ean", this.lang), this._step = "manual";
      return;
    }
    this._step = "lookup", this._err = "";
    try {
      this._lookup = await this.api.lookupBarcode(this._ean);
      const e = (t = this._lookup) == null ? void 0 : t.known_item_id;
      if (e && this.mode === "buy") {
        this._announce(), this.dispatchEvent(new CustomEvent("item-scanned", { detail: e, bubbles: !0, composed: !0 })), this._close();
        return;
      }
      this._step = e ? "known" : "form";
    } catch (e) {
      this._err = e instanceof Error ? e.message : String(e), this._step = "manual";
    }
  }
  _name() {
    var e;
    const t = (e = this._lookup) == null ? void 0 : e.product;
    return t ? t.marke && !t.name.toLowerCase().includes(t.marke.toLowerCase()) ? `${t.marke} ${t.name}` : t.name : "";
  }
  _hint() {
    const t = this.lang, e = this._lookup;
    if (e != null && e.variable) return n("hint_variable", t);
    if (e != null && e.lookup_failed) return n("hint_offline", t);
    if (!(e != null && e.product)) return n("hint_not_found", t);
    const s = e.product.quelle;
    return n(s === "obf" ? "from_obf" : s === "opf" ? "from_opf" : "from_off", t);
  }
  async _reactivate(t) {
    try {
      await this.api.updateItem(t, { status: "aktiv" }), this._close();
    } catch (e) {
      this._err = e instanceof Error ? e.message : String(e);
    }
  }
  /** Extra data from a GS1 label (best-before date, weight, price) for the receiver. */
  _announce() {
    this._gs1 && this.dispatchEvent(new CustomEvent("scan-info", { detail: this._gs1, bubbles: !0, composed: !0 }));
  }
  async _assignTo(t) {
    try {
      await this.api.addEan(t, this._ean), this.mode === "buy" && (this._announce(), this.dispatchEvent(new CustomEvent("item-scanned", { detail: t, bubbles: !0, composed: !0 }))), this._close();
    } catch (e) {
      this._err = e instanceof Error ? e.message : String(e);
    }
  }
  _assign() {
    const t = this.lang, e = this._filter.trim().toLowerCase(), s = this.items.filter((i) => i.status !== "archiviert" && i.name.toLowerCase().includes(e));
    return c`<div class="manual"><div>${n("assign_title", t, { ean: this._ean })}</div>
      <input data-assign-filter .value=${this._filter} placeholder=${n("merge_filter", t)}
        @input=${(i) => this._filter = i.target.value} />
      <div class="cands">${s.map((i) => c`<button data-assign-to=${i.id} @click=${() => this._assignTo(i.id)}>${pt(i.symbol)} ${i.name}</button>`)}</div>
      <div class="err">${this._err}</div>
      <div class="buttons"><button data-back @click=${() => this._step = "form"}>${n("cancel", t)}</button></div>
    </div>`;
  }
  _known() {
    const t = this.lang, e = this._lookup.known_item_id, s = this.items.find((i) => i.id === e);
    return c`<div class="known">
      <div>${n("known_item", t, { name: (s == null ? void 0 : s.name) ?? e })}</div>
      <div class="err">${this._err}</div>
      <div class="buttons">
        ${s && s.status !== "aktiv" ? c`<button data-reactivate class="primary" @click=${() => this._reactivate(e)}>${n("reactivate", t)}</button>` : ""}
        ${this.openable ? c`<button data-open @click=${() => {
      this.dispatchEvent(new CustomEvent("open-item", { detail: e, bubbles: !0, composed: !0 })), this._close();
    }}>${n("open", t)}</button>` : ""}
        <button data-cancel @click=${() => this._close()}>${n("cancel", t)}</button>
      </div>
    </div>`;
  }
  _manual() {
    const t = this.lang;
    return c`<div class="manual">
      <h2>${n("manual_ean", t)}</h2>
      <input inputmode="numeric" placeholder=${n("ean", t)} .value=${this._ean}
        @input=${(e) => this._ean = e.target.value.trim()} />
      <div class="err">${this._err}</div>
      <div class="buttons">
        <button data-cancel @click=${() => this._close()}>${n("cancel", t)}</button>
        <button data-ok class="primary" ?disabled=${!Tt(this._ean)}
          @click=${() => this._doLookup()}>${n("ok", t)}</button>
      </div>
    </div>`;
  }
  render() {
    var e, s, i, a, o, _, h, T;
    const t = this.lang;
    return c`<div class="flow">
      ${this._step === "manual" ? this._manual() : this._step === "known" ? this._known() : this._step === "assign" ? this._assign() : this._step === "form" ? c`<div class="formwrap"><button class="link" data-assign @click=${() => {
      this._filter = "", this._step = "assign";
    }}>${n("assign_ean", t)}</button>
              <nachschub-artikel-form .api=${this.api} .lang=${t}
                .prefill=${{ name: this._name(), ean: this._ean, packung: ((s = (e = this._lookup) == null ? void 0 : e.product) == null ? void 0 : s.menge) ?? null, gebinde: ((a = (i = this._lookup) == null ? void 0 : i.product) == null ? void 0 : a.gebinde) ?? 1, kategorie: ((_ = (o = this._lookup) == null ? void 0 : o.product) == null ? void 0 : _.kategorie) ?? null, gruppe: ((T = (h = this._lookup) == null ? void 0 : h.product) == null ? void 0 : T.gruppe) ?? null }}
                .shops=${this.shops}
                .hint=${this._hint()}
                ?bought=${this.mode === "buy"}
                @saved=${(A) => {
      this.mode === "buy" && (this._announce(), this.dispatchEvent(new CustomEvent("item-created", { detail: A.detail, bubbles: !0, composed: !0 })));
    }}
                .groups=${[...new Set(this.items.map((A) => A.gruppe).filter(Boolean))]}
                @close=${() => this._close()}></nachschub-artikel-form></div>` : c`<div class="wait">${n("looking_up", t)}</div>`}
    </div>`;
  }
};
qt.properties = {
  api: { attribute: !1 },
  items: { attribute: !1 },
  shops: { attribute: !1 },
  lang: {},
  openable: { type: Boolean },
  mode: {},
  _step: { state: !0 },
  _ean: { state: !0 },
  _lookup: { state: !0 },
  _err: { state: !0 },
  _filter: { state: !0 }
}, qt.styles = [
  st,
  G`
      :host {
        display: block;
        min-width: 0;
      }
      .flow,
      .known,
      .manual {
        background: var(--n-surface);
        border-radius: 16px;
        padding: 16px;
        display: grid;
        gap: 10px;
      }
      .formwrap {
        display: grid;
        gap: 10px;
      }
      .link {
        border: 0;
        background: none;
        color: var(--n-accent-text);
        font-weight: 700;
        text-align: left;
        padding: 4px 0;
        cursor: pointer;
      }
      .cands {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        max-height: 240px;
        overflow: auto;
      }
      .wait {
        padding: 16px;
      }
      input {
        font-size: 20px;
        padding: 10px;
        border: 1px solid var(--n-line);
        border-radius: 10px;
      }
      .buttons {
        display: flex;
        gap: 8px;
        justify-content: flex-end;
      }
      button {
        border: 1px solid var(--n-line);
        background: var(--n-surface);
        border-radius: 12px;
        padding: 12px 18px;
        font-size: 16px;
      }
      button.primary {
        background: var(--n-green);
        color: #fff;
        border-color: var(--n-green);
      }
      button[disabled] {
        opacity: 0.4;
      }
      .err {
        color: var(--n-red-text);
      }
    `
];
let pe = qt;
customElements.define("nachschub-scan-flow", pe);
const Be = class Be extends V {
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.detach = _s(
      this,
      () => this.dispatchEvent(new CustomEvent("tile-tap", { bubbles: !0 })),
      () => this.dispatchEvent(new CustomEvent("tile-long", { bubbles: !0 }))
    );
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this.detach) == null || t.call(this);
  }
  render() {
    const t = this.item, e = ei(t), s = !W(t), i = s && t.bestand <= 0, a = Se(t.mhd, this.lang), o = this.photo ? { backgroundImage: `url(${this.photo})` } : { background: fs(t.name) };
    return c`
      <div class="tile ${e ? "empty" : i ? "gone" : "ok"} ${s ? "stock-only" : ""} ${this.pulse ? "pulse" : ""} ${this.counted ? "counted-on" : ""}"
        role="button" aria-label="${s ? `${t.name}, ${t.bestand}` : `${t.name}, ${t.bestand} / ${t.soll}`}${e ? `, ${n("empty", this.lang)}` : ""}">
        <div class="img ${this.photo ? "photo" : ""}" style=${oe(o)}>
          ${this.photo ? x : c`<span class="symbol">${pt(t.symbol)}</span>`}
          ${this.inBasket ? c`<span class="pill basket">${n("in_basket_pill", this.lang)}</span>` : this.counted ? c`<span class="pill counted">${n("counted", this.lang)}</span>` : e ? c`<span class="pill empty-pill">${n("empty", this.lang)}</span>` : i ? c`<span class="pill gone-pill">${n("empty", this.lang)}</span>` : s ? x : c`<span class="okdot" aria-hidden="true">✓</span>`}
        </div>
        <div class="name">${t.name}</div>
        <div class="meta">
          <span class="count">${s ? `${t.bestand} ${t.einheit || n("pieces_short", this.lang)}` : `${t.bestand} / ${t.soll}${Bt(t)}`}</span>
          ${a ? c`<span class="mhd ${a.level}">${a.text}</span>` : x}
        </div>
        ${s ? c`<div class="bar none"></div>` : c`<div class="bar"><div style=${oe({ width: `${si(t) * 100}%` })}></div></div>`}
      </div>
    `;
  }
};
Be.properties = {
  item: { attribute: !1 },
  photo: {},
  counted: { type: Boolean },
  pulse: { type: Boolean },
  inBasket: { type: Boolean },
  lang: {}
};
let fe = Be;
customElements.define("nachschub-tile", fe);
const yi = G`
  nachschub-tile {
    display: block;
    min-height: 0;
    touch-action: manipulation;
    user-select: none;
    -webkit-user-select: none;
  }
  .tile {
    box-sizing: border-box;
    height: 100%;
    border: 1.5px solid var(--n-border);
    background: var(--n-surface);
    border-radius: 18px;
    padding: 10px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    overflow: hidden;
  }
  .tile.empty {
    border-color: var(--n-red-text);
    background: color-mix(in srgb, var(--n-red) 6%, var(--n-surface));
  }
  .tile.counted-on {
    border: 2.5px solid var(--n-green);
    box-shadow: 0 0 0 5px #1f8a4c33;
  }
  .tile .img {
    position: relative;
    flex: 1;
    min-height: 48px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-size: cover;
    background-position: center;
  }
  .tile .symbol {
    font-size: clamp(28px, 4.5cqw, 56px);
    line-height: 1;
  }
  .tile .okdot {
    position: absolute;
    top: 6px;
    right: 6px;
    width: 26px;
    height: 26px;
    border-radius: 13px;
    background: var(--n-green);
    color: #fff;
    font-size: 15px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .tile .pill {
    position: absolute;
    top: 6px;
    right: 6px;
    font-size: 12px;
    font-weight: 700;
    color: #fff;
    border-radius: 9px;
    padding: 2px 9px;
  }
  .tile .pill.counted {
    background: var(--n-green);
  }
  .tile .pill.basket {
    background: #b7791f;
  }
  .tile .pill.empty-pill {
    background: var(--n-red);
  }
  .tile .pill.gone-pill {
    background: var(--n-muted);
  }
  .tile.gone {
    opacity: 0.6;
  }
  .tile .bar.none {
    background: transparent;
  }
  .tile .name {
    font-weight: 700;
    font-size: 17px;
    line-height: 1.15;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .tile .meta {
    /* one line: a wrapped date pill would push over the name on narrow tiles */
    flex-wrap: nowrap;
    min-width: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
  }
  .tile .count {
    font-size: 16px;
    font-weight: 600;
    color: var(--n-muted);
    white-space: nowrap;
  }
  .tile.empty .count {
    color: var(--n-muted);
  }
  .tile .mhd {
    white-space: nowrap;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 12px;
    font-weight: 700;
    border-radius: 9px;
    padding: 2px 9px;
  }
  .tile .mhd.red {
    background: var(--n-red-bg);
    color: var(--n-red-text);
  }
  .tile .mhd.yellow {
    background: var(--n-yellow-bg);
    color: var(--n-yellow-text);
  }
  .tile .bar {
    height: 6px;
    border-radius: 3px;
    background: var(--n-border);
  }
  .tile .bar div {
    height: 100%;
    border-radius: 3px;
    background: var(--n-green);
  }
  .tile.pulse {
    animation: n-pulse 0.4s ease-out;
  }
  @keyframes n-pulse {
    0% {
      transform: scale(1);
    }
    40% {
      transform: scale(0.95);
    }
    100% {
      transform: scale(1);
    }
  }
`;
class Ei {
  constructor(t = 1500, e = () => performance.now()) {
    this.ms = t, this.now = e, this.last = /* @__PURE__ */ new Map();
  }
  isLocked(t) {
    const e = this.last.get(t);
    return e !== void 0 && this.now() - e < this.ms;
  }
  tryAcquire(t) {
    return this.isLocked(t) ? !1 : (this.last.set(t, this.now()), !0);
  }
}
const se = 132, Ai = 3;
function Je(r, t) {
  const e = t > 0 && t <= 520 ? 3 : t > 0 && t <= 900 ? 4 : 1 / 0;
  return Math.min(r || 6, e);
}
const Si = c`<svg class="logo" width="40" height="40" viewBox="0 0 128 128" aria-hidden="true"><rect width="128" height="128" rx="28" fill="#14532D"></rect><rect x="22" y="22" width="40" height="40" rx="9" fill="#E8F3EC"></rect><rect x="66" y="22" width="40" height="40" rx="9" fill="#E8F3EC"></rect><rect x="22" y="66" width="40" height="40" rx="9" fill="#E8F3EC"></rect><rect x="67.5" y="67.5" width="37" height="37" rx="8" fill="none" stroke="#F2C12E" stroke-width="3" stroke-dasharray="6 5"></rect><path d="M86 98 V76 M76 85 L86 75 L96 85" fill="none" stroke="#F2C12E" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></path></svg>`;
function Mi(r) {
  history.pushState(null, "", r), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }));
}
const jt = class jt extends X {
  constructor() {
    super(), this._lock = new Ei(1500), this._rows = 1, this._group = "", this._counted = /* @__PURE__ */ new Set(), this._pulse = /* @__PURE__ */ new Set(), this._scanning = !1, this._hist = !1, this._adding = !1, this._query = "", this._mhdOnly = !1, this._searching = !1, this._mode = "locked", this._width = 0;
  }
  static getStubConfig() {
    return {};
  }
  onSnapshot(t) {
    const e = this._pending;
    if (e) {
      const s = t.recent[0];
      s && s.item_id === e.itemId && s.id !== e.lastId && s.art === "consume" && (this._pending = void 0, this._showBar(`${s.item_name} −${s.vorher - s.nachher}`, () => this.api.undo(s.id)));
    }
  }
  _showBar(t, e) {
    this._bar = { text: t, run: e }, clearTimeout(this._barTimer), this._barTimer = setTimeout(() => this._bar = void 0, 5e3);
  }
  _flag(t, e, s) {
    this[t] = new Set(this[t]).add(e), setTimeout(() => {
      const i = new Set(this[t]);
      i.delete(e), this[t] = i;
    }, s);
  }
  /** Start/restart the idle timer; any touch while unlocked calls this. */
  _armLock() {
    if (clearTimeout(this._lockTimer), this._mode === "locked" || this._mode === "free") return;
    const t = this._mode === "edit" ? this._config.bearbeiten_sekunden ?? 60 : this._config.sperre_sekunden ?? 30;
    this._lockTimer = setTimeout(() => {
      if (this._menuItem || this._scanning || this._adding || this._hist) return this._armLock();
      this._mode = "locked";
    }, Math.max(5, t) * 1e3);
  }
  /** Tap on the lock: locked -> capture, anything else -> locked. */
  _toggleLock() {
    this._mode !== "free" && (this._mode = this._mode === "locked" ? "capture" : "locked", this._armLock());
  }
  /** Long press on the lock: edit mode. */
  _enterEdit() {
    this._mode !== "free" && (this._mode = "edit", this._armLock());
  }
  setConfig(t) {
    super.setConfig(t), (t == null ? void 0 : t.sperre) === !1 && (this._mode = "free");
  }
  connectedCallback() {
    super.connectedCallback(), typeof ResizeObserver < "u" && (this._ro = new ResizeObserver((t) => this._width = Math.round(t[0].contentRect.width)), this._ro.observe(this));
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this._ro) == null || t.disconnect(), clearTimeout(this._lockTimer);
  }
  async _tap(t) {
    var s, i;
    if (!this._connected || this._mode === "locked") return;
    if (this._mode === "edit") {
      this._menuItem = t;
      return;
    }
    if (!this._lock.tryAcquire(t.id) || (this._flag("_pulse", t.id, 400), t.bestand <= 0)) return;
    this._flag("_counted", t.id, 1500), this._pending = { itemId: t.id, lastId: (i = (s = this._snap) == null ? void 0 : s.recent[0]) == null ? void 0 : i.id }, await this.run(() => this.api.consume(t.id)) || (this._pending = void 0);
  }
  _long(t) {
    this._mode === "free" && (this._menuItem = t);
  }
  _undo(t) {
    return this._bar = void 0, this.run(() => this.api.undo(t));
  }
  _statusChanged(t) {
    const { itemId: e, name: s, previous: i } = t.detail;
    this._showBar(s, () => this.api.updateItem(e, { status: i }));
  }
  _barRun() {
    const t = this._bar;
    this._bar = void 0, t && this.run(t.run);
  }
  _time(t) {
    return new Date(t).toLocaleTimeString(this.lang, { hour: "2-digit", minute: "2-digit" });
  }
  _describe(t) {
    const e = this.lang, s = t.item_name;
    switch (t.art) {
      case "consume":
        return n("hist_consume", e, { name: s, n: t.vorher - t.nachher });
      case "restock":
        return n("hist_restock", e, { name: s });
      case "set_stock":
        return n("hist_set_stock", e, { name: s, n: t.nachher });
      case "undo":
        return t.item_id ? n("hist_undo", e, { name: s }) : n("hist_undo_finish", e);
      case "finish":
        return n("hist_finish", e, { n: t.nachher });
      case "merge":
        return n("hist_merge", e, { name: s, n: t.nachher });
      default:
        return n("hist_check", e, { name: s });
    }
  }
  updated() {
    const t = this.renderRoot.querySelector(".grid");
    t && (t.style.setProperty("--rows", String(this._rows)), t.style.setProperty("--cols", String(Je(this._config.spalten, this._width))));
  }
  /** Focus synchronously inside the tap: Android WebViews only bind the keyboard then. */
  _openSearch() {
    const t = this.renderRoot.querySelector("[data-search-input]");
    this._searching = !0, t == null || t.focus();
  }
  render() {
    const t = this.lang, e = this._snap, s = e ? ii(e.items) : [], i = this._query.trim().toLowerCase(), a = s.filter((z) => W(z) || z.bestand > 0 || !!i || this._mode === "edit" || this._mode === "free"), o = a.filter((z) => !this._group || z.gruppe === this._group).filter((z) => !this._mhdOnly || !!z.mhd).filter((z) => !i || z.name.toLowerCase().includes(i) || (z.gruppe ?? "").toLowerCase().includes(i));
    o.sort((z, at) => +(!W(z) && z.bestand <= 0) - +(!W(at) && at.bestand <= 0));
    const _ = Je(this._config.spalten, this._width);
    this._mhdOnly && o.sort((z, at) => (z.mhd ?? "").localeCompare(at.mhd ?? ""));
    const h = s.filter((z) => z.mhd), T = (e == null ? void 0 : e.warn_tage) ?? 3, A = h.filter((z) => ft(z.mhd) <= T).length, L = !!e && (this._mode === "edit" || this._mode === "free"), F = (z) => Math.ceil((z + (L ? 1 : 0)) / _);
    this._rows = Math.max(Ai, F(o.length), F(a.length));
    const C = e ? e.missing.length : 0, U = ((e == null ? void 0 : e.recent) ?? []).slice(0, 5), nt = this._config.einkaufen_pfad ?? this._config.navigation_path;
    return c`<div class="root" @pointerdown=${() => this._armLock()}>
      <div class="head ${this._searching ? "searching" : ""}">
        ${Si}
        <nachschub-press @press-long=${() => this._scanning = !0}><h1>Vorrat</h1></nachschub-press>
        <div class="chips">
          ${wt(s).length ? ["", ...wt(s)].map(
      (z) => c`<button class="chip ${this._group === z ? "active" : ""}"
                  @click=${() => this._group = z}>${z === "" ? n("all_groups", t) : z}</button>`
    ) : x}
          ${h.length ? c`<button class="chip mhdchip ${this._mhdOnly ? "active" : ""} ${A ? "warn" : ""}" data-mhd-filter
                @click=${() => this._mhdOnly = !this._mhdOnly}>${n("mhd_chip", t)}${A ? ` · ${A}` : ""}</button>` : x}
        </div>
        <div class="search ${this._searching ? "open" : ""}">
          <input data-search-input type="text" inputmode="search" enterkeyhint="search" autocomplete="off"
            autocapitalize="off" spellcheck="false" .value=${this._query} placeholder=${n("search", t)}
            @input=${(z) => this._query = z.target.value} />
          <button data-search-close aria-label=${n("close", t)}
            @click=${() => {
      this._query = "", this._searching = !1;
    }}>✕</button></div>
        <button class="searchbtn ${this._searching ? "gone" : ""}" data-search aria-label=${n("search", t)}
          @click=${() => this._openSearch()}>🔍</button>
        <div class="missing" ?data-some=${C > 0}>
          ${C ? n("missing_n", t, { n: C }) : n("nothing_missing", t)}
        </div>
        ${this._mode !== "free" ? c`<nachschub-press ms="1500" @press-tap=${() => this._toggleLock()} @press-long=${() => this._enterEdit()}>
              <button class="lockbtn ${this._mode}" data-lock data-mode=${this._mode}
                aria-label=${this._mode === "locked" ? n("unlock", t) : n("lock", t)}>${this._mode === "locked" ? "🔒" : this._mode === "edit" ? "✏️" : "🔓"}</button>
            </nachschub-press>` : x}
      </div>
      <div class="notices">
        ${this._mode === "locked" ? c`<div class="banner locked">${n("locked_hint", t)}</div>` : x}
        ${this._mode === "capture" ? c`<div class="banner capture" data-banner="capture">${n("capture_hint", t)}</div>` : x}
        ${this._mode === "edit" ? c`<div class="banner edit" data-banner="edit">${n("edit_hint", t)}</div>` : x}
        ${this._connected ? x : c`<div class="banner">${n("disconnected", t)}</div>`}
        ${this._error ? c`<div class="error">${n("action_failed", t)}: ${this._error}</div>` : x}
      </div>
      <div class="grid ${this._mode === "locked" ? "dim" : ""}">
        ${o.map(
      (z) => c`<nachschub-tile data-id=${z.id} .item=${z} .lang=${t} .photo=${this._mode === "locked" ? void 0 : this.photoOf(z)}
            .inBasket=${((e == null ? void 0 : e.basket) ?? []).includes(z.id) || ((e == null ? void 0 : e.basket_andere) ?? []).includes(z.id)} .counted=${this._counted.has(z.id)} .pulse=${this._pulse.has(z.id)}
            @tile-tap=${() => this._tap(z)}
            @tile-long=${() => this._long(z)}></nachschub-tile>`
    )}
        ${e && i && o.length === 0 ? c`<div class="nohits" data-no-hits>${n("no_hits", t)}</div>` : x}
        ${L ? c`<button class="addtile" data-add-tile aria-label=${n("add_item", t)}
          @click=${() => this._adding = !0}>+</button>` : x}
      </div>
      <div class="foot">
        <div class="left">
          <div class="bar-slot">
            ${this._bar ? c`<div class="undo-bar"><span class="txt">${this._bar.text}</span>
                  <button @click=${() => this._barRun()}>${n("undo", t)}</button>
                  <svg class="ring" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15"></circle></svg></div>` : x}
          </div>
          ${nt && C ? c`<button class="reorder" data-reorder @click=${() => Mi(nt)}>${n("reorder_open", t, { n: C })}</button>` : x}
          <div class="hint">${n("hint_vorrat", t)}
            ${U.length ? c`<button class="histbtn" data-history @click=${() => this._hist = !0}>${n("recent", t)} ›</button>` : x}</div>
        </div>
      </div>
      ${this._hist ? c`<nachschub-sheet @close=${() => this._hist = !1}><div class="history">
            <h2>${n("recent", t)}</h2><ul>
              ${U.map(
      (z) => c`<li><div class="txt"><div class="what">${this._describe(z)}</div>
                    <div class="meta">${this._time(z.zeit)} · ${z.quelle}</div></div>
                  ${z.rueckgaengig || z.art === "undo" ? c`<span class="nobtn"></span>` : c`<button @click=${() => this._undo(z.id)}>${n("undo", t)}</button>`}</li>`
    )}</ul></div></nachschub-sheet>` : x}
      ${this._adding ? c`<div class="scan-overlay"><div class="add-wrap"><nachschub-artikel-form .api=${this.api} .lang=${t}
            .groups=${wt(s)} .shops=${(e == null ? void 0 : e.shops) ?? []}
            @close=${() => this._adding = !1}></nachschub-artikel-form></div></div>` : x}
      ${this._scanning ? c`<div class="scan-overlay"><nachschub-scan-flow .api=${this.api} .lang=${t}
            .items=${(e == null ? void 0 : e.items) ?? []} .shops=${(e == null ? void 0 : e.shops) ?? []} .openable=${!0}
            @open-item=${(z) => this._menuItem = e == null ? void 0 : e.items.find((at) => at.id === z.detail)}
            @close=${() => this._scanning = !1}></nachschub-scan-flow></div>` : x}
      ${this._menuItem ? c`<nachschub-item-menu .item=${(e == null ? void 0 : e.items.find((z) => z.id === this._menuItem.id)) ?? this._menuItem}
            .api=${this.api} .groups=${wt(s)} .shops=${(e == null ? void 0 : e.shops) ?? []} .items=${(e == null ? void 0 : e.items) ?? []}
            .photo=${this.photoOf(this._menuItem)} .lang=${t}
            @status-changed=${(z) => this._statusChanged(z)}
            @close=${() => this._menuItem = void 0}></nachschub-item-menu>` : x}
    </div>`;
  }
};
jt.properties = {
  ...X.properties,
  _group: { state: !0 },
  _counted: { state: !0 },
  _pulse: { state: !0 },
  _bar: { state: !0 },
  _menuItem: { state: !0 },
  _scanning: { state: !0 },
  _hist: { state: !0 },
  _adding: { state: !0 },
  _query: { state: !0 },
  _mhdOnly: { state: !0 },
  _searching: { state: !0 },
  _mode: { state: !0 },
  _width: { state: !0 }
}, jt.styles = [
  st,
  it,
  yi,
  G`
      :host {
        container-type: inline-size;
        height: 100%;
        min-height: 360px;
      }
      .root {
        height: 100%;
        min-height: 360px;
        display: flex;
        flex-direction: column;
        background: var(--n-bg);
        padding: 12px 16px;
        box-sizing: border-box;
      }
      .head {
        position: relative;
        display: flex;
        align-items: center;
        gap: 16px;
        flex-wrap: wrap;
      }
      .logo {
        flex: none;
        border-radius: 10px;
      }
      h1 {
        margin: 0;
        font-size: 32px;
      }
      h2 {
        font-size: 12px;
        margin: 0 0 4px;
        color: var(--n-muted);
      }
      .chips {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }
      .chip.mhdchip.warn:not(.active) {
        color: var(--n-red-text);
        border-color: var(--n-red-text);
      }
      .searchbtn {
        margin-left: auto;
        width: 44px;
        height: 44px;
        border-radius: 22px;
        border: 1.5px solid var(--n-line);
        background: var(--n-surface);
        font-size: 18px;
        cursor: pointer;
      }
      .search {
        margin-left: auto;
        display: flex;
        gap: 6px;
        align-items: center;
      }
      .search:not(.open) {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        opacity: 0;
        pointer-events: none;
        margin: 0;
      }
      .searchbtn.gone {
        display: none;
      }
      .search input {
        font-size: 18px;
        padding: 8px 12px;
        border: 1.5px solid var(--n-line);
        border-radius: 20px;
        background: var(--n-surface);
        color: var(--n-text);
        width: 220px;
        max-width: 40vw;
      }
      .search button {
        border: 0;
        background: none;
        font-size: 18px;
        cursor: pointer;
      }
      .nohits {
        grid-column: 1 / -1;
        padding: 24px;
        color: var(--n-muted);
        font-weight: 600;
      }
      .missing {
        margin-left: 0;
        border-radius: 20px;
        height: 44px;
        padding: 0 16px;
        display: flex;
        align-items: center;
        font-weight: 700;
        background: var(--n-green-bg);
        color: var(--n-accent-text);
      }
      .missing[data-some] {
        background: var(--n-red-bg);
        color: var(--n-red-text);
      }
      .lockbtn {
        width: 44px;
        height: 44px;
        border-radius: 22px;
        border: 1.5px solid var(--n-line);
        background: var(--n-surface);
        font-size: 20px;
      }
      .lockbtn.locked {
        background: var(--n-inverse);
        border-color: var(--n-inverse);
      }
      .lockbtn.capture {
        background: var(--n-green-bg);
        border-color: var(--n-green);
      }
      .lockbtn.edit {
        background: var(--n-yellow-bg);
        border-color: var(--n-yellow);
      }
      .banner.capture {
        background: var(--n-green-bg);
        color: var(--n-accent-text);
      }
      .banner.edit {
        background: var(--n-yellow-bg);
        color: var(--n-yellow-text);
      }
      nachschub-press {
        display: block;
        touch-action: manipulation;
        user-select: none;
        -webkit-user-select: none;
      }
      .banner.locked {
        background: var(--n-green-bg);
        color: var(--n-accent-text);
      }
      .grid {
        --cols: 6;
        flex: 1;
        min-height: 0;
        display: grid;
        gap: 14px;
        margin-top: 10px;
        grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
        grid-template-rows: repeat(var(--rows), minmax(${G`${se}px`}, 1fr));
        overflow: auto;
      }
      .addtile {
        min-height: ${G`${se}px`};
        border: 2px dashed var(--n-line);
        border-radius: 16px;
        background: transparent;
        color: var(--n-muted);
        font-size: 44px;
        font-weight: 300;
        cursor: pointer;
      }
      .add-wrap {
        width: min(92vw, 460px);
        max-height: 92vh;
        overflow: auto;
        background: var(--n-bg);
        border-radius: 16px;
        padding: 12px;
        box-sizing: border-box;
      }
      .grid nachschub-tile {
        min-height: ${G`${se}px`};
      }
      /* locked: still readable (looking is allowed), only visibly calmer */
      .grid.dim {
        filter: saturate(0.55);
        opacity: 0.88;
      }
      @container (max-width: 900px) {
        .grid {
          --cols: 4;
        }
      }
      /* phone: title, search, status and lock in one row; the group chips
         below in a single row to swipe instead of four wrapped rows */
      @container (max-width: 700px) {
        .head {
          gap: 10px;
        }
        .chips {
          order: 10;
          flex: 1 1 100%;
          flex-wrap: nowrap;
          overflow-x: auto;
          scrollbar-width: none;
          margin: 0 -16px;
          padding: 2px 16px;
          scroll-padding: 0 16px;
          -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 16px, #000 calc(100% - 24px), transparent);
          mask-image: linear-gradient(90deg, transparent 0, #000 16px, #000 calc(100% - 24px), transparent);
        }
        .chips::-webkit-scrollbar {
          display: none;
        }
        .chips .chip {
          flex: none;
          white-space: nowrap;
        }
        .search.open {
          flex: 1 1 0;
          min-width: 0;
        }
        .search input {
          width: auto;
          flex: 1 1 0;
          min-width: 0;
          max-width: none;
        }
        .head.searching h1 {
          display: none;
        }
        .missing {
          padding: 0 12px;
          white-space: nowrap;
        }
      }
      @container (max-width: 520px) {
        .grid {
          --cols: 3;
        }
        h1 {
          font-size: 28px;
        }
        .foot {
          flex-direction: column;
        }
        .tile .count {
          font-size: 14px;
        }
        .tile .meta {
          gap: 4px;
        }
        .tile .mhd {
          font-size: 11px;
          padding: 1px 6px;
        }
        .addtile {
          min-height: 120px;
        }
      }
      .foot {
        display: flex;
        gap: 24px;
        margin-top: 12px;
        align-items: flex-start;
      }
      .left {
        flex: 1;
        min-width: 0;
        display: grid;
        gap: 8px;
      }
      .bar-slot {
        min-height: 0;
      }
      .undo-bar {
        position: relative;
        display: flex;
        align-items: center;
        gap: 14px;
        background: var(--n-inverse);
        color: var(--n-on-inverse);
        border-radius: 16px;
        padding: 12px 16px;
        font-size: 20px;
        font-weight: 700;
      }
      .undo-bar .txt {
        flex: 1;
      }
      .undo-bar button {
        background: #f2c12e;
        color: var(--n-text);
        border: 0;
        border-radius: 12px;
        padding: 14px 24px;
        font-weight: 700;
        font-size: 18px;
        cursor: pointer;
      }
      .ring {
        width: 28px;
        height: 28px;
        transform: rotate(-90deg);
      }
      .ring circle {
        fill: none;
        stroke: #f2c12e;
        stroke-width: 4;
        stroke-dasharray: 94.25;
        stroke-dashoffset: 0;
        animation: n-ring 5s linear forwards;
      }
      @keyframes n-ring {
        to {
          stroke-dashoffset: 94.25;
        }
      }
      .reorder {
        background: var(--n-dark);
        color: #fff;
        border: 0;
        border-radius: 14px;
        padding: 16px;
        font-size: 17px;
        font-weight: 700;
        cursor: pointer;
      }
      .hint {
        font-size: 12px;
        color: var(--n-muted);
      }
      .history {
        min-width: 0;
        padding: 4px 16px 16px;
      }
      .history h2 {
        margin: 0 0 8px;
        font-size: 18px;
      }
      .history ul {
        list-style: none;
        margin: 0;
        padding: 0;
      }
      .history li {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        align-items: center;
        gap: 12px;
        padding: 10px 0;
        border-top: 1px solid var(--n-border);
      }
      .history .what {
        font-size: 16px;
        font-weight: 600;
        overflow-wrap: anywhere;
      }
      .history .meta {
        font-size: 13px;
        color: var(--n-muted);
        margin-top: 2px;
      }
      .histbtn {
        border: 0;
        background: none;
        font: inherit;
        font-weight: 700;
        color: var(--n-green, #2f5d3a);
        cursor: pointer;
        margin-left: 8px;
        padding: 4px 6px;
      }
      .history button {
        border: 1.5px solid var(--n-line);
        background: var(--n-surface);
        color: var(--n-text);
        font-size: 15px;
        border-radius: 10px;
        padding: 8px 10px;
        font-weight: 700;
        cursor: pointer;
      }
      .scan-overlay {
        position: fixed;
        inset: 0;
        background: #1a1f1c99;
        z-index: 90;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .scan-overlay nachschub-scan-flow {
        width: min(92vw, 460px);
        max-height: 92vh;
        overflow: auto;
      }
    `
];
let ge = jt;
customElements.define("nachschub-vorrat-card", ge);
const Ci = [
  "Brot & Backwaren",
  "Butter",
  "Fleisch & Wurst",
  "Genuss",
  "Getränke",
  "Haushalt",
  "Konservendosen",
  "Milchprodukte",
  "Obst & Gemüse",
  "Saucen & Gewürze",
  "Tiefkühl",
  "Trockenware"
], Gt = class Gt extends V {
  constructor() {
    super(), this.lang = "de", this._busy = !1, this._error = "", this._done = 0;
  }
  connectedCallback() {
    super.connectedCallback(), this._rows || this._load();
  }
  async _load() {
    this._busy = !0;
    try {
      const t = await this.api.suggestGroups();
      this._rows = t.map((e) => ({ ...e, ziel: e.vorschlag ?? "", an: !!e.vorschlag && e.vorschlag !== e.gruppe })).sort((e, s) => e.name.localeCompare(s.name));
    } catch (t) {
      this._error = t instanceof Error ? t.message : String(t);
    } finally {
      this._busy = !1;
    }
  }
  _set(t, e) {
    this._rows = this._rows.map((s) => s.id === t ? { ...s, ...e } : s);
  }
  _changes() {
    return (this._rows ?? []).filter((t) => t.an && t.ziel.trim() && t.ziel.trim() !== t.gruppe);
  }
  async _apply() {
    const t = this._changes();
    this._busy = !0, this._done = 0;
    try {
      for (const e of t)
        await this.api.updateItem(e.id, { gruppe: e.ziel.trim() }), this._done += 1;
      this.dispatchEvent(new CustomEvent("close", { detail: { n: t.length }, bubbles: !0, composed: !0 }));
    } catch (e) {
      this._error = e instanceof Error ? e.message : String(e);
    } finally {
      this._busy = !1;
    }
  }
  _close() {
    this.dispatchEvent(new CustomEvent("close", { detail: { n: 0 }, bubbles: !0, composed: !0 }));
  }
  _row(t) {
    const e = this.lang;
    return c`<label class="row ${t.an ? "on" : ""}" data-group-row=${t.id}>
      <input type="checkbox" .checked=${t.an} @change=${(s) => this._set(t.id, { an: s.target.checked })} />
      <div class="txt">
        <div class="nm">${t.name}</div>
        <div class="sub">${t.gruppe ?? n("no_group", e)} →
          ${t.quelle ? c`<span class="src">${n(t.quelle === "ean" ? "group_src_ean" : "group_src_name", e)}</span>` : x}</div>
      </div>
      <input class="field ziel" list="nachschub-groups" .value=${t.ziel} placeholder=${n("group_none_found", e)}
        @input=${(s) => {
      const i = s.target.value;
      this._set(t.id, { ziel: i, an: i.trim() !== "" && i.trim() !== t.gruppe });
    }} />
    </label>`;
  }
  render() {
    const t = this.lang, e = this._rows ?? [], s = e.filter((_) => _.vorschlag !== _.gruppe || !_.vorschlag), i = e.filter((_) => _.vorschlag && _.vorschlag === _.gruppe), a = this._changes().length, o = [.../* @__PURE__ */ new Set([...Ci, ...e.map((_) => _.gruppe).filter((_) => !!_)])].sort();
    return c`<div class="sort">
      <div class="top"><button class="btn" data-group-close @click=${() => this._close()}>←</button>
        <b>${n("group_sort", t)}</b></div>
      <div class="hint">${n("group_sort_hint", t)}</div>
      ${this._error ? c`<div class="err">${this._error}</div>` : x}
      ${!this._rows && this._busy ? c`<div class="hint" data-group-loading>${n("group_loading", t)}</div>` : x}
      <datalist id="nachschub-groups">${o.map((_) => c`<option value=${_}></option>`)}</datalist>
      <div class="list">${s.map((_) => this._row(_))}</div>
      ${i.length ? c`<div class="hint" data-group-fine>${n("group_fine", t, { n: i.length })}</div>` : x}
      ${this._rows ? c`<button class="btn primary apply" data-group-apply ?disabled=${this._busy || a === 0} @click=${() => this._apply()}>
            ${this._busy && a ? `${this._done} / ${a}` : n("group_apply", t, { n: a })}</button>` : x}
    </div>`;
  }
};
Gt.properties = {
  api: { attribute: !1 },
  lang: {},
  _rows: { state: !0 },
  _busy: { state: !0 },
  _error: { state: !0 },
  _done: { state: !0 }
}, Gt.styles = [
  st,
  it,
  G`
      .sort {
        display: grid;
        gap: 10px;
        container-type: inline-size;
      }
      .top {
        display: flex;
        gap: 12px;
        align-items: center;
        font-size: 18px;
      }
      .hint {
        font-size: 13px;
        color: var(--n-muted);
      }
      .err {
        color: var(--n-red-text);
        background: var(--n-red-bg);
        padding: 8px 12px;
        border-radius: 10px;
      }
      .list {
        display: grid;
        gap: 8px;
      }
      .row {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr) minmax(0, 1.1fr);
        gap: 10px;
        align-items: center;
        padding: 8px 10px;
        border: 1.5px solid var(--n-line);
        border-radius: 12px;
        background: var(--n-surface);
      }
      .row.on {
        border-color: color-mix(in srgb, var(--n-green) 45%, var(--n-surface));
        background: var(--n-green-bg);
      }
      .row input[type="checkbox"] {
        width: 22px;
        height: 22px;
        accent-color: var(--n-green);
      }
      .nm {
        font-weight: 700;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .sub {
        font-size: 12px;
        color: var(--n-muted);
      }
      .src {
        opacity: 0.8;
      }
      .field {
        font-size: 16px;
        padding: 10px;
        border: 1.5px solid var(--n-line);
        border-radius: 10px;
        background: var(--n-surface);
        color: var(--n-text);
        min-width: 0;
      }
      .apply {
        position: sticky;
        bottom: 8px;
      }
      @container (max-width: 520px) {
        .row {
          grid-template-columns: auto minmax(0, 1fr);
        }
        .ziel {
          grid-column: 2;
        }
      }
    `
];
let _e = Gt;
customElements.get("nachschub-group-sort") || customElements.define("nachschub-group-sort", _e);
function Ti(r) {
  if (!/^\d{7,}$/.test(r)) return "";
  const e = [...r.slice(0, -1)].map(Number).reverse().reduce((s, i, a) => s + i * (a % 2 === 0 ? 3 : 1), 0);
  return String((10 - e % 10) % 10);
}
function Bi(r) {
  const t = vs(r), e = Me(r), s = t ? [`GS1-Daten erkannt → EAN ${t}`] : [];
  e != null && e.mhd && s.push(`  MHD: ${e.mhd}`), (e == null ? void 0 : e.kg) !== void 0 && s.push(`  Gewicht: ${e.kg} kg`), (e == null ? void 0 : e.preis) !== void 0 && s.push(`  Preis: ${e.preis.toFixed(2)}`), e != null && e.charge && s.push(`  Charge: ${e.charge}`);
  const i = t ?? r, a = /^\d+$/.test(i), o = [
    ...s,
    `Code: "${i}" (${i.length} Zeichen)`,
    `Nur Ziffern: ${a ? "ja" : "nein"}`
  ];
  if (a) {
    o.push(`Länge ${i.length}: ${[8, 12, 13, 14].includes(i.length) ? "gültige EAN-Länge" : "keine EAN-Länge (8/12/13/14)"}`), o.push(`Erstes Zeichen: ${i[0]}`);
    const _ = Ti(i);
    o.push(`Prüfziffer: ${i.slice(-1)} (erwartet ${_}) → ${Tt(i) ? "gültig" : "UNGÜLTIG"}`), i.length === 13 && i[0] === "2" && o.push(`Gewichtsware (Präfix 2): Artikelteil = ${i.slice(0, 7)}, Rest = ${i.slice(7)}`);
  }
  return o;
}
const Kt = class Kt extends V {
  constructor() {
    super(), this.lang = "de", this._code = "", this._report = "", this._busy = !1;
  }
  _env() {
    var s;
    const t = xi((s = this.api) == null ? void 0 : s.hass), e = vi();
    return [
      `Companion-App-Bus: ${t.externalBus ? "ja" : "nein"}, hasBarCodeScanner: ${JSON.stringify(t.hasBarCodeScanner)}, BarcodeDetector: ${t.barcodeDetector ? "ja" : "nein"}`,
      e ? `Letzter Scan ${e.at} (${e.via}): ${e.raw}` : "Noch kein Scan in dieser Sitzung."
    ];
  }
  async _scan() {
    var e;
    const t = await $s((e = this.api) == null ? void 0 : e.hass, { title: n("diag", this.lang), description: n("diag_hint", this.lang) });
    t.status === "ok" ? (this._code = t.raw ?? t.code, await this._check()) : this._report = [...this._env(), `Scan: ${t.status}`].join(`
`);
  }
  async _check() {
    const t = this._code.trim(), e = vs(t) ?? t;
    this._busy = !0;
    const s = [...this._env(), "", ...Bi(t)];
    if (e && Tt(e))
      try {
        const i = await this.api.lookupBarcode(e);
        s.push("", "Abfrage: " + JSON.stringify(i));
      } catch (i) {
        s.push("", "Abfrage-Fehler: " + (i instanceof Error ? i.message : String(i)));
      }
    else e && s.push("", "Abfrage übersprungen (keine gültige EAN)");
    this._report = s.join(`
`), this._busy = !1;
  }
  async _copy() {
    try {
      await navigator.clipboard.writeText(this._report);
    } catch {
    }
  }
  render() {
    const t = this.lang;
    return c`<div class="diag">
      <div class="top"><button class="btn" data-diag-close @click=${() => this.dispatchEvent(new CustomEvent("close", { bubbles: !0, composed: !0 }))}>←</button>
        <b>${n("diag", t)}</b></div>
      <div class="hint">${n("diag_hint", t)}</div>
      <div class="row-actions">
        <button class="btn primary" data-diag-scan @click=${() => this._scan()}>${n("diag_scan", t)}</button>
      </div>
      <input class="field" data-diag-input inputmode="numeric" autocomplete="off" .value=${this._code} placeholder="EAN"
        @input=${(e) => this._code = e.target.value} />
      <div class="row-actions">
        <button class="btn" data-diag-check ?disabled=${this._busy} @click=${() => this._check()}>${n("diag_check", t)}</button>
        <button class="btn" data-diag-copy @click=${() => this._copy()}>${n("diag_copy", t)}</button>
      </div>
      <pre data-diag-report>${this._report || this._env().join(`
`)}</pre>
    </div>`;
  }
};
Kt.properties = {
  api: { attribute: !1 },
  lang: {},
  _code: { state: !0 },
  _report: { state: !0 },
  _busy: { state: !0 }
}, Kt.styles = [
  st,
  it,
  G`
      .diag {
        display: grid;
        gap: 10px;
      }
      .top {
        display: flex;
        gap: 12px;
        align-items: center;
        font-size: 18px;
      }
      .hint {
        font-size: 12px;
        color: var(--n-muted);
      }
      .field {
        font-size: 16px;
        padding: 12px;
        border: 1.5px solid var(--n-line);
        border-radius: 12px;
        background: var(--n-surface);
        color: var(--n-text);
      }
      pre {
        background: var(--n-surface);
        border: 1.5px solid var(--n-line);
        border-radius: 12px;
        padding: 12px;
        font-size: 12px;
        white-space: pre-wrap;
        word-break: break-all;
        user-select: text;
        -webkit-user-select: text;
        margin: 0;
      }
    `
];
let me = Kt;
customElements.define("nachschub-scan-diag", me);
const ys = "nachschub-store", zi = () => {
  try {
    return localStorage.getItem(ys) ?? "";
  } catch {
    return "";
  }
}, Wt = class Wt extends X {
  constructor() {
    super(), this._view = "list", this._menu = !1, this._store = zi(), this._checked = /* @__PURE__ */ new Set(), this._q = "", this._allQ = "", this._fromSearch = !1;
  }
  static getStubConfig() {
    return {};
  }
  _byId(t) {
    var e;
    return (e = this._snap) == null ? void 0 : e.items.find((s) => s.id === t);
  }
  _setStore(t) {
    this._store = t;
    try {
      localStorage.setItem(ys, t);
    } catch {
    }
  }
  /** " · 3" when items are missing for this shop ("" = all), else "". */
  _countLabel(t) {
    const e = this._snap;
    if (!e) return "";
    const s = e.missing.filter((i) => !this._taken(i)).map((i) => this._byId(i)).filter((i) => !!i && (t === "" || i.laeden.length === 0 || i.laeden.includes(t))).length;
    return s > 0 ? ` · ${s}` : "";
  }
  /** In a basket already: the own one or someone else's (not bought twice). */
  _taken(t) {
    const e = this._snap;
    return !!e && (e.basket.includes(t) || (e.basket_andere ?? []).includes(t));
  }
  /** "Angelika: 2, Andy: 1" */
  _othersLabel(t) {
    return (t.korb_andere ?? []).map((e) => `${e.name}: ${e.menge}`).join(", ");
  }
  _visibleHere(t) {
    return !this._store || t.laeden.length === 0 || t.laeden.includes(this._store);
  }
  async _bought(t, e, s) {
    if (!this._connected) return;
    const i = await this.run(() => this.api.putInBasket(t.id, e, s));
    if (!(i && s)) {
      if (i && (t.verderblich || t.haltbarkeit_tage !== null)) {
        const a = t.haltbarkeit_tage ?? 5;
        this._mhd = { item: t, days: a, date: Nt(ae(/* @__PURE__ */ new Date(), a)) };
      }
    }
  }
  /** Pieces/packs to buy by default: one pack for multi-packs, else up to the target. */
  _packs(t) {
    return t.gebinde > 1 ? 1 : Math.max(1, t.soll - t.bestand);
  }
  _say(t, e, s, i = 4e3) {
    this._toast = { text: t, itemId: e, undo: s }, clearTimeout(this._toastTimer), e || (this._toastTimer = setTimeout(() => this._toast = void 0, i));
  }
  /** Undo for "into the basket": take it out again. */
  _undoBuy(t) {
    return () => this.run(() => this.api.takeFromBasket(t));
  }
  /** A barcode scanned while shopping: tick the item off. */
  async _scanned(t) {
    var h, T;
    const e = this._byId(t);
    if (!e) return;
    const s = this.lang, i = e.name;
    if (e.status !== "aktiv") return this._say(n("toast_inactive", s, { name: i }));
    const a = n("toast_home", s, { a: e.bestand, b: e.soll });
    if ((h = this._snap) != null && h.basket.includes(t)) return this._say(`${n("toast_in_basket", s, { name: i })} · ${a}`);
    if (!((T = this._snap) != null && T.missing.includes(t))) return this._say(`${n("toast_not_missing", s, { name: i })} · ${a}`, t);
    const o = this._scanInfo;
    this._scanInfo = void 0, await this._bought(e, void 0, o == null ? void 0 : o.mhd);
    const _ = o != null && o.mhd ? ` · MHD ${vt(/* @__PURE__ */ new Date(o.mhd + "T00:00"), s)}` : "";
    this._say(`${n("toast_bought", s, { name: i })} · ${a}${_}`);
  }
  /** A new item created while shopping: straight into the basket. */
  async _created(t) {
    const e = this._scanInfo;
    this._scanInfo = void 0, await this._bought(t, void 0, e == null ? void 0 : e.mhd), this._say(n("toast_bought", this.lang, { name: t.name }), void 0, this._undoBuy(t.id));
  }
  /** Search hit or quick pick: into the basket, with undo. */
  async _quickBuy(t) {
    if (!this._connected) return;
    const e = this.lang;
    await this._bought(t), this._say(n("added_to_basket", e, { name: t.name, a: t.bestand, b: t.soll }), void 0, this._undoBuy(t.id)), this._q = "";
  }
  _searchPanel() {
    const t = this.lang, e = this._snap, s = new Set((e == null ? void 0 : e.basket) ?? []), i = ((e == null ? void 0 : e.items) ?? []).filter((_) => _.status === "aktiv"), a = this._q.trim().toLowerCase();
    let o;
    if (a) {
      const _ = i.filter((h) => h.name.toLowerCase().includes(a) || (h.gruppe ?? "").toLowerCase().includes(a)).slice(0, 20);
      o = c`<div class="hits">
        ${_.map((h) => {
        var T;
        return c`<div class="row hit" data-hit=${h.id}>
          ${Z(h, this.photoOf(h), 44)}
          <div class="txt"><div class="nm">${h.name}</div>
            <div class="sub">${n("have_target", t, { b: h.bestand, s: h.soll })}</div></div>
          ${s.has(h.id) ? c`<span class="pill">${n("in_basket_pill", t)}</span>` : (T = h.korb_andere) != null && T.length ? c`<span class="pill who">${this._othersLabel(h)}</span>
                <button class="check addbtn" data-hit-add aria-label=${h.name} @click=${() => this._quickBuy(h)}>+</button>` : c`<button class="check addbtn" data-hit-add aria-label=${h.name} @click=${() => this._quickBuy(h)}>+</button>`}
        </div>`;
      })}
        <button class="btn create" data-create @click=${() => {
        this._prefill = { name: this._q.trim() }, this._fromSearch = !0, this._view = "add";
      }}>
          ${n("create_named", t, { q: this._q.trim() })}</button>
      </div>`;
    } else {
      const _ = i.filter((h) => h.gekauft && !h.ean && !s.has(h.id)).sort((h, T) => (T.gekauft ?? "").localeCompare(h.gekauft ?? "")).slice(0, 10);
      o = _.length ? c`<div class="recent"><div class="section">${n("recent_bought", t)}</div>
            <div class="chips-wrap">${_.map((h) => c`<button class="chipx qb" data-recent=${h.id}
              @click=${() => this._quickBuy(h)}><span class="qs">${pt(h.symbol)}</span> ${h.name}</button>`)}</div></div>` : x;
    }
    return c`<div class="searchpanel">
      <input class="field" data-search-input type="text" inputmode="search" enterkeyhint="search" autocomplete="off"
        autocapitalize="off" spellcheck="false" .value=${this._q} placeholder=${n("search_items", t)}
        @input=${(_) => this._q = _.target.value} />
      ${o}
    </div>`;
  }
  /** Out of the basket again; the toast can put it back with amount and date. */
  async _uncheck(t) {
    if (!this._connected) return;
    const e = t.korb ?? void 0, s = t.korb_mhd ?? void 0;
    await this.run(() => this.api.takeFromBasket(t.id)) && this._say(
      n("toast_out_of_basket", this.lang, { name: t.name }),
      void 0,
      () => this.run(() => this.api.putInBasket(t.id, e, s))
    );
  }
  /** Book the basket; one undo takes the whole purchase back. */
  async _finish() {
    if (!this._connected) return;
    let t = null;
    if (await this.run(async () => t = await this.api.finishShopping()) && t) {
      const s = t;
      this._say(n("toast_finished", this.lang), void 0, () => this.run(() => this.api.undo(s)), 1e4);
    }
  }
  async _saveAmount() {
    const t = this._amount;
    if (!t || t.n < 1) return;
    this._amount = void 0;
    const e = t.item.gebinde;
    await this._bought(t.item, e > 1 ? t.n * e : t.n);
  }
  _mhdIso() {
    const t = this._mhd;
    return t.days === "date" ? t.date : Nt(ae(/* @__PURE__ */ new Date(), t.days));
  }
  async _saveMhd() {
    var i;
    const t = this._mhd;
    if (!t) return;
    const e = this._mhdIso();
    this._mhd = void 0;
    const s = ((i = this._byId(t.item.id)) == null ? void 0 : i.korb) ?? void 0;
    await this.run(() => this.api.putInBasket(t.item.id, s, e));
  }
  /** Instant amount change in the basket (packs for multi-packs). */
  _setBasket(t, e) {
    if (!this._connected || e < 0) return;
    if (e === 0) {
      this._uncheck(t);
      return;
    }
    const s = Math.max(1, t.gebinde);
    this.run(() => this.api.putInBasket(t.id, e * s));
  }
  _row(t, e) {
    const s = this.lang;
    return c`<div class="row ${e}" data-row=${t.id}>
      ${Z(t, this.photoOf(t), 52)}
      <div class="txt">
        <div class="nm">${t.name}</div>
        <div class="sub">${e === "basket" ? n("basket_now", s, { a: t.bestand, b: `${t.soll}${Bt(t)}`, k: t.korb ?? 0 }) : n("have_target", s, { b: t.bestand, s: `${t.soll}${Bt(t)}` })}${t.gebinde > 1 ? " · " + n("pack_of", s, { n: this._packs(t), g: t.gebinde }) : ""}</div>
        ${e === "basket" ? c`<nachschub-stepper compact data-basket-step .min=${0}
              .value=${Math.max(1, Math.round((t.korb ?? 1) / Math.max(1, t.gebinde)))}
              @change=${(i) => this._setBasket(t, i.detail)}></nachschub-stepper>` : x}
      </div>
      ${e === "missing" ? c`<div class="qty" data-qty @click=${() => this._amount = { item: t, n: this._packs(t) }}>${this._packs(t)}</div>` : x}
      <nachschub-press
        @press-tap=${() => e === "missing" ? this._bought(t) : this._uncheck(t)}
        @press-long=${() => e === "missing" && (this._amount = { item: t, n: this._packs(t) })}>
        <button class="check ${e === "basket" ? "done" : ""}" aria-label=${t.name}>${e === "basket" ? "✓" : ""}</button>
      </nachschub-press>
    </div>`;
  }
  _allItems() {
    var i;
    const t = this.lang, e = this._allQ.trim().toLowerCase(), s = (((i = this._snap) == null ? void 0 : i.items) ?? []).filter(
      (a) => !e || a.name.toLowerCase().includes(e) || (a.gruppe ?? "").toLowerCase().includes(e)
    );
    return c`<div class="all-items">
      <button class="btn" data-back @click=${() => {
      this._view = "list", this._allQ = "";
    }}>←</button>
      <input class="field" data-all-search type="text" inputmode="search" enterkeyhint="search" autocomplete="off"
        autocapitalize="off" spellcheck="false" .value=${this._allQ} placeholder=${n("search_items", t)}
        @input=${(a) => this._allQ = a.target.value} />
      ${s.map(
      (a) => c`<div class="row" data-row=${a.id}>
          ${Z(a, this.photoOf(a), 44)}
          <div class="txt"><div class="nm">${a.name}</div>
            <div class="sub">${[
        a.status === "aktiv" ? "" : n(a.status === "pausiert" ? "paused" : "archived", t),
        a.nachkauf === !1 ? n("stock_only", t) : ""
      ].filter(Boolean).join(" · ")}</div></div>
          ${a.status === "aktiv" ? c`<button class="btn small" data-pause @click=${() => this.run(() => this.api.updateItem(a.id, { status: "pausiert" }))}>${n("pause", t)}</button>` : c`<button class="btn small" data-reactivate @click=${() => this.run(() => this.api.updateItem(a.id, { status: "aktiv" }))}>${n("reactivate", t)}</button>`}
        </div>`
    )}
    </div>`;
  }
  async _checkAll() {
    var e;
    const t = (((e = this._snap) == null ? void 0 : e.items) ?? []).filter((s) => s.status === "aktiv" && !this._checked.has(s.id));
    for (const s of t) {
      if (!await this.run(() => this.api.checkStock(s.id))) return;
      this._checked = new Set(this._checked).add(s.id);
    }
  }
  _countView() {
    var a;
    const t = this.lang, e = (((a = this._snap) == null ? void 0 : a.items) ?? []).filter((o) => o.status === "aktiv"), s = e.filter((o) => this._checked.has(o.id)).length, i = (o) => this._checked = new Set(this._checked).add(o);
    return c`<div class="count">
      <div class="count-banner"><span>${n("count_title", t)}</span>
        <span data-progress>${n("checked_n", t, { a: s, b: e.length })}</span></div>
      <div class="progress"><div class="pbar" data-pbar=${e.length ? Math.round(s / e.length * 100) : 0}></div></div>
      <div class="hint">${n("count_hint", t)}</div>
      <div class="count-list">
        ${e.map(
      (o) => c`<div class="row ${this._checked.has(o.id) ? "ok" : ""}" data-row=${o.id}>
            ${Z(o, this.photoOf(o), 44)}
            <div class="txt"><div class="nm">${o.name}</div><div class="sub">Soll ${o.soll}</div></div>
            <nachschub-stepper compact .value=${o.bestand} .min=${0}
              @change=${async (_) => {
        await this.run(() => this.api.setStock(o.id, _.detail)) && i(o.id);
      }}></nachschub-stepper>
            <button class="check ${this._checked.has(o.id) ? "done" : ""}" data-ok aria-label="stimmt"
              @click=${async () => {
        await this.run(() => this.api.checkStock(o.id)) && i(o.id);
      }}>${this._checked.has(o.id) ? "✓" : ""}</button>
          </div>`
    )}
      </div>
      <div class="count-foot row-actions">
        <button class="btn" data-finish-count @click=${() => {
      this._view = "list";
    }}>${n("finish", t)}</button>
        <button class="btn primary" data-all-ok @click=${() => this._checkAll()}>${n("all_ok", t)}</button>
      </div>
    </div>`;
  }
  /** Nothing to buy: friendly hint plus expiry and last-shopping info. */
  _empty() {
    var _;
    const t = this.lang, e = this._snap, s = (e == null ? void 0 : e.warn_tage) ?? 3, i = ((e == null ? void 0 : e.items) ?? []).filter((h) => h.status === "aktiv" && h.mhd && ft(h.mhd) <= s && h.bestand > 0).sort((h, T) => (h.mhd ?? "").localeCompare(T.mhd ?? ""))[0], a = e != null && e.shopping_finished_at ? new Date(e.shopping_finished_at) : null, o = a && !Number.isNaN(a.getTime());
    return c`<div class="lists empty" data-empty>
      <div class="big">${pt("nachschub:tuete")}</div>
      <h2>${n("all_there", t)}</h2>
      <p>${n("all_there_hint", t)}</p>
      ${i ? c`<div class="info warn" data-soon>${Z(i, this.photoOf(i), 44)}
            <div><b>${n("expiry_soon", t, { name: i.name })}</b>
              <small>${((_ = Se(i.mhd, t)) == null ? void 0 : _.text) ?? vt(/* @__PURE__ */ new Date(i.mhd + "T00:00"), t)}</small></div></div>` : x}
      ${o ? c`<div class="info" data-last><div><b>${n("last_shopping", t, { d: vt(a, t) })}</b></div></div>` : x}
    </div>`;
  }
  _list() {
    const t = this.lang, e = this._snap, s = e ? e.missing.filter((C) => !this._taken(C)).map((C) => this._byId(C)).filter((C) => !!C) : [], i = s.filter((C) => this._visibleHere(C)), a = s.filter((C) => !this._visibleHere(C)), o = e ? e.basket.map((C) => this._byId(C)).filter((C) => !!C) : [], _ = e ? (e.basket_andere ?? []).map((C) => this._byId(C)).filter((C) => !!C) : [], h = [...new Set(a.flatMap((C) => C.laeden))], T = i.length + o.length;
    if (this._q.trim() !== "") return this._searchPanel();
    if (T === 0 && a.length === 0 && _.length === 0) return c`<div class="lists">${this._searchPanel()}${this._empty()}</div>`;
    const A = /* @__PURE__ */ new Map();
    for (const C of i) A.set(C.gruppe ?? "", [...A.get(C.gruppe ?? "") ?? [], C]);
    const L = [...A.keys()].sort((C, U) => C === "" ? 1 : U === "" ? -1 : C.localeCompare(U)), F = L.some((C) => C !== "");
    return c`<div class="lists">
      ${this._searchPanel()}
      ${T > 0 ? c`<div class="prog" data-progress-card><b>${n("progress_n", t, { a: o.length, b: T })}</b>
            <div class="ibar"><i data-w=${Math.round(o.length / T * 100)}></i></div></div>` : x}
      <div class="missing-list">${L.map((C) => c`<div class="grpblock">
        ${F ? c`<div class="grp"><span>${C || n("no_group", t)}</span><span>${A.get(C).length}</span></div>` : x}
        ${A.get(C).map((U) => this._row(U, "missing"))}</div>`)}</div>
      ${o.length || !_.length ? c`<div class="section">${n(_.length ? "in_basket_mine" : "in_basket", t)} (${o.length})</div>` : x}
      <div class="basket-list">${o.map((C) => this._row(C, "basket"))}</div>
      ${_.length ? c`<div class="section">${n("in_basket_others", t)} (${_.length})</div>
            <div class="others-list">${_.map((C) => c`<div class="row other" data-other=${C.id}>
              ${Z(C, this.photoOf(C), 44)}
              <div class="txt"><div class="nm">${C.name}</div>
                <div class="sub">${n("have_target", t, { b: C.bestand, s: C.soll })}</div></div>
              <span class="pill who">${this._othersLabel(C)}</span>
            </div>`)}</div>` : x}
      <div class="hidden-slot">
        ${a.length ? c`<div class="hidden-note"><span>${n("only_at", t, { n: a.length, shops: h.join(", ") })}</span>
              <button data-show-all @click=${() => this._setStore("")}>${n("show_all", t)}</button></div>` : x}
      </div>
    </div>`;
  }
  render() {
    const t = this.lang, e = this._snap, s = (e == null ? void 0 : e.shops) ?? [], i = (e == null ? void 0 : e.basket.length) ?? 0;
    return c`<div class="root">
      <div class="head">
        <h1>${n("shopping", t)}</h1>
        <div class="hbtns">
          <button class="menu-btn" data-scan-buy aria-label=${n("scan_buy", t)}
            @click=${() => {
      this._menu = !1, this._view = "scanbuy";
    }}>▦</button>
          <button class="menu-btn" data-menu aria-label="Menü" @click=${() => this._menu = !this._menu}>⋯</button>
        </div>
      </div>
      <div class="menu-slot">
        ${this._menu ? c`<div class="menu">
              <button data-menu-action="add_item" @click=${() => {
      this._menu = !1, this._view = "add";
    }}>${n("add_item", t)}</button>
              <button data-menu-action="scan_item" @click=${() => {
      this._menu = !1, this._view = "scan";
    }}>${n("scan_item", t)}</button>
              <button data-menu-action="count_mode" @click=${() => {
      this._menu = !1, this._checked = /* @__PURE__ */ new Set(), this._view = "count";
    }}>${n("count_mode", t)}</button>
              <button data-menu-action="all_items" @click=${() => {
      this._menu = !1, this._view = "all";
    }}>${n("all_items", t)}</button>
              <button data-menu-action="group_sort" @click=${() => {
      this._menu = !1, this._view = "groups";
    }}>${n("group_sort", t)}</button>
              <button data-menu-action="diag" class="muted" @click=${() => {
      this._menu = !1, this._view = "diag";
    }}>${n("diag", t)}</button>
            </div>` : x}
      </div>
      <div class="stores">
        ${s.length && this._view === "list" ? ["", ...s].map((a) => c`<button class="chipx ${this._store === a ? "on" : ""}" data-store=${a}
              @click=${() => this._setStore(a)}>${(a === "" ? n("all", t) : a) + this._countLabel(a)}</button>`) : x}
      </div>
      <div class="notices">
        ${this._connected ? x : c`<div class="banner">${n("disconnected", t)}</div>`}
        ${this._error ? c`<div class="error">${n("action_failed", t)}: ${this._error}</div>` : x}
        ${this._toast ? c`<div class="toast" data-toast><span>${this._toast.text}</span>
              ${this._toast.itemId ? c`<button data-toast-buy @click=${() => {
      const a = this._toast.itemId;
      this._toast = void 0;
      const o = this._byId(a);
      o && this._bought(o);
    }}>${n("buy_anyway", t)}</button>` : x}
              ${this._toast.undo ? c`<button data-toast-undo @click=${() => {
      const a = this._toast.undo;
      this._toast = void 0, a();
    }}>${n("undo", t)}</button>` : x}
              <button data-toast-close aria-label=${n("close", t)} @click=${() => this._toast = void 0}>✕</button></div>` : x}
      </div>
      <div class="body">
        ${this._view === "add" ? c`<nachschub-artikel-form .api=${this.api} .lang=${t} .groups=${wt((e == null ? void 0 : e.items) ?? [])}
              .shops=${s} .prefill=${this._prefill}
              @saved=${(a) => {
      this._fromSearch && this._quickBuy(a.detail);
    }}
              @close=${() => {
      this._view = "list", this._fromSearch = !1, this._prefill = void 0;
    }}></nachschub-artikel-form>` : this._view === "scanbuy" ? c`<nachschub-scan-flow .api=${this.api} .lang=${t} .items=${(e == null ? void 0 : e.items) ?? []} .shops=${s} mode="buy"
                @scan-info=${(a) => this._scanInfo = a.detail}
                @item-created=${(a) => void this._created(a.detail)}
                @item-scanned=${(a) => void this._scanned(a.detail)}
                @close=${() => this._view = "list"}></nachschub-scan-flow>` : this._view === "scan" ? c`<nachschub-scan-flow .api=${this.api} .lang=${t} .items=${(e == null ? void 0 : e.items) ?? []} .shops=${s}
                @close=${() => this._view = "list"}></nachschub-scan-flow>` : this._view === "groups" ? c`<nachschub-group-sort .api=${this.api} .lang=${t}
                  @close=${(a) => {
      var o;
      this._view = "list", (o = a.detail) != null && o.n && this._say(n("group_done", t, { n: a.detail.n }));
    }}></nachschub-group-sort>` : this._view === "diag" ? c`<nachschub-scan-diag .api=${this.api} .lang=${t} @close=${() => this._view = "list"}></nachschub-scan-diag>` : this._view === "all" ? this._allItems() : this._view === "count" ? this._countView() : this._list()}
      </div>
      <div class="foot-slot">
        ${this._view === "list" ? c`<div class="foot"><div class="hint">${n("shopping_hint", t)}</div>
              <button class="btn primary finish" data-finish ?disabled=${!this._connected || i === 0}
                @click=${() => this._finish()}>${n("finish_shopping", t)}</button></div>` : x}
      </div>
      <div class="sheets">
        ${this._amount ? this._amountSheet() : x}
        ${this._mhd ? this._mhdSheet() : x}
      </div>
    </div>`;
  }
  _amountSheet() {
    const t = this.lang, e = this._amount;
    return c`<nachschub-sheet @close=${() => this._amount = void 0}>
      <div class="amount">
        <div class="sheet-head">${Z(e.item, this.photoOf(e.item), 52)}
          <div><div class="nm big">${e.item.name}</div><div class="sub">${n("buy_amount_title", t)}</div></div></div>
        <div class="buyrow"><span class="lbl">${n("buy", t)}</span>
          <nachschub-stepper big .value=${e.n} .min=${1}
            @change=${(s) => this._amount = { ...e, n: s.detail }}></nachschub-stepper></div>
        <div class="sub">${e.item.gebinde > 1 ? n("pack_of", t, { n: e.n, g: e.item.gebinde }) : n("buy_note", t, { n: e.n })}</div>
        <div class="row-actions">
          <button class="btn" data-cancel @click=${() => this._amount = void 0}>${n("cancel", t)}</button>
          <button class="btn primary" data-save ?disabled=${e.n < 1} @click=${() => this._saveAmount()}>${n("apply", t)}</button>
        </div>
      </div>
    </nachschub-sheet>`;
  }
  _mhdSheet() {
    const t = this.lang, e = this._mhd, s = [.../* @__PURE__ */ new Set([3, 5, 7, ...typeof e.days == "number" ? [e.days] : []])].sort((h, T) => h - T), i = this._mhdIso(), [a, o, _] = i.split("-").map(Number);
    return c`<nachschub-sheet @close=${() => this._mhd = void 0}>
      <div class="amount">
        <div class="sheet-head">${Z(e.item, this.photoOf(e.item), 52)}
          <div><div class="nm big">${e.item.name}</div><div class="sub">${n("expiry_q", t)}</div></div></div>
        <div class="chips-wrap">
          ${s.map((h) => c`<button class="chipx ${e.days === h ? "on" : ""}" data-days=${h}
            @click=${() => this._mhd = { ...e, days: h }}>${n("days_n", t, { n: h })}</button>`)}
          <button class="chipx ${e.days === "date" ? "on" : ""}" data-days="date"
            @click=${() => this._mhd = { ...e, days: "date" }}>${n("date", t)}</button>
        </div>
        ${e.days === "date" ? c`<input class="field" type="date" data-date .value=${e.date}
              @input=${(h) => this._mhd = { ...e, date: h.target.value }} />` : x}
        <div class="sub">${n("expiry_hint", t)}</div>
        <div class="row-actions">
          <button class="btn" data-skip @click=${() => this._mhd = void 0}>${n("skip", t)}</button>
          <button class="btn primary" data-save ?disabled=${!i} @click=${() => this._saveMhd()}>${n("accept_date", t, { d: vt(new Date(a, o - 1, _), t) })}</button>
        </div>
      </div>
    </nachschub-sheet>`;
  }
  updated() {
    const t = this.renderRoot.querySelector(".pbar");
    t && (t.style.width = `${t.getAttribute("data-pbar") ?? 0}%`);
    const e = this.renderRoot.querySelector(".ibar i");
    e && (e.style.width = `${e.getAttribute("data-w") ?? 0}%`);
  }
};
Wt.properties = {
  ...X.properties,
  _view: { state: !0 },
  _menu: { state: !0 },
  _toast: { state: !0 },
  _store: { state: !0 },
  _amount: { state: !0 },
  _mhd: { state: !0 },
  _checked: { state: !0 },
  _q: { state: !0 },
  _allQ: { state: !0 },
  _fromSearch: { state: !0 },
  _prefill: { state: !0 }
}, Wt.styles = [
  st,
  it,
  G`
      .root {
        background: var(--n-bg);
        padding: 12px 16px;
        box-sizing: border-box;
        min-height: 300px;
      }
      .head {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      h1 {
        margin: 0;
        font-size: 28px;
      }
      .hbtns {
        display: flex;
        gap: 10px;
      }
      .toast {
        display: flex;
        align-items: center;
        gap: 10px;
        background: var(--n-inverse);
        color: var(--n-on-inverse);
        border-radius: 12px;
        padding: 10px 14px;
        margin: 6px 0;
        font-weight: 600;
      }
      .toast span {
        flex: 1;
      }
      .toast button {
        border: 0;
        border-radius: 8px;
        padding: 8px 12px;
        font-weight: 700;
        cursor: pointer;
        background: var(--n-surface);
        color: var(--n-text);
      }
      .toast button[data-toast-close] {
        background: transparent;
        color: #fff;
      }
      .menu-btn {
        width: 48px;
        height: 48px;
        border-radius: 24px;
        border: 1.5px solid var(--n-line);
        background: var(--n-surface);
        font-size: 22px;
        font-weight: 700;
      }
      .menu {
        display: grid;
        gap: 6px;
        background: var(--n-surface);
        border: 1px solid var(--n-border);
        border-radius: 12px;
        padding: 8px;
        margin: 6px 0;
      }
      .menu button {
        border: 1px solid var(--n-line);
        background: var(--n-surface);
        border-radius: 10px;
        padding: 12px 14px;
        font-size: 15px;
        text-align: left;
        cursor: pointer;
      }
      .menu button.muted {
        color: var(--n-muted);
        font-size: 13px;
      }
      .stores {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
        margin: 8px 0;
      }
      .chips-wrap {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }
      .section {
        font-size: 13px;
        font-weight: 700;
        color: var(--n-muted);
        margin: 12px 0 6px;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 12px;
        background: var(--n-surface);
        border: 1.5px solid var(--n-border);
        border-radius: 16px;
        padding: 10px 12px;
        margin-bottom: 8px;
      }
      .row.basket,
      .row.ok {
        background: var(--n-green-bg);
        border-color: color-mix(in srgb, var(--n-green) 35%, var(--n-surface));
      }
      .row.basket .nm {
        text-decoration: line-through;
      }
      .row.other {
        background: var(--n-bg);
        border-style: dashed;
      }
      .row.other .nm {
        color: var(--n-muted);
      }
      .txt {
        flex: 1;
        min-width: 0;
      }
      .nm {
        font-size: 16px;
        font-weight: 700;
      }
      .nm.big {
        font-size: 20px;
      }
      .sub {
        font-size: 12px;
        color: var(--n-muted);
      }
      .qty {
        font-size: 14px;
        font-weight: 700;
        min-width: 28px;
        text-align: center;
        background: var(--n-lime-bg);
        border-radius: 12px;
        padding: 4px 10px;
      }
      .qty::before {
        content: "+";
      }
      .searchpanel .field {
        width: 100%;
        box-sizing: border-box;
        margin: 8px 0;
        border-radius: 14px;
      }
      .qb {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        min-height: 44px;
      }
      .qs {
        font-size: 20px;
        line-height: 1;
        display: inline-flex;
      }
      .pill {
        background: var(--n-lime-bg);
        border-radius: 12px;
        padding: 4px 10px;
        font-weight: 700;
        font-size: 13px;
      }
      .pill.who {
        background: var(--n-yellow-bg);
        color: var(--n-text);
        border: 1px solid color-mix(in srgb, var(--n-yellow) 55%, transparent);
        max-width: 45%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .check.addbtn {
        color: var(--n-green);
        font-size: 30px;
        line-height: 1;
        flex: none;
      }
      .btn.create {
        width: 100%;
        margin-top: 4px;
      }
      .prog {
        background: var(--n-surface);
        border: 1.5px solid var(--n-border);
        border-radius: 14px;
        padding: 12px 14px;
        margin: 8px 0 4px;
      }
      .ibar {
        height: 10px;
        border-radius: 5px;
        background: var(--n-border);
        margin-top: 8px;
        overflow: hidden;
      }
      .ibar i {
        display: block;
        height: 100%;
        width: 0;
        background: var(--n-green);
        border-radius: 5px;
        transition: width 0.3s;
      }
      .grp {
        display: flex;
        justify-content: space-between;
        font-size: 13px;
        font-weight: 700;
        color: var(--n-muted);
        letter-spacing: 0.04em;
        text-transform: uppercase;
        margin: 16px 0 6px;
      }

      .empty {
        text-align: center;
        padding-top: 24px;
      }
      .empty .big {
        width: 150px;
        height: 150px;
        border-radius: 50%;
        background: var(--n-lime-bg);
        margin: 0 auto 18px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 92px;
      }
      .empty h2 {
        margin: 0 0 6px;
        font-size: 24px;
      }
      .empty p {
        color: var(--n-muted);
        margin: 0 16px 22px;
      }
      .info {
        display: flex;
        gap: 12px;
        align-items: center;
        text-align: left;
        background: var(--n-lime-bg);
        border-radius: 14px;
        padding: 12px 14px;
        margin-bottom: 10px;
      }
      .info.warn {
        background: var(--n-yellow-bg);
      }
      .info b,
      .info small {
        display: block;
      }
      .info small {
        color: var(--n-muted);
      }
      .check {
        width: 56px;
        height: 56px;
        border-radius: 28px;
        border: 2px solid var(--n-green);
        background: var(--n-surface);
        font-size: 26px;
        color: #fff;
        cursor: pointer;
        padding: 0;
      }
      .check.done {
        background: var(--n-green);
      }
      nachschub-press {
        display: block;
        touch-action: manipulation;
        user-select: none;
        -webkit-user-select: none;
      }
      .hidden-note {
        display: flex;
        justify-content: space-between;
        gap: 10px;
        align-items: center;
        border: 1.5px dashed var(--n-line);
        border-radius: 14px;
        padding: 12px 14px;
        font-size: 14px;
        margin-top: 8px;
        color: var(--n-muted);
      }
      .hidden-note button {
        border: 0;
        background: none;
        color: var(--n-accent-text);
        font-weight: 700;
        text-decoration: underline;
        font-size: 14px;
        cursor: pointer;
      }
      .foot {
        position: sticky;
        bottom: 0;
        background: var(--n-bg);
        padding: 12px 0 4px;
        display: grid;
        gap: 8px;
      }
      .hint {
        font-size: 12px;
        color: var(--n-muted);
      }
      .finish {
        width: 100%;
        padding: 18px;
        font-size: 17px;
        border-radius: 16px;
      }
      .btn.small {
        padding: 10px 14px;
        font-size: 14px;
      }
      .amount {
        padding: 20px;
        display: grid;
        gap: 14px;
      }
      .sheet-head {
        display: flex;
        gap: 12px;
        align-items: center;
      }
      .buyrow {
        display: flex;
        justify-content: space-between;
        align-items: center;
        background: var(--n-bg);
        border-radius: 14px;
        padding: 10px 14px;
      }
      .lbl {
        font-weight: 700;
      }
      .count-banner {
        display: flex;
        justify-content: space-between;
        background: var(--n-dark);
        color: #fff;
        border-radius: 14px;
        padding: 14px 16px;
        font-weight: 700;
      }
      .progress {
        height: 6px;
        background: var(--n-border);
        border-radius: 3px;
        margin: 8px 0;
      }
      .pbar {
        height: 100%;
        border-radius: 3px;
        background: var(--n-green);
        width: 0;
      }
      .count-list {
        margin-top: 8px;
      }
      .count-list .row {
        gap: 8px;
      }
      .count-list .check {
        width: 46px;
        height: 46px;
        border-radius: 23px;
        flex: none;
      }
      .count-list .nm,
      .row .nm {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .count-foot {
        position: sticky;
        bottom: 0;
        background: var(--n-bg);
        padding: 12px 0 4px;
      }
      .all-items .row {
        margin-top: 8px;
      }
      .all-items .field {
        width: 100%;
        box-sizing: border-box;
        margin: 10px 0 2px;
        border-radius: 14px;
      }
    `
];
let be = Wt;
customElements.define("nachschub-einkaufen-card", be);
const Vt = class Vt extends X {
  constructor() {
    super(), this._date = "";
  }
  _open(t, e) {
    this._edit = { item: t, mhd: e }, this._date = e;
  }
  /** Change or clear the date of one batch (old data without batches: the item's date). */
  async _save(t) {
    var i;
    const e = this._edit;
    if (!e) return;
    this._edit = void 0;
    const { item: s } = e;
    if ((i = s.chargen) != null && i.length) {
      const a = s.chargen.map((o) => o.mhd === e.mhd ? { ...o, mhd: t } : o);
      await this.run(() => this.api.updateItem(s.id, { chargen: a }));
    } else
      await this.run(() => this.api.updateItem(s.id, { mhd: t }));
  }
  updated() {
    const t = !!this._snap && this._rows().length === 0 && !this._config.leer_anzeigen;
    this.toggleAttribute("hidden", t);
  }
  getCardSize() {
    return this.hasAttribute("hidden") ? 0 : 3;
  }
  /** One row per dated batch (items without batches: one row for their date). */
  _rows() {
    var e;
    const t = this._config.tage ?? 7;
    return (((e = this._snap) == null ? void 0 : e.items) ?? []).filter((s) => s.status === "aktiv").flatMap(
      (s) => {
        var i;
        return (i = s.chargen) != null && i.length ? s.chargen.filter((a) => a.mhd).map((a) => ({ item: s, mhd: a.mhd, menge: a.menge })) : s.mhd ? [{ item: s, mhd: s.mhd, menge: s.bestand }] : [];
      }
    ).filter((s) => t === void 0 || ft(s.mhd) <= t).sort((s, i) => s.mhd.localeCompare(i.mhd));
  }
  _level(t) {
    var s;
    const e = ((s = this._snap) == null ? void 0 : s.warn_tage) ?? 3;
    return t <= 0 ? "red" : t <= e ? "yellow" : "ok";
  }
  _when(t) {
    const e = this.lang;
    return t < 0 ? n("mhd_expired_days", e, { n: -t }) : t === 0 ? n("today", e) : t === 1 ? n("tomorrow", e) : n("mhd_in_days", e, { n: t });
  }
  render() {
    const t = this.lang, e = this._rows();
    return c`<div class="root">
      <h1>${n("mhd_title", t)}</h1>
      ${this._connected ? x : c`<div class="banner">${n("disconnected", t)}</div>`}
      ${this._error ? c`<div class="error">${n("action_failed", t)}: ${this._error}</div>` : x}
      <div class="list">
        ${e.length === 0 && this._snap ? c`<div class="empty" data-empty>${n("mhd_empty", t)}</div>` : x}
        ${e.map((s) => {
      const i = s.item, a = ft(s.mhd);
      return c`<button class="row ${this._level(a)}" data-row=${i.id} data-batch=${s.mhd} @click=${() => this._open(i, s.mhd)}>
            ${Z(i, this.photoOf(i), 44)}
            <span class="txt"><span class="nm">${i.name}</span>
              <span class="sub">${vt(Ae(s.mhd), t)} · ${i.chargen && i.chargen.length > 1 ? `${s.menge} ×` : `${i.bestand} / ${i.soll}`}</span></span>
            <span class="when">${this._when(a)}</span></button>`;
    })}
      </div>
      ${this._edit ? this._sheet() : x}
    </div>`;
  }
  _sheet() {
    const t = this.lang, e = this._edit.item;
    return c`<nachschub-sheet @close=${() => this._edit = void 0}>
      <div class="edit">
        <div class="sheet-head">${Z(e, this.photoOf(e), 52)}<div class="nm big">${e.name}</div></div>
        <label>${n("mhd_new_date", t)}
          <input class="field" type="date" data-date .value=${this._date}
            @input=${(s) => this._date = s.target.value} /></label>
        <div class="row-actions">
          <button class="btn" data-remove @click=${() => this._save(null)}>${n("mhd_remove", t)}</button>
          <button class="btn primary" data-save ?disabled=${!this._date}
            @click=${() => this._save(this._date)}>${n("save", t)}</button>
        </div>
      </div>
    </nachschub-sheet>`;
  }
};
Vt.properties = {
  ...X.properties,
  _edit: { state: !0 },
  _date: { state: !0 }
}, Vt.styles = [
  st,
  it,
  G`
      :host([hidden]) {
        display: none;
      }
      :host {
        color: var(--primary-text-color, #1a1f1c);
      }
      .root {
        background: var(--ha-card-background, var(--card-background-color, var(--n-bg)));
        border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, var(--n-border)));
        border-radius: var(--ha-card-border-radius, 12px);
        box-shadow: var(--ha-card-box-shadow, none);
        padding: 12px 16px;
        box-sizing: border-box;
      }
      h1 {
        margin: 0 0 8px;
        font-size: 28px;
      }
      .list {
        display: grid;
        gap: 8px;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        text-align: left;
        background: var(--secondary-background-color, #fff);
        color: var(--primary-text-color, #1a1f1c);
        border: 1px solid var(--divider-color, var(--n-border));
        border-left: 6px solid var(--n-green);
        border-radius: 14px;
        padding: 10px 12px;
        font: inherit;
        cursor: pointer;
      }
      .row.yellow {
        border-left-color: var(--n-yellow);
      }
      .row.red {
        border-left-color: var(--n-red-text);
      }
      .txt {
        flex: 1;
        min-width: 0;
        display: grid;
      }
      .nm {
        font-weight: 700;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .nm.big {
        font-size: 20px;
      }
      .sub {
        font-size: 13px;
        color: var(--secondary-text-color, #3f4a45);
      }
      .when {
        font-weight: 700;
      }
      .row.red .when {
        color: var(--n-red-text);
      }
      .row.yellow .when {
        color: var(--warning-color, var(--n-yellow));
      }
      .empty {
        padding: 16px;
        color: var(--secondary-text-color, #3f4a45);
        font-weight: 600;
      }
      .edit {
        display: grid;
        gap: 12px;
        padding: 16px;
      }
      .sheet-head {
        display: flex;
        gap: 12px;
        align-items: center;
      }
      label {
        display: grid;
        gap: 4px;
        font-weight: 600;
      }
    `
];
let ve = Vt;
customElements.define("nachschub-mhd-card", ve);
const Zt = class Zt extends X {
  constructor() {
    super(), this._query = "", this._group = "", this._mhdFirst = !1;
  }
  _items() {
    var s;
    const t = this._withEmpty ?? this._config.auch_leere ?? !1, e = this._query.trim().toLowerCase();
    return (((s = this._snap) == null ? void 0 : s.items) ?? []).filter((i) => i.status === "aktiv").filter((i) => t || i.bestand > 0).filter((i) => !this._group || (i.gruppe ?? "") === this._group).filter((i) => !e || i.name.toLowerCase().includes(e));
  }
  _mhdText(t) {
    if (!t.mhd) return "";
    const e = this.lang, s = ft(t.mhd);
    return s < 0 ? n("expired", e) : s === 0 ? n("today", e) : s === 1 ? n("tomorrow", e) : n("mhd_in_days", e, { n: s });
  }
  _row(t) {
    var i;
    const e = t.mhd ? ft(t.mhd) : null, s = e === null ? "" : e <= 0 ? "red" : e <= (((i = this._snap) == null ? void 0 : i.warn_tage) ?? 3) ? "yellow" : "";
    return c`<div class="row" data-row=${t.id}>
      ${Z(t, this.photoOf(t), 36)}
      <span class="nm">${t.name}</span>
      <span class="mhd ${s}">${this._mhdText(t)}</span>
      <span class="cnt">${t.bestand}</span></div>`;
  }
  render() {
    var T;
    const t = this.lang, e = ((T = this._snap) == null ? void 0 : T.items.filter((A) => A.status === "aktiv")) ?? [], s = [...new Set(e.map((A) => A.gruppe).filter((A) => !!A))].sort((A, L) => A.localeCompare(L)), i = this._items(), a = /* @__PURE__ */ new Map();
    for (const A of i) {
      const L = A.gruppe ?? "";
      a.set(L, [...a.get(L) ?? [], A]);
    }
    const o = this._mhdFirst ? (A, L) => (A.mhd ?? "9999").localeCompare(L.mhd ?? "9999") || A.name.localeCompare(L.name) : (A, L) => A.name.localeCompare(L.name), _ = [...a.keys()].sort((A, L) => A === "" ? 1 : L === "" ? -1 : A.localeCompare(L)), h = this._withEmpty ?? this._config.auch_leere ?? !1;
    return c`<div class="root">
      <div class="head"><h1>${n("stock_title", t)}</h1>
        <input class="field" data-q type="text" autocomplete="off" .value=${this._query}
          placeholder=${n("search", t)}
          @input=${(A) => this._query = A.target.value} /></div>
      <div class="chips">
        ${["", ...s].map((A) => c`<button class="chipx ${this._group === A ? "on" : ""}" data-group=${A}
          @click=${() => this._group = A}>${A === "" ? n("all_groups", t) : A}</button>`)}
        <button class="chipx ${h ? "on" : ""}" data-with-empty
          @click=${() => this._withEmpty = !h}>${n("with_empty", t)}</button>
        <button class="chipx ${this._mhdFirst ? "on" : ""}" data-mhd-first
          @click=${() => this._mhdFirst = !this._mhdFirst}>${n("mhd_first", t)}</button>
      </div>
      ${this._connected ? x : c`<div class="banner">${n("disconnected", t)}</div>`}
      <div class="list">
        ${this._snap && i.length === 0 ? c`<div class="empty" data-empty>${n("stock_empty", t)}</div>` : x}
        ${_.map((A) => c`<div class="grp" data-grp=${A}>
          <div class="gh">${A === "" ? n("no_group", t) : A}</div>
          ${(a.get(A) ?? []).sort(o).map((L) => this._row(L))}</div>`)}
      </div>
    </div>`;
  }
};
Zt.properties = {
  ...X.properties,
  _query: { state: !0 },
  _group: { state: !0 },
  _withEmpty: { state: !0 },
  _mhdFirst: { state: !0 }
}, Zt.styles = [
  st,
  it,
  G`
      :host {
        color: var(--primary-text-color, #1a1f1c);
      }
      .root {
        background: var(--ha-card-background, var(--card-background-color, var(--n-bg)));
        border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, var(--n-border)));
        border-radius: var(--ha-card-border-radius, 12px);
        padding: 12px 16px;
        box-sizing: border-box;
      }
      .head {
        display: flex;
        align-items: center;
        gap: 12px;
        flex-wrap: wrap;
      }
      h1 {
        margin: 0;
        font-size: 26px;
        flex: 1;
      }
      input.field {
        width: 200px;
        max-width: 45%;
        font-size: 16px;
      }
      .chips {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin: 10px 0;
      }
      .chipx {
        height: 44px;
        font-size: 14px;
      }
      .gh {
        font-size: 13px;
        font-weight: 800;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: var(--secondary-text-color, #3f4a45);
        padding: 10px 0 4px;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 6px 0;
        border-top: 1px solid var(--divider-color, var(--n-border));
      }
      .nm {
        flex: 1;
        min-width: 0;
        font-weight: 600;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .mhd {
        font-size: 13px;
        color: var(--secondary-text-color, #3f4a45);
      }
      .mhd.yellow {
        color: var(--warning-color, var(--n-yellow));
        font-weight: 700;
      }
      .mhd.red {
        color: var(--n-red-text);
        font-weight: 700;
      }
      .cnt {
        min-width: 28px;
        text-align: right;
        font-size: 18px;
        font-weight: 800;
      }
      .empty {
        padding: 16px;
        color: var(--secondary-text-color, #3f4a45);
        font-weight: 600;
      }
    `
];
let xe = Zt;
customElements.define("nachschub-bestand-card", xe);
window.customCards = window.customCards ?? [];
window.customCards.push(
  {
    type: "nachschub-vorrat-card",
    name: "Nachschub Vorrat",
    description: "Kachelraster: Tippen = 1 entnommen"
  },
  {
    type: "nachschub-einkaufen-card",
    name: "Nachschub Einkaufen",
    description: "Fehlt und Im Korb: Haken = gekauft"
  },
  {
    type: "nachschub-bestand-card",
    name: "Nachschub Bestand",
    description: "Was ist da? Nur Ansicht, nach Gruppen, mit Suche"
  },
  {
    type: "nachschub-mhd-card",
    name: "Nachschub Haltbarkeit",
    description: "Artikel mit MHD, nach Ablauf sortiert"
  }
);
