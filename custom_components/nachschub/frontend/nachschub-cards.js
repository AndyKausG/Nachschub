/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const W = globalThis, Et = W.ShadowRoot && (W.ShadyCSS === void 0 || W.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, At = Symbol(), Lt = /* @__PURE__ */ new WeakMap();
let Zt = class {
  constructor(t, e, s) {
    if (this._$cssResult$ = !0, s !== At) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (Et && t === void 0) {
      const s = e !== void 0 && e.length === 1;
      s && (t = Lt.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), s && Lt.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const fe = (o) => new Zt(typeof o == "string" ? o : o + "", void 0, At), b = (o, ...t) => {
  const e = o.length === 1 ? o[0] : t.reduce((s, i, n) => s + ((r) => {
    if (r._$cssResult$ === !0) return r.cssText;
    if (typeof r == "number") return r;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + r + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(i) + o[n + 1], o[0]);
  return new Zt(e, o, At);
}, ge = (o, t) => {
  if (Et) o.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const s = document.createElement("style"), i = W.litNonce;
    i !== void 0 && s.setAttribute("nonce", i), s.textContent = e.cssText, o.appendChild(s);
  }
}, Ot = Et ? (o) => o : (o) => o instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const s of t.cssRules) e += s.cssText;
  return fe(e);
})(o) : o;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: be, defineProperty: ve, getOwnPropertyDescriptor: $e, getOwnPropertyNames: xe, getOwnPropertySymbols: we, getPrototypeOf: ye } = Object, y = globalThis, Pt = y.trustedTypes, ke = Pt ? Pt.emptyScript : "", nt = y.reactiveElementPolyfillSupport, H = (o, t) => o, ct = { toAttribute(o, t) {
  switch (t) {
    case Boolean:
      o = o ? ke : null;
      break;
    case Object:
    case Array:
      o = o == null ? o : JSON.stringify(o);
  }
  return o;
}, fromAttribute(o, t) {
  let e = o;
  switch (t) {
    case Boolean:
      e = o !== null;
      break;
    case Number:
      e = o === null ? null : Number(o);
      break;
    case Object:
    case Array:
      try {
        e = JSON.parse(o);
      } catch {
        e = null;
      }
  }
  return e;
} }, Xt = (o, t) => !be(o, t), It = { attribute: !0, type: String, converter: ct, reflect: !1, useDefault: !1, hasChanged: Xt };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), y.litPropertyMetadata ?? (y.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let M = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = It) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const s = Symbol(), i = this.getPropertyDescriptor(t, s, e);
      i !== void 0 && ve(this.prototype, t, i);
    }
  }
  static getPropertyDescriptor(t, e, s) {
    const { get: i, set: n } = $e(this.prototype, t) ?? { get() {
      return this[e];
    }, set(r) {
      this[e] = r;
    } };
    return { get: i, set(r) {
      const p = i == null ? void 0 : i.call(this);
      n == null || n.call(this, r), this.requestUpdate(t, p, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? It;
  }
  static _$Ei() {
    if (this.hasOwnProperty(H("elementProperties"))) return;
    const t = ye(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(H("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(H("properties"))) {
      const e = this.properties, s = [...xe(e), ...we(e)];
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
      for (const i of s) e.unshift(Ot(i));
    } else t !== void 0 && e.push(Ot(t));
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
    return ge(t, this.constructor.elementStyles), t;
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
    var n;
    const s = this.constructor.elementProperties.get(t), i = this.constructor._$Eu(t, s);
    if (i !== void 0 && s.reflect === !0) {
      const r = (((n = s.converter) == null ? void 0 : n.toAttribute) !== void 0 ? s.converter : ct).toAttribute(e, s.type);
      this._$Em = t, r == null ? this.removeAttribute(i) : this.setAttribute(i, r), this._$Em = null;
    }
  }
  _$AK(t, e) {
    var n, r;
    const s = this.constructor, i = s._$Eh.get(t);
    if (i !== void 0 && this._$Em !== i) {
      const p = s.getPropertyOptions(i), h = typeof p.converter == "function" ? { fromAttribute: p.converter } : ((n = p.converter) == null ? void 0 : n.fromAttribute) !== void 0 ? p.converter : ct;
      this._$Em = i;
      const _ = h.fromAttribute(e, p.type);
      this[i] = _ ?? ((r = this._$Ej) == null ? void 0 : r.get(i)) ?? _, this._$Em = null;
    }
  }
  requestUpdate(t, e, s, i = !1, n) {
    var r;
    if (t !== void 0) {
      const p = this.constructor;
      if (i === !1 && (n = this[t]), s ?? (s = p.getPropertyOptions(t)), !((s.hasChanged ?? Xt)(n, e) || s.useDefault && s.reflect && n === ((r = this._$Ej) == null ? void 0 : r.get(t)) && !this.hasAttribute(p._$Eu(t, s)))) return;
      this.C(t, e, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: s, reflect: i, wrapped: n }, r) {
    s && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t) && (this._$Ej.set(t, r ?? e ?? this[t]), n !== !0 || r !== void 0) || (this._$AL.has(t) || (this.hasUpdated || s || (e = void 0), this._$AL.set(t, e)), i === !0 && this._$Em !== t && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t));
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
        for (const [n, r] of this._$Ep) this[n] = r;
        this._$Ep = void 0;
      }
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [n, r] of i) {
        const { wrapped: p } = r, h = this[n];
        p !== !0 || this._$AL.has(n) || h === void 0 || this.C(n, void 0, r, h);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), (s = this._$EO) == null || s.forEach((i) => {
        var n;
        return (n = i.hostUpdate) == null ? void 0 : n.call(i);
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
M.elementStyles = [], M.shadowRootOptions = { mode: "open" }, M[H("elementProperties")] = /* @__PURE__ */ new Map(), M[H("finalized")] = /* @__PURE__ */ new Map(), nt == null || nt({ ReactiveElement: M }), (y.reactiveElementVersions ?? (y.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const N = globalThis, Bt = (o) => o, V = N.trustedTypes, Dt = V ? V.createPolicy("lit-html", { createHTML: (o) => o }) : void 0, Jt = "$lit$", w = `lit$${Math.random().toFixed(9).slice(2)}$`, Qt = "?" + w, Se = `<${Qt}>`, C = document, R = () => C.createComment(""), U = (o) => o === null || typeof o != "object" && typeof o != "function", Ct = Array.isArray, Ee = (o) => Ct(o) || typeof (o == null ? void 0 : o[Symbol.iterator]) == "function", at = `[ 	
\f\r]`, I = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Ht = /-->/g, Nt = />/g, S = RegExp(`>|${at}(?:([^\\s"'>=/]+)(${at}*=${at}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Rt = /'/g, Ut = /"/g, te = /^(?:script|style|textarea|title)$/i, Ae = (o) => (t, ...e) => ({ _$litType$: o, strings: t, values: e }), c = Ae(1), k = Symbol.for("lit-noChange"), l = Symbol.for("lit-nothing"), Ft = /* @__PURE__ */ new WeakMap(), E = C.createTreeWalker(C, 129);
function ee(o, t) {
  if (!Ct(o) || !o.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Dt !== void 0 ? Dt.createHTML(t) : t;
}
const Ce = (o, t) => {
  const e = o.length - 1, s = [];
  let i, n = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", r = I;
  for (let p = 0; p < e; p++) {
    const h = o[p];
    let _, d, m = -1, f = 0;
    for (; f < h.length && (r.lastIndex = f, d = r.exec(h), d !== null); ) f = r.lastIndex, r === I ? d[1] === "!--" ? r = Ht : d[1] !== void 0 ? r = Nt : d[2] !== void 0 ? (te.test(d[2]) && (i = RegExp("</" + d[2], "g")), r = S) : d[3] !== void 0 && (r = S) : r === S ? d[0] === ">" ? (r = i ?? I, m = -1) : d[1] === void 0 ? m = -2 : (m = r.lastIndex - d[2].length, _ = d[1], r = d[3] === void 0 ? S : d[3] === '"' ? Ut : Rt) : r === Ut || r === Rt ? r = S : r === Ht || r === Nt ? r = I : (r = S, i = void 0);
    const u = r === S && o[p + 1].startsWith("/>") ? " " : "";
    n += r === I ? h + Se : m >= 0 ? (s.push(_), h.slice(0, m) + Jt + h.slice(m) + w + u) : h + w + (m === -2 ? p : u);
  }
  return [ee(o, n + (o[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), s];
};
class F {
  constructor({ strings: t, _$litType$: e }, s) {
    let i;
    this.parts = [];
    let n = 0, r = 0;
    const p = t.length - 1, h = this.parts, [_, d] = Ce(t, e);
    if (this.el = F.createElement(_, s), E.currentNode = this.el.content, e === 2 || e === 3) {
      const m = this.el.content.firstChild;
      m.replaceWith(...m.childNodes);
    }
    for (; (i = E.nextNode()) !== null && h.length < p; ) {
      if (i.nodeType === 1) {
        if (i.hasAttributes()) for (const m of i.getAttributeNames()) if (m.endsWith(Jt)) {
          const f = d[r++], u = i.getAttribute(m).split(w), g = /([.?@])?(.*)/.exec(f);
          h.push({ type: 1, index: n, name: g[2], strings: u, ctor: g[1] === "." ? Te : g[1] === "?" ? Me : g[1] === "@" ? Le : st }), i.removeAttribute(m);
        } else m.startsWith(w) && (h.push({ type: 6, index: n }), i.removeAttribute(m));
        if (te.test(i.tagName)) {
          const m = i.textContent.split(w), f = m.length - 1;
          if (f > 0) {
            i.textContent = V ? V.emptyScript : "";
            for (let u = 0; u < f; u++) i.append(m[u], R()), E.nextNode(), h.push({ type: 2, index: ++n });
            i.append(m[f], R());
          }
        }
      } else if (i.nodeType === 8) if (i.data === Qt) h.push({ type: 2, index: n });
      else {
        let m = -1;
        for (; (m = i.data.indexOf(w, m + 1)) !== -1; ) h.push({ type: 7, index: n }), m += w.length - 1;
      }
      n++;
    }
  }
  static createElement(t, e) {
    const s = C.createElement("template");
    return s.innerHTML = t, s;
  }
}
function L(o, t, e = o, s) {
  var r, p;
  if (t === k) return t;
  let i = s !== void 0 ? (r = e._$Co) == null ? void 0 : r[s] : e._$Cl;
  const n = U(t) ? void 0 : t._$litDirective$;
  return (i == null ? void 0 : i.constructor) !== n && ((p = i == null ? void 0 : i._$AO) == null || p.call(i, !1), n === void 0 ? i = void 0 : (i = new n(o), i._$AT(o, e, s)), s !== void 0 ? (e._$Co ?? (e._$Co = []))[s] = i : e._$Cl = i), i !== void 0 && (t = L(o, i._$AS(o, t.values), i, s)), t;
}
class ze {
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
    const { el: { content: e }, parts: s } = this._$AD, i = ((t == null ? void 0 : t.creationScope) ?? C).importNode(e, !0);
    E.currentNode = i;
    let n = E.nextNode(), r = 0, p = 0, h = s[0];
    for (; h !== void 0; ) {
      if (r === h.index) {
        let _;
        h.type === 2 ? _ = new j(n, n.nextSibling, this, t) : h.type === 1 ? _ = new h.ctor(n, h.name, h.strings, this, t) : h.type === 6 && (_ = new Oe(n, this, t)), this._$AV.push(_), h = s[++p];
      }
      r !== (h == null ? void 0 : h.index) && (n = E.nextNode(), r++);
    }
    return E.currentNode = C, i;
  }
  p(t) {
    let e = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(t, s, e), e += s.strings.length - 2) : s._$AI(t[e])), e++;
  }
}
class j {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, e, s, i) {
    this.type = 2, this._$AH = l, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = s, this.options = i, this._$Cv = (i == null ? void 0 : i.isConnected) ?? !0;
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
    t = L(this, t, e), U(t) ? t === l || t == null || t === "" ? (this._$AH !== l && this._$AR(), this._$AH = l) : t !== this._$AH && t !== k && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Ee(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== l && U(this._$AH) ? this._$AA.nextSibling.data = t : this.T(C.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var n;
    const { values: e, _$litType$: s } = t, i = typeof s == "number" ? this._$AC(t) : (s.el === void 0 && (s.el = F.createElement(ee(s.h, s.h[0]), this.options)), s);
    if (((n = this._$AH) == null ? void 0 : n._$AD) === i) this._$AH.p(e);
    else {
      const r = new ze(i, this), p = r.u(this.options);
      r.p(e), this.T(p), this._$AH = r;
    }
  }
  _$AC(t) {
    let e = Ft.get(t.strings);
    return e === void 0 && Ft.set(t.strings, e = new F(t)), e;
  }
  k(t) {
    Ct(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let s, i = 0;
    for (const n of t) i === e.length ? e.push(s = new j(this.O(R()), this.O(R()), this, this.options)) : s = e[i], s._$AI(n), i++;
    i < e.length && (this._$AR(s && s._$AB.nextSibling, i), e.length = i);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    var s;
    for ((s = this._$AP) == null ? void 0 : s.call(this, !1, !0, e); t !== this._$AB; ) {
      const i = Bt(t).nextSibling;
      Bt(t).remove(), t = i;
    }
  }
  setConnected(t) {
    var e;
    this._$AM === void 0 && (this._$Cv = t, (e = this._$AP) == null || e.call(this, t));
  }
}
class st {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, s, i, n) {
    this.type = 1, this._$AH = l, this._$AN = void 0, this.element = t, this.name = e, this._$AM = i, this.options = n, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = l;
  }
  _$AI(t, e = this, s, i) {
    const n = this.strings;
    let r = !1;
    if (n === void 0) t = L(this, t, e, 0), r = !U(t) || t !== this._$AH && t !== k, r && (this._$AH = t);
    else {
      const p = t;
      let h, _;
      for (t = n[0], h = 0; h < n.length - 1; h++) _ = L(this, p[s + h], e, h), _ === k && (_ = this._$AH[h]), r || (r = !U(_) || _ !== this._$AH[h]), _ === l ? t = l : t !== l && (t += (_ ?? "") + n[h + 1]), this._$AH[h] = _;
    }
    r && !i && this.j(t);
  }
  j(t) {
    t === l ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class Te extends st {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === l ? void 0 : t;
  }
}
class Me extends st {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== l);
  }
}
class Le extends st {
  constructor(t, e, s, i, n) {
    super(t, e, s, i, n), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = L(this, t, e, 0) ?? l) === k) return;
    const s = this._$AH, i = t === l && s !== l || t.capture !== s.capture || t.once !== s.once || t.passive !== s.passive, n = t !== l && (s === l || i);
    i && this.element.removeEventListener(this.name, this, s), n && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var e;
    typeof this._$AH == "function" ? this._$AH.call(((e = this.options) == null ? void 0 : e.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Oe {
  constructor(t, e, s) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    L(this, t);
  }
}
const ot = N.litHtmlPolyfillSupport;
ot == null || ot(F, j), (N.litHtmlVersions ?? (N.litHtmlVersions = [])).push("3.3.3");
const Pe = (o, t, e) => {
  const s = (e == null ? void 0 : e.renderBefore) ?? t;
  let i = s._$litPart$;
  if (i === void 0) {
    const n = (e == null ? void 0 : e.renderBefore) ?? null;
    s._$litPart$ = i = new j(t.insertBefore(R(), n), n, void 0, e ?? {});
  }
  return i._$AI(o), i;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const A = globalThis;
let v = class extends M {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Pe(e, this.renderRoot, this.renderOptions);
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
    return k;
  }
};
var Yt;
v._$litElement$ = !0, v.finalized = !0, (Yt = A.litElementHydrateSupport) == null || Yt.call(A, { LitElement: v });
const rt = A.litElementPolyfillSupport;
rt == null || rt({ LitElement: v });
(A.litElementVersions ?? (A.litElementVersions = [])).push("4.2.2");
const jt = "nachschub";
class B extends Error {
  constructor() {
    super("not connected"), this.name = "NotConnectedError";
  }
}
class qt {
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
    if (!this.connected) throw new B();
    return this.hass.callService(jt, t, e);
  }
  async callResponse(t, e) {
    if (!this.connected) throw new B();
    return (await this.hass.callWS({
      type: "call_service",
      domain: jt,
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
  putInBasket(t, e) {
    return this.call("put_in_basket", {
      item_id: t,
      ...e !== void 0 ? { menge: e } : {}
    });
  }
  takeFromBasket(t) {
    return this.call("take_from_basket", { item_id: t });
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
    if (!this.connected) throw new B();
    await this.hass.callWS({ type: "nachschub/set_photo", item_id: t, data: e });
  }
  getPhotos(t) {
    return this.hass.callWS({
      type: "nachschub/get_photos",
      ids: t
    });
  }
  lookupBarcode(t) {
    if (!this.connected) throw new B();
    return this.hass.callWS({ type: "nachschub/lookup_barcode", ean: t });
  }
  finishShopping() {
    return this.call("finish_shopping", {});
  }
}
class Ie {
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
      (n) => {
        var r;
        return n.foto_v > 0 && ((r = this.data.get(n.id)) == null ? void 0 : r.v) !== n.foto_v && !this.pending.has(n.id + ":" + n.foto_v);
      }
    );
    if (i.length) {
      i.forEach((n) => this.pending.add(n.id + ":" + n.foto_v));
      try {
        const n = await e.getPhotos(i.map((r) => r.id));
        for (const r of i)
          n[r.id] && this.data.set(r.id, { v: r.foto_v, url: n[r.id] });
        s();
      } catch {
      } finally {
        i.forEach((n) => this.pending.delete(n.id + ":" + n.foto_v));
      }
    }
  }
}
async function se(o, t = 256, e = 0.8) {
  const s = await createImageBitmap(o), i = Math.min(1, t / Math.max(s.width, s.height)), n = document.createElement("canvas");
  return n.width = Math.round(s.width * i), n.height = Math.round(s.height * i), n.getContext("2d").drawImage(s, 0, 0, n.width, n.height), n.toDataURL("image/jpeg", e);
}
const zt = class zt extends v {
  constructor() {
    super(), this._config = {}, this.photos = new Ie(), this._subscribing = !1, this._wasConnected = !1, this._error = "", this._connected = !0;
    for (const t of ["keydown", "keyup", "keypress"])
      this.addEventListener(t, (e) => {
        const s = e.composedPath()[0];
        s && (s.tagName === "INPUT" || s.tagName === "TEXTAREA") && e.stopPropagation();
      });
  }
  setConfig(t) {
    this._config = t ?? {}, this.api && (this.api = new qt(this.api.hass, this._config.geraet));
  }
  getCardSize() {
    return 6;
  }
  set hass(t) {
    this.api ? this.api.hass = t : this.api = new qt(t, this._config.geraet);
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
    if (t instanceof B) return;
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
zt.properties = {
  _snap: { state: !0 },
  _error: { state: !0 },
  _connected: { state: !0 }
};
let x = zt;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ie = { ATTRIBUTE: 1, CHILD: 2 }, ne = (o) => (...t) => ({ _$litDirective$: o, values: t });
let ae = class {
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
class ht extends ae {
  constructor(t) {
    if (super(t), this.it = l, t.type !== ie.CHILD) throw Error(this.constructor.directiveName + "() can only be used in child bindings");
  }
  render(t) {
    if (t === l || t == null) return this._t = void 0, this.it = t;
    if (t === k) return t;
    if (typeof t != "string") throw Error(this.constructor.directiveName + "() called with a non-string value");
    if (t === this.it) return this._t;
    this.it = t;
    const e = [t];
    return e.raw = e, this._t = { _$litType$: this.constructor.resultType, strings: e, values: [] };
  }
}
ht.directiveName = "unsafeHTML", ht.resultType = 1;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
let lt = class extends ht {
};
lt.directiveName = "unsafeSVG", lt.resultType = 2;
const Be = ne(lt), oe = {
  dose: '<rect x="16" y="14" width="32" height="38" rx="4" fill="#cfd8dc"/><rect x="16" y="26" width="32" height="14" fill="#e53935"/><rect x="14" y="10" width="36" height="6" rx="3" fill="#90a4ae"/><rect x="14" y="50" width="36" height="6" rx="3" fill="#90a4ae"/><circle cx="32" cy="33" r="4" fill="#fff"/>',
  glas: '<rect x="14" y="20" width="36" height="38" rx="9" fill="#ffe0b2"/><rect x="14" y="30" width="36" height="28" rx="9" fill="#c62828"/><rect x="18" y="8" width="28" height="12" rx="3" fill="#f9a825"/><rect x="21" y="36" width="22" height="14" rx="3" fill="#fff"/>',
  tetrapack: '<rect x="14" y="8" width="36" height="7" rx="2" fill="#b0bec5"/><rect x="17" y="15" width="30" height="42" rx="2" fill="#26a69a"/><path d="M32 26c5 6 7 9 7 12a7 7 0 0 1-14 0c0-3 2-6 7-12z" fill="#fff"/>',
  karton: '<path d="M14 24 32 8l18 16z" fill="#ef5350"/><rect x="14" y="24" width="36" height="34" rx="2" fill="#e3f2fd"/><rect x="14" y="34" width="36" height="10" fill="#42a5f5"/><rect x="27" y="5" width="10" height="7" rx="2" fill="#1565c0"/>',
  flasche: '<rect x="27" y="4" width="10" height="7" rx="2" fill="#1565c0"/><rect x="26" y="11" width="12" height="9" fill="#81d4fa"/><path d="M26 20h12l8 11v24a4 4 0 0 1-4 4H22a4 4 0 0 1-4-4V31z" fill="#4fc3f7"/><rect x="20" y="36" width="24" height="12" rx="2" fill="#fff"/>',
  tuete: '<path d="M16 10h32l4 44H12z" fill="#ffcc80"/><path d="M16 10h32v8l-4 3-4-3-4 3-4-3-4 3-4-3-4 3-4-3z" fill="#ffa726"/><circle cx="32" cy="38" r="10" fill="#fff"/><path d="M32 31v14M28 35l4-4 4 4M28 40l4-4 4 4" stroke="#ffa726" stroke-width="2" fill="none"/>',
  ketchup: '<path d="M28 22h8l-2-12h-4z" fill="#fff"/><rect x="29" y="4" width="6" height="8" rx="2" fill="#fdd835"/><rect x="20" y="22" width="24" height="36" rx="9" fill="#e53935"/><rect x="23" y="34" width="18" height="16" rx="3" fill="#fff"/><circle cx="32" cy="42" r="4" fill="#e53935"/>',
  eierkarton: '<ellipse cx="20" cy="29" rx="8" ry="11" fill="#fff3e0"/><ellipse cx="44" cy="29" rx="8" ry="11" fill="#ffe0b2"/><path d="M8 36h24l-4 18H12zM32 36h24l-4 18H36z" fill="#a1887f"/>'
}, dt = "nachschub:", De = {
  Konservendosen: "nachschub:dose",
  Milchprodukte: "nachschub:karton",
  Getränke: "nachschub:flasche",
  Trockenware: "nachschub:tuete"
}, re = "📦";
function q(o) {
  const t = o ?? "";
  if (!t.startsWith(dt)) return t;
  const e = oe[t.slice(dt.length)];
  return e ? c`<svg viewBox="0 0 64 64" width="1em" height="1em" style="display:inline-block;vertical-align:-0.12em" aria-hidden="true">${Be(e)}</svg>` : re;
}
const He = {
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
  shopping_hint: "Haken = im Korb · Bestand steigt erst mit „Einkauf beenden“ · Lang drücken = andere Menge",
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
  threshold_long: "Schwellwert (Nachkauf bei)",
  hist_consume: "{name} −{n}",
  hist_restock: "{name} gekauft",
  hist_set_stock: "{name} auf {n}",
  hist_undo: "{name} zurückgenommen",
  hist_check: "{name} geprüft",
  hist_merge: "{name} zusammengeführt (Bestand {n})",
  merge: "Zusammenführen",
  more_settings: "Weitere Einstellungen",
  scan_buy: "Beim Einkauf scannen",
  assign_ean: "Barcode einem vorhandenen Artikel zuordnen",
  assign_title: "Welcher Artikel hat den Barcode {ean}?",
  toast_home: "Zuhause {a} / {b}",
  toast_bought: "{name} im Korb ✓",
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
}, Wt = {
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
  shopping_hint: "Check = in basket · stock only rises with “Finish shopping” · Long press = other amount",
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
  threshold_long: "Threshold (restock at)",
  hist_consume: "{name} −{n}",
  hist_restock: "{name} bought",
  hist_set_stock: "{name} to {n}",
  hist_undo: "{name} undone",
  hist_check: "{name} checked",
  hist_merge: "{name} merged (stock {n})",
  merge: "Merge",
  more_settings: "More settings",
  scan_buy: "Scan while shopping",
  assign_ean: "Assign barcode to an existing item",
  assign_title: "Which item has the barcode {ean}?",
  toast_home: "At home {a} / {b}",
  toast_bought: "{name} in basket ✓",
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
function a(o, t = "en", e = {}) {
  let i = (t.startsWith("de") ? He : Wt)[o] ?? Wt[o] ?? o;
  for (const [n, r] of Object.entries(e)) i = i.replace(`{${n}}`, String(r));
  return i;
}
const Ne = 864e5, pt = (o) => `${o.getFullYear()}-${String(o.getMonth() + 1).padStart(2, "0")}-${String(o.getDate()).padStart(2, "0")}`;
function ce(o) {
  const [t, e, s] = o.split("-").map(Number);
  return new Date(t, e - 1, s);
}
function ut(o, t) {
  return new Date(o.getFullYear(), o.getMonth(), o.getDate() + t);
}
function O(o, t = /* @__PURE__ */ new Date()) {
  const e = new Date(t.getFullYear(), t.getMonth(), t.getDate());
  return Math.round((ce(o).getTime() - e.getTime()) / Ne);
}
function he(o, t, e = /* @__PURE__ */ new Date()) {
  if (!o) return;
  const s = O(o, e);
  if (s < 0) return { text: a("expired", t), level: "red" };
  if (s === 0) return { text: a("today", t), level: "red" };
  if (s === 1) return { text: a("tomorrow", t), level: "yellow" };
  if (s === 2) return { text: a("in_days", t, { n: 2 }), level: "yellow" };
}
function le(o, t) {
  return `${new Intl.DateTimeFormat(t.startsWith("de") ? "de-DE" : "en-GB", {
    weekday: "short"
  }).format(o).replace(".", "")} ${String(o.getDate()).padStart(2, "0")}.${String(o.getMonth() + 1).padStart(2, "0")}.`;
}
const z = b`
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
    color: inherit;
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
`;
/**
 * @license
 * Copyright 2018 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const de = "important", Re = " !" + de, mt = ne(class extends ae {
  constructor(o) {
    var t;
    if (super(o), o.type !== ie.ATTRIBUTE || o.name !== "style" || ((t = o.strings) == null ? void 0 : t.length) > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
  }
  render(o) {
    return Object.keys(o).reduce((t, e) => {
      const s = o[e];
      return s == null ? t : t + `${e = e.includes("-") ? e : e.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${s};`;
    }, "");
  }
  update(o, [t]) {
    const { style: e } = o.element;
    if (this.ft === void 0) return this.ft = new Set(Object.keys(t)), this.render(t);
    for (const s of this.ft) t[s] == null && (this.ft.delete(s), s.includes("-") ? e.removeProperty(s) : e[s] = null);
    for (const s in t) {
      const i = t[s];
      if (i != null) {
        this.ft.add(s);
        const n = typeof i == "string" && i.endsWith(Re);
        s.includes("-") || n ? e.setProperty(s, n ? i.slice(0, -11) : i, n ? de : "") : e[s] = i;
      }
    }
    return k;
  }
}), Vt = ["#F6E3DC", "#F4E1E3", "#FAF0CF", "#E3ECF6", "#EAE4F4", "#F0EBDD", "#E1F0E5", "#F3E6D8"];
function pe(o) {
  let t = 0;
  for (const e of o) t = t * 31 + e.charCodeAt(0) >>> 0;
  return Vt[t % Vt.length];
}
const K = class K extends v {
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
K.properties = {
  value: { type: Number },
  min: { type: Number },
  max: { type: Number },
  big: { type: Boolean },
  compact: { type: Boolean }
}, K.styles = b`
    .st {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    button {
      width: 44px;
      height: 44px;
      border-radius: 22px;
      border: 1.5px solid #c9d1cc;
      background: #fff;
      font-size: 22px;
      font-weight: 700;
      color: #1a1f1c;
      cursor: pointer;
      padding: 0;
    }
    button.plus {
      background: #14532d;
      border-color: #14532d;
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
      width: 38px;
      height: 38px;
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
let _t = K;
customElements.define("nachschub-stepper", _t);
const Tt = class Tt extends v {
  close() {
    this.dispatchEvent(new CustomEvent("close", { bubbles: !0, composed: !0 }));
  }
  render() {
    return c`<div class="backdrop" @click=${(t) => t.target === t.currentTarget && this.close()}>
      <div class="sheet"><slot></slot></div>
    </div>`;
  }
};
Tt.styles = b`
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
      background: #fff;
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
let ft = Tt;
customElements.define("nachschub-sheet", ft);
function $(o, t, e = 44) {
  const s = t ? { width: `${e}px`, height: `${e}px`, backgroundImage: `url(${t})` } : { width: `${e}px`, height: `${e}px`, background: pe(o.name), fontSize: `${Math.round(e * 0.6)}px` };
  return c`<div class="thumb ${t ? "photo" : ""}" style=${mt(s)}>${t ? l : q(o.symbol)}</div>`;
}
const T = b`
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
    border: 1.5px solid #c9d1cc;
    background: #fff;
    color: #1a1f1c;
    border-radius: 14px;
    padding: 14px 18px;
    font-size: 16px;
    font-weight: 700;
    font-family: inherit;
    cursor: pointer;
  }
  .btn.primary {
    background: #14532d;
    border-color: #14532d;
    color: #fff;
  }
  .btn.danger {
    color: #b42318;
  }
  .btn[disabled] {
    opacity: 0.4;
    cursor: default;
  }
  .chipx {
    border: 1.5px solid #c9d1cc;
    border-radius: 20px;
    height: 40px;
    padding: 0 16px;
    background: #fff;
    color: #1a1f1c;
    font-size: 15px;
    font-weight: 600;
    font-family: inherit;
    cursor: pointer;
  }
  .chipx.on {
    background: #1a1f1c;
    border-color: #1a1f1c;
    color: #fff;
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
    border: 1.5px solid #c9d1cc;
    border-radius: 12px;
    font-family: inherit;
    background: #fff;
    color: #1a1f1c;
  }
`, ue = [
  ...Object.keys(oe).map((o) => dt + o),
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
], G = class G extends v {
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
          data-opt=${e} @click=${() => this._pick(e)}>${this.symbols ? q(e) : e}</button>`)}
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
G.properties = {
  options: { attribute: !1 },
  value: {},
  placeholder: {},
  addLabel: {},
  allowNone: { type: Boolean },
  symbols: { type: Boolean },
  _text: { state: !0 }
}, G.styles = [
  T,
  b`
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
let gt = G;
customElements.define("nachschub-picker", gt);
const Y = class Y extends v {
  constructor() {
    super(), this._init = !1, this._mode = "", this._n = 0, this._stock = 0, this._text = "", this._sym = "", this._sel = [], this._perish = !1, this._newShop = "", this._busy = !1, this._err = "", this.groups = [], this.shops = [], this.items = [], this._mergeTo = "", this._more = !1, this._shield = !0;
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
    this._mode = t, this._err = "", this._n = t === "target" ? e.soll : t === "threshold" ? e.schwelle : t === "pack" ? e.gebinde : e.haltbarkeit_tage ?? 7, this._text = t === "group" ? e.gruppe ?? "" : t === "merge" ? "" : e.name, this._mergeTo = "", this._sym = e.symbol, this._sel = [...e.laeden], this._perish = e.verderblich, this._newShop = "";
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
    return this._mode === "target" || this._mode === "pack" ? this._n >= 1 : this._mode === "name_symbol" ? this._text.trim() !== "" : this._mode === "merge" ? this._mergeTo !== "" : !0;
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
    e && await this._guard(async () => this.api.setPhoto(this.item.id, await se(e)));
  }
  _toggleShop(t) {
    this._sel = this._sel.includes(t) ? this._sel.filter((e) => e !== t) : [...this._sel, t];
  }
  _addShop() {
    const t = this._newShop.trim();
    t && (this._sel.includes(t) || (this._sel = [...this._sel, t]), this._newShop = "");
  }
  _sub() {
    const t = this.item, e = this.lang, s = [a("stock_of", e, { a: t.bestand, b: t.soll })], i = he(t.mhd, e);
    return t.mhd && s.push(a("mhd_short", e, { x: i ? i.text : t.mhd })), t.laeden.length && s.push(t.laeden.join(", ")), s.join(" · ");
  }
  _editor() {
    const t = this.lang, e = this._mode, s = e === "target" || e === "threshold" || e === "pack" ? c`<nachschub-stepper big .value=${this._n} .min=${e === "threshold" ? 0 : 1}
            @change=${(i) => this._n = i.detail}></nachschub-stepper>
            ${e === "pack" ? c`<div class="sub">${a("pack_hint", t)}</div>` : l}` : e === "group" ? c`<nachschub-picker data-group .allowNone=${!0} .options=${this.groups} .value=${this._text}
                .placeholder=${a("new_group", t)} .addLabel=${a("add", t)}
                @change=${(i) => this._text = i.detail}></nachschub-picker>` : e === "name_symbol" ? c`<div class="ns"><input class="field" data-field="name" .value=${this._text} placeholder=${a("name", t)}
                  @input=${(i) => this._text = i.target.value} />
                <nachschub-picker data-symbol .symbols=${!0} .options=${ue} .value=${this._sym}
                  .placeholder=${a("new_symbol", t)} .addLabel=${a("add", t)}
                  @change=${(i) => this._sym = i.detail || this.item.symbol}></nachschub-picker>
                <label class="btn photo-btn">${a("photo", t)}
                  <input type="file" accept="image/*" capture="environment" hidden data-photo
                    @change=${(i) => this._pickPhoto(i)} /></label>
                ${this.photo ? c`<button class="btn" data-remove-photo @click=${() => this._guard(() => this.api.setPhoto(this.item.id, ""))}>${a("remove_photo", t)}</button>` : l}</div>` : e === "merge" ? this._mergeBody() : e === "stores" ? c`<div class="chips-wrap">
                    ${[.../* @__PURE__ */ new Set([...this.shops, ...this._sel])].map(
      (i) => c`<button class="chipx ${this._sel.includes(i) ? "on" : ""}" data-shop=${i}
                        @click=${() => this._toggleShop(i)}>${i}</button>`
    )}
                  </div>
                  <div class="row-actions">
                    <input class="field" data-new-shop .value=${this._newShop} placeholder=${a("new_shop", t)}
                      @input=${(i) => this._newShop = i.target.value} />
                    <button class="btn" data-add-shop @click=${() => this._addShop()}>${a("add", t)}</button>
                  </div>
                  <div class="sub">${a("stores_hint", t)}</div>` : c`<div class="sl"><button class="chipx ${this._perish ? "on" : ""}" data-perish
                    @click=${() => this._perish = !this._perish}>${a("perishable", t)}</button>
                  ${this._perish ? c`<div class="mrow"><span>${a("days_n", t, { n: "" }).trim()}</span>
                        <nachschub-stepper big .value=${this._n} .min=${1}
                          @change=${(i) => this._n = i.detail}></nachschub-stepper></div>` : l}</div>`;
    return c`<div class="editor">
      <div class="etitle">${a(e === "stores" ? "stores" : e === "shelf_life" ? "shelf_life" : e, t)}</div>
      ${s}
      <div class="err">${this._err}</div>
      <div class="row-actions">
        <button class="btn" data-cancel @click=${() => this._mode = ""}>${a("cancel", t)}</button>
        <button class="btn primary" data-save ?disabled=${!this._valid() || this._busy}
          @click=${() => this._save()}>${a("save", t)}</button>
      </div>
    </div>`;
  }
  _mergeBody() {
    const t = this.lang, e = this._text.trim().toLowerCase(), s = (this.items ?? []).filter(
      (n) => n.id !== this.item.id && n.status !== "archiviert" && n.name.toLowerCase().includes(e)
    ), i = (this.items ?? []).find((n) => n.id === this._mergeTo);
    return c`<div class="mergebody"><div class="sub">${a("merge_title", t)}</div>
      <input class="field" data-merge-filter .value=${this._text} placeholder=${a("merge_filter", t)}
        @input=${(n) => this._text = n.target.value} />
      <div class="cands">
        ${s.map((n) => c`<button class="chipx ${n.id === this._mergeTo ? "on" : ""}" data-merge-target=${n.id}
          @click=${() => this._mergeTo = n.id}>${q(n.symbol)} ${n.name}</button>`)}
      </div>
      ${i ? c`<div class="sub" data-merge-summary>${a("merge_sum", t, {
      a: this.item.name,
      b: i.name,
      s: this.item.bestand + i.bestand
    })}</div>` : l}</div>`;
  }
  _row(t, e, s) {
    return c`<button class="mrow link" data-action=${t} @click=${() => this._open(t)}>
      <span class="ttl">${e}</span><span class="val">${s} ›</span></button>`;
  }
  render() {
    const t = this.lang, e = this.item;
    return c`<div class="shieldwrap">${this._shield ? c`<div class="guard" data-guard></div>` : l}<nachschub-sheet @close=${() => this._close()}>
      <div class="menu">
        <div class="mhead">
          ${$(e, this.photo, 60)}
          <div class="mtitle"><div class="nm">${e.name}</div><div class="sub">${this._sub()}</div></div>
          <button class="x" data-cancel aria-label=${a("close", t)} @click=${() => this._close()}>✕</button>
        </div>
        ${this._mode ? this._editor() : c`<div class="rows">
              <div class="mrow hl">
                <div><div class="ttl">${a("set_stock", t)}</div><div class="sub">${a("set_stock_sub", t)}</div></div>
                <div class="ctl">
                  <nachschub-stepper .value=${this._stock} .min=${0}
                    @change=${(s) => this._setStockSoon(s.detail)}></nachschub-stepper>
                </div>
              </div>
              ${this._row("target", a("target", t), String(e.soll))}
              ${this._row("stores", a("stores", t), e.laeden.join(", ") || a("stores_hint", t))}
              ${this._row("shelf_life", a("shelf_life", t), e.verderblich ? a("days_n", t, { n: e.haltbarkeit_tage ?? "?" }) : "–")}
              <button class="mrow link" data-action="more" @click=${() => this._more = !this._more}>
                <span class="ttl">${a("more_settings", t)}</span><span class="val">${this._more ? "⌃" : "›"}</span></button>
              ${this._more ? c`<div class="more">
                    ${this._row("threshold", a("threshold", t), String(e.schwelle))}
                    ${this._row("pack", a("pack_size", t), String(e.gebinde))}
                    ${this._row("group", a("group", t), e.gruppe ?? "–")}
                    ${this._row("name_symbol", a("name_symbol", t), e.name)}
                    ${this._row("merge", a("merge", t), "")}
                  </div>` : l}
              <button class="mrow link" data-action="pause" @click=${() => this._setStatus("pausiert")}>
                <span><span class="ttl">${a("pause_title", t)}</span><span class="sub block">${a("pause_sub", t)}</span></span>
                <span class="val">${a("pause", t)} ›</span></button>
              <button class="mrow link danger" data-action="archive" @click=${() => this._setStatus("archiviert")}>
                <span><span class="ttl">${a("archive", t)}</span><span class="sub block">${a("archive_sub", t)}</span></span>
                <span class="val">›</span></button>
              <div class="err">${this._err}</div>
            </div>`}
      </div>
    </nachschub-sheet></div>`;
  }
};
Y.properties = {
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
  _err: { state: !0 }
}, Y.styles = [
  z,
  T,
  b`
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
        color: #3f4a45;
      }
      .sub.block {
        display: block;
      }
      .x {
        width: 40px;
        height: 40px;
        border-radius: 20px;
        border: 0;
        background: #eef0ee;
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
        background: #f8f9f7;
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
        background: #fff;
        width: 100%;
        box-sizing: border-box;
        font-family: inherit;
        font-size: 16px;
        text-align: left;
        color: #1a1f1c;
      }
      .mrow.hl {
        background: #f3f5f2;
      }
      .mrow.link {
        cursor: pointer;
      }
      .mrow.danger .ttl {
        color: var(--n-red);
      }
      .ttl {
        font-weight: 700;
      }
      .val {
        color: #3f4a45;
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
        color: var(--n-red);
        min-height: 1em;
        padding: 0 18px;
      }
      .editor .err {
        padding: 0;
      }
    `
];
let bt = Y;
customElements.define("nachschub-item-menu", bt);
function me(o, t, e, { ms: s = 600, moveTolerancePx: i = 10 } = {}) {
  let n, r = !1, p = !1, h = 0, _ = 0;
  const d = () => {
    n !== void 0 && clearTimeout(n), n = void 0;
  }, m = (it) => {
    const P = it;
    r = !0, p = !1, h = P.clientX, _ = P.clientY, d(), n = setTimeout(() => {
      r && (p = !0, e());
    }, s);
  }, f = (it) => {
    if (!r) return;
    const P = it;
    Math.hypot(P.clientX - h, P.clientY - _) > i && (r = !1, d());
  }, u = () => {
    r && (r = !1, d(), p || t());
  }, g = () => {
    r = !1, d();
  };
  return o.addEventListener("pointerdown", m), o.addEventListener("pointermove", f), o.addEventListener("pointerup", u), o.addEventListener("pointercancel", g), o.addEventListener("pointerleave", g), () => {
    g(), o.removeEventListener("pointerdown", m), o.removeEventListener("pointermove", f), o.removeEventListener("pointerup", u), o.removeEventListener("pointercancel", g), o.removeEventListener("pointerleave", g);
  };
}
class Ue extends HTMLElement {
  connectedCallback() {
    this.detach = me(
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
customElements.define("nachschub-press", Ue);
const Fe = (o) => o.bestand <= o.schwelle, je = (o) => Math.max(0, Math.min(1, o.bestand / Math.max(1, o.soll))), qe = (o) => o.filter((t) => t.status === "aktiv");
function D(o) {
  return [
    ...new Set(o.map((t) => t.gruppe).filter((t) => !!t))
  ].sort((t, e) => t.localeCompare(e));
}
function Kt(o) {
  if (!/^\d+$/.test(o) || ![8, 12, 13, 14].includes(o.length)) return !1;
  const t = [...o].map(Number), e = t.pop();
  return (10 - t.reverse().reduce((i, n, r) => i + n * (r % 2 === 0 ? 3 : 1), 0) % 10) % 10 === e;
}
async function We(o, t) {
  var s, i;
  const e = (s = o == null ? void 0 : o.auth) == null ? void 0 : s.external;
  if (e && typeof e.sendMessage == "function" && typeof e.addCommandHandler == "function") {
    const n = (i = e.config) == null ? void 0 : i.hasBarCodeScanner;
    if (n !== 0 && n !== !1) return Ve(e, t);
  }
  return Ke();
}
function Ve(o, t) {
  return new Promise((e) => {
    let s = !1;
    o.addCommandHandler((i) => {
      var n, r;
      return s ? !1 : (i == null ? void 0 : i.command) === "bar_code/scan_result" ? (s = !0, o.sendMessage({ type: "bar_code/close" }), e({ status: "ok", code: String(((n = i.payload) == null ? void 0 : n.rawValue) ?? "").trim() }), !0) : (i == null ? void 0 : i.command) === "bar_code/aborted" ? (s = !0, e(
        ((r = i.payload) == null ? void 0 : r.reason) === "alternative_options" ? { status: "unavailable" } : { status: "cancelled" }
      ), !0) : !1;
    }), o.sendMessage({
      type: "bar_code/scan",
      payload: {
        title: t.title,
        description: t.description,
        ...t.alternativeLabel ? { alternative_option_label: t.alternativeLabel } : {}
      }
    });
  });
}
async function Ke() {
  var r;
  const o = globalThis.BarcodeDetector;
  if (!o || !((r = navigator == null ? void 0 : navigator.mediaDevices) != null && r.getUserMedia)) return { status: "unavailable" };
  let t;
  try {
    t = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
  } catch {
    return { status: "unavailable" };
  }
  const e = new o({ formats: ["ean_13", "ean_8", "upc_a", "upc_e"] }), s = document.createElement("div");
  s.style.cssText = "position:fixed;inset:0;z-index:1000;background:#000;display:flex;flex-direction:column";
  const i = document.createElement("video");
  i.style.cssText = "flex:1;min-height:0;object-fit:cover", i.setAttribute("playsinline", ""), i.srcObject = t;
  const n = document.createElement("button");
  return n.textContent = "✕", n.style.cssText = "padding:18px;font-size:20px", s.append(i, n), document.body.appendChild(s), await i.play().catch(() => {
  }), new Promise((p) => {
    let h = !1;
    const _ = (m) => {
      h || (h = !0, t.getTracks().forEach((f) => f.stop()), s.remove(), p(m));
    };
    n.onclick = () => _({ status: "cancelled" });
    const d = async () => {
      if (!h) {
        try {
          const m = await e.detect(i);
          if (m.length) return _({ status: "ok", code: String(m[0].rawValue).trim() });
        } catch {
        }
        setTimeout(d, 300);
      }
    };
    d();
  });
}
const Ge = /fleisch|wurst|schinken|milch|sahne|rahm|cream|butter|joghurt|quark|käse|kaese|frisch|fisch|geflügel|salat|obst|gemüse|brot|meat|dairy|cheese|fresh|fish/i, Z = class Z extends v {
  constructor() {
    super(), this.groups = [], this.shops = [], this._name = "", this._symbol = "📦", this._gruppe = "", this._soll = 1, this._schwelle = 0, this._gebinde = 1, this._perish = !1, this._days = 3, this._sel = [], this._newShop = "", this._err = "", this._busy = !1;
  }
  willUpdate(t) {
    var e, s, i, n;
    if (t.has("prefill") && ((e = this.prefill) != null && e.name) && !this._name && (this._name = this.prefill.name), t.has("prefill") && ((s = this.prefill) != null && s.gebinde) && this.prefill.gebinde > 1 && (this._gebinde = this.prefill.gebinde), t.has("prefill") && ((i = this.prefill) != null && i.gruppe) && !this._gruppe) {
      const r = this.prefill.gruppe.toLowerCase();
      this._gruppe = (this.groups ?? []).find((h) => h.toLowerCase() === r) ?? this.prefill.gruppe;
      const p = De[this.prefill.gruppe];
      p && this._symbol === re && (this._symbol = p);
    }
    t.has("prefill") && Ge.test(((n = this.prefill) == null ? void 0 : n.kategorie) ?? "") && (this._perish = !0);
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
        this._photo = await se(e);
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
        const t = this.prefill, e = await this.api.addItem({
          name: this._name.trim(),
          symbol: this._symbol.trim() || "📦",
          ...this._gruppe.trim() ? { gruppe: this._gruppe.trim() } : {},
          soll: this._soll,
          schwelle: this._schwelle,
          ...this._gebinde > 1 ? { gebinde: this._gebinde } : {},
          ...this._perish ? { verderblich: !0, haltbarkeit_tage: this._days } : {},
          ...this._sel.length ? { laeden: this._sel } : {},
          ...t != null && t.ean ? { ean: t.ean } : {},
          ...t != null && t.packung ? { packung: t.packung } : {},
          ...t != null && t.kategorie ? { kategorie: t.kategorie } : {}
        });
        this._photo && await this.api.setPhoto(e.id, this._photo), this.dispatchEvent(new CustomEvent("saved", { bubbles: !0, composed: !0, detail: e })), this._close();
      } catch (t) {
        this._err = t instanceof Error ? t.message : String(t);
      } finally {
        this._busy = !1;
      }
    }
  }
  render() {
    const t = this.lang, e = this.prefill, s = { name: this._name || "?", symbol: this._symbol }, i = [.../* @__PURE__ */ new Set([...this.shops ?? [], ...this._sel])];
    return c`<div class="form">
      <h2>${a("new_item", t)}</h2>
      <div class="card">
        <div class="namerow">
          ${$(s, this._photo, 56)}
          <label class="grow">${a("name", t)}
            <input class="field" data-field="name" .value=${this._name}
              @input=${(n) => this._name = n.target.value} /></label>
        </div>
        <div class="tags">
          ${e != null && e.packung ? c`<span class="tag">${e.packung}</span>` : l}
          ${e != null && e.kategorie ? c`<span class="tag">${e.kategorie}</span>` : l}
          ${this.hint ? c`<span class="hint">${this.hint}</span>` : l}
        </div>
      </div>
      <div class="two">
        <div class="card"><div class="lbl">${a("target", t)}</div>
          <nachschub-stepper compact data-soll .value=${this._soll} .min=${1}
            @change=${(n) => this._soll = n.detail}></nachschub-stepper></div>
        <div class="card"><div class="lbl">${a("threshold_long", t)}</div>
          <nachschub-stepper compact data-schwelle .value=${this._schwelle} .min=${0}
            @change=${(n) => this._schwelle = n.detail}></nachschub-stepper></div>
      </div>
      <div class="card">
        <div class="lbl">${a("stores", t)} (${a("stores_hint", t)})</div>
        <div class="chips-wrap">
          ${i.map((n) => c`<button class="chipx ${this._sel.includes(n) ? "on" : ""}" data-shop=${n}
            @click=${() => this._toggle(n)}>${n}</button>`)}
        </div>
        <div class="row-actions">
          <input class="field" data-new-shop .value=${this._newShop} placeholder=${a("new_shop", t)}
            @input=${(n) => this._newShop = n.target.value} />
          <button class="btn" data-add-shop @click=${() => this._addShop()}>${a("add", t)}</button>
        </div>
      </div>
      <div class="card">
        <button class="chipx ${this._perish ? "on" : ""}" data-perish
          @click=${() => this._perish = !this._perish}>${a("perishable", t)}</button>
        <div class="mrow2" ?hidden=${!this._perish}><span>${a("shelf_default", t)}</span>
          <nachschub-stepper compact data-days .value=${this._days} .min=${1}
            @change=${(n) => this._days = n.detail}></nachschub-stepper></div>
      </div>
      <div class="card">
        <div class="lbl">${a("pack_size", t)}</div>
        <nachschub-stepper compact data-gebinde .value=${this._gebinde} .min=${1}
          @change=${(n) => this._gebinde = n.detail}></nachschub-stepper>
        <div class="hint">${a("pack_hint", t)}</div>
      </div>
      <div class="card">
        <div class="lbl">${a("group", t)}</div>
        <nachschub-picker data-group .allowNone=${!0} .options=${this.groups ?? []} .value=${this._gruppe}
          .placeholder=${a("new_group", t)} .addLabel=${a("add", t)}
          @change=${(n) => this._gruppe = n.detail}></nachschub-picker>
      </div>
      <div class="card">
        <div class="lbl">${a("symbol", t)}</div>
        <nachschub-picker data-symbol .symbols=${!0} .options=${ue} .value=${this._symbol}
          .placeholder=${a("new_symbol", t)} .addLabel=${a("add", t)}
          @change=${(n) => this._symbol = n.detail || "📦"}></nachschub-picker>
      </div>
      <div class="err">${this._err}</div>
      <label class="btn photo">${e != null && e.ean ? a("photo", t) : a("photo_no_barcode", t)}
        <input type="file" accept="image/*" capture="environment" hidden data-photo @change=${(n) => this._pick(n)} /></label>
      <div class="row-actions">
        <button class="btn" data-cancel @click=${() => this._close()}>${a("cancel", t)}</button>
        <button class="btn primary" data-save ?disabled=${!this._valid() || this._busy}
          @click=${() => this._save()}>${a("save", t)}</button>
      </div>
    </div>`;
  }
};
Z.properties = {
  api: { attribute: !1 },
  groups: { attribute: !1 },
  shops: { attribute: !1 },
  lang: {},
  prefill: { attribute: !1 },
  hint: {},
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
  _err: { state: !0 },
  _busy: { state: !0 }
}, Z.styles = [
  z,
  T,
  b`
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
        background: #fff;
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
        color: #3f4a45;
      }
      .lbl {
        font-size: 13px;
        font-weight: 700;
      }
      .two .lbl {
        min-height: 2.4em;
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
        background: #e8ebe8;
        border-radius: 10px;
        padding: 4px 10px;
        font-size: 13px;
        font-weight: 600;
      }
      .hint {
        font-size: 13px;
        color: #3f4a45;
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
        color: var(--n-red);
      }
    `
];
let vt = Z;
customElements.define("nachschub-artikel-form", vt);
const X = class X extends v {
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
    const t = this.lang, e = await We((s = this.api) == null ? void 0 : s.hass, {
      title: a("scan_title", t),
      description: a("scan_desc", t),
      alternativeLabel: a("manual_ean", t)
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
    if (!Kt(this._ean)) {
      this._err = a("invalid_ean", this.lang), this._step = "manual";
      return;
    }
    this._step = "lookup", this._err = "";
    try {
      this._lookup = await this.api.lookupBarcode(this._ean);
      const e = (t = this._lookup) == null ? void 0 : t.known_item_id;
      if (e && this.mode === "buy") {
        this.dispatchEvent(new CustomEvent("item-scanned", { detail: e, bubbles: !0, composed: !0 })), this._close();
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
    return e != null && e.variable ? a("hint_variable", t) : e != null && e.lookup_failed ? a("hint_offline", t) : e != null && e.product ? a("from_off", t) : a("hint_not_found", t);
  }
  async _reactivate(t) {
    try {
      await this.api.updateItem(t, { status: "aktiv" }), this._close();
    } catch (e) {
      this._err = e instanceof Error ? e.message : String(e);
    }
  }
  async _assignTo(t) {
    try {
      await this.api.addEan(t, this._ean), this.mode === "buy" && this.dispatchEvent(new CustomEvent("item-scanned", { detail: t, bubbles: !0, composed: !0 })), this._close();
    } catch (e) {
      this._err = e instanceof Error ? e.message : String(e);
    }
  }
  _assign() {
    const t = this.lang, e = this._filter.trim().toLowerCase(), s = this.items.filter((i) => i.status !== "archiviert" && i.name.toLowerCase().includes(e));
    return c`<div class="manual"><div>${a("assign_title", t, { ean: this._ean })}</div>
      <input data-assign-filter .value=${this._filter} placeholder=${a("merge_filter", t)}
        @input=${(i) => this._filter = i.target.value} />
      <div class="cands">${s.map((i) => c`<button data-assign-to=${i.id} @click=${() => this._assignTo(i.id)}>${q(i.symbol)} ${i.name}</button>`)}</div>
      <div class="err">${this._err}</div>
      <div class="buttons"><button data-back @click=${() => this._step = "form"}>${a("cancel", t)}</button></div>
    </div>`;
  }
  _known() {
    const t = this.lang, e = this._lookup.known_item_id, s = this.items.find((i) => i.id === e);
    return c`<div class="known">
      <div>${a("known_item", t, { name: (s == null ? void 0 : s.name) ?? e })}</div>
      <div class="err">${this._err}</div>
      <div class="buttons">
        ${s && s.status !== "aktiv" ? c`<button data-reactivate class="primary" @click=${() => this._reactivate(e)}>${a("reactivate", t)}</button>` : ""}
        ${this.openable ? c`<button data-open @click=${() => {
      this.dispatchEvent(new CustomEvent("open-item", { detail: e, bubbles: !0, composed: !0 })), this._close();
    }}>${a("open", t)}</button>` : ""}
        <button data-cancel @click=${() => this._close()}>${a("cancel", t)}</button>
      </div>
    </div>`;
  }
  _manual() {
    const t = this.lang;
    return c`<div class="manual">
      <h2>${a("manual_ean", t)}</h2>
      <input inputmode="numeric" placeholder=${a("ean", t)} .value=${this._ean}
        @input=${(e) => this._ean = e.target.value.trim()} />
      <div class="err">${this._err}</div>
      <div class="buttons">
        <button data-cancel @click=${() => this._close()}>${a("cancel", t)}</button>
        <button data-ok class="primary" ?disabled=${!Kt(this._ean)}
          @click=${() => this._doLookup()}>${a("ok", t)}</button>
      </div>
    </div>`;
  }
  render() {
    var e, s, i, n, r, p, h, _;
    const t = this.lang;
    return c`<div class="flow">
      ${this._step === "manual" ? this._manual() : this._step === "known" ? this._known() : this._step === "assign" ? this._assign() : this._step === "form" ? c`<div class="formwrap"><button class="link" data-assign @click=${() => {
      this._filter = "", this._step = "assign";
    }}>${a("assign_ean", t)}</button>
              <nachschub-artikel-form .api=${this.api} .lang=${t}
                .prefill=${{ name: this._name(), ean: this._ean, packung: ((s = (e = this._lookup) == null ? void 0 : e.product) == null ? void 0 : s.menge) ?? null, gebinde: ((n = (i = this._lookup) == null ? void 0 : i.product) == null ? void 0 : n.gebinde) ?? 1, kategorie: ((p = (r = this._lookup) == null ? void 0 : r.product) == null ? void 0 : p.kategorie) ?? null, gruppe: ((_ = (h = this._lookup) == null ? void 0 : h.product) == null ? void 0 : _.gruppe) ?? null }}
                .shops=${this.shops}
                .hint=${this._hint()}
                .groups=${[...new Set(this.items.map((d) => d.gruppe).filter(Boolean))]}
                @close=${() => this._close()}></nachschub-artikel-form></div>` : c`<div class="wait">${a("looking_up", t)}</div>`}
    </div>`;
  }
};
X.properties = {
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
}, X.styles = [
  z,
  b`
      :host {
        display: block;
        min-width: 0;
      }
      .flow,
      .known,
      .manual {
        background: #fff;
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
        color: var(--n-dark);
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
let $t = X;
customElements.define("nachschub-scan-flow", $t);
const Mt = class Mt extends v {
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.detach = me(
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
    const t = this.item, e = Fe(t), s = he(t.mhd, this.lang), i = this.photo ? { backgroundImage: `url(${this.photo})` } : { background: pe(t.name) };
    return c`
      <div class="tile ${e ? "empty" : "ok"} ${this.pulse ? "pulse" : ""} ${this.counted ? "counted-on" : ""}"
        role="button" aria-label="${t.name}, ${t.bestand} / ${t.soll}">
        <div class="img ${this.photo ? "photo" : ""}" style=${mt(i)}>
          ${this.photo ? l : c`<span class="symbol">${q(t.symbol)}</span>`}
          ${this.inBasket ? c`<span class="pill basket">${a("in_basket_pill", this.lang)}</span>` : this.counted ? c`<span class="pill counted">${a("counted", this.lang)}</span>` : e ? c`<span class="pill empty-pill">${a("empty", this.lang)}</span>` : c`<span class="okdot">✓</span>`}
        </div>
        <div class="name">${t.name}</div>
        <div class="meta">
          <span class="count">${t.bestand} / ${t.soll}</span>
          ${s ? c`<span class="mhd ${s.level}">${s.text}</span>` : l}
        </div>
        <div class="bar"><div style=${mt({ width: `${je(t) * 100}%` })}></div></div>
      </div>
    `;
  }
};
Mt.properties = {
  item: { attribute: !1 },
  photo: {},
  counted: { type: Boolean },
  pulse: { type: Boolean },
  inBasket: { type: Boolean },
  lang: {}
};
let xt = Mt;
customElements.define("nachschub-tile", xt);
const Ye = b`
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
    background: #fff;
    border-radius: 18px;
    padding: 10px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    overflow: hidden;
  }
  .tile.empty {
    border-color: #b42318;
    background: #fff5f3;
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
  .tile .name {
    font-weight: 700;
    font-size: 17px;
    line-height: 1.15;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .tile .meta {
    flex-wrap: wrap;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
  }
  .tile .count {
    font-size: 16px;
    font-weight: 600;
    color: #3f4a45;
    white-space: nowrap;
  }
  .tile.empty .count {
    color: #3f4a45;
  }
  .tile .mhd {
    white-space: nowrap;
    font-size: 12px;
    font-weight: 700;
    border-radius: 9px;
    padding: 2px 9px;
  }
  .tile .mhd.red {
    background: var(--n-red-bg);
    color: var(--n-red);
  }
  .tile .mhd.yellow {
    background: #fdf0c8;
    color: #8a5a00;
  }
  .tile .bar {
    height: 6px;
    border-radius: 3px;
    background: #e3e8e4;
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
class Ze {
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
const Xe = 132;
function Gt(o, t) {
  const e = t > 0 && t <= 520 ? 3 : t > 0 && t <= 900 ? 4 : 1 / 0;
  return Math.min(o || 6, e);
}
const Je = c`<svg class="logo" width="40" height="40" viewBox="0 0 128 128" aria-hidden="true"><rect width="128" height="128" rx="28" fill="#14532D"></rect><rect x="22" y="22" width="40" height="40" rx="9" fill="#E8F3EC"></rect><rect x="66" y="22" width="40" height="40" rx="9" fill="#E8F3EC"></rect><rect x="22" y="66" width="40" height="40" rx="9" fill="#E8F3EC"></rect><rect x="67.5" y="67.5" width="37" height="37" rx="8" fill="none" stroke="#F2C12E" stroke-width="3" stroke-dasharray="6 5"></rect><path d="M86 98 V76 M76 85 L86 75 L96 85" fill="none" stroke="#F2C12E" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></path></svg>`;
function Qe(o) {
  history.pushState(null, "", o), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }));
}
const J = class J extends x {
  constructor() {
    super(), this._lock = new Ze(1500), this._rows = 1, this._group = "", this._counted = /* @__PURE__ */ new Set(), this._pulse = /* @__PURE__ */ new Set(), this._scanning = !1, this._hist = !1, this._adding = !1, this._query = "", this._mhdOnly = !1, this._searching = !1, this._mode = "locked", this._width = 0;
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
    if (!this._lock.tryAcquire(t.id)) return;
    this._flag("_counted", t.id, 1500), this._flag("_pulse", t.id, 400), this._pending = { itemId: t.id, lastId: (i = (s = this._snap) == null ? void 0 : s.recent[0]) == null ? void 0 : i.id }, await this.run(() => this.api.consume(t.id)) || (this._pending = void 0);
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
        return a("hist_consume", e, { name: s, n: t.vorher - t.nachher });
      case "restock":
        return a("hist_restock", e, { name: s });
      case "set_stock":
        return a("hist_set_stock", e, { name: s, n: t.nachher });
      case "undo":
        return a("hist_undo", e, { name: s });
      case "merge":
        return a("hist_merge", e, { name: s, n: t.nachher });
      default:
        return a("hist_check", e, { name: s });
    }
  }
  updated() {
    const t = this.renderRoot.querySelector(".grid");
    t && (t.style.setProperty("--rows", String(this._rows)), t.style.setProperty("--cols", String(Gt(this._config.spalten, this._width))));
  }
  /** Focus synchronously inside the tap: Android WebViews only bind the keyboard then. */
  _openSearch() {
    const t = this.renderRoot.querySelector("[data-search-input]");
    this._searching = !0, t == null || t.focus();
  }
  render() {
    const t = this.lang, e = this._snap, s = e ? qe(e.items) : [], i = this._query.trim().toLowerCase(), n = s.filter((u) => !this._group || u.gruppe === this._group).filter((u) => !this._mhdOnly || !!u.mhd).filter((u) => !i || u.name.toLowerCase().includes(i) || (u.gruppe ?? "").toLowerCase().includes(i)), r = Gt(this._config.spalten, this._width);
    this._mhdOnly && n.sort((u, g) => (u.mhd ?? "").localeCompare(g.mhd ?? ""));
    const p = s.filter((u) => u.mhd), h = (e == null ? void 0 : e.warn_tage) ?? 3, _ = p.filter((u) => O(u.mhd) <= h).length;
    this._rows = Math.max(1, Math.ceil((n.length + 1) / r));
    const d = e ? e.missing.length : 0, m = ((e == null ? void 0 : e.recent) ?? []).slice(0, 5), f = this._config.einkaufen_pfad ?? this._config.navigation_path;
    return c`<div class="root" @pointerdown=${() => this._armLock()}>
      <div class="head">
        ${Je}
        <nachschub-press @press-long=${() => this._scanning = !0}><h1>Vorrat</h1></nachschub-press>
        <div class="chips">
          ${D(s).length ? ["", ...D(s)].map(
      (u) => c`<button class="chip ${this._group === u ? "active" : ""}"
                  @click=${() => this._group = u}>${u === "" ? a("all_groups", t) : u}</button>`
    ) : l}
          ${p.length ? c`<button class="chip mhdchip ${this._mhdOnly ? "active" : ""} ${_ ? "warn" : ""}" data-mhd-filter
                @click=${() => this._mhdOnly = !this._mhdOnly}>${a("mhd_chip", t)}${_ ? ` · ${_}` : ""}</button>` : l}
        </div>
        <div class="search ${this._searching ? "open" : ""}">
          <input data-search-input type="text" inputmode="search" enterkeyhint="search" autocomplete="off"
            autocapitalize="off" spellcheck="false" .value=${this._query} placeholder=${a("search", t)}
            @input=${(u) => this._query = u.target.value} />
          <button data-search-close aria-label=${a("close", t)}
            @click=${() => {
      this._query = "", this._searching = !1;
    }}>✕</button></div>
        <button class="searchbtn ${this._searching ? "gone" : ""}" data-search aria-label=${a("search", t)}
          @click=${() => this._openSearch()}>🔍</button>
        <div class="missing" ?data-some=${d > 0}>
          ${d ? a("missing_n", t, { n: d }) : a("nothing_missing", t)}
        </div>
        ${this._mode !== "free" ? c`<nachschub-press ms="1500" @press-tap=${() => this._toggleLock()} @press-long=${() => this._enterEdit()}>
              <button class="lockbtn ${this._mode}" data-lock data-mode=${this._mode}
                aria-label=${this._mode === "locked" ? a("unlock", t) : a("lock", t)}>${this._mode === "locked" ? "🔒" : this._mode === "edit" ? "✏️" : "🔓"}</button>
            </nachschub-press>` : l}
      </div>
      <div class="notices">
        ${this._mode === "locked" ? c`<div class="banner locked">${a("locked_hint", t)}</div>` : l}
        ${this._mode === "capture" ? c`<div class="banner capture" data-banner="capture">${a("capture_hint", t)}</div>` : l}
        ${this._mode === "edit" ? c`<div class="banner edit" data-banner="edit">${a("edit_hint", t)}</div>` : l}
        ${this._connected ? l : c`<div class="banner">${a("disconnected", t)}</div>`}
        ${this._error ? c`<div class="error">${a("action_failed", t)}: ${this._error}</div>` : l}
      </div>
      <div class="grid ${this._mode === "locked" ? "dim" : ""}">
        ${n.map(
      (u) => c`<nachschub-tile data-id=${u.id} .item=${u} .lang=${t} .photo=${this.photoOf(u)}
            .inBasket=${((e == null ? void 0 : e.basket) ?? []).includes(u.id)} .counted=${this._counted.has(u.id)} .pulse=${this._pulse.has(u.id)}
            @tile-tap=${() => this._tap(u)}
            @tile-long=${() => this._long(u)}></nachschub-tile>`
    )}
        ${e && i && n.length === 0 ? c`<div class="nohits" data-no-hits>${a("no_hits", t)}</div>` : l}
        ${e && (this._mode === "edit" || this._mode === "free") ? c`<button class="addtile" data-add-tile aria-label=${a("add_item", t)}
          @click=${() => this._adding = !0}>+</button>` : l}
      </div>
      <div class="foot">
        <div class="left">
          <div class="bar-slot">
            ${this._bar ? c`<div class="undo-bar"><span class="txt">${this._bar.text}</span>
                  <button @click=${() => this._barRun()}>${a("undo", t)}</button>
                  <svg class="ring" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15"></circle></svg></div>` : l}
          </div>
          ${f && d ? c`<button class="reorder" data-reorder @click=${() => Qe(f)}>${a("reorder_open", t, { n: d })}</button>` : l}
          <div class="hint">${a("hint_vorrat", t)}
            ${m.length ? c`<button class="histbtn" data-history @click=${() => this._hist = !0}>${a("recent", t)} ›</button>` : l}</div>
        </div>
      </div>
      ${this._hist ? c`<nachschub-sheet @close=${() => this._hist = !1}><div class="history">
            <h2>${a("recent", t)}</h2><ul>
              ${m.map(
      (u) => c`<li><div class="txt"><div class="what">${this._describe(u)}</div>
                    <div class="meta">${this._time(u.zeit)} · ${u.quelle}</div></div>
                  ${u.rueckgaengig || u.art === "undo" ? c`<span class="nobtn"></span>` : c`<button @click=${() => this._undo(u.id)}>${a("undo", t)}</button>`}</li>`
    )}</ul></div></nachschub-sheet>` : l}
      ${this._adding ? c`<div class="scan-overlay"><div class="add-wrap"><nachschub-artikel-form .api=${this.api} .lang=${t}
            .groups=${D(s)} .shops=${(e == null ? void 0 : e.shops) ?? []}
            @close=${() => this._adding = !1}></nachschub-artikel-form></div></div>` : l}
      ${this._scanning ? c`<div class="scan-overlay"><nachschub-scan-flow .api=${this.api} .lang=${t}
            .items=${(e == null ? void 0 : e.items) ?? []} .shops=${(e == null ? void 0 : e.shops) ?? []} .openable=${!0}
            @open-item=${(u) => this._menuItem = e == null ? void 0 : e.items.find((g) => g.id === u.detail)}
            @close=${() => this._scanning = !1}></nachschub-scan-flow></div>` : l}
      ${this._menuItem ? c`<nachschub-item-menu .item=${(e == null ? void 0 : e.items.find((u) => u.id === this._menuItem.id)) ?? this._menuItem}
            .api=${this.api} .groups=${D(s)} .shops=${(e == null ? void 0 : e.shops) ?? []} .items=${(e == null ? void 0 : e.items) ?? []}
            .photo=${this.photoOf(this._menuItem)} .lang=${t}
            @status-changed=${(u) => this._statusChanged(u)}
            @close=${() => this._menuItem = void 0}></nachschub-item-menu>` : l}
    </div>`;
  }
};
J.properties = {
  ...x.properties,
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
}, J.styles = [
  z,
  T,
  Ye,
  b`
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
        color: #3f4a45;
      }
      .chips {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }
      .chip.mhdchip.warn:not(.active) {
        color: var(--n-red);
        border-color: var(--n-red);
      }
      .searchbtn {
        margin-left: auto;
        width: 40px;
        height: 40px;
        border-radius: 20px;
        border: 1.5px solid #c9d1cc;
        background: #fff;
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
        border: 1.5px solid #c9d1cc;
        border-radius: 20px;
        background: #fff;
        color: #1a1f1c;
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
        color: #3f4a45;
        font-weight: 600;
      }
      .missing {
        margin-left: 0;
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
      .lockbtn {
        width: 44px;
        height: 44px;
        border-radius: 22px;
        border: 1.5px solid #c9d1cc;
        background: #fff;
        font-size: 20px;
      }
      .lockbtn.locked {
        background: #1a1f1c;
        border-color: #1a1f1c;
      }
      .lockbtn.capture {
        background: #e8f3ec;
        border-color: var(--n-green);
      }
      .lockbtn.edit {
        background: #fff1d6;
        border-color: #e0a100;
      }
      .banner.capture {
        background: #e8f3ec;
        color: var(--n-dark);
      }
      .banner.edit {
        background: #fff1d6;
        color: #8a5a00;
      }
      nachschub-press {
        display: block;
        touch-action: manipulation;
        user-select: none;
        -webkit-user-select: none;
      }
      .banner.locked {
        background: #e8f3ec;
        color: var(--n-dark);
      }
      .grid {
        --cols: 6;
        flex: 1;
        min-height: 0;
        display: grid;
        gap: 14px;
        margin-top: 10px;
        grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
        grid-template-rows: repeat(var(--rows), minmax(${b`${Xe}px`}, 1fr));
        overflow: auto;
      }
      .addtile {
        align-self: start;
        aspect-ratio: 4 / 5;
        max-height: 100%;
        border: 2px dashed #c9d1cc;
        border-radius: 16px;
        background: transparent;
        color: #3f4a45;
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
        align-self: start;
        height: auto;
        aspect-ratio: 4 / 5;
        max-height: 100%;
      }
      .grid.dim {
        opacity: 0.6;
      }
      @container (max-width: 900px) {
        .grid {
          --cols: 4;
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
        .grid nachschub-tile,
        .addtile {
          aspect-ratio: auto;
          max-height: none;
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
        background: #1a1f1c;
        color: #fff;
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
        color: #1a1f1c;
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
        color: #3f4a45;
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
        border-top: 1px solid #eef1ef;
      }
      .history .what {
        font-size: 16px;
        font-weight: 600;
        overflow-wrap: anywhere;
      }
      .history .meta {
        font-size: 13px;
        color: #3f4a45;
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
        border: 1.5px solid #c9d1cc;
        background: #fff;
        color: #1a1f1c;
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
let wt = J;
customElements.define("nachschub-vorrat-card", wt);
const _e = "nachschub-store", ts = () => {
  try {
    return localStorage.getItem(_e) ?? "";
  } catch {
    return "";
  }
}, Q = class Q extends x {
  constructor() {
    super(), this._view = "list", this._menu = !1, this._store = ts(), this._checked = /* @__PURE__ */ new Set();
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
      localStorage.setItem(_e, t);
    } catch {
    }
  }
  /** " · 3" when items are missing for this shop ("" = all), else "". */
  _countLabel(t) {
    const e = this._snap;
    if (!e) return "";
    const s = e.missing.filter((i) => !e.basket.includes(i)).map((i) => this._byId(i)).filter((i) => !!i && (t === "" || i.laeden.length === 0 || i.laeden.includes(t))).length;
    return s > 0 ? ` · ${s}` : "";
  }
  _visibleHere(t) {
    return !this._store || t.laeden.length === 0 || t.laeden.includes(this._store);
  }
  async _bought(t, e) {
    if (!this._connected) return;
    if (await this.run(() => this.api.putInBasket(t.id, e)) && (t.verderblich || t.haltbarkeit_tage !== null)) {
      const i = t.haltbarkeit_tage ?? 5;
      this._mhd = { item: t, days: i, date: pt(ut(/* @__PURE__ */ new Date(), i)) };
    }
  }
  /** Pieces/packs to buy by default: one pack for multi-packs, else up to the target. */
  _packs(t) {
    return t.gebinde > 1 ? 1 : Math.max(1, t.soll - t.bestand);
  }
  _say(t, e) {
    this._toast = { text: t, itemId: e }, clearTimeout(this._toastTimer), e || (this._toastTimer = setTimeout(() => this._toast = void 0, 4e3));
  }
  /** A barcode scanned while shopping: tick the item off. */
  async _scanned(t) {
    var r, p;
    const e = this._byId(t);
    if (!e) return;
    const s = this.lang, i = e.name;
    if (e.status !== "aktiv") return this._say(a("toast_inactive", s, { name: i }));
    const n = a("toast_home", s, { a: e.bestand, b: e.soll });
    if ((r = this._snap) != null && r.basket.includes(t)) return this._say(`${a("toast_in_basket", s, { name: i })} · ${n}`);
    if (!((p = this._snap) != null && p.missing.includes(t))) return this._say(`${a("toast_not_missing", s, { name: i })} · ${n}`, t);
    await this._bought(e), this._say(`${a("toast_bought", s, { name: i })} · ${n}`);
  }
  async _uncheck(t) {
    this._connected && await this.run(() => this.api.takeFromBasket(t.id));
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
    return t.days === "date" ? t.date : pt(ut(/* @__PURE__ */ new Date(), t.days));
  }
  async _saveMhd() {
    const t = this._mhd;
    if (!t) return;
    const e = this._mhdIso();
    this._mhd = void 0, await this.run(() => this.api.updateItem(t.item.id, { mhd: e }));
  }
  _row(t, e) {
    const s = this.lang;
    return c`<div class="row ${e}" data-row=${t.id}>
      ${$(t, this.photoOf(t), 44)}
      <div class="txt">
        <div class="nm">${t.name}</div>
        <div class="sub">${e === "basket" ? a("basket_now", s, { a: t.bestand, b: t.soll, k: t.korb ?? 0 }) : a("have_target", s, { b: t.bestand, s: t.soll })}${t.gebinde > 1 ? " · " + a("pack_of", s, { n: this._packs(t), g: t.gebinde }) : ""}</div>
      </div>
      ${e === "missing" ? c`<div class="qty">${this._packs(t)}</div>` : l}
      <nachschub-press
        @press-tap=${() => e === "missing" ? this._bought(t) : this._uncheck(t)}
        @press-long=${() => e === "missing" && (this._amount = { item: t, n: this._packs(t) })}>
        <button class="check ${e === "basket" ? "done" : ""}" aria-label=${t.name}>${e === "basket" ? "✓" : ""}</button>
      </nachschub-press>
    </div>`;
  }
  _allItems() {
    var s;
    const t = this.lang, e = ((s = this._snap) == null ? void 0 : s.items) ?? [];
    return c`<div class="all-items">
      <button class="btn" data-back @click=${() => this._view = "list"}>←</button>
      ${e.map(
      (i) => c`<div class="row" data-row=${i.id}>
          ${$(i, this.photoOf(i), 44)}
          <div class="txt"><div class="nm">${i.name}</div>
            <div class="sub">${i.status === "aktiv" ? "" : a(i.status === "pausiert" ? "paused" : "archived", t)}</div></div>
          ${i.status === "aktiv" ? c`<button class="btn small" data-pause @click=${() => this.run(() => this.api.updateItem(i.id, { status: "pausiert" }))}>${a("pause", t)}</button>` : c`<button class="btn small" data-reactivate @click=${() => this.run(() => this.api.updateItem(i.id, { status: "aktiv" }))}>${a("reactivate", t)}</button>`}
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
    var n;
    const t = this.lang, e = (((n = this._snap) == null ? void 0 : n.items) ?? []).filter((r) => r.status === "aktiv"), s = e.filter((r) => this._checked.has(r.id)).length, i = (r) => this._checked = new Set(this._checked).add(r);
    return c`<div class="count">
      <div class="count-banner"><span>${a("count_title", t)}</span>
        <span data-progress>${a("checked_n", t, { a: s, b: e.length })}</span></div>
      <div class="progress"><div class="pbar" data-pbar=${e.length ? Math.round(s / e.length * 100) : 0}></div></div>
      <div class="hint">${a("count_hint", t)}</div>
      <div class="count-list">
        ${e.map(
      (r) => c`<div class="row ${this._checked.has(r.id) ? "ok" : ""}" data-row=${r.id}>
            ${$(r, this.photoOf(r), 44)}
            <div class="txt"><div class="nm">${r.name}</div><div class="sub">Soll ${r.soll}</div></div>
            <nachschub-stepper compact .value=${r.bestand} .min=${0}
              @change=${async (p) => {
        await this.run(() => this.api.setStock(r.id, p.detail)) && i(r.id);
      }}></nachschub-stepper>
            <button class="check ${this._checked.has(r.id) ? "done" : ""}" data-ok aria-label="stimmt"
              @click=${async () => {
        await this.run(() => this.api.checkStock(r.id)) && i(r.id);
      }}>${this._checked.has(r.id) ? "✓" : ""}</button>
          </div>`
    )}
      </div>
      <div class="count-foot row-actions">
        <button class="btn" data-finish-count @click=${() => {
      this._view = "list";
    }}>${a("finish", t)}</button>
        <button class="btn primary" data-all-ok @click=${() => this._checkAll()}>${a("all_ok", t)}</button>
      </div>
    </div>`;
  }
  _list() {
    const t = this.lang, e = this._snap, s = e ? e.missing.filter((h) => !e.basket.includes(h)).map((h) => this._byId(h)).filter((h) => !!h) : [], i = s.filter((h) => this._visibleHere(h)), n = s.filter((h) => !this._visibleHere(h)), r = e ? e.basket.map((h) => this._byId(h)).filter((h) => !!h) : [], p = [...new Set(n.flatMap((h) => h.laeden))];
    return c`<div class="lists">
      <div class="section">${a("to_buy", t)} (${i.length})</div>
      <div class="missing-list">${i.map((h) => this._row(h, "missing"))}</div>
      <div class="section">${a("in_basket", t)} (${r.length})</div>
      <div class="basket-list">${r.map((h) => this._row(h, "basket"))}</div>
      <div class="hidden-slot">
        ${n.length ? c`<div class="hidden-note"><span>${a("only_at", t, { n: n.length, shops: p.join(", ") })}</span>
              <button data-show-all @click=${() => this._setStore("")}>${a("show_all", t)}</button></div>` : l}
      </div>
    </div>`;
  }
  render() {
    const t = this.lang, e = this._snap, s = (e == null ? void 0 : e.shops) ?? [], i = (e == null ? void 0 : e.basket.length) ?? 0;
    return c`<div class="root">
      <div class="head">
        <h1>${a("shopping", t)}</h1>
        <div class="hbtns">
          <button class="menu-btn" data-scan-buy aria-label=${a("scan_buy", t)}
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
    }}>${a("add_item", t)}</button>
              <button data-menu-action="scan_item" @click=${() => {
      this._menu = !1, this._view = "scan";
    }}>${a("scan_item", t)}</button>
              <button data-menu-action="count_mode" @click=${() => {
      this._menu = !1, this._checked = /* @__PURE__ */ new Set(), this._view = "count";
    }}>${a("count_mode", t)}</button>
              <button data-menu-action="all_items" @click=${() => {
      this._menu = !1, this._view = "all";
    }}>${a("all_items", t)}</button>
            </div>` : l}
      </div>
      <div class="stores">
        ${s.length && this._view === "list" ? ["", ...s].map((n) => c`<button class="chipx ${this._store === n ? "on" : ""}" data-store=${n}
              @click=${() => this._setStore(n)}>${(n === "" ? a("all", t) : n) + this._countLabel(n)}</button>`) : l}
      </div>
      <div class="notices">
        ${this._connected ? l : c`<div class="banner">${a("disconnected", t)}</div>`}
        ${this._error ? c`<div class="error">${a("action_failed", t)}: ${this._error}</div>` : l}
        ${this._toast ? c`<div class="toast" data-toast><span>${this._toast.text}</span>
              ${this._toast.itemId ? c`<button data-toast-buy @click=${() => {
      const n = this._toast.itemId;
      this._toast = void 0;
      const r = this._byId(n);
      r && this._bought(r);
    }}>${a("buy_anyway", t)}</button>` : l}
              <button data-toast-close aria-label=${a("close", t)} @click=${() => this._toast = void 0}>✕</button></div>` : l}
      </div>
      <div class="body">
        ${this._view === "add" ? c`<nachschub-artikel-form .api=${this.api} .lang=${t} .groups=${D((e == null ? void 0 : e.items) ?? [])}
              .shops=${s} @close=${() => this._view = "list"}></nachschub-artikel-form>` : this._view === "scanbuy" ? c`<nachschub-scan-flow .api=${this.api} .lang=${t} .items=${(e == null ? void 0 : e.items) ?? []} .shops=${s} mode="buy"
                @item-scanned=${(n) => void this._scanned(n.detail)}
                @close=${() => this._view = "list"}></nachschub-scan-flow>` : this._view === "scan" ? c`<nachschub-scan-flow .api=${this.api} .lang=${t} .items=${(e == null ? void 0 : e.items) ?? []} .shops=${s}
                @close=${() => this._view = "list"}></nachschub-scan-flow>` : this._view === "all" ? this._allItems() : this._view === "count" ? this._countView() : this._list()}
      </div>
      <div class="foot-slot">
        ${this._view === "list" ? c`<div class="foot"><div class="hint">${a("shopping_hint", t)}</div>
              <button class="btn primary finish" data-finish ?disabled=${!this._connected || i === 0}
                @click=${() => this.run(() => this.api.finishShopping())}>${a("finish_shopping", t)}</button></div>` : l}
      </div>
      <div class="sheets">
        ${this._amount ? this._amountSheet() : l}
        ${this._mhd ? this._mhdSheet() : l}
      </div>
    </div>`;
  }
  _amountSheet() {
    const t = this.lang, e = this._amount;
    return c`<nachschub-sheet @close=${() => this._amount = void 0}>
      <div class="amount">
        <div class="sheet-head">${$(e.item, this.photoOf(e.item), 52)}
          <div><div class="nm big">${e.item.name}</div><div class="sub">${a("buy_amount_title", t)}</div></div></div>
        <div class="buyrow"><span class="lbl">${a("buy", t)}</span>
          <nachschub-stepper big .value=${e.n} .min=${1}
            @change=${(s) => this._amount = { ...e, n: s.detail }}></nachschub-stepper></div>
        <div class="sub">${e.item.gebinde > 1 ? a("pack_of", t, { n: e.n, g: e.item.gebinde }) : a("buy_note", t, { n: e.n })}</div>
        <div class="row-actions">
          <button class="btn" data-cancel @click=${() => this._amount = void 0}>${a("cancel", t)}</button>
          <button class="btn primary" data-save ?disabled=${e.n < 1} @click=${() => this._saveAmount()}>${a("apply", t)}</button>
        </div>
      </div>
    </nachschub-sheet>`;
  }
  _mhdSheet() {
    const t = this.lang, e = this._mhd, s = [.../* @__PURE__ */ new Set([3, 5, 7, ...typeof e.days == "number" ? [e.days] : []])].sort((h, _) => h - _), i = this._mhdIso(), [n, r, p] = i.split("-").map(Number);
    return c`<nachschub-sheet @close=${() => this._mhd = void 0}>
      <div class="amount">
        <div class="sheet-head">${$(e.item, this.photoOf(e.item), 52)}
          <div><div class="nm big">${e.item.name}</div><div class="sub">${a("expiry_q", t)}</div></div></div>
        <div class="chips-wrap">
          ${s.map((h) => c`<button class="chipx ${e.days === h ? "on" : ""}" data-days=${h}
            @click=${() => this._mhd = { ...e, days: h }}>${a("days_n", t, { n: h })}</button>`)}
          <button class="chipx ${e.days === "date" ? "on" : ""}" data-days="date"
            @click=${() => this._mhd = { ...e, days: "date" }}>${a("date", t)}</button>
        </div>
        ${e.days === "date" ? c`<input class="field" type="date" data-date .value=${e.date}
              @input=${(h) => this._mhd = { ...e, date: h.target.value }} />` : l}
        <div class="sub">${a("expiry_hint", t)}</div>
        <div class="row-actions">
          <button class="btn" data-skip @click=${() => this._mhd = void 0}>${a("skip", t)}</button>
          <button class="btn primary" data-save ?disabled=${!i} @click=${() => this._saveMhd()}>${a("accept_date", t, { d: le(new Date(n, r - 1, p), t) })}</button>
        </div>
      </div>
    </nachschub-sheet>`;
  }
  updated() {
    const t = this.renderRoot.querySelector(".pbar");
    t && (t.style.width = `${t.getAttribute("data-pbar") ?? 0}%`);
  }
};
Q.properties = {
  ...x.properties,
  _view: { state: !0 },
  _menu: { state: !0 },
  _toast: { state: !0 },
  _store: { state: !0 },
  _amount: { state: !0 },
  _mhd: { state: !0 },
  _checked: { state: !0 }
}, Q.styles = [
  z,
  T,
  b`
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
        background: #1a1f1c;
        color: #fff;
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
        background: #fff;
        color: #1a1f1c;
      }
      .toast button[data-toast-close] {
        background: transparent;
        color: #fff;
      }
      .menu-btn {
        width: 48px;
        height: 48px;
        border-radius: 24px;
        border: 1.5px solid #c9d1cc;
        background: #fff;
        font-size: 22px;
        font-weight: 700;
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
      .menu button {
        border: 1px solid #c9d1cc;
        background: #fff;
        border-radius: 10px;
        padding: 12px 14px;
        font-size: 15px;
        text-align: left;
        cursor: pointer;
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
      .row.basket,
      .row.ok {
        background: #e8f6ed;
        border-color: #bfe3cb;
      }
      .row.basket .nm {
        text-decoration: line-through;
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
        color: #3f4a45;
      }
      .qty {
        font-size: 17px;
        font-weight: 700;
        min-width: 28px;
        text-align: center;
      }
      .check {
        width: 56px;
        height: 56px;
        border-radius: 28px;
        border: 2px solid var(--n-green);
        background: #fff;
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
        border: 1.5px dashed #b9c4bc;
        border-radius: 14px;
        padding: 12px 14px;
        font-size: 14px;
        margin-top: 8px;
        color: #3f4a45;
      }
      .hidden-note button {
        border: 0;
        background: none;
        color: var(--n-dark);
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
        color: #3f4a45;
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
        background: #f3f5f2;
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
        background: #dfe5e0;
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
    `
];
let yt = Q;
customElements.define("nachschub-einkaufen-card", yt);
const tt = class tt extends x {
  constructor() {
    super(), this._date = "";
  }
  _open(t) {
    this._edit = t, this._date = t.mhd ?? pt(ut(/* @__PURE__ */ new Date(), 7));
  }
  async _save(t) {
    const e = this._edit;
    e && (this._edit = void 0, await this.run(() => this.api.updateItem(e.id, { mhd: t })));
  }
  updated() {
    const t = !!this._snap && this._rows().length === 0 && !this._config.leer_anzeigen;
    this.toggleAttribute("hidden", t);
  }
  getCardSize() {
    return this.hasAttribute("hidden") ? 0 : 3;
  }
  _rows() {
    var e;
    const t = this._config.tage ?? 7;
    return (((e = this._snap) == null ? void 0 : e.items) ?? []).filter((s) => s.status === "aktiv" && s.mhd).filter((s) => t === void 0 || O(s.mhd) <= t).sort((s, i) => s.mhd.localeCompare(i.mhd));
  }
  _level(t) {
    var s;
    const e = ((s = this._snap) == null ? void 0 : s.warn_tage) ?? 3;
    return t <= 0 ? "red" : t <= e ? "yellow" : "ok";
  }
  _when(t) {
    const e = this.lang;
    return t < 0 ? a("mhd_expired_days", e, { n: -t }) : t === 0 ? a("today", e) : t === 1 ? a("tomorrow", e) : a("mhd_in_days", e, { n: t });
  }
  render() {
    const t = this.lang, e = this._rows();
    return c`<div class="root">
      <h1>${a("mhd_title", t)}</h1>
      ${this._connected ? l : c`<div class="banner">${a("disconnected", t)}</div>`}
      ${this._error ? c`<div class="error">${a("action_failed", t)}: ${this._error}</div>` : l}
      <div class="list">
        ${e.length === 0 && this._snap ? c`<div class="empty" data-empty>${a("mhd_empty", t)}</div>` : l}
        ${e.map((s) => {
      const i = O(s.mhd);
      return c`<button class="row ${this._level(i)}" data-row=${s.id} @click=${() => this._open(s)}>
            ${$(s, this.photoOf(s), 44)}
            <span class="txt"><span class="nm">${s.name}</span>
              <span class="sub">${le(ce(s.mhd), t)} · ${s.bestand} / ${s.soll}</span></span>
            <span class="when">${this._when(i)}</span></button>`;
    })}
      </div>
      ${this._edit ? this._sheet() : l}
    </div>`;
  }
  _sheet() {
    const t = this.lang, e = this._edit;
    return c`<nachschub-sheet @close=${() => this._edit = void 0}>
      <div class="edit">
        <div class="sheet-head">${$(e, this.photoOf(e), 52)}<div class="nm big">${e.name}</div></div>
        <label>${a("mhd_new_date", t)}
          <input class="field" type="date" data-date .value=${this._date}
            @input=${(s) => this._date = s.target.value} /></label>
        <div class="row-actions">
          <button class="btn" data-remove @click=${() => this._save(null)}>${a("mhd_remove", t)}</button>
          <button class="btn primary" data-save ?disabled=${!this._date}
            @click=${() => this._save(this._date)}>${a("save", t)}</button>
        </div>
      </div>
    </nachschub-sheet>`;
  }
};
tt.properties = {
  ...x.properties,
  _edit: { state: !0 },
  _date: { state: !0 }
}, tt.styles = [
  z,
  T,
  b`
      :host([hidden]) {
        display: none;
      }
      :host {
        color: var(--primary-text-color, #1a1f1c);
      }
      .root {
        background: var(--ha-card-background, var(--card-background-color, #f3f5f2));
        border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, #e3e8e4));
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
        border: 1px solid var(--divider-color, #e3e8e4);
        border-left: 6px solid var(--n-green);
        border-radius: 14px;
        padding: 10px 12px;
        font: inherit;
        cursor: pointer;
      }
      .row.yellow {
        border-left-color: #e0a100;
      }
      .row.red {
        border-left-color: var(--n-red);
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
        color: var(--n-red);
      }
      .row.yellow .when {
        color: var(--warning-color, #e0a100);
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
let kt = tt;
customElements.define("nachschub-mhd-card", kt);
const et = class et extends x {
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
    return s < 0 ? a("expired", e) : s === 0 ? a("today", e) : s === 1 ? a("tomorrow", e) : a("mhd_in_days", e, { n: s });
  }
  _row(t) {
    var i;
    const e = t.mhd ? O(t.mhd) : null, s = e === null ? "" : e <= 0 ? "red" : e <= (((i = this._snap) == null ? void 0 : i.warn_tage) ?? 3) ? "yellow" : "";
    return c`<div class="row" data-row=${t.id}>
      ${$(t, this.photoOf(t), 36)}
      <span class="nm">${t.name}</span>
      <span class="mhd ${s}">${this._mhdText(t)}</span>
      <span class="cnt">${t.bestand}</span></div>`;
  }
  render() {
    var _;
    const t = this.lang, e = ((_ = this._snap) == null ? void 0 : _.items.filter((d) => d.status === "aktiv")) ?? [], s = [...new Set(e.map((d) => d.gruppe).filter((d) => !!d))].sort((d, m) => d.localeCompare(m)), i = this._items(), n = /* @__PURE__ */ new Map();
    for (const d of i) {
      const m = d.gruppe ?? "";
      n.set(m, [...n.get(m) ?? [], d]);
    }
    const r = this._mhdFirst ? (d, m) => (d.mhd ?? "9999").localeCompare(m.mhd ?? "9999") || d.name.localeCompare(m.name) : (d, m) => d.name.localeCompare(m.name), p = [...n.keys()].sort((d, m) => d === "" ? 1 : m === "" ? -1 : d.localeCompare(m)), h = this._withEmpty ?? this._config.auch_leere ?? !1;
    return c`<div class="root">
      <div class="head"><h1>${a("stock_title", t)}</h1>
        <input class="field" data-q type="text" autocomplete="off" .value=${this._query}
          placeholder=${a("search", t)}
          @input=${(d) => this._query = d.target.value} /></div>
      <div class="chips">
        ${["", ...s].map((d) => c`<button class="chipx ${this._group === d ? "on" : ""}" data-group=${d}
          @click=${() => this._group = d}>${d === "" ? a("all_groups", t) : d}</button>`)}
        <button class="chipx ${h ? "on" : ""}" data-with-empty
          @click=${() => this._withEmpty = !h}>${a("with_empty", t)}</button>
        <button class="chipx ${this._mhdFirst ? "on" : ""}" data-mhd-first
          @click=${() => this._mhdFirst = !this._mhdFirst}>${a("mhd_first", t)}</button>
      </div>
      ${this._connected ? l : c`<div class="banner">${a("disconnected", t)}</div>`}
      <div class="list">
        ${this._snap && i.length === 0 ? c`<div class="empty" data-empty>${a("stock_empty", t)}</div>` : l}
        ${p.map((d) => c`<div class="grp" data-grp=${d}>
          <div class="gh">${d === "" ? a("no_group", t) : d}</div>
          ${(n.get(d) ?? []).sort(r).map((m) => this._row(m))}</div>`)}
      </div>
    </div>`;
  }
};
et.properties = {
  ...x.properties,
  _query: { state: !0 },
  _group: { state: !0 },
  _withEmpty: { state: !0 },
  _mhdFirst: { state: !0 }
}, et.styles = [
  z,
  T,
  b`
      :host {
        color: var(--primary-text-color, #1a1f1c);
      }
      .root {
        background: var(--ha-card-background, var(--card-background-color, #f3f5f2));
        border: var(--ha-card-border-width, 1px) solid var(--ha-card-border-color, var(--divider-color, #e3e8e4));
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
        height: 36px;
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
        border-top: 1px solid var(--divider-color, #e3e8e4);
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
        color: var(--warning-color, #e0a100);
        font-weight: 700;
      }
      .mhd.red {
        color: var(--n-red);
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
let St = et;
customElements.define("nachschub-bestand-card", St);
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
