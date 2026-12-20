/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const It = globalThis, Ae = It.ShadowRoot && (It.ShadyCSS === void 0 || It.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Ee = Symbol(), He = /* @__PURE__ */ new WeakMap();
let rs = class {
  constructor(t, e, s) {
    if (this._$cssResult$ = !0, s !== Ee) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (Ae && t === void 0) {
      const s = e !== void 0 && e.length === 1;
      s && (t = He.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), s && He.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const Os = (a) => new rs(typeof a == "string" ? a : a + "", void 0, Ee), W = (a, ...t) => {
  const e = a.length === 1 ? a[0] : t.reduce((s, i, r) => s + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(i) + a[r + 1], a[0]);
  return new rs(e, a, Ee);
}, Is = (a, t) => {
  if (Ae) a.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const s = document.createElement("style"), i = It.litNonce;
    i !== void 0 && s.setAttribute("nonce", i), s.textContent = e.cssText, a.appendChild(s);
  }
}, Fe = Ae ? (a) => a : (a) => a instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const s of t.cssRules) e += s.cssText;
  return Os(e);
})(a) : a;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Ns, defineProperty: Ps, getOwnPropertyDescriptor: Rs, getOwnPropertyNames: Hs, getOwnPropertySymbols: Fs, getPrototypeOf: qs } = Object, ht = globalThis, qe = ht.trustedTypes, Us = qe ? qe.emptyScript : "", ee = ht.reactiveElementPolyfillSupport, At = (a, t) => a, oe = { toAttribute(a, t) {
  switch (t) {
    case Boolean:
      a = a ? Us : null;
      break;
    case Object:
    case Array:
      a = a == null ? a : JSON.stringify(a);
  }
  return a;
}, fromAttribute(a, t) {
  let e = a;
  switch (t) {
    case Boolean:
      e = a !== null;
      break;
    case Number:
      e = a === null ? null : Number(a);
      break;
    case Object:
    case Array:
      try {
        e = JSON.parse(a);
      } catch {
        e = null;
      }
  }
  return e;
} }, os = (a, t) => !Ns(a, t), Ue = { attribute: !0, type: String, converter: oe, reflect: !1, useDefault: !1, hasChanged: os };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), ht.litPropertyMetadata ?? (ht.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let bt = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = Ue) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const s = Symbol(), i = this.getPropertyDescriptor(t, s, e);
      i !== void 0 && Ps(this.prototype, t, i);
    }
  }
  static getPropertyDescriptor(t, e, s) {
    const { get: i, set: r } = Rs(this.prototype, t) ?? { get() {
      return this[e];
    }, set(o) {
      this[e] = o;
    } };
    return { get: i, set(o) {
      const d = i == null ? void 0 : i.call(this);
      r == null || r.call(this, o), this.requestUpdate(t, d, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? Ue;
  }
  static _$Ei() {
    if (this.hasOwnProperty(At("elementProperties"))) return;
    const t = qs(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(At("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(At("properties"))) {
      const e = this.properties, s = [...Hs(e), ...Fs(e)];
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
      for (const i of s) e.unshift(Fe(i));
    } else t !== void 0 && e.push(Fe(t));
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
    return Is(t, this.constructor.elementStyles), t;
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
    var r;
    const s = this.constructor.elementProperties.get(t), i = this.constructor._$Eu(t, s);
    if (i !== void 0 && s.reflect === !0) {
      const o = (((r = s.converter) == null ? void 0 : r.toAttribute) !== void 0 ? s.converter : oe).toAttribute(e, s.type);
      this._$Em = t, o == null ? this.removeAttribute(i) : this.setAttribute(i, o), this._$Em = null;
    }
  }
  _$AK(t, e) {
    var r, o;
    const s = this.constructor, i = s._$Eh.get(t);
    if (i !== void 0 && this._$Em !== i) {
      const d = s.getPropertyOptions(i), c = typeof d.converter == "function" ? { fromAttribute: d.converter } : ((r = d.converter) == null ? void 0 : r.fromAttribute) !== void 0 ? d.converter : oe;
      this._$Em = i;
      const M = c.fromAttribute(e, d.type);
      this[i] = M ?? ((o = this._$Ej) == null ? void 0 : o.get(i)) ?? M, this._$Em = null;
    }
  }
  requestUpdate(t, e, s, i = !1, r) {
    var o;
    if (t !== void 0) {
      const d = this.constructor;
      if (i === !1 && (r = this[t]), s ?? (s = d.getPropertyOptions(t)), !((s.hasChanged ?? os)(r, e) || s.useDefault && s.reflect && r === ((o = this._$Ej) == null ? void 0 : o.get(t)) && !this.hasAttribute(d._$Eu(t, s)))) return;
      this.C(t, e, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: s, reflect: i, wrapped: r }, o) {
    s && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t) && (this._$Ej.set(t, o ?? e ?? this[t]), r !== !0 || o !== void 0) || (this._$AL.has(t) || (this.hasUpdated || s || (e = void 0), this._$AL.set(t, e)), i === !0 && this._$Em !== t && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t));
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
        for (const [r, o] of this._$Ep) this[r] = o;
        this._$Ep = void 0;
      }
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [r, o] of i) {
        const { wrapped: d } = o, c = this[r];
        d !== !0 || this._$AL.has(r) || c === void 0 || this.C(r, void 0, o, c);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), (s = this._$EO) == null || s.forEach((i) => {
        var r;
        return (r = i.hostUpdate) == null ? void 0 : r.call(i);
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
bt.elementStyles = [], bt.shadowRootOptions = { mode: "open" }, bt[At("elementProperties")] = /* @__PURE__ */ new Map(), bt[At("finalized")] = /* @__PURE__ */ new Map(), ee == null || ee({ ReactiveElement: bt }), (ht.reactiveElementVersions ?? (ht.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Et = globalThis, je = (a) => a, Nt = Et.trustedTypes, We = Nt ? Nt.createPolicy("lit-html", { createHTML: (a) => a }) : void 0, ls = "$lit$", lt = `lit$${Math.random().toFixed(9).slice(2)}$`, hs = "?" + lt, js = `<${hs}>`, gt = document, Mt = () => gt.createComment(""), Ct = (a) => a === null || typeof a != "object" && typeof a != "function", Se = Array.isArray, Ws = (a) => Se(a) || typeof (a == null ? void 0 : a[Symbol.iterator]) == "function", se = `[ 	
\f\r]`, $t = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Ke = /-->/g, Ge = />/g, ut = RegExp(`>|${se}(?:([^\\s"'>=/]+)(${se}*=${se}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Ve = /'/g, Ze = /"/g, cs = /^(?:script|style|textarea|title)$/i, Ks = (a) => (t, ...e) => ({ _$litType$: a, strings: t, values: e }), l = Ks(1), dt = Symbol.for("lit-noChange"), v = Symbol.for("lit-nothing"), Qe = /* @__PURE__ */ new WeakMap(), pt = gt.createTreeWalker(gt, 129);
function ds(a, t) {
  if (!Se(a) || !a.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return We !== void 0 ? We.createHTML(t) : t;
}
const Gs = (a, t) => {
  const e = a.length - 1, s = [];
  let i, r = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = $t;
  for (let d = 0; d < e; d++) {
    const c = a[d];
    let M, S, A = -1, D = 0;
    for (; D < c.length && (o.lastIndex = D, S = o.exec(c), S !== null); ) D = o.lastIndex, o === $t ? S[1] === "!--" ? o = Ke : S[1] !== void 0 ? o = Ge : S[2] !== void 0 ? (cs.test(S[2]) && (i = RegExp("</" + S[2], "g")), o = ut) : S[3] !== void 0 && (o = ut) : o === ut ? S[0] === ">" ? (o = i ?? $t, A = -1) : S[1] === void 0 ? A = -2 : (A = o.lastIndex - S[2].length, M = S[1], o = S[3] === void 0 ? ut : S[3] === '"' ? Ze : Ve) : o === Ze || o === Ve ? o = ut : o === Ke || o === Ge ? o = $t : (o = ut, i = void 0);
    const F = o === ut && a[d + 1].startsWith("/>") ? " " : "";
    r += o === $t ? c + js : A >= 0 ? (s.push(M), c.slice(0, A) + ls + c.slice(A) + lt + F) : c + lt + (A === -2 ? d : F);
  }
  return [ds(a, r + (a[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), s];
};
class Tt {
  constructor({ strings: t, _$litType$: e }, s) {
    let i;
    this.parts = [];
    let r = 0, o = 0;
    const d = t.length - 1, c = this.parts, [M, S] = Gs(t, e);
    if (this.el = Tt.createElement(M, s), pt.currentNode = this.el.content, e === 2 || e === 3) {
      const A = this.el.content.firstChild;
      A.replaceWith(...A.childNodes);
    }
    for (; (i = pt.nextNode()) !== null && c.length < d; ) {
      if (i.nodeType === 1) {
        if (i.hasAttributes()) for (const A of i.getAttributeNames()) if (A.endsWith(ls)) {
          const D = S[o++], F = i.getAttribute(A).split(lt), q = /([.?@])?(.*)/.exec(D);
          c.push({ type: 1, index: r, name: q[2], strings: F, ctor: q[1] === "." ? Zs : q[1] === "?" ? Qs : q[1] === "@" ? Ys : Xt }), i.removeAttribute(A);
        } else A.startsWith(lt) && (c.push({ type: 6, index: r }), i.removeAttribute(A));
        if (cs.test(i.tagName)) {
          const A = i.textContent.split(lt), D = A.length - 1;
          if (D > 0) {
            i.textContent = Nt ? Nt.emptyScript : "";
            for (let F = 0; F < D; F++) i.append(A[F], Mt()), pt.nextNode(), c.push({ type: 2, index: ++r });
            i.append(A[D], Mt());
          }
        }
      } else if (i.nodeType === 8) if (i.data === hs) c.push({ type: 2, index: r });
      else {
        let A = -1;
        for (; (A = i.data.indexOf(lt, A + 1)) !== -1; ) c.push({ type: 7, index: r }), A += lt.length - 1;
      }
      r++;
    }
  }
  static createElement(t, e) {
    const s = gt.createElement("template");
    return s.innerHTML = t, s;
  }
}
function kt(a, t, e = a, s) {
  var o, d;
  if (t === dt) return t;
  let i = s !== void 0 ? (o = e._$Co) == null ? void 0 : o[s] : e._$Cl;
  const r = Ct(t) ? void 0 : t._$litDirective$;
  return (i == null ? void 0 : i.constructor) !== r && ((d = i == null ? void 0 : i._$AO) == null || d.call(i, !1), r === void 0 ? i = void 0 : (i = new r(a), i._$AT(a, e, s)), s !== void 0 ? (e._$Co ?? (e._$Co = []))[s] = i : e._$Cl = i), i !== void 0 && (t = kt(a, i._$AS(a, t.values), i, s)), t;
}
class Vs {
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
    const { el: { content: e }, parts: s } = this._$AD, i = ((t == null ? void 0 : t.creationScope) ?? gt).importNode(e, !0);
    pt.currentNode = i;
    let r = pt.nextNode(), o = 0, d = 0, c = s[0];
    for (; c !== void 0; ) {
      if (o === c.index) {
        let M;
        c.type === 2 ? M = new Lt(r, r.nextSibling, this, t) : c.type === 1 ? M = new c.ctor(r, c.name, c.strings, this, t) : c.type === 6 && (M = new Js(r, this, t)), this._$AV.push(M), c = s[++d];
      }
      o !== (c == null ? void 0 : c.index) && (r = pt.nextNode(), o++);
    }
    return pt.currentNode = gt, i;
  }
  p(t) {
    let e = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(t, s, e), e += s.strings.length - 2) : s._$AI(t[e])), e++;
  }
}
class Lt {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, e, s, i) {
    this.type = 2, this._$AH = v, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = s, this.options = i, this._$Cv = (i == null ? void 0 : i.isConnected) ?? !0;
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
    t = kt(this, t, e), Ct(t) ? t === v || t == null || t === "" ? (this._$AH !== v && this._$AR(), this._$AH = v) : t !== this._$AH && t !== dt && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Ws(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== v && Ct(this._$AH) ? this._$AA.nextSibling.data = t : this.T(gt.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var r;
    const { values: e, _$litType$: s } = t, i = typeof s == "number" ? this._$AC(t) : (s.el === void 0 && (s.el = Tt.createElement(ds(s.h, s.h[0]), this.options)), s);
    if (((r = this._$AH) == null ? void 0 : r._$AD) === i) this._$AH.p(e);
    else {
      const o = new Vs(i, this), d = o.u(this.options);
      o.p(e), this.T(d), this._$AH = o;
    }
  }
  _$AC(t) {
    let e = Qe.get(t.strings);
    return e === void 0 && Qe.set(t.strings, e = new Tt(t)), e;
  }
  k(t) {
    Se(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let s, i = 0;
    for (const r of t) i === e.length ? e.push(s = new Lt(this.O(Mt()), this.O(Mt()), this, this.options)) : s = e[i], s._$AI(r), i++;
    i < e.length && (this._$AR(s && s._$AB.nextSibling, i), e.length = i);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    var s;
    for ((s = this._$AP) == null ? void 0 : s.call(this, !1, !0, e); t !== this._$AB; ) {
      const i = je(t).nextSibling;
      je(t).remove(), t = i;
    }
  }
  setConnected(t) {
    var e;
    this._$AM === void 0 && (this._$Cv = t, (e = this._$AP) == null || e.call(this, t));
  }
}
class Xt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, s, i, r) {
    this.type = 1, this._$AH = v, this._$AN = void 0, this.element = t, this.name = e, this._$AM = i, this.options = r, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = v;
  }
  _$AI(t, e = this, s, i) {
    const r = this.strings;
    let o = !1;
    if (r === void 0) t = kt(this, t, e, 0), o = !Ct(t) || t !== this._$AH && t !== dt, o && (this._$AH = t);
    else {
      const d = t;
      let c, M;
      for (t = r[0], c = 0; c < r.length - 1; c++) M = kt(this, d[s + c], e, c), M === dt && (M = this._$AH[c]), o || (o = !Ct(M) || M !== this._$AH[c]), M === v ? t = v : t !== v && (t += (M ?? "") + r[c + 1]), this._$AH[c] = M;
    }
    o && !i && this.j(t);
  }
  j(t) {
    t === v ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class Zs extends Xt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === v ? void 0 : t;
  }
}
class Qs extends Xt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== v);
  }
}
class Ys extends Xt {
  constructor(t, e, s, i, r) {
    super(t, e, s, i, r), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = kt(this, t, e, 0) ?? v) === dt) return;
    const s = this._$AH, i = t === v && s !== v || t.capture !== s.capture || t.once !== s.once || t.passive !== s.passive, r = t !== v && (s === v || i);
    i && this.element.removeEventListener(this.name, this, s), r && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var e;
    typeof this._$AH == "function" ? this._$AH.call(((e = this.options) == null ? void 0 : e.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Js {
  constructor(t, e, s) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    kt(this, t);
  }
}
const ie = Et.litHtmlPolyfillSupport;
ie == null || ie(Tt, Lt), (Et.litHtmlVersions ?? (Et.litHtmlVersions = [])).push("3.3.3");
const Xs = (a, t, e) => {
  const s = (e == null ? void 0 : e.renderBefore) ?? t;
  let i = s._$litPart$;
  if (i === void 0) {
    const r = (e == null ? void 0 : e.renderBefore) ?? null;
    s._$litPart$ = i = new Lt(t.insertBefore(Mt(), r), r, void 0, e ?? {});
  }
  return i._$AI(a), i;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ft = globalThis;
let Z = class extends bt {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Xs(e, this.renderRoot, this.renderOptions);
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
    return dt;
  }
};
var as;
Z._$litElement$ = !0, Z.finalized = !0, (as = ft.litElementHydrateSupport) == null || as.call(ft, { LitElement: Z });
const ne = ft.litElementPolyfillSupport;
ne == null || ne({ LitElement: Z });
(ft.litElementVersions ?? (ft.litElementVersions = [])).push("4.2.2");
const Ye = "nachschub";
class vt extends Error {
  constructor() {
    super("not connected"), this.name = "NotConnectedError";
  }
}
class Je {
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
    if (!this.connected) throw new vt();
    return this.hass.callService(Ye, t, e);
  }
  async callResponse(t, e) {
    if (!this.connected) throw new vt();
    return (await this.hass.callWS({
      type: "call_service",
      domain: Ye,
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
  /** A wish for the shopping list; returns its id. */
  async addWish(t, e = 1) {
    return (await this.callResponse("add_wish", { text: t, menge: e, ...this.whose() })).wish.id;
  }
  removeWish(t) {
    return this.call("remove_wish", { wish_id: t });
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
    if (!this.connected) throw new vt();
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
    if (!this.connected) throw new vt();
    return (await this.hass.callWS({ type: "nachschub/suggest_groups" })).items;
  }
  lookupBarcode(t) {
    if (!this.connected) throw new vt();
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
class ti {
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
      (r) => {
        var o;
        return r.foto_v > 0 && ((o = this.data.get(r.id)) == null ? void 0 : o.v) !== r.foto_v && !this.pending.has(r.id + ":" + r.foto_v);
      }
    );
    if (i.length) {
      i.forEach((r) => this.pending.add(r.id + ":" + r.foto_v));
      try {
        const r = await e.getPhotos(i.map((o) => o.id));
        for (const o of i)
          r[o.id] && this.data.set(o.id, { v: o.foto_v, url: r[o.id] });
        s();
      } catch {
      } finally {
        i.forEach((r) => this.pending.delete(r.id + ":" + r.foto_v));
      }
    }
  }
}
async function us(a, t = 256, e = 0.8) {
  const s = await createImageBitmap(a), i = Math.min(1, t / Math.max(s.width, s.height)), r = document.createElement("canvas");
  return r.width = Math.round(s.width * i), r.height = Math.round(s.height * i), r.getContext("2d").drawImage(s, 0, 0, r.width, r.height), r.toDataURL("image/jpeg", e);
}
const De = class De extends Z {
  constructor() {
    super(), this._config = {}, this.photos = new ti(), this._subscribing = !1, this._wasConnected = !1, this._error = "", this._connected = !0;
    for (const t of ["keydown", "keyup", "keypress"])
      this.addEventListener(t, (e) => {
        const s = e.composedPath()[0];
        s && (s.tagName === "INPUT" || s.tagName === "TEXTAREA") && e.stopPropagation();
      });
  }
  setConfig(t) {
    this._config = t ?? {}, this.api && (this.api = new Je(this.api.hass, this._config.geraet, this._config.person), this._unsub && this._subscribe());
  }
  getCardSize() {
    return 6;
  }
  set hass(t) {
    this.api ? this.api.hass = t : this.api = new Je(t, this._config.geraet, this._config.person);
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
    if (t instanceof vt) return;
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
De.properties = {
  _snap: { state: !0 },
  _error: { state: !0 },
  _connected: { state: !0 }
};
let tt = De;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ps = { ATTRIBUTE: 1, CHILD: 2 }, Me = (a) => (...t) => ({ _$litDirective$: a, values: t });
let fs = class {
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
class Pt extends fs {
  constructor(t) {
    if (super(t), this.it = v, t.type !== ps.CHILD) throw Error(this.constructor.directiveName + "() can only be used in child bindings");
  }
  render(t) {
    if (t === v || t == null) return this._t = void 0, this.it = t;
    if (t === dt) return t;
    if (typeof t != "string") throw Error(this.constructor.directiveName + "() called with a non-string value");
    if (t === this.it) return this._t;
    this.it = t;
    const e = [t];
    return e.raw = e, this._t = { _$litType$: this.constructor.resultType, strings: e, values: [] };
  }
}
Pt.directiveName = "unsafeHTML", Pt.resultType = 1;
const ei = Me(Pt);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
let le = class extends Pt {
};
le.directiveName = "unsafeSVG", le.resultType = 2;
const si = Me(le), Ce = {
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
}, Bt = "nachschub:", ii = {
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
}, Rt = "📦";
function it(a) {
  const t = a ?? "";
  if (!t.startsWith(Bt)) return t;
  const e = Ce[t.slice(Bt.length)];
  return e ? l`<svg viewBox="0 0 64 64" width="1em" height="1em" style="display:inline-block;vertical-align:-0.12em" aria-hidden="true">${si(e)}</svg>` : Rt;
}
const ni = {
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
  favourites: "Favoriten",
  fav_add: "Als Favorit markieren",
  fav_remove: "Kein Favorit mehr",
  mhd_title: "Haltbarkeit",
  mhd_empty: "Keine Artikel mit MHD",
  mhd_count_due: "{n} fällig",
  mhd_count_soon: "{n} bald",
  mhd_in_days: "in {n} Tagen",
  mhd_expired: "abgelaufen",
  mhd_days_ago: "vor {n} Tagen",
  yesterday: "gestern",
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
  scan_list: "Auf die Liste scannen",
  toast_on_list: "{name} steht auf der Liste",
  toast_already_on_list: "{name} steht schon auf der Liste",
  toast_stock_only: "{name} ist ein Nur-Bestand-Artikel und kommt nie auf die Liste",
  all_items: "Alle Artikel",
  wishes: "Wünsche",
  wish: "Wunsch",
  wish_by: "Wunsch von {who}",
  wish_add: "„{q}“ als Wunsch merken",
  wish_added: "Wunsch notiert: {n} × {w}",
  wish_how: "Artikel scannen, wählen oder neu anlegen",
  wish_scan: "Artikel scannen",
  wish_done_btn: "Ohne Artikel abhaken",
  wish_done: "„{w}“ abgehakt",
  wish_bought: "„{w}“ als {name} im Korb",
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
  group_sort_hint: "Vorschläge nach Warengruppe: per Barcode aus Open Food Facts, sonst nach dem Namen. Haken prüfen, Gruppe bei Bedarf ändern, Namen antippen zum Umbenennen, dann übernehmen.",
  group_loading: "Suche Vorschläge …",
  group_src_ean: "per Barcode",
  group_src_name: "nach Name",
  group_none_found: "Gruppe wählen",
  group_fine: "{n} Artikel passen schon.",
  match_title: "Ist das dein Artikel?",
  match_unknown_code: "Unbekannter Barcode {ean}",
  match_on_list: "auf der Liste",
  match_list_hint: "Keine Datenbank kennt den Code. Auf deiner Liste:",
  match_note: "Der Barcode wird dem Artikel zugeordnet und künftig direkt erkannt.",
  match_other: "Anderer Artikel…",
  match_new: "Neu anlegen",
  group_no_suggestion: "kein Vorschlag",
  rename: "Umbenennen",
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
}, Xe = {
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
  favourites: "Favourites",
  fav_add: "Mark as favourite",
  fav_remove: "Remove from favourites",
  mhd_title: "Shelf life",
  mhd_empty: "No items with a best-before date",
  mhd_count_due: "{n} due",
  mhd_count_soon: "{n} soon",
  mhd_in_days: "in {n} days",
  mhd_expired: "expired",
  mhd_days_ago: "{n} days ago",
  yesterday: "yesterday",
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
  scan_list: "Scan onto the list",
  toast_on_list: "{name} is on the list",
  toast_already_on_list: "{name} is already on the list",
  toast_stock_only: "{name} is stock only and never goes on the list",
  all_items: "All items",
  wishes: "Wishes",
  wish: "Wish",
  wish_by: "Wish of {who}",
  wish_add: "Note “{q}” as a wish",
  wish_added: "Wish noted: {n} × {w}",
  wish_how: "Scan, choose or create an item",
  wish_scan: "Scan item",
  wish_done_btn: "Tick off without item",
  wish_done: "“{w}” ticked off",
  wish_bought: "“{w}” in the basket as {name}",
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
  group_sort_hint: "Suggestions by product group: from Open Food Facts via barcode, else from the name. Check the ticks, change a group if needed, tap a name to rename it, then apply.",
  group_loading: "Looking for suggestions …",
  group_src_ean: "by barcode",
  group_src_name: "by name",
  group_none_found: "Choose group",
  group_fine: "{n} items already fit.",
  match_title: "Is this one of your items?",
  match_unknown_code: "Unknown barcode {ean}",
  match_on_list: "on the list",
  match_list_hint: "No database knows this code. On your list:",
  match_note: "The barcode is added to the item and recognised directly from now on.",
  match_other: "Other item…",
  match_new: "Create new",
  group_no_suggestion: "no suggestion",
  rename: "Rename",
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
function n(a, t = "en", e = {}) {
  let i = (t.startsWith("de") ? ni : Xe)[a] ?? Xe[a] ?? a;
  for (const [r, o] of Object.entries(e)) i = i.replace(`{${r}}`, String(o));
  return i;
}
const ai = 864e5, Ht = (a) => `${a.getFullYear()}-${String(a.getMonth() + 1).padStart(2, "0")}-${String(a.getDate()).padStart(2, "0")}`;
function Te(a) {
  const [t, e, s] = a.split("-").map(Number);
  return new Date(t, e - 1, s);
}
function he(a, t) {
  return new Date(a.getFullYear(), a.getMonth(), a.getDate() + t);
}
function ct(a, t = /* @__PURE__ */ new Date()) {
  const e = new Date(t.getFullYear(), t.getMonth(), t.getDate());
  return Math.round((Te(a).getTime() - e.getTime()) / ai);
}
function Be(a, t, e = /* @__PURE__ */ new Date()) {
  if (!a) return;
  const s = ct(a, e);
  if (s < 0) return { text: n("expired", t), level: "red" };
  if (s === 0) return { text: n("today", t), level: "red" };
  if (s === 1) return { text: n("tomorrow", t), level: "yellow" };
  if (s === 2) return { text: n("in_days", t, { n: 2 }), level: "yellow" };
}
function wt(a, t) {
  return `${new Intl.DateTimeFormat(t.startsWith("de") ? "de-DE" : "en-GB", {
    weekday: "short"
  }).format(a).replace(".", "")} ${String(a.getDate()).padStart(2, "0")}.${String(a.getMonth() + 1).padStart(2, "0")}.`;
}
const G = (a) => a.nachkauf !== !1, ze = (a) => G(a) && a.bestand <= a.schwelle, ri = (a) => Math.max(0, Math.min(1, a.bestand / Math.max(1, a.soll))), oi = (a) => a.filter((t) => t.status === "aktiv");
function yt(a) {
  return [
    ...new Set(a.map((t) => t.gruppe).filter((t) => !!t))
  ].sort((t, e) => t.localeCompare(e));
}
function zt(a) {
  if (!/^\d+$/.test(a) || ![8, 12, 13, 14].includes(a.length)) return !1;
  const t = [...a].map(Number), e = t.pop();
  return (10 - t.reverse().reduce((i, r, o) => i + r * (o % 2 === 0 ? 3 : 1), 0) % 10) % 10 === e;
}
const xt = (a) => a.einheit ? ` ${a.einheit}` : "", gs = ["Bund", "Netz", "Laib", "Portion", "Glas", "Beutel", "Dose", "Flasche", "Packung", "Kopf", "Schale"];
function Ft(a) {
  const t = a.trim().replace(/\s+/g, " ");
  let e = /^(\d{1,3})(?:\s*[x×*]\s*|\s+)(\S.*)$/i.exec(t);
  return e && !/^\d/.test(e[2]) ? { menge: Math.max(1, Number(e[1])), text: e[2].trim() } : (e = /^(.*\S)\s*[x×*]\s*(\d{1,3})$/i.exec(t), e ? { menge: Math.max(1, Number(e[2])), text: e[1].trim() } : { menge: 1, text: t });
}
function li(a) {
  return a && a.__esModule && Object.prototype.hasOwnProperty.call(a, "default") ? a.default : a;
}
var _s = { exports: {} };
(function(a, t) {
  var e = function() {
    var s = function(T, B) {
      var x = 236, E = 17, f = T, $ = r[B], u = null, h = 0, y = null, w = [], k = {}, N = function(g, _) {
        h = f * 4 + 17, u = function(p) {
          for (var m = new Array(p), b = 0; b < p; b += 1) {
            m[b] = new Array(p);
            for (var C = 0; C < p; C += 1)
              m[b][C] = null;
          }
          return m;
        }(h), P(0, 0), P(h - 7, 0), P(0, h - 7), K(), U(), et(g, _), f >= 7 && X(g), y == null && (y = Ls(f, $, w)), st(y, _);
      }, P = function(g, _) {
        for (var p = -1; p <= 7; p += 1)
          if (!(g + p <= -1 || h <= g + p))
            for (var m = -1; m <= 7; m += 1)
              _ + m <= -1 || h <= _ + m || (0 <= p && p <= 6 && (m == 0 || m == 6) || 0 <= m && m <= 6 && (p == 0 || p == 6) || 2 <= p && p <= 4 && 2 <= m && m <= 4 ? u[g + p][_ + m] = !0 : u[g + p][_ + m] = !1);
      }, R = function() {
        for (var g = 0, _ = 0, p = 0; p < 8; p += 1) {
          N(!0, p);
          var m = d.getLostPoint(k);
          (p == 0 || g > m) && (g = m, _ = p);
        }
        return _;
      }, U = function() {
        for (var g = 8; g < h - 8; g += 1)
          u[g][6] == null && (u[g][6] = g % 2 == 0);
        for (var _ = 8; _ < h - 8; _ += 1)
          u[6][_] == null && (u[6][_] = _ % 2 == 0);
      }, K = function() {
        for (var g = d.getPatternPosition(f), _ = 0; _ < g.length; _ += 1)
          for (var p = 0; p < g.length; p += 1) {
            var m = g[_], b = g[p];
            if (u[m][b] == null)
              for (var C = -2; C <= 2; C += 1)
                for (var O = -2; O <= 2; O += 1)
                  C == -2 || C == 2 || O == -2 || O == 2 || C == 0 && O == 0 ? u[m + C][b + O] = !0 : u[m + C][b + O] = !1;
          }
      }, X = function(g) {
        for (var _ = d.getBCHTypeNumber(f), p = 0; p < 18; p += 1) {
          var m = !g && (_ >> p & 1) == 1;
          u[Math.floor(p / 3)][p % 3 + h - 8 - 3] = m;
        }
        for (var p = 0; p < 18; p += 1) {
          var m = !g && (_ >> p & 1) == 1;
          u[p % 3 + h - 8 - 3][Math.floor(p / 3)] = m;
        }
      }, et = function(g, _) {
        for (var p = $ << 3 | _, m = d.getBCHTypeInfo(p), b = 0; b < 15; b += 1) {
          var C = !g && (m >> b & 1) == 1;
          b < 6 ? u[b][8] = C : b < 8 ? u[b + 1][8] = C : u[h - 15 + b][8] = C;
        }
        for (var b = 0; b < 15; b += 1) {
          var C = !g && (m >> b & 1) == 1;
          b < 8 ? u[8][h - b - 1] = C : b < 9 ? u[8][15 - b - 1 + 1] = C : u[8][15 - b - 1] = C;
        }
        u[h - 8][8] = !g;
      }, st = function(g, _) {
        for (var p = -1, m = h - 1, b = 7, C = 0, O = d.getMaskFunction(_), L = h - 1; L > 0; L -= 2)
          for (L == 6 && (L -= 1); ; ) {
            for (var H = 0; H < 2; H += 1)
              if (u[m][L - H] == null) {
                var j = !1;
                C < g.length && (j = (g[C] >>> b & 1) == 1);
                var I = O(m, L - H);
                I && (j = !j), u[m][L - H] = j, b -= 1, b == -1 && (C += 1, b = 7);
              }
            if (m += p, m < 0 || h <= m) {
              m -= p, p = -p;
              break;
            }
          }
      }, _t = function(g, _) {
        for (var p = 0, m = 0, b = 0, C = new Array(_.length), O = new Array(_.length), L = 0; L < _.length; L += 1) {
          var H = _[L].dataCount, j = _[L].totalCount - H;
          m = Math.max(m, H), b = Math.max(b, j), C[L] = new Array(H);
          for (var I = 0; I < C[L].length; I += 1)
            C[L][I] = 255 & g.getBuffer()[I + p];
          p += H;
          var Q = d.getErrorCorrectPolynomial(j), Y = M(C[L], Q.getLength() - 1), Ne = Y.mod(Q);
          O[L] = new Array(Q.getLength() - 1);
          for (var I = 0; I < O[L].length; I += 1) {
            var Pe = I + Ne.getLength() - O[L].length;
            O[L][I] = Pe >= 0 ? Ne.getAt(Pe) : 0;
          }
        }
        for (var Re = 0, I = 0; I < _.length; I += 1)
          Re += _[I].totalCount;
        for (var te = new Array(Re), Dt = 0, I = 0; I < m; I += 1)
          for (var L = 0; L < _.length; L += 1)
            I < C[L].length && (te[Dt] = C[L][I], Dt += 1);
        for (var I = 0; I < b; I += 1)
          for (var L = 0; L < _.length; L += 1)
            I < O[L].length && (te[Dt] = O[L][I], Dt += 1);
        return te;
      }, Ls = function(g, _, p) {
        for (var m = S.getRSBlocks(g, _), b = A(), C = 0; C < p.length; C += 1) {
          var O = p[C];
          b.put(O.getMode(), 4), b.put(O.getLength(), d.getLengthInBits(O.getMode(), g)), O.write(b);
        }
        for (var L = 0, C = 0; C < m.length; C += 1)
          L += m[C].dataCount;
        if (b.getLengthInBits() > L * 8)
          throw "code length overflow. (" + b.getLengthInBits() + ">" + L * 8 + ")";
        for (b.getLengthInBits() + 4 <= L * 8 && b.put(0, 4); b.getLengthInBits() % 8 != 0; )
          b.putBit(!1);
        for (; !(b.getLengthInBits() >= L * 8 || (b.put(x, 8), b.getLengthInBits() >= L * 8)); )
          b.put(E, 8);
        return _t(b, m);
      };
      k.addData = function(g, _) {
        _ = _ || "Byte";
        var p = null;
        switch (_) {
          case "Numeric":
            p = D(g);
            break;
          case "Alphanumeric":
            p = F(g);
            break;
          case "Byte":
            p = q(g);
            break;
          case "Kanji":
            p = rt(g);
            break;
          default:
            throw "mode:" + _;
        }
        w.push(p), y = null;
      }, k.isDark = function(g, _) {
        if (g < 0 || h <= g || _ < 0 || h <= _)
          throw g + "," + _;
        return u[g][_];
      }, k.getModuleCount = function() {
        return h;
      }, k.make = function() {
        if (f < 1) {
          for (var g = 1; g < 40; g++) {
            for (var _ = S.getRSBlocks(g, $), p = A(), m = 0; m < w.length; m++) {
              var b = w[m];
              p.put(b.getMode(), 4), p.put(b.getLength(), d.getLengthInBits(b.getMode(), g)), b.write(p);
            }
            for (var C = 0, m = 0; m < _.length; m++)
              C += _[m].dataCount;
            if (p.getLengthInBits() <= C * 8)
              break;
          }
          f = g;
        }
        N(!1, R());
      }, k.createTableTag = function(g, _) {
        g = g || 2, _ = typeof _ > "u" ? g * 4 : _;
        var p = "";
        p += '<table style="', p += " border-width: 0px; border-style: none;", p += " border-collapse: collapse;", p += " padding: 0px; margin: " + _ + "px;", p += '">', p += "<tbody>";
        for (var m = 0; m < k.getModuleCount(); m += 1) {
          p += "<tr>";
          for (var b = 0; b < k.getModuleCount(); b += 1)
            p += '<td style="', p += " border-width: 0px; border-style: none;", p += " border-collapse: collapse;", p += " padding: 0px; margin: 0px;", p += " width: " + g + "px;", p += " height: " + g + "px;", p += " background-color: ", p += k.isDark(m, b) ? "#000000" : "#ffffff", p += ";", p += '"/>';
          p += "</tr>";
        }
        return p += "</tbody>", p += "</table>", p;
      }, k.createSvgTag = function(g, _, p, m) {
        var b = {};
        typeof arguments[0] == "object" && (b = arguments[0], g = b.cellSize, _ = b.margin, p = b.alt, m = b.title), g = g || 2, _ = typeof _ > "u" ? g * 4 : _, p = typeof p == "string" ? { text: p } : p || {}, p.text = p.text || null, p.id = p.text ? p.id || "qrcode-description" : null, m = typeof m == "string" ? { text: m } : m || {}, m.text = m.text || null, m.id = m.text ? m.id || "qrcode-title" : null;
        var C = k.getModuleCount() * g + _ * 2, O, L, H, j, I = "", Q;
        for (Q = "l" + g + ",0 0," + g + " -" + g + ",0 0,-" + g + "z ", I += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"', I += b.scalable ? "" : ' width="' + C + 'px" height="' + C + 'px"', I += ' viewBox="0 0 ' + C + " " + C + '" ', I += ' preserveAspectRatio="xMinYMin meet"', I += m.text || p.text ? ' role="img" aria-labelledby="' + mt([m.id, p.id].join(" ").trim()) + '"' : "", I += ">", I += m.text ? '<title id="' + mt(m.id) + '">' + mt(m.text) + "</title>" : "", I += p.text ? '<description id="' + mt(p.id) + '">' + mt(p.text) + "</description>" : "", I += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>', I += '<path d="', H = 0; H < k.getModuleCount(); H += 1)
          for (j = H * g + _, O = 0; O < k.getModuleCount(); O += 1)
            k.isDark(H, O) && (L = O * g + _, I += "M" + L + "," + j + Q);
        return I += '" stroke="transparent" fill="black"/>', I += "</svg>", I;
      }, k.createDataURL = function(g, _) {
        g = g || 2, _ = typeof _ > "u" ? g * 4 : _;
        var p = k.getModuleCount() * g + _ * 2, m = _, b = p - _;
        return zs(p, p, function(C, O) {
          if (m <= C && C < b && m <= O && O < b) {
            var L = Math.floor((C - m) / g), H = Math.floor((O - m) / g);
            return k.isDark(H, L) ? 0 : 1;
          } else
            return 1;
        });
      }, k.createImgTag = function(g, _, p) {
        g = g || 2, _ = typeof _ > "u" ? g * 4 : _;
        var m = k.getModuleCount() * g + _ * 2, b = "";
        return b += "<img", b += ' src="', b += k.createDataURL(g, _), b += '"', b += ' width="', b += m, b += '"', b += ' height="', b += m, b += '"', p && (b += ' alt="', b += mt(p), b += '"'), b += "/>", b;
      };
      var mt = function(g) {
        for (var _ = "", p = 0; p < g.length; p += 1) {
          var m = g.charAt(p);
          switch (m) {
            case "<":
              _ += "&lt;";
              break;
            case ">":
              _ += "&gt;";
              break;
            case "&":
              _ += "&amp;";
              break;
            case '"':
              _ += "&quot;";
              break;
            default:
              _ += m;
              break;
          }
        }
        return _;
      }, Ds = function(g) {
        var _ = 1;
        g = typeof g > "u" ? _ * 2 : g;
        var p = k.getModuleCount() * _ + g * 2, m = g, b = p - g, C, O, L, H, j, I = {
          "██": "█",
          "█ ": "▀",
          " █": "▄",
          "  ": " "
        }, Q = {
          "██": "▀",
          "█ ": "▀",
          " █": " ",
          "  ": " "
        }, Y = "";
        for (C = 0; C < p; C += 2) {
          for (L = Math.floor((C - m) / _), H = Math.floor((C + 1 - m) / _), O = 0; O < p; O += 1)
            j = "█", m <= O && O < b && m <= C && C < b && k.isDark(L, Math.floor((O - m) / _)) && (j = " "), m <= O && O < b && m <= C + 1 && C + 1 < b && k.isDark(H, Math.floor((O - m) / _)) ? j += " " : j += "█", Y += g < 1 && C + 1 >= b ? Q[j] : I[j];
          Y += `
`;
        }
        return p % 2 && g > 0 ? Y.substring(0, Y.length - p - 1) + Array(p + 1).join("▀") : Y.substring(0, Y.length - 1);
      };
      return k.createASCII = function(g, _) {
        if (g = g || 1, g < 2)
          return Ds(_);
        g -= 1, _ = typeof _ > "u" ? g * 2 : _;
        var p = k.getModuleCount() * g + _ * 2, m = _, b = p - _, C, O, L, H, j = Array(g + 1).join("██"), I = Array(g + 1).join("  "), Q = "", Y = "";
        for (C = 0; C < p; C += 1) {
          for (L = Math.floor((C - m) / g), Y = "", O = 0; O < p; O += 1)
            H = 1, m <= O && O < b && m <= C && C < b && k.isDark(L, Math.floor((O - m) / g)) && (H = 0), Y += H ? j : I;
          for (L = 0; L < g; L += 1)
            Q += Y + `
`;
        }
        return Q.substring(0, Q.length - 1);
      }, k.renderTo2dContext = function(g, _) {
        _ = _ || 2;
        for (var p = k.getModuleCount(), m = 0; m < p; m++)
          for (var b = 0; b < p; b++)
            g.fillStyle = k.isDark(m, b) ? "black" : "white", g.fillRect(m * _, b * _, _, _);
      }, k;
    };
    s.stringToBytesFuncs = {
      default: function(T) {
        for (var B = [], x = 0; x < T.length; x += 1) {
          var E = T.charCodeAt(x);
          B.push(E & 255);
        }
        return B;
      }
    }, s.stringToBytes = s.stringToBytesFuncs.default, s.createStringToBytes = function(T, B) {
      var x = function() {
        for (var f = ot(T), $ = function() {
          var U = f.read();
          if (U == -1) throw "eof";
          return U;
        }, u = 0, h = {}; ; ) {
          var y = f.read();
          if (y == -1) break;
          var w = $(), k = $(), N = $(), P = String.fromCharCode(y << 8 | w), R = k << 8 | N;
          h[P] = R, u += 1;
        }
        if (u != B)
          throw u + " != " + B;
        return h;
      }(), E = 63;
      return function(f) {
        for (var $ = [], u = 0; u < f.length; u += 1) {
          var h = f.charCodeAt(u);
          if (h < 128)
            $.push(h);
          else {
            var y = x[f.charAt(u)];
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
    }, r = {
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
    }, d = function() {
      var T = [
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
      ], B = 1335, x = 7973, E = 21522, f = {}, $ = function(u) {
        for (var h = 0; u != 0; )
          h += 1, u >>>= 1;
        return h;
      };
      return f.getBCHTypeInfo = function(u) {
        for (var h = u << 10; $(h) - $(B) >= 0; )
          h ^= B << $(h) - $(B);
        return (u << 10 | h) ^ E;
      }, f.getBCHTypeNumber = function(u) {
        for (var h = u << 12; $(h) - $(x) >= 0; )
          h ^= x << $(h) - $(x);
        return u << 12 | h;
      }, f.getPatternPosition = function(u) {
        return T[u - 1];
      }, f.getMaskFunction = function(u) {
        switch (u) {
          case o.PATTERN000:
            return function(h, y) {
              return (h + y) % 2 == 0;
            };
          case o.PATTERN001:
            return function(h, y) {
              return h % 2 == 0;
            };
          case o.PATTERN010:
            return function(h, y) {
              return y % 3 == 0;
            };
          case o.PATTERN011:
            return function(h, y) {
              return (h + y) % 3 == 0;
            };
          case o.PATTERN100:
            return function(h, y) {
              return (Math.floor(h / 2) + Math.floor(y / 3)) % 2 == 0;
            };
          case o.PATTERN101:
            return function(h, y) {
              return h * y % 2 + h * y % 3 == 0;
            };
          case o.PATTERN110:
            return function(h, y) {
              return (h * y % 2 + h * y % 3) % 2 == 0;
            };
          case o.PATTERN111:
            return function(h, y) {
              return (h * y % 3 + (h + y) % 2) % 2 == 0;
            };
          default:
            throw "bad maskPattern:" + u;
        }
      }, f.getErrorCorrectPolynomial = function(u) {
        for (var h = M([1], 0), y = 0; y < u; y += 1)
          h = h.multiply(M([1, c.gexp(y)], 0));
        return h;
      }, f.getLengthInBits = function(u, h) {
        if (1 <= h && h < 10)
          switch (u) {
            case i.MODE_NUMBER:
              return 10;
            case i.MODE_ALPHA_NUM:
              return 9;
            case i.MODE_8BIT_BYTE:
              return 8;
            case i.MODE_KANJI:
              return 8;
            default:
              throw "mode:" + u;
          }
        else if (h < 27)
          switch (u) {
            case i.MODE_NUMBER:
              return 12;
            case i.MODE_ALPHA_NUM:
              return 11;
            case i.MODE_8BIT_BYTE:
              return 16;
            case i.MODE_KANJI:
              return 10;
            default:
              throw "mode:" + u;
          }
        else if (h < 41)
          switch (u) {
            case i.MODE_NUMBER:
              return 14;
            case i.MODE_ALPHA_NUM:
              return 13;
            case i.MODE_8BIT_BYTE:
              return 16;
            case i.MODE_KANJI:
              return 12;
            default:
              throw "mode:" + u;
          }
        else
          throw "type:" + h;
      }, f.getLostPoint = function(u) {
        for (var h = u.getModuleCount(), y = 0, w = 0; w < h; w += 1)
          for (var k = 0; k < h; k += 1) {
            for (var N = 0, P = u.isDark(w, k), R = -1; R <= 1; R += 1)
              if (!(w + R < 0 || h <= w + R))
                for (var U = -1; U <= 1; U += 1)
                  k + U < 0 || h <= k + U || R == 0 && U == 0 || P == u.isDark(w + R, k + U) && (N += 1);
            N > 5 && (y += 3 + N - 5);
          }
        for (var w = 0; w < h - 1; w += 1)
          for (var k = 0; k < h - 1; k += 1) {
            var K = 0;
            u.isDark(w, k) && (K += 1), u.isDark(w + 1, k) && (K += 1), u.isDark(w, k + 1) && (K += 1), u.isDark(w + 1, k + 1) && (K += 1), (K == 0 || K == 4) && (y += 3);
          }
        for (var w = 0; w < h; w += 1)
          for (var k = 0; k < h - 6; k += 1)
            u.isDark(w, k) && !u.isDark(w, k + 1) && u.isDark(w, k + 2) && u.isDark(w, k + 3) && u.isDark(w, k + 4) && !u.isDark(w, k + 5) && u.isDark(w, k + 6) && (y += 40);
        for (var k = 0; k < h; k += 1)
          for (var w = 0; w < h - 6; w += 1)
            u.isDark(w, k) && !u.isDark(w + 1, k) && u.isDark(w + 2, k) && u.isDark(w + 3, k) && u.isDark(w + 4, k) && !u.isDark(w + 5, k) && u.isDark(w + 6, k) && (y += 40);
        for (var X = 0, k = 0; k < h; k += 1)
          for (var w = 0; w < h; w += 1)
            u.isDark(w, k) && (X += 1);
        var et = Math.abs(100 * X / h / h - 50) / 5;
        return y += et * 10, y;
      }, f;
    }(), c = function() {
      for (var T = new Array(256), B = new Array(256), x = 0; x < 8; x += 1)
        T[x] = 1 << x;
      for (var x = 8; x < 256; x += 1)
        T[x] = T[x - 4] ^ T[x - 5] ^ T[x - 6] ^ T[x - 8];
      for (var x = 0; x < 255; x += 1)
        B[T[x]] = x;
      var E = {};
      return E.glog = function(f) {
        if (f < 1)
          throw "glog(" + f + ")";
        return B[f];
      }, E.gexp = function(f) {
        for (; f < 0; )
          f += 255;
        for (; f >= 256; )
          f -= 255;
        return T[f];
      }, E;
    }();
    function M(T, B) {
      if (typeof T.length > "u")
        throw T.length + "/" + B;
      var x = function() {
        for (var f = 0; f < T.length && T[f] == 0; )
          f += 1;
        for (var $ = new Array(T.length - f + B), u = 0; u < T.length - f; u += 1)
          $[u] = T[u + f];
        return $;
      }(), E = {};
      return E.getAt = function(f) {
        return x[f];
      }, E.getLength = function() {
        return x.length;
      }, E.multiply = function(f) {
        for (var $ = new Array(E.getLength() + f.getLength() - 1), u = 0; u < E.getLength(); u += 1)
          for (var h = 0; h < f.getLength(); h += 1)
            $[u + h] ^= c.gexp(c.glog(E.getAt(u)) + c.glog(f.getAt(h)));
        return M($, 0);
      }, E.mod = function(f) {
        if (E.getLength() - f.getLength() < 0)
          return E;
        for (var $ = c.glog(E.getAt(0)) - c.glog(f.getAt(0)), u = new Array(E.getLength()), h = 0; h < E.getLength(); h += 1)
          u[h] = E.getAt(h);
        for (var h = 0; h < f.getLength(); h += 1)
          u[h] ^= c.gexp(c.glog(f.getAt(h)) + $);
        return M(u, 0).mod(f);
      }, E;
    }
    var S = function() {
      var T = [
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
      ], B = function(f, $) {
        var u = {};
        return u.totalCount = f, u.dataCount = $, u;
      }, x = {}, E = function(f, $) {
        switch ($) {
          case r.L:
            return T[(f - 1) * 4 + 0];
          case r.M:
            return T[(f - 1) * 4 + 1];
          case r.Q:
            return T[(f - 1) * 4 + 2];
          case r.H:
            return T[(f - 1) * 4 + 3];
          default:
            return;
        }
      };
      return x.getRSBlocks = function(f, $) {
        var u = E(f, $);
        if (typeof u > "u")
          throw "bad rs block @ typeNumber:" + f + "/errorCorrectionLevel:" + $;
        for (var h = u.length / 3, y = [], w = 0; w < h; w += 1)
          for (var k = u[w * 3 + 0], N = u[w * 3 + 1], P = u[w * 3 + 2], R = 0; R < k; R += 1)
            y.push(B(N, P));
        return y;
      }, x;
    }(), A = function() {
      var T = [], B = 0, x = {};
      return x.getBuffer = function() {
        return T;
      }, x.getAt = function(E) {
        var f = Math.floor(E / 8);
        return (T[f] >>> 7 - E % 8 & 1) == 1;
      }, x.put = function(E, f) {
        for (var $ = 0; $ < f; $ += 1)
          x.putBit((E >>> f - $ - 1 & 1) == 1);
      }, x.getLengthInBits = function() {
        return B;
      }, x.putBit = function(E) {
        var f = Math.floor(B / 8);
        T.length <= f && T.push(0), E && (T[f] |= 128 >>> B % 8), B += 1;
      }, x;
    }, D = function(T) {
      var B = i.MODE_NUMBER, x = T, E = {};
      E.getMode = function() {
        return B;
      }, E.getLength = function(u) {
        return x.length;
      }, E.write = function(u) {
        for (var h = x, y = 0; y + 2 < h.length; )
          u.put(f(h.substring(y, y + 3)), 10), y += 3;
        y < h.length && (h.length - y == 1 ? u.put(f(h.substring(y, y + 1)), 4) : h.length - y == 2 && u.put(f(h.substring(y, y + 2)), 7));
      };
      var f = function(u) {
        for (var h = 0, y = 0; y < u.length; y += 1)
          h = h * 10 + $(u.charAt(y));
        return h;
      }, $ = function(u) {
        if ("0" <= u && u <= "9")
          return u.charCodeAt(0) - 48;
        throw "illegal char :" + u;
      };
      return E;
    }, F = function(T) {
      var B = i.MODE_ALPHA_NUM, x = T, E = {};
      E.getMode = function() {
        return B;
      }, E.getLength = function($) {
        return x.length;
      }, E.write = function($) {
        for (var u = x, h = 0; h + 1 < u.length; )
          $.put(
            f(u.charAt(h)) * 45 + f(u.charAt(h + 1)),
            11
          ), h += 2;
        h < u.length && $.put(f(u.charAt(h)), 6);
      };
      var f = function($) {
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
    }, q = function(T) {
      var B = i.MODE_8BIT_BYTE, x = s.stringToBytes(T), E = {};
      return E.getMode = function() {
        return B;
      }, E.getLength = function(f) {
        return x.length;
      }, E.write = function(f) {
        for (var $ = 0; $ < x.length; $ += 1)
          f.put(x[$], 8);
      }, E;
    }, rt = function(T) {
      var B = i.MODE_KANJI, x = s.stringToBytesFuncs.SJIS;
      if (!x)
        throw "sjis not supported.";
      (function($, u) {
        var h = x($);
        if (h.length != 2 || (h[0] << 8 | h[1]) != u)
          throw "sjis not supported.";
      })("友", 38726);
      var E = x(T), f = {};
      return f.getMode = function() {
        return B;
      }, f.getLength = function($) {
        return ~~(E.length / 2);
      }, f.write = function($) {
        for (var u = E, h = 0; h + 1 < u.length; ) {
          var y = (255 & u[h]) << 8 | 255 & u[h + 1];
          if (33088 <= y && y <= 40956)
            y -= 33088;
          else if (57408 <= y && y <= 60351)
            y -= 49472;
          else
            throw "illegal char at " + (h + 1) + "/" + y;
          y = (y >>> 8 & 255) * 192 + (y & 255), $.put(y, 13), h += 2;
        }
        if (h < u.length)
          throw "illegal char at " + (h + 1);
      }, f;
    }, J = function() {
      var T = [], B = {};
      return B.writeByte = function(x) {
        T.push(x & 255);
      }, B.writeShort = function(x) {
        B.writeByte(x), B.writeByte(x >>> 8);
      }, B.writeBytes = function(x, E, f) {
        E = E || 0, f = f || x.length;
        for (var $ = 0; $ < f; $ += 1)
          B.writeByte(x[$ + E]);
      }, B.writeString = function(x) {
        for (var E = 0; E < x.length; E += 1)
          B.writeByte(x.charCodeAt(E));
      }, B.toByteArray = function() {
        return T;
      }, B.toString = function() {
        var x = "";
        x += "[";
        for (var E = 0; E < T.length; E += 1)
          E > 0 && (x += ","), x += T[E];
        return x += "]", x;
      }, B;
    }, z = function() {
      var T = 0, B = 0, x = 0, E = "", f = {}, $ = function(h) {
        E += String.fromCharCode(u(h & 63));
      }, u = function(h) {
        if (!(h < 0)) {
          if (h < 26)
            return 65 + h;
          if (h < 52)
            return 97 + (h - 26);
          if (h < 62)
            return 48 + (h - 52);
          if (h == 62)
            return 43;
          if (h == 63)
            return 47;
        }
        throw "n:" + h;
      };
      return f.writeByte = function(h) {
        for (T = T << 8 | h & 255, B += 8, x += 1; B >= 6; )
          $(T >>> B - 6), B -= 6;
      }, f.flush = function() {
        if (B > 0 && ($(T << 6 - B), T = 0, B = 0), x % 3 != 0)
          for (var h = 3 - x % 3, y = 0; y < h; y += 1)
            E += "=";
      }, f.toString = function() {
        return E;
      }, f;
    }, ot = function(T) {
      var B = T, x = 0, E = 0, f = 0, $ = {};
      $.read = function() {
        for (; f < 8; ) {
          if (x >= B.length) {
            if (f == 0)
              return -1;
            throw "unexpected end of file./" + f;
          }
          var h = B.charAt(x);
          if (x += 1, h == "=")
            return f = 0, -1;
          if (h.match(/^\s$/))
            continue;
          E = E << 6 | u(h.charCodeAt(0)), f += 6;
        }
        var y = E >>> f - 8 & 255;
        return f -= 8, y;
      };
      var u = function(h) {
        if (65 <= h && h <= 90)
          return h - 65;
        if (97 <= h && h <= 122)
          return h - 97 + 26;
        if (48 <= h && h <= 57)
          return h - 48 + 52;
        if (h == 43)
          return 62;
        if (h == 47)
          return 63;
        throw "c:" + h;
      };
      return $;
    }, Bs = function(T, B) {
      var x = T, E = B, f = new Array(T * B), $ = {};
      $.setPixel = function(w, k, N) {
        f[k * x + w] = N;
      }, $.write = function(w) {
        w.writeString("GIF87a"), w.writeShort(x), w.writeShort(E), w.writeByte(128), w.writeByte(0), w.writeByte(0), w.writeByte(0), w.writeByte(0), w.writeByte(0), w.writeByte(255), w.writeByte(255), w.writeByte(255), w.writeString(","), w.writeShort(0), w.writeShort(0), w.writeShort(x), w.writeShort(E), w.writeByte(0);
        var k = 2, N = h(k);
        w.writeByte(k);
        for (var P = 0; N.length - P > 255; )
          w.writeByte(255), w.writeBytes(N, P, 255), P += 255;
        w.writeByte(N.length - P), w.writeBytes(N, P, N.length - P), w.writeByte(0), w.writeString(";");
      };
      var u = function(w) {
        var k = w, N = 0, P = 0, R = {};
        return R.write = function(U, K) {
          if (U >>> K)
            throw "length over";
          for (; N + K >= 8; )
            k.writeByte(255 & (U << N | P)), K -= 8 - N, U >>>= 8 - N, P = 0, N = 0;
          P = U << N | P, N = N + K;
        }, R.flush = function() {
          N > 0 && k.writeByte(P);
        }, R;
      }, h = function(w) {
        for (var k = 1 << w, N = (1 << w) + 1, P = w + 1, R = y(), U = 0; U < k; U += 1)
          R.add(String.fromCharCode(U));
        R.add(String.fromCharCode(k)), R.add(String.fromCharCode(N));
        var K = J(), X = u(K);
        X.write(k, P);
        var et = 0, st = String.fromCharCode(f[et]);
        for (et += 1; et < f.length; ) {
          var _t = String.fromCharCode(f[et]);
          et += 1, R.contains(st + _t) ? st = st + _t : (X.write(R.indexOf(st), P), R.size() < 4095 && (R.size() == 1 << P && (P += 1), R.add(st + _t)), st = _t);
        }
        return X.write(R.indexOf(st), P), X.write(N, P), X.flush(), K.toByteArray();
      }, y = function() {
        var w = {}, k = 0, N = {};
        return N.add = function(P) {
          if (N.contains(P))
            throw "dup key:" + P;
          w[P] = k, k += 1;
        }, N.size = function() {
          return k;
        }, N.indexOf = function(P) {
          return w[P];
        }, N.contains = function(P) {
          return typeof w[P] < "u";
        }, N;
      };
      return $;
    }, zs = function(T, B, x) {
      for (var E = Bs(T, B), f = 0; f < B; f += 1)
        for (var $ = 0; $ < T; $ += 1)
          E.setPixel($, f, x($, f));
      var u = J();
      E.write(u);
      for (var h = z(), y = u.toByteArray(), w = 0; w < y.length; w += 1)
        h.writeByte(y[w]);
      return h.flush(), "data:image/gif;base64," + h;
    };
    return s;
  }();
  (function() {
    e.stringToBytesFuncs["UTF-8"] = function(s) {
      function i(r) {
        for (var o = [], d = 0; d < r.length; d++) {
          var c = r.charCodeAt(d);
          c < 128 ? o.push(c) : c < 2048 ? o.push(
            192 | c >> 6,
            128 | c & 63
          ) : c < 55296 || c >= 57344 ? o.push(
            224 | c >> 12,
            128 | c >> 6 & 63,
            128 | c & 63
          ) : (d++, c = 65536 + ((c & 1023) << 10 | r.charCodeAt(d) & 1023), o.push(
            240 | c >> 18,
            128 | c >> 12 & 63,
            128 | c >> 6 & 63,
            128 | c & 63
          ));
        }
        return o;
      }
      return i(s);
    };
  })(), function(s) {
    a.exports = s();
  }(function() {
    return e;
  });
})(_s);
var hi = _s.exports;
const ci = /* @__PURE__ */ li(hi), di = "NSB:", ui = (a) => `${di}${a}`;
function pi(a) {
  const t = /^NSB:([A-Za-z0-9_-]{1,64})$/.exec((a ?? "").trim());
  return t ? t[1] : null;
}
function fi(a, t) {
  const e = a.filter((s) => s.status !== "archiviert");
  return e.find((s) => s.id === t) ?? e.find((s) => (s.alte_ids ?? []).includes(t)) ?? a.find((s) => s.id === t);
}
function gi(a) {
  const t = ci(0, "M");
  return t.addData(a), t.make(), t.createSvgTag({ cellSize: 4, margin: 0, scalable: !0 });
}
const St = (a) => a.replace(/[&<>"']/g, (t) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[t]);
function _i(a) {
  const t = a ?? "";
  if (!t.startsWith(Bt)) return St(t || Rt);
  const e = Ce[t.slice(Bt.length)];
  return e ? `<svg viewBox="0 0 64 64" width="1em" height="1em">${e}</svg>` : Rt;
}
const ce = 12;
function ms(a, t) {
  const e = [a.gruppe, a.einheit].filter(Boolean).map((i) => St(i)).join(" · "), s = t.datum ? `<div class="d">${St(n("label_date", t.lang, { d: (/* @__PURE__ */ new Date(t.datum + "T00:00:00")).toLocaleDateString(t.lang) }))}</div>` : "";
  return `<div class="lbl"><div class="qr">${gi(ui(a.id))}</div><div class="txt"><div class="sym">${_i(a.symbol)}</div><div class="nm">${St(a.name)}</div>` + (e ? `<div class="gr">${e}</div>` : "") + s + '<div class="hint">Nachschub</div></div></div>';
}
const bs = `
.lbl{display:flex;gap:4mm;align-items:center;box-sizing:border-box;overflow:hidden;font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;color:#000;background:#fff}
.qr{flex:none}.qr svg{display:block;width:100%;height:100%}
.txt{min-width:0}.sym{line-height:1}.sym svg{display:inline-block;vertical-align:-.12em}
.nm{font-weight:800;line-height:1.15;overflow-wrap:anywhere}.gr,.d{color:#444}.hint{color:#999}
.a4 .lbl{height:42mm;padding:3mm;border:.2mm dashed #bbb;border-radius:3mm}.a4 .qr{width:32mm;height:32mm}
.a4 .sym{font-size:20pt}.a4 .nm{font-size:13pt;margin-top:1.5mm}.a4 .gr,.a4 .d{font-size:9pt;margin-top:1mm}.a4 .hint{font-size:7pt;margin-top:2mm}
.small .lbl{width:50mm;height:25mm;padding:2mm;gap:2mm}.small .qr{width:21mm;height:21mm}
.small .sym{display:none}.small .nm{font-size:9pt}.small .gr,.small .d{font-size:7pt;margin-top:.8mm}.small .hint{display:none}
`;
function mi(a, t) {
  const e = ms(a, t), s = Math.max(1, Math.min(t.format === "a4" ? ce : 50, Math.round(t.count))), i = t.format === "a4" ? "@page{size:A4;margin:12mm 10mm}.a4{display:grid;grid-template-columns:repeat(2,1fr);gap:3mm 4mm}" : "@page{size:50mm 25mm;margin:0}.small .lbl{break-after:page}";
  return `<!doctype html><html><head><meta charset="utf-8"><title>${St(a.name)}</title><style>html,body{margin:0;background:#fff}${bs}${i}</style></head><body><div class="${t.format}">${e.repeat(s)}</div></body></html>`;
}
function bi(a) {
  const t = document.createElement("iframe");
  t.setAttribute("aria-hidden", "true"), t.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden", t.onload = () => {
    const e = t.contentWindow;
    try {
      e.focus(), e.print();
    } catch {
      const s = URL.createObjectURL(new Blob([a], { type: "text/html" }));
      window.open(s, "_blank"), setTimeout(() => URL.revokeObjectURL(s), 6e4);
    }
    setTimeout(() => t.remove(), 6e4);
  }, t.srcdoc = a, document.body.appendChild(t);
}
const nt = W`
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
    --n-yellow-text: color-mix(in srgb, #b07800 45%, var(--n-text)); /* readable on light and dark */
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
const vs = "important", vi = " !" + vs, de = Me(class extends fs {
  constructor(a) {
    var t;
    if (super(a), a.type !== ps.ATTRIBUTE || a.name !== "style" || ((t = a.strings) == null ? void 0 : t.length) > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
  }
  render(a) {
    return Object.keys(a).reduce((t, e) => {
      const s = a[e];
      return s == null ? t : t + `${e = e.includes("-") ? e : e.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${s};`;
    }, "");
  }
  update(a, [t]) {
    const { style: e } = a.element;
    if (this.ft === void 0) return this.ft = new Set(Object.keys(t)), this.render(t);
    for (const s of this.ft) t[s] == null && (this.ft.delete(s), s.includes("-") ? e.removeProperty(s) : e[s] = null);
    for (const s in t) {
      const i = t[s];
      if (i != null) {
        this.ft.add(s);
        const r = typeof i == "string" && i.endsWith(vi);
        s.includes("-") || r ? e.setProperty(s, r ? i.slice(0, -11) : i, r ? vs : "") : e[s] = i;
      }
    }
    return dt;
  }
}), ts = ["#F6E3DC", "#F4E1E3", "#FAF0CF", "#E3ECF6", "#EAE4F4", "#F0EBDD", "#E1F0E5", "#F3E6D8"];
function ws(a) {
  let t = 0;
  for (const e of a) t = t * 31 + e.charCodeAt(0) >>> 0;
  return ts[t % ts.length];
}
const qt = class qt extends Z {
  constructor() {
    super(), this.value = 0, this.min = 0, this.max = 999, this.big = !1, this.compact = !1;
  }
  _set(t) {
    const e = Math.max(this.min, Math.min(this.max, t));
    e !== this.value && this.dispatchEvent(new CustomEvent("change", { detail: e, bubbles: !0, composed: !0 }));
  }
  render() {
    return l`<div class="st ${this.big ? "big" : ""} ${this.compact ? "compact" : ""}">
      <button data-minus aria-label="−" ?disabled=${this.value <= this.min} @click=${() => this._set(this.value - 1)}>−</button>
      <span class="val">${this.value}</span>
      <button data-plus class="plus" aria-label="+" ?disabled=${this.value >= this.max} @click=${() => this._set(this.value + 1)}>+</button>
    </div>`;
  }
};
qt.properties = {
  value: { type: Number },
  min: { type: Number },
  max: { type: Number },
  big: { type: Boolean },
  compact: { type: Boolean }
}, qt.styles = W`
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
let ue = qt;
customElements.define("nachschub-stepper", ue);
const Oe = class Oe extends Z {
  close() {
    this.dispatchEvent(new CustomEvent("close", { bubbles: !0, composed: !0 }));
  }
  render() {
    return l`<div class="backdrop" @click=${(t) => t.target === t.currentTarget && this.close()}>
      <div class="sheet"><slot></slot></div>
    </div>`;
  }
};
Oe.styles = W`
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
let pe = Oe;
customElements.define("nachschub-sheet", pe);
function V(a, t, e = 44) {
  const s = t ? { width: `${e}px`, height: `${e}px`, backgroundImage: `url(${t})` } : { width: `${e}px`, height: `${e}px`, background: ws(a.name), fontSize: `${Math.round(e * 0.6)}px` };
  return l`<div class="thumb ${t ? "photo" : ""}" style=${de(s)}>${t ? v : it(a.symbol)}</div>`;
}
const at = W`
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
`, xs = [
  ...Object.keys(Ce).map((a) => Bt + a),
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
], Ut = class Ut extends Z {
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
    return l`<div class="pick">
      <div class="chips-wrap">
        ${t.map((e) => l`<button class="chipx ${this.symbols ? "sym" : ""} ${e === this.value ? "on" : ""}"
          data-opt=${e} @click=${() => this._pick(e)}>${this.symbols ? it(e) : e}</button>`)}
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
Ut.properties = {
  options: { attribute: !1 },
  value: {},
  placeholder: {},
  addLabel: {},
  allowNone: { type: Boolean },
  symbols: { type: Boolean },
  _text: { state: !0 }
}, Ut.styles = [
  at,
  W`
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
let fe = Ut;
customElements.define("nachschub-picker", fe);
const jt = class jt extends Z {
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
    this._mode = t, this._err = "", this._n = t === "target" ? e.soll : t === "threshold" ? e.schwelle : t === "pack" ? e.gebinde : t === "add_stock" || t === "label" ? 1 : e.haltbarkeit_tage ?? 7, this._date = t === "add_stock" && e.haltbarkeit_tage ? Ht(he(/* @__PURE__ */ new Date(), e.haltbarkeit_tage)) : "", this._text = t === "group" ? e.gruppe ?? "" : t === "merge" ? "" : t === "unit" ? e.einheit ?? "" : e.name, t === "label" && (this._fmt = "small", this._withDate = !G(e) || e.gruppe === "Tiefkühl", this._date = Ht(/* @__PURE__ */ new Date())), this._mergeTo = "", this._sym = e.symbol, this._sel = [...e.laeden], this._perish = e.verderblich, this._newShop = "";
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
      label: async () => bi(mi(this.item, this._labelOpts())),
      shelf_life: () => this.api.updateItem(t, { verderblich: this._perish, haltbarkeit_tage: this._perish ? this._n : null })
    };
    return this._doClose(e[this._mode]);
  }
  _labelOpts() {
    return { format: this._fmt, count: this._n, datum: this._withDate ? this._date : void 0, lang: this.lang };
  }
  _labelBody() {
    const t = this.lang, e = this._fmt === "a4" ? ce : 50;
    return l`<div class="labelbody">
      <div class="chips-wrap">
        ${["small", "a4"].map((s) => l`<button class="chipx ${this._fmt === s ? "on" : ""}" data-label-fmt=${s}
          @click=${() => {
      this._fmt = s, this._n = Math.min(this._n, s === "a4" ? ce : 50);
    }}>${n(s === "a4" ? "label_a4" : "label_small", t)}</button>`)}
      </div>
      <div class="mrow"><span>${n("label_count", t)}</span>
        <nachschub-stepper data-label-n .value=${this._n} .min=${1} .max=${e}
          @change=${(s) => this._n = Math.min(e, s.detail)}></nachschub-stepper></div>
      <div class="mrow"><label class="dl inline"><input type="checkbox" data-label-date-on .checked=${this._withDate}
          @change=${(s) => this._withDate = s.target.checked} /> ${n("label_with_date", t)}</label>
        ${this._withDate ? l`<input class="field" type="date" data-label-date .value=${this._date}
              @input=${(s) => this._date = s.target.value} />` : v}</div>
      <div class="preview ${this._fmt}" data-label-preview>
        ${ei(`<style>${bs}</style>` + ms(this.item, this._labelOpts()))}</div>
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
    e && await this._guard(async () => this.api.setPhoto(this.item.id, await us(e)));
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
      G(t) ? n("stock_of", e, { a: t.bestand, b: `${t.soll}${xt(t)}` }) : `${n("stock_now", e)} ${t.bestand}${xt(t)} · ${n("stock_only", e)}`
    ], i = Be(t.mhd, e);
    return t.mhd && s.push(n("mhd_short", e, { x: i ? i.text : t.mhd })), t.laeden.length && s.push(t.laeden.join(", ")), s.join(" · ");
  }
  _editor() {
    const t = this.lang, e = this._mode, s = e === "target" || e === "threshold" || e === "pack" ? l`<nachschub-stepper big .value=${this._n} .min=${e === "threshold" ? 0 : 1}
            @change=${(i) => this._n = i.detail}></nachschub-stepper>
            ${e === "pack" ? l`<div class="sub">${n("pack_hint", t)}</div>` : v}` : e === "group" ? l`<nachschub-picker data-group .allowNone=${!0} .options=${this.groups} .value=${this._text}
                .placeholder=${n("new_group", t)} .addLabel=${n("add", t)}
                @change=${(i) => this._text = i.detail}></nachschub-picker>` : e === "name_symbol" ? l`<div class="ns"><input class="field" data-field="name" .value=${this._text} placeholder=${n("name", t)}
                  @input=${(i) => this._text = i.target.value} />
                <nachschub-picker data-symbol .symbols=${!0} .options=${xs} .value=${this._sym}
                  .placeholder=${n("new_symbol", t)} .addLabel=${n("add", t)}
                  @change=${(i) => this._sym = i.detail || this.item.symbol}></nachschub-picker>
                <label class="btn photo-btn">${n("photo", t)}
                  <input type="file" accept="image/*" capture="environment" hidden data-photo
                    @change=${(i) => this._pickPhoto(i)} /></label>
                ${this.photo ? l`<button class="btn" data-remove-photo @click=${() => this._guard(() => this.api.setPhoto(this.item.id, ""))}>${n("remove_photo", t)}</button>` : v}</div>` : e === "merge" ? this._mergeBody() : e === "label" ? this._labelBody() : e === "unit" ? l`<nachschub-picker data-unit .allowNone=${!0} .options=${[.../* @__PURE__ */ new Set([...gs, ...this.item.einheit ? [this.item.einheit] : []])]}
                    .value=${this._text} .placeholder=${n("unit", t)} .addLabel=${n("add", t)}
                    @change=${(i) => this._text = i.detail}></nachschub-picker>
                  <div class="sub">${n("unit_hint", t)}</div>` : e === "add_stock" ? l`<div class="addstock"><nachschub-stepper big data-add-n .value=${this._n} .min=${1}
                    @change=${(i) => this._n = i.detail}></nachschub-stepper>
                  <label class="dl">${n("mhd_optional", t)}
                    <input class="field" type="date" data-add-mhd .value=${this._date}
                      @input=${(i) => this._date = i.target.value} /></label>
                  <div class="sub">${n("add_stock_sub", t)}</div></div>` : e === "stores" ? l`<div class="chips-wrap">
                    ${[.../* @__PURE__ */ new Set([...this.shops, ...this._sel])].map(
      (i) => l`<button class="chipx ${this._sel.includes(i) ? "on" : ""}" data-shop=${i}
                        @click=${() => this._toggleShop(i)}>${i}</button>`
    )}
                  </div>
                  <div class="row-actions">
                    <input class="field" data-new-shop .value=${this._newShop} placeholder=${n("new_shop", t)}
                      @input=${(i) => this._newShop = i.target.value} />
                    <button class="btn" data-add-shop @click=${() => this._addShop()}>${n("add", t)}</button>
                  </div>
                  <div class="sub">${n("stores_hint", t)}</div>` : l`<div class="sl"><button class="chipx ${this._perish ? "on" : ""}" data-perish
                    @click=${() => this._perish = !this._perish}>${n("perishable", t)}</button>
                  ${this._perish ? l`<div class="mrow"><span>${n("days_n", t, { n: "" }).trim()}</span>
                        <nachschub-stepper big .value=${this._n} .min=${1}
                          @change=${(i) => this._n = i.detail}></nachschub-stepper></div>` : v}</div>`;
    return l`<div class="editor">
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
      (r) => r.id !== this.item.id && r.status !== "archiviert" && r.name.toLowerCase().includes(e)
    ), i = (this.items ?? []).find((r) => r.id === this._mergeTo);
    return l`<div class="mergebody"><div class="sub">${n("merge_title", t)}</div>
      <input class="field" data-merge-filter .value=${this._text} placeholder=${n("merge_filter", t)}
        @input=${(r) => this._text = r.target.value} />
      <div class="cands">
        ${s.map((r) => l`<button class="chipx ${r.id === this._mergeTo ? "on" : ""}" data-merge-target=${r.id}
          @click=${() => this._mergeTo = r.id}>${it(r.symbol)} ${r.name}</button>`)}
      </div>
      ${i ? l`<div class="sub" data-merge-summary>${n("merge_sum", t, {
      a: this.item.name,
      b: i.name,
      s: this.item.bestand + i.bestand
    })}</div>` : v}</div>`;
  }
  /** Read-only list of batches ("2 × Mi 23.12. · 1 × So 27.12."); dates change in the MHD card. */
  _batches(t) {
    if ((t.chargen ?? []).filter((r) => r.mhd).length === 0) return v;
    const s = this.lang, i = (t.chargen ?? []).map((r) => `${r.menge} × ${r.mhd ? wt(Te(r.mhd), s) : n("no_date", s)}`).join(" · ");
    return l`<div class="mrow" data-batches><span class="ttl">${n("batches", s)}</span><span class="val">${i}</span></div>`;
  }
  _row(t, e, s) {
    return l`<button class="mrow link" data-action=${t} @click=${() => this._open(t)}>
      <span class="ttl">${e}</span><span class="val">${s} ›</span></button>`;
  }
  render() {
    const t = this.lang, e = this.item;
    return l`<div class="shieldwrap">${this._shield ? l`<div class="guard" data-guard></div>` : v}<nachschub-sheet @close=${() => this._close()}>
      <div class="menu">
        <div class="mhead">
          ${V(e, this.photo, 60)}
          <div class="mtitle"><div class="nm">${e.name}</div><div class="sub">${this._sub()}</div></div>
          <button class="fav ${e.favorit ? "on" : ""}" data-fav aria-pressed=${e.favorit ? "true" : "false"}
            aria-label=${n(e.favorit ? "fav_remove" : "fav_add", t)} title=${n(e.favorit ? "fav_remove" : "fav_add", t)}
            @click=${() => this._guard(() => this.api.updateItem(e.id, { favorit: !e.favorit }))}>${e.favorit ? "★" : "☆"}</button>
          <button class="x" data-cancel aria-label=${n("close", t)} @click=${() => this._close()}>✕</button>
        </div>
        ${this._mode ? this._editor() : l`<div class="rows">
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
              ${G(e) ? this._row("target", n("target", t), String(e.soll)) : v}
              ${G(e) ? this._row("stores", n("stores", t), e.laeden.join(", ") || n("stores_hint", t)) : v}
              ${this._row("shelf_life", n("shelf_life", t), e.verderblich ? n("days_n", t, { n: e.haltbarkeit_tage ?? "?" }) : "–")}
              <button class="mrow link" data-action="label" @click=${() => this._open("label")}>
                <span><span class="ttl">${n("label", t)}</span><span class="sub block">${n("label_sub", t)}</span></span>
                <span class="val">▦ ›</span></button>
              <button class="mrow link" data-action="more" @click=${() => this._more = !this._more}>
                <span class="ttl">${n("more_settings", t)}</span><span class="val">${this._more ? "⌃" : "›"}</span></button>
              ${this._more ? l`<div class="more">
                    ${G(e) ? this._row("threshold", n("threshold", t), String(e.schwelle)) : v}
                    ${G(e) ? this._row("pack", n("pack_size", t), String(e.gebinde)) : v}
                    ${this._row("group", n("group", t), e.gruppe ?? "–")}
                    ${this._row("unit", n("unit", t), e.einheit ?? n("pieces", t))}
                    ${this._row("name_symbol", n("name_symbol", t), e.name)}
                    <button class="mrow link" data-action="kind"
                      @click=${() => this._doClose(() => this.api.updateItem(e.id, { nachkauf: !G(e) }))}>
                      <span><span class="ttl">${n(G(e) ? "kind_toggle_stock" : "kind_toggle_restock", t)}</span>
                        <span class="sub block">${n(G(e) ? "kind_stock_sub" : "kind_restock_sub", t)}</span></span>
                      <span class="val">›</span></button>
                    ${this._row("merge", n("merge", t), "")}
                  </div>` : v}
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
jt.properties = {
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
}, jt.styles = [
  nt,
  at,
  W`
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
      .fav {
        width: 44px;
        height: 44px;
        border-radius: 22px;
        border: 0;
        background: var(--n-bg);
        color: var(--n-muted);
        font-size: 22px;
        line-height: 1;
        cursor: pointer;
        flex: none;
      }
      .fav.on {
        background: var(--n-yellow-bg);
        color: #e0a100;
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
let ge = jt;
customElements.define("nachschub-item-menu", ge);
function ks(a, t, e, { ms: s = 600, moveTolerancePx: i = 10 } = {}) {
  let r, o = !1, d = !1, c = 0, M = 0;
  const S = () => {
    r !== void 0 && clearTimeout(r), r = void 0;
  }, A = (rt) => {
    const J = rt;
    o = !0, d = !1, c = J.clientX, M = J.clientY, S(), r = setTimeout(() => {
      o && (d = !0, e());
    }, s);
  }, D = (rt) => {
    if (!o) return;
    const J = rt;
    Math.hypot(J.clientX - c, J.clientY - M) > i && (o = !1, S());
  }, F = () => {
    o && (o = !1, S(), d || t());
  }, q = () => {
    o = !1, S();
  };
  return a.addEventListener("pointerdown", A), a.addEventListener("pointermove", D), a.addEventListener("pointerup", F), a.addEventListener("pointercancel", q), a.addEventListener("pointerleave", q), () => {
    q(), a.removeEventListener("pointerdown", A), a.removeEventListener("pointermove", D), a.removeEventListener("pointerup", F), a.removeEventListener("pointercancel", q), a.removeEventListener("pointerleave", q);
  };
}
class wi extends HTMLElement {
  connectedCallback() {
    this.detach = ks(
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
customElements.define("nachschub-press", wi);
const xi = /* @__PURE__ */ new Set([
  "art",
  "nach",
  "mit",
  "und",
  "der",
  "die",
  "das",
  "den",
  "dem",
  "des",
  "von",
  "vom",
  "im",
  "in",
  "aus",
  "auf",
  "fuer",
  "zum",
  "zur",
  "ein",
  "eine",
  "bio",
  "original",
  "classic",
  "klassisch",
  "fein",
  "feine",
  "feiner",
  "extra",
  "premium",
  "mini",
  "maxi",
  "gross",
  "klein",
  "stueck",
  "stk",
  "packung",
  "pack",
  "dose",
  "glas",
  "flasche",
  "beutel",
  "the",
  "and",
  "with",
  "of",
  "de",
  "la",
  "le",
  "et",
  "al",
  "con",
  "di"
]);
function ki(a) {
  return a.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
function Ot(a, t = /* @__PURE__ */ new Set()) {
  return a ? [
    ...new Set(
      ki(a).split(/[^a-z]+/).filter((e) => e.length >= 3 && !xi.has(e) && !t.has(e))
    )
  ] : [];
}
function $i(a, t) {
  if (a === t) return !0;
  const [e, s] = a.length <= t.length ? [a, t] : [t, a];
  return e.length < 4 ? !1 : s.includes(e) || e.endsWith("en") && s.includes(e.slice(0, -2)) || e.endsWith("n") && s.includes(e.slice(0, -1));
}
function ae(a, t) {
  return a.length === 0 || t.length === 0 ? 0 : a.filter((s) => t.some((i) => $i(s, i))).length / a.length;
}
function yi(a, t, e = 3) {
  if (!(a != null && a.name)) return [];
  const s = new Set(Ot(a.marke)), i = Ot(a.name, s), r = Ot(a.kategorie, s), o = [];
  for (const d of t) {
    if (d.status !== "aktiv") continue;
    const c = Ot(d.name, s), M = ae(c, i), S = ae(c, r);
    if (M === 0 && S === 0) continue;
    const A = ze(d) || (d.korb ?? 0) > 0, D = !!a.gruppe && a.gruppe === d.gruppe, F = ae(i, c), q = 3 * M + F + 2 * S + (D ? 1 : 0) + (A ? 1.5 : 0);
    !A && M < 0.5 || o.push({ item: d, score: q, onList: A });
  }
  return o.sort((d, c) => c.score - d.score || d.item.name.localeCompare(c.item.name)).slice(0, e);
}
function es(a, t = 8) {
  return a.filter((e) => e.status === "aktiv" && ze(e)).sort((e, s) => e.name.localeCompare(s.name)).slice(0, t);
}
function $s(a) {
  if (!/^\d{6}$/.test(a)) return;
  const t = 2e3 + Number(a.slice(0, 2)), e = Number(a.slice(2, 4));
  let s = Number(a.slice(4, 6));
  if (!(e < 1 || e > 12))
    return s === 0 && (s = new Date(t, e, 0).getDate()), `${t}-${String(e).padStart(2, "0")}-${String(s).padStart(2, "0")}`;
}
const ss = (a, t) => Number(a) / 10 ** t, ys = "";
function is(a, t) {
  const e = a.indexOf(ys, t);
  return e < 0 ? [a.slice(t), a.length] : [a.slice(t, e), e + 1];
}
function Ai(a) {
  const t = {};
  let e = 0;
  for (; e < a.length; ) {
    if (a[e] === ys) {
      e += 1;
      continue;
    }
    const s = a.slice(e, e + 2), i = a.slice(e, e + 4);
    if (s === "01" || s === "02")
      t.gtin ?? (t.gtin = a.slice(e + 2, e + 16)), e += 16;
    else if (s === "15" || s === "17" || s === "11" || s === "13") {
      const r = $s(a.slice(e + 2, e + 8));
      (s === "15" || s === "17") && (t.mhd = r ?? t.mhd), e += 8;
    } else if (/^310\d$/.test(i))
      t.kg = ss(a.slice(e + 4, e + 10), Number(i[3])), e += 10;
    else if (/^392\d$/.test(i)) {
      const [r, o] = is(a, e + 4);
      /^\d+$/.test(r) && (t.preis = ss(r, Number(i[3]))), e = o;
    } else if (s === "10") {
      const [r, o] = is(a, e + 2);
      t.charge = r, e = o;
    } else
      break;
  }
  return t;
}
function Ei(a) {
  const t = a.split("/").filter(Boolean), e = /* @__PURE__ */ new Map(), s = t.indexOf("01");
  if (s < 0) return e;
  for (let i = s; i + 1 < t.length; i += 2) e.set(t[i], decodeURIComponent(t[i + 1]));
  return e;
}
function Le(a) {
  const t = a.trim();
  if (!t || /^\d+$/.test(t) && !(t.length >= 16 && t.startsWith("01"))) return null;
  let e = {};
  try {
    const r = new URL(t), o = r.searchParams, d = Ei(r.pathname), c = (M) => o.get(M) ?? d.get(M) ?? null;
    e = {
      gtin: c("01") ?? void 0,
      mhd: $s(c("15") ?? c("17") ?? ""),
      charge: c("10") ?? void 0
    };
  } catch {
    const r = t.replace(/^\][A-Za-z]\d/, "").replace(/^\x1d+/, "").replace(/\((\d{2,4})\)/g, "$1");
    /^0[12]\d{14}/.test(r) && (e = Ai(r));
  }
  const s = e.gtin;
  if (!s || !/^\d{8,14}$/.test(s)) return null;
  const i = s.length === 14 && s[0] === "0" ? s.slice(1) : s;
  return zt(i) ? { ...e, gtin: i } : null;
}
const As = (a) => {
  var t;
  return ((t = Le(a)) == null ? void 0 : t.gtin) ?? null;
};
function Es(a) {
  const t = a.trim(), e = Le(t);
  return e ? { code: e.gtin, raw: t, gs1: e } : { code: t };
}
let Ss;
const Ms = (a, t) => {
  Ss = { at: (/* @__PURE__ */ new Date()).toISOString(), via: a, raw: typeof t == "string" ? t : JSON.stringify(t) };
}, Si = () => Ss;
function Mi(a) {
  var e, s;
  const t = (e = a == null ? void 0 : a.auth) == null ? void 0 : e.external;
  return {
    externalBus: !!t && typeof t.sendMessage == "function",
    hasBarCodeScanner: ((s = t == null ? void 0 : t.config) == null ? void 0 : s.hasBarCodeScanner) ?? null,
    barcodeDetector: !!globalThis.BarcodeDetector
  };
}
async function Cs(a, t) {
  var s, i;
  const e = (s = a == null ? void 0 : a.auth) == null ? void 0 : s.external;
  if (e && typeof e.sendMessage == "function" && typeof e.addCommandHandler == "function") {
    const r = (i = e.config) == null ? void 0 : i.hasBarCodeScanner;
    if (r !== 0 && r !== !1) return Ci(e, t);
  }
  return Ti();
}
function Ci(a, t) {
  return new Promise((e) => {
    let s = !1;
    a.addCommandHandler((i) => {
      var r, o;
      return s ? !1 : (((i == null ? void 0 : i.command) === "bar_code/scan_result" || (i == null ? void 0 : i.command) === "bar_code/aborted") && Ms("app", i), (i == null ? void 0 : i.command) === "bar_code/scan_result" ? (s = !0, a.sendMessage({ type: "bar_code/close" }), e({ status: "ok", ...Es(String(((r = i.payload) == null ? void 0 : r.rawValue) ?? "")) }), !0) : (i == null ? void 0 : i.command) === "bar_code/aborted" ? (s = !0, e(
        ((o = i.payload) == null ? void 0 : o.reason) === "alternative_options" ? { status: "unavailable" } : { status: "cancelled" }
      ), !0) : !1);
    }), a.sendMessage({
      type: "bar_code/scan",
      payload: {
        title: t.title,
        description: t.description,
        ...t.alternativeLabel ? { alternative_option_label: t.alternativeLabel } : {}
      }
    });
  });
}
async function Ti() {
  var o;
  const a = globalThis.BarcodeDetector;
  if (!a || !((o = navigator == null ? void 0 : navigator.mediaDevices) != null && o.getUserMedia)) return { status: "unavailable" };
  let t;
  try {
    t = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
  } catch {
    return { status: "unavailable" };
  }
  const e = new a({ formats: ["ean_13", "ean_8", "upc_a", "upc_e"] }), s = document.createElement("div");
  s.style.cssText = "position:fixed;inset:0;z-index:1000;background:#000;display:flex;flex-direction:column";
  const i = document.createElement("video");
  i.style.cssText = "flex:1;min-height:0;object-fit:cover", i.setAttribute("playsinline", ""), i.srcObject = t;
  const r = document.createElement("button");
  return r.textContent = "✕", r.style.cssText = "padding:18px;font-size:20px", s.append(i, r), document.body.appendChild(s), await i.play().catch(() => {
  }), new Promise((d) => {
    let c = !1;
    const M = (A) => {
      c || (c = !0, t.getTracks().forEach((D) => D.stop()), s.remove(), d(A));
    };
    r.onclick = () => M({ status: "cancelled" });
    const S = async () => {
      if (!c) {
        try {
          const A = await e.detect(i);
          if (A.length)
            return Ms("camera", { rawValue: A[0].rawValue, format: A[0].format }), M({ status: "ok", ...Es(String(A[0].rawValue)) });
        } catch {
        }
        setTimeout(S, 300);
      }
    };
    S();
  });
}
const Bi = /fleisch|wurst|schinken|milch|sahne|rahm|cream|butter|joghurt|quark|käse|kaese|frisch|fisch|geflügel|salat|obst|gemüse|brot|meat|dairy|cheese|fresh|fish/i, Wt = class Wt extends Z {
  constructor() {
    super(), this.groups = [], this.shops = [], this._name = "", this._symbol = "📦", this._gruppe = "", this._soll = 1, this._schwelle = 0, this._gebinde = 1, this._perish = !1, this._days = 3, this._sel = [], this._newShop = "", this._err = "", this._busy = !1, this._kind = "restock", this._stock = 1, this._mhd = "", this._unit = "";
  }
  willUpdate(t) {
    var e, s, i, r;
    if (t.has("prefill") && ((e = this.prefill) != null && e.name) && !this._name && (this._name = this.prefill.name), t.has("prefill") && ((s = this.prefill) != null && s.gebinde) && this.prefill.gebinde > 1 && (this._gebinde = this.prefill.gebinde), t.has("prefill") && ((i = this.prefill) != null && i.gruppe) && !this._gruppe) {
      const o = this.prefill.gruppe.toLowerCase();
      this._gruppe = (this.groups ?? []).find((c) => c.toLowerCase() === o) ?? this.prefill.gruppe;
      const d = ii[this.prefill.gruppe];
      d && this._symbol === Rt && (this._symbol = d);
    }
    t.has("prefill") && Bi.test(((r = this.prefill) == null ? void 0 : r.kategorie) ?? "") && (this._perish = !0);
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
        this._photo = await us(e);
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
    return l`<div class="fields"><div class="two">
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
          ${e.map((s) => l`<button class="chipx ${this._sel.includes(s) ? "on" : ""}" data-shop=${s}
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
    return l`<div class="card">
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
    return l`<div class="fields"><div class="two">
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
    return l`<div class="form">
      <h2>${n("new_item", t)}</h2>
      <div class="card">
        <div class="namerow">
          ${V(s, this._photo, 56)}
          <label class="grow">${n("name", t)}
            <input class="field" data-field="name" .value=${this._name}
              @input=${(i) => this._name = i.target.value} /></label>
        </div>
        <div class="tags">
          ${e != null && e.packung ? l`<span class="tag">${e.packung}</span>` : v}
          ${e != null && e.kategorie ? l`<span class="tag">${e.kategorie}</span>` : v}
          ${this.hint ? l`<span class="hint">${this.hint}</span>` : v}
        </div>
      </div>
      <div class="kinds" role="radiogroup" aria-label=${n("kind", t)}>
        ${["restock", "stock"].map((i) => l`<button class="kindbtn ${this._kind === i ? "on" : ""}"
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
      ${e != null && e.ean ? v : l`<div class="card">
            <div class="lbl">${n("unit", t)}</div>
            <nachschub-picker data-unit .allowNone=${!0} .options=${gs} .value=${this._unit}
              .placeholder=${n("unit", t)} .addLabel=${n("add", t)}
              @change=${(i) => this._unit = i.detail}></nachschub-picker>
            <div class="hint">${n("unit_hint", t)}</div>
          </div>`}
      <div class="card">
        <div class="lbl">${n("symbol", t)}</div>
        <nachschub-picker data-symbol .symbols=${!0} .options=${xs} .value=${this._symbol}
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
Wt.properties = {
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
}, Wt.styles = [
  nt,
  at,
  W`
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
let _e = Wt;
customElements.define("nachschub-artikel-form", _e);
const Kt = class Kt extends Z {
  constructor() {
    super(), this._from = "form", this.items = [], this.shops = [], this._step = "scanning", this._ean = "", this._err = "", this._filter = "", this.openable = !1, this.mode = "add";
  }
  connectedCallback() {
    super.connectedCallback(), this._scan();
  }
  /** Known items go straight back to the card (basket or list), no "known" step. */
  _direct() {
    return this.mode === "buy" || this.mode === "list";
  }
  _close() {
    this.dispatchEvent(new CustomEvent("close", { bubbles: !0, composed: !0 }));
  }
  async _scan() {
    var i;
    this._step = "scanning";
    const t = this.lang, e = await Cs((i = this.api) == null ? void 0 : i.hass, {
      title: n("scan_title", t),
      description: n("scan_desc", t),
      alternativeLabel: n("manual_ean", t)
    });
    if (e.status === "cancelled") return this._close();
    if (e.status === "unavailable") {
      this._step = "manual";
      return;
    }
    const s = pi(e.raw ?? e.code);
    if (s) return this._label(s);
    this._ean = e.code, this._gs1 = e.gs1, await this._doLookup();
  }
  /** Own Nachschub label (QR "NSB:<id>"): the item is known without any lookup. */
  _label(t) {
    const e = fi(this.items ?? [], t);
    if (!e) {
      this._err = n("label_unknown", this.lang), this._step = "manual";
      return;
    }
    if (this._direct() && e.status === "aktiv") {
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
    if (!zt(this._ean)) {
      this._err = n("invalid_ean", this.lang), this._step = "manual";
      return;
    }
    this._step = "lookup", this._err = "";
    try {
      this._lookup = await this.api.lookupBarcode(this._ean);
      const e = (t = this._lookup) == null ? void 0 : t.known_item_id;
      if (e && this._direct()) {
        this._announce(), this.dispatchEvent(new CustomEvent("item-scanned", { detail: e, bubbles: !0, composed: !0 })), this._close();
        return;
      }
      this._step = e ? "known" : this._matchStep() ? "match" : "form";
    } catch (e) {
      this._err = e instanceof Error ? e.message : String(e), this._step = "manual";
    }
  }
  /** Buying or listing an unknown code: first ask whether it is an existing item (other shop, other brand). */
  _matchStep() {
    return !this._direct() || this.wishName ? !1 : this._matches().length > 0 || this.mode === "buy" && es(this.items).length > 0;
  }
  _matches() {
    var t;
    return yi((t = this._lookup) == null ? void 0 : t.product, this.items);
  }
  _match() {
    var o;
    const t = this.lang, e = this._matches(), s = new Set(e.map((d) => d.item.id)), i = e.length ? [] : this.mode === "buy" ? es(this.items).filter((d) => !s.has(d.id)) : [], r = (o = this._lookup) == null ? void 0 : o.product;
    return l`<div class="manual match" data-match>
      <h2>${n("match_title", t)}</h2>
      <div class="scanned">${r ? this._name() : n("match_unknown_code", t, { ean: this._ean })}</div>
      ${e.length ? l`<div class="hits">${e.map(
      (d) => l`<button class="hit ${d.onList ? "on" : ""}" data-match-to=${d.item.id} @click=${() => this._assignTo(d.item.id)}>
              <span class="sym">${it(d.item.symbol)}</span>
              <span class="hn">${d.item.name}</span>
              ${d.onList ? l`<span class="tag">${n("match_on_list", t)}</span>` : ""}</button>`
    )}</div>` : l`<div class="sub">${n("match_list_hint", t)}</div>
            <div class="cands">${i.map((d) => l`<button data-match-to=${d.id} @click=${() => this._assignTo(d.id)}>${it(d.symbol)} ${d.name}</button>`)}</div>`}
      <div class="sub">${n("match_note", t)}</div>
      <div class="err">${this._err}</div>
      <div class="buttons">
        <button data-match-other @click=${() => {
      this._filter = "", this._from = "match", this._step = "assign";
    }}>${n("match_other", t)}</button>
        <button data-match-new @click=${() => this._step = "form"}>${n("match_new", t)}</button>
      </div>
    </div>`;
  }
  _name() {
    var e;
    const t = (e = this._lookup) == null ? void 0 : e.product;
    return t ? t.marke && !t.name.toLowerCase().includes(t.marke.toLowerCase()) ? `${t.marke} ${t.name}` : t.name : this.wishName ?? "";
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
      await this.api.addEan(t, this._ean), this._direct() && (this._announce(), this.dispatchEvent(new CustomEvent("item-scanned", { detail: t, bubbles: !0, composed: !0 }))), this._close();
    } catch (e) {
      this._err = e instanceof Error ? e.message : String(e);
    }
  }
  _assign() {
    const t = this.lang, e = this._filter.trim().toLowerCase(), s = this.items.filter((i) => i.status !== "archiviert" && i.name.toLowerCase().includes(e));
    return l`<div class="manual"><div>${n("assign_title", t, { ean: this._ean })}</div>
      <input data-assign-filter .value=${this._filter} placeholder=${n("merge_filter", t)}
        @input=${(i) => this._filter = i.target.value} />
      <div class="cands">${s.map((i) => l`<button data-assign-to=${i.id} @click=${() => this._assignTo(i.id)}>${it(i.symbol)} ${i.name}</button>`)}</div>
      <div class="err">${this._err}</div>
      <div class="buttons"><button data-back @click=${() => this._step = this._from}>${n("cancel", t)}</button></div>
    </div>`;
  }
  _known() {
    const t = this.lang, e = this._lookup.known_item_id, s = this.items.find((i) => i.id === e);
    return l`<div class="known">
      <div>${n("known_item", t, { name: (s == null ? void 0 : s.name) ?? e })}</div>
      <div class="err">${this._err}</div>
      <div class="buttons">
        ${s && s.status !== "aktiv" ? l`<button data-reactivate class="primary" @click=${() => this._reactivate(e)}>${n("reactivate", t)}</button>` : ""}
        ${this.openable ? l`<button data-open @click=${() => {
      this.dispatchEvent(new CustomEvent("open-item", { detail: e, bubbles: !0, composed: !0 })), this._close();
    }}>${n("open", t)}</button>` : ""}
        <button data-cancel @click=${() => this._close()}>${n("cancel", t)}</button>
      </div>
    </div>`;
  }
  _manual() {
    const t = this.lang;
    return l`<div class="manual">
      <h2>${n("manual_ean", t)}</h2>
      <input inputmode="numeric" placeholder=${n("ean", t)} .value=${this._ean}
        @input=${(e) => this._ean = e.target.value.trim()} />
      <div class="err">${this._err}</div>
      <div class="buttons">
        <button data-cancel @click=${() => this._close()}>${n("cancel", t)}</button>
        <button data-ok class="primary" ?disabled=${!zt(this._ean)}
          @click=${() => this._doLookup()}>${n("ok", t)}</button>
      </div>
    </div>`;
  }
  render() {
    var e, s, i, r, o, d, c, M;
    const t = this.lang;
    return l`<div class="flow">
      ${this._step === "manual" ? this._manual() : this._step === "known" ? this._known() : this._step === "assign" ? this._assign() : this._step === "match" ? this._match() : this._step === "form" ? l`<div class="formwrap"><button class="link" data-assign @click=${() => {
      this._filter = "", this._from = "form", this._step = "assign";
    }}>${n("assign_ean", t)}</button>
              <nachschub-artikel-form .api=${this.api} .lang=${t}
                .prefill=${{ name: this._name(), ean: this._ean, packung: ((s = (e = this._lookup) == null ? void 0 : e.product) == null ? void 0 : s.menge) ?? null, gebinde: ((r = (i = this._lookup) == null ? void 0 : i.product) == null ? void 0 : r.gebinde) ?? 1, kategorie: ((d = (o = this._lookup) == null ? void 0 : o.product) == null ? void 0 : d.kategorie) ?? null, gruppe: ((M = (c = this._lookup) == null ? void 0 : c.product) == null ? void 0 : M.gruppe) ?? null }}
                .shops=${this.shops}
                .hint=${this._hint()}
                ?bought=${this._direct()}
                @saved=${(S) => {
      this._direct() && (this._announce(), this.dispatchEvent(new CustomEvent("item-created", { detail: S.detail, bubbles: !0, composed: !0 })));
    }}
                .groups=${[...new Set(this.items.map((S) => S.gruppe).filter(Boolean))]}
                @close=${() => this._close()}></nachschub-artikel-form></div>` : l`<div class="wait">${n("looking_up", t)}</div>`}
    </div>`;
  }
};
Kt.properties = {
  api: { attribute: !1 },
  items: { attribute: !1 },
  shops: { attribute: !1 },
  lang: {},
  openable: { type: Boolean },
  mode: {},
  wishName: {},
  _step: { state: !0 },
  _ean: { state: !0 },
  _lookup: { state: !0 },
  _err: { state: !0 },
  _filter: { state: !0 }
}, Kt.styles = [
  nt,
  W`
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
      .match h2 {
        margin: 0;
        font-size: 20px;
      }
      .scanned {
        font-weight: 600;
        color: var(--n-muted);
      }
      .hits {
        display: grid;
        gap: 8px;
      }
      .hit {
        display: flex;
        align-items: center;
        gap: 12px;
        min-height: 56px;
        padding: 8px 14px;
        border: 1.5px solid var(--n-line);
        border-radius: 14px;
        background: var(--n-surface);
        color: var(--n-text);
        font: inherit;
        font-size: 18px;
        font-weight: 700;
        text-align: left;
        cursor: pointer;
      }
      .hit.on {
        border-color: color-mix(in srgb, var(--n-green) 45%, var(--n-surface));
        background: var(--n-green-bg);
      }
      .hit .sym {
        font-size: 28px;
        line-height: 1;
        flex: none;
      }
      .hit .hn {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .hit .tag {
        flex: none;
        font-size: 12px;
        font-weight: 700;
        padding: 2px 8px;
        border-radius: 999px;
        background: var(--n-green);
        color: #fff;
      }
      .sub {
        font-size: 13px;
        color: var(--n-muted);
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
let me = Kt;
customElements.define("nachschub-scan-flow", me);
const Ie = class Ie extends Z {
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.detach = ks(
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
    const t = this.item, e = ze(t), s = !G(t), i = s && t.bestand <= 0, r = Be(t.mhd, this.lang), o = this.photo ? { backgroundImage: `url(${this.photo})` } : { background: ws(t.name) };
    return l`
      <div class="tile ${e ? "empty" : i ? "gone" : "ok"} ${s ? "stock-only" : ""} ${this.pulse ? "pulse" : ""} ${this.counted ? "counted-on" : ""}"
        role="button" aria-label="${s ? `${t.name}, ${t.bestand}` : `${t.name}, ${t.bestand} / ${t.soll}`}${e ? `, ${n("empty", this.lang)}` : ""}">
        <div class="img ${this.photo ? "photo" : ""}" style=${de(o)}>
          ${this.photo ? v : l`<span class="symbol">${it(t.symbol)}</span>`}
          ${t.favorit ? l`<span class="favstar" data-favstar aria-hidden="true">★</span>` : v}
          ${this.inBasket ? l`<span class="pill basket">${n("in_basket_pill", this.lang)}</span>` : this.counted ? l`<span class="pill counted">${n("counted", this.lang)}</span>` : e ? l`<span class="pill empty-pill">${n("empty", this.lang)}</span>` : i ? l`<span class="pill gone-pill">${n("empty", this.lang)}</span>` : s ? v : l`<span class="okdot" aria-hidden="true">✓</span>`}
        </div>
        <div class="name">${t.name}</div>
        <div class="meta">
          <span class="count">${s ? `${t.bestand} ${t.einheit || n("pieces_short", this.lang)}` : `${t.bestand} / ${t.soll}${xt(t)}`}</span>
          ${r ? l`<span class="mhd ${r.level}">${r.text}</span>` : v}
        </div>
        ${s ? l`<div class="bar none"></div>` : l`<div class="bar"><div style=${de({ width: `${ri(t) * 100}%` })}></div></div>`}
      </div>
    `;
  }
};
Ie.properties = {
  item: { attribute: !1 },
  photo: {},
  counted: { type: Boolean },
  pulse: { type: Boolean },
  inBasket: { type: Boolean },
  lang: {}
};
let be = Ie;
customElements.define("nachschub-tile", be);
const zi = W`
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
  .tile .favstar {
    position: absolute;
    top: 5px;
    left: 7px;
    font-size: 18px;
    line-height: 1;
    color: #f2b400;
    text-shadow: 0 0 3px rgba(0, 0, 0, 0.45);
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
class Li {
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
const re = 132, Di = 3;
function ns(a, t) {
  const e = t > 0 && t <= 520 ? 3 : t > 0 && t <= 900 ? 4 : 1 / 0;
  return Math.min(a || 6, e);
}
const Oi = l`<svg class="logo" width="40" height="40" viewBox="0 0 128 128" aria-hidden="true"><rect width="128" height="128" rx="28" fill="#14532D"></rect><rect x="22" y="22" width="40" height="40" rx="9" fill="#E8F3EC"></rect><rect x="66" y="22" width="40" height="40" rx="9" fill="#E8F3EC"></rect><rect x="22" y="66" width="40" height="40" rx="9" fill="#E8F3EC"></rect><rect x="67.5" y="67.5" width="37" height="37" rx="8" fill="none" stroke="#F2C12E" stroke-width="3" stroke-dasharray="6 5"></rect><path d="M86 98 V76 M76 85 L86 75 L96 85" fill="none" stroke="#F2C12E" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></path></svg>`;
function Ii(a) {
  history.pushState(null, "", a), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }));
}
const Gt = class Gt extends tt {
  constructor() {
    super(), this._lock = new Li(1500), this._rows = 1, this._group = "", this._counted = /* @__PURE__ */ new Set(), this._pulse = /* @__PURE__ */ new Set(), this._scanning = !1, this._hist = !1, this._adding = !1, this._query = "", this._mhdOnly = !1, this._favOnly = !1, this._searching = !1, this._mode = "locked", this._width = 0;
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
      this._mode = "locked", this._config.favoriten && this._startFilter();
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
    super.setConfig(t), (t == null ? void 0 : t.sperre) === !1 && (this._mode = "free"), t != null && t.favoriten && this._startFilter();
  }
  /** Back to the configured start view (favourites) — on load and when the card locks. */
  _startFilter() {
    this._favOnly = !0, this._group = "", this._mhdOnly = !1;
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
    t && (t.style.setProperty("--rows", String(this._rows)), t.style.setProperty("--cols", String(ns(this._config.spalten, this._width))));
  }
  /** Not in stock and no item yet: note it for the shopping list. */
  async _addWish() {
    const { text: t, menge: e } = Ft(this._query);
    !t || !this.api || await this.run(() => this.api.addWish(t, e)) && (this._query = "", this._searching = !1, this._wished = { n: e, w: t }, setTimeout(() => this._wished = void 0, 4e3));
  }
  /** Focus synchronously inside the tap: Android WebViews only bind the keyboard then. */
  /** Group chips and the favourites chip exclude each other ("Alle" clears both). */
  _pick(t) {
    this._group = t, this._favOnly = !1;
  }
  _pickFav() {
    var t;
    this._favOnly = !(this._favOnly && ((t = this._snap) != null && t.items.some((e) => e.favorit))), this._group = "";
  }
  _openSearch() {
    const t = this.renderRoot.querySelector("[data-search-input]");
    this._searching = !0, t == null || t.focus();
  }
  render() {
    const t = this.lang, e = this._snap, s = e ? oi(e.items) : [], i = this._query.trim().toLowerCase(), r = s.filter((z) => z.favorit).length, o = s.filter((z) => G(z) || z.bestand > 0 || !!i || this._mode === "edit" || this._mode === "free"), d = o.filter((z) => !this._group || z.gruppe === this._group).filter((z) => !this._favOnly || !r || !!z.favorit).filter((z) => !this._mhdOnly || !!z.mhd).filter((z) => !i || z.name.toLowerCase().includes(i) || (z.gruppe ?? "").toLowerCase().includes(i));
    d.sort((z, ot) => +(!G(z) && z.bestand <= 0) - +(!G(ot) && ot.bestand <= 0));
    const c = ns(this._config.spalten, this._width);
    this._mhdOnly && d.sort((z, ot) => (z.mhd ?? "").localeCompare(ot.mhd ?? ""));
    const M = s.filter((z) => z.mhd), S = (e == null ? void 0 : e.warn_tage) ?? 3, A = M.filter((z) => ct(z.mhd) <= S).length, D = !!e && (this._mode === "edit" || this._mode === "free"), F = (z) => Math.ceil((z + (D ? 1 : 0)) / c);
    this._rows = Math.max(Di, F(d.length), F(o.length));
    const q = e ? e.missing.length : 0, rt = ((e == null ? void 0 : e.recent) ?? []).slice(0, 5), J = this._config.einkaufen_pfad ?? this._config.navigation_path;
    return l`<div class="root" @pointerdown=${() => this._armLock()}>
      <div class="head ${this._searching ? "searching" : ""}">
        ${Oi}
        <nachschub-press @press-long=${() => this._scanning = !0}><h1>Vorrat</h1></nachschub-press>
        <div class="chips">
          ${yt(s).length || r ? l`<button class="chip ${!this._group && !(this._favOnly && r) ? "active" : ""}" data-group=""
                @click=${() => this._pick("")}>${n("all_groups", t)}</button>` : v}
          ${r ? l`<button class="chip favchip ${this._favOnly && r ? "active" : ""}" data-fav-filter
                @click=${() => this._pickFav()}>★ ${n("favourites", t)}</button>` : v}
          ${yt(s).map(
      (z) => l`<button class="chip ${this._group === z ? "active" : ""}" data-group=${z}
              @click=${() => this._pick(z)}>${z}</button>`
    )}
          ${M.length ? l`<button class="chip mhdchip ${this._mhdOnly ? "active" : ""} ${A ? "warn" : ""}" data-mhd-filter
                @click=${() => this._mhdOnly = !this._mhdOnly}>${n("mhd_chip", t)}${A ? ` · ${A}` : ""}</button>` : v}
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
        <div class="missing" ?data-some=${q > 0}>
          ${q ? n("missing_n", t, { n: q }) : n("nothing_missing", t)}
        </div>
        ${this._mode !== "free" ? l`<nachschub-press ms="1500" @press-tap=${() => this._toggleLock()} @press-long=${() => this._enterEdit()}>
              <button class="lockbtn ${this._mode}" data-lock data-mode=${this._mode}
                aria-label=${this._mode === "locked" ? n("unlock", t) : n("lock", t)}>${this._mode === "locked" ? "🔒" : this._mode === "edit" ? "✏️" : "🔓"}</button>
            </nachschub-press>` : v}
      </div>
      <div class="notices">
        ${this._mode === "locked" ? l`<div class="banner locked">${n("locked_hint", t)}</div>` : v}
        ${this._mode === "capture" ? l`<div class="banner capture" data-banner="capture">${n("capture_hint", t)}</div>` : v}
        ${this._mode === "edit" ? l`<div class="banner edit" data-banner="edit">${n("edit_hint", t)}</div>` : v}
        ${this._connected ? v : l`<div class="banner">${n("disconnected", t)}</div>`}
        ${this._error ? l`<div class="error">${n("action_failed", t)}: ${this._error}</div>` : v}
      </div>
      <div class="grid ${this._mode === "locked" ? "dim" : ""}">
        ${d.map(
      (z) => l`<nachschub-tile data-id=${z.id} .item=${z} .lang=${t} .photo=${this._mode === "locked" ? void 0 : this.photoOf(z)}
            .inBasket=${((e == null ? void 0 : e.basket) ?? []).includes(z.id) || ((e == null ? void 0 : e.basket_andere) ?? []).includes(z.id)} .counted=${this._counted.has(z.id)} .pulse=${this._pulse.has(z.id)}
            @tile-tap=${() => this._tap(z)}
            @tile-long=${() => this._long(z)}></nachschub-tile>`
    )}
        ${e && i && d.length === 0 ? l`<div class="nohits" data-no-hits>${n("no_hits", t)}
              <button class="btn wishbtn" data-wish-add @click=${() => this._addWish()}>💭 ${n("wish_add", t, { q: Ft(this._query).text })}</button></div>` : v}
        ${this._wished ? l`<div class="nohits wished" data-wished>${n("wish_added", t, this._wished)}</div>` : v}
        ${D ? l`<button class="addtile" data-add-tile aria-label=${n("add_item", t)}
          @click=${() => this._adding = !0}>+</button>` : v}
      </div>
      <div class="foot">
        <div class="left">
          <div class="bar-slot">
            ${this._bar ? l`<div class="undo-bar"><span class="txt">${this._bar.text}</span>
                  <button @click=${() => this._barRun()}>${n("undo", t)}</button>
                  <svg class="ring" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15"></circle></svg></div>` : v}
          </div>
          ${J && q ? l`<button class="reorder" data-reorder @click=${() => Ii(J)}>${n("reorder_open", t, { n: q })}</button>` : v}
          <div class="hint">${n("hint_vorrat", t)}
            ${rt.length ? l`<button class="histbtn" data-history @click=${() => this._hist = !0}>${n("recent", t)} ›</button>` : v}</div>
        </div>
      </div>
      ${this._hist ? l`<nachschub-sheet @close=${() => this._hist = !1}><div class="history">
            <h2>${n("recent", t)}</h2><ul>
              ${rt.map(
      (z) => l`<li><div class="txt"><div class="what">${this._describe(z)}</div>
                    <div class="meta">${this._time(z.zeit)} · ${z.quelle}</div></div>
                  ${z.rueckgaengig || z.art === "undo" ? l`<span class="nobtn"></span>` : l`<button @click=${() => this._undo(z.id)}>${n("undo", t)}</button>`}</li>`
    )}</ul></div></nachschub-sheet>` : v}
      ${this._adding ? l`<div class="scan-overlay"><div class="add-wrap"><nachschub-artikel-form .api=${this.api} .lang=${t}
            .groups=${yt(s)} .shops=${(e == null ? void 0 : e.shops) ?? []}
            @close=${() => this._adding = !1}></nachschub-artikel-form></div></div>` : v}
      ${this._scanning ? l`<div class="scan-overlay"><nachschub-scan-flow .api=${this.api} .lang=${t}
            .items=${(e == null ? void 0 : e.items) ?? []} .shops=${(e == null ? void 0 : e.shops) ?? []} .openable=${!0}
            @open-item=${(z) => this._menuItem = e == null ? void 0 : e.items.find((ot) => ot.id === z.detail)}
            @close=${() => this._scanning = !1}></nachschub-scan-flow></div>` : v}
      ${this._menuItem ? l`<nachschub-item-menu .item=${(e == null ? void 0 : e.items.find((z) => z.id === this._menuItem.id)) ?? this._menuItem}
            .api=${this.api} .groups=${yt(s)} .shops=${(e == null ? void 0 : e.shops) ?? []} .items=${(e == null ? void 0 : e.items) ?? []}
            .photo=${this.photoOf(this._menuItem)} .lang=${t}
            @status-changed=${(z) => this._statusChanged(z)}
            @close=${() => this._menuItem = void 0}></nachschub-item-menu>` : v}
    </div>`;
  }
};
Gt.properties = {
  ...tt.properties,
  _group: { state: !0 },
  _counted: { state: !0 },
  _pulse: { state: !0 },
  _bar: { state: !0 },
  _menuItem: { state: !0 },
  _scanning: { state: !0 },
  _wished: { state: !0 },
  _hist: { state: !0 },
  _adding: { state: !0 },
  _query: { state: !0 },
  _mhdOnly: { state: !0 },
  _favOnly: { state: !0 },
  _searching: { state: !0 },
  _mode: { state: !0 },
  _width: { state: !0 }
}, Gt.styles = [
  nt,
  at,
  zi,
  W`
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
      /* one row on every width: many groups scroll sideways instead of pushing
         search, status and lock into extra rows (wall tablets) */
      .chips {
        display: flex;
        gap: 8px;
        flex: 1 1 0;
        min-width: 0;
        flex-wrap: nowrap;
        overflow-x: auto;
        scrollbar-width: none;
        padding: 2px 0;
        -webkit-mask-image: linear-gradient(90deg, #000 calc(100% - 28px), transparent);
        mask-image: linear-gradient(90deg, #000 calc(100% - 28px), transparent);
      }
      .chips::-webkit-scrollbar {
        display: none;
      }
      .chips .chip {
        flex: none;
        white-space: nowrap;
      }
      .head {
        flex-wrap: nowrap;
      }
      .missing {
        white-space: nowrap;
        flex: none;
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
      .nohits .wishbtn {
        display: block;
        margin-top: 12px;
      }
      .nohits.wished {
        color: var(--n-accent-text);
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
        grid-template-rows: repeat(var(--rows), minmax(${W`${re}px`}, 1fr));
        overflow: auto;
      }
      .addtile {
        min-height: ${W`${re}px`};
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
        min-height: ${W`${re}px`};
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
          flex-wrap: wrap;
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
let ve = Gt;
customElements.define("nachschub-vorrat-card", ve);
const Ni = [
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
], Vt = class Vt extends Z {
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
      this._rows = t.map((e) => ({ ...e, ziel: e.vorschlag ?? "", an: !!e.vorschlag && e.vorschlag !== e.gruppe, neu: "", edit: !1 })).sort((e, s) => e.name.localeCompare(s.name));
    } catch (t) {
      this._error = t instanceof Error ? t.message : String(t);
    } finally {
      this._busy = !1;
    }
  }
  _set(t, e) {
    this._rows = this._rows.map((s) => s.id === t ? { ...s, ...e } : s);
  }
  _regroup(t) {
    return t.an && !!t.ziel.trim() && t.ziel.trim() !== t.gruppe;
  }
  _renamed(t) {
    return !!t.neu.trim() && t.neu.trim() !== t.name;
  }
  _changes() {
    return (this._rows ?? []).filter((t) => this._regroup(t) || this._renamed(t));
  }
  /** Start renaming: the field gets the focus once it is rendered. */
  _startEdit(t, e) {
    t.preventDefault(), t.stopPropagation(), this._set(e.id, { edit: !0, neu: e.neu || e.name }), this.updateComplete.then(() => {
      const s = this.renderRoot.querySelector(`[data-group-row="${e.id}"] [data-rename-input]`);
      s == null || s.focus(), s == null || s.select();
    });
  }
  _endEdit(t, e = !1) {
    var i;
    const s = (i = this._rows) == null ? void 0 : i.find((r) => r.id === t.id);
    s != null && s.edit && this._set(t.id, { edit: !1, neu: e || s.neu.trim() === s.name ? "" : s.neu.trim() });
  }
  async _apply() {
    const t = this._changes();
    this._busy = !0, this._done = 0;
    try {
      for (const e of t) {
        const s = {};
        this._regroup(e) && (s.gruppe = e.ziel.trim()), this._renamed(e) && (s.name = e.neu.trim()), await this.api.updateItem(e.id, s), this._done += 1;
      }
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
    return l`<label class="row ${t.an ? "on" : ""}" data-group-row=${t.id}>
      <input type="checkbox" .checked=${t.an} @change=${(s) => this._set(t.id, { an: s.target.checked })} />
      <div class="txt">
        ${t.edit ? l`<input class="field rename" data-rename-input type="text" enterkeyhint="done" autocomplete="off"
              aria-label=${n("rename", e)} .value=${t.neu}
              @click=${(s) => s.preventDefault()}
              @input=${(s) => this._set(t.id, { neu: s.target.value })}
              @keydown=${(s) => {
      s.stopPropagation(), s.key === "Enter" && this._endEdit(t), s.key === "Escape" && this._endEdit(t, !0);
    }}
              @blur=${() => this._endEdit(t)} />` : l`<button class="nm namebtn" data-rename title=${n("rename", e)} @click=${(s) => this._startEdit(s, t)}>
              ${this._renamed(t) ? l`<span class="new">${t.neu}</span> <s class="old">${t.name}</s>` : l`<span class="new">${t.name}</span>`}<span class="pen" aria-hidden="true">✎</span></button>`}
        <div class="sub">${t.gruppe ?? n("no_group", e)}${t.vorschlag || t.ziel ? " →" : ` · ${n("group_no_suggestion", e)}`}
          ${t.quelle ? l`<span class="src">${n(t.quelle === "ean" ? "group_src_ean" : "group_src_name", e)}</span>` : v}</div>
      </div>
      <input class="field ziel" list="nachschub-groups" .value=${t.ziel} placeholder=${n("group_none_found", e)}
        @input=${(s) => {
      const i = s.target.value;
      this._set(t.id, { ziel: i, an: i.trim() !== "" && i.trim() !== t.gruppe });
    }} />
    </label>`;
  }
  render() {
    const t = this.lang, e = this._rows ?? [], s = e.filter((d) => d.vorschlag !== d.gruppe || !d.vorschlag), i = e.filter((d) => d.vorschlag && d.vorschlag === d.gruppe), r = this._changes().length, o = [.../* @__PURE__ */ new Set([...Ni, ...e.map((d) => d.gruppe).filter((d) => !!d)])].sort();
    return l`<div class="sort">
      <div class="top"><button class="btn" data-group-close @click=${() => this._close()}>←</button>
        <b>${n("group_sort", t)}</b></div>
      <div class="hint">${n("group_sort_hint", t)}</div>
      ${this._error ? l`<div class="err">${this._error}</div>` : v}
      ${!this._rows && this._busy ? l`<div class="hint" data-group-loading>${n("group_loading", t)}</div>` : v}
      <datalist id="nachschub-groups">${o.map((d) => l`<option value=${d}></option>`)}</datalist>
      <div class="list">${s.map((d) => this._row(d))}</div>
      ${i.length ? l`<div class="hint" data-group-fine>${n("group_fine", t, { n: i.length })}</div>` : v}
      ${this._rows ? l`<button class="btn primary apply" data-group-apply ?disabled=${this._busy || r === 0} @click=${() => this._apply()}>
            ${this._busy && r ? `${this._done} / ${r}` : n("group_apply", t, { n: r })}</button>` : v}
    </div>`;
  }
};
Vt.properties = {
  api: { attribute: !1 },
  lang: {},
  _rows: { state: !0 },
  _busy: { state: !0 },
  _error: { state: !0 },
  _done: { state: !0 }
}, Vt.styles = [
  nt,
  at,
  W`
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
      .namebtn {
        display: flex;
        align-items: baseline;
        gap: 6px;
        max-width: 100%;
        padding: 2px 0;
        border: 0;
        background: none;
        color: inherit;
        font: inherit;
        font-weight: 700;
        text-align: left;
        cursor: text;
        min-height: 32px;
      }
      .namebtn .new,
      .namebtn .old {
        overflow: hidden;
        text-overflow: ellipsis;
        min-width: 0;
      }
      .namebtn .old {
        font-weight: 400;
        color: var(--n-muted);
        flex: 0 1 auto;
      }
      .pen {
        flex: none;
        font-weight: 400;
        color: var(--n-muted);
        font-size: 14px;
      }
      .rename {
        width: 100%;
        box-sizing: border-box;
        font-weight: 700;
        padding: 6px 8px;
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
let we = Vt;
customElements.get("nachschub-group-sort") || customElements.define("nachschub-group-sort", we);
function Pi(a) {
  if (!/^\d{7,}$/.test(a)) return "";
  const e = [...a.slice(0, -1)].map(Number).reverse().reduce((s, i, r) => s + i * (r % 2 === 0 ? 3 : 1), 0);
  return String((10 - e % 10) % 10);
}
function Ri(a) {
  const t = As(a), e = Le(a), s = t ? [`GS1-Daten erkannt → EAN ${t}`] : [];
  e != null && e.mhd && s.push(`  MHD: ${e.mhd}`), (e == null ? void 0 : e.kg) !== void 0 && s.push(`  Gewicht: ${e.kg} kg`), (e == null ? void 0 : e.preis) !== void 0 && s.push(`  Preis: ${e.preis.toFixed(2)}`), e != null && e.charge && s.push(`  Charge: ${e.charge}`);
  const i = t ?? a, r = /^\d+$/.test(i), o = [
    ...s,
    `Code: "${i}" (${i.length} Zeichen)`,
    `Nur Ziffern: ${r ? "ja" : "nein"}`
  ];
  if (r) {
    o.push(`Länge ${i.length}: ${[8, 12, 13, 14].includes(i.length) ? "gültige EAN-Länge" : "keine EAN-Länge (8/12/13/14)"}`), o.push(`Erstes Zeichen: ${i[0]}`);
    const d = Pi(i);
    o.push(`Prüfziffer: ${i.slice(-1)} (erwartet ${d}) → ${zt(i) ? "gültig" : "UNGÜLTIG"}`), i.length === 13 && i[0] === "2" && o.push(`Gewichtsware (Präfix 2): Artikelteil = ${i.slice(0, 7)}, Rest = ${i.slice(7)}`);
  }
  return o;
}
const Zt = class Zt extends Z {
  constructor() {
    super(), this.lang = "de", this._code = "", this._report = "", this._busy = !1;
  }
  _env() {
    var s;
    const t = Mi((s = this.api) == null ? void 0 : s.hass), e = Si();
    return [
      `Companion-App-Bus: ${t.externalBus ? "ja" : "nein"}, hasBarCodeScanner: ${JSON.stringify(t.hasBarCodeScanner)}, BarcodeDetector: ${t.barcodeDetector ? "ja" : "nein"}`,
      e ? `Letzter Scan ${e.at} (${e.via}): ${e.raw}` : "Noch kein Scan in dieser Sitzung."
    ];
  }
  async _scan() {
    var e;
    const t = await Cs((e = this.api) == null ? void 0 : e.hass, { title: n("diag", this.lang), description: n("diag_hint", this.lang) });
    t.status === "ok" ? (this._code = t.raw ?? t.code, await this._check()) : this._report = [...this._env(), `Scan: ${t.status}`].join(`
`);
  }
  async _check() {
    const t = this._code.trim(), e = As(t) ?? t;
    this._busy = !0;
    const s = [...this._env(), "", ...Ri(t)];
    if (e && zt(e))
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
    return l`<div class="diag">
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
Zt.properties = {
  api: { attribute: !1 },
  lang: {},
  _code: { state: !0 },
  _report: { state: !0 },
  _busy: { state: !0 }
}, Zt.styles = [
  nt,
  at,
  W`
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
let xe = Zt;
customElements.define("nachschub-scan-diag", xe);
const Ts = "nachschub-store", Hi = () => {
  try {
    return localStorage.getItem(Ts) ?? "";
  } catch {
    return "";
  }
}, Qt = class Qt extends tt {
  constructor() {
    super(), this._view = "list", this._menu = !1, this._store = Hi(), this._checked = /* @__PURE__ */ new Set(), this._q = "", this._allQ = "", this._fromSearch = !1, this._wishQ = "";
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
      localStorage.setItem(Ts, t);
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
        const r = t.haltbarkeit_tage ?? 5;
        this._mhd = { item: t, days: r, date: Ht(he(/* @__PURE__ */ new Date(), r)) };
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
    var c, M;
    const e = this._byId(t);
    if (!e) return;
    if (this._wish) return this._fulfil(e);
    const s = this.lang, i = e.name;
    if (e.status !== "aktiv") return this._say(n("toast_inactive", s, { name: i }));
    const r = n("toast_home", s, { a: e.bestand, b: e.soll });
    if ((c = this._snap) != null && c.basket.includes(t)) return this._say(`${n("toast_in_basket", s, { name: i })} · ${r}`);
    if (!((M = this._snap) != null && M.missing.includes(t))) return this._say(`${n("toast_not_missing", s, { name: i })} · ${r}`, t);
    const o = this._scanInfo;
    this._scanInfo = void 0, await this._bought(e, void 0, o == null ? void 0 : o.mhd);
    const d = o != null && o.mhd ? ` · MHD ${wt(/* @__PURE__ */ new Date(o.mhd + "T00:00"), s)}` : "";
    this._say(`${n("toast_bought", s, { name: i })} · ${r}${d}`);
  }
  /** A new item created while shopping: straight into the basket. */
  async _created(t) {
    if (this._wish) return this._fulfil(t);
    const e = this._scanInfo;
    this._scanInfo = void 0, await this._bought(t, void 0, e == null ? void 0 : e.mhd), this._say(n("toast_bought", this.lang, { name: t.name }), void 0, this._undoBuy(t.id));
  }
  /** Scanned at home because it ran out: stock down to the threshold, so it is missing. */
  async _toList(t) {
    var d;
    const e = this._byId(t);
    if (!e) return;
    const s = this.lang, i = e.name;
    if (e.status !== "aktiv") return this._say(n("toast_inactive", s, { name: i }));
    if (e.nachkauf === !1) return this._say(n("toast_stock_only", s, { name: i }));
    if ((d = this._snap) != null && d.missing.includes(t)) return this._say(n("toast_already_on_list", s, { name: i }));
    const r = e.bestand, o = Math.min(r, e.schwelle);
    await this.run(() => this.api.setStock(t, o)) && this._say(n("toast_on_list", s, { name: i }), void 0, () => this.run(() => this.api.setStock(t, r)));
  }
  /** A wish is bought as this item: into the basket with the wished amount. */
  async _fulfil(t) {
    const e = this._wish;
    this._wish = void 0;
    const s = this._scanInfo;
    if (this._scanInfo = void 0, t.status !== "aktiv") return this._say(n("toast_inactive", this.lang, { name: t.name }));
    await this._bought(t, e.menge, s == null ? void 0 : s.mhd), await this.run(() => this.api.removeWish(e.id)) && this._say(n("wish_bought", this.lang, { w: e.text, name: t.name }), void 0, async () => {
      await this.run(() => this.api.takeFromBasket(t.id)), await this.run(() => this.api.addWish(e.text, e.menge));
    });
  }
  /** A wish noted from the search field; "3x Schokolade" gives the amount. */
  async _addWish(t) {
    const { text: e, menge: s } = Ft(t);
    if (!e || !this._connected) return;
    let i = "";
    await this.run(async () => i = await this.api.addWish(e, s)) && (this._q = "", this._say(n("wish_added", this.lang, { n: s, w: e }), void 0, () => this.run(() => this.api.removeWish(i))));
  }
  /** Ticked off without an item (bought something unrelated, or not wanted any more). */
  async _wishDone(t) {
    this._wish = void 0, await this.run(() => this.api.removeWish(t.id)) && this._say(n("wish_done", this.lang, { w: t.text }), void 0, () => this.run(() => this.api.addWish(t.text, t.menge)));
  }
  _openWish(t) {
    this._wish = t, this._wishQ = t.text;
  }
  _wishRow(t) {
    const e = this.lang;
    return l`<div class="row wish" data-wish=${t.id}>
      <div class="wsym" aria-hidden="true">💭</div>
      <div class="txt"><div class="nm">${t.text}</div>
        <div class="sub">${t.von ? n("wish_by", e, { who: t.von }) : n("wish", e)}</div></div>
      <div class="qty">${t.menge}</div>
      <button class="check" data-wish-open aria-label=${t.text} @click=${() => this._openWish(t)}></button>
    </div>`;
  }
  _wishSheet() {
    var r;
    const t = this.lang, e = this._wish, s = this._wishQ.trim().toLowerCase(), i = s ? (((r = this._snap) == null ? void 0 : r.items) ?? []).filter((o) => o.status === "aktiv" && o.name.toLowerCase().includes(s)).slice(0, 8) : [];
    return l`<nachschub-sheet @close=${() => this._wish = void 0}>
      <div class="amount wishsheet">
        <div class="sheet-head"><div class="wsym big" aria-hidden="true">💭</div>
          <div><div class="nm big">${e.menge} × ${e.text}</div><div class="sub">${n("wish_how", t)}</div></div></div>
        <button class="btn primary" data-wish-scan @click=${() => {
      this._view = "scanbuy";
    }}>▦ ${n("wish_scan", t)}</button>
        <input class="field" data-wish-q .value=${this._wishQ} placeholder=${n("search_items", t)}
          @input=${(o) => this._wishQ = o.target.value} />
        <div class="hits">${i.map((o) => l`<button class="row hit" data-wish-pick=${o.id} @click=${() => this._fulfil(o)}>
            ${V(o, this.photoOf(o), 40)}<div class="txt"><div class="nm">${o.name}</div>
            <div class="sub">${n("have_target", t, { b: o.bestand, s: `${o.soll}${xt(o)}` })}</div></div><span class="addbtn">+</span></button>`)}</div>
        <button class="btn create" data-wish-new @click=${() => {
      this._view = "add", this._prefill = { name: e.text }, this._fromSearch = !0;
    }}>
          ${n("create_named", t, { q: e.text })}</button>
        <div class="row-actions">
          <button class="btn" data-wish-done @click=${() => this._wishDone(e)}>${n("wish_done_btn", t)}</button>
          <button class="btn" data-wish-cancel @click=${() => this._wish = void 0}>${n("cancel", t)}</button>
        </div>
      </div>
    </nachschub-sheet>`;
  }
  /** Search hit or quick pick: into the basket, with undo. */
  async _quickBuy(t) {
    if (!this._connected) return;
    const e = this.lang;
    await this._bought(t), this._say(n("added_to_basket", e, { name: t.name, a: t.bestand, b: t.soll }), void 0, this._undoBuy(t.id)), this._q = "";
  }
  _searchPanel() {
    const t = this.lang, e = this._snap, s = new Set((e == null ? void 0 : e.basket) ?? []), i = ((e == null ? void 0 : e.items) ?? []).filter((d) => d.status === "aktiv"), r = this._q.trim().toLowerCase();
    let o;
    if (r) {
      const d = i.filter((c) => c.name.toLowerCase().includes(r) || (c.gruppe ?? "").toLowerCase().includes(r)).slice(0, 20);
      o = l`<div class="hits">
        ${d.map((c) => {
        var M;
        return l`<div class="row hit" data-hit=${c.id}>
          ${V(c, this.photoOf(c), 44)}
          <div class="txt"><div class="nm">${c.name}</div>
            <div class="sub">${n("have_target", t, { b: c.bestand, s: c.soll })}</div></div>
          ${s.has(c.id) ? l`<span class="pill">${n("in_basket_pill", t)}</span>` : (M = c.korb_andere) != null && M.length ? l`<span class="pill who">${this._othersLabel(c)}</span>
                <button class="check addbtn" data-hit-add aria-label=${c.name} @click=${() => this._quickBuy(c)}>+</button>` : l`<button class="check addbtn" data-hit-add aria-label=${c.name} @click=${() => this._quickBuy(c)}>+</button>`}
        </div>`;
      })}
        <button class="btn create" data-create @click=${() => {
        this._prefill = { name: this._q.trim() }, this._fromSearch = !0, this._view = "add";
      }}>
          ${n("create_named", t, { q: this._q.trim() })}</button>
        <button class="btn create wishbtn" data-wish-add @click=${() => this._addWish(this._q)}>
          💭 ${n("wish_add", t, { q: Ft(this._q).text })}</button>
      </div>`;
    } else {
      const d = i.filter((c) => c.gekauft && !c.ean && !s.has(c.id)).sort((c, M) => (M.gekauft ?? "").localeCompare(c.gekauft ?? "")).slice(0, 10);
      o = d.length ? l`<div class="recent"><div class="section">${n("recent_bought", t)}</div>
            <div class="chips-wrap">${d.map((c) => l`<button class="chipx qb" data-recent=${c.id}
              @click=${() => this._quickBuy(c)}><span class="qs">${it(c.symbol)}</span> ${c.name}</button>`)}</div></div>` : v;
    }
    return l`<div class="searchpanel">
      <input class="field" data-search-input type="text" inputmode="search" enterkeyhint="search" autocomplete="off"
        autocapitalize="off" spellcheck="false" .value=${this._q} placeholder=${n("search_items", t)}
        @input=${(d) => this._q = d.target.value} />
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
    return t.days === "date" ? t.date : Ht(he(/* @__PURE__ */ new Date(), t.days));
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
    return l`<div class="row ${e}" data-row=${t.id}>
      ${V(t, this.photoOf(t), 52)}
      <div class="txt">
        <div class="nm">${t.name}</div>
        <div class="sub">${e === "basket" ? n("basket_now", s, { a: t.bestand, b: `${t.soll}${xt(t)}`, k: t.korb ?? 0 }) : n("have_target", s, { b: t.bestand, s: `${t.soll}${xt(t)}` })}${t.gebinde > 1 ? " · " + n("pack_of", s, { n: this._packs(t), g: t.gebinde }) : ""}</div>
        ${e === "basket" ? l`<nachschub-stepper compact data-basket-step .min=${0}
              .value=${Math.max(1, Math.round((t.korb ?? 1) / Math.max(1, t.gebinde)))}
              @change=${(i) => this._setBasket(t, i.detail)}></nachschub-stepper>` : v}
      </div>
      ${e === "missing" ? l`<div class="qty" data-qty @click=${() => this._amount = { item: t, n: this._packs(t) }}>${this._packs(t)}</div>` : v}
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
      (r) => !e || r.name.toLowerCase().includes(e) || (r.gruppe ?? "").toLowerCase().includes(e)
    );
    return l`<div class="all-items">
      <button class="btn" data-back @click=${() => {
      this._view = "list", this._allQ = "";
    }}>←</button>
      <input class="field" data-all-search type="text" inputmode="search" enterkeyhint="search" autocomplete="off"
        autocapitalize="off" spellcheck="false" .value=${this._allQ} placeholder=${n("search_items", t)}
        @input=${(r) => this._allQ = r.target.value} />
      ${s.map(
      (r) => l`<div class="row" data-row=${r.id}>
          ${V(r, this.photoOf(r), 44)}
          <div class="txt"><div class="nm">${r.name}</div>
            <div class="sub">${[
        r.status === "aktiv" ? "" : n(r.status === "pausiert" ? "paused" : "archived", t),
        r.nachkauf === !1 ? n("stock_only", t) : ""
      ].filter(Boolean).join(" · ")}</div></div>
          ${r.status === "aktiv" ? l`<button class="btn small" data-pause @click=${() => this.run(() => this.api.updateItem(r.id, { status: "pausiert" }))}>${n("pause", t)}</button>` : l`<button class="btn small" data-reactivate @click=${() => this.run(() => this.api.updateItem(r.id, { status: "aktiv" }))}>${n("reactivate", t)}</button>`}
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
    var r;
    const t = this.lang, e = (((r = this._snap) == null ? void 0 : r.items) ?? []).filter((o) => o.status === "aktiv"), s = e.filter((o) => this._checked.has(o.id)).length, i = (o) => this._checked = new Set(this._checked).add(o);
    return l`<div class="count">
      <div class="count-banner"><span>${n("count_title", t)}</span>
        <span data-progress>${n("checked_n", t, { a: s, b: e.length })}</span></div>
      <div class="progress"><div class="pbar" data-pbar=${e.length ? Math.round(s / e.length * 100) : 0}></div></div>
      <div class="hint">${n("count_hint", t)}</div>
      <div class="count-list">
        ${e.map(
      (o) => l`<div class="row ${this._checked.has(o.id) ? "ok" : ""}" data-row=${o.id}>
            ${V(o, this.photoOf(o), 44)}
            <div class="txt"><div class="nm">${o.name}</div><div class="sub">Soll ${o.soll}</div></div>
            <nachschub-stepper compact .value=${o.bestand} .min=${0}
              @change=${async (d) => {
        await this.run(() => this.api.setStock(o.id, d.detail)) && i(o.id);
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
    var d;
    const t = this.lang, e = this._snap, s = (e == null ? void 0 : e.warn_tage) ?? 3, i = ((e == null ? void 0 : e.items) ?? []).filter((c) => c.status === "aktiv" && c.mhd && ct(c.mhd) <= s && c.bestand > 0).sort((c, M) => (c.mhd ?? "").localeCompare(M.mhd ?? ""))[0], r = e != null && e.shopping_finished_at ? new Date(e.shopping_finished_at) : null, o = r && !Number.isNaN(r.getTime());
    return l`<div class="lists empty" data-empty>
      <div class="big">${it("nachschub:tuete")}</div>
      <h2>${n("all_there", t)}</h2>
      <p>${n("all_there_hint", t)}</p>
      ${i ? l`<div class="info warn" data-soon>${V(i, this.photoOf(i), 44)}
            <div><b>${n("expiry_soon", t, { name: i.name })}</b>
              <small>${((d = Be(i.mhd, t)) == null ? void 0 : d.text) ?? wt(/* @__PURE__ */ new Date(i.mhd + "T00:00"), t)}</small></div></div>` : v}
      ${o ? l`<div class="info" data-last><div><b>${n("last_shopping", t, { d: wt(r, t) })}</b></div></div>` : v}
    </div>`;
  }
  _list() {
    this.lang;
    const t = this._snap, e = t ? t.missing.filter((A) => !this._taken(A)).map((A) => this._byId(A)).filter((A) => !!A) : [], s = e.filter((A) => this._visibleHere(A)), i = e.filter((A) => !this._visibleHere(A)), r = t ? t.basket.map((A) => this._byId(A)).filter((A) => !!A) : [], o = t ? (t.basket_andere ?? []).map((A) => this._byId(A)).filter((A) => !!A) : [], d = (t == null ? void 0 : t.wishes) ?? [], c = s.length + r.length + d.length, M = this._q.trim() !== "", S = c === 0 && i.length === 0 && o.length === 0 && d.length === 0;
    return l`<div class="lists">${this._searchPanel()}${M ? v : S ? this._empty() : this._content(s, i, r, o, d, c)}</div>`;
  }
  _content(t, e, s, i, r, o) {
    const d = this.lang, c = [...new Set(e.flatMap((D) => D.laeden))], M = /* @__PURE__ */ new Map();
    for (const D of t) M.set(D.gruppe ?? "", [...M.get(D.gruppe ?? "") ?? [], D]);
    const S = [...M.keys()].sort((D, F) => D === "" ? 1 : F === "" ? -1 : D.localeCompare(F)), A = S.some((D) => D !== "");
    return l`<div class="content">
      ${o > 0 ? l`<div class="prog" data-progress-card><b>${n("progress_n", d, { a: s.length, b: o })}</b>
            <div class="ibar"><i data-w=${Math.round(s.length / o * 100)}></i></div></div>` : v}
      ${r.length ? l`<div class="grp wishes-head"><span>${n("wishes", d)}</span><span>${r.length}</span></div>
            <div class="wish-list">${r.map((D) => this._wishRow(D))}</div>` : v}
      <div class="missing-list">${S.map((D) => l`<div class="grpblock">
        ${A ? l`<div class="grp"><span>${D || n("no_group", d)}</span><span>${M.get(D).length}</span></div>` : v}
        ${M.get(D).map((F) => this._row(F, "missing"))}</div>`)}</div>
      ${s.length || !i.length ? l`<div class="section">${n(i.length ? "in_basket_mine" : "in_basket", d)} (${s.length})</div>` : v}
      <div class="basket-list">${s.map((D) => this._row(D, "basket"))}</div>
      ${i.length ? l`<div class="section">${n("in_basket_others", d)} (${i.length})</div>
            <div class="others-list">${i.map((D) => l`<div class="row other" data-other=${D.id}>
              ${V(D, this.photoOf(D), 44)}
              <div class="txt"><div class="nm">${D.name}</div>
                <div class="sub">${n("have_target", d, { b: D.bestand, s: D.soll })}</div></div>
              <span class="pill who">${this._othersLabel(D)}</span>
            </div>`)}</div>` : v}
      <div class="hidden-slot">
        ${e.length ? l`<div class="hidden-note"><span>${n("only_at", d, { n: e.length, shops: c.join(", ") })}</span>
              <button data-show-all @click=${() => this._setStore("")}>${n("show_all", d)}</button></div>` : v}
      </div></div>`;
  }
  render() {
    var r;
    const t = this.lang, e = this._snap, s = (e == null ? void 0 : e.shops) ?? [], i = (e == null ? void 0 : e.basket.length) ?? 0;
    return l`<div class="root">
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
        ${this._menu ? l`<div class="menu">
              <button data-menu-action="add_item" @click=${() => {
      this._menu = !1, this._view = "add";
    }}>${n("add_item", t)}</button>
              <button data-menu-action="scan_list" @click=${() => {
      this._menu = !1, this._view = "scanlist";
    }}>${n("scan_list", t)}</button>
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
            </div>` : v}
      </div>
      <div class="stores">
        ${s.length && this._view === "list" ? ["", ...s].map((o) => l`<button class="chipx ${this._store === o ? "on" : ""}" data-store=${o}
              @click=${() => this._setStore(o)}>${(o === "" ? n("all", t) : o) + this._countLabel(o)}</button>`) : v}
      </div>
      <div class="notices">
        ${this._connected ? v : l`<div class="banner">${n("disconnected", t)}</div>`}
        ${this._error ? l`<div class="error">${n("action_failed", t)}: ${this._error}</div>` : v}
        ${this._toast ? l`<div class="toast" data-toast><span>${this._toast.text}</span>
              ${this._toast.itemId ? l`<button data-toast-buy @click=${() => {
      const o = this._toast.itemId;
      this._toast = void 0;
      const d = this._byId(o);
      d && this._bought(d);
    }}>${n("buy_anyway", t)}</button>` : v}
              ${this._toast.undo ? l`<button data-toast-undo @click=${() => {
      const o = this._toast.undo;
      this._toast = void 0, o();
    }}>${n("undo", t)}</button>` : v}
              <button data-toast-close aria-label=${n("close", t)} @click=${() => this._toast = void 0}>✕</button></div>` : v}
      </div>
      <div class="body">
        ${this._view === "add" ? l`<nachschub-artikel-form .api=${this.api} .lang=${t} .groups=${yt((e == null ? void 0 : e.items) ?? [])}
              .shops=${s} .prefill=${this._prefill} ?bought=${!!this._wish}
              @saved=${(o) => {
      this._wish ? this._fulfil(o.detail) : this._fromSearch && this._quickBuy(o.detail);
    }}
              @close=${() => {
      this._view = "list", this._fromSearch = !1, this._prefill = void 0, this._wish = void 0;
    }}></nachschub-artikel-form>` : this._view === "scanbuy" ? l`<nachschub-scan-flow .api=${this.api} .lang=${t} .items=${(e == null ? void 0 : e.items) ?? []} .shops=${s} mode="buy"
                @scan-info=${(o) => this._scanInfo = o.detail}
                @item-created=${(o) => void this._created(o.detail)}
                @item-scanned=${(o) => void this._scanned(o.detail)}
                .wishName=${((r = this._wish) == null ? void 0 : r.text) ?? ""}
                @close=${() => {
      this._view = "list", this._wish = void 0;
    }}></nachschub-scan-flow>` : this._view === "scanlist" ? l`<nachschub-scan-flow .api=${this.api} .lang=${t} .items=${(e == null ? void 0 : e.items) ?? []} .shops=${s} mode="list"
                @item-scanned=${(o) => void this._toList(o.detail)}
                @item-created=${(o) => this._say(n("toast_on_list", t, { name: o.detail.name }))}
                @close=${() => this._view = "list"}></nachschub-scan-flow>` : this._view === "scan" ? l`<nachschub-scan-flow .api=${this.api} .lang=${t} .items=${(e == null ? void 0 : e.items) ?? []} .shops=${s}
                @close=${() => this._view = "list"}></nachschub-scan-flow>` : this._view === "groups" ? l`<nachschub-group-sort .api=${this.api} .lang=${t}
                  @close=${(o) => {
      var d;
      this._view = "list", (d = o.detail) != null && d.n && this._say(n("group_done", t, { n: o.detail.n }));
    }}></nachschub-group-sort>` : this._view === "diag" ? l`<nachschub-scan-diag .api=${this.api} .lang=${t} @close=${() => this._view = "list"}></nachschub-scan-diag>` : this._view === "all" ? this._allItems() : this._view === "count" ? this._countView() : this._list()}
      </div>
      <div class="foot-slot">
        ${this._view === "list" ? l`<div class="foot"><div class="hint">${n("shopping_hint", t)}</div>
              <button class="btn primary finish" data-finish ?disabled=${!this._connected || i === 0}
                @click=${() => this._finish()}>${n("finish_shopping", t)}</button></div>` : v}
      </div>
      <div class="sheets">
        ${this._amount ? this._amountSheet() : v}
        ${this._mhd ? this._mhdSheet() : v}
        ${this._wish && this._view === "list" ? this._wishSheet() : v}
      </div>
    </div>`;
  }
  _amountSheet() {
    const t = this.lang, e = this._amount;
    return l`<nachschub-sheet @close=${() => this._amount = void 0}>
      <div class="amount">
        <div class="sheet-head">${V(e.item, this.photoOf(e.item), 52)}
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
    const t = this.lang, e = this._mhd, s = [.../* @__PURE__ */ new Set([3, 5, 7, ...typeof e.days == "number" ? [e.days] : []])].sort((c, M) => c - M), i = this._mhdIso(), [r, o, d] = i.split("-").map(Number);
    return l`<nachschub-sheet @close=${() => this._mhd = void 0}>
      <div class="amount">
        <div class="sheet-head">${V(e.item, this.photoOf(e.item), 52)}
          <div><div class="nm big">${e.item.name}</div><div class="sub">${n("expiry_q", t)}</div></div></div>
        <div class="chips-wrap">
          ${s.map((c) => l`<button class="chipx ${e.days === c ? "on" : ""}" data-days=${c}
            @click=${() => this._mhd = { ...e, days: c }}>${n("days_n", t, { n: c })}</button>`)}
          <button class="chipx ${e.days === "date" ? "on" : ""}" data-days="date"
            @click=${() => this._mhd = { ...e, days: "date" }}>${n("date", t)}</button>
        </div>
        ${e.days === "date" ? l`<input class="field" type="date" data-date .value=${e.date}
              @input=${(c) => this._mhd = { ...e, date: c.target.value }} />` : v}
        <div class="sub">${n("expiry_hint", t)}</div>
        <div class="row-actions">
          <button class="btn" data-skip @click=${() => this._mhd = void 0}>${n("skip", t)}</button>
          <button class="btn primary" data-save ?disabled=${!i} @click=${() => this._saveMhd()}>${n("accept_date", t, { d: wt(new Date(r, o - 1, d), t) })}</button>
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
Qt.properties = {
  ...tt.properties,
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
  _prefill: { state: !0 },
  _wish: { state: !0 },
  _wishQ: { state: !0 }
}, Qt.styles = [
  nt,
  at,
  W`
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
      .content {
        display: contents;
      }
      .row.wish {
        border-style: dashed;
        border-color: color-mix(in srgb, var(--n-yellow) 55%, var(--n-surface));
      }
      .wsym {
        width: 52px;
        height: 52px;
        flex: none;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 28px;
        border-radius: 12px;
        background: var(--n-yellow-bg);
      }
      .wishsheet .hits {
        display: grid;
        gap: 6px;
      }
      .wishsheet .row.hit {
        width: 100%;
        text-align: left;
        font: inherit;
        color: inherit;
        cursor: pointer;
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
let ke = Qt;
customElements.define("nachschub-einkaufen-card", ke);
const Yt = class Yt extends tt {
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
      const r = s.chargen.map((o) => o.mhd === e.mhd ? { ...o, mhd: t } : o);
      await this.run(() => this.api.updateItem(s.id, { chargen: r }));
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
        return (i = s.chargen) != null && i.length ? s.chargen.filter((r) => r.mhd).map((r) => ({ item: s, mhd: r.mhd, menge: r.menge })) : s.mhd ? [{ item: s, mhd: s.mhd, menge: s.bestand }] : [];
      }
    ).filter((s) => t === void 0 || ct(s.mhd) <= t).sort((s, i) => s.mhd.localeCompare(i.mhd));
  }
  _level(t) {
    var s;
    const e = ((s = this._snap) == null ? void 0 : s.warn_tage) ?? 3;
    return t <= 0 ? "red" : t <= e ? "yellow" : "ok";
  }
  _when(t) {
    const e = this.lang;
    return t < 0 ? n("mhd_expired", e) : t === 0 ? n("today", e) : t === 1 ? n("tomorrow", e) : n("mhd_in_days", e, { n: t });
  }
  /** Expired rows: how long ago, next to the date (the pill only says "expired"). */
  _ago(t) {
    if (t >= 0) return "";
    const e = this.lang;
    return ` · ${t === -1 ? n("yesterday", e) : n("mhd_days_ago", e, { n: -t })}`;
  }
  render() {
    const t = this.lang, e = this._rows(), s = e.map((o) => this._level(ct(o.mhd))), i = s.filter((o) => o === "red").length, r = s.filter((o) => o === "yellow").length;
    return l`<div class="root">
      <div class="head">
        <h1>${n("mhd_title", t)}</h1>
        <span class="counts">
          ${i ? l`<span class="pill red" data-count-due>${n("mhd_count_due", t, { n: i })}</span>` : v}
          ${r ? l`<span class="pill yellow" data-count-soon>${n("mhd_count_soon", t, { n: r })}</span>` : v}
        </span>
      </div>
      ${this._connected ? v : l`<div class="banner">${n("disconnected", t)}</div>`}
      ${this._error ? l`<div class="error">${n("action_failed", t)}: ${this._error}</div>` : v}
      <div class="list">
        ${e.length === 0 && this._snap ? l`<div class="empty" data-empty>${n("mhd_empty", t)}</div>` : v}
        ${e.map((o, d) => {
      const c = o.item, M = ct(o.mhd), S = c.einheit || n("pieces_short", t);
      return l`<button class="row ${s[d]}" data-row=${c.id} data-batch=${o.mhd} @click=${() => this._open(c, o.mhd)}>
            ${V(c, this.photoOf(c), 40)}
            <span class="txt"><span class="nm">${c.name}</span>
              <span class="sub">${wt(Te(o.mhd), t)}${this._ago(M)} · ${o.menge} ${S}</span></span>
            <span class="pill when ${s[d]}">${this._when(M)}</span></button>`;
    })}
      </div>
      ${this._edit ? this._sheet() : v}
    </div>`;
  }
  _sheet() {
    const t = this.lang, e = this._edit.item;
    return l`<nachschub-sheet @close=${() => this._edit = void 0}>
      <div class="edit">
        <div class="sheet-head">${V(e, this.photoOf(e), 52)}<div class="nm big">${e.name}</div></div>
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
Yt.properties = {
  ...tt.properties,
  _edit: { state: !0 },
  _date: { state: !0 }
}, Yt.styles = [
  nt,
  at,
  W`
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
        backdrop-filter: var(--ha-card-backdrop-filter, none);
        padding: 14px 12px 8px;
        box-sizing: border-box;
      }
      .head {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 0 6px 6px;
      }
      h1 {
        margin: 0;
        flex: 1;
        min-width: 0;
        font-size: 20px;
        font-weight: 700;
        letter-spacing: -0.01em;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .counts {
        display: flex;
        gap: 6px;
        flex: none;
      }
      .pill {
        display: inline-block;
        padding: 3px 10px;
        border-radius: 999px;
        font-size: 13px;
        font-weight: 700;
        line-height: 1.3;
        white-space: nowrap;
        background: var(--n-green-bg);
        color: var(--n-accent-text);
      }
      .pill.red {
        background: var(--n-red-bg);
        color: var(--n-red-text);
      }
      .pill.yellow {
        background: var(--n-yellow-bg);
        color: var(--n-yellow-text);
      }
      .list {
        display: grid;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        text-align: left;
        background: none;
        color: inherit;
        border: 0;
        border-radius: 10px;
        padding: 8px 6px;
        font: inherit;
        cursor: pointer;
        position: relative;
      }
      /* hairline between rows, inset so it does not touch the card edge */
      .row + .row::before {
        content: "";
        position: absolute;
        top: 0;
        left: 58px;
        right: 6px;
        border-top: 1px solid var(--divider-color, var(--n-border));
      }
      .row:hover,
      .row:focus-visible {
        background: color-mix(in srgb, var(--primary-text-color, #1a1f1c) 6%, transparent);
        outline: none;
      }
      .row:hover::before,
      .row:hover + .row::before {
        border-color: transparent;
      }
      .txt {
        flex: 1;
        min-width: 0;
        display: grid;
        gap: 1px;
      }
      .nm {
        font-weight: 600;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .nm.big {
        font-size: 20px;
        font-weight: 700;
      }
      .sub {
        font-size: 13px;
        color: var(--secondary-text-color, #3f4a45);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .when {
        flex: none;
        max-width: 48%;
        overflow: hidden;
        text-overflow: ellipsis;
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
let $e = Yt;
customElements.define("nachschub-mhd-card", $e);
const Jt = class Jt extends tt {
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
    const e = this.lang, s = ct(t.mhd);
    return s < 0 ? n("expired", e) : s === 0 ? n("today", e) : s === 1 ? n("tomorrow", e) : n("mhd_in_days", e, { n: s });
  }
  _row(t) {
    var i;
    const e = t.mhd ? ct(t.mhd) : null, s = e === null ? "" : e <= 0 ? "red" : e <= (((i = this._snap) == null ? void 0 : i.warn_tage) ?? 3) ? "yellow" : "";
    return l`<div class="row" data-row=${t.id}>
      ${V(t, this.photoOf(t), 36)}
      <span class="nm">${t.name}</span>
      <span class="mhd ${s}">${this._mhdText(t)}</span>
      <span class="cnt">${t.bestand}</span></div>`;
  }
  render() {
    var M;
    const t = this.lang, e = ((M = this._snap) == null ? void 0 : M.items.filter((S) => S.status === "aktiv")) ?? [], s = [...new Set(e.map((S) => S.gruppe).filter((S) => !!S))].sort((S, A) => S.localeCompare(A)), i = this._items(), r = /* @__PURE__ */ new Map();
    for (const S of i) {
      const A = S.gruppe ?? "";
      r.set(A, [...r.get(A) ?? [], S]);
    }
    const o = this._mhdFirst ? (S, A) => (S.mhd ?? "9999").localeCompare(A.mhd ?? "9999") || S.name.localeCompare(A.name) : (S, A) => S.name.localeCompare(A.name), d = [...r.keys()].sort((S, A) => S === "" ? 1 : A === "" ? -1 : S.localeCompare(A)), c = this._withEmpty ?? this._config.auch_leere ?? !1;
    return l`<div class="root">
      <div class="head"><h1>${n("stock_title", t)}</h1>
        <input class="field" data-q type="text" autocomplete="off" .value=${this._query}
          placeholder=${n("search", t)}
          @input=${(S) => this._query = S.target.value} /></div>
      <div class="chips">
        ${["", ...s].map((S) => l`<button class="chipx ${this._group === S ? "on" : ""}" data-group=${S}
          @click=${() => this._group = S}>${S === "" ? n("all_groups", t) : S}</button>`)}
        <button class="chipx ${c ? "on" : ""}" data-with-empty
          @click=${() => this._withEmpty = !c}>${n("with_empty", t)}</button>
        <button class="chipx ${this._mhdFirst ? "on" : ""}" data-mhd-first
          @click=${() => this._mhdFirst = !this._mhdFirst}>${n("mhd_first", t)}</button>
      </div>
      ${this._connected ? v : l`<div class="banner">${n("disconnected", t)}</div>`}
      <div class="list">
        ${this._snap && i.length === 0 ? l`<div class="empty" data-empty>${n("stock_empty", t)}</div>` : v}
        ${d.map((S) => l`<div class="grp" data-grp=${S}>
          <div class="gh">${S === "" ? n("no_group", t) : S}</div>
          ${(r.get(S) ?? []).sort(o).map((A) => this._row(A))}</div>`)}
      </div>
    </div>`;
  }
};
Jt.properties = {
  ...tt.properties,
  _query: { state: !0 },
  _group: { state: !0 },
  _withEmpty: { state: !0 },
  _mhdFirst: { state: !0 }
}, Jt.styles = [
  nt,
  at,
  W`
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
let ye = Jt;
customElements.define("nachschub-bestand-card", ye);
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
