/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const N = globalThis, rt = N.ShadowRoot && (N.ShadyCSS === void 0 || N.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, ot = Symbol(), dt = /* @__PURE__ */ new WeakMap();
let kt = class {
  constructor(t, e, s) {
    if (this._$cssResult$ = !0, s !== ot) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (rt && t === void 0) {
      const s = e !== void 0 && e.length === 1;
      s && (t = dt.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), s && dt.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const Rt = (n) => new kt(typeof n == "string" ? n : n + "", void 0, ot), A = (n, ...t) => {
  const e = n.length === 1 ? n[0] : t.reduce((s, i, r) => s + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(i) + n[r + 1], n[0]);
  return new kt(e, n, ot);
}, Ut = (n, t) => {
  if (rt) n.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const s = document.createElement("style"), i = N.litNonce;
    i !== void 0 && s.setAttribute("nonce", i), s.textContent = e.cssText, n.appendChild(s);
  }
}, ht = rt ? (n) => n : (n) => n instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const s of t.cssRules) e += s.cssText;
  return Rt(e);
})(n) : n;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: It, defineProperty: Ot, getOwnPropertyDescriptor: Ht, getOwnPropertyNames: Nt, getOwnPropertySymbols: Lt, getPrototypeOf: jt } = Object, v = globalThis, ut = v.trustedTypes, Dt = ut ? ut.emptyScript : "", X = v.reactiveElementPolyfillSupport, M = (n, t) => n, F = { toAttribute(n, t) {
  switch (t) {
    case Boolean:
      n = n ? Dt : null;
      break;
    case Object:
    case Array:
      n = n == null ? n : JSON.stringify(n);
  }
  return n;
}, fromAttribute(n, t) {
  let e = n;
  switch (t) {
    case Boolean:
      e = n !== null;
      break;
    case Number:
      e = n === null ? null : Number(n);
      break;
    case Object:
    case Array:
      try {
        e = JSON.parse(n);
      } catch {
        e = null;
      }
  }
  return e;
} }, Et = (n, t) => !It(n, t), pt = { attribute: !0, type: String, converter: F, reflect: !1, useDefault: !1, hasChanged: Et };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), v.litPropertyMetadata ?? (v.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let S = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = pt) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const s = Symbol(), i = this.getPropertyDescriptor(t, s, e);
      i !== void 0 && Ot(this.prototype, t, i);
    }
  }
  static getPropertyDescriptor(t, e, s) {
    const { get: i, set: r } = Ht(this.prototype, t) ?? { get() {
      return this[e];
    }, set(o) {
      this[e] = o;
    } };
    return { get: i, set(o) {
      const a = i == null ? void 0 : i.call(this);
      r == null || r.call(this, o), this.requestUpdate(t, a, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? pt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(M("elementProperties"))) return;
    const t = jt(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(M("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(M("properties"))) {
      const e = this.properties, s = [...Nt(e), ...Lt(e)];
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
      for (const i of s) e.unshift(ht(i));
    } else t !== void 0 && e.push(ht(t));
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
    return Ut(t, this.constructor.elementStyles), t;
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
      const o = (((r = s.converter) == null ? void 0 : r.toAttribute) !== void 0 ? s.converter : F).toAttribute(e, s.type);
      this._$Em = t, o == null ? this.removeAttribute(i) : this.setAttribute(i, o), this._$Em = null;
    }
  }
  _$AK(t, e) {
    var r, o;
    const s = this.constructor, i = s._$Eh.get(t);
    if (i !== void 0 && this._$Em !== i) {
      const a = s.getPropertyOptions(i), l = typeof a.converter == "function" ? { fromAttribute: a.converter } : ((r = a.converter) == null ? void 0 : r.fromAttribute) !== void 0 ? a.converter : F;
      this._$Em = i;
      const u = l.fromAttribute(e, a.type);
      this[i] = u ?? ((o = this._$Ej) == null ? void 0 : o.get(i)) ?? u, this._$Em = null;
    }
  }
  requestUpdate(t, e, s, i = !1, r) {
    var o;
    if (t !== void 0) {
      const a = this.constructor;
      if (i === !1 && (r = this[t]), s ?? (s = a.getPropertyOptions(t)), !((s.hasChanged ?? Et)(r, e) || s.useDefault && s.reflect && r === ((o = this._$Ej) == null ? void 0 : o.get(t)) && !this.hasAttribute(a._$Eu(t, s)))) return;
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
        const { wrapped: a } = o, l = this[r];
        a !== !0 || this._$AL.has(r) || l === void 0 || this.C(r, void 0, o, l);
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
S.elementStyles = [], S.shadowRootOptions = { mode: "open" }, S[M("elementProperties")] = /* @__PURE__ */ new Map(), S[M("finalized")] = /* @__PURE__ */ new Map(), X == null || X({ ReactiveElement: S }), (v.reactiveElementVersions ?? (v.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const R = globalThis, mt = (n) => n, j = R.trustedTypes, _t = j ? j.createPolicy("lit-html", { createHTML: (n) => n }) : void 0, St = "$lit$", b = `lit$${Math.random().toFixed(9).slice(2)}$`, Ct = "?" + b, qt = `<${Ct}>`, k = document, U = () => k.createComment(""), I = (n) => n === null || typeof n != "object" && typeof n != "function", at = Array.isArray, Bt = (n) => at(n) || typeof (n == null ? void 0 : n[Symbol.iterator]) == "function", Y = `[ 	
\f\r]`, z = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, gt = /-->/g, ft = />/g, y = RegExp(`>|${Y}(?:([^\\s"'>=/]+)(${Y}*=${Y}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), bt = /'/g, vt = /"/g, Tt = /^(?:script|style|textarea|title)$/i, Wt = (n) => (t, ...e) => ({ _$litType$: n, strings: t, values: e }), d = Wt(1), E = Symbol.for("lit-noChange"), m = Symbol.for("lit-nothing"), $t = /* @__PURE__ */ new WeakMap(), x = k.createTreeWalker(k, 129);
function Pt(n, t) {
  if (!at(n) || !n.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return _t !== void 0 ? _t.createHTML(t) : t;
}
const Vt = (n, t) => {
  const e = n.length - 1, s = [];
  let i, r = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = z;
  for (let a = 0; a < e; a++) {
    const l = n[a];
    let u, p, h = -1, _ = 0;
    for (; _ < l.length && (o.lastIndex = _, p = o.exec(l), p !== null); ) _ = o.lastIndex, o === z ? p[1] === "!--" ? o = gt : p[1] !== void 0 ? o = ft : p[2] !== void 0 ? (Tt.test(p[2]) && (i = RegExp("</" + p[2], "g")), o = y) : p[3] !== void 0 && (o = y) : o === y ? p[0] === ">" ? (o = i ?? z, h = -1) : p[1] === void 0 ? h = -2 : (h = o.lastIndex - p[2].length, u = p[1], o = p[3] === void 0 ? y : p[3] === '"' ? vt : bt) : o === vt || o === bt ? o = y : o === gt || o === ft ? o = z : (o = y, i = void 0);
    const g = o === y && n[a + 1].startsWith("/>") ? " " : "";
    r += o === z ? l + qt : h >= 0 ? (s.push(u), l.slice(0, h) + St + l.slice(h) + b + g) : l + b + (h === -2 ? a : g);
  }
  return [Pt(n, r + (n[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), s];
};
class O {
  constructor({ strings: t, _$litType$: e }, s) {
    let i;
    this.parts = [];
    let r = 0, o = 0;
    const a = t.length - 1, l = this.parts, [u, p] = Vt(t, e);
    if (this.el = O.createElement(u, s), x.currentNode = this.el.content, e === 2 || e === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (i = x.nextNode()) !== null && l.length < a; ) {
      if (i.nodeType === 1) {
        if (i.hasAttributes()) for (const h of i.getAttributeNames()) if (h.endsWith(St)) {
          const _ = p[o++], g = i.getAttribute(h).split(b), f = /([.?@])?(.*)/.exec(_);
          l.push({ type: 1, index: r, name: f[2], strings: g, ctor: f[1] === "." ? Zt : f[1] === "?" ? Xt : f[1] === "@" ? Yt : V }), i.removeAttribute(h);
        } else h.startsWith(b) && (l.push({ type: 6, index: r }), i.removeAttribute(h));
        if (Tt.test(i.tagName)) {
          const h = i.textContent.split(b), _ = h.length - 1;
          if (_ > 0) {
            i.textContent = j ? j.emptyScript : "";
            for (let g = 0; g < _; g++) i.append(h[g], U()), x.nextNode(), l.push({ type: 2, index: ++r });
            i.append(h[_], U());
          }
        }
      } else if (i.nodeType === 8) if (i.data === Ct) l.push({ type: 2, index: r });
      else {
        let h = -1;
        for (; (h = i.data.indexOf(b, h + 1)) !== -1; ) l.push({ type: 7, index: r }), h += b.length - 1;
      }
      r++;
    }
  }
  static createElement(t, e) {
    const s = k.createElement("template");
    return s.innerHTML = t, s;
  }
}
function C(n, t, e = n, s) {
  var o, a;
  if (t === E) return t;
  let i = s !== void 0 ? (o = e._$Co) == null ? void 0 : o[s] : e._$Cl;
  const r = I(t) ? void 0 : t._$litDirective$;
  return (i == null ? void 0 : i.constructor) !== r && ((a = i == null ? void 0 : i._$AO) == null || a.call(i, !1), r === void 0 ? i = void 0 : (i = new r(n), i._$AT(n, e, s)), s !== void 0 ? (e._$Co ?? (e._$Co = []))[s] = i : e._$Cl = i), i !== void 0 && (t = C(n, i._$AS(n, t.values), i, s)), t;
}
class Kt {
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
    const { el: { content: e }, parts: s } = this._$AD, i = ((t == null ? void 0 : t.creationScope) ?? k).importNode(e, !0);
    x.currentNode = i;
    let r = x.nextNode(), o = 0, a = 0, l = s[0];
    for (; l !== void 0; ) {
      if (o === l.index) {
        let u;
        l.type === 2 ? u = new H(r, r.nextSibling, this, t) : l.type === 1 ? u = new l.ctor(r, l.name, l.strings, this, t) : l.type === 6 && (u = new Gt(r, this, t)), this._$AV.push(u), l = s[++a];
      }
      o !== (l == null ? void 0 : l.index) && (r = x.nextNode(), o++);
    }
    return x.currentNode = k, i;
  }
  p(t) {
    let e = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(t, s, e), e += s.strings.length - 2) : s._$AI(t[e])), e++;
  }
}
class H {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, e, s, i) {
    this.type = 2, this._$AH = m, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = s, this.options = i, this._$Cv = (i == null ? void 0 : i.isConnected) ?? !0;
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
    t = C(this, t, e), I(t) ? t === m || t == null || t === "" ? (this._$AH !== m && this._$AR(), this._$AH = m) : t !== this._$AH && t !== E && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Bt(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== m && I(this._$AH) ? this._$AA.nextSibling.data = t : this.T(k.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var r;
    const { values: e, _$litType$: s } = t, i = typeof s == "number" ? this._$AC(t) : (s.el === void 0 && (s.el = O.createElement(Pt(s.h, s.h[0]), this.options)), s);
    if (((r = this._$AH) == null ? void 0 : r._$AD) === i) this._$AH.p(e);
    else {
      const o = new Kt(i, this), a = o.u(this.options);
      o.p(e), this.T(a), this._$AH = o;
    }
  }
  _$AC(t) {
    let e = $t.get(t.strings);
    return e === void 0 && $t.set(t.strings, e = new O(t)), e;
  }
  k(t) {
    at(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let s, i = 0;
    for (const r of t) i === e.length ? e.push(s = new H(this.O(U()), this.O(U()), this, this.options)) : s = e[i], s._$AI(r), i++;
    i < e.length && (this._$AR(s && s._$AB.nextSibling, i), e.length = i);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    var s;
    for ((s = this._$AP) == null ? void 0 : s.call(this, !1, !0, e); t !== this._$AB; ) {
      const i = mt(t).nextSibling;
      mt(t).remove(), t = i;
    }
  }
  setConnected(t) {
    var e;
    this._$AM === void 0 && (this._$Cv = t, (e = this._$AP) == null || e.call(this, t));
  }
}
class V {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, s, i, r) {
    this.type = 1, this._$AH = m, this._$AN = void 0, this.element = t, this.name = e, this._$AM = i, this.options = r, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = m;
  }
  _$AI(t, e = this, s, i) {
    const r = this.strings;
    let o = !1;
    if (r === void 0) t = C(this, t, e, 0), o = !I(t) || t !== this._$AH && t !== E, o && (this._$AH = t);
    else {
      const a = t;
      let l, u;
      for (t = r[0], l = 0; l < r.length - 1; l++) u = C(this, a[s + l], e, l), u === E && (u = this._$AH[l]), o || (o = !I(u) || u !== this._$AH[l]), u === m ? t = m : t !== m && (t += (u ?? "") + r[l + 1]), this._$AH[l] = u;
    }
    o && !i && this.j(t);
  }
  j(t) {
    t === m ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class Zt extends V {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === m ? void 0 : t;
  }
}
class Xt extends V {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== m);
  }
}
class Yt extends V {
  constructor(t, e, s, i, r) {
    super(t, e, s, i, r), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = C(this, t, e, 0) ?? m) === E) return;
    const s = this._$AH, i = t === m && s !== m || t.capture !== s.capture || t.once !== s.once || t.passive !== s.passive, r = t !== m && (s === m || i);
    i && this.element.removeEventListener(this.name, this, s), r && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var e;
    typeof this._$AH == "function" ? this._$AH.call(((e = this.options) == null ? void 0 : e.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Gt {
  constructor(t, e, s) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    C(this, t);
  }
}
const G = R.litHtmlPolyfillSupport;
G == null || G(O, H), (R.litHtmlVersions ?? (R.litHtmlVersions = [])).push("3.3.3");
const Jt = (n, t, e) => {
  const s = (e == null ? void 0 : e.renderBefore) ?? t;
  let i = s._$litPart$;
  if (i === void 0) {
    const r = (e == null ? void 0 : e.renderBefore) ?? null;
    s._$litPart$ = i = new H(t.insertBefore(U(), r), r, void 0, e ?? {});
  }
  return i._$AI(n), i;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const w = globalThis;
let $ = class extends S {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Jt(e, this.renderRoot, this.renderOptions);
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
    return E;
  }
};
var At;
$._$litElement$ = !0, $.finalized = !0, (At = w.litElementHydrateSupport) == null || At.call(w, { LitElement: $ });
const J = w.litElementPolyfillSupport;
J == null || J({ LitElement: $ });
(w.litElementVersions ?? (w.litElementVersions = [])).push("4.2.2");
const yt = "nachschub";
class Q extends Error {
  constructor() {
    super("not connected"), this.name = "NotConnectedError";
  }
}
class xt {
  constructor(t, e) {
    this.hass = t, this.geraet = e;
  }
  get connected() {
    return this.hass.connected !== !1;
  }
  quelle() {
    return this.geraet ? { quelle: this.geraet } : {};
  }
  async call(t, e) {
    if (!this.connected) throw new Q();
    return this.hass.callService(yt, t, e);
  }
  async callResponse(t, e) {
    if (!this.connected) throw new Q();
    return (await this.hass.callWS({
      type: "call_service",
      domain: yt,
      service: t,
      service_data: e,
      return_response: !0
    })).response;
  }
  subscribe(t) {
    return this.hass.connection.subscribeMessage(t, {
      type: "nachschub/subscribe"
    });
  }
  consume(t, e) {
    return this.call("consume", {
      item_id: t,
      ...e !== void 0 ? { menge: e } : {},
      ...this.quelle()
    });
  }
  restock(t, e) {
    return this.call("restock", {
      item_id: t,
      ...e !== void 0 ? { menge: e } : {},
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
  async updateItem(t, e) {
    return (await this.callResponse("update_item", {
      item_id: t,
      ...e
    })).item;
  }
  finishShopping() {
    return this.call("finish_shopping", {});
  }
}
const lt = class lt extends $ {
  constructor() {
    super(), this._config = {}, this._subscribing = !1, this._wasConnected = !1, this._error = "", this._connected = !0;
  }
  setConfig(t) {
    this._config = t ?? {}, this.api && (this.api = new xt(this.api.hass, this._config.geraet));
  }
  getCardSize() {
    return 6;
  }
  set hass(t) {
    this.api ? this.api.hass = t : this.api = new xt(t, this._config.geraet);
    const e = this.api.connected;
    this._connected = e, e && (!this._unsub || !this._wasConnected) && this._subscribe(), this._wasConnected = e;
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
          this._snap = e, this.onSnapshot(e);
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
    if (t instanceof Q) return;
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
lt.properties = {
  _snap: { state: !0 },
  _error: { state: !0 },
  _connected: { state: !0 }
};
let T = lt;
const Ft = {
  undo: "Rückgängig",
  counted: "gezählt",
  missing_n: "{n} fehlen",
  nothing_missing: "Nichts fehlt",
  all_groups: "Alle",
  recent: "Zuletzt",
  disconnected: "Keine Verbindung zu Home Assistant. Tipps werden nicht angenommen.",
  action_failed: "Aktion fehlgeschlagen",
  to_buy: "Fehlt",
  in_basket: "Im Korb",
  finish_shopping: "Einkauf beenden",
  add_item: "Artikel anlegen",
  scan_item: "Artikel scannen",
  all_items: "Alle Artikel",
  set_stock: "Bestand setzen",
  consume_many: "Mehrere entnommen",
  target: "Sollmenge",
  threshold: "Schwellwert",
  group: "Gruppe",
  name_symbol: "Name / Symbol",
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
  shopping: "Einkaufen",
  have_target: "da {b} · Soll {s}"
}, wt = {
  undo: "Undo",
  counted: "counted",
  missing_n: "{n} missing",
  nothing_missing: "Nothing missing",
  all_groups: "All",
  recent: "Recent",
  disconnected: "No connection to Home Assistant. Taps are not accepted.",
  action_failed: "Action failed",
  to_buy: "Missing",
  in_basket: "In basket",
  finish_shopping: "Finish shopping",
  add_item: "Add item",
  scan_item: "Scan item",
  all_items: "All items",
  set_stock: "Set stock",
  consume_many: "Took several",
  target: "Target quantity",
  threshold: "Threshold",
  group: "Group",
  name_symbol: "Name / symbol",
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
  shopping: "Shopping",
  have_target: "have {b} · target {s}"
};
function c(n, t = "en", e = {}) {
  let i = (t.startsWith("de") ? Ft : wt)[n] ?? wt[n] ?? n;
  for (const [r, o] of Object.entries(e)) i = i.replace(`{${r}}`, String(o));
  return i;
}
const K = A`
  :host {
    display: block;
    font-family: Inter, system-ui, sans-serif;
    color: #1a1f1c;
    --n-green: #1f8a4c;
    --n-dark: #14532d;
    --n-red: #b42318;
    --n-red-bg: #fee4e2;
    --n-border: #e3e8e4;
    --n-bg: #f3f5f2;
  }
  button {
    font-family: inherit;
    cursor: pointer;
  }
  .banner {
    background: var(--n-red-bg);
    color: var(--n-red);
    padding: 10px 16px;
    border-radius: 12px;
    font-weight: 600;
    margin: 8px 0;
  }
  .error {
    background: #fff4e5;
    color: #8a4b00;
    padding: 8px 14px;
    border-radius: 12px;
    margin: 8px 0;
  }
  .chip {
    border: 1px solid #c9d1cc;
    border-radius: 20px;
    height: 40px;
    padding: 0 18px;
    background: #fff;
    color: #1a1f1c;
    font-size: 15px;
    font-weight: 600;
  }
  .chip.active {
    background: #1a1f1c;
    color: #fff;
    border-color: #1a1f1c;
  }
  .undo-bar {
    position: sticky;
    bottom: 8px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    background: #1a1f1c;
    color: #fff;
    border-radius: 14px;
    padding: 12px 16px;
    font-size: 16px;
    font-weight: 600;
  }
  .undo-bar button {
    background: #f2c12e;
    color: #1a1f1c;
    border: 0;
    border-radius: 10px;
    padding: 10px 18px;
    font-weight: 700;
    font-size: 16px;
  }
`, Qt = [
  "set_stock",
  "consume_many",
  "target",
  "threshold",
  "group",
  "name_symbol"
], D = class D extends $ {
  constructor() {
    super(), this._mode = "", this._v1 = "", this._v2 = "", this._busy = !1, this._err = "", this.groups = [];
  }
  _close() {
    this.dispatchEvent(new CustomEvent("close", { bubbles: !0, composed: !0 }));
  }
  _open(t) {
    const e = this.item;
    this._mode = t, this._err = "", this._v1 = {
      set_stock: String(e.bestand),
      consume_many: "2",
      target: String(e.soll),
      threshold: String(e.schwelle),
      group: e.gruppe ?? "",
      name_symbol: e.name
    }[t], this._v2 = e.symbol;
  }
  _num() {
    return /^-?\d+$/.test(this._v1.trim()) ? Number(this._v1.trim()) : null;
  }
  _valid() {
    const t = this._num();
    switch (this._mode) {
      case "set_stock":
      case "threshold":
        return t !== null && t >= 0;
      case "consume_many":
      case "target":
        return t !== null && t >= 1;
      case "name_symbol":
        return this._v1.trim() !== "";
      case "group":
        return !0;
      default:
        return !1;
    }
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
  async _save() {
    if (!this._valid() || this._busy) return;
    const t = this.item.id, e = this._num(), s = {
      set_stock: () => this.api.setStock(t, e),
      consume_many: () => this.api.consume(t, e),
      target: () => this.api.updateItem(t, { soll: e }),
      threshold: () => this.api.updateItem(t, { schwelle: e }),
      group: () => this.api.updateItem(t, { gruppe: this._v1.trim() }),
      name_symbol: () => this.api.updateItem(t, { name: this._v1.trim(), symbol: this._v2.trim() || this.item.symbol })
    };
    await this._guard(s[this._mode]) && this._close();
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
  _editor() {
    const t = this.lang, e = this._mode, s = e !== "group" && e !== "name_symbol";
    return d`<div class="editor">
      <h3>${c(e, t)}</h3>
      ${e === "name_symbol" ? d`<input data-field="name" .value=${this._v1}
              placeholder=${c("name", t)}
              @input=${(i) => this._v1 = i.target.value} />
            <input data-field="symbol" .value=${this._v2}
              placeholder=${c("symbol", t)}
              @input=${(i) => this._v2 = i.target.value} />` : d`<input .value=${this._v1}
              inputmode=${s ? "numeric" : "text"}
              list=${e === "group" ? "groups" : ""}
              @input=${(i) => this._v1 = i.target.value} />`}
      ${e === "group" ? d`<datalist id="groups">${this.groups.map((i) => d`<option value=${i}></option>`)}</datalist>` : ""}
      <div class="err">${this._err}</div>
      <div class="buttons">
        <button data-cancel @click=${() => this._close()}>${c("cancel", t)}</button>
        <button data-save class="primary" ?disabled=${!this._valid() || this._busy}
          @click=${() => this._save()}>${c("save", t)}</button>
      </div>
    </div>`;
  }
  render() {
    const t = this.lang;
    return d`<div class="backdrop" @click=${(e) => e.target === e.currentTarget && this._close()}>
      <div class="sheet">
        <div class="title">${this.item.symbol} ${this.item.name}</div>
        ${this._mode ? this._editor() : d`<div class="entries">
              ${Qt.map(
      (e) => d`<button data-action=${e} @click=${() => this._open(e)}>${c(e, t)}</button>`
    )}
              <button data-action="pause" @click=${() => this._setStatus("pausiert")}>${c("pause", t)}</button>
              <button data-action="archive" class="danger" @click=${() => this._setStatus("archiviert")}>${c("archive", t)}</button>
              <button data-cancel @click=${() => this._close()}>${c("cancel", t)}</button>
            </div>`}
      </div>
    </div>`;
  }
};
D.properties = {
  item: { attribute: !1 },
  api: { attribute: !1 },
  groups: { attribute: !1 },
  lang: {},
  _mode: { state: !0 },
  _v1: { state: !0 },
  _v2: { state: !0 },
  _busy: { state: !0 },
  _err: { state: !0 }
}, D.styles = [
  K,
  A`
      .backdrop {
        position: fixed;
        inset: 0;
        background: #0008;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 100;
      }
      .sheet {
        background: #fff;
        border-radius: 18px;
        padding: 18px;
        min-width: 280px;
        max-width: 92vw;
      }
      .title {
        font-size: 20px;
        font-weight: 700;
        margin-bottom: 12px;
      }
      .entries {
        display: grid;
        gap: 8px;
      }
      button {
        border: 1px solid #c9d1cc;
        background: #fff;
        border-radius: 12px;
        padding: 14px;
        font-size: 16px;
        text-align: left;
      }
      button.primary {
        background: var(--n-green);
        color: #fff;
        border-color: var(--n-green);
        text-align: center;
      }
      button[disabled] {
        opacity: 0.4;
      }
      button.danger {
        color: var(--n-red);
      }
      input {
        width: 100%;
        box-sizing: border-box;
        font-size: 20px;
        padding: 12px;
        border: 1px solid #c9d1cc;
        border-radius: 10px;
        margin-bottom: 8px;
      }
      .buttons {
        display: flex;
        gap: 8px;
        justify-content: flex-end;
      }
      .err {
        color: var(--n-red);
        min-height: 1em;
      }
    `
];
let tt = D;
customElements.define("nachschub-item-menu", tt);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const te = { ATTRIBUTE: 1 }, ee = (n) => (...t) => ({ _$litDirective$: n, values: t });
let se = class {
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
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const zt = "important", ie = " !" + zt, ne = ee(class extends se {
  constructor(n) {
    var t;
    if (super(n), n.type !== te.ATTRIBUTE || n.name !== "style" || ((t = n.strings) == null ? void 0 : t.length) > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
  }
  render(n) {
    return Object.keys(n).reduce((t, e) => {
      const s = n[e];
      return s == null ? t : t + `${e = e.includes("-") ? e : e.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${s};`;
    }, "");
  }
  update(n, [t]) {
    const { style: e } = n.element;
    if (this.ft === void 0) return this.ft = new Set(Object.keys(t)), this.render(t);
    for (const s of this.ft) t[s] == null && (this.ft.delete(s), s.includes("-") ? e.removeProperty(s) : e[s] = null);
    for (const s in t) {
      const i = t[s];
      if (i != null) {
        this.ft.add(s);
        const r = typeof i == "string" && i.endsWith(ie);
        s.includes("-") || r ? e.setProperty(s, r ? i.slice(0, -11) : i, r ? zt : "") : e[s] = i;
      }
    }
    return E;
  }
});
function Mt(n, t, e, { ms: s = 600, moveTolerancePx: i = 10 } = {}) {
  let r, o = !1, a = !1, l = 0, u = 0;
  const p = () => {
    r !== void 0 && clearTimeout(r), r = void 0;
  }, h = (Z) => {
    const P = Z;
    o = !0, a = !1, l = P.clientX, u = P.clientY, p(), r = setTimeout(() => {
      o && (a = !0, e());
    }, s);
  }, _ = (Z) => {
    if (!o) return;
    const P = Z;
    Math.hypot(P.clientX - l, P.clientY - u) > i && (o = !1, p());
  }, g = () => {
    o && (o = !1, p(), a || t());
  }, f = () => {
    o = !1, p();
  };
  return n.addEventListener("pointerdown", h), n.addEventListener("pointermove", _), n.addEventListener("pointerup", g), n.addEventListener("pointercancel", f), n.addEventListener("pointerleave", f), () => {
    f(), n.removeEventListener("pointerdown", h), n.removeEventListener("pointermove", _), n.removeEventListener("pointerup", g), n.removeEventListener("pointercancel", f), n.removeEventListener("pointerleave", f);
  };
}
const re = (n) => n.bestand <= n.schwelle, oe = (n) => Math.max(0, Math.min(1, n.bestand / Math.max(1, n.soll))), ae = (n) => n.filter((t) => t.status === "aktiv");
function L(n) {
  return [
    ...new Set(n.map((t) => t.gruppe).filter((t) => !!t))
  ].sort((t, e) => t.localeCompare(e));
}
const ct = class ct extends $ {
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.detach = Mt(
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
    const t = this.item, e = re(t);
    return d`
      <div class="tile ${e ? "empty" : "ok"} ${this.pulse ? "pulse" : ""}"
        role="button" aria-label="${t.name}, ${t.bestand} / ${t.soll}">
        <div class="symbol">${t.symbol}</div>
        <div class="name">${t.name}</div>
        <div class="count">${t.bestand} / ${t.soll}</div>
        <div class="bar"><div style=${ne({ width: `${oe(t) * 100}%` })}></div></div>
        ${this.counted ? d`<div class="counted">${c("counted", this.lang)}</div>` : ""}
      </div>
    `;
  }
};
ct.properties = {
  item: { attribute: !1 },
  counted: { type: Boolean },
  pulse: { type: Boolean },
  lang: {}
};
let et = ct;
customElements.define("nachschub-tile", et);
const le = A`
  nachschub-tile {
    display: block;
    min-height: 0;
    touch-action: manipulation;
    user-select: none;
    -webkit-user-select: none;
  }
  .tile {
    position: relative;
    box-sizing: border-box;
    height: 100%;
    border: 1.5px solid var(--n-border);
    background: #fff;
    border-radius: 18px;
    padding: 10px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    overflow: hidden;
  }
  .tile.empty {
    border-color: #f1b5af;
    background: #fff7f6;
  }
  .tile .symbol {
    font-size: clamp(24px, 4cqw, 44px);
    line-height: 1;
  }
  .tile .name {
    font-weight: 700;
    font-size: 15px;
    text-align: center;
  }
  .tile .count {
    font-size: 14px;
    color: #4b5650;
  }
  .tile.empty .count {
    color: var(--n-red);
    font-weight: 700;
  }
  .tile .bar {
    width: 80%;
    height: 6px;
    border-radius: 3px;
    background: #e3e8e4;
  }
  .tile .bar div {
    height: 100%;
    border-radius: 3px;
    background: var(--n-green);
  }
  .tile.empty .bar div {
    background: var(--n-red);
  }
  .tile .counted {
    position: absolute;
    top: 6px;
    right: 8px;
    font-size: 12px;
    font-weight: 700;
    color: var(--n-dark);
    background: #e8f3ec;
    border-radius: 8px;
    padding: 2px 8px;
  }
  .tile.pulse {
    animation: n-pulse 0.4s ease-out;
  }
  @keyframes n-pulse {
    0% {
      transform: scale(1);
    }
    40% {
      transform: scale(0.94);
      box-shadow: 0 0 0 4px #1f8a4c55;
    }
    100% {
      transform: scale(1);
    }
  }
`;
class ce {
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
const de = 104, q = class q extends T {
  constructor() {
    super(), this._lock = new ce(1500), this._rows = 1, this._group = "", this._counted = /* @__PURE__ */ new Set(), this._pulse = /* @__PURE__ */ new Set();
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
  async _tap(t) {
    var s, i;
    if (!this._connected || !this._lock.tryAcquire(t.id)) return;
    this._flag("_counted", t.id, 1500), this._flag("_pulse", t.id, 400), this._pending = { itemId: t.id, lastId: (i = (s = this._snap) == null ? void 0 : s.recent[0]) == null ? void 0 : i.id }, await this.run(() => this.api.consume(t.id)) || (this._pending = void 0);
  }
  _undo(t) {
    return this._bar = void 0, this.run(() => this.api.undo(t));
  }
  _statusChanged(t) {
    const { itemId: e, name: s, previous: i } = t.detail;
    this._showBar(`${s}`, () => this.api.updateItem(e, { status: i }));
  }
  _barRun() {
    const t = this._bar;
    this._bar = void 0, t && this.run(t.run);
  }
  _time(t) {
    return new Date(t).toLocaleTimeString(this.lang, {
      hour: "2-digit",
      minute: "2-digit"
    });
  }
  updated() {
    const t = this.renderRoot.querySelector(".grid");
    t && (t.style.setProperty("--rows", String(this._rows)), this._config.spalten && t.style.setProperty("--cols", String(this._config.spalten)));
  }
  render() {
    const t = this.lang, e = this._snap, s = e ? ae(e.items) : [], i = this._group ? s.filter((a) => a.gruppe === this._group) : s, r = this._config.spalten;
    this._rows = Math.max(1, Math.ceil(i.length / (r ?? 6)));
    const o = e ? e.missing.length : 0;
    return d`<div class="root">
      <div class="head">
        <h1>Vorrat</h1>
        <div class="chips">
          ${L(s).length ? ["", ...L(s)].map(
      (a) => d`<button class="chip ${this._group === a ? "active" : ""}"
                  @click=${() => this._group = a}>${a === "" ? c("all_groups", t) : a}</button>`
    ) : ""}
        </div>
        <div class="missing" ?data-some=${o > 0}>
          ${o ? c("missing_n", t, { n: o }) : c("nothing_missing", t)}
        </div>
      </div>
      ${this._connected ? "" : d`<div class="banner">${c("disconnected", t)}</div>`}
      ${this._error ? d`<div class="error">${c("action_failed", t)}: ${this._error}</div>` : ""}
      <div class="grid">
        ${i.map(
      (a) => d`<nachschub-tile data-id=${a.id} .item=${a} .lang=${t}
            .counted=${this._counted.has(a.id)} .pulse=${this._pulse.has(a.id)}
            @tile-tap=${() => this._tap(a)}
            @tile-long=${() => this._menuItem = a}></nachschub-tile>`
    )}
      </div>
      ${this._bar ? d`<div class="undo-bar"><span>${this._bar.text}</span>
            <button @click=${() => this._barRun()}>${c("undo", t)}</button></div>` : ""}
      ${e && e.recent.length ? d`<div class="history"><h2>${c("recent", t)}</h2><ul>
            ${e.recent.slice(0, 5).map(
      (a) => d`<li><span>${this._time(a.zeit)} · ${a.item_name} ·
                ${a.vorher}→${a.nachher} · ${a.quelle}</span>
                ${a.rueckgaengig || a.art === "undo" ? "" : d`<button @click=${() => this._undo(a.id)}>${c("undo", t)}</button>`}</li>`
    )}</ul></div>` : ""}
      ${this._menuItem ? d`<nachschub-item-menu .item=${this._menuItem} .api=${this.api}
            .groups=${L(s)} .lang=${t}
            @status-changed=${(a) => this._statusChanged(a)}
            @close=${() => this._menuItem = void 0}></nachschub-item-menu>` : ""}
    </div>`;
  }
};
q.properties = {
  ...T.properties,
  _group: { state: !0 },
  _counted: { state: !0 },
  _pulse: { state: !0 },
  _bar: { state: !0 },
  _menuItem: { state: !0 }
}, q.styles = [
  K,
  le,
  A`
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
        display: flex;
        align-items: center;
        gap: 16px;
        flex-wrap: wrap;
      }
      h1 {
        margin: 0;
        font-size: 28px;
      }
      h2 {
        font-size: 16px;
        margin: 12px 0 4px;
      }
      .chips {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }
      .missing {
        margin-left: auto;
        border-radius: 20px;
        height: 40px;
        padding: 0 16px;
        display: flex;
        align-items: center;
        font-weight: 700;
        background: #e8f3ec;
        color: var(--n-dark);
      }
      .missing[data-some] {
        background: var(--n-red-bg);
        color: var(--n-red);
      }
      .grid {
        --cols: 6;
        flex: 1;
        min-height: 0;
        display: grid;
        gap: 14px;
        margin-top: 10px;
        grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
        grid-template-rows: repeat(var(--rows), minmax(${A`${de}px`}, 1fr));
        overflow: auto;
      }
      @container (max-width: 900px) {
        .grid {
          --cols: 4;
        }
      }
      @container (max-width: 520px) {
        .grid {
          --cols: 2;
        }
      }
      .history ul {
        list-style: none;
        margin: 0;
        padding: 0;
      }
      .history li {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 4px 0;
        font-size: 14px;
      }
      .history button {
        border: 1px solid #c9d1cc;
        background: #fff;
        border-radius: 8px;
        padding: 6px 12px;
      }
    `
];
let st = q;
customElements.define("nachschub-vorrat-card", st);
const B = class B extends $ {
  constructor() {
    super(), this.groups = [], this._name = "", this._symbol = "📦", this._gruppe = "", this._soll = "1", this._err = "", this._busy = !1;
  }
  willUpdate(t) {
    var e;
    t.has("prefill") && ((e = this.prefill) != null && e.name) && !this._name && (this._name = this.prefill.name);
  }
  _valid() {
    return this._name.trim() !== "" && /^\d+$/.test(this._soll.trim()) && Number(this._soll) >= 1;
  }
  _close() {
    this.dispatchEvent(new CustomEvent("close", { bubbles: !0, composed: !0 }));
  }
  async _save() {
    var t;
    if (!(!this._valid() || this._busy)) {
      this._busy = !0;
      try {
        const e = await this.api.addItem({
          name: this._name.trim(),
          symbol: this._symbol.trim() || "📦",
          ...this._gruppe.trim() ? { gruppe: this._gruppe.trim() } : {},
          soll: Number(this._soll),
          ...(t = this.prefill) != null && t.ean ? { ean: this.prefill.ean } : {}
        });
        this.dispatchEvent(new CustomEvent("saved", { bubbles: !0, composed: !0, detail: e })), this._close();
      } catch (e) {
        this._err = e instanceof Error ? e.message : String(e);
      } finally {
        this._busy = !1;
      }
    }
  }
  _bind(t) {
    return (e) => this[t] = e.target.value;
  }
  render() {
    const t = this.lang;
    return d`<div class="form">
      <h2>${c("add_item", t)}</h2>
      <div class="hint">${this.hint ?? ""}</div>
      <label>${c("name", t)}
        <input data-field="name" .value=${this._name} @input=${this._bind("_name")} /></label>
      <label>${c("symbol", t)}
        <input data-field="symbol" .value=${this._symbol} @input=${this._bind("_symbol")} /></label>
      <label>${c("group", t)}
        <input data-field="gruppe" list="groups" .value=${this._gruppe} @input=${this._bind("_gruppe")} /></label>
      <datalist id="groups">${(this.groups ?? []).map((e) => d`<option value=${e}></option>`)}</datalist>
      <label>${c("target", t)}
        <input data-field="soll" inputmode="numeric" .value=${this._soll} @input=${this._bind("_soll")} /></label>
      <div class="err">${this._err}</div>
      <div class="buttons">
        <button data-cancel @click=${() => this._close()}>${c("cancel", t)}</button>
        <button data-save class="primary" ?disabled=${!this._valid() || this._busy}
          @click=${() => this._save()}>${c("save", t)}</button>
      </div>
    </div>`;
  }
};
B.properties = {
  api: { attribute: !1 },
  groups: { attribute: !1 },
  lang: {},
  prefill: { attribute: !1 },
  hint: {},
  _name: { state: !0 },
  _symbol: { state: !0 },
  _gruppe: { state: !0 },
  _soll: { state: !0 },
  _err: { state: !0 },
  _busy: { state: !0 }
}, B.styles = [
  K,
  A`
      .form {
        background: #fff;
        border-radius: 16px;
        padding: 16px;
        display: grid;
        gap: 8px;
      }
      h2 {
        margin: 0;
      }
      label {
        display: grid;
        gap: 4px;
        font-size: 13px;
        font-weight: 600;
        color: #3f4a45;
      }
      input {
        font-size: 18px;
        padding: 10px;
        border: 1px solid #c9d1cc;
        border-radius: 10px;
      }
      .hint {
        color: #3f4a45;
        font-size: 13px;
      }
      .err {
        color: var(--n-red);
      }
      .buttons {
        display: flex;
        gap: 8px;
        justify-content: flex-end;
      }
      button {
        border: 1px solid #c9d1cc;
        background: #fff;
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
    `
];
let it = B;
customElements.define("nachschub-artikel-form", it);
class he extends HTMLElement {
  connectedCallback() {
    this.detach = Mt(
      this,
      () => this.dispatchEvent(new CustomEvent("press-tap", { bubbles: !0 })),
      () => this.dispatchEvent(new CustomEvent("press-long", { bubbles: !0 }))
    );
  }
  disconnectedCallback() {
    var t;
    (t = this.detach) == null || t.call(this);
  }
}
customElements.define("nachschub-press", he);
const W = class W extends T {
  constructor() {
    super(), this._view = "list", this._menu = !1;
  }
  static getStubConfig() {
    return {};
  }
  _byId(t) {
    var e;
    return (e = this._snap) == null ? void 0 : e.items.find((s) => s.id === t);
  }
  async _check(t) {
    this._connected && await this.run(() => this.api.restock(t.id));
  }
  async _uncheck(t) {
    var s;
    if (!this._connected) return;
    const e = (s = this._snap) == null ? void 0 : s.basket_log[t.id];
    e && await this.run(() => this.api.undo(e));
  }
  _amountValid() {
    var e;
    const t = ((e = this._amount) == null ? void 0 : e.value.trim()) ?? "";
    return /^\d+$/.test(t) && Number(t) >= 1;
  }
  async _saveAmount() {
    const t = this._amount;
    !t || !this._amountValid() || !this._connected || (this._amount = void 0, await this.run(() => this.api.restock(t.item.id, Number(t.value))));
  }
  _row(t, e) {
    const s = this.lang;
    return d`<div class="row ${e}" data-row=${t.id}>
      <div class="sym">${t.symbol}</div>
      <div class="txt">
        <div class="nm">${t.name}</div>
        <div class="sub">${c("have_target", s, { b: t.bestand, s: t.soll })}</div>
      </div>
      ${e === "missing" ? d`<div class="qty">${Math.max(1, t.soll - t.bestand)}</div>` : ""}
      <nachschub-press
        @press-tap=${() => e === "missing" ? this._check(t) : this._uncheck(t)}
        @press-long=${() => e === "missing" && (this._amount = { item: t, value: String(t.soll) })}>
        <button class="check ${e === "basket" ? "done" : ""}" aria-label=${t.name}>
          ${e === "basket" ? "✓" : ""}
        </button>
      </nachschub-press>
    </div>`;
  }
  _allItems() {
    var s;
    const t = this.lang, e = ((s = this._snap) == null ? void 0 : s.items) ?? [];
    return d`<div class="all-items">
      <button data-back @click=${() => this._view = "list"}>←</button>
      ${e.map(
      (i) => d`<div class="row" data-row=${i.id}>
          <div class="sym">${i.symbol}</div>
          <div class="txt"><div class="nm">${i.name}</div>
            <div class="sub">${i.status === "aktiv" ? "" : c(i.status === "pausiert" ? "paused" : "archived", t)}</div></div>
          ${i.status === "aktiv" ? d`<button data-pause @click=${() => this.run(() => this.api.updateItem(i.id, { status: "pausiert" }))}>${c("pause", t)}</button>` : d`<button data-reactivate @click=${() => this.run(() => this.api.updateItem(i.id, { status: "aktiv" }))}>${c("reactivate", t)}</button>`}
        </div>`
    )}
    </div>`;
  }
  render() {
    const t = this.lang, e = this._snap, s = e ? e.missing.map((r) => this._byId(r)).filter((r) => !!r) : [], i = e ? e.basket.map((r) => this._byId(r)).filter((r) => !!r) : [];
    return d`<div class="root">
      <div class="head">
        <h1>${c("shopping", t)}</h1>
        <button class="menu-btn" data-menu @click=${() => this._menu = !this._menu}>⋮</button>
      </div>
      <div class="menu-slot">
        ${this._menu ? d`<div class="menu">
              <button data-menu-action="add_item" @click=${() => {
      this._menu = !1, this._view = "add";
    }}>${c("add_item", t)}</button>
              <button data-menu-action="all_items" @click=${() => {
      this._menu = !1, this._view = "all";
    }}>${c("all_items", t)}</button>
            </div>` : ""}
      </div>
      <div class="notices">
        ${this._connected ? "" : d`<div class="banner">${c("disconnected", t)}</div>`}
        ${this._error ? d`<div class="error">${c("action_failed", t)}: ${this._error}</div>` : ""}
      </div>
      <div class="body">
        ${this._view === "add" ? d`<nachschub-artikel-form .api=${this.api} .lang=${t}
              .groups=${L((e == null ? void 0 : e.items) ?? [])}
              @close=${() => this._view = "list"}></nachschub-artikel-form>` : this._view === "all" ? this._allItems() : d`<div class="lists">
                <div class="section">${c("to_buy", t)} (${s.length})</div>
                <div class="missing-list">${s.map((r) => this._row(r, "missing"))}</div>
                <div class="section">${c("in_basket", t)} (${i.length})</div>
                <div class="basket-list">${i.map((r) => this._row(r, "basket"))}</div>
                <div class="finish-slot">
                  ${i.length ? d`<button data-finish class="finish" ?disabled=${!this._connected}
                        @click=${() => this.run(() => this.api.finishShopping())}>${c("finish_shopping", t)}</button>` : ""}
                </div>
              </div>`}
      </div>
      <div class="amount-slot">
        ${this._amount ? d`<div class="amount">
              <div class="nm">${this._amount.item.symbol} ${this._amount.item.name}</div>
              <input inputmode="numeric" .value=${this._amount.value}
                @input=${(r) => this._amount = { ...this._amount, value: r.target.value }} />
              <div class="buttons">
                <button data-cancel @click=${() => this._amount = void 0}>${c("cancel", t)}</button>
                <button data-save class="primary" ?disabled=${!this._amountValid()} @click=${() => this._saveAmount()}>${c("save", t)}</button>
              </div>
            </div>` : ""}
      </div>
    </div>`;
  }
};
W.properties = {
  ...T.properties,
  _view: { state: !0 },
  _menu: { state: !0 },
  _amount: { state: !0 }
}, W.styles = [
  K,
  A`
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
      .menu-btn {
        width: 44px;
        height: 44px;
        border-radius: 22px;
        border: 1px solid #c9d1cc;
        background: #fff;
        font-size: 22px;
      }
      .menu {
        display: grid;
        gap: 6px;
        background: #fff;
        border: 1px solid var(--n-border);
        border-radius: 12px;
        padding: 8px;
        margin: 6px 0;
      }
      .menu button,
      .all-items button,
      .amount button {
        border: 1px solid #c9d1cc;
        background: #fff;
        border-radius: 10px;
        padding: 10px 14px;
        font-size: 15px;
      }
      .section {
        font-size: 13px;
        font-weight: 700;
        color: #3f4a45;
        margin: 12px 0 6px;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 12px;
        background: #fff;
        border: 1.5px solid var(--n-border);
        border-radius: 16px;
        padding: 10px 12px;
        margin-bottom: 8px;
      }
      .row.basket {
        opacity: 0.75;
      }
      .sym {
        width: 44px;
        height: 44px;
        border-radius: 10px;
        background: #e8f3ec;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 26px;
      }
      .txt {
        flex: 1;
        min-width: 0;
      }
      .nm {
        font-size: 15px;
        font-weight: 600;
      }
      .sub {
        font-size: 12px;
        color: #3f4a45;
      }
      .qty {
        font-size: 15px;
        font-weight: 700;
        width: 28px;
        text-align: center;
      }
      .check {
        width: 44px;
        height: 44px;
        border-radius: 22px;
        border: 2px solid var(--n-green);
        background: #fff;
        font-size: 22px;
        color: #fff;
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
      .finish {
        width: 100%;
        background: var(--n-dark);
        color: #fff;
        border: 0;
        border-radius: 14px;
        padding: 14px;
        font-size: 16px;
        font-weight: 700;
        margin-top: 8px;
      }
      .amount {
        position: sticky;
        bottom: 8px;
        background: #fff;
        border: 1px solid #c9d1cc;
        border-radius: 14px;
        padding: 12px;
        display: grid;
        gap: 8px;
      }
      .amount input {
        font-size: 20px;
        padding: 10px;
        border: 1px solid #c9d1cc;
        border-radius: 10px;
      }
      .amount .buttons {
        display: flex;
        gap: 8px;
        justify-content: flex-end;
      }
      .amount .primary {
        background: var(--n-green);
        color: #fff;
        border-color: var(--n-green);
      }
      .amount [disabled] {
        opacity: 0.4;
      }
    `
];
let nt = W;
customElements.define("nachschub-einkaufen-card", nt);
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
  }
);
