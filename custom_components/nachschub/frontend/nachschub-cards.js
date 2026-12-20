/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Y = globalThis, It = Y.ShadowRoot && (Y.ShadyCSS === void 0 || Y.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Pt = Symbol(), jt = /* @__PURE__ */ new WeakMap();
let ce = class {
  constructor(t, e, s) {
    if (this._$cssResult$ = !0, s !== Pt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (It && t === void 0) {
      const s = e !== void 0 && e.length === 1;
      s && (t = jt.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), s && jt.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const Le = (r) => new ce(typeof r == "string" ? r : r + "", void 0, Pt), v = (r, ...t) => {
  const e = r.length === 1 ? r[0] : t.reduce((s, i, a) => s + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(i) + r[a + 1], r[0]);
  return new ce(e, r, Pt);
}, Oe = (r, t) => {
  if (It) r.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const s = document.createElement("style"), i = Y.litNonce;
    i !== void 0 && s.setAttribute("nonce", i), s.textContent = e.cssText, r.appendChild(s);
  }
}, Wt = It ? (r) => r : (r) => r instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const s of t.cssRules) e += s.cssText;
  return Le(e);
})(r) : r;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Ie, defineProperty: Pe, getOwnPropertyDescriptor: Ne, getOwnPropertyNames: De, getOwnPropertySymbols: He, getPrototypeOf: qe } = Object, A = globalThis, Gt = A.trustedTypes, Fe = Gt ? Gt.emptyScript : "", dt = A.reactiveElementPolyfillSupport, U = (r, t) => r, _t = { toAttribute(r, t) {
  switch (t) {
    case Boolean:
      r = r ? Fe : null;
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
} }, de = (r, t) => !Ie(r, t), Vt = { attribute: !0, type: String, converter: _t, reflect: !1, useDefault: !1, hasChanged: de };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), A.litPropertyMetadata ?? (A.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let N = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = Vt) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const s = Symbol(), i = this.getPropertyDescriptor(t, s, e);
      i !== void 0 && Pe(this.prototype, t, i);
    }
  }
  static getPropertyDescriptor(t, e, s) {
    const { get: i, set: a } = Ne(this.prototype, t) ?? { get() {
      return this[e];
    }, set(o) {
      this[e] = o;
    } };
    return { get: i, set(o) {
      const d = i == null ? void 0 : i.call(this);
      a == null || a.call(this, o), this.requestUpdate(t, d, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? Vt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(U("elementProperties"))) return;
    const t = qe(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(U("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(U("properties"))) {
      const e = this.properties, s = [...De(e), ...He(e)];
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
      for (const i of s) e.unshift(Wt(i));
    } else t !== void 0 && e.push(Wt(t));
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
    return Oe(t, this.constructor.elementStyles), t;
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
      const o = (((a = s.converter) == null ? void 0 : a.toAttribute) !== void 0 ? s.converter : _t).toAttribute(e, s.type);
      this._$Em = t, o == null ? this.removeAttribute(i) : this.setAttribute(i, o), this._$Em = null;
    }
  }
  _$AK(t, e) {
    var a, o;
    const s = this.constructor, i = s._$Eh.get(t);
    if (i !== void 0 && this._$Em !== i) {
      const d = s.getPropertyOptions(i), c = typeof d.converter == "function" ? { fromAttribute: d.converter } : ((a = d.converter) == null ? void 0 : a.fromAttribute) !== void 0 ? d.converter : _t;
      this._$Em = i;
      const _ = c.fromAttribute(e, d.type);
      this[i] = _ ?? ((o = this._$Ej) == null ? void 0 : o.get(i)) ?? _, this._$Em = null;
    }
  }
  requestUpdate(t, e, s, i = !1, a) {
    var o;
    if (t !== void 0) {
      const d = this.constructor;
      if (i === !1 && (a = this[t]), s ?? (s = d.getPropertyOptions(t)), !((s.hasChanged ?? de)(a, e) || s.useDefault && s.reflect && a === ((o = this._$Ej) == null ? void 0 : o.get(t)) && !this.hasAttribute(d._$Eu(t, s)))) return;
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
        const { wrapped: d } = o, c = this[a];
        d !== !0 || this._$AL.has(a) || c === void 0 || this.C(a, void 0, o, c);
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
N.elementStyles = [], N.shadowRootOptions = { mode: "open" }, N[U("elementProperties")] = /* @__PURE__ */ new Map(), N[U("finalized")] = /* @__PURE__ */ new Map(), dt == null || dt({ ReactiveElement: N }), (A.reactiveElementVersions ?? (A.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const j = globalThis, Kt = (r) => r, Q = j.trustedTypes, Zt = Q ? Q.createPolicy("lit-html", { createHTML: (r) => r }) : void 0, he = "$lit$", E = `lit$${Math.random().toFixed(9).slice(2)}$`, pe = "?" + E, Re = `<${pe}>`, B = document, W = () => B.createComment(""), G = (r) => r === null || typeof r != "object" && typeof r != "function", Nt = Array.isArray, Ue = (r) => Nt(r) || typeof (r == null ? void 0 : r[Symbol.iterator]) == "function", ht = `[ 	
\f\r]`, F = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Yt = /-->/g, Qt = />/g, C = RegExp(`>|${ht}(?:([^\\s"'>=/]+)(${ht}*=${ht}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Xt = /'/g, Jt = /"/g, ue = /^(?:script|style|textarea|title)$/i, je = (r) => (t, ...e) => ({ _$litType$: r, strings: t, values: e }), l = je(1), z = Symbol.for("lit-noChange"), h = Symbol.for("lit-nothing"), te = /* @__PURE__ */ new WeakMap(), M = B.createTreeWalker(B, 129);
function ge(r, t) {
  if (!Nt(r) || !r.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Zt !== void 0 ? Zt.createHTML(t) : t;
}
const We = (r, t) => {
  const e = r.length - 1, s = [];
  let i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = F;
  for (let d = 0; d < e; d++) {
    const c = r[d];
    let _, p, m = -1, f = 0;
    for (; f < c.length && (o.lastIndex = f, p = o.exec(c), p !== null); ) f = o.lastIndex, o === F ? p[1] === "!--" ? o = Yt : p[1] !== void 0 ? o = Qt : p[2] !== void 0 ? (ue.test(p[2]) && (i = RegExp("</" + p[2], "g")), o = C) : p[3] !== void 0 && (o = C) : o === C ? p[0] === ">" ? (o = i ?? F, m = -1) : p[1] === void 0 ? m = -2 : (m = o.lastIndex - p[2].length, _ = p[1], o = p[3] === void 0 ? C : p[3] === '"' ? Jt : Xt) : o === Jt || o === Xt ? o = C : o === Yt || o === Qt ? o = F : (o = C, i = void 0);
    const u = o === C && r[d + 1].startsWith("/>") ? " " : "";
    a += o === F ? c + Re : m >= 0 ? (s.push(_), c.slice(0, m) + he + c.slice(m) + E + u) : c + E + (m === -2 ? d : u);
  }
  return [ge(r, a + (r[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), s];
};
class V {
  constructor({ strings: t, _$litType$: e }, s) {
    let i;
    this.parts = [];
    let a = 0, o = 0;
    const d = t.length - 1, c = this.parts, [_, p] = We(t, e);
    if (this.el = V.createElement(_, s), M.currentNode = this.el.content, e === 2 || e === 3) {
      const m = this.el.content.firstChild;
      m.replaceWith(...m.childNodes);
    }
    for (; (i = M.nextNode()) !== null && c.length < d; ) {
      if (i.nodeType === 1) {
        if (i.hasAttributes()) for (const m of i.getAttributeNames()) if (m.endsWith(he)) {
          const f = p[o++], u = i.getAttribute(m).split(E), b = /([.?@])?(.*)/.exec(f);
          c.push({ type: 1, index: a, name: b[2], strings: u, ctor: b[1] === "." ? Ve : b[1] === "?" ? Ke : b[1] === "@" ? Ze : ct }), i.removeAttribute(m);
        } else m.startsWith(E) && (c.push({ type: 6, index: a }), i.removeAttribute(m));
        if (ue.test(i.tagName)) {
          const m = i.textContent.split(E), f = m.length - 1;
          if (f > 0) {
            i.textContent = Q ? Q.emptyScript : "";
            for (let u = 0; u < f; u++) i.append(m[u], W()), M.nextNode(), c.push({ type: 2, index: ++a });
            i.append(m[f], W());
          }
        }
      } else if (i.nodeType === 8) if (i.data === pe) c.push({ type: 2, index: a });
      else {
        let m = -1;
        for (; (m = i.data.indexOf(E, m + 1)) !== -1; ) c.push({ type: 7, index: a }), m += E.length - 1;
      }
      a++;
    }
  }
  static createElement(t, e) {
    const s = B.createElement("template");
    return s.innerHTML = t, s;
  }
}
function q(r, t, e = r, s) {
  var o, d;
  if (t === z) return t;
  let i = s !== void 0 ? (o = e._$Co) == null ? void 0 : o[s] : e._$Cl;
  const a = G(t) ? void 0 : t._$litDirective$;
  return (i == null ? void 0 : i.constructor) !== a && ((d = i == null ? void 0 : i._$AO) == null || d.call(i, !1), a === void 0 ? i = void 0 : (i = new a(r), i._$AT(r, e, s)), s !== void 0 ? (e._$Co ?? (e._$Co = []))[s] = i : e._$Cl = i), i !== void 0 && (t = q(r, i._$AS(r, t.values), i, s)), t;
}
class Ge {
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
    const { el: { content: e }, parts: s } = this._$AD, i = ((t == null ? void 0 : t.creationScope) ?? B).importNode(e, !0);
    M.currentNode = i;
    let a = M.nextNode(), o = 0, d = 0, c = s[0];
    for (; c !== void 0; ) {
      if (o === c.index) {
        let _;
        c.type === 2 ? _ = new Z(a, a.nextSibling, this, t) : c.type === 1 ? _ = new c.ctor(a, c.name, c.strings, this, t) : c.type === 6 && (_ = new Ye(a, this, t)), this._$AV.push(_), c = s[++d];
      }
      o !== (c == null ? void 0 : c.index) && (a = M.nextNode(), o++);
    }
    return M.currentNode = B, i;
  }
  p(t) {
    let e = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(t, s, e), e += s.strings.length - 2) : s._$AI(t[e])), e++;
  }
}
class Z {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, e, s, i) {
    this.type = 2, this._$AH = h, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = s, this.options = i, this._$Cv = (i == null ? void 0 : i.isConnected) ?? !0;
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
    t = q(this, t, e), G(t) ? t === h || t == null || t === "" ? (this._$AH !== h && this._$AR(), this._$AH = h) : t !== this._$AH && t !== z && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Ue(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== h && G(this._$AH) ? this._$AA.nextSibling.data = t : this.T(B.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var a;
    const { values: e, _$litType$: s } = t, i = typeof s == "number" ? this._$AC(t) : (s.el === void 0 && (s.el = V.createElement(ge(s.h, s.h[0]), this.options)), s);
    if (((a = this._$AH) == null ? void 0 : a._$AD) === i) this._$AH.p(e);
    else {
      const o = new Ge(i, this), d = o.u(this.options);
      o.p(e), this.T(d), this._$AH = o;
    }
  }
  _$AC(t) {
    let e = te.get(t.strings);
    return e === void 0 && te.set(t.strings, e = new V(t)), e;
  }
  k(t) {
    Nt(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let s, i = 0;
    for (const a of t) i === e.length ? e.push(s = new Z(this.O(W()), this.O(W()), this, this.options)) : s = e[i], s._$AI(a), i++;
    i < e.length && (this._$AR(s && s._$AB.nextSibling, i), e.length = i);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    var s;
    for ((s = this._$AP) == null ? void 0 : s.call(this, !1, !0, e); t !== this._$AB; ) {
      const i = Kt(t).nextSibling;
      Kt(t).remove(), t = i;
    }
  }
  setConnected(t) {
    var e;
    this._$AM === void 0 && (this._$Cv = t, (e = this._$AP) == null || e.call(this, t));
  }
}
class ct {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, s, i, a) {
    this.type = 1, this._$AH = h, this._$AN = void 0, this.element = t, this.name = e, this._$AM = i, this.options = a, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = h;
  }
  _$AI(t, e = this, s, i) {
    const a = this.strings;
    let o = !1;
    if (a === void 0) t = q(this, t, e, 0), o = !G(t) || t !== this._$AH && t !== z, o && (this._$AH = t);
    else {
      const d = t;
      let c, _;
      for (t = a[0], c = 0; c < a.length - 1; c++) _ = q(this, d[s + c], e, c), _ === z && (_ = this._$AH[c]), o || (o = !G(_) || _ !== this._$AH[c]), _ === h ? t = h : t !== h && (t += (_ ?? "") + a[c + 1]), this._$AH[c] = _;
    }
    o && !i && this.j(t);
  }
  j(t) {
    t === h ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class Ve extends ct {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === h ? void 0 : t;
  }
}
class Ke extends ct {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== h);
  }
}
class Ze extends ct {
  constructor(t, e, s, i, a) {
    super(t, e, s, i, a), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = q(this, t, e, 0) ?? h) === z) return;
    const s = this._$AH, i = t === h && s !== h || t.capture !== s.capture || t.once !== s.once || t.passive !== s.passive, a = t !== h && (s === h || i);
    i && this.element.removeEventListener(this.name, this, s), a && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var e;
    typeof this._$AH == "function" ? this._$AH.call(((e = this.options) == null ? void 0 : e.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Ye {
  constructor(t, e, s) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    q(this, t);
  }
}
const pt = j.litHtmlPolyfillSupport;
pt == null || pt(V, Z), (j.litHtmlVersions ?? (j.litHtmlVersions = [])).push("3.3.3");
const Qe = (r, t, e) => {
  const s = (e == null ? void 0 : e.renderBefore) ?? t;
  let i = s._$litPart$;
  if (i === void 0) {
    const a = (e == null ? void 0 : e.renderBefore) ?? null;
    s._$litPart$ = i = new Z(t.insertBefore(W(), a), a, void 0, e ?? {});
  }
  return i._$AI(r), i;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const T = globalThis;
let x = class extends N {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Qe(e, this.renderRoot, this.renderOptions);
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
    return z;
  }
};
var le;
x._$litElement$ = !0, x.finalized = !0, (le = T.litElementHydrateSupport) == null || le.call(T, { LitElement: x });
const ut = T.litElementPolyfillSupport;
ut == null || ut({ LitElement: x });
(T.litElementVersions ?? (T.litElementVersions = [])).push("4.2.2");
const ee = "nachschub";
class D extends Error {
  constructor() {
    super("not connected"), this.name = "NotConnectedError";
  }
}
class se {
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
    if (!this.connected) throw new D();
    return this.hass.callService(ee, t, e);
  }
  async callResponse(t, e) {
    if (!this.connected) throw new D();
    return (await this.hass.callWS({
      type: "call_service",
      domain: ee,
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
    if (!this.connected) throw new D();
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
    if (!this.connected) throw new D();
    return (await this.hass.callWS({ type: "nachschub/suggest_groups" })).items;
  }
  lookupBarcode(t) {
    if (!this.connected) throw new D();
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
class Xe {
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
async function _e(r, t = 256, e = 0.8) {
  const s = await createImageBitmap(r), i = Math.min(1, t / Math.max(s.width, s.height)), a = document.createElement("canvas");
  return a.width = Math.round(s.width * i), a.height = Math.round(s.height * i), a.getContext("2d").drawImage(s, 0, 0, a.width, a.height), a.toDataURL("image/jpeg", e);
}
const Ft = class Ft extends x {
  constructor() {
    super(), this._config = {}, this.photos = new Xe(), this._subscribing = !1, this._wasConnected = !1, this._error = "", this._connected = !0;
    for (const t of ["keydown", "keyup", "keypress"])
      this.addEventListener(t, (e) => {
        const s = e.composedPath()[0];
        s && (s.tagName === "INPUT" || s.tagName === "TEXTAREA") && e.stopPropagation();
      });
  }
  setConfig(t) {
    this._config = t ?? {}, this.api && (this.api = new se(this.api.hass, this._config.geraet, this._config.person), this._unsub && this._subscribe());
  }
  getCardSize() {
    return 6;
  }
  set hass(t) {
    this.api ? this.api.hass = t : this.api = new se(t, this._config.geraet, this._config.person);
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
    if (t instanceof D) return;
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
Ft.properties = {
  _snap: { state: !0 },
  _error: { state: !0 },
  _connected: { state: !0 }
};
let y = Ft;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const me = { ATTRIBUTE: 1, CHILD: 2 }, fe = (r) => (...t) => ({ _$litDirective$: r, values: t });
let be = class {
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
class mt extends be {
  constructor(t) {
    if (super(t), this.it = h, t.type !== me.CHILD) throw Error(this.constructor.directiveName + "() can only be used in child bindings");
  }
  render(t) {
    if (t === h || t == null) return this._t = void 0, this.it = t;
    if (t === z) return t;
    if (typeof t != "string") throw Error(this.constructor.directiveName + "() called with a non-string value");
    if (t === this.it) return this._t;
    this.it = t;
    const e = [t];
    return e.raw = e, this._t = { _$litType$: this.constructor.resultType, strings: e, values: [] };
  }
}
mt.directiveName = "unsafeHTML", mt.resultType = 1;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
let ft = class extends mt {
};
ft.directiveName = "unsafeSVG", ft.resultType = 2;
const Je = fe(ft), ve = {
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
}, bt = "nachschub:", ts = {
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
}, xe = "📦";
function L(r) {
  const t = r ?? "";
  if (!t.startsWith(bt)) return t;
  const e = ve[t.slice(bt.length)];
  return e ? l`<svg viewBox="0 0 64 64" width="1em" height="1em" style="display:inline-block;vertical-align:-0.12em" aria-hidden="true">${Je(e)}</svg>` : xe;
}
const es = {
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
}, ie = {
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
  let i = (t.startsWith("de") ? es : ie)[r] ?? ie[r] ?? r;
  for (const [a, o] of Object.entries(e)) i = i.replace(`{${a}}`, String(o));
  return i;
}
const ss = 864e5, vt = (r) => `${r.getFullYear()}-${String(r.getMonth() + 1).padStart(2, "0")}-${String(r.getDate()).padStart(2, "0")}`;
function Dt(r) {
  const [t, e, s] = r.split("-").map(Number);
  return new Date(t, e - 1, s);
}
function xt(r, t) {
  return new Date(r.getFullYear(), r.getMonth(), r.getDate() + t);
}
function O(r, t = /* @__PURE__ */ new Date()) {
  const e = new Date(t.getFullYear(), t.getMonth(), t.getDate());
  return Math.round((Dt(r).getTime() - e.getTime()) / ss);
}
function Ht(r, t, e = /* @__PURE__ */ new Date()) {
  if (!r) return;
  const s = O(r, e);
  if (s < 0) return { text: n("expired", t), level: "red" };
  if (s === 0) return { text: n("today", t), level: "red" };
  if (s === 1) return { text: n("tomorrow", t), level: "yellow" };
  if (s === 2) return { text: n("in_days", t, { n: 2 }), level: "yellow" };
}
function H(r, t) {
  return `${new Intl.DateTimeFormat(t.startsWith("de") ? "de-DE" : "en-GB", {
    weekday: "short"
  }).format(r).replace(".", "")} ${String(r.getDate()).padStart(2, "0")}.${String(r.getMonth() + 1).padStart(2, "0")}.`;
}
const k = (r) => r.nachkauf !== !1, is = (r) => k(r) && r.bestand <= r.schwelle, as = (r) => Math.max(0, Math.min(1, r.bestand / Math.max(1, r.soll))), ns = (r) => r.filter((t) => t.status === "aktiv");
function R(r) {
  return [
    ...new Set(r.map((t) => t.gruppe).filter((t) => !!t))
  ].sort((t, e) => t.localeCompare(e));
}
function K(r) {
  if (!/^\d+$/.test(r) || ![8, 12, 13, 14].includes(r.length)) return !1;
  const t = [...r].map(Number), e = t.pop();
  return (10 - t.reverse().reduce((i, a, o) => i + a * (o % 2 === 0 ? 3 : 1), 0) % 10) % 10 === e;
}
const w = v`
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
const ke = "important", rs = " !" + ke, kt = fe(class extends be {
  constructor(r) {
    var t;
    if (super(r), r.type !== me.ATTRIBUTE || r.name !== "style" || ((t = r.strings) == null ? void 0 : t.length) > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
        const a = typeof i == "string" && i.endsWith(rs);
        s.includes("-") || a ? e.setProperty(s, a ? i.slice(0, -11) : i, a ? ke : "") : e[s] = i;
      }
    }
    return z;
  }
}), ae = ["#F6E3DC", "#F4E1E3", "#FAF0CF", "#E3ECF6", "#EAE4F4", "#F0EBDD", "#E1F0E5", "#F3E6D8"];
function $e(r) {
  let t = 0;
  for (const e of r) t = t * 31 + e.charCodeAt(0) >>> 0;
  return ae[t % ae.length];
}
const X = class X extends x {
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
X.properties = {
  value: { type: Number },
  min: { type: Number },
  max: { type: Number },
  big: { type: Boolean },
  compact: { type: Boolean }
}, X.styles = v`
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
let $t = X;
customElements.define("nachschub-stepper", $t);
const Rt = class Rt extends x {
  close() {
    this.dispatchEvent(new CustomEvent("close", { bubbles: !0, composed: !0 }));
  }
  render() {
    return l`<div class="backdrop" @click=${(t) => t.target === t.currentTarget && this.close()}>
      <div class="sheet"><slot></slot></div>
    </div>`;
  }
};
Rt.styles = v`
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
let yt = Rt;
customElements.define("nachschub-sheet", yt);
function $(r, t, e = 44) {
  const s = t ? { width: `${e}px`, height: `${e}px`, backgroundImage: `url(${t})` } : { width: `${e}px`, height: `${e}px`, background: $e(r.name), fontSize: `${Math.round(e * 0.6)}px` };
  return l`<div class="thumb ${t ? "photo" : ""}" style=${kt(s)}>${t ? h : L(r.symbol)}</div>`;
}
const S = v`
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
`, ye = [
  ...Object.keys(ve).map((r) => bt + r),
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
], J = class J extends x {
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
          data-opt=${e} @click=${() => this._pick(e)}>${this.symbols ? L(e) : e}</button>`)}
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
J.properties = {
  options: { attribute: !1 },
  value: {},
  placeholder: {},
  addLabel: {},
  allowNone: { type: Boolean },
  symbols: { type: Boolean },
  _text: { state: !0 }
}, J.styles = [
  S,
  v`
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
let wt = J;
customElements.define("nachschub-picker", wt);
const tt = class tt extends x {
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
    this._mode = t, this._err = "", this._n = t === "target" ? e.soll : t === "threshold" ? e.schwelle : t === "pack" ? e.gebinde : t === "add_stock" ? 1 : e.haltbarkeit_tage ?? 7, this._date = t === "add_stock" && e.haltbarkeit_tage ? vt(xt(/* @__PURE__ */ new Date(), e.haltbarkeit_tage)) : "", this._text = t === "group" ? e.gruppe ?? "" : t === "merge" ? "" : e.name, this._mergeTo = "", this._sym = e.symbol, this._sel = [...e.laeden], this._perish = e.verderblich, this._newShop = "";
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
    return this._mode === "target" || this._mode === "pack" || this._mode === "add_stock" ? this._n >= 1 : this._mode === "name_symbol" ? this._text.trim() !== "" : this._mode === "merge" ? this._mergeTo !== "" : !0;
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
      shelf_life: () => this.api.updateItem(t, { verderblich: this._perish, haltbarkeit_tage: this._perish ? this._n : null })
    };
    return this._doClose(e[this._mode]);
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
    e && await this._guard(async () => this.api.setPhoto(this.item.id, await _e(e)));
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
      k(t) ? n("stock_of", e, { a: t.bestand, b: t.soll }) : `${n("stock_now", e)} ${t.bestand} · ${n("stock_only", e)}`
    ], i = Ht(t.mhd, e);
    return t.mhd && s.push(n("mhd_short", e, { x: i ? i.text : t.mhd })), t.laeden.length && s.push(t.laeden.join(", ")), s.join(" · ");
  }
  _editor() {
    const t = this.lang, e = this._mode, s = e === "target" || e === "threshold" || e === "pack" ? l`<nachschub-stepper big .value=${this._n} .min=${e === "threshold" ? 0 : 1}
            @change=${(i) => this._n = i.detail}></nachschub-stepper>
            ${e === "pack" ? l`<div class="sub">${n("pack_hint", t)}</div>` : h}` : e === "group" ? l`<nachschub-picker data-group .allowNone=${!0} .options=${this.groups} .value=${this._text}
                .placeholder=${n("new_group", t)} .addLabel=${n("add", t)}
                @change=${(i) => this._text = i.detail}></nachschub-picker>` : e === "name_symbol" ? l`<div class="ns"><input class="field" data-field="name" .value=${this._text} placeholder=${n("name", t)}
                  @input=${(i) => this._text = i.target.value} />
                <nachschub-picker data-symbol .symbols=${!0} .options=${ye} .value=${this._sym}
                  .placeholder=${n("new_symbol", t)} .addLabel=${n("add", t)}
                  @change=${(i) => this._sym = i.detail || this.item.symbol}></nachschub-picker>
                <label class="btn photo-btn">${n("photo", t)}
                  <input type="file" accept="image/*" capture="environment" hidden data-photo
                    @change=${(i) => this._pickPhoto(i)} /></label>
                ${this.photo ? l`<button class="btn" data-remove-photo @click=${() => this._guard(() => this.api.setPhoto(this.item.id, ""))}>${n("remove_photo", t)}</button>` : h}</div>` : e === "merge" ? this._mergeBody() : e === "add_stock" ? l`<div class="addstock"><nachschub-stepper big data-add-n .value=${this._n} .min=${1}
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
                          @change=${(i) => this._n = i.detail}></nachschub-stepper></div>` : h}</div>`;
    return l`<div class="editor">
      <div class="etitle">${n(e, t)}</div>
      ${s}
      <div class="err">${this._err}</div>
      <div class="row-actions">
        <button class="btn" data-cancel @click=${() => this._mode = ""}>${n("cancel", t)}</button>
        <button class="btn primary" data-save ?disabled=${!this._valid() || this._busy}
          @click=${() => this._save()}>${e === "add_stock" ? n("add_stock_btn", t, { n: this._n }) : n("save", t)}</button>
      </div>
    </div>`;
  }
  _mergeBody() {
    const t = this.lang, e = this._text.trim().toLowerCase(), s = (this.items ?? []).filter(
      (a) => a.id !== this.item.id && a.status !== "archiviert" && a.name.toLowerCase().includes(e)
    ), i = (this.items ?? []).find((a) => a.id === this._mergeTo);
    return l`<div class="mergebody"><div class="sub">${n("merge_title", t)}</div>
      <input class="field" data-merge-filter .value=${this._text} placeholder=${n("merge_filter", t)}
        @input=${(a) => this._text = a.target.value} />
      <div class="cands">
        ${s.map((a) => l`<button class="chipx ${a.id === this._mergeTo ? "on" : ""}" data-merge-target=${a.id}
          @click=${() => this._mergeTo = a.id}>${L(a.symbol)} ${a.name}</button>`)}
      </div>
      ${i ? l`<div class="sub" data-merge-summary>${n("merge_sum", t, {
      a: this.item.name,
      b: i.name,
      s: this.item.bestand + i.bestand
    })}</div>` : h}</div>`;
  }
  /** Read-only list of batches ("2 × Mi 23.12. · 1 × So 27.12."); dates change in the MHD card. */
  _batches(t) {
    if ((t.chargen ?? []).filter((a) => a.mhd).length === 0) return h;
    const s = this.lang, i = (t.chargen ?? []).map((a) => `${a.menge} × ${a.mhd ? H(Dt(a.mhd), s) : n("no_date", s)}`).join(" · ");
    return l`<div class="mrow" data-batches><span class="ttl">${n("batches", s)}</span><span class="val">${i}</span></div>`;
  }
  _row(t, e, s) {
    return l`<button class="mrow link" data-action=${t} @click=${() => this._open(t)}>
      <span class="ttl">${e}</span><span class="val">${s} ›</span></button>`;
  }
  render() {
    const t = this.lang, e = this.item;
    return l`<div class="shieldwrap">${this._shield ? l`<div class="guard" data-guard></div>` : h}<nachschub-sheet @close=${() => this._close()}>
      <div class="menu">
        <div class="mhead">
          ${$(e, this.photo, 60)}
          <div class="mtitle"><div class="nm">${e.name}</div><div class="sub">${this._sub()}</div></div>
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
              ${k(e) ? this._row("target", n("target", t), String(e.soll)) : h}
              ${k(e) ? this._row("stores", n("stores", t), e.laeden.join(", ") || n("stores_hint", t)) : h}
              ${this._row("shelf_life", n("shelf_life", t), e.verderblich ? n("days_n", t, { n: e.haltbarkeit_tage ?? "?" }) : "–")}
              <button class="mrow link" data-action="more" @click=${() => this._more = !this._more}>
                <span class="ttl">${n("more_settings", t)}</span><span class="val">${this._more ? "⌃" : "›"}</span></button>
              ${this._more ? l`<div class="more">
                    ${k(e) ? this._row("threshold", n("threshold", t), String(e.schwelle)) : h}
                    ${k(e) ? this._row("pack", n("pack_size", t), String(e.gebinde)) : h}
                    ${this._row("group", n("group", t), e.gruppe ?? "–")}
                    ${this._row("name_symbol", n("name_symbol", t), e.name)}
                    <button class="mrow link" data-action="kind"
                      @click=${() => this._doClose(() => this.api.updateItem(e.id, { nachkauf: !k(e) }))}>
                      <span><span class="ttl">${n(k(e) ? "kind_toggle_stock" : "kind_toggle_restock", t)}</span>
                        <span class="sub block">${n(k(e) ? "kind_stock_sub" : "kind_restock_sub", t)}</span></span>
                      <span class="val">›</span></button>
                    ${this._row("merge", n("merge", t), "")}
                  </div>` : h}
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
tt.properties = {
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
  _date: { state: !0 }
}, tt.styles = [
  w,
  S,
  v`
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
let St = tt;
customElements.define("nachschub-item-menu", St);
function we(r, t, e, { ms: s = 600, moveTolerancePx: i = 10 } = {}) {
  let a, o = !1, d = !1, c = 0, _ = 0;
  const p = () => {
    a !== void 0 && clearTimeout(a), a = void 0;
  }, m = (I) => {
    const g = I;
    o = !0, d = !1, c = g.clientX, _ = g.clientY, p(), a = setTimeout(() => {
      o && (d = !0, e());
    }, s);
  }, f = (I) => {
    if (!o) return;
    const g = I;
    Math.hypot(g.clientX - c, g.clientY - _) > i && (o = !1, p());
  }, u = () => {
    o && (o = !1, p(), d || t());
  }, b = () => {
    o = !1, p();
  };
  return r.addEventListener("pointerdown", m), r.addEventListener("pointermove", f), r.addEventListener("pointerup", u), r.addEventListener("pointercancel", b), r.addEventListener("pointerleave", b), () => {
    b(), r.removeEventListener("pointerdown", m), r.removeEventListener("pointermove", f), r.removeEventListener("pointerup", u), r.removeEventListener("pointercancel", b), r.removeEventListener("pointerleave", b);
  };
}
class os extends HTMLElement {
  connectedCallback() {
    this.detach = we(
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
customElements.define("nachschub-press", os);
function Se(r) {
  if (!/^\d{6}$/.test(r)) return;
  const t = 2e3 + Number(r.slice(0, 2)), e = Number(r.slice(2, 4));
  let s = Number(r.slice(4, 6));
  if (!(e < 1 || e > 12))
    return s === 0 && (s = new Date(t, e, 0).getDate()), `${t}-${String(e).padStart(2, "0")}-${String(s).padStart(2, "0")}`;
}
const ne = (r, t) => Number(r) / 10 ** t, Ee = "";
function re(r, t) {
  const e = r.indexOf(Ee, t);
  return e < 0 ? [r.slice(t), r.length] : [r.slice(t, e), e + 1];
}
function ls(r) {
  const t = {};
  let e = 0;
  for (; e < r.length; ) {
    if (r[e] === Ee) {
      e += 1;
      continue;
    }
    const s = r.slice(e, e + 2), i = r.slice(e, e + 4);
    if (s === "01" || s === "02")
      t.gtin ?? (t.gtin = r.slice(e + 2, e + 16)), e += 16;
    else if (s === "15" || s === "17" || s === "11" || s === "13") {
      const a = Se(r.slice(e + 2, e + 8));
      (s === "15" || s === "17") && (t.mhd = a ?? t.mhd), e += 8;
    } else if (/^310\d$/.test(i))
      t.kg = ne(r.slice(e + 4, e + 10), Number(i[3])), e += 10;
    else if (/^392\d$/.test(i)) {
      const [a, o] = re(r, e + 4);
      /^\d+$/.test(a) && (t.preis = ne(a, Number(i[3]))), e = o;
    } else if (s === "10") {
      const [a, o] = re(r, e + 2);
      t.charge = a, e = o;
    } else
      break;
  }
  return t;
}
function cs(r) {
  const t = r.split("/").filter(Boolean), e = /* @__PURE__ */ new Map(), s = t.indexOf("01");
  if (s < 0) return e;
  for (let i = s; i + 1 < t.length; i += 2) e.set(t[i], decodeURIComponent(t[i + 1]));
  return e;
}
function qt(r) {
  const t = r.trim();
  if (!t || /^\d+$/.test(t) && !(t.length >= 16 && t.startsWith("01"))) return null;
  let e = {};
  try {
    const a = new URL(t), o = a.searchParams, d = cs(a.pathname), c = (_) => o.get(_) ?? d.get(_) ?? null;
    e = {
      gtin: c("01") ?? void 0,
      mhd: Se(c("15") ?? c("17") ?? ""),
      charge: c("10") ?? void 0
    };
  } catch {
    const a = t.replace(/^\][A-Za-z]\d/, "").replace(/^\x1d+/, "").replace(/\((\d{2,4})\)/g, "$1");
    /^0[12]\d{14}/.test(a) && (e = ls(a));
  }
  const s = e.gtin;
  if (!s || !/^\d{8,14}$/.test(s)) return null;
  const i = s.length === 14 && s[0] === "0" ? s.slice(1) : s;
  return K(i) ? { ...e, gtin: i } : null;
}
const Ae = (r) => {
  var t;
  return ((t = qt(r)) == null ? void 0 : t.gtin) ?? null;
};
function ze(r) {
  const t = r.trim(), e = qt(t);
  return e ? { code: e.gtin, raw: t, gs1: e } : { code: t };
}
let Ce;
const Me = (r, t) => {
  Ce = { at: (/* @__PURE__ */ new Date()).toISOString(), via: r, raw: typeof t == "string" ? t : JSON.stringify(t) };
}, ds = () => Ce;
function hs(r) {
  var e, s;
  const t = (e = r == null ? void 0 : r.auth) == null ? void 0 : e.external;
  return {
    externalBus: !!t && typeof t.sendMessage == "function",
    hasBarCodeScanner: ((s = t == null ? void 0 : t.config) == null ? void 0 : s.hasBarCodeScanner) ?? null,
    barcodeDetector: !!globalThis.BarcodeDetector
  };
}
async function Te(r, t) {
  var s, i;
  const e = (s = r == null ? void 0 : r.auth) == null ? void 0 : s.external;
  if (e && typeof e.sendMessage == "function" && typeof e.addCommandHandler == "function") {
    const a = (i = e.config) == null ? void 0 : i.hasBarCodeScanner;
    if (a !== 0 && a !== !1) return ps(e, t);
  }
  return us();
}
function ps(r, t) {
  return new Promise((e) => {
    let s = !1;
    r.addCommandHandler((i) => {
      var a, o;
      return s ? !1 : (((i == null ? void 0 : i.command) === "bar_code/scan_result" || (i == null ? void 0 : i.command) === "bar_code/aborted") && Me("app", i), (i == null ? void 0 : i.command) === "bar_code/scan_result" ? (s = !0, r.sendMessage({ type: "bar_code/close" }), e({ status: "ok", ...ze(String(((a = i.payload) == null ? void 0 : a.rawValue) ?? "")) }), !0) : (i == null ? void 0 : i.command) === "bar_code/aborted" ? (s = !0, e(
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
async function us() {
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
  }), new Promise((d) => {
    let c = !1;
    const _ = (m) => {
      c || (c = !0, t.getTracks().forEach((f) => f.stop()), s.remove(), d(m));
    };
    a.onclick = () => _({ status: "cancelled" });
    const p = async () => {
      if (!c) {
        try {
          const m = await e.detect(i);
          if (m.length)
            return Me("camera", { rawValue: m[0].rawValue, format: m[0].format }), _({ status: "ok", ...ze(String(m[0].rawValue)) });
        } catch {
        }
        setTimeout(p, 300);
      }
    };
    p();
  });
}
const gs = /fleisch|wurst|schinken|milch|sahne|rahm|cream|butter|joghurt|quark|käse|kaese|frisch|fisch|geflügel|salat|obst|gemüse|brot|meat|dairy|cheese|fresh|fish/i, et = class et extends x {
  constructor() {
    super(), this.groups = [], this.shops = [], this._name = "", this._symbol = "📦", this._gruppe = "", this._soll = 1, this._schwelle = 0, this._gebinde = 1, this._perish = !1, this._days = 3, this._sel = [], this._newShop = "", this._err = "", this._busy = !1, this._kind = "restock", this._stock = 1, this._mhd = "";
  }
  willUpdate(t) {
    var e, s, i, a;
    if (t.has("prefill") && ((e = this.prefill) != null && e.name) && !this._name && (this._name = this.prefill.name), t.has("prefill") && ((s = this.prefill) != null && s.gebinde) && this.prefill.gebinde > 1 && (this._gebinde = this.prefill.gebinde), t.has("prefill") && ((i = this.prefill) != null && i.gruppe) && !this._gruppe) {
      const o = this.prefill.gruppe.toLowerCase();
      this._gruppe = (this.groups ?? []).find((c) => c.toLowerCase() === o) ?? this.prefill.gruppe;
      const d = ts[this.prefill.gruppe];
      d && this._symbol === xe && (this._symbol = d);
    }
    t.has("prefill") && gs.test(((a = this.prefill) == null ? void 0 : a.kategorie) ?? "") && (this._perish = !0);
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
        this._photo = await _e(e);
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
          ${$(s, this._photo, 56)}
          <label class="grow">${n("name", t)}
            <input class="field" data-field="name" .value=${this._name}
              @input=${(i) => this._name = i.target.value} /></label>
        </div>
        <div class="tags">
          ${e != null && e.packung ? l`<span class="tag">${e.packung}</span>` : h}
          ${e != null && e.kategorie ? l`<span class="tag">${e.kategorie}</span>` : h}
          ${this.hint ? l`<span class="hint">${this.hint}</span>` : h}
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
      <div class="card">
        <div class="lbl">${n("symbol", t)}</div>
        <nachschub-picker data-symbol .symbols=${!0} .options=${ye} .value=${this._symbol}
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
et.properties = {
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
  _err: { state: !0 },
  _busy: { state: !0 }
}, et.styles = [
  w,
  S,
  v`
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
let Et = et;
customElements.define("nachschub-artikel-form", Et);
const st = class st extends x {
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
    var s;
    this._step = "scanning";
    const t = this.lang, e = await Te((s = this.api) == null ? void 0 : s.hass, {
      title: n("scan_title", t),
      description: n("scan_desc", t),
      alternativeLabel: n("manual_ean", t)
    });
    if (e.status === "cancelled") return this._close();
    if (e.status === "unavailable") {
      this._step = "manual";
      return;
    }
    this._ean = e.code, this._gs1 = e.gs1, await this._doLookup();
  }
  async _doLookup() {
    var t;
    if (!K(this._ean)) {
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
    return l`<div class="manual"><div>${n("assign_title", t, { ean: this._ean })}</div>
      <input data-assign-filter .value=${this._filter} placeholder=${n("merge_filter", t)}
        @input=${(i) => this._filter = i.target.value} />
      <div class="cands">${s.map((i) => l`<button data-assign-to=${i.id} @click=${() => this._assignTo(i.id)}>${L(i.symbol)} ${i.name}</button>`)}</div>
      <div class="err">${this._err}</div>
      <div class="buttons"><button data-back @click=${() => this._step = "form"}>${n("cancel", t)}</button></div>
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
        <button data-ok class="primary" ?disabled=${!K(this._ean)}
          @click=${() => this._doLookup()}>${n("ok", t)}</button>
      </div>
    </div>`;
  }
  render() {
    var e, s, i, a, o, d, c, _;
    const t = this.lang;
    return l`<div class="flow">
      ${this._step === "manual" ? this._manual() : this._step === "known" ? this._known() : this._step === "assign" ? this._assign() : this._step === "form" ? l`<div class="formwrap"><button class="link" data-assign @click=${() => {
      this._filter = "", this._step = "assign";
    }}>${n("assign_ean", t)}</button>
              <nachschub-artikel-form .api=${this.api} .lang=${t}
                .prefill=${{ name: this._name(), ean: this._ean, packung: ((s = (e = this._lookup) == null ? void 0 : e.product) == null ? void 0 : s.menge) ?? null, gebinde: ((a = (i = this._lookup) == null ? void 0 : i.product) == null ? void 0 : a.gebinde) ?? 1, kategorie: ((d = (o = this._lookup) == null ? void 0 : o.product) == null ? void 0 : d.kategorie) ?? null, gruppe: ((_ = (c = this._lookup) == null ? void 0 : c.product) == null ? void 0 : _.gruppe) ?? null }}
                .shops=${this.shops}
                .hint=${this._hint()}
                ?bought=${this.mode === "buy"}
                @saved=${(p) => {
      this.mode === "buy" && (this._announce(), this.dispatchEvent(new CustomEvent("item-created", { detail: p.detail, bubbles: !0, composed: !0 })));
    }}
                .groups=${[...new Set(this.items.map((p) => p.gruppe).filter(Boolean))]}
                @close=${() => this._close()}></nachschub-artikel-form></div>` : l`<div class="wait">${n("looking_up", t)}</div>`}
    </div>`;
  }
};
st.properties = {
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
}, st.styles = [
  w,
  v`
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
let At = st;
customElements.define("nachschub-scan-flow", At);
const Ut = class Ut extends x {
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.detach = we(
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
    const t = this.item, e = is(t), s = !k(t), i = s && t.bestand <= 0, a = Ht(t.mhd, this.lang), o = this.photo ? { backgroundImage: `url(${this.photo})` } : { background: $e(t.name) };
    return l`
      <div class="tile ${e ? "empty" : i ? "gone" : "ok"} ${s ? "stock-only" : ""} ${this.pulse ? "pulse" : ""} ${this.counted ? "counted-on" : ""}"
        role="button" aria-label="${s ? `${t.name}, ${t.bestand}` : `${t.name}, ${t.bestand} / ${t.soll}`}${e ? `, ${n("empty", this.lang)}` : ""}">
        <div class="img ${this.photo ? "photo" : ""}" style=${kt(o)}>
          ${this.photo ? h : l`<span class="symbol">${L(t.symbol)}</span>`}
          ${this.inBasket ? l`<span class="pill basket">${n("in_basket_pill", this.lang)}</span>` : this.counted ? l`<span class="pill counted">${n("counted", this.lang)}</span>` : e ? l`<span class="pill empty-pill">${n("empty", this.lang)}</span>` : i ? l`<span class="pill gone-pill">${n("empty", this.lang)}</span>` : s ? h : l`<span class="okdot" aria-hidden="true">✓</span>`}
        </div>
        <div class="name">${t.name}</div>
        <div class="meta">
          <span class="count">${s ? `${t.bestand} ${n("pieces_short", this.lang)}` : `${t.bestand} / ${t.soll}`}</span>
          ${a ? l`<span class="mhd ${a.level}">${a.text}</span>` : h}
        </div>
        ${s ? l`<div class="bar none"></div>` : l`<div class="bar"><div style=${kt({ width: `${as(t) * 100}%` })}></div></div>`}
      </div>
    `;
  }
};
Ut.properties = {
  item: { attribute: !1 },
  photo: {},
  counted: { type: Boolean },
  pulse: { type: Boolean },
  inBasket: { type: Boolean },
  lang: {}
};
let zt = Ut;
customElements.define("nachschub-tile", zt);
const _s = v`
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
class ms {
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
const gt = 132, fs = 3;
function oe(r, t) {
  const e = t > 0 && t <= 520 ? 3 : t > 0 && t <= 900 ? 4 : 1 / 0;
  return Math.min(r || 6, e);
}
const bs = l`<svg class="logo" width="40" height="40" viewBox="0 0 128 128" aria-hidden="true"><rect width="128" height="128" rx="28" fill="#14532D"></rect><rect x="22" y="22" width="40" height="40" rx="9" fill="#E8F3EC"></rect><rect x="66" y="22" width="40" height="40" rx="9" fill="#E8F3EC"></rect><rect x="22" y="66" width="40" height="40" rx="9" fill="#E8F3EC"></rect><rect x="67.5" y="67.5" width="37" height="37" rx="8" fill="none" stroke="#F2C12E" stroke-width="3" stroke-dasharray="6 5"></rect><path d="M86 98 V76 M76 85 L86 75 L96 85" fill="none" stroke="#F2C12E" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></path></svg>`;
function vs(r) {
  history.pushState(null, "", r), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }));
}
const it = class it extends y {
  constructor() {
    super(), this._lock = new ms(1500), this._rows = 1, this._group = "", this._counted = /* @__PURE__ */ new Set(), this._pulse = /* @__PURE__ */ new Set(), this._scanning = !1, this._hist = !1, this._adding = !1, this._query = "", this._mhdOnly = !1, this._searching = !1, this._mode = "locked", this._width = 0;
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
    t && (t.style.setProperty("--rows", String(this._rows)), t.style.setProperty("--cols", String(oe(this._config.spalten, this._width))));
  }
  /** Focus synchronously inside the tap: Android WebViews only bind the keyboard then. */
  _openSearch() {
    const t = this.renderRoot.querySelector("[data-search-input]");
    this._searching = !0, t == null || t.focus();
  }
  render() {
    const t = this.lang, e = this._snap, s = e ? ns(e.items) : [], i = this._query.trim().toLowerCase(), a = s.filter((g) => k(g) || g.bestand > 0 || !!i || this._mode === "edit" || this._mode === "free"), o = a.filter((g) => !this._group || g.gruppe === this._group).filter((g) => !this._mhdOnly || !!g.mhd).filter((g) => !i || g.name.toLowerCase().includes(i) || (g.gruppe ?? "").toLowerCase().includes(i));
    o.sort((g, P) => +(!k(g) && g.bestand <= 0) - +(!k(P) && P.bestand <= 0));
    const d = oe(this._config.spalten, this._width);
    this._mhdOnly && o.sort((g, P) => (g.mhd ?? "").localeCompare(P.mhd ?? ""));
    const c = s.filter((g) => g.mhd), _ = (e == null ? void 0 : e.warn_tage) ?? 3, p = c.filter((g) => O(g.mhd) <= _).length, m = !!e && (this._mode === "edit" || this._mode === "free"), f = (g) => Math.ceil((g + (m ? 1 : 0)) / d);
    this._rows = Math.max(fs, f(o.length), f(a.length));
    const u = e ? e.missing.length : 0, b = ((e == null ? void 0 : e.recent) ?? []).slice(0, 5), I = this._config.einkaufen_pfad ?? this._config.navigation_path;
    return l`<div class="root" @pointerdown=${() => this._armLock()}>
      <div class="head ${this._searching ? "searching" : ""}">
        ${bs}
        <nachschub-press @press-long=${() => this._scanning = !0}><h1>Vorrat</h1></nachschub-press>
        <div class="chips">
          ${R(s).length ? ["", ...R(s)].map(
      (g) => l`<button class="chip ${this._group === g ? "active" : ""}"
                  @click=${() => this._group = g}>${g === "" ? n("all_groups", t) : g}</button>`
    ) : h}
          ${c.length ? l`<button class="chip mhdchip ${this._mhdOnly ? "active" : ""} ${p ? "warn" : ""}" data-mhd-filter
                @click=${() => this._mhdOnly = !this._mhdOnly}>${n("mhd_chip", t)}${p ? ` · ${p}` : ""}</button>` : h}
        </div>
        <div class="search ${this._searching ? "open" : ""}">
          <input data-search-input type="text" inputmode="search" enterkeyhint="search" autocomplete="off"
            autocapitalize="off" spellcheck="false" .value=${this._query} placeholder=${n("search", t)}
            @input=${(g) => this._query = g.target.value} />
          <button data-search-close aria-label=${n("close", t)}
            @click=${() => {
      this._query = "", this._searching = !1;
    }}>✕</button></div>
        <button class="searchbtn ${this._searching ? "gone" : ""}" data-search aria-label=${n("search", t)}
          @click=${() => this._openSearch()}>🔍</button>
        <div class="missing" ?data-some=${u > 0}>
          ${u ? n("missing_n", t, { n: u }) : n("nothing_missing", t)}
        </div>
        ${this._mode !== "free" ? l`<nachschub-press ms="1500" @press-tap=${() => this._toggleLock()} @press-long=${() => this._enterEdit()}>
              <button class="lockbtn ${this._mode}" data-lock data-mode=${this._mode}
                aria-label=${this._mode === "locked" ? n("unlock", t) : n("lock", t)}>${this._mode === "locked" ? "🔒" : this._mode === "edit" ? "✏️" : "🔓"}</button>
            </nachschub-press>` : h}
      </div>
      <div class="notices">
        ${this._mode === "locked" ? l`<div class="banner locked">${n("locked_hint", t)}</div>` : h}
        ${this._mode === "capture" ? l`<div class="banner capture" data-banner="capture">${n("capture_hint", t)}</div>` : h}
        ${this._mode === "edit" ? l`<div class="banner edit" data-banner="edit">${n("edit_hint", t)}</div>` : h}
        ${this._connected ? h : l`<div class="banner">${n("disconnected", t)}</div>`}
        ${this._error ? l`<div class="error">${n("action_failed", t)}: ${this._error}</div>` : h}
      </div>
      <div class="grid ${this._mode === "locked" ? "dim" : ""}">
        ${o.map(
      (g) => l`<nachschub-tile data-id=${g.id} .item=${g} .lang=${t} .photo=${this._mode === "locked" ? void 0 : this.photoOf(g)}
            .inBasket=${((e == null ? void 0 : e.basket) ?? []).includes(g.id) || ((e == null ? void 0 : e.basket_andere) ?? []).includes(g.id)} .counted=${this._counted.has(g.id)} .pulse=${this._pulse.has(g.id)}
            @tile-tap=${() => this._tap(g)}
            @tile-long=${() => this._long(g)}></nachschub-tile>`
    )}
        ${e && i && o.length === 0 ? l`<div class="nohits" data-no-hits>${n("no_hits", t)}</div>` : h}
        ${m ? l`<button class="addtile" data-add-tile aria-label=${n("add_item", t)}
          @click=${() => this._adding = !0}>+</button>` : h}
      </div>
      <div class="foot">
        <div class="left">
          <div class="bar-slot">
            ${this._bar ? l`<div class="undo-bar"><span class="txt">${this._bar.text}</span>
                  <button @click=${() => this._barRun()}>${n("undo", t)}</button>
                  <svg class="ring" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15"></circle></svg></div>` : h}
          </div>
          ${I && u ? l`<button class="reorder" data-reorder @click=${() => vs(I)}>${n("reorder_open", t, { n: u })}</button>` : h}
          <div class="hint">${n("hint_vorrat", t)}
            ${b.length ? l`<button class="histbtn" data-history @click=${() => this._hist = !0}>${n("recent", t)} ›</button>` : h}</div>
        </div>
      </div>
      ${this._hist ? l`<nachschub-sheet @close=${() => this._hist = !1}><div class="history">
            <h2>${n("recent", t)}</h2><ul>
              ${b.map(
      (g) => l`<li><div class="txt"><div class="what">${this._describe(g)}</div>
                    <div class="meta">${this._time(g.zeit)} · ${g.quelle}</div></div>
                  ${g.rueckgaengig || g.art === "undo" ? l`<span class="nobtn"></span>` : l`<button @click=${() => this._undo(g.id)}>${n("undo", t)}</button>`}</li>`
    )}</ul></div></nachschub-sheet>` : h}
      ${this._adding ? l`<div class="scan-overlay"><div class="add-wrap"><nachschub-artikel-form .api=${this.api} .lang=${t}
            .groups=${R(s)} .shops=${(e == null ? void 0 : e.shops) ?? []}
            @close=${() => this._adding = !1}></nachschub-artikel-form></div></div>` : h}
      ${this._scanning ? l`<div class="scan-overlay"><nachschub-scan-flow .api=${this.api} .lang=${t}
            .items=${(e == null ? void 0 : e.items) ?? []} .shops=${(e == null ? void 0 : e.shops) ?? []} .openable=${!0}
            @open-item=${(g) => this._menuItem = e == null ? void 0 : e.items.find((P) => P.id === g.detail)}
            @close=${() => this._scanning = !1}></nachschub-scan-flow></div>` : h}
      ${this._menuItem ? l`<nachschub-item-menu .item=${(e == null ? void 0 : e.items.find((g) => g.id === this._menuItem.id)) ?? this._menuItem}
            .api=${this.api} .groups=${R(s)} .shops=${(e == null ? void 0 : e.shops) ?? []} .items=${(e == null ? void 0 : e.items) ?? []}
            .photo=${this.photoOf(this._menuItem)} .lang=${t}
            @status-changed=${(g) => this._statusChanged(g)}
            @close=${() => this._menuItem = void 0}></nachschub-item-menu>` : h}
    </div>`;
  }
};
it.properties = {
  ...y.properties,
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
}, it.styles = [
  w,
  S,
  _s,
  v`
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
        grid-template-rows: repeat(var(--rows), minmax(${v`${gt}px`}, 1fr));
        overflow: auto;
      }
      .addtile {
        min-height: ${v`${gt}px`};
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
        min-height: ${v`${gt}px`};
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
let Ct = it;
customElements.define("nachschub-vorrat-card", Ct);
const xs = [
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
], at = class at extends x {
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
    return l`<label class="row ${t.an ? "on" : ""}" data-group-row=${t.id}>
      <input type="checkbox" .checked=${t.an} @change=${(s) => this._set(t.id, { an: s.target.checked })} />
      <div class="txt">
        <div class="nm">${t.name}</div>
        <div class="sub">${t.gruppe ?? n("no_group", e)} →
          ${t.quelle ? l`<span class="src">${n(t.quelle === "ean" ? "group_src_ean" : "group_src_name", e)}</span>` : h}</div>
      </div>
      <input class="field ziel" list="nachschub-groups" .value=${t.ziel} placeholder=${n("group_none_found", e)}
        @input=${(s) => {
      const i = s.target.value;
      this._set(t.id, { ziel: i, an: i.trim() !== "" && i.trim() !== t.gruppe });
    }} />
    </label>`;
  }
  render() {
    const t = this.lang, e = this._rows ?? [], s = e.filter((d) => d.vorschlag !== d.gruppe || !d.vorschlag), i = e.filter((d) => d.vorschlag && d.vorschlag === d.gruppe), a = this._changes().length, o = [.../* @__PURE__ */ new Set([...xs, ...e.map((d) => d.gruppe).filter((d) => !!d)])].sort();
    return l`<div class="sort">
      <div class="top"><button class="btn" data-group-close @click=${() => this._close()}>←</button>
        <b>${n("group_sort", t)}</b></div>
      <div class="hint">${n("group_sort_hint", t)}</div>
      ${this._error ? l`<div class="err">${this._error}</div>` : h}
      ${!this._rows && this._busy ? l`<div class="hint" data-group-loading>${n("group_loading", t)}</div>` : h}
      <datalist id="nachschub-groups">${o.map((d) => l`<option value=${d}></option>`)}</datalist>
      <div class="list">${s.map((d) => this._row(d))}</div>
      ${i.length ? l`<div class="hint" data-group-fine>${n("group_fine", t, { n: i.length })}</div>` : h}
      ${this._rows ? l`<button class="btn primary apply" data-group-apply ?disabled=${this._busy || a === 0} @click=${() => this._apply()}>
            ${this._busy && a ? `${this._done} / ${a}` : n("group_apply", t, { n: a })}</button>` : h}
    </div>`;
  }
};
at.properties = {
  api: { attribute: !1 },
  lang: {},
  _rows: { state: !0 },
  _busy: { state: !0 },
  _error: { state: !0 },
  _done: { state: !0 }
}, at.styles = [
  w,
  S,
  v`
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
let Mt = at;
customElements.get("nachschub-group-sort") || customElements.define("nachschub-group-sort", Mt);
function ks(r) {
  if (!/^\d{7,}$/.test(r)) return "";
  const e = [...r.slice(0, -1)].map(Number).reverse().reduce((s, i, a) => s + i * (a % 2 === 0 ? 3 : 1), 0);
  return String((10 - e % 10) % 10);
}
function $s(r) {
  const t = Ae(r), e = qt(r), s = t ? [`GS1-Daten erkannt → EAN ${t}`] : [];
  e != null && e.mhd && s.push(`  MHD: ${e.mhd}`), (e == null ? void 0 : e.kg) !== void 0 && s.push(`  Gewicht: ${e.kg} kg`), (e == null ? void 0 : e.preis) !== void 0 && s.push(`  Preis: ${e.preis.toFixed(2)}`), e != null && e.charge && s.push(`  Charge: ${e.charge}`);
  const i = t ?? r, a = /^\d+$/.test(i), o = [
    ...s,
    `Code: "${i}" (${i.length} Zeichen)`,
    `Nur Ziffern: ${a ? "ja" : "nein"}`
  ];
  if (a) {
    o.push(`Länge ${i.length}: ${[8, 12, 13, 14].includes(i.length) ? "gültige EAN-Länge" : "keine EAN-Länge (8/12/13/14)"}`), o.push(`Erstes Zeichen: ${i[0]}`);
    const d = ks(i);
    o.push(`Prüfziffer: ${i.slice(-1)} (erwartet ${d}) → ${K(i) ? "gültig" : "UNGÜLTIG"}`), i.length === 13 && i[0] === "2" && o.push(`Gewichtsware (Präfix 2): Artikelteil = ${i.slice(0, 7)}, Rest = ${i.slice(7)}`);
  }
  return o;
}
const nt = class nt extends x {
  constructor() {
    super(), this.lang = "de", this._code = "", this._report = "", this._busy = !1;
  }
  _env() {
    var s;
    const t = hs((s = this.api) == null ? void 0 : s.hass), e = ds();
    return [
      `Companion-App-Bus: ${t.externalBus ? "ja" : "nein"}, hasBarCodeScanner: ${JSON.stringify(t.hasBarCodeScanner)}, BarcodeDetector: ${t.barcodeDetector ? "ja" : "nein"}`,
      e ? `Letzter Scan ${e.at} (${e.via}): ${e.raw}` : "Noch kein Scan in dieser Sitzung."
    ];
  }
  async _scan() {
    var e;
    const t = await Te((e = this.api) == null ? void 0 : e.hass, { title: n("diag", this.lang), description: n("diag_hint", this.lang) });
    t.status === "ok" ? (this._code = t.raw ?? t.code, await this._check()) : this._report = [...this._env(), `Scan: ${t.status}`].join(`
`);
  }
  async _check() {
    const t = this._code.trim(), e = Ae(t) ?? t;
    this._busy = !0;
    const s = [...this._env(), "", ...$s(t)];
    if (e && K(e))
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
nt.properties = {
  api: { attribute: !1 },
  lang: {},
  _code: { state: !0 },
  _report: { state: !0 },
  _busy: { state: !0 }
}, nt.styles = [
  w,
  S,
  v`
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
let Tt = nt;
customElements.define("nachschub-scan-diag", Tt);
const Be = "nachschub-store", ys = () => {
  try {
    return localStorage.getItem(Be) ?? "";
  } catch {
    return "";
  }
}, rt = class rt extends y {
  constructor() {
    super(), this._view = "list", this._menu = !1, this._store = ys(), this._checked = /* @__PURE__ */ new Set(), this._q = "", this._allQ = "", this._fromSearch = !1;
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
      localStorage.setItem(Be, t);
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
        this._mhd = { item: t, days: a, date: vt(xt(/* @__PURE__ */ new Date(), a)) };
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
    var c, _;
    const e = this._byId(t);
    if (!e) return;
    const s = this.lang, i = e.name;
    if (e.status !== "aktiv") return this._say(n("toast_inactive", s, { name: i }));
    const a = n("toast_home", s, { a: e.bestand, b: e.soll });
    if ((c = this._snap) != null && c.basket.includes(t)) return this._say(`${n("toast_in_basket", s, { name: i })} · ${a}`);
    if (!((_ = this._snap) != null && _.missing.includes(t))) return this._say(`${n("toast_not_missing", s, { name: i })} · ${a}`, t);
    const o = this._scanInfo;
    this._scanInfo = void 0, await this._bought(e, void 0, o == null ? void 0 : o.mhd);
    const d = o != null && o.mhd ? ` · MHD ${H(/* @__PURE__ */ new Date(o.mhd + "T00:00"), s)}` : "";
    this._say(`${n("toast_bought", s, { name: i })} · ${a}${d}`);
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
    const t = this.lang, e = this._snap, s = new Set((e == null ? void 0 : e.basket) ?? []), i = ((e == null ? void 0 : e.items) ?? []).filter((d) => d.status === "aktiv"), a = this._q.trim().toLowerCase();
    let o;
    if (a) {
      const d = i.filter((c) => c.name.toLowerCase().includes(a) || (c.gruppe ?? "").toLowerCase().includes(a)).slice(0, 20);
      o = l`<div class="hits">
        ${d.map((c) => {
        var _;
        return l`<div class="row hit" data-hit=${c.id}>
          ${$(c, this.photoOf(c), 44)}
          <div class="txt"><div class="nm">${c.name}</div>
            <div class="sub">${n("have_target", t, { b: c.bestand, s: c.soll })}</div></div>
          ${s.has(c.id) ? l`<span class="pill">${n("in_basket_pill", t)}</span>` : (_ = c.korb_andere) != null && _.length ? l`<span class="pill who">${this._othersLabel(c)}</span>
                <button class="check addbtn" data-hit-add aria-label=${c.name} @click=${() => this._quickBuy(c)}>+</button>` : l`<button class="check addbtn" data-hit-add aria-label=${c.name} @click=${() => this._quickBuy(c)}>+</button>`}
        </div>`;
      })}
        <button class="btn create" data-create @click=${() => {
        this._prefill = { name: this._q.trim() }, this._fromSearch = !0, this._view = "add";
      }}>
          ${n("create_named", t, { q: this._q.trim() })}</button>
      </div>`;
    } else {
      const d = i.filter((c) => c.gekauft && !c.ean && !s.has(c.id)).sort((c, _) => (_.gekauft ?? "").localeCompare(c.gekauft ?? "")).slice(0, 10);
      o = d.length ? l`<div class="recent"><div class="section">${n("recent_bought", t)}</div>
            <div class="chips-wrap">${d.map((c) => l`<button class="chipx qb" data-recent=${c.id}
              @click=${() => this._quickBuy(c)}><span class="qs">${L(c.symbol)}</span> ${c.name}</button>`)}</div></div>` : h;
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
    return t.days === "date" ? t.date : vt(xt(/* @__PURE__ */ new Date(), t.days));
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
      ${$(t, this.photoOf(t), 52)}
      <div class="txt">
        <div class="nm">${t.name}</div>
        <div class="sub">${e === "basket" ? n("basket_now", s, { a: t.bestand, b: t.soll, k: t.korb ?? 0 }) : n("have_target", s, { b: t.bestand, s: t.soll })}${t.gebinde > 1 ? " · " + n("pack_of", s, { n: this._packs(t), g: t.gebinde }) : ""}</div>
        ${e === "basket" ? l`<nachschub-stepper compact data-basket-step .min=${0}
              .value=${Math.max(1, Math.round((t.korb ?? 1) / Math.max(1, t.gebinde)))}
              @change=${(i) => this._setBasket(t, i.detail)}></nachschub-stepper>` : h}
      </div>
      ${e === "missing" ? l`<div class="qty" data-qty @click=${() => this._amount = { item: t, n: this._packs(t) }}>${this._packs(t)}</div>` : h}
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
    return l`<div class="all-items">
      <button class="btn" data-back @click=${() => {
      this._view = "list", this._allQ = "";
    }}>←</button>
      <input class="field" data-all-search type="text" inputmode="search" enterkeyhint="search" autocomplete="off"
        autocapitalize="off" spellcheck="false" .value=${this._allQ} placeholder=${n("search_items", t)}
        @input=${(a) => this._allQ = a.target.value} />
      ${s.map(
      (a) => l`<div class="row" data-row=${a.id}>
          ${$(a, this.photoOf(a), 44)}
          <div class="txt"><div class="nm">${a.name}</div>
            <div class="sub">${[
        a.status === "aktiv" ? "" : n(a.status === "pausiert" ? "paused" : "archived", t),
        a.nachkauf === !1 ? n("stock_only", t) : ""
      ].filter(Boolean).join(" · ")}</div></div>
          ${a.status === "aktiv" ? l`<button class="btn small" data-pause @click=${() => this.run(() => this.api.updateItem(a.id, { status: "pausiert" }))}>${n("pause", t)}</button>` : l`<button class="btn small" data-reactivate @click=${() => this.run(() => this.api.updateItem(a.id, { status: "aktiv" }))}>${n("reactivate", t)}</button>`}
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
    return l`<div class="count">
      <div class="count-banner"><span>${n("count_title", t)}</span>
        <span data-progress>${n("checked_n", t, { a: s, b: e.length })}</span></div>
      <div class="progress"><div class="pbar" data-pbar=${e.length ? Math.round(s / e.length * 100) : 0}></div></div>
      <div class="hint">${n("count_hint", t)}</div>
      <div class="count-list">
        ${e.map(
      (o) => l`<div class="row ${this._checked.has(o.id) ? "ok" : ""}" data-row=${o.id}>
            ${$(o, this.photoOf(o), 44)}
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
    const t = this.lang, e = this._snap, s = (e == null ? void 0 : e.warn_tage) ?? 3, i = ((e == null ? void 0 : e.items) ?? []).filter((c) => c.status === "aktiv" && c.mhd && O(c.mhd) <= s && c.bestand > 0).sort((c, _) => (c.mhd ?? "").localeCompare(_.mhd ?? ""))[0], a = e != null && e.shopping_finished_at ? new Date(e.shopping_finished_at) : null, o = a && !Number.isNaN(a.getTime());
    return l`<div class="lists empty" data-empty>
      <div class="big">${L("nachschub:tuete")}</div>
      <h2>${n("all_there", t)}</h2>
      <p>${n("all_there_hint", t)}</p>
      ${i ? l`<div class="info warn" data-soon>${$(i, this.photoOf(i), 44)}
            <div><b>${n("expiry_soon", t, { name: i.name })}</b>
              <small>${((d = Ht(i.mhd, t)) == null ? void 0 : d.text) ?? H(/* @__PURE__ */ new Date(i.mhd + "T00:00"), t)}</small></div></div>` : h}
      ${o ? l`<div class="info" data-last><div><b>${n("last_shopping", t, { d: H(a, t) })}</b></div></div>` : h}
    </div>`;
  }
  _list() {
    const t = this.lang, e = this._snap, s = e ? e.missing.filter((u) => !this._taken(u)).map((u) => this._byId(u)).filter((u) => !!u) : [], i = s.filter((u) => this._visibleHere(u)), a = s.filter((u) => !this._visibleHere(u)), o = e ? e.basket.map((u) => this._byId(u)).filter((u) => !!u) : [], d = e ? (e.basket_andere ?? []).map((u) => this._byId(u)).filter((u) => !!u) : [], c = [...new Set(a.flatMap((u) => u.laeden))], _ = i.length + o.length;
    if (this._q.trim() !== "") return this._searchPanel();
    if (_ === 0 && a.length === 0 && d.length === 0) return l`<div class="lists">${this._searchPanel()}${this._empty()}</div>`;
    const p = /* @__PURE__ */ new Map();
    for (const u of i) p.set(u.gruppe ?? "", [...p.get(u.gruppe ?? "") ?? [], u]);
    const m = [...p.keys()].sort((u, b) => u === "" ? 1 : b === "" ? -1 : u.localeCompare(b)), f = m.some((u) => u !== "");
    return l`<div class="lists">
      ${this._searchPanel()}
      ${_ > 0 ? l`<div class="prog" data-progress-card><b>${n("progress_n", t, { a: o.length, b: _ })}</b>
            <div class="ibar"><i data-w=${Math.round(o.length / _ * 100)}></i></div></div>` : h}
      <div class="missing-list">${m.map((u) => l`<div class="grpblock">
        ${f ? l`<div class="grp"><span>${u || n("no_group", t)}</span><span>${p.get(u).length}</span></div>` : h}
        ${p.get(u).map((b) => this._row(b, "missing"))}</div>`)}</div>
      ${o.length || !d.length ? l`<div class="section">${n(d.length ? "in_basket_mine" : "in_basket", t)} (${o.length})</div>` : h}
      <div class="basket-list">${o.map((u) => this._row(u, "basket"))}</div>
      ${d.length ? l`<div class="section">${n("in_basket_others", t)} (${d.length})</div>
            <div class="others-list">${d.map((u) => l`<div class="row other" data-other=${u.id}>
              ${$(u, this.photoOf(u), 44)}
              <div class="txt"><div class="nm">${u.name}</div>
                <div class="sub">${n("have_target", t, { b: u.bestand, s: u.soll })}</div></div>
              <span class="pill who">${this._othersLabel(u)}</span>
            </div>`)}</div>` : h}
      <div class="hidden-slot">
        ${a.length ? l`<div class="hidden-note"><span>${n("only_at", t, { n: a.length, shops: c.join(", ") })}</span>
              <button data-show-all @click=${() => this._setStore("")}>${n("show_all", t)}</button></div>` : h}
      </div>
    </div>`;
  }
  render() {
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
            </div>` : h}
      </div>
      <div class="stores">
        ${s.length && this._view === "list" ? ["", ...s].map((a) => l`<button class="chipx ${this._store === a ? "on" : ""}" data-store=${a}
              @click=${() => this._setStore(a)}>${(a === "" ? n("all", t) : a) + this._countLabel(a)}</button>`) : h}
      </div>
      <div class="notices">
        ${this._connected ? h : l`<div class="banner">${n("disconnected", t)}</div>`}
        ${this._error ? l`<div class="error">${n("action_failed", t)}: ${this._error}</div>` : h}
        ${this._toast ? l`<div class="toast" data-toast><span>${this._toast.text}</span>
              ${this._toast.itemId ? l`<button data-toast-buy @click=${() => {
      const a = this._toast.itemId;
      this._toast = void 0;
      const o = this._byId(a);
      o && this._bought(o);
    }}>${n("buy_anyway", t)}</button>` : h}
              ${this._toast.undo ? l`<button data-toast-undo @click=${() => {
      const a = this._toast.undo;
      this._toast = void 0, a();
    }}>${n("undo", t)}</button>` : h}
              <button data-toast-close aria-label=${n("close", t)} @click=${() => this._toast = void 0}>✕</button></div>` : h}
      </div>
      <div class="body">
        ${this._view === "add" ? l`<nachschub-artikel-form .api=${this.api} .lang=${t} .groups=${R((e == null ? void 0 : e.items) ?? [])}
              .shops=${s} .prefill=${this._prefill}
              @saved=${(a) => {
      this._fromSearch && this._quickBuy(a.detail);
    }}
              @close=${() => {
      this._view = "list", this._fromSearch = !1, this._prefill = void 0;
    }}></nachschub-artikel-form>` : this._view === "scanbuy" ? l`<nachschub-scan-flow .api=${this.api} .lang=${t} .items=${(e == null ? void 0 : e.items) ?? []} .shops=${s} mode="buy"
                @scan-info=${(a) => this._scanInfo = a.detail}
                @item-created=${(a) => void this._created(a.detail)}
                @item-scanned=${(a) => void this._scanned(a.detail)}
                @close=${() => this._view = "list"}></nachschub-scan-flow>` : this._view === "scan" ? l`<nachschub-scan-flow .api=${this.api} .lang=${t} .items=${(e == null ? void 0 : e.items) ?? []} .shops=${s}
                @close=${() => this._view = "list"}></nachschub-scan-flow>` : this._view === "groups" ? l`<nachschub-group-sort .api=${this.api} .lang=${t}
                  @close=${(a) => {
      var o;
      this._view = "list", (o = a.detail) != null && o.n && this._say(n("group_done", t, { n: a.detail.n }));
    }}></nachschub-group-sort>` : this._view === "diag" ? l`<nachschub-scan-diag .api=${this.api} .lang=${t} @close=${() => this._view = "list"}></nachschub-scan-diag>` : this._view === "all" ? this._allItems() : this._view === "count" ? this._countView() : this._list()}
      </div>
      <div class="foot-slot">
        ${this._view === "list" ? l`<div class="foot"><div class="hint">${n("shopping_hint", t)}</div>
              <button class="btn primary finish" data-finish ?disabled=${!this._connected || i === 0}
                @click=${() => this._finish()}>${n("finish_shopping", t)}</button></div>` : h}
      </div>
      <div class="sheets">
        ${this._amount ? this._amountSheet() : h}
        ${this._mhd ? this._mhdSheet() : h}
      </div>
    </div>`;
  }
  _amountSheet() {
    const t = this.lang, e = this._amount;
    return l`<nachschub-sheet @close=${() => this._amount = void 0}>
      <div class="amount">
        <div class="sheet-head">${$(e.item, this.photoOf(e.item), 52)}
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
    const t = this.lang, e = this._mhd, s = [.../* @__PURE__ */ new Set([3, 5, 7, ...typeof e.days == "number" ? [e.days] : []])].sort((c, _) => c - _), i = this._mhdIso(), [a, o, d] = i.split("-").map(Number);
    return l`<nachschub-sheet @close=${() => this._mhd = void 0}>
      <div class="amount">
        <div class="sheet-head">${$(e.item, this.photoOf(e.item), 52)}
          <div><div class="nm big">${e.item.name}</div><div class="sub">${n("expiry_q", t)}</div></div></div>
        <div class="chips-wrap">
          ${s.map((c) => l`<button class="chipx ${e.days === c ? "on" : ""}" data-days=${c}
            @click=${() => this._mhd = { ...e, days: c }}>${n("days_n", t, { n: c })}</button>`)}
          <button class="chipx ${e.days === "date" ? "on" : ""}" data-days="date"
            @click=${() => this._mhd = { ...e, days: "date" }}>${n("date", t)}</button>
        </div>
        ${e.days === "date" ? l`<input class="field" type="date" data-date .value=${e.date}
              @input=${(c) => this._mhd = { ...e, date: c.target.value }} />` : h}
        <div class="sub">${n("expiry_hint", t)}</div>
        <div class="row-actions">
          <button class="btn" data-skip @click=${() => this._mhd = void 0}>${n("skip", t)}</button>
          <button class="btn primary" data-save ?disabled=${!i} @click=${() => this._saveMhd()}>${n("accept_date", t, { d: H(new Date(a, o - 1, d), t) })}</button>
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
rt.properties = {
  ...y.properties,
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
}, rt.styles = [
  w,
  S,
  v`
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
let Bt = rt;
customElements.define("nachschub-einkaufen-card", Bt);
const ot = class ot extends y {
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
    ).filter((s) => t === void 0 || O(s.mhd) <= t).sort((s, i) => s.mhd.localeCompare(i.mhd));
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
    return l`<div class="root">
      <h1>${n("mhd_title", t)}</h1>
      ${this._connected ? h : l`<div class="banner">${n("disconnected", t)}</div>`}
      ${this._error ? l`<div class="error">${n("action_failed", t)}: ${this._error}</div>` : h}
      <div class="list">
        ${e.length === 0 && this._snap ? l`<div class="empty" data-empty>${n("mhd_empty", t)}</div>` : h}
        ${e.map((s) => {
      const i = s.item, a = O(s.mhd);
      return l`<button class="row ${this._level(a)}" data-row=${i.id} data-batch=${s.mhd} @click=${() => this._open(i, s.mhd)}>
            ${$(i, this.photoOf(i), 44)}
            <span class="txt"><span class="nm">${i.name}</span>
              <span class="sub">${H(Dt(s.mhd), t)} · ${i.chargen && i.chargen.length > 1 ? `${s.menge} ×` : `${i.bestand} / ${i.soll}`}</span></span>
            <span class="when">${this._when(a)}</span></button>`;
    })}
      </div>
      ${this._edit ? this._sheet() : h}
    </div>`;
  }
  _sheet() {
    const t = this.lang, e = this._edit.item;
    return l`<nachschub-sheet @close=${() => this._edit = void 0}>
      <div class="edit">
        <div class="sheet-head">${$(e, this.photoOf(e), 52)}<div class="nm big">${e.name}</div></div>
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
ot.properties = {
  ...y.properties,
  _edit: { state: !0 },
  _date: { state: !0 }
}, ot.styles = [
  w,
  S,
  v`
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
let Lt = ot;
customElements.define("nachschub-mhd-card", Lt);
const lt = class lt extends y {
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
    const e = this.lang, s = O(t.mhd);
    return s < 0 ? n("expired", e) : s === 0 ? n("today", e) : s === 1 ? n("tomorrow", e) : n("mhd_in_days", e, { n: s });
  }
  _row(t) {
    var i;
    const e = t.mhd ? O(t.mhd) : null, s = e === null ? "" : e <= 0 ? "red" : e <= (((i = this._snap) == null ? void 0 : i.warn_tage) ?? 3) ? "yellow" : "";
    return l`<div class="row" data-row=${t.id}>
      ${$(t, this.photoOf(t), 36)}
      <span class="nm">${t.name}</span>
      <span class="mhd ${s}">${this._mhdText(t)}</span>
      <span class="cnt">${t.bestand}</span></div>`;
  }
  render() {
    var _;
    const t = this.lang, e = ((_ = this._snap) == null ? void 0 : _.items.filter((p) => p.status === "aktiv")) ?? [], s = [...new Set(e.map((p) => p.gruppe).filter((p) => !!p))].sort((p, m) => p.localeCompare(m)), i = this._items(), a = /* @__PURE__ */ new Map();
    for (const p of i) {
      const m = p.gruppe ?? "";
      a.set(m, [...a.get(m) ?? [], p]);
    }
    const o = this._mhdFirst ? (p, m) => (p.mhd ?? "9999").localeCompare(m.mhd ?? "9999") || p.name.localeCompare(m.name) : (p, m) => p.name.localeCompare(m.name), d = [...a.keys()].sort((p, m) => p === "" ? 1 : m === "" ? -1 : p.localeCompare(m)), c = this._withEmpty ?? this._config.auch_leere ?? !1;
    return l`<div class="root">
      <div class="head"><h1>${n("stock_title", t)}</h1>
        <input class="field" data-q type="text" autocomplete="off" .value=${this._query}
          placeholder=${n("search", t)}
          @input=${(p) => this._query = p.target.value} /></div>
      <div class="chips">
        ${["", ...s].map((p) => l`<button class="chipx ${this._group === p ? "on" : ""}" data-group=${p}
          @click=${() => this._group = p}>${p === "" ? n("all_groups", t) : p}</button>`)}
        <button class="chipx ${c ? "on" : ""}" data-with-empty
          @click=${() => this._withEmpty = !c}>${n("with_empty", t)}</button>
        <button class="chipx ${this._mhdFirst ? "on" : ""}" data-mhd-first
          @click=${() => this._mhdFirst = !this._mhdFirst}>${n("mhd_first", t)}</button>
      </div>
      ${this._connected ? h : l`<div class="banner">${n("disconnected", t)}</div>`}
      <div class="list">
        ${this._snap && i.length === 0 ? l`<div class="empty" data-empty>${n("stock_empty", t)}</div>` : h}
        ${d.map((p) => l`<div class="grp" data-grp=${p}>
          <div class="gh">${p === "" ? n("no_group", t) : p}</div>
          ${(a.get(p) ?? []).sort(o).map((m) => this._row(m))}</div>`)}
      </div>
    </div>`;
  }
};
lt.properties = {
  ...y.properties,
  _query: { state: !0 },
  _group: { state: !0 },
  _withEmpty: { state: !0 },
  _mhdFirst: { state: !0 }
}, lt.styles = [
  w,
  S,
  v`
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
let Ot = lt;
customElements.define("nachschub-bestand-card", Ot);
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
