/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const H = globalThis, ot = H.ShadowRoot && (H.ShadyCSS === void 0 || H.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, ct = Symbol(), ut = /* @__PURE__ */ new WeakMap();
let Ct = class {
  constructor(t, e, s) {
    if (this._$cssResult$ = !0, s !== ct) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (ot && t === void 0) {
      const s = e !== void 0 && e.length === 1;
      s && (t = ut.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), s && ut.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const Rt = (n) => new Ct(typeof n == "string" ? n : n + "", void 0, ct), y = (n, ...t) => {
  const e = n.length === 1 ? n[0] : t.reduce((s, i, a) => s + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(i) + n[a + 1], n[0]);
  return new Ct(e, n, ct);
}, Nt = (n, t) => {
  if (ot) n.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const s = document.createElement("style"), i = H.litNonce;
    i !== void 0 && s.setAttribute("nonce", i), s.textContent = e.cssText, n.appendChild(s);
  }
}, pt = ot ? (n) => n : (n) => n instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const s of t.cssRules) e += s.cssText;
  return Rt(e);
})(n) : n;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Lt, defineProperty: Ht, getOwnPropertyDescriptor: jt, getOwnPropertyNames: Bt, getOwnPropertySymbols: Dt, getPrototypeOf: qt } = Object, $ = globalThis, mt = $.trustedTypes, Vt = mt ? mt.emptyScript : "", G = $.reactiveElementPolyfillSupport, M = (n, t) => n, tt = { toAttribute(n, t) {
  switch (t) {
    case Boolean:
      n = n ? Vt : null;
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
} }, Pt = (n, t) => !Lt(n, t), _t = { attribute: !0, type: String, converter: tt, reflect: !1, useDefault: !1, hasChanged: Pt };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), $.litPropertyMetadata ?? ($.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let S = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = _t) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const s = Symbol(), i = this.getPropertyDescriptor(t, s, e);
      i !== void 0 && Ht(this.prototype, t, i);
    }
  }
  static getPropertyDescriptor(t, e, s) {
    const { get: i, set: a } = jt(this.prototype, t) ?? { get() {
      return this[e];
    }, set(r) {
      this[e] = r;
    } };
    return { get: i, set(r) {
      const o = i == null ? void 0 : i.call(this);
      a == null || a.call(this, r), this.requestUpdate(t, o, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? _t;
  }
  static _$Ei() {
    if (this.hasOwnProperty(M("elementProperties"))) return;
    const t = qt(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(M("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(M("properties"))) {
      const e = this.properties, s = [...Bt(e), ...Dt(e)];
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
      for (const i of s) e.unshift(pt(i));
    } else t !== void 0 && e.push(pt(t));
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
    return Nt(t, this.constructor.elementStyles), t;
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
      const r = (((a = s.converter) == null ? void 0 : a.toAttribute) !== void 0 ? s.converter : tt).toAttribute(e, s.type);
      this._$Em = t, r == null ? this.removeAttribute(i) : this.setAttribute(i, r), this._$Em = null;
    }
  }
  _$AK(t, e) {
    var a, r;
    const s = this.constructor, i = s._$Eh.get(t);
    if (i !== void 0 && this._$Em !== i) {
      const o = s.getPropertyOptions(i), l = typeof o.converter == "function" ? { fromAttribute: o.converter } : ((a = o.converter) == null ? void 0 : a.fromAttribute) !== void 0 ? o.converter : tt;
      this._$Em = i;
      const u = l.fromAttribute(e, o.type);
      this[i] = u ?? ((r = this._$Ej) == null ? void 0 : r.get(i)) ?? u, this._$Em = null;
    }
  }
  requestUpdate(t, e, s, i = !1, a) {
    var r;
    if (t !== void 0) {
      const o = this.constructor;
      if (i === !1 && (a = this[t]), s ?? (s = o.getPropertyOptions(t)), !((s.hasChanged ?? Pt)(a, e) || s.useDefault && s.reflect && a === ((r = this._$Ej) == null ? void 0 : r.get(t)) && !this.hasAttribute(o._$Eu(t, s)))) return;
      this.C(t, e, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: s, reflect: i, wrapped: a }, r) {
    s && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t) && (this._$Ej.set(t, r ?? e ?? this[t]), a !== !0 || r !== void 0) || (this._$AL.has(t) || (this.hasUpdated || s || (e = void 0), this._$AL.set(t, e)), i === !0 && this._$Em !== t && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t));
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
        for (const [a, r] of this._$Ep) this[a] = r;
        this._$Ep = void 0;
      }
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [a, r] of i) {
        const { wrapped: o } = r, l = this[a];
        o !== !0 || this._$AL.has(a) || l === void 0 || this.C(a, void 0, r, l);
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
S.elementStyles = [], S.shadowRootOptions = { mode: "open" }, S[M("elementProperties")] = /* @__PURE__ */ new Map(), S[M("finalized")] = /* @__PURE__ */ new Map(), G == null || G({ ReactiveElement: S }), ($.reactiveElementVersions ?? ($.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const O = globalThis, ft = (n) => n, D = O.trustedTypes, bt = D ? D.createPolicy("lit-html", { createHTML: (n) => n }) : void 0, Tt = "$lit$", v = `lit$${Math.random().toFixed(9).slice(2)}$`, zt = "?" + v, Wt = `<${zt}>`, A = document, U = () => A.createComment(""), I = (n) => n === null || typeof n != "object" && typeof n != "function", lt = Array.isArray, Ft = (n) => lt(n) || typeof (n == null ? void 0 : n[Symbol.iterator]) == "function", Y = `[ 	
\f\r]`, z = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, gt = /-->/g, vt = />/g, x = RegExp(`>|${Y}(?:([^\\s"'>=/]+)(${Y}*=${Y}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), $t = /'/g, yt = /"/g, Mt = /^(?:script|style|textarea|title)$/i, Kt = (n) => (t, ...e) => ({ _$litType$: n, strings: t, values: e }), d = Kt(1), E = Symbol.for("lit-noChange"), m = Symbol.for("lit-nothing"), xt = /* @__PURE__ */ new WeakMap(), w = A.createTreeWalker(A, 129);
function Ot(n, t) {
  if (!lt(n) || !n.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return bt !== void 0 ? bt.createHTML(t) : t;
}
const Zt = (n, t) => {
  const e = n.length - 1, s = [];
  let i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", r = z;
  for (let o = 0; o < e; o++) {
    const l = n[o];
    let u, p, h = -1, _ = 0;
    for (; _ < l.length && (r.lastIndex = _, p = r.exec(l), p !== null); ) _ = r.lastIndex, r === z ? p[1] === "!--" ? r = gt : p[1] !== void 0 ? r = vt : p[2] !== void 0 ? (Mt.test(p[2]) && (i = RegExp("</" + p[2], "g")), r = x) : p[3] !== void 0 && (r = x) : r === x ? p[0] === ">" ? (r = i ?? z, h = -1) : p[1] === void 0 ? h = -2 : (h = r.lastIndex - p[2].length, u = p[1], r = p[3] === void 0 ? x : p[3] === '"' ? yt : $t) : r === yt || r === $t ? r = x : r === gt || r === vt ? r = z : (r = x, i = void 0);
    const f = r === x && n[o + 1].startsWith("/>") ? " " : "";
    a += r === z ? l + Wt : h >= 0 ? (s.push(u), l.slice(0, h) + Tt + l.slice(h) + v + f) : l + v + (h === -2 ? o : f);
  }
  return [Ot(n, a + (n[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), s];
};
class R {
  constructor({ strings: t, _$litType$: e }, s) {
    let i;
    this.parts = [];
    let a = 0, r = 0;
    const o = t.length - 1, l = this.parts, [u, p] = Zt(t, e);
    if (this.el = R.createElement(u, s), w.currentNode = this.el.content, e === 2 || e === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (i = w.nextNode()) !== null && l.length < o; ) {
      if (i.nodeType === 1) {
        if (i.hasAttributes()) for (const h of i.getAttributeNames()) if (h.endsWith(Tt)) {
          const _ = p[r++], f = i.getAttribute(h).split(v), b = /([.?@])?(.*)/.exec(_);
          l.push({ type: 1, index: a, name: b[2], strings: f, ctor: b[1] === "." ? Gt : b[1] === "?" ? Yt : b[1] === "@" ? Jt : Z }), i.removeAttribute(h);
        } else h.startsWith(v) && (l.push({ type: 6, index: a }), i.removeAttribute(h));
        if (Mt.test(i.tagName)) {
          const h = i.textContent.split(v), _ = h.length - 1;
          if (_ > 0) {
            i.textContent = D ? D.emptyScript : "";
            for (let f = 0; f < _; f++) i.append(h[f], U()), w.nextNode(), l.push({ type: 2, index: ++a });
            i.append(h[_], U());
          }
        }
      } else if (i.nodeType === 8) if (i.data === zt) l.push({ type: 2, index: a });
      else {
        let h = -1;
        for (; (h = i.data.indexOf(v, h + 1)) !== -1; ) l.push({ type: 7, index: a }), h += v.length - 1;
      }
      a++;
    }
  }
  static createElement(t, e) {
    const s = A.createElement("template");
    return s.innerHTML = t, s;
  }
}
function C(n, t, e = n, s) {
  var r, o;
  if (t === E) return t;
  let i = s !== void 0 ? (r = e._$Co) == null ? void 0 : r[s] : e._$Cl;
  const a = I(t) ? void 0 : t._$litDirective$;
  return (i == null ? void 0 : i.constructor) !== a && ((o = i == null ? void 0 : i._$AO) == null || o.call(i, !1), a === void 0 ? i = void 0 : (i = new a(n), i._$AT(n, e, s)), s !== void 0 ? (e._$Co ?? (e._$Co = []))[s] = i : e._$Cl = i), i !== void 0 && (t = C(n, i._$AS(n, t.values), i, s)), t;
}
class Xt {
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
    const { el: { content: e }, parts: s } = this._$AD, i = ((t == null ? void 0 : t.creationScope) ?? A).importNode(e, !0);
    w.currentNode = i;
    let a = w.nextNode(), r = 0, o = 0, l = s[0];
    for (; l !== void 0; ) {
      if (r === l.index) {
        let u;
        l.type === 2 ? u = new N(a, a.nextSibling, this, t) : l.type === 1 ? u = new l.ctor(a, l.name, l.strings, this, t) : l.type === 6 && (u = new Qt(a, this, t)), this._$AV.push(u), l = s[++o];
      }
      r !== (l == null ? void 0 : l.index) && (a = w.nextNode(), r++);
    }
    return w.currentNode = A, i;
  }
  p(t) {
    let e = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(t, s, e), e += s.strings.length - 2) : s._$AI(t[e])), e++;
  }
}
class N {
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
    t = C(this, t, e), I(t) ? t === m || t == null || t === "" ? (this._$AH !== m && this._$AR(), this._$AH = m) : t !== this._$AH && t !== E && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Ft(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== m && I(this._$AH) ? this._$AA.nextSibling.data = t : this.T(A.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var a;
    const { values: e, _$litType$: s } = t, i = typeof s == "number" ? this._$AC(t) : (s.el === void 0 && (s.el = R.createElement(Ot(s.h, s.h[0]), this.options)), s);
    if (((a = this._$AH) == null ? void 0 : a._$AD) === i) this._$AH.p(e);
    else {
      const r = new Xt(i, this), o = r.u(this.options);
      r.p(e), this.T(o), this._$AH = r;
    }
  }
  _$AC(t) {
    let e = xt.get(t.strings);
    return e === void 0 && xt.set(t.strings, e = new R(t)), e;
  }
  k(t) {
    lt(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let s, i = 0;
    for (const a of t) i === e.length ? e.push(s = new N(this.O(U()), this.O(U()), this, this.options)) : s = e[i], s._$AI(a), i++;
    i < e.length && (this._$AR(s && s._$AB.nextSibling, i), e.length = i);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    var s;
    for ((s = this._$AP) == null ? void 0 : s.call(this, !1, !0, e); t !== this._$AB; ) {
      const i = ft(t).nextSibling;
      ft(t).remove(), t = i;
    }
  }
  setConnected(t) {
    var e;
    this._$AM === void 0 && (this._$Cv = t, (e = this._$AP) == null || e.call(this, t));
  }
}
class Z {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, s, i, a) {
    this.type = 1, this._$AH = m, this._$AN = void 0, this.element = t, this.name = e, this._$AM = i, this.options = a, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = m;
  }
  _$AI(t, e = this, s, i) {
    const a = this.strings;
    let r = !1;
    if (a === void 0) t = C(this, t, e, 0), r = !I(t) || t !== this._$AH && t !== E, r && (this._$AH = t);
    else {
      const o = t;
      let l, u;
      for (t = a[0], l = 0; l < a.length - 1; l++) u = C(this, o[s + l], e, l), u === E && (u = this._$AH[l]), r || (r = !I(u) || u !== this._$AH[l]), u === m ? t = m : t !== m && (t += (u ?? "") + a[l + 1]), this._$AH[l] = u;
    }
    r && !i && this.j(t);
  }
  j(t) {
    t === m ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class Gt extends Z {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === m ? void 0 : t;
  }
}
class Yt extends Z {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== m);
  }
}
class Jt extends Z {
  constructor(t, e, s, i, a) {
    super(t, e, s, i, a), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = C(this, t, e, 0) ?? m) === E) return;
    const s = this._$AH, i = t === m && s !== m || t.capture !== s.capture || t.once !== s.once || t.passive !== s.passive, a = t !== m && (s === m || i);
    i && this.element.removeEventListener(this.name, this, s), a && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var e;
    typeof this._$AH == "function" ? this._$AH.call(((e = this.options) == null ? void 0 : e.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Qt {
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
const J = O.litHtmlPolyfillSupport;
J == null || J(R, N), (O.litHtmlVersions ?? (O.litHtmlVersions = [])).push("3.3.3");
const te = (n, t, e) => {
  const s = (e == null ? void 0 : e.renderBefore) ?? t;
  let i = s._$litPart$;
  if (i === void 0) {
    const a = (e == null ? void 0 : e.renderBefore) ?? null;
    s._$litPart$ = i = new N(t.insertBefore(U(), a), a, void 0, e ?? {});
  }
  return i._$AI(n), i;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const k = globalThis;
let g = class extends S {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = te(e, this.renderRoot, this.renderOptions);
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
var St;
g._$litElement$ = !0, g.finalized = !0, (St = k.litElementHydrateSupport) == null || St.call(k, { LitElement: g });
const Q = k.litElementPolyfillSupport;
Q == null || Q({ LitElement: g });
(k.litElementVersions ?? (k.litElementVersions = [])).push("4.2.2");
const wt = "nachschub";
class j extends Error {
  constructor() {
    super("not connected"), this.name = "NotConnectedError";
  }
}
class kt {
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
    if (!this.connected) throw new j();
    return this.hass.callService(wt, t, e);
  }
  async callResponse(t, e) {
    if (!this.connected) throw new j();
    return (await this.hass.callWS({
      type: "call_service",
      domain: wt,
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
  lookupBarcode(t) {
    if (!this.connected) throw new j();
    return this.hass.callWS({ type: "nachschub/lookup_barcode", ean: t });
  }
  finishShopping() {
    return this.call("finish_shopping", {});
  }
}
const dt = class dt extends g {
  constructor() {
    super(), this._config = {}, this._subscribing = !1, this._wasConnected = !1, this._error = "", this._connected = !0;
  }
  setConfig(t) {
    this._config = t ?? {}, this.api && (this.api = new kt(this.api.hass, this._config.geraet));
  }
  getCardSize() {
    return 6;
  }
  set hass(t) {
    this.api ? this.api.hass = t : this.api = new kt(t, this._config.geraet);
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
    if (t instanceof j) return;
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
dt.properties = {
  _snap: { state: !0 },
  _error: { state: !0 },
  _connected: { state: !0 }
};
let P = dt;
const ee = {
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
}, At = {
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
function c(n, t = "en", e = {}) {
  let i = (t.startsWith("de") ? ee : At)[n] ?? At[n] ?? n;
  for (const [a, r] of Object.entries(e)) i = i.replace(`{${a}}`, String(r));
  return i;
}
const L = y`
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
`, se = [
  "set_stock",
  "consume_many",
  "target",
  "threshold",
  "group",
  "name_symbol"
], q = class q extends g {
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
              ${se.map(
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
q.properties = {
  item: { attribute: !1 },
  api: { attribute: !1 },
  groups: { attribute: !1 },
  lang: {},
  _mode: { state: !0 },
  _v1: { state: !0 },
  _v2: { state: !0 },
  _busy: { state: !0 },
  _err: { state: !0 }
}, q.styles = [
  L,
  y`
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
let et = q;
customElements.define("nachschub-item-menu", et);
function Ut(n, t, e, { ms: s = 600, moveTolerancePx: i = 10 } = {}) {
  let a, r = !1, o = !1, l = 0, u = 0;
  const p = () => {
    a !== void 0 && clearTimeout(a), a = void 0;
  }, h = (X) => {
    const T = X;
    r = !0, o = !1, l = T.clientX, u = T.clientY, p(), a = setTimeout(() => {
      r && (o = !0, e());
    }, s);
  }, _ = (X) => {
    if (!r) return;
    const T = X;
    Math.hypot(T.clientX - l, T.clientY - u) > i && (r = !1, p());
  }, f = () => {
    r && (r = !1, p(), o || t());
  }, b = () => {
    r = !1, p();
  };
  return n.addEventListener("pointerdown", h), n.addEventListener("pointermove", _), n.addEventListener("pointerup", f), n.addEventListener("pointercancel", b), n.addEventListener("pointerleave", b), () => {
    b(), n.removeEventListener("pointerdown", h), n.removeEventListener("pointermove", _), n.removeEventListener("pointerup", f), n.removeEventListener("pointercancel", b), n.removeEventListener("pointerleave", b);
  };
}
class ie extends HTMLElement {
  connectedCallback() {
    this.detach = Ut(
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
customElements.define("nachschub-press", ie);
const ne = (n) => n.bestand <= n.schwelle, ae = (n) => Math.max(0, Math.min(1, n.bestand / Math.max(1, n.soll))), re = (n) => n.filter((t) => t.status === "aktiv");
function B(n) {
  return [
    ...new Set(n.map((t) => t.gruppe).filter((t) => !!t))
  ].sort((t, e) => t.localeCompare(e));
}
function Et(n) {
  if (!/^\d+$/.test(n) || ![8, 12, 13, 14].includes(n.length)) return !1;
  const t = [...n].map(Number), e = t.pop();
  return (10 - t.reverse().reduce((i, a, r) => i + a * (r % 2 === 0 ? 3 : 1), 0) % 10) % 10 === e;
}
async function oe(n, t) {
  var s, i;
  const e = (s = n == null ? void 0 : n.auth) == null ? void 0 : s.external;
  if (e && typeof e.sendMessage == "function" && typeof e.addCommandHandler == "function") {
    const a = (i = e.config) == null ? void 0 : i.hasBarCodeScanner;
    if (a !== 0 && a !== !1) return ce(e, t);
  }
  return le();
}
function ce(n, t) {
  return new Promise((e) => {
    let s = !1;
    n.addCommandHandler((i) => {
      var a, r;
      return s ? !1 : (i == null ? void 0 : i.command) === "bar_code/scan_result" ? (s = !0, n.sendMessage({ type: "bar_code/close" }), e({ status: "ok", code: String(((a = i.payload) == null ? void 0 : a.rawValue) ?? "").trim() }), !0) : (i == null ? void 0 : i.command) === "bar_code/aborted" ? (s = !0, e(
        ((r = i.payload) == null ? void 0 : r.reason) === "alternative_options" ? { status: "unavailable" } : { status: "cancelled" }
      ), !0) : !1;
    }), n.sendMessage({
      type: "bar_code/scan",
      payload: {
        title: t.title,
        description: t.description,
        ...t.alternativeLabel ? { alternative_option_label: t.alternativeLabel } : {}
      }
    });
  });
}
async function le() {
  var r;
  const n = globalThis.BarcodeDetector;
  if (!n || !((r = navigator == null ? void 0 : navigator.mediaDevices) != null && r.getUserMedia)) return { status: "unavailable" };
  let t;
  try {
    t = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
  } catch {
    return { status: "unavailable" };
  }
  const e = new n({ formats: ["ean_13", "ean_8", "upc_a", "upc_e"] }), s = document.createElement("div");
  s.style.cssText = "position:fixed;inset:0;z-index:1000;background:#000;display:flex;flex-direction:column";
  const i = document.createElement("video");
  i.style.cssText = "flex:1;min-height:0;object-fit:cover", i.setAttribute("playsinline", ""), i.srcObject = t;
  const a = document.createElement("button");
  return a.textContent = "✕", a.style.cssText = "padding:18px;font-size:20px", s.append(i, a), document.body.appendChild(s), await i.play().catch(() => {
  }), new Promise((o) => {
    let l = !1;
    const u = (h) => {
      l || (l = !0, t.getTracks().forEach((_) => _.stop()), s.remove(), o(h));
    };
    a.onclick = () => u({ status: "cancelled" });
    const p = async () => {
      if (!l) {
        try {
          const h = await e.detect(i);
          if (h.length) return u({ status: "ok", code: String(h[0].rawValue).trim() });
        } catch {
        }
        setTimeout(p, 300);
      }
    };
    p();
  });
}
const V = class V extends g {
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
V.properties = {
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
}, V.styles = [
  L,
  y`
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
let st = V;
customElements.define("nachschub-artikel-form", st);
const W = class W extends g {
  constructor() {
    super(), this.items = [], this._step = "scanning", this._ean = "", this._err = "", this.openable = !1;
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
    const t = this.lang, e = await oe((s = this.api) == null ? void 0 : s.hass, {
      title: c("scan_title", t),
      description: c("scan_desc", t),
      alternativeLabel: c("manual_ean", t)
    });
    if (e.status === "cancelled") return this._close();
    if (e.status === "unavailable") {
      this._step = "manual";
      return;
    }
    this._ean = e.code, await this._doLookup();
  }
  async _doLookup() {
    var t;
    if (!Et(this._ean)) {
      this._err = c("invalid_ean", this.lang), this._step = "manual";
      return;
    }
    this._step = "lookup", this._err = "";
    try {
      this._lookup = await this.api.lookupBarcode(this._ean), this._step = (t = this._lookup) != null && t.known_item_id ? "known" : "form";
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
    if (e != null && e.lookup_failed) return c("hint_offline", t);
    if (!(e != null && e.product)) return c("hint_not_found", t);
    const s = e.product.menge ? ` · ${e.product.menge}` : "";
    return c("hint_found", t, { extra: s });
  }
  async _reactivate(t) {
    try {
      await this.api.updateItem(t, { status: "aktiv" }), this._close();
    } catch (e) {
      this._err = e instanceof Error ? e.message : String(e);
    }
  }
  _known() {
    const t = this.lang, e = this._lookup.known_item_id, s = this.items.find((i) => i.id === e);
    return d`<div class="known">
      <div>${c("known_item", t, { name: (s == null ? void 0 : s.name) ?? e })}</div>
      <div class="err">${this._err}</div>
      <div class="buttons">
        ${s && s.status !== "aktiv" ? d`<button data-reactivate class="primary" @click=${() => this._reactivate(e)}>${c("reactivate", t)}</button>` : ""}
        ${this.openable ? d`<button data-open @click=${() => {
      this.dispatchEvent(new CustomEvent("open-item", { detail: e, bubbles: !0, composed: !0 })), this._close();
    }}>${c("open", t)}</button>` : ""}
        <button data-cancel @click=${() => this._close()}>${c("cancel", t)}</button>
      </div>
    </div>`;
  }
  _manual() {
    const t = this.lang;
    return d`<div class="manual">
      <h2>${c("manual_ean", t)}</h2>
      <input inputmode="numeric" placeholder=${c("ean", t)} .value=${this._ean}
        @input=${(e) => this._ean = e.target.value.trim()} />
      <div class="err">${this._err}</div>
      <div class="buttons">
        <button data-cancel @click=${() => this._close()}>${c("cancel", t)}</button>
        <button data-ok class="primary" ?disabled=${!Et(this._ean)}
          @click=${() => this._doLookup()}>${c("ok", t)}</button>
      </div>
    </div>`;
  }
  render() {
    const t = this.lang;
    return d`<div class="flow">
      ${this._step === "manual" ? this._manual() : this._step === "known" ? this._known() : this._step === "form" ? d`<nachschub-artikel-form .api=${this.api} .lang=${t}
                .prefill=${{ name: this._name(), ean: this._ean }}
                .hint=${this._hint()}
                .groups=${[...new Set(this.items.map((e) => e.gruppe).filter(Boolean))]}
                @close=${() => this._close()}></nachschub-artikel-form>` : d`<div class="wait">${c("looking_up", t)}</div>`}
    </div>`;
  }
};
W.properties = {
  api: { attribute: !1 },
  items: { attribute: !1 },
  lang: {},
  openable: { type: Boolean },
  _step: { state: !0 },
  _ean: { state: !0 },
  _lookup: { state: !0 },
  _err: { state: !0 }
}, W.styles = [
  L,
  y`
      .flow,
      .known,
      .manual {
        background: #fff;
        border-radius: 16px;
        padding: 16px;
        display: grid;
        gap: 10px;
      }
      .wait {
        padding: 16px;
      }
      input {
        font-size: 20px;
        padding: 10px;
        border: 1px solid #c9d1cc;
        border-radius: 10px;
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
      .err {
        color: var(--n-red);
      }
    `
];
let it = W;
customElements.define("nachschub-scan-flow", it);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const de = { ATTRIBUTE: 1 }, he = (n) => (...t) => ({ _$litDirective$: n, values: t });
let ue = class {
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
const It = "important", pe = " !" + It, me = he(class extends ue {
  constructor(n) {
    var t;
    if (super(n), n.type !== de.ATTRIBUTE || n.name !== "style" || ((t = n.strings) == null ? void 0 : t.length) > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
        const a = typeof i == "string" && i.endsWith(pe);
        s.includes("-") || a ? e.setProperty(s, a ? i.slice(0, -11) : i, a ? It : "") : e[s] = i;
      }
    }
    return E;
  }
}), ht = class ht extends g {
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.detach = Ut(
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
    const t = this.item, e = ne(t);
    return d`
      <div class="tile ${e ? "empty" : "ok"} ${this.pulse ? "pulse" : ""}"
        role="button" aria-label="${t.name}, ${t.bestand} / ${t.soll}">
        <div class="symbol">${t.symbol}</div>
        <div class="name">${t.name}</div>
        <div class="count">${t.bestand} / ${t.soll}</div>
        <div class="bar"><div style=${me({ width: `${ae(t) * 100}%` })}></div></div>
        ${this.counted ? d`<div class="counted">${c("counted", this.lang)}</div>` : ""}
      </div>
    `;
  }
};
ht.properties = {
  item: { attribute: !1 },
  counted: { type: Boolean },
  pulse: { type: Boolean },
  lang: {}
};
let nt = ht;
customElements.define("nachschub-tile", nt);
const _e = y`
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
    font-size: clamp(28px, 5cqw, 56px);
    line-height: 1;
  }
  .tile .name {
    font-weight: 700;
    font-size: 17px;
    text-align: center;
  }
  .tile .count {
    font-size: 16px;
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
class fe {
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
const be = 104, F = class F extends P {
  constructor() {
    super(), this._lock = new fe(1500), this._rows = 1, this._group = "", this._counted = /* @__PURE__ */ new Set(), this._pulse = /* @__PURE__ */ new Set(), this._scanning = !1;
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
    const t = this.lang, e = this._snap, s = e ? re(e.items) : [], i = this._group ? s.filter((o) => o.gruppe === this._group) : s, a = this._config.spalten;
    this._rows = Math.max(1, Math.ceil(i.length / (a ?? 6)));
    const r = e ? e.missing.length : 0;
    return d`<div class="root">
      <div class="head">
        <nachschub-press @press-long=${() => this._scanning = !0}><h1>Vorrat</h1></nachschub-press>
        <div class="chips">
          ${B(s).length ? ["", ...B(s)].map(
      (o) => d`<button class="chip ${this._group === o ? "active" : ""}"
                  @click=${() => this._group = o}>${o === "" ? c("all_groups", t) : o}</button>`
    ) : ""}
        </div>
        <div class="missing" ?data-some=${r > 0}>
          ${r ? c("missing_n", t, { n: r }) : c("nothing_missing", t)}
        </div>
      </div>
      ${this._connected ? "" : d`<div class="banner">${c("disconnected", t)}</div>`}
      ${this._error ? d`<div class="error">${c("action_failed", t)}: ${this._error}</div>` : ""}
      <div class="grid">
        ${i.map(
      (o) => d`<nachschub-tile data-id=${o.id} .item=${o} .lang=${t}
            .counted=${this._counted.has(o.id)} .pulse=${this._pulse.has(o.id)}
            @tile-tap=${() => this._tap(o)}
            @tile-long=${() => this._menuItem = o}></nachschub-tile>`
    )}
      </div>
      ${this._bar ? d`<div class="undo-bar"><span>${this._bar.text}</span>
            <button @click=${() => this._barRun()}>${c("undo", t)}</button></div>` : ""}
      ${e && e.recent.length ? d`<div class="history"><h2>${c("recent", t)}</h2><ul>
            ${e.recent.slice(0, 5).map(
      (o) => d`<li><span>${this._time(o.zeit)} · ${o.item_name} ·
                ${o.vorher}→${o.nachher} · ${o.quelle}</span>
                ${o.rueckgaengig || o.art === "undo" ? "" : d`<button @click=${() => this._undo(o.id)}>${c("undo", t)}</button>`}</li>`
    )}</ul></div>` : ""}
      ${this._scanning ? d`<div class="scan-overlay"><nachschub-scan-flow .api=${this.api} .lang=${t}
            .items=${(e == null ? void 0 : e.items) ?? []} .openable=${!0}
            @open-item=${(o) => this._menuItem = e == null ? void 0 : e.items.find((l) => l.id === o.detail)}
            @close=${() => this._scanning = !1}></nachschub-scan-flow></div>` : ""}
      ${this._menuItem ? d`<nachschub-item-menu .item=${this._menuItem} .api=${this.api}
            .groups=${B(s)} .lang=${t}
            @status-changed=${(o) => this._statusChanged(o)}
            @close=${() => this._menuItem = void 0}></nachschub-item-menu>` : ""}
    </div>`;
  }
};
F.properties = {
  ...P.properties,
  _group: { state: !0 },
  _counted: { state: !0 },
  _pulse: { state: !0 },
  _bar: { state: !0 },
  _menuItem: { state: !0 },
  _scanning: { state: !0 }
}, F.styles = [
  L,
  _e,
  y`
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
        grid-template-rows: repeat(var(--rows), minmax(${y`${be}px`}, 1fr));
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
      .scan-overlay {
        position: fixed;
        inset: 0;
        background: #0008;
        z-index: 90;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .scan-overlay nachschub-scan-flow {
        width: min(92vw, 420px);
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
let at = F;
customElements.define("nachschub-vorrat-card", at);
const K = class K extends P {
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
    const t = this.lang, e = this._snap, s = e ? e.missing.map((a) => this._byId(a)).filter((a) => !!a) : [], i = e ? e.basket.map((a) => this._byId(a)).filter((a) => !!a) : [];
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
              <button data-menu-action="scan_item" @click=${() => {
      this._menu = !1, this._view = "scan";
    }}>${c("scan_item", t)}</button>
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
              .groups=${B((e == null ? void 0 : e.items) ?? [])}
              @close=${() => this._view = "list"}></nachschub-artikel-form>` : this._view === "scan" ? d`<nachschub-scan-flow .api=${this.api} .lang=${t}
                .items=${(e == null ? void 0 : e.items) ?? []}
                @close=${() => this._view = "list"}></nachschub-scan-flow>` : this._view === "all" ? this._allItems() : d`<div class="lists">
                <div class="section">${c("to_buy", t)} (${s.length})</div>
                <div class="missing-list">${s.map((a) => this._row(a, "missing"))}</div>
                <div class="section">${c("in_basket", t)} (${i.length})</div>
                <div class="basket-list">${i.map((a) => this._row(a, "basket"))}</div>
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
                @input=${(a) => this._amount = { ...this._amount, value: a.target.value }} />
              <div class="buttons">
                <button data-cancel @click=${() => this._amount = void 0}>${c("cancel", t)}</button>
                <button data-save class="primary" ?disabled=${!this._amountValid()} @click=${() => this._saveAmount()}>${c("save", t)}</button>
              </div>
            </div>` : ""}
      </div>
    </div>`;
  }
};
K.properties = {
  ...P.properties,
  _view: { state: !0 },
  _menu: { state: !0 },
  _amount: { state: !0 }
}, K.styles = [
  L,
  y`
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
let rt = K;
customElements.define("nachschub-einkaufen-card", rt);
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
