/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const qt = globalThis, Ie = qt.ShadowRoot && (qt.ShadyCSS === void 0 || qt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, He = Symbol(), ei = /* @__PURE__ */ new WeakMap();
let Ai = class {
  constructor(t, e, i) {
    if (this._$cssResult$ = !0, i !== He) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (Ie && t === void 0) {
      const i = e !== void 0 && e.length === 1;
      i && (t = ei.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), i && ei.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const ts = (a) => new Ai(typeof a == "string" ? a : a + "", void 0, He), q = (a, ...t) => {
  const e = a.length === 1 ? a[0] : t.reduce((i, s, r) => i + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + a[r + 1], a[0]);
  return new Ai(e, a, He);
}, es = (a, t) => {
  if (Ie) a.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const i = document.createElement("style"), s = qt.litNonce;
    s !== void 0 && i.setAttribute("nonce", s), i.textContent = e.cssText, a.appendChild(i);
  }
}, ii = Ie ? (a) => a : (a) => a instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const i of t.cssRules) e += i.cssText;
  return ts(e);
})(a) : a;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is, defineProperty: ss, getOwnPropertyDescriptor: ns, getOwnPropertyNames: as, getOwnPropertySymbols: rs, getPrototypeOf: os } = Object, ut = globalThis, si = ut.trustedTypes, ls = si ? si.emptyScript : "", pe = ut.reactiveElementPolyfillSupport, Et = (a, t) => a, be = { toAttribute(a, t) {
  switch (t) {
    case Boolean:
      a = a ? ls : null;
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
} }, Si = (a, t) => !is(a, t), ni = { attribute: !0, type: String, converter: be, reflect: !1, useDefault: !1, hasChanged: Si };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), ut.litPropertyMetadata ?? (ut.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let wt = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = ni) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const i = Symbol(), s = this.getPropertyDescriptor(t, i, e);
      s !== void 0 && ss(this.prototype, t, s);
    }
  }
  static getPropertyDescriptor(t, e, i) {
    const { get: s, set: r } = ns(this.prototype, t) ?? { get() {
      return this[e];
    }, set(o) {
      this[e] = o;
    } };
    return { get: s, set(o) {
      const d = s == null ? void 0 : s.call(this);
      r == null || r.call(this, o), this.requestUpdate(t, d, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? ni;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Et("elementProperties"))) return;
    const t = os(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Et("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Et("properties"))) {
      const e = this.properties, i = [...as(e), ...rs(e)];
      for (const s of i) this.createProperty(s, e[s]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const e = litPropertyMetadata.get(t);
      if (e !== void 0) for (const [i, s] of e) this.elementProperties.set(i, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [e, i] of this.elementProperties) {
      const s = this._$Eu(e, i);
      s !== void 0 && this._$Eh.set(s, e);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const i = new Set(t.flat(1 / 0).reverse());
      for (const s of i) e.unshift(ii(s));
    } else t !== void 0 && e.push(ii(t));
    return e;
  }
  static _$Eu(t, e) {
    const i = e.attribute;
    return i === !1 ? void 0 : typeof i == "string" ? i : typeof t == "string" ? t.toLowerCase() : void 0;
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
    for (const i of e.keys()) this.hasOwnProperty(i) && (t.set(i, this[i]), delete this[i]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return es(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    var t;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (t = this._$EO) == null || t.forEach((e) => {
      var i;
      return (i = e.hostConnected) == null ? void 0 : i.call(e);
    });
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    var t;
    (t = this._$EO) == null || t.forEach((e) => {
      var i;
      return (i = e.hostDisconnected) == null ? void 0 : i.call(e);
    });
  }
  attributeChangedCallback(t, e, i) {
    this._$AK(t, i);
  }
  _$ET(t, e) {
    var r;
    const i = this.constructor.elementProperties.get(t), s = this.constructor._$Eu(t, i);
    if (s !== void 0 && i.reflect === !0) {
      const o = (((r = i.converter) == null ? void 0 : r.toAttribute) !== void 0 ? i.converter : be).toAttribute(e, i.type);
      this._$Em = t, o == null ? this.removeAttribute(s) : this.setAttribute(s, o), this._$Em = null;
    }
  }
  _$AK(t, e) {
    var r, o;
    const i = this.constructor, s = i._$Eh.get(t);
    if (s !== void 0 && this._$Em !== s) {
      const d = i.getPropertyOptions(s), c = typeof d.converter == "function" ? { fromAttribute: d.converter } : ((r = d.converter) == null ? void 0 : r.fromAttribute) !== void 0 ? d.converter : be;
      this._$Em = s;
      const $ = c.fromAttribute(e, d.type);
      this[s] = $ ?? ((o = this._$Ej) == null ? void 0 : o.get(s)) ?? $, this._$Em = null;
    }
  }
  requestUpdate(t, e, i, s = !1, r) {
    var o;
    if (t !== void 0) {
      const d = this.constructor;
      if (s === !1 && (r = this[t]), i ?? (i = d.getPropertyOptions(t)), !((i.hasChanged ?? Si)(r, e) || i.useDefault && i.reflect && r === ((o = this._$Ej) == null ? void 0 : o.get(t)) && !this.hasAttribute(d._$Eu(t, i)))) return;
      this.C(t, e, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: i, reflect: s, wrapped: r }, o) {
    i && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t) && (this._$Ej.set(t, o ?? e ?? this[t]), r !== !0 || o !== void 0) || (this._$AL.has(t) || (this.hasUpdated || i || (e = void 0), this._$AL.set(t, e)), s === !0 && this._$Em !== t && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t));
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
    var i;
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [r, o] of this._$Ep) this[r] = o;
        this._$Ep = void 0;
      }
      const s = this.constructor.elementProperties;
      if (s.size > 0) for (const [r, o] of s) {
        const { wrapped: d } = o, c = this[r];
        d !== !0 || this._$AL.has(r) || c === void 0 || this.C(r, void 0, o, c);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), (i = this._$EO) == null || i.forEach((s) => {
        var r;
        return (r = s.hostUpdate) == null ? void 0 : r.call(s);
      }), this.update(e)) : this._$EM();
    } catch (s) {
      throw t = !1, this._$EM(), s;
    }
    t && this._$AE(e);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    var e;
    (e = this._$EO) == null || e.forEach((i) => {
      var s;
      return (s = i.hostUpdated) == null ? void 0 : s.call(i);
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
wt.elementStyles = [], wt.shadowRootOptions = { mode: "open" }, wt[Et("elementProperties")] = /* @__PURE__ */ new Map(), wt[Et("finalized")] = /* @__PURE__ */ new Map(), pe == null || pe({ ReactiveElement: wt }), (ut.reactiveElementVersions ?? (ut.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Mt = globalThis, ai = (a) => a, jt = Mt.trustedTypes, ri = jt ? jt.createPolicy("lit-html", { createHTML: (a) => a }) : void 0, Ei = "$lit$", pt = `lit$${Math.random().toFixed(9).slice(2)}$`, Mi = "?" + pt, cs = `<${Mi}>`, vt = document, Lt = () => vt.createComment(""), Dt = (a) => a === null || typeof a != "object" && typeof a != "function", Fe = Array.isArray, hs = (a) => Fe(a) || typeof (a == null ? void 0 : a[Symbol.iterator]) == "function", ue = `[ 	
\f\r]`, St = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, oi = /-->/g, li = />/g, mt = RegExp(`>|${ue}(?:([^\\s"'>=/]+)(${ue}*=${ue}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), ci = /'/g, hi = /"/g, Ci = /^(?:script|style|textarea|title)$/i, ds = (a) => (t, ...e) => ({ _$litType$: a, strings: t, values: e }), l = ds(1), gt = Symbol.for("lit-noChange"), f = Symbol.for("lit-nothing"), di = /* @__PURE__ */ new WeakMap(), _t = vt.createTreeWalker(vt, 129);
function Bi(a, t) {
  if (!Fe(a) || !a.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return ri !== void 0 ? ri.createHTML(t) : t;
}
const ps = (a, t) => {
  const e = a.length - 1, i = [];
  let s, r = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = St;
  for (let d = 0; d < e; d++) {
    const c = a[d];
    let $, z, m = -1, g = 0;
    for (; g < c.length && (o.lastIndex = g, z = o.exec(c), z !== null); ) g = o.lastIndex, o === St ? z[1] === "!--" ? o = oi : z[1] !== void 0 ? o = li : z[2] !== void 0 ? (Ci.test(z[2]) && (s = RegExp("</" + z[2], "g")), o = mt) : z[3] !== void 0 && (o = mt) : o === mt ? z[0] === ">" ? (o = s ?? St, m = -1) : z[1] === void 0 ? m = -2 : (m = o.lastIndex - z[2].length, $ = z[1], o = z[3] === void 0 ? mt : z[3] === '"' ? hi : ci) : o === hi || o === ci ? o = mt : o === oi || o === li ? o = St : (o = mt, s = void 0);
    const H = o === mt && a[d + 1].startsWith("/>") ? " " : "";
    r += o === St ? c + cs : m >= 0 ? (i.push($), c.slice(0, m) + Ei + c.slice(m) + pt + H) : c + pt + (m === -2 ? d : H);
  }
  return [Bi(a, r + (a[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), i];
};
class Ot {
  constructor({ strings: t, _$litType$: e }, i) {
    let s;
    this.parts = [];
    let r = 0, o = 0;
    const d = t.length - 1, c = this.parts, [$, z] = ps(t, e);
    if (this.el = Ot.createElement($, i), _t.currentNode = this.el.content, e === 2 || e === 3) {
      const m = this.el.content.firstChild;
      m.replaceWith(...m.childNodes);
    }
    for (; (s = _t.nextNode()) !== null && c.length < d; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const m of s.getAttributeNames()) if (m.endsWith(Ei)) {
          const g = z[o++], H = s.getAttribute(m).split(pt), W = /([.?@])?(.*)/.exec(g);
          c.push({ type: 1, index: r, name: W[2], strings: H, ctor: W[1] === "." ? fs : W[1] === "?" ? gs : W[1] === "@" ? ms : le }), s.removeAttribute(m);
        } else m.startsWith(pt) && (c.push({ type: 6, index: r }), s.removeAttribute(m));
        if (Ci.test(s.tagName)) {
          const m = s.textContent.split(pt), g = m.length - 1;
          if (g > 0) {
            s.textContent = jt ? jt.emptyScript : "";
            for (let H = 0; H < g; H++) s.append(m[H], Lt()), _t.nextNode(), c.push({ type: 2, index: ++r });
            s.append(m[g], Lt());
          }
        }
      } else if (s.nodeType === 8) if (s.data === Mi) c.push({ type: 2, index: r });
      else {
        let m = -1;
        for (; (m = s.data.indexOf(pt, m + 1)) !== -1; ) c.push({ type: 7, index: r }), m += pt.length - 1;
      }
      r++;
    }
  }
  static createElement(t, e) {
    const i = vt.createElement("template");
    return i.innerHTML = t, i;
  }
}
function zt(a, t, e = a, i) {
  var o, d;
  if (t === gt) return t;
  let s = i !== void 0 ? (o = e._$Co) == null ? void 0 : o[i] : e._$Cl;
  const r = Dt(t) ? void 0 : t._$litDirective$;
  return (s == null ? void 0 : s.constructor) !== r && ((d = s == null ? void 0 : s._$AO) == null || d.call(s, !1), r === void 0 ? s = void 0 : (s = new r(a), s._$AT(a, e, i)), i !== void 0 ? (e._$Co ?? (e._$Co = []))[i] = s : e._$Cl = s), s !== void 0 && (t = zt(a, s._$AS(a, t.values), s, i)), t;
}
class us {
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
    const { el: { content: e }, parts: i } = this._$AD, s = ((t == null ? void 0 : t.creationScope) ?? vt).importNode(e, !0);
    _t.currentNode = s;
    let r = _t.nextNode(), o = 0, d = 0, c = i[0];
    for (; c !== void 0; ) {
      if (o === c.index) {
        let $;
        c.type === 2 ? $ = new Pt(r, r.nextSibling, this, t) : c.type === 1 ? $ = new c.ctor(r, c.name, c.strings, this, t) : c.type === 6 && ($ = new _s(r, this, t)), this._$AV.push($), c = i[++d];
      }
      o !== (c == null ? void 0 : c.index) && (r = _t.nextNode(), o++);
    }
    return _t.currentNode = vt, s;
  }
  p(t) {
    let e = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(t, i, e), e += i.strings.length - 2) : i._$AI(t[e])), e++;
  }
}
class Pt {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, e, i, s) {
    this.type = 2, this._$AH = f, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = i, this.options = s, this._$Cv = (s == null ? void 0 : s.isConnected) ?? !0;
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
    t = zt(this, t, e), Dt(t) ? t === f || t == null || t === "" ? (this._$AH !== f && this._$AR(), this._$AH = f) : t !== this._$AH && t !== gt && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : hs(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== f && Dt(this._$AH) ? this._$AA.nextSibling.data = t : this.T(vt.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var r;
    const { values: e, _$litType$: i } = t, s = typeof i == "number" ? this._$AC(t) : (i.el === void 0 && (i.el = Ot.createElement(Bi(i.h, i.h[0]), this.options)), i);
    if (((r = this._$AH) == null ? void 0 : r._$AD) === s) this._$AH.p(e);
    else {
      const o = new us(s, this), d = o.u(this.options);
      o.p(e), this.T(d), this._$AH = o;
    }
  }
  _$AC(t) {
    let e = di.get(t.strings);
    return e === void 0 && di.set(t.strings, e = new Ot(t)), e;
  }
  k(t) {
    Fe(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let i, s = 0;
    for (const r of t) s === e.length ? e.push(i = new Pt(this.O(Lt()), this.O(Lt()), this, this.options)) : i = e[s], i._$AI(r), s++;
    s < e.length && (this._$AR(i && i._$AB.nextSibling, s), e.length = s);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, e); t !== this._$AB; ) {
      const s = ai(t).nextSibling;
      ai(t).remove(), t = s;
    }
  }
  setConnected(t) {
    var e;
    this._$AM === void 0 && (this._$Cv = t, (e = this._$AP) == null || e.call(this, t));
  }
}
class le {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, i, s, r) {
    this.type = 1, this._$AH = f, this._$AN = void 0, this.element = t, this.name = e, this._$AM = s, this.options = r, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = f;
  }
  _$AI(t, e = this, i, s) {
    const r = this.strings;
    let o = !1;
    if (r === void 0) t = zt(this, t, e, 0), o = !Dt(t) || t !== this._$AH && t !== gt, o && (this._$AH = t);
    else {
      const d = t;
      let c, $;
      for (t = r[0], c = 0; c < r.length - 1; c++) $ = zt(this, d[i + c], e, c), $ === gt && ($ = this._$AH[c]), o || (o = !Dt($) || $ !== this._$AH[c]), $ === f ? t = f : t !== f && (t += ($ ?? "") + r[c + 1]), this._$AH[c] = $;
    }
    o && !s && this.j(t);
  }
  j(t) {
    t === f ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class fs extends le {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === f ? void 0 : t;
  }
}
class gs extends le {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== f);
  }
}
class ms extends le {
  constructor(t, e, i, s, r) {
    super(t, e, i, s, r), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = zt(this, t, e, 0) ?? f) === gt) return;
    const i = this._$AH, s = t === f && i !== f || t.capture !== i.capture || t.once !== i.once || t.passive !== i.passive, r = t !== f && (i === f || s);
    s && this.element.removeEventListener(this.name, this, i), r && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var e;
    typeof this._$AH == "function" ? this._$AH.call(((e = this.options) == null ? void 0 : e.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class _s {
  constructor(t, e, i) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    zt(this, t);
  }
}
const fe = Mt.litHtmlPolyfillSupport;
fe == null || fe(Ot, Pt), (Mt.litHtmlVersions ?? (Mt.litHtmlVersions = [])).push("3.3.3");
const bs = (a, t, e) => {
  const i = (e == null ? void 0 : e.renderBefore) ?? t;
  let s = i._$litPart$;
  if (s === void 0) {
    const r = (e == null ? void 0 : e.renderBefore) ?? null;
    i._$litPart$ = s = new Pt(t.insertBefore(Lt(), r), r, void 0, e ?? {});
  }
  return s._$AI(a), s;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const bt = globalThis;
let Q = class extends wt {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = bs(e, this.renderRoot, this.renderOptions);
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
    return gt;
  }
};
var zi;
Q._$litElement$ = !0, Q.finalized = !0, (zi = bt.litElementHydrateSupport) == null || zi.call(bt, { LitElement: Q });
const ge = bt.litElementPolyfillSupport;
ge == null || ge({ LitElement: Q });
(bt.litElementVersions ?? (bt.litElementVersions = [])).push("4.2.2");
const pi = "nachschub";
class yt extends Error {
  constructor() {
    super("not connected"), this.name = "NotConnectedError";
  }
}
class ui {
  constructor(t, e, i) {
    this.hass = t, this.geraet = e, this.person = i;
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
    if (!this.connected) throw new yt();
    return this.hass.callService(pi, t, e);
  }
  async callResponse(t, e) {
    if (!this.connected) throw new yt();
    return (await this.hass.callWS({
      type: "call_service",
      domain: pi,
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
  putInBasket(t, e, i) {
    return this.call("put_in_basket", {
      item_id: t,
      ...e !== void 0 ? { menge: e } : {},
      ...i ? { mhd: i } : {},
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
  /** On the list by hand; `person` "" = for everybody. Stock stays. */
  addToList(t, e, i) {
    return this.call("add_to_list", {
      item_id: t,
      ...e !== void 0 ? { menge: e } : {},
      ...i !== void 0 ? { person: i } : this.whose()
    });
  }
  /** Off the list: drops a manual entry, a low item is skipped this time. */
  removeFromList(t) {
    return this.call("remove_from_list", { item_id: t });
  }
  removeWish(t) {
    return this.call("remove_wish", { wish_id: t });
  }
  /** Stock to `menge` (absolute); `mhd` dates the added pieces (own batch). */
  restock(t, e, i) {
    return this.call("restock", {
      item_id: t,
      ...e !== void 0 ? { menge: e } : {},
      ...i ? { mhd: i } : {},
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
    if (!this.connected) throw new yt();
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
    if (!this.connected) throw new yt();
    return (await this.hass.callWS({ type: "nachschub/suggest_groups" })).items;
  }
  lookupBarcode(t) {
    if (!this.connected) throw new yt();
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
class vs {
  constructor() {
    this.data = /* @__PURE__ */ new Map(), this.pending = /* @__PURE__ */ new Set();
  }
  get(t) {
    if (!t.foto_v) return;
    const e = this.data.get(t.id);
    return e && e.v === t.foto_v ? e.url : void 0;
  }
  async sync(t, e, i) {
    const s = t.filter(
      (r) => {
        var o;
        return r.foto_v > 0 && ((o = this.data.get(r.id)) == null ? void 0 : o.v) !== r.foto_v && !this.pending.has(r.id + ":" + r.foto_v);
      }
    );
    if (s.length) {
      s.forEach((r) => this.pending.add(r.id + ":" + r.foto_v));
      try {
        const r = await e.getPhotos(s.map((o) => o.id));
        for (const o of s)
          r[o.id] && this.data.set(o.id, { v: o.foto_v, url: r[o.id] });
        i();
      } catch {
      } finally {
        s.forEach((r) => this.pending.delete(r.id + ":" + r.foto_v));
      }
    }
  }
}
async function Ti(a, t = 256, e = 0.8) {
  const i = await createImageBitmap(a), s = Math.min(1, t / Math.max(i.width, i.height)), r = document.createElement("canvas");
  return r.width = Math.round(i.width * s), r.height = Math.round(i.height * s), r.getContext("2d").drawImage(i, 0, 0, r.width, r.height), r.toDataURL("image/jpeg", e);
}
const Ve = class Ve extends Q {
  constructor() {
    super(), this._config = {}, this.photos = new vs(), this._subscribing = !1, this._wasConnected = !1, this._error = "", this._connected = !0;
    for (const t of ["keydown", "keyup", "keypress"])
      this.addEventListener(t, (e) => {
        const i = e.composedPath()[0];
        i && (i.tagName === "INPUT" || i.tagName === "TEXTAREA") && e.stopPropagation();
      });
  }
  setConfig(t) {
    this._config = t ?? {}, this.requestUpdate(), this.api && (this.api = new ui(this.api.hass, this._config.geraet, this._config.person), this._unsub && this._subscribe());
  }
  getCardSize() {
    return 6;
  }
  set hass(t) {
    this.api ? this.api.hass = t : this.api = new ui(t, this._config.geraet, this._config.person);
    const e = this.api.connected;
    this._connected = e, e && (!this._unsub || !this._wasConnected) && this._subscribe(), this._wasConnected = e, this.onHass(t);
  }
  /** every hass update (states changed): e.g. the shopping card follows the zone */
  onHass(t) {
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
    if (t instanceof yt) return;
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
Ve.properties = {
  _snap: { state: !0 },
  _error: { state: !0 },
  _connected: { state: !0 }
};
let lt = Ve;
function Li(a, t, e, { ms: i = 600, moveTolerancePx: s = 10, onStart: r, onEnd: o } = {}) {
  let d, c = !1, $ = !1, z = 0, m = 0;
  const g = () => {
    d !== void 0 && clearTimeout(d), d = void 0;
  }, H = (Z) => {
    const K = Z;
    c = !0, $ = !1, z = K.clientX, m = K.clientY, g(), r == null || r(), d = setTimeout(() => {
      c && ($ = !0, o == null || o(), e());
    }, i);
  }, W = (Z) => {
    if (!c) return;
    const K = Z;
    Math.hypot(K.clientX - z, K.clientY - m) > s && (c = !1, g(), o == null || o());
  }, at = () => {
    c && (c = !1, g(), o == null || o(), $ || t());
  }, J = () => {
    c = !1, g(), o == null || o();
  };
  return a.addEventListener("pointerdown", H), a.addEventListener("pointermove", W), a.addEventListener("pointerup", at), a.addEventListener("pointercancel", J), a.addEventListener("pointerleave", J), () => {
    J(), a.removeEventListener("pointerdown", H), a.removeEventListener("pointermove", W), a.removeEventListener("pointerup", at), a.removeEventListener("pointercancel", J), a.removeEventListener("pointerleave", J);
  };
}
let ve = !1;
if (typeof window < "u") {
  window.addEventListener("pointerdown", () => ve = !0, !0);
  for (const a of ["pointerup", "pointercancel"]) window.addEventListener(a, () => ve = !1, !0);
}
function Re(a, t = 400) {
  let e;
  const i = () => {
    window.removeEventListener("pointerup", i, !0), window.removeEventListener("pointercancel", i, !0), e = setTimeout(a, t);
  };
  return ve ? (window.addEventListener("pointerup", i, !0), window.addEventListener("pointercancel", i, !0)) : i(), () => {
    clearTimeout(e), window.removeEventListener("pointerup", i, !0), window.removeEventListener("pointercancel", i, !0);
  };
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Di = { ATTRIBUTE: 1, CHILD: 2 }, qe = (a) => (...t) => ({ _$litDirective$: a, values: t });
let Oi = class {
  constructor(t) {
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AT(t, e, i) {
    this._$Ct = t, this._$AM = e, this._$Ci = i;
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
class Wt extends Oi {
  constructor(t) {
    if (super(t), this.it = f, t.type !== Di.CHILD) throw Error(this.constructor.directiveName + "() can only be used in child bindings");
  }
  render(t) {
    if (t === f || t == null) return this._t = void 0, this.it = t;
    if (t === gt) return t;
    if (typeof t != "string") throw Error(this.constructor.directiveName + "() called with a non-string value");
    if (t === this.it) return this._t;
    this.it = t;
    const e = [t];
    return e.raw = e, this._t = { _$litType$: this.constructor.resultType, strings: e, values: [] };
  }
}
Wt.directiveName = "unsafeHTML", Wt.resultType = 1;
const xs = qe(Wt);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
let xe = class extends Wt {
};
xe.directiveName = "unsafeSVG", xe.resultType = 2;
const ks = qe(xe), Ue = {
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
  zahnpasta: '<path d="M12 36 46 24l4 12-34 12z" fill="#fff"/><path d="M12 36l34-12" stroke="#1e88e5" stroke-width="0"/><path d="M10 34 18 32 22 46 12 50z" fill="#1e88e5"/><rect x="46" y="20" width="10" height="16" rx="2" transform="rotate(-20 51 28)" fill="#e53935"/><path d="M22 36l22-8" stroke="#1e88e5" stroke-width="4" stroke-linecap="round"/>',
  // popular product types (neutral pictograms, no brand logos or trade dress)
  nussnougat: '<rect x="18" y="6" width="28" height="9" rx="3" fill="#eceff1"/><rect x="14" y="15" width="36" height="43" rx="8" fill="#6d4c41"/><rect x="14" y="27" width="36" height="20" fill="#fff8e1"/><ellipse cx="28" cy="37" rx="5" ry="6" fill="#a1662f"/><path d="M28 31c-2-3 0-6 3-6" stroke="#5d4037" stroke-width="2" fill="none"/><path d="M36 41c4-6 8-6 10-3" stroke="#6d4c41" stroke-width="3" fill="none" stroke-linecap="round"/>',
  cola: '<rect x="27" y="3" width="10" height="6" rx="2" fill="#9e9e9e"/><path d="M27 9h10v6l6 9v30a4 4 0 0 1-4 4H25a4 4 0 0 1-4-4V24l6-9z" fill="#3e2723"/><path d="M21 30h22v12H21z" fill="#eceff1"/><path d="M25 36h14" stroke="#90a4ae" stroke-width="3" stroke-linecap="round"/><circle cx="29" cy="50" r="1.6" fill="#8d6e63"/><circle cx="35" cy="47" r="1.3" fill="#8d6e63"/><circle cx="33" cy="53" r="1.1" fill="#8d6e63"/>',
  limodose: '<rect x="20" y="8" width="24" height="5" rx="2" fill="#b0bec5"/><path d="M19 13h26v40a5 5 0 0 1-5 5H24a5 5 0 0 1-5-5z" fill="#ff9800"/><path d="M19 22h26v8H19z" fill="#ffe0b2"/><circle cx="27" cy="40" r="3" fill="#fff3e0"/><circle cx="36" cy="45" r="2.2" fill="#fff3e0"/><circle cx="31" cy="49" r="1.6" fill="#fff3e0"/>',
  bier: '<rect x="27" y="3" width="10" height="5" rx="1.5" fill="#fbc02d"/><rect x="28" y="8" width="8" height="12" fill="#6d4c41"/><path d="M28 20h8l5 9v26a3 3 0 0 1-3 3H26a3 3 0 0 1-3-3V29z" fill="#795548"/><ellipse cx="32" cy="41" rx="8" ry="7" fill="#fff8e1"/><path d="M28 41h8" stroke="#a1887f" stroke-width="2"/>',
  wein: '<rect x="28" y="3" width="8" height="10" rx="1.5" fill="#880e4f"/><path d="M28 13h8v6c6 3 8 7 8 12v24a3 3 0 0 1-3 3H23a3 3 0 0 1-3-3V31c0-5 2-9 8-12z" fill="#4a148c"/><rect x="22" y="34" width="20" height="14" rx="2" fill="#f3e5f5"/><path d="M28 39c2 3 6 3 8 0" stroke="#7b1fa2" stroke-width="2" fill="none"/>',
  senf: '<path d="M24 10h16l4 40H20z" fill="#fdd835"/><rect x="20" y="50" width="24" height="5" rx="1" fill="#f9a825"/><path d="M28 4h8l2 6H26z" fill="#fff"/><rect x="23" y="22" width="18" height="14" rx="2" fill="#fff"/><circle cx="32" cy="29" r="4" fill="#f9a825"/>',
  mayo: '<path d="M24 10h16l4 40H20z" fill="#fffde7"/><rect x="20" y="50" width="24" height="5" rx="1" fill="#e0e0e0"/><path d="M28 4h8l2 6H26z" fill="#1e88e5"/><rect x="23" y="22" width="18" height="14" rx="2" fill="#1e88e5"/><ellipse cx="32" cy="29" rx="5" ry="3.5" fill="#fff59d"/>',
  muesli: '<rect x="14" y="8" width="36" height="50" rx="3" fill="#ffb74d"/><rect x="14" y="8" width="36" height="9" rx="3" fill="#ef6c00"/><path d="M20 34h24c0 10-5 16-12 16s-12-6-12-16z" fill="#fff"/><circle cx="26" cy="32" r="3" fill="#d7a35c"/><circle cx="32" cy="30" r="3" fill="#e57373"/><circle cx="38" cy="32" r="3" fill="#d7a35c"/><circle cx="31" cy="35" r="2.5" fill="#c58b3e"/>',
  toast: '<path d="M14 26c-6-2-6-14 4-16h28c10 2 10 14 4 16v28a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3z" fill="#e0a05a"/><path d="M18 27c-3-1-3-11 3-12h22c6 1 6 11 3 12v25H18z" fill="#fff3d6"/>',
  gummibaer: '<circle cx="24" cy="14" r="5" fill="#e53935"/><circle cx="40" cy="14" r="5" fill="#e53935"/><circle cx="32" cy="22" r="11" fill="#e53935"/><ellipse cx="32" cy="43" rx="13" ry="15" fill="#e53935"/><circle cx="20" cy="38" r="5" fill="#e53935"/><circle cx="44" cy="38" r="5" fill="#e53935"/><circle cx="23" cy="56" r="5" fill="#e53935"/><circle cx="41" cy="56" r="5" fill="#e53935"/><ellipse cx="27" cy="36" rx="3" ry="5" fill="#fff" opacity=".35"/>',
  chips: '<path d="M14 8h36l-3 8 3 6-2 30 2 6H14l2-6-2-30 3-6z" fill="#fbc02d"/><path d="M14 8l3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4" stroke="#f57f17" stroke-width="2" fill="none"/><ellipse cx="28" cy="36" rx="9" ry="7" transform="rotate(-20 28 36)" fill="#ffe082"/><ellipse cx="38" cy="42" rx="8" ry="6" transform="rotate(25 38 42)" fill="#ffecb3"/>',
  chipsrolle: '<rect x="20" y="6" width="24" height="6" rx="3" fill="#9e9e9e"/><rect x="20" y="10" width="24" height="48" rx="4" fill="#43a047"/><rect x="20" y="24" width="24" height="18" fill="#c8e6c9"/><ellipse cx="32" cy="33" rx="8" ry="5" fill="#fbc02d"/><ellipse cx="32" cy="33" rx="8" ry="5" fill="none" stroke="#f57f17" stroke-width="1"/>',
  kekse: '<circle cx="24" cy="38" r="14" fill="#d7a35c"/><circle cx="20" cy="34" r="2" fill="#5d4037"/><circle cx="28" cy="42" r="2" fill="#5d4037"/><circle cx="24" cy="46" r="1.6" fill="#5d4037"/><rect x="32" y="14" width="24" height="18" rx="3" fill="#f0c27b"/><path d="M36 18v10M41 18v10M46 18v10M51 18v10" stroke="#d7a35c" stroke-width="2"/>',
  tee: '<path d="M46 30h4a6 6 0 0 1 0 12h-5" stroke="#1e88e5" stroke-width="4" fill="none"/><path d="M10 26h36v14a14 14 0 0 1-14 14h-8a14 14 0 0 1-14-14z" fill="#42a5f5"/><ellipse cx="28" cy="27" rx="16" ry="3" fill="#bf7a3a"/><path d="M36 27V12" stroke="#9e9e9e" stroke-width="1.5"/><rect x="31" y="4" width="10" height="9" rx="1" fill="#66bb6a"/><path d="M14 58h28" stroke="#1e88e5" stroke-width="3" stroke-linecap="round"/>',
  kapsel: '<path d="M18 22h28l-6 24H24z" fill="#8d6e63"/><ellipse cx="32" cy="22" rx="16" ry="5" fill="#bcaaa4"/><ellipse cx="32" cy="22" rx="11" ry="3" fill="#d7ccc8"/><path d="M24 46h16v4a8 3 0 0 1-16 0z" fill="#6d4c41"/>',
  pizza: '<circle cx="32" cy="32" r="24" fill="#e0a05a"/><circle cx="32" cy="32" r="19" fill="#e53935"/><path d="M18 26c4 2 8 0 10 4s6 4 10 2 8 2 8 6" stroke="#fff59d" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="24" cy="38" r="3.5" fill="#8e2a1f"/><circle cx="38" cy="24" r="3.5" fill="#8e2a1f"/><circle cx="40" cy="42" r="3.5" fill="#8e2a1f"/><path d="M28 22l2 2M44 34l-2 2" stroke="#43a047" stroke-width="2.5" stroke-linecap="round"/>',
  fischstaebchen: '<rect x="8" y="14" width="40" height="10" rx="3" fill="#f0a830" transform="rotate(-8 28 19)"/><rect x="14" y="28" width="40" height="10" rx="3" fill="#e69520"/><rect x="10" y="42" width="40" height="10" rx="3" fill="#f0a830" transform="rotate(6 30 47)"/><circle cx="20" cy="33" r="1.2" fill="#b86e10"/><circle cx="34" cy="31" r="1.2" fill="#b86e10"/><circle cx="44" cy="35" r="1.2" fill="#b86e10"/>',
  bruehe: '<path d="M12 28 32 18l20 10-20 10z" fill="#ffd54f"/><path d="M12 28v14l20 10V38z" fill="#ffb300"/><path d="M52 28v14L32 52V38z" fill="#ff8f00"/><path d="M22 31l10 5 10-5" stroke="#fff8e1" stroke-width="2" fill="none"/>',
  eis: '<path d="M20 30h24L32 60z" fill="#d7a35c"/><path d="M24 36l12 12M28 32l12 12M40 36 28 48" stroke="#b07c3a" stroke-width="1.5"/><circle cx="26" cy="24" r="9" fill="#f8bbd0"/><circle cx="38" cy="24" r="9" fill="#fff3e0"/><circle cx="32" cy="14" r="9" fill="#795548"/>',
  frischkaese: '<path d="M10 30h44l-4 24H14z" fill="#64b5f6"/><rect x="8" y="24" width="48" height="8" rx="3" fill="#1e88e5"/><path d="M20 22c3-7 21-7 24 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="18" y="37" width="28" height="10" rx="2" fill="#fff"/><path d="M24 42h16" stroke="#90caf9" stroke-width="3" stroke-linecap="round"/>',
  tabs: '<rect x="12" y="20" width="22" height="16" rx="3" fill="#e3f2fd"/><rect x="12" y="28" width="22" height="8" rx="3" fill="#1e88e5"/><circle cx="23" cy="28" r="3.5" fill="#e53935"/><rect x="30" y="34" width="22" height="16" rx="3" fill="#e3f2fd"/><rect x="30" y="42" width="22" height="8" rx="3" fill="#43a047"/><circle cx="41" cy="42" r="3.5" fill="#e53935"/>',
  taschentuecher: '<rect x="10" y="28" width="44" height="26" rx="4" fill="#4fc3f7"/><rect x="10" y="44" width="44" height="10" rx="4" fill="#0288d1"/><ellipse cx="32" cy="32" rx="10" ry="3" fill="#01579b"/><path d="M24 32c0-10 4-18 8-21 4 3 8 11 8 21z" fill="#fff" stroke="#90a4ae" stroke-width="1.5" stroke-linejoin="round"/>',
  deo: '<rect x="24" y="4" width="16" height="10" rx="4" fill="#90a4ae"/><rect x="22" y="14" width="20" height="44" rx="6" fill="#26c6da"/><rect x="22" y="28" width="20" height="14" fill="#fff"/><path d="M28 35h8" stroke="#00838f" stroke-width="3" stroke-linecap="round"/>',
  tierfutter: '<path d="M8 40h48l-4 14H12z" fill="#8d6e63"/><ellipse cx="32" cy="40" rx="24" ry="5" fill="#a1887f"/><ellipse cx="32" cy="38" rx="18" ry="3.5" fill="#6d4c41"/><ellipse cx="32" cy="24" rx="6" ry="5" fill="#ff8a65"/><circle cx="22" cy="16" r="3.5" fill="#ff8a65"/><circle cx="29" cy="11" r="3.5" fill="#ff8a65"/><circle cx="36" cy="11" r="3.5" fill="#ff8a65"/><circle cx="42" cy="16" r="3.5" fill="#ff8a65"/>'
}, At = "nachschub:", ws = {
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
}, Kt = "📦";
function et(a) {
  const t = a ?? "";
  if (!t.startsWith(At)) return t;
  const e = Ue[t.slice(At.length)];
  return e ? l`<svg viewBox="0 0 64 64" width="1em" height="1em" style="display:inline-block;vertical-align:-0.12em" aria-hidden="true">${ks(e)}</svg>` : Kt;
}
const ys = [
  [/nutella|nusspli|nudossi|nuss.?nougat|schoko.?creme|haselnuss.?creme|brotaufstrich/, "nussnougat"],
  [/fischstaebchen|fish.?fingers|iglo|kaeptn/, "fischstaebchen"],
  [/pizza|ristorante|wagner|flammkuchen/, "pizza"],
  [/ketchup|heinz|develey|curry.?gewuerz/, "ketchup"],
  [/mayo|remoulade|aioli/, "mayo"],
  [/senf|loewensenf|thomy|mostrich/, "senf"],
  [/kapsel|nespresso|dolce.?gusto|tassimo|kaffeepads|senseo/, "kapsel"],
  [/kaffee|espresso|jacobs|tchibo|dallmayr|lavazza|crema/, "kaffee"],
  [/\btee\b|teebeutel|kraeutertee|teekanne|messmer|pfefferminz|kamille|rooibos|earl.?grey/, "tee"],
  [/muesli|cornflakes|kellogg|haferflocken|knusper|granola|cerealien|froot|smacks/, "muesli"],
  [/toast|sandwich/, "toast"],
  [/haribo|gummibaer|fruchtgummi|goldbaer|katjes|lakritz/, "gummibaer"],
  [/pringles/, "chipsrolle"],
  [/chips|funny.?frisch|\bchio\b|lorenz|crunchips|tortilla.?chips|nachos|flips/, "chips"],
  [/keks|leibniz|prinzen.?rolle|butterkeks|cookies|oreo|waffeln|bahlsen/, "kekse"],
  [/\beis\b|eiscreme|magnum|langnese|cornetto|schoeller|ben.?jerry/, "eis"],
  [/schokolade|milka|ritter.?sport|lindt|kinder.?(?:riegel|schokolade|country|bueno|pingui)|schokoriegel|snickers|twix|mars\b|kitkat/, "schokolade"],
  [/frischkaese|philadelphia|exquisa|buko|almette/, "frischkaese"],
  [/bruehe|bouillon|maggi|knorr|bruehwuerfel|\bfond\b/, "bruehe"],
  [/cola|pepsi|\bafri\b|fritz.?kola/, "cola"],
  [/fanta|sprite|mezzo|red.?bull|energy|limo|limonade|spezi|schorle|eistee|bionade|club.?mate/, "limodose"],
  [/\bbier\b|pils|weizenbier|hefeweizen|weissbier|helles|radler|alster|\bbeck|krombacher|warsteiner|bitburger|paulaner|augustiner|erdinger/, "bier"],
  [/\bwein\b|rotwein|weisswein|\brose\b|riesling|sekt|prosecco|merlot|grauburgunder/, "wein"],
  [/spuelmaschin|tabs|finish|somat|klarspueler/, "tabs"],
  [/taschentuch|taschentuecher|tempo|kleenex|zewa.?softis/, "taschentuecher"],
  [/\bdeo\b|deodorant|rexona|\baxe\b|antitranspirant/, "deo"],
  [/katzenfutter|hundefutter|whiskas|felix|sheba|pedigree|frolic|tierfutter|leckerli/, "tierfutter"],
  [/zahnpasta|zahncreme|elmex|blend.?a.?med|colgate|sensodyne/, "zahnpasta"]
], $s = (a) => a.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
function zs(...a) {
  const t = $s(a.filter(Boolean).join(" "));
  if (!t.trim()) return null;
  const e = ys.find(([i]) => i.test(t));
  return e ? At + e[1] : null;
}
const As = {
  count_of: "{n} von {m}",
  count_target: "Soll {n}",
  archive_sure: "Wirklich archivieren?",
  archive_yes: "Ja, archivieren",
  edit_item: "{name} bearbeiten",
  qf_amount: "Menge",
  qf_restock: "Dauerhaft nachkaufen",
  qf_once_sub: "Danach nur Bestand – kommt nicht wieder auf die Liste",
  qf_restock_sub: "Kommt wieder auf die Liste, wenn er fehlt",
  qf_more: "Mehr …",
  marked_row: "vorgemerkt · {n} kaufen",
  back: "Zurück",
  km_open_one: "1 geöffnet",
  km_open_one_sub: "wie Halten auf der Kachel",
  km_open_many: "Mehrere geöffnet …",
  km_open_many_sub: "Menge wählen",
  km_how_many_opened: "Wie viele geöffnet?",
  km_open_n: "{n} geöffnet",
  km_opened_n: "{name}: {n} geöffnet",
  km_to_list: "Auf den Zettel …",
  km_list_change: "Zettel ändern …",
  km_to_list_sub: "Menge und für wen",
  km_to_list_btn: "Auf den Zettel",
  km_how_many: "Wie viele?",
  km_for_whom: "Für wen?",
  km_everybody: "Für alle",
  km_listed: "{name}: {n} auf dem Zettel",
  km_listed_for: "{name}: {n} auf dem Zettel für {who}",
  km_unlist: "Vom Zettel nehmen",
  km_unlisted: "{name} vom Zettel genommen",
  km_on_list_n: "{n} auf dem Zettel",
  km_empty: "Ist leer",
  km_empty_sub: "Bestand 0 – kommt auf den Zettel",
  km_empty_sub_stock: "Bestand 0",
  km_emptied: "{name} ist leer",
  km_edit: "Bearbeiten …",
  km_edit_sub: "gedrückt halten",
  hold_hint: "Halten = 1 geöffnet · Tippen = Menü",
  history: "Verlauf",
  list_n: "{n} auf dem Zettel",
  list_suffix: "auf dem Zettel",
  list_empty_pill: "Zettel",
  sl_title: "Einkaufszettel",
  sl_add: "Hinzufügen",
  sl_low: "Fehlt (automatisch)",
  sl_marked: "Vorgemerkt",
  sl_wishes: "Wünsche",
  sl_skip: "diesmal nicht",
  sl_skipped: "{name}: diesmal nicht",
  sl_buy_n: "{n} kaufen",
  sl_have_buy: "{b} da · {n} kaufen",
  sl_quick: "Schnell hinzufügen",
  sl_pick: "Was soll auf den Zettel?",
  sl_empty: "Der Zettel ist leer.",
  sl_skipped_head: "Diesmal nicht",
  sl_unskip: "doch kaufen",
  kind_once: "Einmal kaufen",
  kind_once_sub: "Kommt einmal auf die Liste, danach nur Bestand",
  once_amount: "Menge",
  once_hint: "Nach dem Einkauf nur noch Bestand. Später im Artikelmenü auf „Dauerhaft nachkaufen“ umstellbar.",
  once_row: "einmal · {s} kaufen",
  kind_toggle_permanent: "Dauerhaft nachkaufen",
  menu_sec_list: "Einkaufszettel",
  menu_sec_items: "Artikel",
  menu_sec_care: "Pflege",
  menu_scan_list: "Auf den Zettel scannen",
  menu_scan_list_sub: "Aufgebraucht? Leere Packung scannen – kommt auf die Einkaufsliste",
  menu_scan_item: "Neuer Artikel per Barcode",
  menu_scan_item_sub: "Packung scannen, Name und Gruppe kommen aus der Produktdatenbank",
  menu_add_item: "Neuer Artikel von Hand",
  menu_add_item_sub: "Für Unverpacktes oder Produkte ohne Barcode",
  menu_all_items: "Alle Artikel verwalten",
  menu_all_items_sub: "Auch pausierte – antippen zum Bearbeiten",
  menu_count_mode: "Bestand zählen (Inventur)",
  menu_count_mode_sub: "Vorrat durchgehen und Ist-Bestand bestätigen oder korrigieren",
  menu_group_sort: "Gruppen aufräumen",
  menu_group_sort_sub: "Gruppenvorschläge prüfen, Artikel umbenennen",
  menu_diag: "Scan-Diagnose",
  menu_diag_sub: "Wenn ein Barcode nicht erkannt wird",
  scan_buy_short: "Scannen",
  scan_lookup: "Artikel per Barcode suchen",
  groups_head: "Gruppen",
  tile_low: "knapp",
  mode_locked: "Gesperrt",
  mode_capture: "Erfassen",
  mode_edit: "Bearbeiten",
  status_missing: "{n} fehlen → Einkaufen",
  status_recent: "Zuletzt: {what} · {time}",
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
  count_mode: "Bestand zählen (Inventur)",
  count_title: "Bestand zählen",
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
  scan_buy: "Beim Einkauf scannen: Artikel in den Korb",
  assign_ean: "Barcode einem vorhandenen Artikel zuordnen",
  assign_title: "Welcher Artikel hat den Barcode {ean}?",
  toast_home: "Zuhause {a} / {b}",
  toast_bought: "{name} im Korb ✓",
  toast_out_of_basket: "{name} aus dem Korb genommen",
  toast_finished: "Einkauf gebucht, Bestand aktualisiert",
  in_basket_pill: "im Korb",
  toast_in_basket: "{name} liegt schon im Korb",
  toast_in_other_basket: "{name} liegt schon im Korb bei {who}",
  live_other_one: "{who} hat {name} in den Korb gelegt",
  live_other_many: "{who} hat {n} Artikel in den Korb gelegt",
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
  search_all_hint: "Die Suche geht über alle Artikel, Filter ruhen solange",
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
  group_sort: "Gruppen aufräumen",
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
}, fi = {
  count_of: "{n} of {m}",
  count_target: "Target {n}",
  archive_sure: "Really archive?",
  archive_yes: "Yes, archive",
  edit_item: "Edit {name}",
  qf_amount: "Amount",
  qf_restock: "Restock regularly",
  qf_once_sub: "Then stock only – not back on the list",
  qf_restock_sub: "Back on the list when it runs out",
  qf_more: "More …",
  marked_row: "put on · buy {n}",
  back: "Back",
  km_open_one: "Opened 1",
  km_open_one_sub: "same as holding the tile",
  km_open_many: "Opened several …",
  km_open_many_sub: "choose the amount",
  km_how_many_opened: "How many opened?",
  km_open_n: "Opened {n}",
  km_opened_n: "{name}: opened {n}",
  km_to_list: "Put on the list …",
  km_list_change: "Change list entry …",
  km_to_list_sub: "amount and for whom",
  km_to_list_btn: "Put on the list",
  km_how_many: "How many?",
  km_for_whom: "For whom?",
  km_everybody: "Everybody",
  km_listed: "{name}: {n} on the list",
  km_listed_for: "{name}: {n} on the list for {who}",
  km_unlist: "Take off the list",
  km_unlisted: "{name} taken off the list",
  km_on_list_n: "{n} on the list",
  km_empty: "Is empty",
  km_empty_sub: "stock 0 – goes on the list",
  km_empty_sub_stock: "stock 0",
  km_emptied: "{name} is empty",
  km_edit: "Edit …",
  km_edit_sub: "press and hold",
  hold_hint: "Hold = opened 1 · Tap = menu",
  history: "History",
  list_n: "{n} on the list",
  list_suffix: "on the list",
  list_empty_pill: "List",
  sl_title: "Shopping list",
  sl_add: "Add",
  sl_low: "Missing (automatic)",
  sl_marked: "Put on by hand",
  sl_wishes: "Wishes",
  sl_skip: "not this time",
  sl_skipped: "{name}: not this time",
  sl_buy_n: "buy {n}",
  sl_have_buy: "{b} left · buy {n}",
  sl_quick: "Quick add",
  sl_pick: "What goes on the list?",
  sl_empty: "The list is empty.",
  sl_skipped_head: "Not this time",
  sl_unskip: "buy after all",
  kind_once: "Buy once",
  kind_once_sub: "On the list once, then stock only",
  once_amount: "Amount",
  once_hint: "Stock only after the purchase. Switch to “Restock regularly” later in the item menu.",
  once_row: "once · buy {s}",
  kind_toggle_permanent: "Restock regularly",
  menu_sec_list: "Shopping list",
  menu_sec_items: "Items",
  menu_sec_care: "Housekeeping",
  menu_scan_list: "Scan onto the list",
  menu_scan_list_sub: "Ran out? Scan the empty pack – it goes on the shopping list",
  menu_scan_item: "New item by barcode",
  menu_scan_item_sub: "Scan the pack; name and group come from the product database",
  menu_add_item: "New item by hand",
  menu_add_item_sub: "For loose goods or products without a barcode",
  menu_all_items: "Manage all items",
  menu_all_items_sub: "Including paused ones – tap to edit",
  menu_count_mode: "Count stock (inventory)",
  menu_count_mode_sub: "Go through the pantry and confirm or fix the stock",
  menu_group_sort: "Tidy up groups",
  menu_group_sort_sub: "Review group suggestions, rename items",
  menu_diag: "Scan diagnosis",
  menu_diag_sub: "When a barcode is not recognised",
  scan_buy_short: "Scan",
  scan_lookup: "Find an item by barcode",
  groups_head: "Groups",
  tile_low: "low",
  mode_locked: "Locked",
  mode_capture: "Capture",
  mode_edit: "Edit",
  status_missing: "{n} missing → Shopping",
  status_recent: "Recent: {what} · {time}",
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
  count_title: "Count stock",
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
  scan_buy: "Scan while shopping: into the basket",
  assign_ean: "Assign barcode to an existing item",
  assign_title: "Which item has the barcode {ean}?",
  toast_home: "At home {a} / {b}",
  toast_bought: "{name} in basket ✓",
  toast_out_of_basket: "{name} taken out of the basket",
  toast_finished: "Shopping booked, stock updated",
  in_basket_pill: "in basket",
  toast_in_basket: "{name} is already in the basket",
  toast_in_other_basket: "{name} is already in a basket: {who}",
  live_other_one: "{who} put {name} into the basket",
  live_other_many: "{who} put {n} items into the basket",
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
  search_all_hint: "Search covers all items; filters pause meanwhile",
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
  group_sort: "Tidy up groups",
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
  let s = (t.startsWith("de") ? As : fi)[a] ?? fi[a] ?? a;
  for (const [r, o] of Object.entries(e)) s = s.replace(`{${r}}`, String(o));
  return s;
}
const Ss = 864e5, Gt = (a) => `${a.getFullYear()}-${String(a.getMonth() + 1).padStart(2, "0")}-${String(a.getDate()).padStart(2, "0")}`;
function je(a) {
  const [t, e, i] = a.split("-").map(Number);
  return new Date(t, e - 1, i);
}
function ke(a, t) {
  return new Date(a.getFullYear(), a.getMonth(), a.getDate() + t);
}
function ft(a, t = /* @__PURE__ */ new Date()) {
  const e = new Date(t.getFullYear(), t.getMonth(), t.getDate());
  return Math.round((je(a).getTime() - e.getTime()) / Ss);
}
function We(a, t, e = /* @__PURE__ */ new Date()) {
  if (!a) return;
  const i = ft(a, e);
  if (i < 0) return { text: n("expired", t), level: "red" };
  if (i === 0) return { text: n("today", t), level: "red" };
  if (i === 1) return { text: n("tomorrow", t), level: "yellow" };
  if (i === 2) return { text: n("in_days", t, { n: 2 }), level: "yellow" };
}
function $t(a, t) {
  return `${new Intl.DateTimeFormat(t.startsWith("de") ? "de-DE" : "en-GB", {
    weekday: "short"
  }).format(a).replace(".", "")} ${String(a.getDate()).padStart(2, "0")}.${String(a.getMonth() + 1).padStart(2, "0")}.`;
}
const G = (a) => a.nachkauf !== !1, Ni = (a) => G(a) && a.bestand <= a.schwelle, gi = (a) => Math.max(0, Math.min(1, a.bestand / Math.max(1, a.soll))), Es = (a) => a.filter((t) => t.status === "aktiv");
function Ct(a) {
  return [
    ...new Set(a.map((t) => t.gruppe).filter((t) => !!t))
  ].sort((t, e) => t.localeCompare(e));
}
function Nt(a) {
  if (!/^\d+$/.test(a) || ![8, 12, 13, 14].includes(a.length)) return !1;
  const t = [...a].map(Number), e = t.pop();
  return (10 - t.reverse().reduce((s, r, o) => s + r * (o % 2 === 0 ? 3 : 1), 0) % 10) % 10 === e;
}
const Y = (a) => a.einheit ? ` ${a.einheit}` : "", Pi = ["Bund", "Netz", "Laib", "Portion", "Glas", "Beutel", "Dose", "Flasche", "Packung", "Kopf", "Schale"];
function Zt(a) {
  const t = a.trim().replace(/\s+/g, " ");
  let e = /^(\d{1,3})(?:\s*[x×*]\s*|\s+)(\S.*)$/i.exec(t);
  return e && !/^\d/.test(e[2]) ? { menge: Math.max(1, Number(e[1])), text: e[2].trim() } : (e = /^(.*\S)\s*[x×*]\s*(\d{1,3})$/i.exec(t), e ? { menge: Math.max(1, Number(e[2])), text: e[1].trim() } : { menge: 1, text: t });
}
function Ms(a) {
  return a && a.__esModule && Object.prototype.hasOwnProperty.call(a, "default") ? a.default : a;
}
var Ii = { exports: {} };
(function(a, t) {
  var e = function() {
    var i = function(T, L) {
      var A = 236, C = 17, _ = T, E = r[L], p = null, h = 0, M = null, y = [], S = {}, P = function(b, v) {
        h = _ * 4 + 17, p = function(u) {
          for (var x = new Array(u), k = 0; k < u; k += 1) {
            x[k] = new Array(u);
            for (var B = 0; B < u; B += 1)
              x[k][B] = null;
          }
          return x;
        }(h), I(0, 0), I(h - 7, 0), I(0, h - 7), V(), F(), ct(b, v), _ >= 7 && rt(b), M == null && (M = Ji(_, E, y)), ht(M, v);
      }, I = function(b, v) {
        for (var u = -1; u <= 7; u += 1)
          if (!(b + u <= -1 || h <= b + u))
            for (var x = -1; x <= 7; x += 1)
              v + x <= -1 || h <= v + x || (0 <= u && u <= 6 && (x == 0 || x == 6) || 0 <= x && x <= 6 && (u == 0 || u == 6) || 2 <= u && u <= 4 && 2 <= x && x <= 4 ? p[b + u][v + x] = !0 : p[b + u][v + x] = !1);
      }, w = function() {
        for (var b = 0, v = 0, u = 0; u < 8; u += 1) {
          P(!0, u);
          var x = d.getLostPoint(S);
          (u == 0 || b > x) && (b = x, v = u);
        }
        return v;
      }, F = function() {
        for (var b = 8; b < h - 8; b += 1)
          p[b][6] == null && (p[b][6] = b % 2 == 0);
        for (var v = 8; v < h - 8; v += 1)
          p[6][v] == null && (p[6][v] = v % 2 == 0);
      }, V = function() {
        for (var b = d.getPatternPosition(_), v = 0; v < b.length; v += 1)
          for (var u = 0; u < b.length; u += 1) {
            var x = b[v], k = b[u];
            if (p[x][k] == null)
              for (var B = -2; B <= 2; B += 1)
                for (var O = -2; O <= 2; O += 1)
                  B == -2 || B == 2 || O == -2 || O == 2 || B == 0 && O == 0 ? p[x + B][k + O] = !0 : p[x + B][k + O] = !1;
          }
      }, rt = function(b) {
        for (var v = d.getBCHTypeNumber(_), u = 0; u < 18; u += 1) {
          var x = !b && (v >> u & 1) == 1;
          p[Math.floor(u / 3)][u % 3 + h - 8 - 3] = x;
        }
        for (var u = 0; u < 18; u += 1) {
          var x = !b && (v >> u & 1) == 1;
          p[u % 3 + h - 8 - 3][Math.floor(u / 3)] = x;
        }
      }, ct = function(b, v) {
        for (var u = E << 3 | v, x = d.getBCHTypeInfo(u), k = 0; k < 15; k += 1) {
          var B = !b && (x >> k & 1) == 1;
          k < 6 ? p[k][8] = B : k < 8 ? p[k + 1][8] = B : p[h - 15 + k][8] = B;
        }
        for (var k = 0; k < 15; k += 1) {
          var B = !b && (x >> k & 1) == 1;
          k < 8 ? p[8][h - k - 1] = B : k < 9 ? p[8][15 - k - 1 + 1] = B : p[8][15 - k - 1] = B;
        }
        p[h - 8][8] = !b;
      }, ht = function(b, v) {
        for (var u = -1, x = h - 1, k = 7, B = 0, O = d.getMaskFunction(v), D = h - 1; D > 0; D -= 2)
          for (D == 6 && (D -= 1); ; ) {
            for (var R = 0; R < 2; R += 1)
              if (p[x][D - R] == null) {
                var U = !1;
                B < b.length && (U = (b[B] >>> k & 1) == 1);
                var N = O(x, D - R);
                N && (U = !U), p[x][D - R] = U, k -= 1, k == -1 && (B += 1, k = 7);
              }
            if (x += u, x < 0 || h <= x) {
              x -= u, u = -u;
              break;
            }
          }
      }, xt = function(b, v) {
        for (var u = 0, x = 0, k = 0, B = new Array(v.length), O = new Array(v.length), D = 0; D < v.length; D += 1) {
          var R = v[D].dataCount, U = v[D].totalCount - R;
          x = Math.max(x, R), k = Math.max(k, U), B[D] = new Array(R);
          for (var N = 0; N < B[D].length; N += 1)
            B[D][N] = 255 & b.getBuffer()[N + u];
          u += R;
          var X = d.getErrorCorrectPolynomial(U), tt = $(B[D], X.getLength() - 1), Je = tt.mod(X);
          O[D] = new Array(X.getLength() - 1);
          for (var N = 0; N < O[D].length; N += 1) {
            var Xe = N + Je.getLength() - O[D].length;
            O[D][N] = Xe >= 0 ? Je.getAt(Xe) : 0;
          }
        }
        for (var ti = 0, N = 0; N < v.length; N += 1)
          ti += v[N].totalCount;
        for (var de = new Array(ti), Ft = 0, N = 0; N < x; N += 1)
          for (var D = 0; D < v.length; D += 1)
            N < B[D].length && (de[Ft] = B[D][N], Ft += 1);
        for (var N = 0; N < k; N += 1)
          for (var D = 0; D < v.length; D += 1)
            N < O[D].length && (de[Ft] = O[D][N], Ft += 1);
        return de;
      }, Ji = function(b, v, u) {
        for (var x = z.getRSBlocks(b, v), k = m(), B = 0; B < u.length; B += 1) {
          var O = u[B];
          k.put(O.getMode(), 4), k.put(O.getLength(), d.getLengthInBits(O.getMode(), b)), O.write(k);
        }
        for (var D = 0, B = 0; B < x.length; B += 1)
          D += x[B].dataCount;
        if (k.getLengthInBits() > D * 8)
          throw "code length overflow. (" + k.getLengthInBits() + ">" + D * 8 + ")";
        for (k.getLengthInBits() + 4 <= D * 8 && k.put(0, 4); k.getLengthInBits() % 8 != 0; )
          k.putBit(!1);
        for (; !(k.getLengthInBits() >= D * 8 || (k.put(A, 8), k.getLengthInBits() >= D * 8)); )
          k.put(C, 8);
        return xt(k, x);
      };
      S.addData = function(b, v) {
        v = v || "Byte";
        var u = null;
        switch (v) {
          case "Numeric":
            u = g(b);
            break;
          case "Alphanumeric":
            u = H(b);
            break;
          case "Byte":
            u = W(b);
            break;
          case "Kanji":
            u = at(b);
            break;
          default:
            throw "mode:" + v;
        }
        y.push(u), M = null;
      }, S.isDark = function(b, v) {
        if (b < 0 || h <= b || v < 0 || h <= v)
          throw b + "," + v;
        return p[b][v];
      }, S.getModuleCount = function() {
        return h;
      }, S.make = function() {
        if (_ < 1) {
          for (var b = 1; b < 40; b++) {
            for (var v = z.getRSBlocks(b, E), u = m(), x = 0; x < y.length; x++) {
              var k = y[x];
              u.put(k.getMode(), 4), u.put(k.getLength(), d.getLengthInBits(k.getMode(), b)), k.write(u);
            }
            for (var B = 0, x = 0; x < v.length; x++)
              B += v[x].dataCount;
            if (u.getLengthInBits() <= B * 8)
              break;
          }
          _ = b;
        }
        P(!1, w());
      }, S.createTableTag = function(b, v) {
        b = b || 2, v = typeof v > "u" ? b * 4 : v;
        var u = "";
        u += '<table style="', u += " border-width: 0px; border-style: none;", u += " border-collapse: collapse;", u += " padding: 0px; margin: " + v + "px;", u += '">', u += "<tbody>";
        for (var x = 0; x < S.getModuleCount(); x += 1) {
          u += "<tr>";
          for (var k = 0; k < S.getModuleCount(); k += 1)
            u += '<td style="', u += " border-width: 0px; border-style: none;", u += " border-collapse: collapse;", u += " padding: 0px; margin: 0px;", u += " width: " + b + "px;", u += " height: " + b + "px;", u += " background-color: ", u += S.isDark(x, k) ? "#000000" : "#ffffff", u += ";", u += '"/>';
          u += "</tr>";
        }
        return u += "</tbody>", u += "</table>", u;
      }, S.createSvgTag = function(b, v, u, x) {
        var k = {};
        typeof arguments[0] == "object" && (k = arguments[0], b = k.cellSize, v = k.margin, u = k.alt, x = k.title), b = b || 2, v = typeof v > "u" ? b * 4 : v, u = typeof u == "string" ? { text: u } : u || {}, u.text = u.text || null, u.id = u.text ? u.id || "qrcode-description" : null, x = typeof x == "string" ? { text: x } : x || {}, x.text = x.text || null, x.id = x.text ? x.id || "qrcode-title" : null;
        var B = S.getModuleCount() * b + v * 2, O, D, R, U, N = "", X;
        for (X = "l" + b + ",0 0," + b + " -" + b + ",0 0,-" + b + "z ", N += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"', N += k.scalable ? "" : ' width="' + B + 'px" height="' + B + 'px"', N += ' viewBox="0 0 ' + B + " " + B + '" ', N += ' preserveAspectRatio="xMinYMin meet"', N += x.text || u.text ? ' role="img" aria-labelledby="' + kt([x.id, u.id].join(" ").trim()) + '"' : "", N += ">", N += x.text ? '<title id="' + kt(x.id) + '">' + kt(x.text) + "</title>" : "", N += u.text ? '<description id="' + kt(u.id) + '">' + kt(u.text) + "</description>" : "", N += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>', N += '<path d="', R = 0; R < S.getModuleCount(); R += 1)
          for (U = R * b + v, O = 0; O < S.getModuleCount(); O += 1)
            S.isDark(R, O) && (D = O * b + v, N += "M" + D + "," + U + X);
        return N += '" stroke="transparent" fill="black"/>', N += "</svg>", N;
      }, S.createDataURL = function(b, v) {
        b = b || 2, v = typeof v > "u" ? b * 4 : v;
        var u = S.getModuleCount() * b + v * 2, x = v, k = u - v;
        return Ht(u, u, function(B, O) {
          if (x <= B && B < k && x <= O && O < k) {
            var D = Math.floor((B - x) / b), R = Math.floor((O - x) / b);
            return S.isDark(R, D) ? 0 : 1;
          } else
            return 1;
        });
      }, S.createImgTag = function(b, v, u) {
        b = b || 2, v = typeof v > "u" ? b * 4 : v;
        var x = S.getModuleCount() * b + v * 2, k = "";
        return k += "<img", k += ' src="', k += S.createDataURL(b, v), k += '"', k += ' width="', k += x, k += '"', k += ' height="', k += x, k += '"', u && (k += ' alt="', k += kt(u), k += '"'), k += "/>", k;
      };
      var kt = function(b) {
        for (var v = "", u = 0; u < b.length; u += 1) {
          var x = b.charAt(u);
          switch (x) {
            case "<":
              v += "&lt;";
              break;
            case ">":
              v += "&gt;";
              break;
            case "&":
              v += "&amp;";
              break;
            case '"':
              v += "&quot;";
              break;
            default:
              v += x;
              break;
          }
        }
        return v;
      }, Xi = function(b) {
        var v = 1;
        b = typeof b > "u" ? v * 2 : b;
        var u = S.getModuleCount() * v + b * 2, x = b, k = u - b, B, O, D, R, U, N = {
          "██": "█",
          "█ ": "▀",
          " █": "▄",
          "  ": " "
        }, X = {
          "██": "▀",
          "█ ": "▀",
          " █": " ",
          "  ": " "
        }, tt = "";
        for (B = 0; B < u; B += 2) {
          for (D = Math.floor((B - x) / v), R = Math.floor((B + 1 - x) / v), O = 0; O < u; O += 1)
            U = "█", x <= O && O < k && x <= B && B < k && S.isDark(D, Math.floor((O - x) / v)) && (U = " "), x <= O && O < k && x <= B + 1 && B + 1 < k && S.isDark(R, Math.floor((O - x) / v)) ? U += " " : U += "█", tt += b < 1 && B + 1 >= k ? X[U] : N[U];
          tt += `
`;
        }
        return u % 2 && b > 0 ? tt.substring(0, tt.length - u - 1) + Array(u + 1).join("▀") : tt.substring(0, tt.length - 1);
      };
      return S.createASCII = function(b, v) {
        if (b = b || 1, b < 2)
          return Xi(v);
        b -= 1, v = typeof v > "u" ? b * 2 : v;
        var u = S.getModuleCount() * b + v * 2, x = v, k = u - v, B, O, D, R, U = Array(b + 1).join("██"), N = Array(b + 1).join("  "), X = "", tt = "";
        for (B = 0; B < u; B += 1) {
          for (D = Math.floor((B - x) / b), tt = "", O = 0; O < u; O += 1)
            R = 1, x <= O && O < k && x <= B && B < k && S.isDark(D, Math.floor((O - x) / b)) && (R = 0), tt += R ? U : N;
          for (D = 0; D < b; D += 1)
            X += tt + `
`;
        }
        return X.substring(0, X.length - 1);
      }, S.renderTo2dContext = function(b, v) {
        v = v || 2;
        for (var u = S.getModuleCount(), x = 0; x < u; x++)
          for (var k = 0; k < u; k++)
            b.fillStyle = S.isDark(x, k) ? "black" : "white", b.fillRect(x * v, k * v, v, v);
      }, S;
    };
    i.stringToBytesFuncs = {
      default: function(T) {
        for (var L = [], A = 0; A < T.length; A += 1) {
          var C = T.charCodeAt(A);
          L.push(C & 255);
        }
        return L;
      }
    }, i.stringToBytes = i.stringToBytesFuncs.default, i.createStringToBytes = function(T, L) {
      var A = function() {
        for (var _ = K(T), E = function() {
          var F = _.read();
          if (F == -1) throw "eof";
          return F;
        }, p = 0, h = {}; ; ) {
          var M = _.read();
          if (M == -1) break;
          var y = E(), S = E(), P = E(), I = String.fromCharCode(M << 8 | y), w = S << 8 | P;
          h[I] = w, p += 1;
        }
        if (p != L)
          throw p + " != " + L;
        return h;
      }(), C = 63;
      return function(_) {
        for (var E = [], p = 0; p < _.length; p += 1) {
          var h = _.charCodeAt(p);
          if (h < 128)
            E.push(h);
          else {
            var M = A[_.charAt(p)];
            typeof M == "number" ? (M & 255) == M ? E.push(M) : (E.push(M >>> 8), E.push(M & 255)) : E.push(C);
          }
        }
        return E;
      };
    };
    var s = {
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
      ], L = 1335, A = 7973, C = 21522, _ = {}, E = function(p) {
        for (var h = 0; p != 0; )
          h += 1, p >>>= 1;
        return h;
      };
      return _.getBCHTypeInfo = function(p) {
        for (var h = p << 10; E(h) - E(L) >= 0; )
          h ^= L << E(h) - E(L);
        return (p << 10 | h) ^ C;
      }, _.getBCHTypeNumber = function(p) {
        for (var h = p << 12; E(h) - E(A) >= 0; )
          h ^= A << E(h) - E(A);
        return p << 12 | h;
      }, _.getPatternPosition = function(p) {
        return T[p - 1];
      }, _.getMaskFunction = function(p) {
        switch (p) {
          case o.PATTERN000:
            return function(h, M) {
              return (h + M) % 2 == 0;
            };
          case o.PATTERN001:
            return function(h, M) {
              return h % 2 == 0;
            };
          case o.PATTERN010:
            return function(h, M) {
              return M % 3 == 0;
            };
          case o.PATTERN011:
            return function(h, M) {
              return (h + M) % 3 == 0;
            };
          case o.PATTERN100:
            return function(h, M) {
              return (Math.floor(h / 2) + Math.floor(M / 3)) % 2 == 0;
            };
          case o.PATTERN101:
            return function(h, M) {
              return h * M % 2 + h * M % 3 == 0;
            };
          case o.PATTERN110:
            return function(h, M) {
              return (h * M % 2 + h * M % 3) % 2 == 0;
            };
          case o.PATTERN111:
            return function(h, M) {
              return (h * M % 3 + (h + M) % 2) % 2 == 0;
            };
          default:
            throw "bad maskPattern:" + p;
        }
      }, _.getErrorCorrectPolynomial = function(p) {
        for (var h = $([1], 0), M = 0; M < p; M += 1)
          h = h.multiply($([1, c.gexp(M)], 0));
        return h;
      }, _.getLengthInBits = function(p, h) {
        if (1 <= h && h < 10)
          switch (p) {
            case s.MODE_NUMBER:
              return 10;
            case s.MODE_ALPHA_NUM:
              return 9;
            case s.MODE_8BIT_BYTE:
              return 8;
            case s.MODE_KANJI:
              return 8;
            default:
              throw "mode:" + p;
          }
        else if (h < 27)
          switch (p) {
            case s.MODE_NUMBER:
              return 12;
            case s.MODE_ALPHA_NUM:
              return 11;
            case s.MODE_8BIT_BYTE:
              return 16;
            case s.MODE_KANJI:
              return 10;
            default:
              throw "mode:" + p;
          }
        else if (h < 41)
          switch (p) {
            case s.MODE_NUMBER:
              return 14;
            case s.MODE_ALPHA_NUM:
              return 13;
            case s.MODE_8BIT_BYTE:
              return 16;
            case s.MODE_KANJI:
              return 12;
            default:
              throw "mode:" + p;
          }
        else
          throw "type:" + h;
      }, _.getLostPoint = function(p) {
        for (var h = p.getModuleCount(), M = 0, y = 0; y < h; y += 1)
          for (var S = 0; S < h; S += 1) {
            for (var P = 0, I = p.isDark(y, S), w = -1; w <= 1; w += 1)
              if (!(y + w < 0 || h <= y + w))
                for (var F = -1; F <= 1; F += 1)
                  S + F < 0 || h <= S + F || w == 0 && F == 0 || I == p.isDark(y + w, S + F) && (P += 1);
            P > 5 && (M += 3 + P - 5);
          }
        for (var y = 0; y < h - 1; y += 1)
          for (var S = 0; S < h - 1; S += 1) {
            var V = 0;
            p.isDark(y, S) && (V += 1), p.isDark(y + 1, S) && (V += 1), p.isDark(y, S + 1) && (V += 1), p.isDark(y + 1, S + 1) && (V += 1), (V == 0 || V == 4) && (M += 3);
          }
        for (var y = 0; y < h; y += 1)
          for (var S = 0; S < h - 6; S += 1)
            p.isDark(y, S) && !p.isDark(y, S + 1) && p.isDark(y, S + 2) && p.isDark(y, S + 3) && p.isDark(y, S + 4) && !p.isDark(y, S + 5) && p.isDark(y, S + 6) && (M += 40);
        for (var S = 0; S < h; S += 1)
          for (var y = 0; y < h - 6; y += 1)
            p.isDark(y, S) && !p.isDark(y + 1, S) && p.isDark(y + 2, S) && p.isDark(y + 3, S) && p.isDark(y + 4, S) && !p.isDark(y + 5, S) && p.isDark(y + 6, S) && (M += 40);
        for (var rt = 0, S = 0; S < h; S += 1)
          for (var y = 0; y < h; y += 1)
            p.isDark(y, S) && (rt += 1);
        var ct = Math.abs(100 * rt / h / h - 50) / 5;
        return M += ct * 10, M;
      }, _;
    }(), c = function() {
      for (var T = new Array(256), L = new Array(256), A = 0; A < 8; A += 1)
        T[A] = 1 << A;
      for (var A = 8; A < 256; A += 1)
        T[A] = T[A - 4] ^ T[A - 5] ^ T[A - 6] ^ T[A - 8];
      for (var A = 0; A < 255; A += 1)
        L[T[A]] = A;
      var C = {};
      return C.glog = function(_) {
        if (_ < 1)
          throw "glog(" + _ + ")";
        return L[_];
      }, C.gexp = function(_) {
        for (; _ < 0; )
          _ += 255;
        for (; _ >= 256; )
          _ -= 255;
        return T[_];
      }, C;
    }();
    function $(T, L) {
      if (typeof T.length > "u")
        throw T.length + "/" + L;
      var A = function() {
        for (var _ = 0; _ < T.length && T[_] == 0; )
          _ += 1;
        for (var E = new Array(T.length - _ + L), p = 0; p < T.length - _; p += 1)
          E[p] = T[p + _];
        return E;
      }(), C = {};
      return C.getAt = function(_) {
        return A[_];
      }, C.getLength = function() {
        return A.length;
      }, C.multiply = function(_) {
        for (var E = new Array(C.getLength() + _.getLength() - 1), p = 0; p < C.getLength(); p += 1)
          for (var h = 0; h < _.getLength(); h += 1)
            E[p + h] ^= c.gexp(c.glog(C.getAt(p)) + c.glog(_.getAt(h)));
        return $(E, 0);
      }, C.mod = function(_) {
        if (C.getLength() - _.getLength() < 0)
          return C;
        for (var E = c.glog(C.getAt(0)) - c.glog(_.getAt(0)), p = new Array(C.getLength()), h = 0; h < C.getLength(); h += 1)
          p[h] = C.getAt(h);
        for (var h = 0; h < _.getLength(); h += 1)
          p[h] ^= c.gexp(c.glog(_.getAt(h)) + E);
        return $(p, 0).mod(_);
      }, C;
    }
    var z = function() {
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
      ], L = function(_, E) {
        var p = {};
        return p.totalCount = _, p.dataCount = E, p;
      }, A = {}, C = function(_, E) {
        switch (E) {
          case r.L:
            return T[(_ - 1) * 4 + 0];
          case r.M:
            return T[(_ - 1) * 4 + 1];
          case r.Q:
            return T[(_ - 1) * 4 + 2];
          case r.H:
            return T[(_ - 1) * 4 + 3];
          default:
            return;
        }
      };
      return A.getRSBlocks = function(_, E) {
        var p = C(_, E);
        if (typeof p > "u")
          throw "bad rs block @ typeNumber:" + _ + "/errorCorrectionLevel:" + E;
        for (var h = p.length / 3, M = [], y = 0; y < h; y += 1)
          for (var S = p[y * 3 + 0], P = p[y * 3 + 1], I = p[y * 3 + 2], w = 0; w < S; w += 1)
            M.push(L(P, I));
        return M;
      }, A;
    }(), m = function() {
      var T = [], L = 0, A = {};
      return A.getBuffer = function() {
        return T;
      }, A.getAt = function(C) {
        var _ = Math.floor(C / 8);
        return (T[_] >>> 7 - C % 8 & 1) == 1;
      }, A.put = function(C, _) {
        for (var E = 0; E < _; E += 1)
          A.putBit((C >>> _ - E - 1 & 1) == 1);
      }, A.getLengthInBits = function() {
        return L;
      }, A.putBit = function(C) {
        var _ = Math.floor(L / 8);
        T.length <= _ && T.push(0), C && (T[_] |= 128 >>> L % 8), L += 1;
      }, A;
    }, g = function(T) {
      var L = s.MODE_NUMBER, A = T, C = {};
      C.getMode = function() {
        return L;
      }, C.getLength = function(p) {
        return A.length;
      }, C.write = function(p) {
        for (var h = A, M = 0; M + 2 < h.length; )
          p.put(_(h.substring(M, M + 3)), 10), M += 3;
        M < h.length && (h.length - M == 1 ? p.put(_(h.substring(M, M + 1)), 4) : h.length - M == 2 && p.put(_(h.substring(M, M + 2)), 7));
      };
      var _ = function(p) {
        for (var h = 0, M = 0; M < p.length; M += 1)
          h = h * 10 + E(p.charAt(M));
        return h;
      }, E = function(p) {
        if ("0" <= p && p <= "9")
          return p.charCodeAt(0) - 48;
        throw "illegal char :" + p;
      };
      return C;
    }, H = function(T) {
      var L = s.MODE_ALPHA_NUM, A = T, C = {};
      C.getMode = function() {
        return L;
      }, C.getLength = function(E) {
        return A.length;
      }, C.write = function(E) {
        for (var p = A, h = 0; h + 1 < p.length; )
          E.put(
            _(p.charAt(h)) * 45 + _(p.charAt(h + 1)),
            11
          ), h += 2;
        h < p.length && E.put(_(p.charAt(h)), 6);
      };
      var _ = function(E) {
        if ("0" <= E && E <= "9")
          return E.charCodeAt(0) - 48;
        if ("A" <= E && E <= "Z")
          return E.charCodeAt(0) - 65 + 10;
        switch (E) {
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
            throw "illegal char :" + E;
        }
      };
      return C;
    }, W = function(T) {
      var L = s.MODE_8BIT_BYTE, A = i.stringToBytes(T), C = {};
      return C.getMode = function() {
        return L;
      }, C.getLength = function(_) {
        return A.length;
      }, C.write = function(_) {
        for (var E = 0; E < A.length; E += 1)
          _.put(A[E], 8);
      }, C;
    }, at = function(T) {
      var L = s.MODE_KANJI, A = i.stringToBytesFuncs.SJIS;
      if (!A)
        throw "sjis not supported.";
      (function(E, p) {
        var h = A(E);
        if (h.length != 2 || (h[0] << 8 | h[1]) != p)
          throw "sjis not supported.";
      })("友", 38726);
      var C = A(T), _ = {};
      return _.getMode = function() {
        return L;
      }, _.getLength = function(E) {
        return ~~(C.length / 2);
      }, _.write = function(E) {
        for (var p = C, h = 0; h + 1 < p.length; ) {
          var M = (255 & p[h]) << 8 | 255 & p[h + 1];
          if (33088 <= M && M <= 40956)
            M -= 33088;
          else if (57408 <= M && M <= 60351)
            M -= 49472;
          else
            throw "illegal char at " + (h + 1) + "/" + M;
          M = (M >>> 8 & 255) * 192 + (M & 255), E.put(M, 13), h += 2;
        }
        if (h < p.length)
          throw "illegal char at " + (h + 1);
      }, _;
    }, J = function() {
      var T = [], L = {};
      return L.writeByte = function(A) {
        T.push(A & 255);
      }, L.writeShort = function(A) {
        L.writeByte(A), L.writeByte(A >>> 8);
      }, L.writeBytes = function(A, C, _) {
        C = C || 0, _ = _ || A.length;
        for (var E = 0; E < _; E += 1)
          L.writeByte(A[E + C]);
      }, L.writeString = function(A) {
        for (var C = 0; C < A.length; C += 1)
          L.writeByte(A.charCodeAt(C));
      }, L.toByteArray = function() {
        return T;
      }, L.toString = function() {
        var A = "";
        A += "[";
        for (var C = 0; C < T.length; C += 1)
          C > 0 && (A += ","), A += T[C];
        return A += "]", A;
      }, L;
    }, Z = function() {
      var T = 0, L = 0, A = 0, C = "", _ = {}, E = function(h) {
        C += String.fromCharCode(p(h & 63));
      }, p = function(h) {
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
      return _.writeByte = function(h) {
        for (T = T << 8 | h & 255, L += 8, A += 1; L >= 6; )
          E(T >>> L - 6), L -= 6;
      }, _.flush = function() {
        if (L > 0 && (E(T << 6 - L), T = 0, L = 0), A % 3 != 0)
          for (var h = 3 - A % 3, M = 0; M < h; M += 1)
            C += "=";
      }, _.toString = function() {
        return C;
      }, _;
    }, K = function(T) {
      var L = T, A = 0, C = 0, _ = 0, E = {};
      E.read = function() {
        for (; _ < 8; ) {
          if (A >= L.length) {
            if (_ == 0)
              return -1;
            throw "unexpected end of file./" + _;
          }
          var h = L.charAt(A);
          if (A += 1, h == "=")
            return _ = 0, -1;
          if (h.match(/^\s$/))
            continue;
          C = C << 6 | p(h.charCodeAt(0)), _ += 6;
        }
        var M = C >>> _ - 8 & 255;
        return _ -= 8, M;
      };
      var p = function(h) {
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
      return E;
    }, It = function(T, L) {
      var A = T, C = L, _ = new Array(T * L), E = {};
      E.setPixel = function(y, S, P) {
        _[S * A + y] = P;
      }, E.write = function(y) {
        y.writeString("GIF87a"), y.writeShort(A), y.writeShort(C), y.writeByte(128), y.writeByte(0), y.writeByte(0), y.writeByte(0), y.writeByte(0), y.writeByte(0), y.writeByte(255), y.writeByte(255), y.writeByte(255), y.writeString(","), y.writeShort(0), y.writeShort(0), y.writeShort(A), y.writeShort(C), y.writeByte(0);
        var S = 2, P = h(S);
        y.writeByte(S);
        for (var I = 0; P.length - I > 255; )
          y.writeByte(255), y.writeBytes(P, I, 255), I += 255;
        y.writeByte(P.length - I), y.writeBytes(P, I, P.length - I), y.writeByte(0), y.writeString(";");
      };
      var p = function(y) {
        var S = y, P = 0, I = 0, w = {};
        return w.write = function(F, V) {
          if (F >>> V)
            throw "length over";
          for (; P + V >= 8; )
            S.writeByte(255 & (F << P | I)), V -= 8 - P, F >>>= 8 - P, I = 0, P = 0;
          I = F << P | I, P = P + V;
        }, w.flush = function() {
          P > 0 && S.writeByte(I);
        }, w;
      }, h = function(y) {
        for (var S = 1 << y, P = (1 << y) + 1, I = y + 1, w = M(), F = 0; F < S; F += 1)
          w.add(String.fromCharCode(F));
        w.add(String.fromCharCode(S)), w.add(String.fromCharCode(P));
        var V = J(), rt = p(V);
        rt.write(S, I);
        var ct = 0, ht = String.fromCharCode(_[ct]);
        for (ct += 1; ct < _.length; ) {
          var xt = String.fromCharCode(_[ct]);
          ct += 1, w.contains(ht + xt) ? ht = ht + xt : (rt.write(w.indexOf(ht), I), w.size() < 4095 && (w.size() == 1 << I && (I += 1), w.add(ht + xt)), ht = xt);
        }
        return rt.write(w.indexOf(ht), I), rt.write(P, I), rt.flush(), V.toByteArray();
      }, M = function() {
        var y = {}, S = 0, P = {};
        return P.add = function(I) {
          if (P.contains(I))
            throw "dup key:" + I;
          y[I] = S, S += 1;
        }, P.size = function() {
          return S;
        }, P.indexOf = function(I) {
          return y[I];
        }, P.contains = function(I) {
          return typeof y[I] < "u";
        }, P;
      };
      return E;
    }, Ht = function(T, L, A) {
      for (var C = It(T, L), _ = 0; _ < L; _ += 1)
        for (var E = 0; E < T; E += 1)
          C.setPixel(E, _, A(E, _));
      var p = J();
      C.write(p);
      for (var h = Z(), M = p.toByteArray(), y = 0; y < M.length; y += 1)
        h.writeByte(M[y]);
      return h.flush(), "data:image/gif;base64," + h;
    };
    return i;
  }();
  (function() {
    e.stringToBytesFuncs["UTF-8"] = function(i) {
      function s(r) {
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
      return s(i);
    };
  })(), function(i) {
    a.exports = i();
  }(function() {
    return e;
  });
})(Ii);
var Cs = Ii.exports;
const Bs = /* @__PURE__ */ Ms(Cs), Ts = "NSB:", Ls = (a) => `${Ts}${a}`;
function Ds(a) {
  const t = /^NSB:([A-Za-z0-9_-]{1,64})$/.exec((a ?? "").trim());
  return t ? t[1] : null;
}
function Os(a, t) {
  const e = a.filter((i) => i.status !== "archiviert");
  return e.find((i) => i.id === t) ?? e.find((i) => (i.alte_ids ?? []).includes(t)) ?? a.find((i) => i.id === t);
}
function Ns(a) {
  const t = Bs(0, "M");
  return t.addData(a), t.make(), t.createSvgTag({ cellSize: 4, margin: 0, scalable: !0 });
}
const Bt = (a) => a.replace(/[&<>"']/g, (t) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[t]);
function Ps(a) {
  const t = a ?? "";
  if (!t.startsWith(At)) return Bt(t || Kt);
  const e = Ue[t.slice(At.length)];
  return e ? `<svg viewBox="0 0 64 64" width="1em" height="1em">${e}</svg>` : Kt;
}
const we = 12;
function Hi(a, t) {
  const e = [a.gruppe, a.einheit].filter(Boolean).map((s) => Bt(s)).join(" · "), i = t.datum ? `<div class="d">${Bt(n("label_date", t.lang, { d: (/* @__PURE__ */ new Date(t.datum + "T00:00:00")).toLocaleDateString(t.lang) }))}</div>` : "";
  return `<div class="lbl"><div class="qr">${Ns(Ls(a.id))}</div><div class="txt"><div class="sym">${Ps(a.symbol)}</div><div class="nm">${Bt(a.name)}</div>` + (e ? `<div class="gr">${e}</div>` : "") + i + '<div class="hint">Nachschub</div></div></div>';
}
const Fi = `
.lbl{display:flex;gap:4mm;align-items:center;box-sizing:border-box;overflow:hidden;font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;color:#000;background:#fff}
.qr{flex:none}.qr svg{display:block;width:100%;height:100%}
.txt{min-width:0}.sym{line-height:1}.sym svg{display:inline-block;vertical-align:-.12em}
.nm{font-weight:800;line-height:1.15;overflow-wrap:anywhere}.gr,.d{color:#444}.hint{color:#999}
.a4 .lbl{height:42mm;padding:3mm;border:.2mm dashed #bbb;border-radius:3mm}.a4 .qr{width:32mm;height:32mm}
.a4 .sym{font-size:20pt}.a4 .nm{font-size:13pt;margin-top:1.5mm}.a4 .gr,.a4 .d{font-size:9pt;margin-top:1mm}.a4 .hint{font-size:7pt;margin-top:2mm}
.small .lbl{width:50mm;height:25mm;padding:2mm;gap:2mm}.small .qr{width:21mm;height:21mm}
.small .sym{display:none}.small .nm{font-size:9pt}.small .gr,.small .d{font-size:7pt;margin-top:.8mm}.small .hint{display:none}
`;
function Is(a, t) {
  const e = Hi(a, t), i = Math.max(1, Math.min(t.format === "a4" ? we : 50, Math.round(t.count))), s = t.format === "a4" ? "@page{size:A4;margin:12mm 10mm}.a4{display:grid;grid-template-columns:repeat(2,1fr);gap:3mm 4mm}" : "@page{size:50mm 25mm;margin:0}.small .lbl{break-after:page}";
  return `<!doctype html><html><head><meta charset="utf-8"><title>${Bt(a.name)}</title><style>html,body{margin:0;background:#fff}${Fi}${s}</style></head><body><div class="${t.format}">${e.repeat(i)}</div></body></html>`;
}
function Hs(a) {
  const t = document.createElement("iframe");
  t.setAttribute("aria-hidden", "true"), t.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden", t.onload = () => {
    const e = t.contentWindow;
    try {
      e.focus(), e.print();
    } catch {
      const i = URL.createObjectURL(new Blob([a], { type: "text/html" }));
      window.open(i, "_blank"), setTimeout(() => URL.revokeObjectURL(i), 6e4);
    }
    setTimeout(() => t.remove(), 6e4);
  }, t.srcdoc = a, document.body.appendChild(t);
}
const st = q`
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
const Ri = "important", Fs = " !" + Ri, dt = qe(class extends Oi {
  constructor(a) {
    var t;
    if (super(a), a.type !== Di.ATTRIBUTE || a.name !== "style" || ((t = a.strings) == null ? void 0 : t.length) > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
  }
  render(a) {
    return Object.keys(a).reduce((t, e) => {
      const i = a[e];
      return i == null ? t : t + `${e = e.includes("-") ? e : e.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${i};`;
    }, "");
  }
  update(a, [t]) {
    const { style: e } = a.element;
    if (this.ft === void 0) return this.ft = new Set(Object.keys(t)), this.render(t);
    for (const i of this.ft) t[i] == null && (this.ft.delete(i), i.includes("-") ? e.removeProperty(i) : e[i] = null);
    for (const i in t) {
      const s = t[i];
      if (s != null) {
        this.ft.add(i);
        const r = typeof s == "string" && s.endsWith(Fs);
        i.includes("-") || r ? e.setProperty(i, r ? s.slice(0, -11) : s, r ? Ri : "") : e[i] = s;
      }
    }
    return gt;
  }
}), mi = ["#F6E3DC", "#F4E1E3", "#FAF0CF", "#E3ECF6", "#EAE4F4", "#F0EBDD", "#E1F0E5", "#F3E6D8"];
function Tt(a) {
  let t = 0;
  for (const e of a) t = t * 31 + e.charCodeAt(0) >>> 0;
  return mi[t % mi.length];
}
const Vt = class Vt extends Q {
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
Vt.properties = {
  value: { type: Number },
  min: { type: Number },
  max: { type: Number },
  big: { type: Boolean },
  compact: { type: Boolean }
}, Vt.styles = q`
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
let ye = Vt;
customElements.define("nachschub-stepper", ye);
const Qe = class Qe extends Q {
  close() {
    this.dispatchEvent(new CustomEvent("close", { bubbles: !0, composed: !0 }));
  }
  render() {
    return l`<div class="backdrop" @click=${(t) => t.target === t.currentTarget && this.close()}>
      <div class="sheet"><slot></slot></div>
    </div>`;
  }
};
Qe.styles = q`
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
    /* class="wide": the shopping list on the kitchen tablet */
    :host(.wide) .sheet {
      width: min(94vw, 1000px);
    }
    @media (max-width: 600px) {
      .backdrop {
        align-items: flex-end;
      }
      .sheet,
      :host(.wide) .sheet {
        width: 100%;
        border-radius: 24px 24px 0 0;
      }
    }
  `;
let $e = Qe;
customElements.define("nachschub-sheet", $e);
function j(a, t, e = 44) {
  const i = t ? { width: `${e}px`, height: `${e}px`, backgroundImage: `url(${t})` } : { width: `${e}px`, height: `${e}px`, background: Tt(a.name), fontSize: `${Math.round(e * 0.6)}px` };
  return l`<div class="thumb ${t ? "photo" : ""}" style=${dt(i)}>${t ? f : et(a.symbol)}</div>`;
}
const nt = q`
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
`, qi = [
  ...Object.keys(Ue).map((a) => At + a),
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
], Qt = class Qt extends Q {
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
          data-opt=${e} @click=${() => this._pick(e)}>${this.symbols ? et(e) : e}</button>`)}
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
Qt.properties = {
  options: { attribute: !1 },
  value: {},
  placeholder: {},
  addLabel: {},
  allowNone: { type: Boolean },
  symbols: { type: Boolean },
  _text: { state: !0 }
}, Qt.styles = [
  nt,
  q`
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
let ze = Qt;
customElements.define("nachschub-picker", ze);
const Yt = class Yt extends Q {
  constructor() {
    super(), this._init = !1, this._mode = "", this._n = 0, this._stock = 0, this._text = "", this._sym = "", this._sel = [], this._perish = !1, this._newShop = "", this._busy = !1, this._err = "", this._date = "", this.groups = [], this.shops = [], this.items = [], this._mergeTo = "", this._more = !1, this._shield = !0, this._sure = !1;
  }
  connectedCallback() {
    super.connectedCallback(), this._shield = !0, this._unshield = Re(() => this._shield = !1);
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this._unshield) == null || t.call(this), this._flushStock();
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
    this._mode = t, this._err = "", this._n = t === "target" ? e.soll : t === "threshold" ? e.schwelle : t === "pack" ? e.gebinde : t === "add_stock" || t === "label" ? 1 : e.haltbarkeit_tage ?? 7, this._date = t === "add_stock" && e.haltbarkeit_tage ? Gt(ke(/* @__PURE__ */ new Date(), e.haltbarkeit_tage)) : "", this._text = t === "group" ? e.gruppe ?? "" : t === "merge" ? "" : t === "unit" ? e.einheit ?? "" : e.name, t === "label" && (this._fmt = "small", this._withDate = !G(e) || e.gruppe === "Tiefkühl", this._date = Gt(/* @__PURE__ */ new Date())), this._mergeTo = "", this._sym = e.symbol, this._sel = [...e.laeden], this._perish = e.verderblich, this._newShop = "";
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
      label: async () => Hs(Is(this.item, this._labelOpts())),
      shelf_life: () => this.api.updateItem(t, { verderblich: this._perish, haltbarkeit_tage: this._perish ? this._n : null })
    };
    return this._doClose(e[this._mode]);
  }
  _labelOpts() {
    return { format: this._fmt, count: this._n, datum: this._withDate ? this._date : void 0, lang: this.lang };
  }
  _labelBody() {
    const t = this.lang, e = this._fmt === "a4" ? we : 50;
    return l`<div class="labelbody">
      <div class="chips-wrap">
        ${["small", "a4"].map((i) => l`<button class="chipx ${this._fmt === i ? "on" : ""}" data-label-fmt=${i}
          @click=${() => {
      this._fmt = i, this._n = Math.min(this._n, i === "a4" ? we : 50);
    }}>${n(i === "a4" ? "label_a4" : "label_small", t)}</button>`)}
      </div>
      <div class="mrow"><span>${n("label_count", t)}</span>
        <nachschub-stepper data-label-n .value=${this._n} .min=${1} .max=${e}
          @change=${(i) => this._n = Math.min(e, i.detail)}></nachschub-stepper></div>
      <div class="mrow"><label class="dl inline"><input type="checkbox" data-label-date-on .checked=${this._withDate}
          @change=${(i) => this._withDate = i.target.checked} /> ${n("label_with_date", t)}</label>
        ${this._withDate ? l`<input class="field" type="date" data-label-date .value=${this._date}
              @input=${(i) => this._date = i.target.value} />` : f}</div>
      <div class="preview ${this._fmt}" data-label-preview>
        ${xs(`<style>${Fi}</style>` + Hi(this.item, this._labelOpts()))}</div>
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
    var i;
    const e = (i = t.target.files) == null ? void 0 : i[0];
    e && await this._guard(async () => this.api.setPhoto(this.item.id, await Ti(e)));
  }
  _toggleShop(t) {
    this._sel = this._sel.includes(t) ? this._sel.filter((e) => e !== t) : [...this._sel, t];
  }
  _addShop() {
    const t = this._newShop.trim();
    t && (this._sel.includes(t) || (this._sel = [...this._sel, t]), this._newShop = "");
  }
  _sub() {
    const t = this.item, e = this.lang, i = [
      G(t) ? n("stock_of", e, { a: t.bestand, b: `${t.soll}${Y(t)}` }) : `${n("stock_now", e)} ${t.bestand}${Y(t)} · ${n("stock_only", e)}`
    ], s = We(t.mhd, e);
    return t.mhd && i.push(n("mhd_short", e, { x: s ? s.text : t.mhd })), t.laeden.length && i.push(t.laeden.join(", ")), i.join(" · ");
  }
  _editor() {
    const t = this.lang, e = this._mode, i = e === "target" || e === "threshold" || e === "pack" ? l`<nachschub-stepper big .value=${this._n} .min=${e === "threshold" ? 0 : 1}
            @change=${(s) => this._n = s.detail}></nachschub-stepper>
            ${e === "pack" ? l`<div class="sub">${n("pack_hint", t)}</div>` : f}` : e === "group" ? l`<nachschub-picker data-group .allowNone=${!0} .options=${this.groups} .value=${this._text}
                .placeholder=${n("new_group", t)} .addLabel=${n("add", t)}
                @change=${(s) => this._text = s.detail}></nachschub-picker>` : e === "name_symbol" ? l`<div class="ns"><input class="field" data-field="name" .value=${this._text} placeholder=${n("name", t)}
                  @input=${(s) => this._text = s.target.value} />
                <nachschub-picker data-symbol .symbols=${!0} .options=${qi} .value=${this._sym}
                  .placeholder=${n("new_symbol", t)} .addLabel=${n("add", t)}
                  @change=${(s) => this._sym = s.detail || this.item.symbol}></nachschub-picker>
                <label class="btn photo-btn">${n("photo", t)}
                  <input type="file" accept="image/*" capture="environment" hidden data-photo
                    @change=${(s) => this._pickPhoto(s)} /></label>
                ${this.photo ? l`<button class="btn" data-remove-photo @click=${() => this._guard(() => this.api.setPhoto(this.item.id, ""))}>${n("remove_photo", t)}</button>` : f}</div>` : e === "merge" ? this._mergeBody() : e === "label" ? this._labelBody() : e === "unit" ? l`<nachschub-picker data-unit .allowNone=${!0} .options=${[.../* @__PURE__ */ new Set([...Pi, ...this.item.einheit ? [this.item.einheit] : []])]}
                    .value=${this._text} .placeholder=${n("unit", t)} .addLabel=${n("add", t)}
                    @change=${(s) => this._text = s.detail}></nachschub-picker>
                  <div class="sub">${n("unit_hint", t)}</div>` : e === "add_stock" ? l`<div class="addstock"><nachschub-stepper big data-add-n .value=${this._n} .min=${1}
                    @change=${(s) => this._n = s.detail}></nachschub-stepper>
                  <label class="dl">${n("mhd_optional", t)}
                    <input class="field" type="date" data-add-mhd .value=${this._date}
                      @input=${(s) => this._date = s.target.value} /></label>
                  <div class="sub">${n("add_stock_sub", t)}</div></div>` : e === "stores" ? l`<div class="chips-wrap">
                    ${[.../* @__PURE__ */ new Set([...this.shops, ...this._sel])].map(
      (s) => l`<button class="chipx ${this._sel.includes(s) ? "on" : ""}" data-shop=${s}
                        @click=${() => this._toggleShop(s)}>${s}</button>`
    )}
                  </div>
                  <div class="row-actions">
                    <input class="field" data-new-shop .value=${this._newShop} placeholder=${n("new_shop", t)}
                      @input=${(s) => this._newShop = s.target.value} />
                    <button class="btn" data-add-shop @click=${() => this._addShop()}>${n("add", t)}</button>
                  </div>
                  <div class="sub">${n("stores_hint", t)}</div>` : l`<div class="sl"><button class="chipx ${this._perish ? "on" : ""}" data-perish
                    @click=${() => this._perish = !this._perish}>${n("perishable", t)}</button>
                  ${this._perish ? l`<div class="mrow"><span>${n("days_n", t, { n: "" }).trim()}</span>
                        <nachschub-stepper big .value=${this._n} .min=${1}
                          @change=${(s) => this._n = s.detail}></nachschub-stepper></div>` : f}</div>`;
    return l`<div class="editor">
      <div class="etitle">${n(e, t)}</div>
      ${i}
      <div class="err">${this._err}</div>
      <div class="row-actions">
        <button class="btn" data-cancel @click=${() => this._mode = ""}>${n("cancel", t)}</button>
        <button class="btn primary" data-save ?disabled=${!this._valid() || this._busy}
          @click=${() => this._save()}>${e === "add_stock" ? n("add_stock_btn", t, { n: this._n }) : n(e === "label" ? "label_print" : "save", t)}</button>
      </div>
    </div>`;
  }
  _mergeBody() {
    const t = this.lang, e = this._text.trim().toLowerCase(), i = (this.items ?? []).filter(
      (r) => r.id !== this.item.id && r.status !== "archiviert" && r.name.toLowerCase().includes(e)
    ), s = (this.items ?? []).find((r) => r.id === this._mergeTo);
    return l`<div class="mergebody"><div class="sub">${n("merge_title", t)}</div>
      <input class="field" data-merge-filter .value=${this._text} placeholder=${n("merge_filter", t)}
        @input=${(r) => this._text = r.target.value} />
      <div class="cands">
        ${i.map((r) => l`<button class="chipx ${r.id === this._mergeTo ? "on" : ""}" data-merge-target=${r.id}
          @click=${() => this._mergeTo = r.id}>${et(r.symbol)} ${r.name}</button>`)}
      </div>
      ${s ? l`<div class="sub" data-merge-summary>${n("merge_sum", t, {
      a: this.item.name,
      b: s.name,
      s: this.item.bestand + s.bestand
    })}</div>` : f}</div>`;
  }
  /** Read-only list of batches ("2 × Mi 23.12. · 1 × So 27.12."); dates change in the MHD card. */
  _batches(t) {
    if ((t.chargen ?? []).filter((r) => r.mhd).length === 0) return f;
    const i = this.lang, s = (t.chargen ?? []).map((r) => `${r.menge} × ${r.mhd ? $t(je(r.mhd), i) : n("no_date", i)}`).join(" · ");
    return l`<div class="mrow" data-batches><span class="ttl">${n("batches", i)}</span><span class="val">${s}</span></div>`;
  }
  _row(t, e, i) {
    return l`<button class="mrow link" data-action=${t} @click=${() => this._open(t)}>
      <span class="ttl">${e}</span><span class="val">${i} ›</span></button>`;
  }
  render() {
    const t = this.lang, e = this.item;
    return l`<div class="shieldwrap">${this._shield ? l`<div class="guard" data-guard></div>` : f}<nachschub-sheet @close=${() => this._close()}>
      <div class="menu">
        <div class="mhead">
          ${j(e, this.photo, 60)}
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
                    @change=${(i) => this._setStockSoon(i.detail)}></nachschub-stepper>
                </div>
              </div>
              ${this._batches(e)}
              <button class="mrow link" data-action="add_stock" @click=${() => this._open("add_stock")}>
                <span><span class="ttl">${n("add_stock", t)}</span><span class="sub block">${n("add_stock_sub", t)}</span></span>
                <span class="val">+ ›</span></button>
              ${G(e) ? this._row("target", n("target", t), String(e.soll)) : f}
              ${G(e) ? this._row("stores", n("stores", t), e.laeden.join(", ") || n("stores_hint", t)) : f}
              ${this._row("shelf_life", n("shelf_life", t), e.verderblich ? n("days_n", t, { n: e.haltbarkeit_tage ?? "?" }) : "–")}
              <button class="mrow link" data-action="label" @click=${() => this._open("label")}>
                <span><span class="ttl">${n("label", t)}</span><span class="sub block">${n("label_sub", t)}</span></span>
                <span class="val">›</span></button>
              <button class="mrow link" data-action="more" @click=${() => this._more = !this._more}>
                <span class="ttl">${n("more_settings", t)}</span><span class="val">${this._more ? "⌃" : "›"}</span></button>
              ${this._more ? l`<div class="more">
                    ${G(e) ? this._row("threshold", n("threshold", t), String(e.schwelle)) : f}
                    ${G(e) ? this._row("pack", n("pack_size", t), String(e.gebinde)) : f}
                    ${this._row("group", n("group", t), e.gruppe ?? "–")}
                    ${this._row("unit", n("unit", t), e.einheit ?? n("pieces", t))}
                    ${this._row("name_symbol", n("name_symbol", t), e.name)}
                    ${e.einmal ? l`<button class="mrow link" data-action="permanent"
                          @click=${() => this._doClose(() => this.api.updateItem(e.id, { einmal: !1 }))}>
                          <span><span class="ttl">${n("kind_toggle_permanent", t)}</span>
                            <span class="sub block">${n("kind_restock_sub", t)}</span></span>
                          <span class="val">›</span></button>` : f}
                    <button class="mrow link" data-action="kind"
                      @click=${() => this._doClose(() => this.api.updateItem(e.id, { nachkauf: !G(e) }))}>
                      <span><span class="ttl">${n(G(e) ? "kind_toggle_stock" : "kind_toggle_restock", t)}</span>
                        <span class="sub block">${n(G(e) ? "kind_stock_sub" : "kind_restock_sub", t)}</span></span>
                      <span class="val">›</span></button>
                    ${this._row("merge", n("merge", t), "")}
                  </div>` : f}
              <button class="mrow link" data-action="pause" @click=${() => this._setStatus("pausiert")}>
                <span><span class="ttl">${n("pause_title", t)}</span><span class="sub block">${n("pause_sub", t)}</span></span>
                <span class="val">${n("pause", t)} ›</span></button>
              <button class="mrow link danger ${this._sure ? "sure" : ""}" data-action="archive"
                @click=${() => this._sure ? this._setStatus("archiviert") : this._sure = !0}>
                <span><span class="ttl">${this._sure ? n("archive_sure", t) : n("archive", t)}</span><span class="sub block">${n("archive_sub", t)}</span></span>
                <span class="val">${this._sure ? n("archive_yes", t) : "›"}</span></button>
              <div class="err">${this._err}</div>
            </div>`}
      </div>
    </nachschub-sheet></div>`;
  }
};
Yt.properties = {
  item: { attribute: !1 },
  api: { attribute: !1 },
  groups: { attribute: !1 },
  shops: { attribute: !1 },
  items: { attribute: !1 },
  _mergeTo: { state: !0 },
  _shield: { state: !0 },
  _sure: { state: !0 },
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
}, Yt.styles = [
  st,
  nt,
  q`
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
      .mrow.danger.sure {
        background: var(--n-red-bg);
      }
      .mrow.danger.sure .val {
        color: var(--n-red-text);
        font-weight: 800;
      }
      .mrow.danger .ttl {
        color: var(--n-red-text);
      }
      .ttl {
        font-weight: 700;
      }
      .val {
        flex: none;
        white-space: nowrap;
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
let Ae = Yt;
customElements.define("nachschub-item-menu", Ae);
class Rs extends HTMLElement {
  connectedCallback() {
    this.detach = Li(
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
customElements.define("nachschub-press", Rs);
function qs(a) {
  return Object.values(a ?? {}).filter((t) => t.entity_id.startsWith("person.")).map((t) => ({ id: String(t.attributes.friendly_name ?? t.entity_id.slice(7)), name: String(t.attributes.friendly_name ?? t.entity_id.slice(7)), picture: t.attributes.entity_picture })).sort((t, e) => t.name.localeCompare(e.name));
}
const _i = ["#3b6fb6", "#b65a8c", "#d08b2c", "#4a9c6d", "#7a5cc4", "#c25b3f"], Jt = class Jt extends Q {
  constructor() {
    super(), this.step = "main", this._n = 1, this._who = "", this._busy = !1, this._shield = !0;
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this._unshield) == null || t.call(this);
  }
  connectedCallback() {
    super.connectedCallback(), this._shield = !0, this._unshield = Re(() => this._shield = !1);
  }
  willUpdate(t) {
    t.has("step") && this.step === "list" && this._startList();
  }
  _go(t) {
    t === "many" && (this._n = Math.min(2, Math.max(1, this.item.bestand))), t === "list" && this._startList(), this.step = t;
  }
  _startList() {
    var e, i;
    const t = this.item;
    this._n = ((e = t.vormerkung) == null ? void 0 : e.menge) ?? Math.max(1, t.soll - t.bestand), this._who = ((i = t.vormerkung) == null ? void 0 : i.fuer) ?? "";
  }
  _close() {
    this.dispatchEvent(new CustomEvent("close", { bubbles: !0, composed: !0 }));
  }
  async _run(t, e) {
    if (!(this._shield || this._busy)) {
      this._busy = !0;
      try {
        await t(), e && this.dispatchEvent(new CustomEvent("done", { detail: e, bubbles: !0, composed: !0 })), this._close();
      } catch (i) {
        this.dispatchEvent(new CustomEvent("failed", { detail: i, bubbles: !0, composed: !0 }));
      } finally {
        this._busy = !1;
      }
    }
  }
  _open(t) {
    const e = this.item, i = this.lang;
    return this._run(() => this.api.consume(e.id, t), { text: n("km_opened_n", i, { name: e.name, n: t }) });
  }
  _empty() {
    const t = this.item, e = t.bestand;
    return this._run(() => this.api.setStock(t.id, 0), {
      text: n("km_emptied", this.lang, { name: t.name }),
      undo: () => this.api.setStock(t.id, e)
    });
  }
  _toList() {
    var s, r;
    const t = this.item, e = t.vormerkung, i = ((r = (s = this.persons) == null ? void 0 : s.find((o) => o.id === this._who)) == null ? void 0 : r.name) ?? this._who;
    return this._run(() => this.api.addToList(t.id, this._n, this._who), {
      text: i ? n("km_listed_for", this.lang, { name: t.name, n: this._n, who: i }) : n("km_listed", this.lang, { name: t.name, n: this._n }),
      undo: () => e ? this.api.addToList(t.id, e.menge, e.fuer) : this.api.removeFromList(t.id)
    });
  }
  _offList() {
    const t = this.item, e = t.vormerkung;
    return this._run(() => this.api.removeFromList(t.id), {
      text: n("km_unlisted", this.lang, { name: t.name }),
      undo: () => e ? this.api.addToList(t.id, e.menge, e.fuer) : Promise.resolve()
    });
  }
  _edit() {
    this._shield || this.dispatchEvent(new CustomEvent("edit", { bubbles: !0, composed: !0 }));
  }
  render() {
    const t = this.item, e = this.lang, i = l`<div class="khead">
      ${j(t, this.photo, 56)}
      <div class="ktxt"><div class="kname">${t.name}</div>
        <div class="ksub">${G(t) ? n("have_target", e, { b: t.bestand, s: `${t.soll}${Y(t)}` }) : `${t.bestand}${Y(t)} · ${n("stock_only", e)}`}${t.vormerkung ? ` · ${n("km_on_list_n", e, { n: t.vormerkung.menge })}` : ""}</div></div>
      <button class="kx" data-close aria-label=${n("close", e)} @click=${() => this._close()}>✕</button>
    </div>`;
    return this.step === "many" ? l`<nachschub-sheet @close=${() => this._close()}><div class="km">${i}
        <div class="klbl">${n("km_how_many_opened", e)}</div>
        <div class="kstep"><nachschub-stepper big data-many .value=${this._n} .min=${1} .max=${Math.max(1, t.bestand)}
          @change=${(s) => this._n = s.detail}></nachschub-stepper></div>
        <div class="krow"><button class="kbtn" data-back @click=${() => this.step = "main"}>${n("back", e)}</button>
          <button class="kbtn primary" data-many-ok ?disabled=${t.bestand <= 0} @click=${() => this._open(this._n)}>${n("km_open_n", e, { n: this._n })}</button></div>
      </div></nachschub-sheet>` : this.step === "list" ? l`<nachschub-sheet @close=${() => this._close()}><div class="km">${i}
        <div class="klbl">${n("km_how_many", e)}</div>
        <div class="kstep"><nachschub-stepper big data-list-n .value=${this._n} .min=${1} .max=${999}
          @change=${(s) => this._n = s.detail}></nachschub-stepper></div>
        <div class="klbl">${n("km_for_whom", e)}</div>
        <div class="who">
          ${[...this.persons ?? [], { id: "", name: n("km_everybody", e) }].map(
      (s, r) => {
        var o;
        return l`<button class="p ${this._who === s.id ? "on" : ""}" data-who=${s.id} aria-pressed=${this._who === s.id ? "true" : "false"}
              @click=${() => this._who = s.id}>
              <span class="av" style="background:${s.id ? _i[r % _i.length] : "var(--n-muted)"}">${s.picture ? l`<img src=${s.picture} alt="" />` : s.id ? (o = [...s.name][0]) == null ? void 0 : o.toUpperCase() : "🏠"}</span>
              <span class="pn">${s.name}</span></button>`;
      }
    )}
        </div>
        <div class="krow">
          ${t.vormerkung ? l`<button class="kbtn" data-unlist @click=${() => this._offList()}>${n("km_unlist", e)}</button>` : l`<button class="kbtn" data-back @click=${() => this._close()}>${n("cancel", e)}</button>`}
          <button class="kbtn primary" data-list-ok @click=${() => this._toList()}>🛒 ${n("km_to_list_btn", e)}</button></div>
      </div></nachschub-sheet>` : l`<nachschub-sheet @close=${() => this._close()}><div class="km">${i}
      <div class="kbtns">
        <button class="big" data-k="one" ?disabled=${t.bestand <= 0} @click=${() => this._open(1)}>
          <span class="ic">➖</span><span><b>${n("km_open_one", e)}</b><small>${n("km_open_one_sub", e)}</small></span></button>
        <button class="big" data-k="many" ?disabled=${t.bestand <= 1} @click=${() => !this._shield && this._go("many")}>
          <span class="ic">🔢</span><span><b>${n("km_open_many", e)}</b><small>${n("km_open_many_sub", e)}</small></span></button>
        <button class="big primary" data-k="list" @click=${() => !this._shield && this._go("list")}>
          <span class="ic">🛒</span><span><b>${t.vormerkung ? n("km_list_change", e) : n("km_to_list", e)}</b><small>${n("km_to_list_sub", e)}</small></span></button>
        <button class="big" data-k="empty" ?disabled=${t.bestand <= 0} @click=${() => this._empty()}>
          <span class="ic">🫙</span><span><b>${n("km_empty", e)}</b><small>${G(t) ? n("km_empty_sub", e) : n("km_empty_sub_stock", e)}</small></span></button>
        <nachschub-press ms="900" @press-long=${() => this._edit()}>
          <button class="big edit" data-k="edit"><span class="ic">✏️</span><span><b>${n("km_edit", e)}</b><small>${n("km_edit_sub", e)}</small></span></button>
        </nachschub-press>
      </div>
    </div></nachschub-sheet>`;
  }
};
Jt.properties = {
  item: { attribute: !1 },
  api: { attribute: !1 },
  persons: { attribute: !1 },
  photo: {},
  lang: {},
  step: {},
  _n: { state: !0 },
  _who: { state: !0 },
  _busy: { state: !0 },
  _shield: { state: !0 }
}, Jt.styles = [
  st,
  nt,
  q`
      .km {
        padding: 18px;
        display: grid;
        gap: 12px;
      }
      .khead {
        display: flex;
        align-items: center;
        gap: 14px;
      }
      .ktxt {
        flex: 1;
        min-width: 0;
      }
      .kname {
        font-size: 22px;
        font-weight: 800;
        overflow-wrap: anywhere;
      }
      .ksub {
        color: var(--n-muted);
        font-size: 15px;
      }
      .kx {
        flex: none;
        width: 44px;
        height: 44px;
        border-radius: 22px;
        border: 1.5px solid var(--n-line);
        background: var(--n-surface);
        color: var(--n-text);
        font-size: 18px;
        cursor: pointer;
      }
      .kbtns {
        display: grid;
        gap: 10px;
      }
      .kbtns .big,
      nachschub-press .big {
        width: 100%;
        display: flex;
        align-items: center;
        gap: 14px;
        text-align: left;
        border-radius: 16px;
        padding: 14px 16px;
        min-height: 64px;
        border: 1.5px solid var(--n-line);
        background: var(--n-surface);
        color: var(--n-text);
        font: inherit;
        cursor: pointer;
      }
      .big b {
        display: block;
        font-size: 18px;
      }
      .big small {
        display: block;
        font-size: 13px;
        color: var(--n-muted);
        margin-top: 2px;
      }
      .big .ic {
        flex: none;
        width: 32px;
        text-align: center;
        font-size: 24px;
      }
      .big.primary {
        background: var(--n-green);
        border-color: var(--n-green);
        color: #fff;
      }
      .big.primary small {
        color: #e3f5ea;
      }
      .big[disabled] {
        opacity: 0.4;
      }
      .big.edit {
        border-style: dashed;
        min-height: 52px;
        padding: 10px 16px;
        background: transparent;
      }
      .big.edit b {
        font-size: 15px;
      }
      nachschub-press {
        display: block;
        touch-action: manipulation;
        user-select: none;
        -webkit-user-select: none;
      }
      .klbl {
        font-size: 12px;
        font-weight: 800;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--n-muted);
        margin-top: 4px;
      }
      .kstep {
        display: flex;
        justify-content: center;
      }
      .who {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));
        gap: 10px;
      }
      .p {
        display: grid;
        justify-items: center;
        gap: 6px;
        padding: 12px 6px;
        border-radius: 18px;
        border: 2px solid var(--n-line);
        background: var(--n-surface);
        color: var(--n-text);
        font: inherit;
        font-weight: 700;
        cursor: pointer;
      }
      .p.on {
        border-color: var(--n-green);
        background: var(--n-green-bg);
      }
      .av {
        width: 52px;
        height: 52px;
        border-radius: 26px;
        display: grid;
        place-items: center;
        color: #fff;
        font-size: 22px;
        font-weight: 800;
        overflow: hidden;
      }
      .av img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .pn {
        max-width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .krow {
        display: flex;
        gap: 10px;
        margin-top: 4px;
      }
      .kbtn {
        flex: 1;
        min-height: 52px;
        border-radius: 14px;
        border: 1.5px solid var(--n-line);
        background: var(--n-surface);
        color: var(--n-text);
        font: inherit;
        font-weight: 700;
        font-size: 16px;
        cursor: pointer;
      }
      .kbtn.primary {
        flex: 2;
        background: var(--n-green);
        border-color: var(--n-green);
        color: #fff;
      }
      .kbtn[disabled] {
        opacity: 0.4;
      }
    `
];
let Se = Jt;
customElements.define("nachschub-kitchen-menu", Se);
function Ut(a) {
  var e;
  const t = G(a) && a.bestand <= a.schwelle ? Math.max(1, a.soll - a.bestand) : 0;
  return Math.max(t, ((e = a.vormerkung) == null ? void 0 : e.menge) ?? 0, 1);
}
const Xt = class Xt extends Q {
  constructor() {
    super(), this._adding = !1, this._shield = !0;
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this._unshield) == null || t.call(this);
  }
  connectedCallback() {
    super.connectedCallback(), this._shield = !0, this._unshield = Re(() => this._shield = !1);
  }
  _close() {
    this.dispatchEvent(new CustomEvent("close", { bubbles: !0, composed: !0 }));
  }
  _pick(t) {
    this._shield || this.dispatchEvent(new CustomEvent("pick", { detail: { id: t.id }, bubbles: !0, composed: !0 }));
  }
  async _act(t, e) {
    if (!this._shield)
      try {
        await t(), this.dispatchEvent(new CustomEvent("done", { detail: e, bubbles: !0, composed: !0 }));
      } catch (i) {
        this.dispatchEvent(new CustomEvent("failed", { detail: i, bubbles: !0, composed: !0 }));
      }
  }
  _skip(t) {
    return this._act(() => this.api.removeFromList(t.id), {
      text: n("sl_skipped", this.lang, { name: t.name }),
      undo: () => this.api.addToList(t.id, Ut(t), "")
    });
  }
  _unlist(t) {
    const e = t.vormerkung;
    return this._act(() => this.api.removeFromList(t.id), {
      text: n("km_unlisted", this.lang, { name: t.name }),
      undo: () => this.api.addToList(t.id, e.menge, e.fuer)
    });
  }
  _dropWish(t) {
    return this._act(() => this.api.removeWish(t.id), {
      text: n("km_unlisted", this.lang, { name: t.text }),
      undo: () => this.api.addWish(t.text, t.menge)
    });
  }
  _row(t, e, i) {
    var s;
    return l`<div class="row" data-row=${t.id}>
      <button class="rmain" @click=${() => this._pick(t)}>${j(t, (s = this.photos) == null ? void 0 : s.call(this, t), 46)}
        <span class="rt"><span class="nm">${t.name}</span><span class="sub">${e}</span></span></button>
      ${i}</div>`;
  }
  render() {
    const t = this.lang, e = (this.items ?? []).filter((g) => g.status === "aktiv"), i = new Set(this.missing ?? []), s = e.filter((g) => i.has(g.id)), r = s.filter((g) => g.vormerkung), o = s.filter((g) => !g.vormerkung), d = e.filter((g) => g.ausgesetzt && !i.has(g.id)), c = this.wishes ?? [], $ = e.filter((g) => !i.has(g.id)).sort((g, H) => +!!H.favorit - +!!g.favorit || g.name.localeCompare(H.name)), z = $.filter((g) => g.favorit).slice(0, 8), m = s.length + c.length;
    return this._adding ? l`<nachschub-sheet class="wide" @close=${() => this._close()}><div class="ls">
        <div class="lhead"><button class="lx" data-add-back aria-label=${n("back", t)} @click=${() => this._adding = !1}>‹</button>
          <h2>${n("sl_pick", t)}</h2>
          <button class="lx" aria-label=${n("close", t)} @click=${() => this._close()}>✕</button></div>
        <div class="tiles" data-pick-grid>${$.map(
      (g) => {
        var H;
        return l`<button class="pt" data-pick=${g.id} @click=${() => this._pick(g)}>
            ${j(g, (H = this.photos) == null ? void 0 : H.call(this, g), 56)}<span class="ptn">${g.favorit ? "★ " : ""}${g.name}</span></button>`;
      }
    )}</div>
      </div></nachschub-sheet>` : l`<nachschub-sheet class="wide" @close=${() => this._close()}><div class="ls">
      <div class="lhead"><span class="cart">🛒</span><h2>${n("sl_title", t)}${m ? ` · ${m}` : ""}</h2>
        <button class="addbtn" data-add @click=${() => !this._shield && (this._adding = !0)}>+ ${n("sl_add", t)}</button>
        <button class="lx" data-close aria-label=${n("close", t)} @click=${() => this._close()}>✕</button></div>
      <div class="cols">
        <div class="col">
          ${m ? f : l`<div class="empty" data-list-empty>${n("sl_empty", t)}</div>`}
          ${o.length ? l`<div class="fset"><div class="lbl">${n("sl_low", t)} · ${o.length}</div>${o.map((g) => this._row(
      g,
      n("sl_have_buy", t, { b: `${g.bestand}${Y(g)}`, n: Ut(g) }),
      l`<button class="skip" data-skip=${g.id} @click=${() => this._skip(g)}>${n("sl_skip", t)}</button>`
    ))}</div>` : f}
          ${r.length ? l`<div class="fset"><div class="lbl">${n("sl_marked", t)} · ${r.length}</div>${r.map((g) => this._row(
      g,
      n("sl_buy_n", t, { n: `${g.vormerkung.menge}${Y(g)}` }),
      l`<span class="fset">${g.vormerkung.von ? l`<span class="who" data-who-pill>${g.vormerkung.von}</span>` : f}
                    <button class="x" data-unlist=${g.id} aria-label=${n("km_unlist", t)} @click=${() => this._unlist(g)}>✕</button></span>`
    ))}</div>` : f}
          ${d.length ? l`<div class="fset"><div class="lbl">${n("sl_skipped_head", t)} · ${d.length}</div>${d.map((g) => this._row(
      g,
      n("sl_have_buy", t, { b: `${g.bestand}${Y(g)}`, n: Ut(g) }),
      l`<button class="skip" data-unskip=${g.id} @click=${() => this._pick(g)}>${n("sl_unskip", t)}</button>`
    ))}</div>` : f}
        </div>
        <div class="col">
          ${c.length ? l`<div class="fset"><div class="lbl">${n("sl_wishes", t)} · ${c.length}</div>${c.map(
      (g) => l`<div class="row" data-wish=${g.id}><span class="rmain static"><span class="wic">💭</span>
                    <span class="rt"><span class="nm">${g.text}</span><span class="sub">${n("sl_buy_n", t, { n: g.menge })}</span></span></span>
                    ${g.von ? l`<span class="who">${g.von}</span>` : f}
                    <button class="x" data-drop-wish=${g.id} aria-label=${n("km_unlist", t)} @click=${() => this._dropWish(g)}>✕</button></div>`
    )}</div>` : f}
          ${z.length ? l`<div class="fset"><div class="lbl">${n("sl_quick", t)} · ★ ${n("favourites", t)}</div>
              <div class="tiles small">${z.map(
      (g) => {
        var H;
        return l`<button class="pt" data-quick=${g.id} @click=${() => this._pick(g)}>
                  ${j(g, (H = this.photos) == null ? void 0 : H.call(this, g), 48)}<span class="ptn">${g.name}</span></button>`;
      }
    )}</div></div>` : f}
        </div>
      </div>
    </div></nachschub-sheet>`;
  }
};
Xt.properties = {
  items: { attribute: !1 },
  missing: { attribute: !1 },
  wishes: { attribute: !1 },
  api: { attribute: !1 },
  photos: { attribute: !1 },
  lang: {},
  _adding: { state: !0 },
  _shield: { state: !0 }
}, Xt.styles = [
  st,
  nt,
  q`
      .fset {
        display: contents;
      }
      .ls {
        padding: 18px;
        display: grid;
        gap: 10px;
      }
      .lhead {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .lhead h2 {
        flex: 1;
        min-width: 0;
        margin: 0;
        font-size: 24px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .cart {
        font-size: 26px;
      }
      .lx {
        flex: none;
        width: 44px;
        height: 44px;
        border-radius: 22px;
        border: 1.5px solid var(--n-line);
        background: var(--n-surface);
        color: var(--n-text);
        font-size: 20px;
        cursor: pointer;
      }
      .addbtn {
        flex: none;
        white-space: nowrap;
        border: 0;
        border-radius: 22px;
        height: 44px;
        padding: 0 18px;
        background: var(--n-green);
        color: #fff;
        font: inherit;
        font-weight: 700;
        font-size: 16px;
        cursor: pointer;
      }
      .cols {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        gap: 20px;
        align-items: start;
      }
      @media (max-width: 760px) {
        .cols {
          grid-template-columns: minmax(0, 1fr);
        }
      }
      /* phone: compact header and buttons so nothing runs off the edge */
      @media (max-width: 600px) {
        .ls {
          padding: 16px 14px;
        }
        .lhead {
          gap: 8px;
        }
        .lhead h2 {
          font-size: 20px;
        }
        .cart {
          display: none;
        }
        .addbtn {
          padding: 0 14px;
          font-size: 15px;
        }
        .skip {
          padding: 0 10px;
          font-size: 12px;
        }
        .row {
          gap: 8px;
        }
      }
      .col {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 8px;
        min-width: 0;
      }
      .lbl {
        font-size: 12px;
        font-weight: 800;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--n-muted);
        margin: 8px 2px 0;
      }
      .empty {
        color: var(--n-muted);
        padding: 12px 2px;
        font-weight: 600;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 10px;
        border: 1px solid var(--n-border);
        border-radius: 14px;
        padding: 6px 10px 6px 6px;
        background: var(--n-bg);
      }
      .rmain {
        flex: 1;
        min-width: 0;
        display: flex;
        align-items: center;
        gap: 12px;
        border: 0;
        background: none;
        color: var(--n-text);
        font: inherit;
        text-align: left;
        cursor: pointer;
        padding: 0;
      }
      .rmain.static {
        cursor: default;
      }
      .wic {
        width: 46px;
        height: 46px;
        display: grid;
        place-items: center;
        font-size: 26px;
      }
      .rt {
        display: grid;
        min-width: 0;
      }
      .nm {
        font-weight: 700;
        font-size: 16px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .sub {
        font-size: 13px;
        color: var(--n-muted);
      }
      .who {
        flex: none;
        font-size: 12px;
        font-weight: 800;
        border-radius: 999px;
        padding: 4px 10px;
        background: var(--n-yellow-bg);
        color: var(--n-yellow-text);
      }
      .x {
        flex: none;
        width: 40px;
        height: 40px;
        border-radius: 20px;
        border: 1.5px solid var(--n-line);
        background: var(--n-surface);
        color: var(--n-text);
        font-size: 16px;
        cursor: pointer;
      }
      .skip {
        flex: none;
        border: 1.5px solid var(--n-line);
        background: var(--n-surface);
        color: var(--n-text);
        border-radius: 12px;
        min-height: 40px;
        padding: 0 12px;
        font: inherit;
        font-size: 13px;
        font-weight: 700;
        cursor: pointer;
      }
      .tiles {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(118px, 1fr));
        gap: 10px;
        max-height: 70vh;
        overflow: auto;
      }
      .tiles.small {
        grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
      }
      .pt {
        display: grid;
        justify-items: center;
        gap: 6px;
        padding: 12px 8px;
        border-radius: 16px;
        border: 1.5px solid var(--n-line);
        background: var(--n-bg);
        color: var(--n-text);
        font: inherit;
        cursor: pointer;
        min-height: 110px;
      }
      .ptn {
        font-weight: 700;
        font-size: 14px;
        text-align: center;
        overflow-wrap: anywhere;
      }
    `
];
let Ee = Xt;
customElements.define("nachschub-list-sheet", Ee);
const Us = /* @__PURE__ */ new Set([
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
function js(a) {
  return a.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
function Rt(a, t = /* @__PURE__ */ new Set()) {
  return a ? [
    ...new Set(
      js(a).split(/[^a-z]+/).filter((e) => e.length >= 3 && !Us.has(e) && !t.has(e))
    )
  ] : [];
}
function Ws(a, t) {
  if (a === t) return !0;
  const [e, i] = a.length <= t.length ? [a, t] : [t, a];
  return e.length < 4 ? !1 : i.includes(e) || e.endsWith("en") && i.includes(e.slice(0, -2)) || e.endsWith("n") && i.includes(e.slice(0, -1));
}
function me(a, t) {
  return a.length === 0 || t.length === 0 ? 0 : a.filter((i) => t.some((s) => Ws(i, s))).length / a.length;
}
function Ks(a, t, e = 3) {
  if (!(a != null && a.name)) return [];
  const i = new Set(Rt(a.marke)), s = Rt(a.name, i), r = Rt(a.kategorie, i), o = [];
  for (const d of t) {
    if (d.status !== "aktiv") continue;
    const c = Rt(d.name, i), $ = me(c, s), z = me(c, r);
    if ($ === 0 && z === 0) continue;
    const m = Ni(d) || (d.korb ?? 0) > 0, g = !!a.gruppe && a.gruppe === d.gruppe, H = me(s, c), W = 3 * $ + H + 2 * z + (g ? 1 : 0) + (m ? 1.5 : 0);
    !m && $ < 0.5 || o.push({ item: d, score: W, onList: m });
  }
  return o.sort((d, c) => c.score - d.score || d.item.name.localeCompare(c.item.name)).slice(0, e);
}
function Ui(a) {
  if (!/^\d{6}$/.test(a)) return;
  const t = 2e3 + Number(a.slice(0, 2)), e = Number(a.slice(2, 4));
  let i = Number(a.slice(4, 6));
  if (!(e < 1 || e > 12))
    return i === 0 && (i = new Date(t, e, 0).getDate()), `${t}-${String(e).padStart(2, "0")}-${String(i).padStart(2, "0")}`;
}
const bi = (a, t) => Number(a) / 10 ** t, ji = "";
function vi(a, t) {
  const e = a.indexOf(ji, t);
  return e < 0 ? [a.slice(t), a.length] : [a.slice(t, e), e + 1];
}
function Gs(a) {
  const t = {};
  let e = 0;
  for (; e < a.length; ) {
    if (a[e] === ji) {
      e += 1;
      continue;
    }
    const i = a.slice(e, e + 2), s = a.slice(e, e + 4);
    if (i === "01" || i === "02")
      t.gtin ?? (t.gtin = a.slice(e + 2, e + 16)), e += 16;
    else if (i === "15" || i === "17" || i === "11" || i === "13") {
      const r = Ui(a.slice(e + 2, e + 8));
      (i === "15" || i === "17") && (t.mhd = r ?? t.mhd), e += 8;
    } else if (/^310\d$/.test(s))
      t.kg = bi(a.slice(e + 4, e + 10), Number(s[3])), e += 10;
    else if (/^392\d$/.test(s)) {
      const [r, o] = vi(a, e + 4);
      /^\d+$/.test(r) && (t.preis = bi(r, Number(s[3]))), e = o;
    } else if (i === "10") {
      const [r, o] = vi(a, e + 2);
      t.charge = r, e = o;
    } else
      break;
  }
  return t;
}
function Zs(a) {
  const t = a.split("/").filter(Boolean), e = /* @__PURE__ */ new Map(), i = t.indexOf("01");
  if (i < 0) return e;
  for (let s = i; s + 1 < t.length; s += 2) e.set(t[s], decodeURIComponent(t[s + 1]));
  return e;
}
function Ke(a) {
  const t = a.trim();
  if (!t || /^\d+$/.test(t) && !(t.length >= 16 && t.startsWith("01"))) return null;
  let e = {};
  try {
    const r = new URL(t), o = r.searchParams, d = Zs(r.pathname), c = ($) => o.get($) ?? d.get($) ?? null;
    e = {
      gtin: c("01") ?? void 0,
      mhd: Ui(c("15") ?? c("17") ?? ""),
      charge: c("10") ?? void 0
    };
  } catch {
    const r = t.replace(/^\][A-Za-z]\d/, "").replace(/^\x1d+/, "").replace(/\((\d{2,4})\)/g, "$1");
    /^0[12]\d{14}/.test(r) && (e = Gs(r));
  }
  const i = e.gtin;
  if (!i || !/^\d{8,14}$/.test(i)) return null;
  const s = i.length === 14 && i[0] === "0" ? i.slice(1) : i;
  return Nt(s) ? { ...e, gtin: s } : null;
}
const Wi = (a) => {
  var t;
  return ((t = Ke(a)) == null ? void 0 : t.gtin) ?? null;
};
function Ki(a) {
  const t = a.trim(), e = Ke(t);
  return e ? { code: e.gtin, raw: t, gs1: e } : { code: t };
}
let Gi;
const Zi = (a, t) => {
  Gi = { at: (/* @__PURE__ */ new Date()).toISOString(), via: a, raw: typeof t == "string" ? t : JSON.stringify(t) };
}, Vs = () => Gi;
function Qs(a) {
  var e, i;
  const t = (e = a == null ? void 0 : a.auth) == null ? void 0 : e.external;
  return {
    externalBus: !!t && typeof t.sendMessage == "function",
    hasBarCodeScanner: ((i = t == null ? void 0 : t.config) == null ? void 0 : i.hasBarCodeScanner) ?? null,
    barcodeDetector: !!globalThis.BarcodeDetector
  };
}
async function Vi(a, t) {
  var i, s;
  const e = (i = a == null ? void 0 : a.auth) == null ? void 0 : i.external;
  if (e && typeof e.sendMessage == "function" && typeof e.addCommandHandler == "function") {
    const r = (s = e.config) == null ? void 0 : s.hasBarCodeScanner;
    if (r !== 0 && r !== !1) return Ys(e, t);
  }
  return Js();
}
function Ys(a, t) {
  return new Promise((e) => {
    let i = !1;
    a.addCommandHandler((s) => {
      var r, o;
      return i ? !1 : (((s == null ? void 0 : s.command) === "bar_code/scan_result" || (s == null ? void 0 : s.command) === "bar_code/aborted") && Zi("app", s), (s == null ? void 0 : s.command) === "bar_code/scan_result" ? (i = !0, a.sendMessage({ type: "bar_code/close" }), e({ status: "ok", ...Ki(String(((r = s.payload) == null ? void 0 : r.rawValue) ?? "")) }), !0) : (s == null ? void 0 : s.command) === "bar_code/aborted" ? (i = !0, e(
        ((o = s.payload) == null ? void 0 : o.reason) === "alternative_options" ? { status: "unavailable" } : { status: "cancelled" }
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
async function Js() {
  var o;
  const a = globalThis.BarcodeDetector;
  if (!a || !((o = navigator == null ? void 0 : navigator.mediaDevices) != null && o.getUserMedia)) return { status: "unavailable" };
  let t;
  try {
    t = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
  } catch {
    return { status: "unavailable" };
  }
  const e = new a({ formats: ["ean_13", "ean_8", "upc_a", "upc_e"] }), i = document.createElement("div");
  i.style.cssText = "position:fixed;inset:0;z-index:1000;background:#000;display:flex;flex-direction:column";
  const s = document.createElement("video");
  s.style.cssText = "flex:1;min-height:0;object-fit:cover", s.setAttribute("playsinline", ""), s.srcObject = t;
  const r = document.createElement("button");
  return r.textContent = "✕", r.style.cssText = "padding:18px;font-size:20px", i.append(s, r), document.body.appendChild(i), await s.play().catch(() => {
  }), new Promise((d) => {
    let c = !1;
    const $ = (m) => {
      c || (c = !0, t.getTracks().forEach((g) => g.stop()), i.remove(), d(m));
    };
    r.onclick = () => $({ status: "cancelled" });
    const z = async () => {
      if (!c) {
        try {
          const m = await e.detect(s);
          if (m.length)
            return Zi("camera", { rawValue: m[0].rawValue, format: m[0].format }), $({ status: "ok", ...Ki(String(m[0].rawValue)) });
        } catch {
        }
        setTimeout(z, 300);
      }
    };
    z();
  });
}
const Xs = /fleisch|wurst|schinken|milch|sahne|rahm|cream|butter|joghurt|quark|käse|kaese|frisch|fisch|geflügel|salat|obst|gemüse|brot|meat|dairy|cheese|fresh|fish/i, te = class te extends Q {
  constructor() {
    super(), this._symAuto = !0, this.groups = [], this.shops = [], this._name = "", this._symbol = "📦", this._gruppe = "", this._soll = 1, this._schwelle = 0, this._gebinde = 1, this._perish = !1, this._days = 3, this._sel = [], this._newShop = "", this._err = "", this._busy = !1, this._kind = "restock", this._stock = 1, this._mhd = "", this._unit = "", this._full = !1;
  }
  willUpdate(t) {
    var e, i, s, r;
    if (t.has("prefill") && ((e = this.prefill) != null && e.name) && !this._name && (this._name = this.prefill.name), t.has("prefill") && ((i = this.prefill) != null && i.gebinde) && this.prefill.gebinde > 1 && (this._gebinde = this.prefill.gebinde), t.has("prefill") && ((s = this.prefill) != null && s.gruppe) && !this._gruppe) {
      const o = this.prefill.gruppe.toLowerCase();
      this._gruppe = (this.groups ?? []).find((d) => d.toLowerCase() === o) ?? this.prefill.gruppe;
    }
    t.has("prefill") && this._autoSymbol(), t.has("defaultKind") && this.defaultKind && (this._kind = this.defaultKind), t.has("shop") && this.shop && !this._sel.includes(this.shop) && (this._sel = [...this._sel, this.shop]), t.has("prefill") && Xs.test(((r = this.prefill) == null ? void 0 : r.kategorie) ?? "") && (this._perish = !0);
  }
  /** Pictogram from name/category ("Nutella" -> nut-nougat jar), else the group's, else the default. */
  _autoSymbol() {
    var e, i;
    if (!this._symAuto) return;
    const t = (e = this.prefill) != null && e.gruppe ? ws[this.prefill.gruppe] : void 0;
    this._symbol = zs(this._name, (i = this.prefill) == null ? void 0 : i.kategorie) ?? t ?? Kt;
  }
  _valid() {
    return this._name.trim() !== "" && this._soll >= 1;
  }
  _close() {
    this.dispatchEvent(new CustomEvent("close", { bubbles: !0, composed: !0 }));
  }
  async _pick(t) {
    var i;
    const e = (i = t.target.files) == null ? void 0 : i[0];
    if (e)
      try {
        this._photo = await Ti(e);
      } catch (s) {
        this._err = s instanceof Error ? s.message : String(s);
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
        const t = this.prefill, e = this._kind === "stock", i = await this.api.addItem(e ? {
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
          // a one-off is bought now: it starts empty so it is on the list
          ...this.bought || this._kind === "once" ? { bestand: 0 } : {},
          schwelle: this._kind === "once" ? 0 : this._schwelle,
          ...this._kind === "once" ? { einmal: !0 } : {},
          ...this._gebinde > 1 ? { gebinde: this._gebinde } : {},
          ...this._perish ? { verderblich: !0, haltbarkeit_tage: this._days } : {},
          ...this._sel.length ? { laeden: this._sel } : {},
          ...t != null && t.ean ? { ean: t.ean } : {},
          ...t != null && t.packung ? { packung: t.packung } : {},
          ...t != null && t.kategorie ? { kategorie: t.kategorie } : {}
        });
        this._photo && await this.api.setPhoto(i.id, this._photo), this.dispatchEvent(new CustomEvent("saved", { bubbles: !0, composed: !0, detail: i })), this._close();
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
        <div class="card"><div class="lbl">${n(this._kind === "once" ? "once_amount" : "target", t)}</div>
          <nachschub-stepper compact data-soll .value=${this._soll} .min=${1}
            @change=${(i) => this._soll = i.detail}></nachschub-stepper></div>
        ${this._kind === "once" ? l`<div class="card"><div class="hint">${n("once_hint", t)}</div></div>` : l`<div class="card"><div class="lbl">${n("threshold_long", t)}</div>
              <nachschub-stepper compact data-schwelle .value=${this._schwelle} .min=${0}
                @change=${(i) => this._schwelle = i.detail}></nachschub-stepper></div>`}
      </div>
      <div class="card">
        <div class="lbl">${n("stores", t)} (${n("stores_hint", t)})</div>
        <div class="chips-wrap">
          ${e.map((i) => l`<button class="chipx ${this._sel.includes(i) ? "on" : ""}" data-shop=${i}
            @click=${() => this._toggle(i)}>${i}</button>`)}
        </div>
        <div class="row-actions">
          <input class="field" data-new-shop .value=${this._newShop} placeholder=${n("new_shop", t)}
            @input=${(i) => this._newShop = i.target.value} />
          <button class="btn" data-add-shop @click=${() => this._addShop()}>${n("add", t)}</button>
        </div>
      </div>
      <div class="card">
        <div class="lbl">${n("pack_size", t)}</div>
        <nachschub-stepper compact data-gebinde .value=${this._gebinde} .min=${1}
          @change=${(i) => this._gebinde = i.detail}></nachschub-stepper>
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
  /** Shop variant: what you need standing at the shelf, nothing more. */
  _quickForm() {
    const t = this.lang, e = this.prefill, i = { name: this._name || "?", symbol: this._symbol }, s = this._kind !== "restock";
    return l`<div class="form quick" data-quick-form>
      <div class="fhead"><h2>${n("new_item", t)}</h2>
        <button class="fx" data-close aria-label=${n("close", t)} @click=${() => this._close()}>✕</button></div>
      <div class="card">
        <div class="namerow">
          ${j(i, this._photo, 56)}
          <label class="grow">${n("name", t)}
            <input class="field" data-field="name" .value=${this._name}
              @input=${(r) => {
      this._name = r.target.value, this._autoSymbol();
    }} /></label>
        </div>
        ${e != null && e.packung || this.hint ? l`<div class="tags">
          ${e != null && e.packung ? l`<span class="tag">${e.packung}</span>` : f}
          ${this.hint ? l`<span class="hint">${this.hint}</span>` : f}</div>` : f}
      </div>
      <div class="card qrow">
        <div class="lbl">${n("qf_amount", t)}</div>
        <nachschub-stepper data-soll .value=${this._soll} .min=${1}
          @change=${(r) => this._soll = r.detail}></nachschub-stepper>
      </div>
      <div class="kinds two" role="radiogroup" aria-label=${n("kind", t)}>
        ${["once", "restock"].map((r) => l`<button class="kindbtn ${r === "once" === s ? "on" : ""}"
          role="radio" aria-checked=${r === "once" === s ? "true" : "false"} data-kind=${r}
          @click=${() => this._kind = r}>
          <span class="kt">${n(r === "once" ? "kind_once" : "qf_restock", t)}</span>
          <span class="ks">${n(r === "once" ? "qf_once_sub" : "qf_restock_sub", t, { shop: this.shop ?? "" })}</span></button>`)}
      </div>
      <div class="err">${this._err}</div>
      <div class="row-actions three">
        <button class="btn" data-cancel @click=${() => this._close()}>${n("cancel", t)}</button>
        <button class="btn" data-more @click=${() => this._full = !0}>${n("qf_more", t)}</button>
        <button class="btn primary" data-save ?disabled=${!this._valid() || this._busy}
          @click=${() => this._save()}>${n("save", t)}</button>
      </div>
    </div>`;
  }
  render() {
    if (this.quick && !this._full) return this._quickForm();
    const t = this.lang, e = this.prefill, i = { name: this._name || "?", symbol: this._symbol };
    return l`<div class="form">
      <div class="fhead"><h2>${n("new_item", t)}</h2>
        <button class="fx" data-close aria-label=${n("close", t)} @click=${() => this._close()}>✕</button></div>
      <div class="card">
        <div class="namerow">
          ${j(i, this._photo, 56)}
          <label class="grow">${n("name", t)}
            <input class="field" data-field="name" .value=${this._name}
              @input=${(s) => {
      this._name = s.target.value, this._autoSymbol();
    }} /></label>
        </div>
        <div class="tags">
          ${e != null && e.packung ? l`<span class="tag">${e.packung}</span>` : f}
          ${e != null && e.kategorie ? l`<span class="tag">${e.kategorie}</span>` : f}
          ${this.hint ? l`<span class="hint">${this.hint}</span>` : f}
        </div>
      </div>
      <div class="kinds" role="radiogroup" aria-label=${n("kind", t)}>
        ${["once", "restock", "stock"].map((s) => l`<button class="kindbtn ${this._kind === s ? "on" : ""}"
          role="radio" aria-checked=${this._kind === s ? "true" : "false"} data-kind=${s}
          @click=${() => this._kind = s}>
          <span class="kt">${n(`kind_${s === "restock" ? "restock" : s === "stock" ? "stock" : "once"}`, t)}</span>
          <span class="ks">${n(`kind_${s === "restock" ? "restock" : s === "stock" ? "stock" : "once"}_sub`, t)}</span></button>`)}
      </div>
      ${this._kind === "stock" ? this._stockFields() : this._restockFields()}
      <div class="card">
        <div class="lbl">${n("group", t)}</div>
        <nachschub-picker data-group .allowNone=${!0} .options=${this.groups ?? []} .value=${this._gruppe}
          .placeholder=${n("new_group", t)} .addLabel=${n("add", t)}
          @change=${(s) => this._gruppe = s.detail}></nachschub-picker>
      </div>
      ${e != null && e.ean ? f : l`<div class="card">
            <div class="lbl">${n("unit", t)}</div>
            <nachschub-picker data-unit .allowNone=${!0} .options=${Pi} .value=${this._unit}
              .placeholder=${n("unit", t)} .addLabel=${n("add", t)}
              @change=${(s) => this._unit = s.detail}></nachschub-picker>
            <div class="hint">${n("unit_hint", t)}</div>
          </div>`}
      <div class="card">
        <div class="lbl">${n("symbol", t)}</div>
        <nachschub-picker data-symbol .symbols=${!0} .options=${qi} .value=${this._symbol}
          .placeholder=${n("new_symbol", t)} .addLabel=${n("add", t)}
          @change=${(s) => {
      this._symbol = s.detail || "📦", this._symAuto = !1;
    }}></nachschub-picker>
      </div>
      <div class="err">${this._err}</div>
      <label class="btn photo">${e != null && e.ean ? n("photo", t) : n("photo_no_barcode", t)}
        <input type="file" accept="image/*" capture="environment" hidden data-photo @change=${(s) => this._pick(s)} /></label>
      <div class="row-actions">
        <button class="btn" data-cancel @click=${() => this._close()}>${n("cancel", t)}</button>
        <button class="btn primary" data-save ?disabled=${!this._valid() || this._busy}
          @click=${() => this._save()}>${n("save", t)}</button>
      </div>
    </div>`;
  }
};
te.properties = {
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
  defaultKind: {},
  quick: { type: Boolean },
  shop: {},
  _full: { state: !0 },
  _stock: { state: !0 },
  _mhd: { state: !0 },
  _unit: { state: !0 },
  _err: { state: !0 },
  _busy: { state: !0 }
}, te.styles = [
  st,
  nt,
  q`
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
      .fhead {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .fhead h2 {
        flex: 1;
        min-width: 0;
      }
      .fx {
        flex: none;
        width: 44px;
        height: 44px;
        border-radius: 22px;
        border: 1.5px solid var(--n-line);
        background: var(--n-surface);
        color: var(--n-text);
        font-size: 18px;
        cursor: pointer;
      }
      .kinds {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 8px;
      }
      .row-actions.three .btn {
        padding-left: 8px;
        padding-right: 8px;
      }
      .row-actions.three .btn.primary {
        flex: 1.4;
      }
      .kinds.two {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .qrow {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      .kindbtn {
        display: grid;
        align-content: start;
        gap: 4px;
        text-align: left;
        padding: 10px 11px;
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
        font-size: 15px;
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
let Me = te;
customElements.define("nachschub-artikel-form", Me);
const ee = class ee extends Q {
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
    var s;
    this._step = "scanning";
    const t = this.lang, e = await Vi((s = this.api) == null ? void 0 : s.hass, {
      title: n("scan_title", t),
      description: n("scan_desc", t),
      alternativeLabel: n("manual_ean", t)
    });
    if (e.status === "cancelled") return this._close();
    if (e.status === "unavailable") {
      this._step = "manual";
      return;
    }
    const i = Ds(e.raw ?? e.code);
    if (i) return this._label(i);
    this._ean = e.code, this._gs1 = e.gs1, await this._doLookup();
  }
  /** Own Nachschub label (QR "NSB:<id>"): the item is known without any lookup. */
  _label(t) {
    const e = Os(this.items ?? [], t);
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
    var t, e;
    if (!Nt(this._ean)) {
      this._err = n("invalid_ean", this.lang), this._step = "manual";
      return;
    }
    this._step = "lookup", this._err = "";
    try {
      this._lookup = await this.api.lookupBarcode(this._ean);
      const i = (t = this._lookup) == null ? void 0 : t.known_item_id;
      if (i && this._direct()) {
        this._announce(), this.dispatchEvent(new CustomEvent("item-scanned", { detail: i, bubbles: !0, composed: !0 })), this._close();
        return;
      }
      const s = i && this.openable ? (e = this.items) == null ? void 0 : e.find((r) => r.id === i) : void 0;
      if (s && s.status !== "archiviert") {
        this._announce(), this.dispatchEvent(new CustomEvent("open-item", { detail: s.id, bubbles: !0, composed: !0 })), this._close();
        return;
      }
      this._step = i ? "known" : this._matchStep() ? "match" : "form";
    } catch (i) {
      this._err = i instanceof Error ? i.message : String(i), this._step = "manual";
    }
  }
  /** Buying or listing an unknown code: first ask whether it is an existing item (other shop, other brand). */
  _matchStep() {
    return !this._direct() || this.wishName ? !1 : this._matches().length > 0;
  }
  _matches() {
    var t;
    return Ks((t = this._lookup) == null ? void 0 : t.product, this.items);
  }
  _match() {
    var s;
    const t = this.lang, e = this._matches(), i = (s = this._lookup) == null ? void 0 : s.product;
    return l`<div class="manual match" data-match>
      <h2>${n("match_title", t)}</h2>
      <div class="scanned">${i ? this._name() : n("match_unknown_code", t, { ean: this._ean })}</div>
      <div class="hits">${e.map(
      (r) => l`<button class="hit ${r.onList ? "on" : ""}" data-match-to=${r.item.id} @click=${() => this._assignTo(r.item.id)}>
          <span class="sym">${et(r.item.symbol)}</span>
          <span class="hn">${r.item.name}</span>
          ${r.onList ? l`<span class="tag">${n("match_on_list", t)}</span>` : ""}</button>`
    )}</div>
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
    const i = e.product.quelle;
    return n(i === "obf" ? "from_obf" : i === "opf" ? "from_opf" : "from_off", t);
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
    const t = this.lang, e = this._filter.trim().toLowerCase(), i = this.items.filter((s) => s.status !== "archiviert" && s.name.toLowerCase().includes(e));
    return l`<div class="manual"><div>${n("assign_title", t, { ean: this._ean })}</div>
      <input data-assign-filter .value=${this._filter} placeholder=${n("merge_filter", t)}
        @input=${(s) => this._filter = s.target.value} />
      <div class="cands">${i.map((s) => l`<button data-assign-to=${s.id} @click=${() => this._assignTo(s.id)}>${et(s.symbol)} ${s.name}</button>`)}</div>
      <div class="err">${this._err}</div>
      <div class="buttons"><button data-back @click=${() => this._step = this._from}>${n("cancel", t)}</button></div>
    </div>`;
  }
  _known() {
    const t = this.lang, e = this._lookup.known_item_id, i = this.items.find((s) => s.id === e);
    return l`<div class="known">
      <div>${n("known_item", t, { name: (i == null ? void 0 : i.name) ?? e })}</div>
      <div class="err">${this._err}</div>
      <div class="buttons">
        ${i && i.status !== "aktiv" ? l`<button data-reactivate class="primary" @click=${() => this._reactivate(e)}>${n("reactivate", t)}</button>` : ""}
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
        <button data-ok class="primary" ?disabled=${!Nt(this._ean)}
          @click=${() => this._doLookup()}>${n("ok", t)}</button>
      </div>
    </div>`;
  }
  render() {
    var e, i, s, r, o, d, c, $;
    const t = this.lang;
    return l`<div class="flow">
      ${this._step === "manual" ? this._manual() : this._step === "known" ? this._known() : this._step === "assign" ? this._assign() : this._step === "match" ? this._match() : this._step === "form" ? l`<div class="formwrap"><button class="link" data-assign @click=${() => {
      this._filter = "", this._from = "form", this._step = "assign";
    }}>${n("assign_ean", t)}</button>
              <nachschub-artikel-form .api=${this.api} .lang=${t}
                .prefill=${{ name: this._name(), ean: this._ean, packung: ((i = (e = this._lookup) == null ? void 0 : e.product) == null ? void 0 : i.menge) ?? null, gebinde: ((r = (s = this._lookup) == null ? void 0 : s.product) == null ? void 0 : r.gebinde) ?? 1, kategorie: ((d = (o = this._lookup) == null ? void 0 : o.product) == null ? void 0 : d.kategorie) ?? null, gruppe: (($ = (c = this._lookup) == null ? void 0 : c.product) == null ? void 0 : $.gruppe) ?? null }}
                .shops=${this.shops}
                .defaultKind=${this._direct() ? "once" : void 0}
                .quick=${this._direct()} .shop=${this.mode === "buy" ? this.shop : void 0}
                .hint=${this._hint()}
                ?bought=${this._direct()}
                @saved=${(z) => {
      this._direct() && (this._announce(), this.dispatchEvent(new CustomEvent("item-created", { detail: z.detail, bubbles: !0, composed: !0 })));
    }}
                .groups=${[...new Set(this.items.map((z) => z.gruppe).filter(Boolean))]}
                @close=${() => this._close()}></nachschub-artikel-form></div>` : l`<div class="wait">${n("looking_up", t)}</div>`}
    </div>`;
  }
};
ee.properties = {
  api: { attribute: !1 },
  items: { attribute: !1 },
  shops: { attribute: !1 },
  shop: {},
  lang: {},
  openable: { type: Boolean },
  mode: {},
  wishName: {},
  _step: { state: !0 },
  _ean: { state: !0 },
  _lookup: { state: !0 },
  _err: { state: !0 },
  _filter: { state: !0 }
}, ee.styles = [
  st,
  q`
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
        font-size: 18px;
        padding: 12px 14px;
        border: 1.5px solid var(--n-line);
        border-radius: 12px;
        background: var(--n-surface);
        color: var(--n-text);
      }
      .buttons {
        display: flex;
        gap: 8px;
        justify-content: flex-end;
      }
      button {
        border: 1.5px solid var(--n-line);
        background: var(--n-surface);
        color: var(--n-text);
        border-radius: 14px;
        min-height: 48px;
        padding: 10px 18px;
        font: inherit;
        font-size: 16px;
        font-weight: 700;
        cursor: pointer;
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
let Ce = ee;
customElements.define("nachschub-scan-flow", Ce);
const tn = l`<svg class="holdsvg" viewBox="0 0 100 100" aria-hidden="true"><circle class="trk" cx="50" cy="50" r="44"></circle><circle class="run" cx="50" cy="50" r="44"></circle></svg>`, Ye = class Ye extends Q {
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.detach = Li(
      this,
      () => this.dispatchEvent(new CustomEvent("tile-tap", { bubbles: !0 })),
      () => this.dispatchEvent(new CustomEvent("tile-long", { bubbles: !0 })),
      {
        onStart: () => this.holdRing && this.setAttribute("holding", ""),
        onEnd: () => this.removeAttribute("holding")
      }
    );
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this.detach) == null || t.call(this);
  }
  render() {
    return l`<div class="tw">${this._tile()}${this.holdRing ? tn : f}</div>`;
  }
  _tile() {
    const t = this.item, e = this.variant ?? "klassisch", i = Ni(t), s = !G(t), r = s && t.bestand <= 0, o = We(t.mhd, this.lang), d = `${i ? "empty" : r ? "gone" : "ok"} ${s ? "stock-only" : ""} ${this.pulse ? "pulse" : ""} ${this.counted ? "counted-on" : ""}`, c = `${s ? `${t.name}, ${t.bestand}` : `${t.name}, ${t.bestand} / ${t.soll}`}${i ? `, ${n("empty", this.lang)}` : ""}`;
    if (e !== "klassisch") return this._modern(e, { low: i, stockOnly: s, gone: r, badge: o, state: d, label: c });
    const $ = this.photo ? { backgroundImage: `url(${this.photo})` } : { background: Tt(t.name) };
    return l`
      <div class="tile ${d}" role="button" aria-label=${c}>
        <div class="img ${this.photo ? "photo" : ""}" style=${dt($)}>
          ${this.photo ? f : l`<span class="symbol">${et(t.symbol)}</span>`}
          ${t.favorit ? l`<span class="favstar" data-favstar aria-hidden="true">★</span>` : f}
          ${this._pill(i, r) ?? (s ? f : l`<span class="okdot" aria-hidden="true">✓</span>`)}
        </div>
        <div class="name" lang=${this.lang}>${t.name}</div>
        <div class="meta">
          <span class="count">${s ? `${t.bestand} ${t.einheit || n("pieces_short", this.lang)}` : `${t.bestand} / ${t.soll}${Y(t)}`}</span>
          ${o ? l`<span class="mhd ${o.level}">${o.text}</span>` : f}
        </div>
        ${s ? l`<div class="bar none"></div>` : l`<div class="bar"><div style=${dt({ width: `${gi(t) * 100}%` })}></div></div>`}
      </div>
    `;
  }
  /** basket / counted / empty: the one state worth a label (nothing for a normal tile) */
  _pill(t, e) {
    const i = this.lang;
    if (this.inBasket) return l`<span class="pill basket">${n("in_basket_pill", i)}</span>`;
    if (this.counted) return l`<span class="pill counted">${n("counted", i)}</span>`;
    if (t) return l`<span class="pill empty-pill">${n("empty", i)}</span>`;
    if (e) return l`<span class="pill gone-pill">${n("empty", i)}</span>`;
  }
  /** Fill level, ring, full picture and list row: calm tiles that only mark exceptions. */
  _modern(t, e) {
    const i = this.item, s = this.lang, r = e.stockOnly ? i.bestand > 0 ? 1 : 0 : gi(i), o = e.low || e.gone ? "red" : !e.stockOnly && r <= 1 / 3 ? "yellow" : "green", d = i.favorit ? l`<span class="favstar" data-favstar aria-hidden="true">★</span>` : f, c = this._pill(e.low, e.gone) ?? f, $ = e.badge ? l`<span class="mhd ${e.badge.level}">${e.badge.text}</span>` : f, z = e.stockOnly ? i.einheit || n("pieces_short", s) : i.einheit ?? "", m = l`<span class="big">${i.bestand}<small>${e.stockOnly ? ` ${z}` : `/${i.soll}`}</small></span>`, g = this.photo ? l`<span class="pic" style=${dt({ backgroundImage: `url(${this.photo})` })}></span>` : l`<span class="symbol">${et(i.symbol)}</span>`, H = `tile v-${t} lvl-${o} ${e.state} ${this.photo ? "has-photo" : ""}`;
    if (t === "fuellstand")
      return l`<div class=${H} role="button" aria-label=${e.label}>
        <div class="fill" style=${dt({ height: `${r * 100}%` })}></div>
        ${d}${m}
        <div class="vis">${g}</div>
        <div class="name" lang=${this.lang}>${i.name}</div>
        <div class="tags">${c}${$}</div>
      </div>`;
    if (t === "vollbild") {
      const Z = this.photo ? { backgroundImage: `url(${this.photo})` } : { background: Tt(i.name) }, K = e.stockOnly ? `${i.bestand} ${z}` : `${n("count_of", s, { n: i.bestand, m: i.soll })}${z ? ` ${z}` : ""}${o === "yellow" ? ` · ${n("tile_low", s)}` : ""}`;
      return l`<div class=${H} role="button" aria-label=${e.label}>
        <div class="bg ${this.photo ? "photo" : ""}" style=${dt(Z)}>${this.photo ? f : l`<span class="symbol">${et(i.symbol)}</span>`}</div>
        ${d}
        <div class="tags">${c}${$}</div>
        <div class="shade"><div class="name" lang=${this.lang}>${i.name}</div><div class="sub">${K}</div></div>
      </div>`;
    }
    if (t === "ring") {
      const Z = 2 * Math.PI * 44;
      return l`<div class=${H} role="button" aria-label=${e.label}>
        ${d}
        <div class="tags">${c}${$}</div>
        <div class="ringwrap">
          <svg class="ringsvg" viewBox="0 0 100 100" aria-hidden="true">
            <circle class="track" cx="50" cy="50" r="44"></circle>
            <circle class="prog" cx="50" cy="50" r="44" stroke-dasharray="${(r * Z).toFixed(1)} ${Z.toFixed(1)}"></circle>
          </svg>
          <div class="vis">${g}</div>
        </div>
        <div class="name" lang=${this.lang}>${i.name}</div>
        <div class="sub">${e.stockOnly ? `${i.bestand} ${z}` : `${i.bestand} / ${i.soll}${Y(i)}`}</div>
      </div>`;
    }
    const W = Math.max(1, i.soll), at = !e.stockOnly && W <= 12 ? l`<div class="dots">${Array.from({ length: W }, (Z, K) => l`<i class=${K < i.bestand ? "on" : ""}></i>`)}</div>` : l`<div class="dots bar"><i class="on" style=${dt({ width: `${r * 100}%` })}></i></div>`, J = this.photo ? { backgroundImage: `url(${this.photo})` } : { background: Tt(i.name) };
    return l`<div class=${H} role="button" aria-label=${e.label}>
      <div class="thumb ${this.photo ? "photo" : ""}" style=${dt(J)}>${this.photo ? f : l`<span class="symbol">${et(i.symbol)}</span>`}</div>
      <div class="mid">
        <div class="line">${i.favorit ? l`<span class="star" data-favstar aria-hidden="true">★</span>` : f}<span class="name">${i.name}</span>${c}${$}</div>
        ${at}
      </div>
      ${m}
    </div>`;
  }
};
Ye.properties = {
  item: { attribute: !1 },
  photo: {},
  counted: { type: Boolean },
  pulse: { type: Boolean },
  inBasket: { type: Boolean },
  lang: {},
  variant: {},
  holdRing: { type: Boolean }
};
let Be = Ye;
customElements.define("nachschub-tile", Be);
const en = q`
  nachschub-tile {
    position: relative;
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
  /* up to two lines (not in the list rows) – long product names stay readable */
  .tile:not(.v-liste) .name {
    white-space: normal;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow-wrap: break-word;
    hyphens: auto;
    flex: none;
  }
  .tile[class*="v-"]:not(.v-liste) .name {
    text-align: center;
  }
  .tile.v-vollbild .name {
    text-align: left;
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

  /* ---- shared by the new looks ---- */
  .tile[class*="v-"] {
    position: relative;
    --lvl: var(--n-green);
  }
  .tile.lvl-yellow {
    --lvl: var(--n-yellow);
  }
  .tile.lvl-red {
    --lvl: var(--n-red);
  }
  .tile[class*="v-"] .big {
    font-weight: 800;
    font-size: 20px;
    line-height: 1;
    white-space: nowrap;
  }
  .tile[class*="v-"] .big small {
    font-size: 12px;
    font-weight: 600;
    color: var(--n-muted);
  }
  .tile.lvl-red .big {
    color: var(--n-red-text);
  }
  .tile[class*="v-"] .pic {
    display: block;
    width: clamp(44px, 7cqw, 84px);
    aspect-ratio: 1;
    border-radius: 50%;
    background-size: cover;
    background-position: center;
  }
  .tile[class*="v-"] .tags {
    display: flex;
    gap: 4px;
    flex-wrap: nowrap;
    min-width: 0;
  }
  .tile[class*="v-"] .tags .pill {
    position: static;
  }
  .tile[class*="v-"] .favstar {
    z-index: 2;
  }

  /* ---- B · Füllstand: the tile fills like a glass ---- */
  .tile.v-fuellstand {
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 6px;
    padding: 12px 10px;
  }
  .tile.v-fuellstand > * {
    position: relative;
    z-index: 1;
  }
  .tile.v-fuellstand > .favstar {
    position: absolute;
  }
  .tile.v-fuellstand > .fill {
    position: absolute;
    z-index: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      180deg,
      color-mix(in srgb, var(--lvl) 34%, transparent),
      color-mix(in srgb, var(--lvl) 16%, transparent)
    );
    transition: height 0.4s ease;
  }
  .tile.v-fuellstand.empty {
    border: 2px solid var(--n-red-text);
  }
  .tile.v-fuellstand .big {
    position: absolute;
    top: 9px;
    right: 11px;
  }
  .tile.v-fuellstand .symbol,
  .tile.v-ring .symbol {
    font-size: clamp(30px, 4.6cqw, 58px);
  }
  .tile.v-fuellstand .name,
  .tile.v-ring .name {
    max-width: 100%;
  }
  .tile.v-fuellstand .tags:empty {
    display: none;
  }

  /* ---- C · Vollbild: symbol or photo across the whole tile ---- */
  .tile.v-vollbild {
    padding: 0;
    justify-content: flex-end;
  }
  .tile.v-vollbild .bg {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    padding-bottom: 34px;
    background-size: cover;
    background-position: center;
  }
  .tile.v-vollbild .bg.photo {
    padding-bottom: 0;
  }
  .tile.v-vollbild .symbol {
    font-size: clamp(40px, 7cqw, 88px);
  }
  .tile.v-vollbild .tags {
    position: absolute;
    top: 7px;
    right: 7px;
    z-index: 2;
  }
  .tile.v-vollbild .shade {
    position: relative;
    z-index: 1;
    padding: 26px 11px 9px;
    background: linear-gradient(180deg, transparent, rgba(0, 0, 0, 0.62));
    color: #fff;
  }
  .tile.v-vollbild .sub {
    font-size: 13px;
    font-weight: 600;
    opacity: 0.88;
  }
  .tile.v-vollbild.lvl-yellow .sub {
    color: #ffd76a;
    opacity: 1;
  }
  .tile.v-vollbild.empty {
    border: 2px solid var(--n-red-text);
  }
  .tile.v-vollbild.empty .bg,
  .tile.v-vollbild.gone .bg {
    filter: grayscale(0.7);
    opacity: 0.6;
  }

  /* ---- D · Ring around the symbol ---- */
  .tile.v-ring {
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 3px;
  }
  .tile.v-ring .tags {
    position: absolute;
    top: 7px;
    right: 7px;
  }
  .tile.v-ring .ringwrap {
    position: relative;
    width: clamp(60px, 8cqw, 104px);
    aspect-ratio: 1;
    flex: none;
    display: grid;
    place-items: center;
    margin-bottom: 4px;
  }
  .tile.v-ring .ringsvg {
    position: absolute;
    inset: 0;
    transform: rotate(-90deg);
  }
  .tile.v-ring .ringsvg circle {
    fill: none;
    stroke-width: 7;
  }
  .tile.v-ring .track {
    stroke: var(--n-border);
  }
  .tile.v-ring .prog {
    stroke: var(--lvl);
    stroke-linecap: round;
    transition: stroke-dasharray 0.4s ease;
  }
  .tile.v-ring.empty .track {
    stroke: var(--n-red);
    stroke-dasharray: 5 6;
  }
  .tile.v-ring .symbol {
    font-size: clamp(28px, 4cqw, 50px);
  }
  .tile.v-ring .vis .pic {
    width: clamp(42px, 6cqw, 76px);
  }
  .tile.v-ring .sub {
    font-size: 14px;
    font-weight: 600;
    color: var(--n-muted);
  }
  .tile.v-ring.empty .sub {
    color: var(--n-red-text);
  }
  .tile.v-ring.empty {
    border-color: var(--n-border);
    background: var(--n-surface);
  }

  /* ---- E · compact list row ---- */
  .tile.v-liste {
    flex-direction: row;
    align-items: center;
    gap: 12px;
    padding: 8px 14px 8px 8px;
    border-radius: 14px;
  }
  .tile.v-liste .thumb {
    flex: none;
    width: 50px;
    height: 50px;
    border-radius: 11px;
    display: grid;
    place-items: center;
    background-size: cover;
    background-position: center;
  }
  .tile.v-liste .thumb .symbol {
    font-size: 30px;
  }
  .tile.v-liste .mid {
    flex: 1;
    min-width: 0;
    display: grid;
    gap: 6px;
  }
  .tile.v-liste .line {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }
  .tile.v-liste .line .name {
    min-width: 0;
    flex: 0 1 auto;
  }
  .tile.v-liste .line .pill,
  .tile.v-liste .line .mhd {
    position: static;
    flex: none;
  }
  .tile.v-liste .star {
    color: #f2b400;
  }
  .tile.v-liste .dots {
    display: flex;
    gap: 4px;
    height: 6px;
  }
  .tile.v-liste .dots i {
    flex: 0 1 18px;
    border-radius: 3px;
    background: var(--n-border);
  }
  .tile.v-liste .dots i.on {
    background: var(--lvl);
  }
  .tile.v-liste .dots.bar {
    max-width: 160px;
    border-radius: 3px;
    background: var(--n-border);
  }
  .tile.v-liste .dots.bar i {
    flex: none;
  }
  .tile.v-liste.empty .dots i {
    background: color-mix(in srgb, var(--n-red) 45%, transparent);
  }
  .tile.v-liste .big {
    font-size: 22px;
  }
  .tw {
    display: contents;
  }
  /* hold = 1 opened: a ring fills over the tile while the finger stays */
  .holdsvg {
    position: absolute;
    inset: 0;
    margin: auto;
    width: min(72%, 120px);
    height: min(72%, 120px);
    pointer-events: none;
    opacity: 0;
    transform: rotate(-90deg);
    z-index: 3;
  }
  nachschub-tile[holding] .holdsvg {
    opacity: 1;
  }
  .holdsvg circle {
    fill: none;
    stroke-width: 9;
  }
  .holdsvg .trk {
    stroke: rgba(0, 0, 0, 0.28);
  }
  .holdsvg .run {
    stroke: var(--n-green);
    stroke-linecap: round;
    stroke-dasharray: 276.5;
    stroke-dashoffset: 276.5;
  }
  nachschub-tile[holding] .holdsvg .run {
    animation: n-hold 0.6s linear forwards;
  }
  @keyframes n-hold {
    to {
      stroke-dashoffset: 0;
    }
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
class sn {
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
const ce = l`<svg class="logo" width="40" height="40" viewBox="0 0 128 128" aria-hidden="true"><rect width="128" height="128" rx="28" fill="#14532D"></rect><rect x="22" y="22" width="40" height="40" rx="9" fill="#E8F3EC"></rect><rect x="66" y="22" width="40" height="40" rx="9" fill="#E8F3EC"></rect><rect x="22" y="66" width="40" height="40" rx="9" fill="#E8F3EC"></rect><rect x="67.5" y="67.5" width="37" height="37" rx="8" fill="none" stroke="#F2C12E" stroke-width="3" stroke-dasharray="6 5"></rect><path d="M86 98 V76 M76 85 L86 75 L96 85" fill="none" stroke="#F2C12E" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></path></svg>`, he = q`
  .logo {
    flex: none;
    width: var(--logo, 40px);
    height: var(--logo, 40px);
    border-radius: calc(var(--logo, 40px) * 0.22);
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
  }
`, _e = 132, xi = 3;
function ki(a, t) {
  const e = t > 0 && t <= 520 ? 3 : t > 0 && t <= 900 ? 4 : 1 / 0;
  return Math.min(a || 6, e);
}
const ot = (a, t) => ({ value: a, label: t }), nn = {
  kacheln: ["Kacheln", "Tiles"],
  filter: ["Filter", "Filters"],
  tippen: ["Bedienung", "Touch"],
  gruppiert: ["„Alle“ nach Gruppen gliedern", "Split “All” by group"],
  kacheln_wachsen: ["Kacheln in Filtern größer", "Bigger tiles in filters"],
  favoriten: ["Mit Favoriten starten", "Start with favourites"],
  spalten: ["Spalten", "Columns"],
  geraet: ["Gerätename (Protokoll)", "Device name (log)"],
  person: ["Person (eigener Korb)", "Person (own basket)"]
}, an = {
  kacheln: ["Klassisch, Füllstand (füllt sich wie ein Glas), Vollbild, Ring oder kompakte Liste", "Classic, fill level, full picture, ring or compact list"],
  filter: ["Chip-Zeile, Seitenleiste links (Querformat) oder Umschalter Alle|★|MHD + Gruppe ▾", "Chip row, left sidebar (landscape) or switch All|★|MHD + Group ▾"],
  tippen: ["Halten: Kachel halten = 1 geöffnet, Tippen = Menü (kindersicher, Küchentablet). Direkt: Tippen = 1 geöffnet, Halten = Menü (Handy)", "Hold: hold a tile = opened 1, tap = menu (child-safe kitchen tablet). Direct: tap = opened 1, hold = menu (phone)"],
  favoriten: ["Startet im Filter ★ Favoriten und kehrt nach einer Minute ohne Bedienung dorthin zurück", "Starts in ★ Favourites and returns there after a minute idle"],
  kacheln_wachsen: ["Wenige Artikel im Filter: Kacheln bis 1/3 der Höhe", "Few items in a filter: tiles up to a third of the height"]
};
function rn() {
  const a = (document.documentElement.lang || navigator.language || "de").toLowerCase().startsWith("de"), t = (e, i) => e[i] ? e[i][a ? 0 : 1] : void 0;
  return {
    schema: [
      {
        type: "grid",
        name: "",
        schema: [
          {
            name: "kacheln",
            selector: {
              select: {
                mode: "dropdown",
                options: [
                  ot("klassisch", a ? "Klassisch" : "Classic"),
                  ot("fuellstand", a ? "Füllstand" : "Fill level"),
                  ot("vollbild", a ? "Vollbild" : "Full picture"),
                  ot("ring", "Ring"),
                  ot("liste", a ? "Kompakte Liste" : "Compact list")
                ]
              }
            }
          },
          {
            name: "filter",
            selector: {
              select: {
                mode: "dropdown",
                options: [
                  ot("chips", a ? "Chip-Zeile" : "Chip row"),
                  ot("seitenleiste", a ? "Seitenleiste" : "Sidebar"),
                  ot("umschalter", a ? "Umschalter" : "Switch")
                ]
              }
            }
          }
        ]
      },
      {
        name: "tippen",
        selector: {
          select: {
            mode: "dropdown",
            options: [
              ot("halten", a ? "Halten = 1 geöffnet (Küchentablet)" : "Hold = opened 1 (kitchen tablet)"),
              ot("direkt", a ? "Tippen = 1 geöffnet (Handy)" : "Tap = opened 1 (phone)")
            ]
          }
        }
      },
      { name: "gruppiert", selector: { boolean: {} } },
      { name: "kacheln_wachsen", selector: { boolean: {} } },
      { name: "favoriten", selector: { boolean: {} } },
      { name: "spalten", selector: { number: { min: 2, max: 10, mode: "box" } } },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "geraet", selector: { text: {} } },
          { name: "person", selector: { text: {} } }
        ]
      }
    ],
    computeLabel: (e) => t(nn, e.name),
    computeHelper: (e) => t(an, e.name)
  };
}
const on = l`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3"></path><path d="M7 8v8M10 8v8M13 8v8M17 8v8" stroke-width="1.6"></path></svg>`, ie = class ie extends lt {
  constructor() {
    super(), this._lock = new sn(1500), this._inlineNeed = 0, this._groupsKey = "", this._rows = 1, this._group = "", this._counted = /* @__PURE__ */ new Set(), this._pulse = /* @__PURE__ */ new Set(), this._scanning = !1, this._hist = !1, this._adding = !1, this._query = "", this._mhdOnly = !1, this._favOnly = !1, this._groupsCollapsed = !1, this._groupMenu = !1, this._searching = !1, this._list = !1, this._width = 0;
  }
  static getStubConfig() {
    return {};
  }
  /** HA's built-in visual editor (dashboard → edit card): dropdowns instead of YAML. */
  static getConfigForm() {
    return rn();
  }
  onSnapshot(t) {
    const e = this._pending;
    if (e) {
      const i = t.recent[0];
      i && i.item_id === e.itemId && i.id !== e.lastId && i.art === "consume" && (this._pending = void 0, this._showBar(n("km_opened_n", this.lang, { name: i.item_name, n: i.vorher - i.nachher }), () => this.api.undo(i.id)));
    }
  }
  _showBar(t, e) {
    this._bar = { text: t, run: e }, clearTimeout(this._barTimer), this._barTimer = setTimeout(() => this._bar = void 0, 5e3);
  }
  _flag(t, e, i) {
    this[t] = new Set(this[t]).add(e), setTimeout(() => {
      const s = new Set(this[t]);
      s.delete(e), this[t] = s;
    }, i);
  }
  /** Halten = 1 geöffnet, Tippen = Menü (kitchen tablet); "direkt": the other way round. */
  _direct() {
    return this._config.tippen === "direkt" || this._config.sperre === !1;
  }
  /** Any touch restarts the idle timer; idle, the card returns to its start view. */
  _touch() {
    clearTimeout(this._idleTimer), this._config.favoriten && (this._idleTimer = setTimeout(() => {
      if (this._menuItem || this._kitchen || this._list || this._scanning || this._adding || this._hist) return this._touch();
      this._query = "", this._searching = !1, this._startFilter();
    }, 6e4));
  }
  setConfig(t) {
    super.setConfig(t), t != null && t.favoriten && this._startFilter();
  }
  /** Back to the configured start view (favourites) — on load and after a minute idle. */
  _startFilter() {
    this._favOnly = !0, this._group = "", this._mhdOnly = !1;
  }
  connectedCallback() {
    super.connectedCallback(), typeof ResizeObserver < "u" && (this._ro = new ResizeObserver((t) => this._width = Math.round(t[0].contentRect.width)), this._ro.observe(this));
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this._ro) == null || t.disconnect(), clearTimeout(this._idleTimer);
  }
  _tap(t) {
    this._connected && (this._direct() ? this._consume(t) : this._kitchen = { id: t.id, step: "main" });
  }
  _long(t) {
    this._connected && (this._direct() ? this._kitchen = { id: t.id, step: "main" } : this._consume(t));
  }
  /** One opened: guarded against double taps, with an undo bar once it is logged. */
  async _consume(t) {
    var i, s;
    if (!this._lock.tryAcquire(t.id) || (this._flag("_pulse", t.id, 400), t.bestand <= 0)) return;
    this._flag("_counted", t.id, 1500), this._pending = { itemId: t.id, lastId: (s = (i = this._snap) == null ? void 0 : i.recent[0]) == null ? void 0 : s.id }, await this.run(() => this.api.consume(t.id)) || (this._pending = void 0);
  }
  _undo(t) {
    return this._bar = void 0, this.run(() => this.api.undo(t));
  }
  _statusChanged(t) {
    const { itemId: e, name: i, previous: s } = t.detail;
    this._showBar(i, () => this.api.updateItem(e, { status: s }));
  }
  _barRun() {
    const t = this._bar;
    this._bar = void 0, t != null && t.run && this.run(t.run);
  }
  _done(t) {
    this._showBar(t.detail.text, t.detail.undo);
  }
  _time(t) {
    return new Date(t).toLocaleTimeString(this.lang, { hour: "2-digit", minute: "2-digit" });
  }
  _describe(t) {
    const e = this.lang, i = t.item_name;
    switch (t.art) {
      case "consume":
        return n("hist_consume", e, { name: i, n: t.vorher - t.nachher });
      case "restock":
        return n("hist_restock", e, { name: i });
      case "set_stock":
        return n("hist_set_stock", e, { name: i, n: t.nachher });
      case "undo":
        return t.item_id ? n("hist_undo", e, { name: i }) : n("hist_undo_finish", e);
      case "finish":
        return n("hist_finish", e, { n: t.nachher });
      case "merge":
        return n("hist_merge", e, { name: i, n: t.nachher });
      default:
        return n("hist_check", e, { name: i });
    }
  }
  updated() {
    this._fitChips();
    for (const t of this.renderRoot.querySelectorAll(".grid"))
      t.style.setProperty("--rows", String(this._rows)), t.style.setProperty("--cols", String(ki(this._config.spalten, this._width)));
  }
  /** Many or long group names: collapse them into one chip instead of scrolling sideways. */
  _fitChips() {
    if ((this._config.filter ?? "chips") !== "chips") return;
    const t = this.renderRoot.querySelector(".chips");
    !t || !t.clientWidth || (this._groupsCollapsed ? this._inlineNeed && t.clientWidth >= this._inlineNeed + 2 && (this._groupsCollapsed = !1, this._groupMenu = !1) : t.scrollWidth > t.clientWidth + 2 && (this._inlineNeed = t.scrollWidth, this._groupsCollapsed = !0));
  }
  /** Not in stock and no item yet: note it for the shopping list. */
  async _addWish() {
    const { text: t, menge: e } = Zt(this._query);
    !t || !this.api || await this.run(() => this.api.addWish(t, e)) && (this._query = "", this._searching = !1, this._wished = { n: e, w: t }, setTimeout(() => this._wished = void 0, 4e3));
  }
  /** Focus synchronously inside the tap: Android WebViews only bind the keyboard then. */
  /** Group chips and the favourites chip exclude each other ("Alle" clears both). */
  _pick(t) {
    this._group = t, this._favOnly = !1, this._groupMenu = !1;
  }
  _pickFav() {
    var t;
    this._groupMenu = !1, this._favOnly = !(this._favOnly && ((t = this._snap) != null && t.items.some((e) => e.favorit))), this._group = "";
  }
  _openSearch() {
    const t = this.renderRoot.querySelector("[data-search-input]");
    this._searching = !0, t == null || t.focus();
  }
  /** "Alle", favourites and MHD: the same buttons as chips, segments or sidebar rows. */
  _baseFilters(t) {
    const e = this.lang;
    return l`<div class="fset">${t.groups.length || t.favs ? l`<button class="chip ${!this._group && !(this._favOnly && t.favs) ? "active" : ""}" data-group=""
          @click=${() => this._pick("")}>${n("all_groups", e)}</button>` : f}${t.favs ? l`<button class="chip favchip ${this._favOnly && t.favs ? "active" : ""}" data-fav-filter
          @click=${() => this._pickFav()}>★ ${n("favourites", e)}</button>` : f}${t.mhd ? l`<button class="chip mhdchip ${this._mhdOnly ? "active" : ""} ${t.expiring ? "warn" : ""}" data-mhd-filter
          @click=${() => this._mhdOnly = !this._mhdOnly}>${n("mhd_chip", e)}${t.expiring ? ` · ${t.expiring}` : ""}</button>` : f}</div>`;
  }
  _groupBtns(t) {
    return t.map(
      (e) => l`<button class="chip ${this._group === e ? "active" : ""}" data-group=${e}
        @click=${() => this._pick(e)}>${e}</button>`
    );
  }
  _groupMenuChip() {
    return l`<button class="chip groupchip ${this._group ? "active" : ""} ${this._groupMenu ? "open" : ""}" data-group-menu
      aria-expanded=${this._groupMenu ? "true" : "false"}
      @click=${() => this._groupMenu = !this._groupMenu}>${this._group || n("group", this.lang)} ▾</button>`;
  }
  /** "Alle" split by group (option gruppiert); items without a group come last. */
  _sections(t) {
    const e = /* @__PURE__ */ new Map();
    for (const i of t) {
      const s = i.gruppe || "";
      e.set(s, [...e.get(s) ?? [], i]);
    }
    return [...e.keys()].sort((i, s) => i ? s ? i.localeCompare(s) : -1 : 1).map((i) => ({ name: i || n("no_group", this.lang), items: e.get(i) }));
  }
  render() {
    var P, I;
    const t = this.lang, e = this._snap, i = e ? Es(e.items) : [], s = this._query.trim().toLowerCase(), r = i.filter((w) => w.favorit).length, o = Ct(i), d = o.join("|");
    d !== this._groupsKey && (this._groupsKey = d, this._groupsCollapsed = !1, this._inlineNeed = 0);
    const c = this._direct(), $ = i.filter((w) => G(w) || w.bestand > 0 || !!s || c), z = $.filter((w) => !!s || !this._group || w.gruppe === this._group).filter((w) => !!s || !this._favOnly || !r || !!w.favorit).filter((w) => !!s || !this._mhdOnly || !!w.mhd).filter((w) => !s || w.name.toLowerCase().includes(s) || (w.gruppe ?? "").toLowerCase().includes(s));
    z.sort((w, F) => +(!G(w) && w.bestand <= 0) - +(!G(F) && F.bestand <= 0));
    const m = ki(this._config.spalten, this._width);
    this._mhdOnly && !s && z.sort((w, F) => (w.mhd ?? "").localeCompare(F.mhd ?? ""));
    const g = i.filter((w) => w.mhd), H = (e == null ? void 0 : e.warn_tage) ?? 3, W = g.filter((w) => ft(w.mhd) <= H).length, at = !!e && c, J = (w) => Math.ceil((w + (at ? 1 : 0)) / m), Z = this._config;
    this._rows = Z.kacheln_wachsen ? Math.max(xi, J(z.length)) : Math.max(xi, J(z.length), J($.length));
    const K = (e ? e.missing.length : 0) + (((P = e == null ? void 0 : e.wishes) == null ? void 0 : P.length) ?? 0), It = ((e == null ? void 0 : e.recent) ?? []).slice(0, 5), Ht = Z.kacheln ?? "klassisch", T = Ht === "liste", L = Z.filter ?? "chips", A = L === "seitenleiste" && !(this._width > 0 && this._width <= 700), C = L === "umschalter" || L === "seitenleiste" && !A, _ = { favs: r, groups: o, mhd: g.length > 0, expiring: W }, E = !s && !this._group && !(this._favOnly && r) && !this._mhdOnly, p = Z.gruppiert && E && o.length ? this._sections(z) : void 0, h = s ? "paused" : "", M = (w) => l`<nachschub-tile data-id=${w.id} .item=${w} .lang=${t} .variant=${Ht}
      .photo=${this.photoOf(w)} .holdRing=${!c}
      .inBasket=${((e == null ? void 0 : e.basket) ?? []).includes(w.id) || ((e == null ? void 0 : e.basket_andere) ?? []).includes(w.id)} .counted=${this._counted.has(w.id)} .pulse=${this._pulse.has(w.id)}
      @tile-tap=${() => this._tap(w)}
      @tile-long=${() => this._long(w)}></nachschub-tile>`, y = at ? l`<button class="addtile" data-add-tile aria-label=${n("add_item", t)}
          @click=${() => this._adding = !0}>+</button>` : f, S = this._kitchen && (e == null ? void 0 : e.items.find((w) => w.id === this._kitchen.id));
    return l`<div class="root" @pointerdown=${() => this._touch()}>
      <div class="head ${this._searching ? "searching" : ""}">
        ${ce}
        <nachschub-press @press-long=${() => this._scanning = !0}><h1>Vorrat</h1></nachschub-press>
        ${A ? l`<div class="chips spacer"></div>` : C ? l`<div class="chips seg-row ${h}" title=${s ? n("search_all_hint", t) : ""}>
                ${r || g.length || o.length ? l`<div class="seg" data-segment>${this._baseFilters(_)}</div>` : f}
                ${o.length ? this._groupMenuChip() : f}</div>` : l`<div class="chips ${h}" title=${s ? n("search_all_hint", t) : ""}>
                ${this._baseFilters(_)}
                ${this._groupsCollapsed && o.length ? this._groupMenuChip() : this._groupBtns(o)}</div>`}
        <div class="search ${this._searching ? "open" : ""}">
          <input data-search-input type="text" inputmode="search" enterkeyhint="search" autocomplete="off"
            autocapitalize="off" spellcheck="false" .value=${this._query} placeholder=${n("search_items", t)}
            @input=${(w) => this._query = w.target.value} />
          <button data-search-close aria-label=${n("close", t)}
            @click=${() => {
      this._query = "", this._searching = !1;
    }}>✕</button></div>
        <button class="searchbtn ${this._searching ? "gone" : ""}" data-search aria-label=${n("search", t)}
          @click=${() => this._openSearch()}>🔍</button>
        <button class="searchbtn scanbtn ${this._searching ? "gone" : ""}" data-scan aria-label=${n("scan_lookup", t)}
          title=${n("scan_lookup", t)} @click=${() => this._scanning = !0}>${on}</button>
        ${It.length ? l`<button class="searchbtn histbtn2 ${this._searching ? "gone" : ""}" data-history aria-label=${n("history", t)}
              title=${n("history", t)} @click=${() => this._hist = !0}>🕘</button>` : f}
        <button class="listpill" ?data-some=${K > 0} data-list-open
          aria-label=${K ? n("list_n", t, { n: K }) : n("list_empty_pill", t)}
          @click=${() => this._list = !0}>🛒 ${K ? l`<span class="lpn">${K}</span><span class="lpt"> ${n("list_suffix", t)}</span>` : n("list_empty_pill", t)}</button>
      </div>
      ${(this._groupsCollapsed || C) && this._groupMenu && !A ? l`<div class="groupmenu" data-group-panel>${this._groupBtns(o)}</div>` : f}
      <div class="notices">
        ${this._connected ? f : l`<div class="banner">${n("disconnected", t)}</div>`}
        ${this._error ? l`<div class="error">${n("action_failed", t)}: ${this._error}</div>` : f}
      </div>
      <div class="body">
        ${A ? l`<nav class="side ${h}" data-sidebar>
              ${this._baseFilters(_)}
              ${o.length ? l`<div class="fset"><div class="sidehead">${n("groups_head", t)}</div>${this._groupBtns(o)}</div>` : f}
            </nav>` : f}
        ${p ? l`<div class="sections" data-sections>
              ${p.map(
      (w) => l`<section data-section=${w.name}>
                  <h3 class="sechead">${w.name} · ${w.items.length}</h3>
                  <div class="grid sec ${T ? "list" : ""}">${w.items.map(M)}</div>
                </section>`
    )}
              ${at ? l`<div class="grid sec ${T ? "list" : ""}">${y}</div>` : f}
            </div>` : l`<div class="grid ${T ? "list" : ""}">
              ${z.map(M)}
              ${e && s && z.length === 0 ? l`<div class="nohits" data-no-hits>${n("no_hits", t)}
                    <button class="btn wishbtn" data-wish-add @click=${() => this._addWish()}>💭 ${n("wish_add", t, { q: Zt(this._query).text })}</button></div>` : f}
              ${this._wished ? l`<div class="nohits wished" data-wished>${n("wish_added", t, this._wished)}</div>` : f}
              ${y}
            </div>`}
      </div>
      ${this._bar ? l`<div class="undo-bar" data-undo-bar><span class="txt">${this._bar.text}</span>
            ${this._bar.run ? l`<button @click=${() => this._barRun()}>${n("undo", t)}</button>
              <svg class="ring" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15"></circle></svg>` : f}</div>` : f}
      ${this._hist ? l`<nachschub-sheet @close=${() => this._hist = !1}><div class="history">
            <h2>${n("recent", t)}</h2><ul>
              ${It.map(
      (w) => l`<li><div class="txt"><div class="what">${this._describe(w)}</div>
                    <div class="meta">${this._time(w.zeit)} · ${w.quelle}</div></div>
                  ${w.rueckgaengig || w.art === "undo" ? l`<span class="nobtn"></span>` : l`<button @click=${() => this._undo(w.id)}>${n("undo", t)}</button>`}</li>`
    )}</ul></div></nachschub-sheet>` : f}
      ${this._adding ? l`<div class="scan-overlay"><div class="add-wrap"><nachschub-artikel-form .api=${this.api} .lang=${t}
            .groups=${Ct(i)} .shops=${(e == null ? void 0 : e.shops) ?? []}
            @close=${() => this._adding = !1}></nachschub-artikel-form></div></div>` : f}
      ${this._scanning ? l`<div class="scan-overlay"><nachschub-scan-flow .api=${this.api} .lang=${t}
            .items=${(e == null ? void 0 : e.items) ?? []} .shops=${(e == null ? void 0 : e.shops) ?? []} .openable=${!0}
            @open-item=${(w) => this._kitchen = { id: w.detail, step: "main" }}
            @close=${() => this._scanning = !1}></nachschub-scan-flow></div>` : f}
      ${this._list ? l`<nachschub-list-sheet .items=${(e == null ? void 0 : e.items) ?? []} .missing=${(e == null ? void 0 : e.missing) ?? []} .wishes=${(e == null ? void 0 : e.wishes) ?? []}
            .api=${this.api} .lang=${t} .photos=${(w) => this.photoOf(w)}
            @pick=${(w) => this._kitchen = { id: w.detail.id, step: "list" }}
            @done=${(w) => this._done(w)} @failed=${(w) => this.showError(w.detail)}
            @close=${() => this._list = !1}></nachschub-list-sheet>` : f}
      ${S ? l`<nachschub-kitchen-menu .item=${S} .api=${this.api} .lang=${t} .step=${this._kitchen.step}
            .persons=${qs((I = this.api) == null ? void 0 : I.hass.states)} .photo=${this.photoOf(S)}
            @done=${(w) => this._done(w)} @failed=${(w) => this.showError(w.detail)}
            @edit=${() => {
      this._menuItem = S, this._kitchen = void 0;
    }}
            @close=${() => this._kitchen = void 0}></nachschub-kitchen-menu>` : f}
      ${this._menuItem ? l`<nachschub-item-menu .item=${(e == null ? void 0 : e.items.find((w) => w.id === this._menuItem.id)) ?? this._menuItem}
            .api=${this.api} .groups=${Ct(i)} .shops=${(e == null ? void 0 : e.shops) ?? []} .items=${(e == null ? void 0 : e.items) ?? []}
            .photo=${this.photoOf(this._menuItem)} .lang=${t}
            @status-changed=${(w) => this._statusChanged(w)}
            @close=${() => this._menuItem = void 0}></nachschub-item-menu>` : f}
    </div>`;
  }
};
ie.properties = {
  ...lt.properties,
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
  _groupsCollapsed: { state: !0 },
  _groupMenu: { state: !0 },
  _searching: { state: !0 },
  _kitchen: { state: !0 },
  _list: { state: !0 },
  _width: { state: !0 }
}, ie.styles = [
  st,
  nt,
  en,
  he,
  q`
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
      .groupmenu {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        padding: 10px 12px;
        margin: 2px 0 10px;
        border: 1px solid var(--n-line);
        border-radius: 16px;
        background: var(--n-surface);
      }
      .chip.groupchip.open {
        border-color: var(--n-text);
      }
      /* while searching the filters do not apply: shown faded */
      .chips.paused {
        opacity: 0.45;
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
      .scanbtn {
        margin-left: 0;
        color: var(--n-text);
        display: grid;
        place-items: center;
        padding: 0;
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
      nachschub-press {
        display: block;
        touch-action: manipulation;
        user-select: none;
        -webkit-user-select: none;
      }
      .grid {
        --cols: 6;
        flex: 1;
        min-height: 0;
        display: grid;
        gap: 14px;
        margin-top: 10px;
        grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
        grid-template-rows: repeat(var(--rows), minmax(${q`${_e}px`}, 1fr));
        overflow: auto;
      }
      .body {
        flex: 1;
        min-height: 0;
        display: flex;
        gap: 16px;
      }
      .body > .grid,
      .body > .sections {
        flex: 1;
        min-width: 0;
      }
      .fset {
        display: contents;
      }
      .chips.spacer {
        visibility: hidden;
      }
      /* option filter: seitenleiste */
      .side {
        flex: none;
        width: 200px;
        margin-top: 10px;
        padding-right: 14px;
        border-right: 1px solid var(--n-line);
        display: flex;
        flex-direction: column;
        gap: 6px;
        overflow: auto;
        scrollbar-width: thin;
      }
      .side .chip {
        flex: none;
        text-align: left;
        border-radius: 12px;
        height: 40px;
        padding: 0 12px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .side .chip[data-group]:not([data-group=""]):not(.active) {
        border-color: transparent;
        background: transparent;
      }
      .side .sidehead {
        font-size: 11px;
        font-weight: 800;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--n-muted);
        margin: 10px 4px 2px;
      }
      .side.paused {
        opacity: 0.45;
      }
      /* option filter: umschalter */
      .chips.seg-row {
        -webkit-mask-image: none;
        mask-image: none;
        align-items: center;
      }
      .seg {
        flex: none;
        display: flex;
        gap: 2px;
        padding: 3px;
        border: 1px solid var(--n-line);
        border-radius: 25px;
        background: var(--n-surface);
      }
      .seg .chip {
        height: 38px;
        border-radius: 19px;
      }
      .seg .chip:not(.active) {
        border-color: transparent;
        background: transparent;
      }
      /* option gruppiert */
      .sections {
        min-height: 0;
        overflow: auto;
        margin-top: 4px;
      }
      .sechead {
        font-size: 12px;
        font-weight: 800;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--n-muted);
        margin: 12px 2px 8px;
      }
      .grid.sec {
        flex: none;
        margin-top: 0;
        overflow: visible;
        grid-template-rows: none;
        grid-auto-rows: clamp(150px, 15.5cqw, 196px);
      }
      .sections > .grid.sec:last-child:not(:first-child) {
        margin-top: 14px;
      }
      .grid.sec.list {
        grid-auto-rows: 66px;
      }
      /* option kacheln: liste */
      .grid.list {
        grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr));
        grid-template-rows: none;
        grid-auto-rows: 66px;
        align-content: start;
        gap: 10px;
      }
      .grid.list nachschub-tile,
      .grid.list .addtile {
        min-height: 0;
      }
      .grid.list .addtile {
        font-size: 30px;
      }
      }
      .addtile {
        min-height: ${q`${_e}px`};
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
        min-height: ${q`${_e}px`};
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

      }
      @container (max-width: 520px) {
        .grid {
          --cols: 3;
        }
        h1 {
          font-size: 28px;
        }
        .tile:not(.v-liste) .name {
          font-size: 15px;
        }
        /* phone: the list button shrinks to "🛒 14" and stays in the title row */
        .listpill .lpt {
          display: none;
        }
        .listpill {
          padding: 0 14px;
        }
        /* phone: a smaller mark and 40 px buttons keep everything in one row */
        .head {
          --logo: 32px;
          gap: 8px;
        }
        .searchbtn {
          width: 40px;
          height: 40px;
        }
        .listpill {
          height: 40px;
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
      .listpill {
        flex: none;
        height: 44px;
        border-radius: 22px;
        border: 0;
        padding: 0 16px;
        font: inherit;
        font-weight: 800;
        font-size: 15px;
        white-space: nowrap;
        background: var(--n-green-bg);
        color: var(--n-accent-text);
        cursor: pointer;
      }
      .listpill[data-some] {
        background: var(--n-red-bg);
        color: var(--n-red-text);
      }
      .histbtn2 {
        margin-left: 0;
      }
      /* floats over the grid for a few seconds; the tiles keep the full height */
      .undo-bar {
        position: fixed;
        left: 50%;
        bottom: 20px;
        transform: translateX(-50%);
        z-index: 80;
        max-width: min(92vw, 640px);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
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
let Te = ie;
customElements.define("nachschub-vorrat-card", Te);
const Qi = () => (document.documentElement.lang || navigator.language || "de").toLowerCase().startsWith("de"), wi = (a, t) => a[t] ? a[t][Qi() ? 0 : 1] : void 0;
function Ge(a, t, e = {}) {
  return {
    schema: a,
    computeLabel: (i) => wi(t, i.name),
    computeHelper: (i) => wi(e, i.name)
  };
}
const Ze = {
  titel: ["Überschrift", "Heading"],
  geraet: ["Gerätename (Protokoll)", "Device name (log)"],
  person: ["Person (eigener Korb)", "Person (own basket)"]
};
function ln() {
  return Ge(
    [
      { name: "titel", selector: { text: {} } },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "tage", selector: { number: { min: 1, max: 365, mode: "box", unit_of_measurement: Qi() ? "Tage" : "days" } } },
          { name: "leer_anzeigen", selector: { boolean: {} } }
        ]
      },
      { name: "gruppen", selector: { select: { multiple: !0, custom_value: !0, options: [] } } }
    ],
    {
      ...Ze,
      tage: ["Zeitraum", "Period"],
      leer_anzeigen: ["Auch zeigen, wenn nichts abläuft", "Show when nothing expires"],
      gruppen: ["Nur diese Gruppen", "Only these groups"]
    },
    {
      titel: ["Leer = „Haltbarkeit“, z. B. „Tiefkühl“ für eine eigene Truhen-Karte", "Empty = “Best before”, e.g. “Freezer” for a card of its own"],
      tage: ["Chargen, die innerhalb dieser Tage ablaufen (abgelaufene immer)", "Batches expiring within these days (expired always)"],
      gruppen: ["Gruppennamen wie im Vorrat, z. B. Tiefkühl. Leer = alle", "Group names as in the pantry, e.g. Frozen. Empty = all"]
    }
  );
}
function cn() {
  return Ge(
    [
      { name: "titel", selector: { text: {} } },
      { name: "auch_leere", selector: { boolean: {} } }
    ],
    { ...Ze, auch_leere: ["Auch leere Artikel zeigen", "Also show empty items"] },
    { titel: ["Leer = „Was ist da?“", "Empty = “What's there?”"] }
  );
}
function hn() {
  return Ge(
    [
      {
        type: "grid",
        name: "",
        schema: [
          { name: "geraet", selector: { text: {} } },
          { name: "person", selector: { text: {} } }
        ]
      },
      { name: "zonen", selector: { boolean: {} } },
      { name: "andere_melden", selector: { boolean: {} } },
      { name: "laden_zonen", selector: { object: {} } }
    ],
    {
      ...Ze,
      zonen: ["Laden nach Standort vorwählen", "Preselect the shop by location"],
      andere_melden: ["Melden, wenn andere etwas in den Korb legen", "Note when others put something into their basket"],
      laden_zonen: ["Laden → Zone(n)", "Shop → zone(s)"]
    },
    {
      person: ["Nur nötig, wenn sich mehrere einen HA-Login teilen", "Only if several people share one HA login"],
      zonen: ["In der Zone eines Ladens wird er vorgewählt (📍)", "In a shop's zone it is preselected (📍)"],
      laden_zonen: ["Nur für abweichende Namen oder Filialen, z. B. Kaufland: [zone.kaufland_nord, zone.kaufland_city]", "Only for other names or branches, e.g. Kaufland: [zone.kaufland_nord, zone.kaufland_city]"]
    }
  );
}
const it = (a) => a.trim().toLocaleLowerCase();
function dn(a, t, e) {
  const i = Object.values(a ?? {}).filter((s) => s.entity_id.startsWith("person."));
  if (e) {
    const s = it(e);
    return i.find(
      (r) => it(r.entity_id) === s || it(r.entity_id) === `person.${s}` || it(String(r.attributes.friendly_name ?? "")) === s || r.attributes.user_id === e
    );
  }
  return t ? i.find((s) => s.attributes.user_id === t) : void 0;
}
function pn(a, t) {
  const e = t == null ? void 0 : t.state;
  if (!e || ["home", "not_home", "unknown", "unavailable"].includes(e)) return;
  const i = Object.values(a ?? {}).find(
    (s) => s.entity_id.startsWith("zone.") && it(String(s.attributes.friendly_name ?? "")) === it(e)
  );
  return { id: (i == null ? void 0 : i.entity_id) ?? "", name: e };
}
function un(a, t, e) {
  if (!a) return;
  const i = it(a.id), s = it(a.name);
  for (const [r, o] of Object.entries(e ?? {})) {
    const d = (Array.isArray(o) ? o : [o]).map(it);
    if (d.includes(i) || d.includes(s)) return r;
  }
  return [...t].sort((r, o) => o.length - r.length).find((r) => s === it(r) || s.startsWith(`${it(r)} `));
}
const fn = [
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
], se = class se extends Q {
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
      this._rows = t.map((e) => ({ ...e, ziel: e.vorschlag ?? "", an: !!e.vorschlag && e.vorschlag !== e.gruppe, neu: "", edit: !1 })).sort((e, i) => e.name.localeCompare(i.name));
    } catch (t) {
      this._error = t instanceof Error ? t.message : String(t);
    } finally {
      this._busy = !1;
    }
  }
  _set(t, e) {
    this._rows = this._rows.map((i) => i.id === t ? { ...i, ...e } : i);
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
      const i = this.renderRoot.querySelector(`[data-group-row="${e.id}"] [data-rename-input]`);
      i == null || i.focus(), i == null || i.select();
    });
  }
  _endEdit(t, e = !1) {
    var s;
    const i = (s = this._rows) == null ? void 0 : s.find((r) => r.id === t.id);
    i != null && i.edit && this._set(t.id, { edit: !1, neu: e || i.neu.trim() === i.name ? "" : i.neu.trim() });
  }
  async _apply() {
    const t = this._changes();
    this._busy = !0, this._done = 0;
    try {
      for (const e of t) {
        const i = {};
        this._regroup(e) && (i.gruppe = e.ziel.trim()), this._renamed(e) && (i.name = e.neu.trim()), await this.api.updateItem(e.id, i), this._done += 1;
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
      <input type="checkbox" .checked=${t.an} @change=${(i) => this._set(t.id, { an: i.target.checked })} />
      <div class="txt">
        ${t.edit ? l`<input class="field rename" data-rename-input type="text" enterkeyhint="done" autocomplete="off"
              aria-label=${n("rename", e)} .value=${t.neu}
              @click=${(i) => i.preventDefault()}
              @input=${(i) => this._set(t.id, { neu: i.target.value })}
              @keydown=${(i) => {
      i.stopPropagation(), i.key === "Enter" && this._endEdit(t), i.key === "Escape" && this._endEdit(t, !0);
    }}
              @blur=${() => this._endEdit(t)} />` : l`<button class="nm namebtn" data-rename title=${n("rename", e)} @click=${(i) => this._startEdit(i, t)}>
              ${this._renamed(t) ? l`<span class="new">${t.neu}</span> <s class="old">${t.name}</s>` : l`<span class="new">${t.name}</span>`}<span class="pen" aria-hidden="true">✎</span></button>`}
        <div class="sub">${t.gruppe ?? n("no_group", e)}${t.vorschlag || t.ziel ? " →" : ` · ${n("group_no_suggestion", e)}`}
          ${t.quelle ? l`<span class="src">${n(t.quelle === "ean" ? "group_src_ean" : "group_src_name", e)}</span>` : f}</div>
      </div>
      <input class="field ziel" list="nachschub-groups" .value=${t.ziel} placeholder=${n("group_none_found", e)}
        @input=${(i) => {
      const s = i.target.value;
      this._set(t.id, { ziel: s, an: s.trim() !== "" && s.trim() !== t.gruppe });
    }} />
    </label>`;
  }
  render() {
    const t = this.lang, e = this._rows ?? [], i = e.filter((d) => d.vorschlag !== d.gruppe || !d.vorschlag), s = e.filter((d) => d.vorschlag && d.vorschlag === d.gruppe), r = this._changes().length, o = [.../* @__PURE__ */ new Set([...fn, ...e.map((d) => d.gruppe).filter((d) => !!d)])].sort();
    return l`<div class="sort">
      <div class="top"><button class="btn" data-group-close @click=${() => this._close()}>←</button>
        <b>${n("group_sort", t)}</b></div>
      <div class="hint">${n("group_sort_hint", t)}</div>
      ${this._error ? l`<div class="err">${this._error}</div>` : f}
      ${!this._rows && this._busy ? l`<div class="hint" data-group-loading>${n("group_loading", t)}</div>` : f}
      <datalist id="nachschub-groups">${o.map((d) => l`<option value=${d}></option>`)}</datalist>
      <div class="list">${i.map((d) => this._row(d))}</div>
      ${s.length ? l`<div class="hint" data-group-fine>${n("group_fine", t, { n: s.length })}</div>` : f}
      ${this._rows ? l`<button class="btn primary apply" data-group-apply ?disabled=${this._busy || r === 0} @click=${() => this._apply()}>
            ${this._busy && r ? `${this._done} / ${r}` : n("group_apply", t, { n: r })}</button>` : f}
    </div>`;
  }
};
se.properties = {
  api: { attribute: !1 },
  lang: {},
  _rows: { state: !0 },
  _busy: { state: !0 },
  _error: { state: !0 },
  _done: { state: !0 }
}, se.styles = [
  st,
  nt,
  q`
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
let Le = se;
customElements.get("nachschub-group-sort") || customElements.define("nachschub-group-sort", Le);
function gn(a) {
  if (!/^\d{7,}$/.test(a)) return "";
  const e = [...a.slice(0, -1)].map(Number).reverse().reduce((i, s, r) => i + s * (r % 2 === 0 ? 3 : 1), 0);
  return String((10 - e % 10) % 10);
}
function mn(a) {
  const t = Wi(a), e = Ke(a), i = t ? [`GS1-Daten erkannt → EAN ${t}`] : [];
  e != null && e.mhd && i.push(`  MHD: ${e.mhd}`), (e == null ? void 0 : e.kg) !== void 0 && i.push(`  Gewicht: ${e.kg} kg`), (e == null ? void 0 : e.preis) !== void 0 && i.push(`  Preis: ${e.preis.toFixed(2)}`), e != null && e.charge && i.push(`  Charge: ${e.charge}`);
  const s = t ?? a, r = /^\d+$/.test(s), o = [
    ...i,
    `Code: "${s}" (${s.length} Zeichen)`,
    `Nur Ziffern: ${r ? "ja" : "nein"}`
  ];
  if (r) {
    o.push(`Länge ${s.length}: ${[8, 12, 13, 14].includes(s.length) ? "gültige EAN-Länge" : "keine EAN-Länge (8/12/13/14)"}`), o.push(`Erstes Zeichen: ${s[0]}`);
    const d = gn(s);
    o.push(`Prüfziffer: ${s.slice(-1)} (erwartet ${d}) → ${Nt(s) ? "gültig" : "UNGÜLTIG"}`), s.length === 13 && s[0] === "2" && o.push(`Gewichtsware (Präfix 2): Artikelteil = ${s.slice(0, 7)}, Rest = ${s.slice(7)}`);
  }
  return o;
}
const ne = class ne extends Q {
  constructor() {
    super(), this.lang = "de", this._code = "", this._report = "", this._busy = !1;
  }
  _env() {
    var i;
    const t = Qs((i = this.api) == null ? void 0 : i.hass), e = Vs();
    return [
      `Companion-App-Bus: ${t.externalBus ? "ja" : "nein"}, hasBarCodeScanner: ${JSON.stringify(t.hasBarCodeScanner)}, BarcodeDetector: ${t.barcodeDetector ? "ja" : "nein"}`,
      e ? `Letzter Scan ${e.at} (${e.via}): ${e.raw}` : "Noch kein Scan in dieser Sitzung."
    ];
  }
  async _scan() {
    var e;
    const t = await Vi((e = this.api) == null ? void 0 : e.hass, { title: n("diag", this.lang), description: n("diag_hint", this.lang) });
    t.status === "ok" ? (this._code = t.raw ?? t.code, await this._check()) : this._report = [...this._env(), `Scan: ${t.status}`].join(`
`);
  }
  async _check() {
    const t = this._code.trim(), e = Wi(t) ?? t;
    this._busy = !0;
    const i = [...this._env(), "", ...mn(t)];
    if (e && Nt(e))
      try {
        const s = await this.api.lookupBarcode(e);
        i.push("", "Abfrage: " + JSON.stringify(s));
      } catch (s) {
        i.push("", "Abfrage-Fehler: " + (s instanceof Error ? s.message : String(s)));
      }
    else e && i.push("", "Abfrage übersprungen (keine gültige EAN)");
    this._report = i.join(`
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
ne.properties = {
  api: { attribute: !1 },
  lang: {},
  _code: { state: !0 },
  _report: { state: !0 },
  _busy: { state: !0 }
}, ne.styles = [
  st,
  nt,
  q`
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
let De = ne;
customElements.define("nachschub-scan-diag", De);
const Yi = "nachschub-store", _n = () => {
  try {
    return localStorage.getItem(Yi) ?? "";
  } catch {
    return "";
  }
}, yi = 2e4, $i = l`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3"></path><path d="M7 8v8M10 8v8M13 8v8M17 8v8" stroke-width="1.6"></path></svg>`, ae = class ae extends lt {
  constructor() {
    super(), this._autoStore = !1, this._lastTouch = 0, this._view = "list", this._menu = !1, this._store = _n(), this._checked = /* @__PURE__ */ new Set(), this._q = "", this._allQ = "", this._fromSearch = !1, this._wishQ = "";
  }
  static getStubConfig() {
    return {};
  }
  static getConfigForm() {
    return hn();
  }
  _byId(t) {
    var e;
    return (e = this._snap) == null ? void 0 : e.items.find((i) => i.id === t);
  }
  /** Choosing a shop by hand wins over the zone until the zone changes. */
  _pickStore(t) {
    this._autoStore = !1, this._setStore(t);
  }
  onHass(t) {
    this._checkZone(t);
  }
  /** In a shop's zone: preselect that shop; leaving it: back to "Alle" (if set by the zone). */
  _checkZone(t = ((e) => (e = this.api) == null ? void 0 : e.hass)()) {
    var o, d;
    if (!t || this._config.zonen === !1 || !this._snap) return;
    const i = pn(t.states, dn(t.states, (o = t.user) == null ? void 0 : o.id, this._config.person)), s = un(i, ((d = this._snap) == null ? void 0 : d.shops) ?? [], this._config.laden_zonen) ?? "";
    if (s === this._zoneShop) return;
    const r = Date.now() - this._lastTouch;
    if (this._zoneShop !== void 0 && r < yi) {
      clearTimeout(this._zoneTimer), this._zoneTimer = setTimeout(() => this._checkZone(), yi - r + 50);
      return;
    }
    this._zoneShop = s, this._here = s || void 0, s ? this._store !== s && (this._setStore(s), this._autoStore = !0) : this._autoStore && (this._setStore(""), this._autoStore = !1);
  }
  onSnapshot(t) {
    super.onSnapshot(t), this._checkZone(), this._noteOthers(t);
  }
  /** Someone else just put something into their basket: say so briefly (not on the first load). */
  _noteOthers(t) {
    var o, d;
    const e = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
    for (const c of t.items)
      if (c.status === "aktiv")
        for (const $ of c.korb_andere ?? []) {
          const z = `${c.id}\0${$.name}`;
          e.add(z), this._othersSeen && !this._othersSeen.has(z) && i.set($.name, [...i.get($.name) ?? [], c.name]);
        }
    if (this._othersSeen = e, !i.size || this._config.andere_melden === !1 || (o = this._toast) != null && o.itemId || (d = this._toast) != null && d.undo) return;
    const s = this.lang, r = [...i].map(
      ([c, $]) => $.length === 1 ? n("live_other_one", s, { who: c, name: $[0] }) : n("live_other_many", s, { who: c, n: $.length })
    );
    this._say(`👀 ${r.join(" · ")}`, void 0, void 0, 3500);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), clearTimeout(this._zoneTimer);
  }
  _setStore(t) {
    this._store = t;
    try {
      localStorage.setItem(Yi, t);
    } catch {
    }
  }
  /** " · 3" when items are missing for this shop ("" = all), else "". */
  _countLabel(t) {
    const e = this._snap;
    if (!e) return "";
    const i = e.missing.filter((s) => !this._taken(s)).map((s) => this._byId(s)).filter((s) => !!s && (t === "" || s.laeden.length === 0 || s.laeden.includes(t))).length;
    return i > 0 ? ` · ${i}` : "";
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
  async _bought(t, e, i) {
    if (!this._connected) return;
    const s = await this.run(() => this.api.putInBasket(t.id, e, i));
    if (!(s && i)) {
      if (s && (t.verderblich || t.haltbarkeit_tage !== null)) {
        const r = t.haltbarkeit_tage ?? 5;
        this._mhd = { item: t, days: r, date: Gt(ke(/* @__PURE__ */ new Date(), r)) };
      }
    }
  }
  /** Pieces/packs to buy by default: one pack for multi-packs, else up to the target. */
  _packs(t) {
    return t.gebinde > 1 ? 1 : Ut(t);
  }
  _say(t, e, i, s = 4e3) {
    this._toast = { text: t, itemId: e, undo: i }, clearTimeout(this._toastTimer), e || (this._toastTimer = setTimeout(() => this._toast = void 0, s));
  }
  /** Undo for "into the basket": take it out again. */
  _undoBuy(t) {
    return () => this.run(() => this.api.takeFromBasket(t));
  }
  /** A barcode scanned while shopping: tick the item off. */
  async _scanned(t) {
    var c, $;
    const e = this._byId(t);
    if (!e) return;
    if (this._wish) return this._fulfil(e);
    const i = this.lang, s = e.name;
    if (e.status !== "aktiv") return this._say(n("toast_inactive", i, { name: s }));
    const r = n("toast_home", i, { a: e.bestand, b: e.soll });
    if ((c = this._snap) != null && c.basket.includes(t)) return this._say(`${n("toast_in_basket", i, { name: s })} · ${r}`);
    if (this._othersLabel(e)) return this._say(n("toast_in_other_basket", i, { name: s, who: this._othersLabel(e) }), t);
    if (!(($ = this._snap) != null && $.missing.includes(t))) return this._say(`${n("toast_not_missing", i, { name: s })} · ${r}`, t);
    const o = this._scanInfo;
    this._scanInfo = void 0, await this._bought(e, void 0, o == null ? void 0 : o.mhd);
    const d = o != null && o.mhd ? ` · MHD ${$t(/* @__PURE__ */ new Date(o.mhd + "T00:00"), i)}` : "";
    this._say(`${n("toast_bought", i, { name: s })} · ${r}${d}`);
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
    const i = this.lang, s = e.name;
    if (e.status !== "aktiv") return this._say(n("toast_inactive", i, { name: s }));
    if (e.nachkauf === !1) return this._say(n("toast_stock_only", i, { name: s }));
    if ((d = this._snap) != null && d.missing.includes(t)) return this._say(n("toast_already_on_list", i, { name: s }));
    const r = e.bestand, o = Math.min(r, e.schwelle);
    await this.run(() => this.api.setStock(t, o)) && this._say(n("toast_on_list", i, { name: s }), void 0, () => this.run(() => this.api.setStock(t, r)));
  }
  /** A wish is bought as this item: into the basket with the wished amount. */
  async _fulfil(t) {
    const e = this._wish;
    this._wish = void 0;
    const i = this._scanInfo;
    if (this._scanInfo = void 0, t.status !== "aktiv") return this._say(n("toast_inactive", this.lang, { name: t.name }));
    await this._bought(t, e.menge, i == null ? void 0 : i.mhd), await this.run(() => this.api.removeWish(e.id)) && this._say(n("wish_bought", this.lang, { w: e.text, name: t.name }), void 0, async () => {
      await this.run(() => this.api.takeFromBasket(t.id)), await this.run(() => this.api.addWish(e.text, e.menge));
    });
  }
  /** A wish noted from the search field; "3x Schokolade" gives the amount. */
  async _addWish(t) {
    const { text: e, menge: i } = Zt(t);
    if (!e || !this._connected) return;
    let s = "";
    await this.run(async () => s = await this.api.addWish(e, i)) && (this._q = "", this._say(n("wish_added", this.lang, { n: i, w: e }), void 0, () => this.run(() => this.api.removeWish(s))));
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
    const t = this.lang, e = this._wish, i = this._wishQ.trim().toLowerCase(), s = i ? (((r = this._snap) == null ? void 0 : r.items) ?? []).filter((o) => o.status === "aktiv" && o.name.toLowerCase().includes(i)).slice(0, 8) : [];
    return l`<nachschub-sheet @close=${() => this._wish = void 0}>
      <div class="amount wishsheet">
        <div class="sheet-head"><div class="wsym big" aria-hidden="true">💭</div>
          <div><div class="nm big">${e.menge} × ${e.text}</div><div class="sub">${n("wish_how", t)}</div></div></div>
        <button class="btn primary" data-wish-scan @click=${() => {
      this._view = "scanbuy";
    }}>${$i} ${n("wish_scan", t)}</button>
        <input class="field" data-wish-q .value=${this._wishQ} placeholder=${n("search_items", t)}
          @input=${(o) => this._wishQ = o.target.value} />
        <div class="hits">${s.map((o) => l`<button class="row hit" data-wish-pick=${o.id} @click=${() => this._fulfil(o)}>
            ${j(o, this.photoOf(o), 40)}<div class="txt"><div class="nm" lang=${t}>${o.name}</div>
            <div class="sub">${n("have_target", t, { b: o.bestand, s: `${o.soll}${Y(o)}` })}</div></div><span class="addbtn">+</span></button>`)}</div>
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
  async _quickBuy(t, e = !1) {
    var s;
    if (!this._connected) return;
    const i = this.lang;
    if (!e && this._othersLabel(t) && !((s = this._snap) != null && s.basket.includes(t.id)))
      return this._q = "", this._say(n("toast_in_other_basket", i, { name: t.name, who: this._othersLabel(t) }), t.id);
    await this._bought(t), this._say(n("added_to_basket", i, { name: t.name, a: t.bestand, b: t.soll }), void 0, this._undoBuy(t.id)), this._q = "";
  }
  _searchPanel() {
    const t = this.lang, e = this._snap, i = new Set((e == null ? void 0 : e.basket) ?? []), s = ((e == null ? void 0 : e.items) ?? []).filter((d) => d.status === "aktiv"), r = this._q.trim().toLowerCase();
    let o;
    if (r) {
      const d = s.filter((c) => c.name.toLowerCase().includes(r) || (c.gruppe ?? "").toLowerCase().includes(r)).slice(0, 20);
      o = l`<div class="hits">
        ${d.map((c) => {
        var $;
        return l`<div class="row hit" data-hit=${c.id}>
          ${j(c, this.photoOf(c), 44)}
          <div class="txt"><div class="nm" lang=${t}>${c.name}</div>
            <div class="sub">${n("have_target", t, { b: c.bestand, s: c.soll })}</div></div>
          ${i.has(c.id) ? l`<span class="pill">${n("in_basket_pill", t)}</span>` : ($ = c.korb_andere) != null && $.length ? l`<span class="pill who">${this._othersLabel(c)}</span>
                <button class="check addbtn" data-hit-add aria-label=${c.name} @click=${() => this._quickBuy(c)}>+</button>` : l`<button class="check addbtn" data-hit-add aria-label=${c.name} @click=${() => this._quickBuy(c)}>+</button>`}
        </div>`;
      })}
        <button class="btn create" data-create @click=${() => {
        this._prefill = { name: this._q.trim() }, this._fromSearch = !0, this._view = "add";
      }}>
          ${n("create_named", t, { q: this._q.trim() })}</button>
        <button class="btn create wishbtn" data-wish-add @click=${() => this._addWish(this._q)}>
          💭 ${n("wish_add", t, { q: Zt(this._q).text })}</button>
      </div>`;
    } else {
      const d = s.filter((c) => c.gekauft && !c.ean && !i.has(c.id)).sort((c, $) => ($.gekauft ?? "").localeCompare(c.gekauft ?? "")).slice(0, 10);
      o = d.length ? l`<div class="recent"><div class="section">${n("recent_bought", t)}</div>
            <div class="chips-wrap">${d.map((c) => l`<button class="chipx qb" data-recent=${c.id}
              @click=${() => this._quickBuy(c)}><span class="qs">${et(c.symbol)}</span> ${c.name}</button>`)}</div></div>` : f;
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
    const e = t.korb ?? void 0, i = t.korb_mhd ?? void 0;
    await this.run(() => this.api.takeFromBasket(t.id)) && this._say(
      n("toast_out_of_basket", this.lang, { name: t.name }),
      void 0,
      () => this.run(() => this.api.putInBasket(t.id, e, i))
    );
  }
  /** Book the basket; one undo takes the whole purchase back. */
  async _finish() {
    if (!this._connected) return;
    let t = null;
    if (await this.run(async () => t = await this.api.finishShopping()) && t) {
      const i = t;
      this._say(n("toast_finished", this.lang), void 0, () => this.run(() => this.api.undo(i)), 1e4);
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
    return t.days === "date" ? t.date : Gt(ke(/* @__PURE__ */ new Date(), t.days));
  }
  async _saveMhd() {
    var s;
    const t = this._mhd;
    if (!t) return;
    const e = this._mhdIso();
    this._mhd = void 0;
    const i = ((s = this._byId(t.item.id)) == null ? void 0 : s.korb) ?? void 0;
    await this.run(() => this.api.putInBasket(t.item.id, i, e));
  }
  /** Instant amount change in the basket (packs for multi-packs). */
  _setBasket(t, e) {
    if (!this._connected || e < 0) return;
    if (e === 0) {
      this._uncheck(t);
      return;
    }
    const i = Math.max(1, t.gebinde);
    this.run(() => this.api.putInBasket(t.id, e * i));
  }
  /** Picture big, full name and what helps finding it on the shelf; a tap anywhere closes. */
  _zoomView(t) {
    const e = this.photoOf(t), i = [t.packung, t.gruppe, t.laeden.length ? t.laeden.join(", ") : ""].filter(Boolean).join(" · ");
    return l`<div class="zoom" data-zoom-view role="dialog" aria-label=${t.name} @click=${() => this._zoom = void 0}>
      <div class="zimg ${e ? "photo" : ""}" style=${dt(e ? { backgroundImage: `url(${e})` } : { background: Tt(t.name) })}>
        ${e ? f : et(t.symbol)}</div>
      <div class="zname">${t.name}</div>
      ${i ? l`<div class="zsub">${i}</div>` : f}
    </div>`;
  }
  _row(t, e) {
    var s;
    const i = this.lang;
    return l`<div class="row ${e}" data-row=${t.id}>
      <button class="zoombtn" data-zoom aria-label=${t.name} @click=${() => this._zoom = t}>${j(t, this.photoOf(t), 52)}</button>
      <div class="txt">
        <div class="nm" lang=${i}>${t.name}${(s = t.vormerkung) != null && s.von && e === "missing" ? l` <span class="forpill" data-for>${t.vormerkung.von}</span>` : f}</div>
        <div class="sub">${e === "basket" ? n("basket_now", i, { a: t.bestand, b: `${t.soll}${Y(t)}`, k: t.korb ?? 0 }) : t.vormerkung ? n("marked_row", i, { n: `${t.vormerkung.menge}${Y(t)}` }) : t.einmal ? n("once_row", i, { s: `${t.soll}${Y(t)}` }) : n("have_target", i, { b: t.bestand, s: `${t.soll}${Y(t)}` })}${t.gebinde > 1 ? " · " + n("pack_of", i, { n: this._packs(t), g: t.gebinde }) : ""}</div>
        ${e === "basket" ? l`<nachschub-stepper compact data-basket-step .min=${0}
              .value=${Math.max(1, Math.round((t.korb ?? 1) / Math.max(1, t.gebinde)))}
              @change=${(r) => this._setBasket(t, r.detail)}></nachschub-stepper>` : f}
      </div>
      ${e === "missing" ? l`<div class="qty" data-qty @click=${() => this._amount = { item: t, n: this._packs(t) }}>${this._packs(t)}</div>` : f}
      <nachschub-press
        @press-tap=${() => e === "missing" ? this._bought(t) : this._uncheck(t)}
        @press-long=${() => e === "missing" && (this._amount = { item: t, n: this._packs(t) })}>
        <button class="check ${e === "basket" ? "done" : ""}" aria-label=${t.name}>${e === "basket" ? "✓" : ""}</button>
      </nachschub-press>
    </div>`;
  }
  _allItems() {
    var s;
    const t = this.lang, e = this._allQ.trim().toLowerCase(), i = (((s = this._snap) == null ? void 0 : s.items) ?? []).filter(
      (r) => !e || r.name.toLowerCase().includes(e) || (r.gruppe ?? "").toLowerCase().includes(e)
    );
    return l`<div class="all-items">
      <button class="btn" data-back @click=${() => {
      this._view = "list", this._allQ = "";
    }}>←</button>
      <input class="field" data-all-search type="text" inputmode="search" enterkeyhint="search" autocomplete="off"
        autocapitalize="off" spellcheck="false" .value=${this._allQ} placeholder=${n("search_items", t)}
        @input=${(r) => this._allQ = r.target.value} />
      ${i.map(
      (r) => l`<div class="row" data-row=${r.id}>
          <button class="editrow" data-edit=${r.id} aria-label=${n("edit_item", t, { name: r.name })} @click=${() => this._edit = r}>
            ${j(r, this.photoOf(r), 44)}
            <span class="txt"><span class="nm" lang=${t}>${r.name}</span>
              <span class="sub">${[
        r.status === "aktiv" ? "" : n(r.status === "pausiert" ? "paused" : "archived", t),
        r.nachkauf === !1 ? n("stock_only", t) : "",
        r.gruppe ?? ""
      ].filter(Boolean).join(" · ")}</span></span>
            <span class="chev" aria-hidden="true">›</span></button>
          ${r.status === "aktiv" ? l`<button class="btn small" data-pause @click=${() => this.run(() => this.api.updateItem(r.id, { status: "pausiert" }))}>${n("pause", t)}</button>` : l`<button class="btn small" data-reactivate @click=${() => this.run(() => this.api.updateItem(r.id, { status: "aktiv" }))}>${n("reactivate", t)}</button>`}
        </div>`
    )}
    </div>`;
  }
  async _checkAll() {
    var e;
    const t = (((e = this._snap) == null ? void 0 : e.items) ?? []).filter((i) => i.status === "aktiv" && !this._checked.has(i.id));
    for (const i of t) {
      if (!await this.run(() => this.api.checkStock(i.id))) return;
      this._checked = new Set(this._checked).add(i.id);
    }
  }
  _countView() {
    var r;
    const t = this.lang, e = (((r = this._snap) == null ? void 0 : r.items) ?? []).filter((o) => o.status === "aktiv"), i = e.filter((o) => this._checked.has(o.id)).length, s = (o) => this._checked = new Set(this._checked).add(o);
    return l`<div class="count">
      <div class="count-banner"><span>${n("count_title", t)}</span>
        <span data-progress>${n("checked_n", t, { a: i, b: e.length })}</span></div>
      <div class="progress"><div class="pbar" data-pbar=${e.length ? Math.round(i / e.length * 100) : 0}></div></div>
      <div class="hint">${n("count_hint", t)}</div>
      <div class="count-list">
        ${e.map(
      (o) => l`<div class="row ${this._checked.has(o.id) ? "ok" : ""}" data-row=${o.id}>
            ${j(o, this.photoOf(o), 44)}
            <div class="txt"><div class="nm" lang=${t}>${o.name}</div><div class="sub">${n("count_target", t, { n: `${o.soll}${Y(o)}` })}</div></div>
            <nachschub-stepper compact .value=${o.bestand} .min=${0}
              @change=${async (d) => {
        await this.run(() => this.api.setStock(o.id, d.detail)) && s(o.id);
      }}></nachschub-stepper>
            <button class="check ${this._checked.has(o.id) ? "done" : ""}" data-ok aria-label="stimmt"
              @click=${async () => {
        await this.run(() => this.api.checkStock(o.id)) && s(o.id);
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
    const t = this.lang, e = this._snap, i = (e == null ? void 0 : e.warn_tage) ?? 3, s = ((e == null ? void 0 : e.items) ?? []).filter((c) => c.status === "aktiv" && c.mhd && ft(c.mhd) <= i && c.bestand > 0).sort((c, $) => (c.mhd ?? "").localeCompare($.mhd ?? ""))[0], r = e != null && e.shopping_finished_at ? new Date(e.shopping_finished_at) : null, o = r && !Number.isNaN(r.getTime());
    return l`<div class="lists empty" data-empty>
      <div class="big">${et("nachschub:tuete")}</div>
      <h2>${n("all_there", t)}</h2>
      <p>${n("all_there_hint", t)}</p>
      ${s ? l`<div class="info warn" data-soon>${j(s, this.photoOf(s), 44)}
            <div><b>${n("expiry_soon", t, { name: s.name })}</b>
              <small>${((d = We(s.mhd, t)) == null ? void 0 : d.text) ?? $t(/* @__PURE__ */ new Date(s.mhd + "T00:00"), t)}</small></div></div>` : f}
      ${o ? l`<div class="info" data-last><div><b>${n("last_shopping", t, { d: $t(r, t) })}</b></div></div>` : f}
    </div>`;
  }
  _list() {
    this.lang;
    const t = this._snap, e = t ? t.missing.filter((m) => !this._taken(m)).map((m) => this._byId(m)).filter((m) => !!m) : [], i = e.filter((m) => this._visibleHere(m)), s = e.filter((m) => !this._visibleHere(m)), r = t ? t.basket.map((m) => this._byId(m)).filter((m) => !!m) : [], o = t ? (t.basket_andere ?? []).map((m) => this._byId(m)).filter((m) => !!m) : [], d = (t == null ? void 0 : t.wishes) ?? [], c = i.length + r.length + d.length, $ = this._q.trim() !== "", z = c === 0 && s.length === 0 && o.length === 0 && d.length === 0;
    return l`<div class="lists">${this._searchPanel()}${$ ? f : z ? this._empty() : this._content(i, s, r, o, d, c)}</div>`;
  }
  _content(t, e, i, s, r, o) {
    const d = this.lang, c = [...new Set(e.flatMap((g) => g.laeden))], $ = /* @__PURE__ */ new Map();
    for (const g of t) $.set(g.gruppe ?? "", [...$.get(g.gruppe ?? "") ?? [], g]);
    const z = [...$.keys()].sort((g, H) => g === "" ? 1 : H === "" ? -1 : g.localeCompare(H)), m = z.some((g) => g !== "");
    return l`<div class="content">
      ${o > 0 ? l`<div class="prog" data-progress-card><b>${n("progress_n", d, { a: i.length, b: o })}</b>
            <div class="ibar"><i data-w=${Math.round(i.length / o * 100)}></i></div></div>` : f}
      ${r.length ? l`<div class="grp wishes-head"><span>${n("wishes", d)}</span><span>${r.length}</span></div>
            <div class="wish-list">${r.map((g) => this._wishRow(g))}</div>` : f}
      <div class="missing-list">${z.map((g) => l`<div class="grpblock">
        ${m ? l`<div class="grp"><span>${g || n("no_group", d)}</span><span>${$.get(g).length}</span></div>` : f}
        ${$.get(g).map((H) => this._row(H, "missing"))}</div>`)}</div>
      ${i.length || !s.length ? l`<div class="section">${n(s.length ? "in_basket_mine" : "in_basket", d)} (${i.length})</div>` : f}
      <div class="basket-list">${i.map((g) => this._row(g, "basket"))}</div>
      ${s.length ? l`<div class="section">${n("in_basket_others", d)} (${s.length})</div>
            <div class="others-list">${s.map((g) => l`<div class="row other" data-other=${g.id}>
              ${j(g, this.photoOf(g), 44)}
              <div class="txt"><div class="nm" lang=${d}>${g.name}</div>
                <div class="sub">${n("have_target", d, { b: g.bestand, s: g.soll })}</div></div>
              <span class="pill who">${this._othersLabel(g)}</span>
            </div>`)}</div>` : f}
      <div class="hidden-slot">
        ${e.length ? l`<div class="hidden-note"><span>${n("only_at", d, { n: e.length, shops: c.join(", ") })}</span>
              <button data-show-all @click=${() => this._setStore("")}>${n("show_all", d)}</button></div>` : f}
      </div></div>`;
  }
  render() {
    var o, d, c, $, z;
    const t = this.lang, e = this._snap, i = (e == null ? void 0 : e.shops) ?? [], s = (e == null ? void 0 : e.basket.length) ?? 0, r = (m, g, H, W = "") => l`<button class="mentry ${W}" data-menu-action=${m} @click=${() => {
      this._menu = !1, H();
    }}>
        <span class="mic" aria-hidden="true">${g}</span>
        <span class="mtxt"><span class="mt">${n(`menu_${m}`, t)}</span><span class="ms">${n(`menu_${m}_sub`, t)}</span></span>
      </button>`;
    return l`<div class="root" @pointerdown=${() => this._lastTouch = Date.now()}>
      <div class="head">
        <div class="brand">${ce}<h1>${n("shopping", t)}</h1></div>
        <div class="hbtns">
          <button class="menu-btn scanbuy" data-scan-buy aria-label=${n("scan_buy", t)} title=${n("scan_buy", t)}
            @click=${() => {
      this._menu = !1, this._view = "scanbuy";
    }}>${$i}<span>${n("scan_buy_short", t)}</span></button>
          <button class="menu-btn" data-menu aria-label="Menü" @click=${() => this._menu = !this._menu}>⋯</button>
        </div>
      </div>
      <div class="menu-slot">
        ${this._menu ? l`<div class="menu">
              <div class="msec">${n("menu_sec_list", t)}</div>
              ${r("scan_list", "📷", () => this._view = "scanlist")}
              <div class="msec">${n("menu_sec_items", t)}</div>
              ${r("scan_item", "🏷️", () => this._view = "scan")}
              ${r("add_item", "✍️", () => this._view = "add")}
              ${r("all_items", "📋", () => this._view = "all")}
              <div class="msec">${n("menu_sec_care", t)}</div>
              ${r("count_mode", "🔢", () => {
      this._checked = /* @__PURE__ */ new Set(), this._view = "count";
    })}
              ${r("group_sort", "🗂️", () => this._view = "groups")}
              ${r("diag", "🩺", () => this._view = "diag", "muted")}
            </div>` : f}
      </div>
      <div class="stores">
        ${i.length && this._view === "list" ? ["", ...i].map((m) => l`<button class="chipx ${this._store === m ? "on" : ""}" data-store=${m}
              @click=${() => this._pickStore(m)}>${this._here === m && m ? "📍 " : ""}${(m === "" ? n("all", t) : m) + this._countLabel(m)}</button>`) : f}
      </div>
      <div class="notices">
        ${this._connected ? f : l`<div class="banner">${n("disconnected", t)}</div>`}
        ${this._error ? l`<div class="error">${n("action_failed", t)}: ${this._error}</div>` : f}
        ${this._toast ? l`<div class="toast" data-toast><span>${this._toast.text}</span>
              ${this._toast.itemId ? l`<button data-toast-buy @click=${() => {
      const m = this._toast.itemId;
      this._toast = void 0;
      const g = this._byId(m);
      g && this._bought(g);
    }}>${n("buy_anyway", t)}</button>` : f}
              ${this._toast.undo ? l`<button data-toast-undo @click=${() => {
      const m = this._toast.undo;
      this._toast = void 0, m();
    }}>${n("undo", t)}</button>` : f}
              <button data-toast-close aria-label=${n("close", t)} @click=${() => this._toast = void 0}>✕</button></div>` : f}
      </div>
      <div class="body">
        ${this._view === "add" ? l`<nachschub-artikel-form .api=${this.api} .lang=${t} .groups=${Ct((e == null ? void 0 : e.items) ?? [])}
              .shops=${i} .prefill=${this._prefill} ?bought=${!!this._wish}
              @saved=${(m) => {
      this._wish ? this._fulfil(m.detail) : this._fromSearch && this._quickBuy(m.detail);
    }}
              @close=${() => {
      this._view = "list", this._fromSearch = !1, this._prefill = void 0, this._wish = void 0;
    }}></nachschub-artikel-form>` : this._view === "scanbuy" ? l`<nachschub-scan-flow .api=${this.api} .lang=${t} .items=${(e == null ? void 0 : e.items) ?? []} .shops=${i} mode="buy" .shop=${this._store || void 0}
                @scan-info=${(m) => this._scanInfo = m.detail}
                @item-created=${(m) => void this._created(m.detail)}
                @item-scanned=${(m) => void this._scanned(m.detail)}
                .wishName=${((o = this._wish) == null ? void 0 : o.text) ?? ""}
                @close=${() => {
      this._view = "list", this._wish = void 0;
    }}></nachschub-scan-flow>` : this._view === "scanlist" ? l`<nachschub-scan-flow .api=${this.api} .lang=${t} .items=${(e == null ? void 0 : e.items) ?? []} .shops=${i} mode="list"
                @item-scanned=${(m) => void this._toList(m.detail)}
                @item-created=${(m) => this._say(n("toast_on_list", t, { name: m.detail.name }))}
                @close=${() => this._view = "list"}></nachschub-scan-flow>` : this._view === "scan" ? l`<nachschub-scan-flow .api=${this.api} .lang=${t} .items=${(e == null ? void 0 : e.items) ?? []} .shops=${i}
                @close=${() => this._view = "list"}></nachschub-scan-flow>` : this._view === "groups" ? l`<nachschub-group-sort .api=${this.api} .lang=${t}
                  @close=${(m) => {
      var g;
      this._view = "list", (g = m.detail) != null && g.n && this._say(n("group_done", t, { n: m.detail.n }));
    }}></nachschub-group-sort>` : this._view === "diag" ? l`<nachschub-scan-diag .api=${this.api} .lang=${t} @close=${() => this._view = "list"}></nachschub-scan-diag>` : this._view === "all" ? this._allItems() : this._view === "count" ? this._countView() : this._list()}
      </div>
      <div class="foot-slot">
        ${this._view === "list" ? l`<div class="foot"><div class="hint">${n("shopping_hint", t)}</div>
              <button class="btn primary finish" data-finish ?disabled=${!this._connected || s === 0}
                @click=${() => this._finish()}>${n("finish_shopping", t)}</button></div>` : f}
      </div>
      <div class="sheets">
        ${this._amount ? this._amountSheet() : f}
        ${this._mhd ? this._mhdSheet() : f}
        ${this._wish && this._view === "list" ? this._wishSheet() : f}
        ${this._zoom ? this._zoomView(this._zoom) : f}
        ${this._edit ? l`<nachschub-item-menu .item=${((d = this._snap) == null ? void 0 : d.items.find((m) => m.id === this._edit.id)) ?? this._edit}
              .api=${this.api} .groups=${Ct(((c = this._snap) == null ? void 0 : c.items) ?? [])} .shops=${(($ = this._snap) == null ? void 0 : $.shops) ?? []}
              .items=${((z = this._snap) == null ? void 0 : z.items) ?? []} .photo=${this.photoOf(this._edit)} .lang=${this.lang}
              @close=${() => this._edit = void 0}></nachschub-item-menu>` : f}
      </div>
    </div>`;
  }
  _amountSheet() {
    const t = this.lang, e = this._amount;
    return l`<nachschub-sheet @close=${() => this._amount = void 0}>
      <div class="amount">
        <div class="sheet-head">${j(e.item, this.photoOf(e.item), 52)}
          <div><div class="nm big">${e.item.name}</div><div class="sub">${n("buy_amount_title", t)}</div></div></div>
        <div class="buyrow"><span class="lbl">${n("buy", t)}</span>
          <nachschub-stepper big .value=${e.n} .min=${1}
            @change=${(i) => this._amount = { ...e, n: i.detail }}></nachschub-stepper></div>
        <div class="sub">${e.item.gebinde > 1 ? n("pack_of", t, { n: e.n, g: e.item.gebinde }) : n("buy_note", t, { n: e.n })}</div>
        <div class="row-actions">
          <button class="btn" data-cancel @click=${() => this._amount = void 0}>${n("cancel", t)}</button>
          <button class="btn primary" data-save ?disabled=${e.n < 1} @click=${() => this._saveAmount()}>${n("apply", t)}</button>
        </div>
      </div>
    </nachschub-sheet>`;
  }
  _mhdSheet() {
    const t = this.lang, e = this._mhd, i = [.../* @__PURE__ */ new Set([3, 5, 7, ...typeof e.days == "number" ? [e.days] : []])].sort((c, $) => c - $), s = this._mhdIso(), [r, o, d] = s.split("-").map(Number);
    return l`<nachschub-sheet @close=${() => this._mhd = void 0}>
      <div class="amount">
        <div class="sheet-head">${j(e.item, this.photoOf(e.item), 52)}
          <div><div class="nm big">${e.item.name}</div><div class="sub">${n("expiry_q", t)}</div></div></div>
        <div class="chips-wrap">
          ${i.map((c) => l`<button class="chipx ${e.days === c ? "on" : ""}" data-days=${c}
            @click=${() => this._mhd = { ...e, days: c }}>${n("days_n", t, { n: c })}</button>`)}
          <button class="chipx ${e.days === "date" ? "on" : ""}" data-days="date"
            @click=${() => this._mhd = { ...e, days: "date" }}>${n("date", t)}</button>
        </div>
        ${e.days === "date" ? l`<input class="field" type="date" data-date .value=${e.date}
              @input=${(c) => this._mhd = { ...e, date: c.target.value }} />` : f}
        <div class="sub">${n("expiry_hint", t)}</div>
        <div class="row-actions">
          <button class="btn" data-skip @click=${() => this._mhd = void 0}>${n("skip", t)}</button>
          <button class="btn primary" data-save ?disabled=${!s} @click=${() => this._saveMhd()}>${n("accept_date", t, { d: $t(new Date(r, o - 1, d), t) })}</button>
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
ae.properties = {
  ...lt.properties,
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
  _wishQ: { state: !0 },
  _zoom: { state: !0 },
  _edit: { state: !0 },
  _here: { state: !0 }
}, ae.styles = [
  st,
  nt,
  he,
  q`
      :host {
        display: block;
        container-type: inline-size;
      }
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
        gap: 10px;
      }
      .head h1 {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .hbtns {
        flex: none;
      }
      /* phone: the scan button shows only its icon (the title keeps its room) */
      @container (max-width: 520px) {
        .menu-btn.scanbuy span {
          display: none;
        }
        .menu-btn.scanbuy {
          padding: 0;
          width: 48px;
          justify-content: center;
        }
      }
      @container (max-width: 520px) {
        .head {
          --logo: 32px;
        }
        .brand {
          gap: 8px;
        }
        .head h1 {
          font-size: 24px;
        }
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
      .menu .mentry {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 10px 12px;
      }
      .menu .mic {
        flex: none;
        width: 28px;
        text-align: center;
        font-size: 20px;
      }
      .menu .mtxt {
        display: grid;
        gap: 2px;
        min-width: 0;
      }
      .menu .mt {
        font-weight: 700;
        font-size: 16px;
        color: var(--n-text);
      }
      .menu .ms {
        font-size: 13px;
        color: var(--n-muted);
        line-height: 1.3;
      }
      .menu .mentry.muted .mt {
        font-weight: 600;
        font-size: 14px;
      }
      .menu .msec {
        font-size: 11px;
        font-weight: 800;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--n-muted);
        margin: 8px 4px 0;
      }
      .menu .msec:first-child {
        margin-top: 2px;
      }
      .menu-btn.scanbuy {
        width: auto;
        padding: 0 16px 0 12px;
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 15px;
        color: var(--n-text);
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
      .forpill {
        font-size: 12px;
        font-weight: 800;
        border-radius: 999px;
        padding: 2px 9px;
        margin-left: 4px;
        vertical-align: 2px;
        background: var(--n-yellow-bg);
        color: var(--n-yellow-text);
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
      .count-list .nm {
        overflow: hidden;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow-wrap: break-word;
        hyphens: auto;
        line-height: 1.2;
      }
      /* shopping rows: up to two lines, the full name is one tap on the picture away */
      .row .nm {
        overflow: hidden;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow-wrap: break-word;
        hyphens: auto;
        line-height: 1.2;
      }
      .editrow {
        flex: 1;
        min-width: 0;
        display: flex;
        align-items: center;
        gap: 12px;
        border: 0;
        background: none;
        padding: 0;
        color: inherit;
        font: inherit;
        text-align: left;
        cursor: pointer;
      }
      .editrow .txt {
        display: grid;
      }
      .editrow .chev {
        flex: none;
        font-size: 22px;
        color: var(--n-muted);
        padding: 0 4px;
      }
      [data-wish-scan] {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
      }
      .zoombtn {
        flex: none;
        border: 0;
        padding: 0;
        background: none;
        cursor: zoom-in;
        border-radius: 10px;
      }
      .zoom {
        position: fixed;
        inset: 0;
        z-index: 120;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 16px;
        padding: 24px;
        box-sizing: border-box;
        color: #fff;
        text-align: center;
        cursor: zoom-out;
      }
      .zoom .zimg {
        width: min(82vw, 440px);
        aspect-ratio: 1;
        border-radius: 22px;
        background-size: contain;
        background-repeat: no-repeat;
        background-position: center;
        display: grid;
        place-items: center;
        font-size: min(40vw, 200px);
      }
      .zoom .zimg.photo {
        background-color: #000;
      }
      .zoom .zname {
        font-size: 22px;
        font-weight: 800;
        max-width: 520px;
        overflow-wrap: anywhere;
      }
      .zoom .zsub {
        font-size: 15px;
        opacity: 0.8;
        max-width: 520px;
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
let Oe = ae;
customElements.define("nachschub-einkaufen-card", Oe);
const re = class re extends lt {
  constructor() {
    super(), this._date = "";
  }
  static getStubConfig() {
    return { tage: 7 };
  }
  static getConfigForm() {
    return ln();
  }
  _open(t, e) {
    this._edit = { item: t, mhd: e }, this._date = e;
  }
  /** Change or clear the date of one batch (old data without batches: the item's date). */
  async _save(t) {
    var s;
    const e = this._edit;
    if (!e) return;
    this._edit = void 0;
    const { item: i } = e;
    if ((s = i.chargen) != null && s.length) {
      const r = i.chargen.map((o) => o.mhd === e.mhd ? { ...o, mhd: t } : o);
      await this.run(() => this.api.updateItem(i.id, { chargen: r }));
    } else
      await this.run(() => this.api.updateItem(i.id, { mhd: t }));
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
    var i;
    const t = this._config.tage ?? 7, e = (this._config.gruppen ?? []).map((s) => s.toLocaleLowerCase());
    return (((i = this._snap) == null ? void 0 : i.items) ?? []).filter((s) => s.status === "aktiv").flatMap(
      (s) => {
        var r;
        return (r = s.chargen) != null && r.length ? s.chargen.filter((o) => o.mhd).map((o) => ({ item: s, mhd: o.mhd, menge: o.menge })) : s.mhd ? [{ item: s, mhd: s.mhd, menge: s.bestand }] : [];
      }
    ).filter((s) => t === void 0 || ft(s.mhd) <= t).filter((s) => !e.length || e.includes((s.item.gruppe ?? "").toLocaleLowerCase())).sort((s, r) => s.mhd.localeCompare(r.mhd));
  }
  _level(t) {
    var i;
    const e = ((i = this._snap) == null ? void 0 : i.warn_tage) ?? 3;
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
    const t = this.lang, e = this._rows(), i = e.map((o) => this._level(ft(o.mhd))), s = i.filter((o) => o === "red").length, r = i.filter((o) => o === "yellow").length;
    return l`<div class="root">
      <div class="head">
        ${ce}<h1>${this._config.titel || n("mhd_title", t)}</h1>
        <span class="counts">
          ${s ? l`<span class="pill red" data-count-due>${n("mhd_count_due", t, { n: s })}</span>` : f}
          ${r ? l`<span class="pill yellow" data-count-soon>${n("mhd_count_soon", t, { n: r })}</span>` : f}
        </span>
      </div>
      ${this._connected ? f : l`<div class="banner">${n("disconnected", t)}</div>`}
      ${this._error ? l`<div class="error">${n("action_failed", t)}: ${this._error}</div>` : f}
      <div class="list">
        ${e.length === 0 && this._snap ? l`<div class="empty" data-empty>${n("mhd_empty", t)}</div>` : f}
        ${e.map((o, d) => {
      const c = o.item, $ = ft(o.mhd), z = c.einheit || n("pieces_short", t);
      return l`<button class="row ${i[d]}" data-row=${c.id} data-batch=${o.mhd} @click=${() => this._open(c, o.mhd)}>
            ${j(c, this.photoOf(c), 40)}
            <span class="txt"><span class="nm">${c.name}</span>
              <span class="sub">${$t(je(o.mhd), t)}${this._ago($)} · ${o.menge} ${z}</span></span>
            <span class="pill when ${i[d]}">${this._when($)}</span></button>`;
    })}
      </div>
      ${this._edit ? this._sheet() : f}
    </div>`;
  }
  _sheet() {
    const t = this.lang, e = this._edit.item;
    return l`<nachschub-sheet @close=${() => this._edit = void 0}>
      <div class="edit">
        <div class="sheet-head">${j(e, this.photoOf(e), 52)}<div class="nm big">${e.name}</div></div>
        <label>${n("mhd_new_date", t)}
          <input class="field" type="date" data-date .value=${this._date}
            @input=${(i) => this._date = i.target.value} /></label>
        <div class="row-actions">
          <button class="btn" data-remove @click=${() => this._save(null)}>${n("mhd_remove", t)}</button>
          <button class="btn primary" data-save ?disabled=${!this._date}
            @click=${() => this._save(this._date)}>${n("save", t)}</button>
        </div>
      </div>
    </nachschub-sheet>`;
  }
};
re.properties = {
  ...lt.properties,
  _edit: { state: !0 },
  _date: { state: !0 }
}, re.styles = [
  st,
  nt,
  he,
  q`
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
        --logo: 28px;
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
let Ne = re;
customElements.define("nachschub-mhd-card", Ne);
const oe = class oe extends lt {
  static getStubConfig() {
    return {};
  }
  static getConfigForm() {
    return cn();
  }
  constructor() {
    super(), this._query = "", this._group = "", this._mhdFirst = !1;
  }
  _items() {
    var i;
    const t = this._withEmpty ?? this._config.auch_leere ?? !1, e = this._query.trim().toLowerCase();
    return (((i = this._snap) == null ? void 0 : i.items) ?? []).filter((s) => s.status === "aktiv").filter((s) => t || s.bestand > 0).filter((s) => !!e || !this._group || (s.gruppe ?? "") === this._group).filter((s) => !e || s.name.toLowerCase().includes(e));
  }
  _mhdText(t) {
    if (!t.mhd) return "";
    const e = this.lang, i = ft(t.mhd);
    return i < 0 ? n("expired", e) : i === 0 ? n("today", e) : i === 1 ? n("tomorrow", e) : n("mhd_in_days", e, { n: i });
  }
  _row(t) {
    var s;
    const e = t.mhd ? ft(t.mhd) : null, i = e === null ? "" : e <= 0 ? "red" : e <= (((s = this._snap) == null ? void 0 : s.warn_tage) ?? 3) ? "yellow" : "";
    return l`<div class="row" data-row=${t.id}>
      ${j(t, this.photoOf(t), 36)}
      <span class="nm">${t.name}</span>
      <span class="mhd ${i}">${this._mhdText(t)}</span>
      <span class="cnt">${t.bestand}</span></div>`;
  }
  render() {
    var $;
    const t = this.lang, e = (($ = this._snap) == null ? void 0 : $.items.filter((z) => z.status === "aktiv")) ?? [], i = [...new Set(e.map((z) => z.gruppe).filter((z) => !!z))].sort((z, m) => z.localeCompare(m)), s = this._items(), r = /* @__PURE__ */ new Map();
    for (const z of s) {
      const m = z.gruppe ?? "";
      r.set(m, [...r.get(m) ?? [], z]);
    }
    const o = this._mhdFirst ? (z, m) => (z.mhd ?? "9999").localeCompare(m.mhd ?? "9999") || z.name.localeCompare(m.name) : (z, m) => z.name.localeCompare(m.name), d = [...r.keys()].sort((z, m) => z === "" ? 1 : m === "" ? -1 : z.localeCompare(m)), c = this._withEmpty ?? this._config.auch_leere ?? !1;
    return l`<div class="root">
      <div class="head">${ce}<h1>${this._config.titel || n("stock_title", t)}</h1>
        <input class="field" data-q type="text" autocomplete="off" .value=${this._query}
          placeholder=${n("search_items", t)}
          @input=${(z) => this._query = z.target.value} /></div>
      <div class="chips">
        ${["", ...i].map((z) => l`<button class="chipx ${this._group === z ? "on" : ""}" data-group=${z}
          @click=${() => this._group = z}>${z === "" ? n("all_groups", t) : z}</button>`)}
        <button class="chipx ${c ? "on" : ""}" data-with-empty
          @click=${() => this._withEmpty = !c}>${n("with_empty", t)}</button>
        <button class="chipx ${this._mhdFirst ? "on" : ""}" data-mhd-first
          @click=${() => this._mhdFirst = !this._mhdFirst}>${n("mhd_first", t)}</button>
      </div>
      ${this._connected ? f : l`<div class="banner">${n("disconnected", t)}</div>`}
      <div class="list">
        ${this._snap && s.length === 0 ? l`<div class="empty" data-empty>${n("stock_empty", t)}</div>` : f}
        ${d.map((z) => l`<div class="grp" data-grp=${z}>
          <div class="gh">${z === "" ? n("no_group", t) : z}</div>
          ${(r.get(z) ?? []).sort(o).map((m) => this._row(m))}</div>`)}
      </div>
    </div>`;
  }
};
oe.properties = {
  ...lt.properties,
  _query: { state: !0 },
  _group: { state: !0 },
  _withEmpty: { state: !0 },
  _mhdFirst: { state: !0 }
}, oe.styles = [
  st,
  nt,
  he,
  q`
      :host {
        container-type: inline-size;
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
        --logo: 34px;
        display: flex;
        align-items: center;
        gap: 12px;
        flex-wrap: wrap;
      }
      h1 {
        margin: 0;
        font-size: 26px;
        flex: 1;
        white-space: nowrap;
      }
      @container (max-width: 520px) {
        .head {
          --logo: 30px;
          gap: 10px;
        }
        h1 {
          font-size: 22px;
        }
        input.field {
          width: auto;
          flex: 0 1 140px;
          min-width: 0;
        }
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
let Pe = oe;
customElements.define("nachschub-bestand-card", Pe);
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
