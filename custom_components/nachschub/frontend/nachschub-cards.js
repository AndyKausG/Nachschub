/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Rt = globalThis, ze = Rt.ShadowRoot && (Rt.ShadyCSS === void 0 || Rt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Ce = Symbol(), je = /* @__PURE__ */ new WeakMap();
let ui = class {
  constructor(t, e, i) {
    if (this._$cssResult$ = !0, i !== Ce) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (ze && t === void 0) {
      const i = e !== void 0 && e.length === 1;
      i && (t = je.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), i && je.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const Ri = (a) => new ui(typeof a == "string" ? a : a + "", void 0, Ce), j = (a, ...t) => {
  const e = a.length === 1 ? a[0] : t.reduce((i, s, r) => i + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + a[r + 1], a[0]);
  return new ui(e, a, Ce);
}, Hi = (a, t) => {
  if (ze) a.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const i = document.createElement("style"), s = Rt.litNonce;
    s !== void 0 && i.setAttribute("nonce", s), i.textContent = e.cssText, a.appendChild(i);
  }
}, We = ze ? (a) => a : (a) => a instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const i of t.cssRules) e += i.cssText;
  return Ri(e);
})(a) : a;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Fi, defineProperty: qi, getOwnPropertyDescriptor: Ui, getOwnPropertyNames: ji, getOwnPropertySymbols: Wi, getPrototypeOf: Ki } = Object, pt = globalThis, Ke = pt.trustedTypes, Gi = Ke ? Ke.emptyScript : "", re = pt.reactiveElementPolyfillSupport, Mt = (a, t) => a, pe = { toAttribute(a, t) {
  switch (t) {
    case Boolean:
      a = a ? Gi : null;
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
} }, fi = (a, t) => !Fi(a, t), Ge = { attribute: !0, type: String, converter: pe, reflect: !1, useDefault: !1, hasChanged: fi };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), pt.litPropertyMetadata ?? (pt.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let kt = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = Ge) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const i = Symbol(), s = this.getPropertyDescriptor(t, i, e);
      s !== void 0 && qi(this.prototype, t, s);
    }
  }
  static getPropertyDescriptor(t, e, i) {
    const { get: s, set: r } = Ui(this.prototype, t) ?? { get() {
      return this[e];
    }, set(o) {
      this[e] = o;
    } };
    return { get: s, set(o) {
      const c = s == null ? void 0 : s.call(this);
      r == null || r.call(this, o), this.requestUpdate(t, c, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? Ge;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Mt("elementProperties"))) return;
    const t = Ki(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Mt("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Mt("properties"))) {
      const e = this.properties, i = [...ji(e), ...Wi(e)];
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
      for (const s of i) e.unshift(We(s));
    } else t !== void 0 && e.push(We(t));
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
    return Hi(t, this.constructor.elementStyles), t;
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
      const o = (((r = i.converter) == null ? void 0 : r.toAttribute) !== void 0 ? i.converter : pe).toAttribute(e, i.type);
      this._$Em = t, o == null ? this.removeAttribute(s) : this.setAttribute(s, o), this._$Em = null;
    }
  }
  _$AK(t, e) {
    var r, o;
    const i = this.constructor, s = i._$Eh.get(t);
    if (s !== void 0 && this._$Em !== s) {
      const c = i.getPropertyOptions(s), h = typeof c.converter == "function" ? { fromAttribute: c.converter } : ((r = c.converter) == null ? void 0 : r.fromAttribute) !== void 0 ? c.converter : pe;
      this._$Em = s;
      const A = h.fromAttribute(e, c.type);
      this[s] = A ?? ((o = this._$Ej) == null ? void 0 : o.get(s)) ?? A, this._$Em = null;
    }
  }
  requestUpdate(t, e, i, s = !1, r) {
    var o;
    if (t !== void 0) {
      const c = this.constructor;
      if (s === !1 && (r = this[t]), i ?? (i = c.getPropertyOptions(t)), !((i.hasChanged ?? fi)(r, e) || i.useDefault && i.reflect && r === ((o = this._$Ej) == null ? void 0 : o.get(t)) && !this.hasAttribute(c._$Eu(t, i)))) return;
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
        const { wrapped: c } = o, h = this[r];
        c !== !0 || this._$AL.has(r) || h === void 0 || this.C(r, void 0, o, h);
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
kt.elementStyles = [], kt.shadowRootOptions = { mode: "open" }, kt[Mt("elementProperties")] = /* @__PURE__ */ new Map(), kt[Mt("finalized")] = /* @__PURE__ */ new Map(), re == null || re({ ReactiveElement: kt }), (pt.reactiveElementVersions ?? (pt.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const zt = globalThis, Ve = (a) => a, qt = zt.trustedTypes, Ze = qt ? qt.createPolicy("lit-html", { createHTML: (a) => a }) : void 0, gi = "$lit$", dt = `lit$${Math.random().toFixed(9).slice(2)}$`, mi = "?" + dt, Vi = `<${mi}>`, vt = document, Bt = () => vt.createComment(""), Tt = (a) => a === null || typeof a != "object" && typeof a != "function", Be = Array.isArray, Zi = (a) => Be(a) || typeof (a == null ? void 0 : a[Symbol.iterator]) == "function", oe = `[ 	
\f\r]`, St = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Qe = /-->/g, Ye = />/g, mt = RegExp(`>|${oe}(?:([^\\s"'>=/]+)(${oe}*=${oe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Je = /'/g, Xe = /"/g, _i = /^(?:script|style|textarea|title)$/i, Qi = (a) => (t, ...e) => ({ _$litType$: a, strings: t, values: e }), l = Qi(1), ft = Symbol.for("lit-noChange"), g = Symbol.for("lit-nothing"), ti = /* @__PURE__ */ new WeakMap(), _t = vt.createTreeWalker(vt, 129);
function bi(a, t) {
  if (!Be(a) || !a.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Ze !== void 0 ? Ze.createHTML(t) : t;
}
const Yi = (a, t) => {
  const e = a.length - 1, i = [];
  let s, r = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = St;
  for (let c = 0; c < e; c++) {
    const h = a[c];
    let A, E, S = -1, D = 0;
    for (; D < h.length && (o.lastIndex = D, E = o.exec(h), E !== null); ) D = o.lastIndex, o === St ? E[1] === "!--" ? o = Qe : E[1] !== void 0 ? o = Ye : E[2] !== void 0 ? (_i.test(E[2]) && (s = RegExp("</" + E[2], "g")), o = mt) : E[3] !== void 0 && (o = mt) : o === mt ? E[0] === ">" ? (o = s ?? St, S = -1) : E[1] === void 0 ? S = -2 : (S = o.lastIndex - E[2].length, A = E[1], o = E[3] === void 0 ? mt : E[3] === '"' ? Xe : Je) : o === Xe || o === Je ? o = mt : o === Qe || o === Ye ? o = St : (o = mt, s = void 0);
    const R = o === mt && a[c + 1].startsWith("/>") ? " " : "";
    r += o === St ? h + Vi : S >= 0 ? (i.push(A), h.slice(0, S) + gi + h.slice(S) + dt + R) : h + dt + (S === -2 ? c : R);
  }
  return [bi(a, r + (a[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), i];
};
class Lt {
  constructor({ strings: t, _$litType$: e }, i) {
    let s;
    this.parts = [];
    let r = 0, o = 0;
    const c = t.length - 1, h = this.parts, [A, E] = Yi(t, e);
    if (this.el = Lt.createElement(A, i), _t.currentNode = this.el.content, e === 2 || e === 3) {
      const S = this.el.content.firstChild;
      S.replaceWith(...S.childNodes);
    }
    for (; (s = _t.nextNode()) !== null && h.length < c; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const S of s.getAttributeNames()) if (S.endsWith(gi)) {
          const D = E[o++], R = s.getAttribute(S).split(dt), q = /([.?@])?(.*)/.exec(D);
          h.push({ type: 1, index: r, name: q[2], strings: R, ctor: q[1] === "." ? Xi : q[1] === "?" ? ts : q[1] === "@" ? es : ne }), s.removeAttribute(S);
        } else S.startsWith(dt) && (h.push({ type: 6, index: r }), s.removeAttribute(S));
        if (_i.test(s.tagName)) {
          const S = s.textContent.split(dt), D = S.length - 1;
          if (D > 0) {
            s.textContent = qt ? qt.emptyScript : "";
            for (let R = 0; R < D; R++) s.append(S[R], Bt()), _t.nextNode(), h.push({ type: 2, index: ++r });
            s.append(S[D], Bt());
          }
        }
      } else if (s.nodeType === 8) if (s.data === mi) h.push({ type: 2, index: r });
      else {
        let S = -1;
        for (; (S = s.data.indexOf(dt, S + 1)) !== -1; ) h.push({ type: 7, index: r }), S += dt.length - 1;
      }
      r++;
    }
  }
  static createElement(t, e) {
    const i = vt.createElement("template");
    return i.innerHTML = t, i;
  }
}
function At(a, t, e = a, i) {
  var o, c;
  if (t === ft) return t;
  let s = i !== void 0 ? (o = e._$Co) == null ? void 0 : o[i] : e._$Cl;
  const r = Tt(t) ? void 0 : t._$litDirective$;
  return (s == null ? void 0 : s.constructor) !== r && ((c = s == null ? void 0 : s._$AO) == null || c.call(s, !1), r === void 0 ? s = void 0 : (s = new r(a), s._$AT(a, e, i)), i !== void 0 ? (e._$Co ?? (e._$Co = []))[i] = s : e._$Cl = s), s !== void 0 && (t = At(a, s._$AS(a, t.values), s, i)), t;
}
class Ji {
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
    let r = _t.nextNode(), o = 0, c = 0, h = i[0];
    for (; h !== void 0; ) {
      if (o === h.index) {
        let A;
        h.type === 2 ? A = new Ot(r, r.nextSibling, this, t) : h.type === 1 ? A = new h.ctor(r, h.name, h.strings, this, t) : h.type === 6 && (A = new is(r, this, t)), this._$AV.push(A), h = i[++c];
      }
      o !== (h == null ? void 0 : h.index) && (r = _t.nextNode(), o++);
    }
    return _t.currentNode = vt, s;
  }
  p(t) {
    let e = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(t, i, e), e += i.strings.length - 2) : i._$AI(t[e])), e++;
  }
}
class Ot {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, e, i, s) {
    this.type = 2, this._$AH = g, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = i, this.options = s, this._$Cv = (s == null ? void 0 : s.isConnected) ?? !0;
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
    t = At(this, t, e), Tt(t) ? t === g || t == null || t === "" ? (this._$AH !== g && this._$AR(), this._$AH = g) : t !== this._$AH && t !== ft && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Zi(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== g && Tt(this._$AH) ? this._$AA.nextSibling.data = t : this.T(vt.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var r;
    const { values: e, _$litType$: i } = t, s = typeof i == "number" ? this._$AC(t) : (i.el === void 0 && (i.el = Lt.createElement(bi(i.h, i.h[0]), this.options)), i);
    if (((r = this._$AH) == null ? void 0 : r._$AD) === s) this._$AH.p(e);
    else {
      const o = new Ji(s, this), c = o.u(this.options);
      o.p(e), this.T(c), this._$AH = o;
    }
  }
  _$AC(t) {
    let e = ti.get(t.strings);
    return e === void 0 && ti.set(t.strings, e = new Lt(t)), e;
  }
  k(t) {
    Be(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let i, s = 0;
    for (const r of t) s === e.length ? e.push(i = new Ot(this.O(Bt()), this.O(Bt()), this, this.options)) : i = e[s], i._$AI(r), s++;
    s < e.length && (this._$AR(i && i._$AB.nextSibling, s), e.length = s);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, e); t !== this._$AB; ) {
      const s = Ve(t).nextSibling;
      Ve(t).remove(), t = s;
    }
  }
  setConnected(t) {
    var e;
    this._$AM === void 0 && (this._$Cv = t, (e = this._$AP) == null || e.call(this, t));
  }
}
class ne {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, i, s, r) {
    this.type = 1, this._$AH = g, this._$AN = void 0, this.element = t, this.name = e, this._$AM = s, this.options = r, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = g;
  }
  _$AI(t, e = this, i, s) {
    const r = this.strings;
    let o = !1;
    if (r === void 0) t = At(this, t, e, 0), o = !Tt(t) || t !== this._$AH && t !== ft, o && (this._$AH = t);
    else {
      const c = t;
      let h, A;
      for (t = r[0], h = 0; h < r.length - 1; h++) A = At(this, c[i + h], e, h), A === ft && (A = this._$AH[h]), o || (o = !Tt(A) || A !== this._$AH[h]), A === g ? t = g : t !== g && (t += (A ?? "") + r[h + 1]), this._$AH[h] = A;
    }
    o && !s && this.j(t);
  }
  j(t) {
    t === g ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class Xi extends ne {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === g ? void 0 : t;
  }
}
class ts extends ne {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== g);
  }
}
class es extends ne {
  constructor(t, e, i, s, r) {
    super(t, e, i, s, r), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = At(this, t, e, 0) ?? g) === ft) return;
    const i = this._$AH, s = t === g && i !== g || t.capture !== i.capture || t.once !== i.once || t.passive !== i.passive, r = t !== g && (i === g || s);
    s && this.element.removeEventListener(this.name, this, i), r && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var e;
    typeof this._$AH == "function" ? this._$AH.call(((e = this.options) == null ? void 0 : e.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class is {
  constructor(t, e, i) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    At(this, t);
  }
}
const le = zt.litHtmlPolyfillSupport;
le == null || le(Lt, Ot), (zt.litHtmlVersions ?? (zt.litHtmlVersions = [])).push("3.3.3");
const ss = (a, t, e) => {
  const i = (e == null ? void 0 : e.renderBefore) ?? t;
  let s = i._$litPart$;
  if (s === void 0) {
    const r = (e == null ? void 0 : e.renderBefore) ?? null;
    i._$litPart$ = s = new Ot(t.insertBefore(Bt(), r), r, void 0, e ?? {});
  }
  return s._$AI(a), s;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const bt = globalThis;
let Q = class extends kt {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = ss(e, this.renderRoot, this.renderOptions);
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
    return ft;
  }
};
var pi;
Q._$litElement$ = !0, Q.finalized = !0, (pi = bt.litElementHydrateSupport) == null || pi.call(bt, { LitElement: Q });
const ce = bt.litElementPolyfillSupport;
ce == null || ce({ LitElement: Q });
(bt.litElementVersions ?? (bt.litElementVersions = [])).push("4.2.2");
const ei = "nachschub";
class yt extends Error {
  constructor() {
    super("not connected"), this.name = "NotConnectedError";
  }
}
class ii {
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
    return this.hass.callService(ei, t, e);
  }
  async callResponse(t, e) {
    if (!this.connected) throw new yt();
    return (await this.hass.callWS({
      type: "call_service",
      domain: ei,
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
class ns {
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
async function vi(a, t = 256, e = 0.8) {
  const i = await createImageBitmap(a), s = Math.min(1, t / Math.max(i.width, i.height)), r = document.createElement("canvas");
  return r.width = Math.round(i.width * s), r.height = Math.round(i.height * s), r.getContext("2d").drawImage(i, 0, 0, r.width, r.height), r.toDataURL("image/jpeg", e);
}
const Pe = class Pe extends Q {
  constructor() {
    super(), this._config = {}, this.photos = new ns(), this._subscribing = !1, this._wasConnected = !1, this._error = "", this._connected = !0;
    for (const t of ["keydown", "keyup", "keypress"])
      this.addEventListener(t, (e) => {
        const i = e.composedPath()[0];
        i && (i.tagName === "INPUT" || i.tagName === "TEXTAREA") && e.stopPropagation();
      });
  }
  setConfig(t) {
    this._config = t ?? {}, this.api && (this.api = new ii(this.api.hass, this._config.geraet, this._config.person), this._unsub && this._subscribe());
  }
  getCardSize() {
    return 6;
  }
  set hass(t) {
    this.api ? this.api.hass = t : this.api = new ii(t, this._config.geraet, this._config.person);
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
Pe.properties = {
  _snap: { state: !0 },
  _error: { state: !0 },
  _connected: { state: !0 }
};
let st = Pe;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const xi = { ATTRIBUTE: 1, CHILD: 2 }, Te = (a) => (...t) => ({ _$litDirective$: a, values: t });
let wi = class {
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
class Ut extends wi {
  constructor(t) {
    if (super(t), this.it = g, t.type !== xi.CHILD) throw Error(this.constructor.directiveName + "() can only be used in child bindings");
  }
  render(t) {
    if (t === g || t == null) return this._t = void 0, this.it = t;
    if (t === ft) return t;
    if (typeof t != "string") throw Error(this.constructor.directiveName + "() called with a non-string value");
    if (t === this.it) return this._t;
    this.it = t;
    const e = [t];
    return e.raw = e, this._t = { _$litType$: this.constructor.resultType, strings: e, values: [] };
  }
}
Ut.directiveName = "unsafeHTML", Ut.resultType = 1;
const as = Te(Ut);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
let ue = class extends Ut {
};
ue.directiveName = "unsafeSVG", ue.resultType = 2;
const rs = Te(ue), Le = {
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
}, Et = "nachschub:", os = {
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
}, jt = "📦";
function X(a) {
  const t = a ?? "";
  if (!t.startsWith(Et)) return t;
  const e = Le[t.slice(Et.length)];
  return e ? l`<svg viewBox="0 0 64 64" width="1em" height="1em" style="display:inline-block;vertical-align:-0.12em" aria-hidden="true">${rs(e)}</svg>` : jt;
}
const ls = [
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
], cs = (a) => a.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
function ds(...a) {
  const t = cs(a.filter(Boolean).join(" "));
  if (!t.trim()) return null;
  const e = ls.find(([i]) => i.test(t));
  return e ? Et + e[1] : null;
}
const hs = {
  count_of: "{n} von {m}",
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
  scan_buy: "Beim Einkauf scannen: Artikel in den Korb",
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
}, si = {
  count_of: "{n} of {m}",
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
  scan_buy: "Scan while shopping: into the basket",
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
  let s = (t.startsWith("de") ? hs : si)[a] ?? si[a] ?? a;
  for (const [r, o] of Object.entries(e)) s = s.replace(`{${r}}`, String(o));
  return s;
}
const ps = 864e5, Wt = (a) => `${a.getFullYear()}-${String(a.getMonth() + 1).padStart(2, "0")}-${String(a.getDate()).padStart(2, "0")}`;
function De(a) {
  const [t, e, i] = a.split("-").map(Number);
  return new Date(t, e - 1, i);
}
function fe(a, t) {
  return new Date(a.getFullYear(), a.getMonth(), a.getDate() + t);
}
function ut(a, t = /* @__PURE__ */ new Date()) {
  const e = new Date(t.getFullYear(), t.getMonth(), t.getDate());
  return Math.round((De(a).getTime() - e.getTime()) / ps);
}
function Oe(a, t, e = /* @__PURE__ */ new Date()) {
  if (!a) return;
  const i = ut(a, e);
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
const V = (a) => a.nachkauf !== !1, Ne = (a) => V(a) && a.bestand <= a.schwelle, ni = (a) => Math.max(0, Math.min(1, a.bestand / Math.max(1, a.soll))), us = (a) => a.filter((t) => t.status === "aktiv");
function Ht(a) {
  return [
    ...new Set(a.map((t) => t.gruppe).filter((t) => !!t))
  ].sort((t, e) => t.localeCompare(e));
}
function Dt(a) {
  if (!/^\d+$/.test(a) || ![8, 12, 13, 14].includes(a.length)) return !1;
  const t = [...a].map(Number), e = t.pop();
  return (10 - t.reverse().reduce((s, r, o) => s + r * (o % 2 === 0 ? 3 : 1), 0) % 10) % 10 === e;
}
const ht = (a) => a.einheit ? ` ${a.einheit}` : "", ki = ["Bund", "Netz", "Laib", "Portion", "Glas", "Beutel", "Dose", "Flasche", "Packung", "Kopf", "Schale"];
function Kt(a) {
  const t = a.trim().replace(/\s+/g, " ");
  let e = /^(\d{1,3})(?:\s*[x×*]\s*|\s+)(\S.*)$/i.exec(t);
  return e && !/^\d/.test(e[2]) ? { menge: Math.max(1, Number(e[1])), text: e[2].trim() } : (e = /^(.*\S)\s*[x×*]\s*(\d{1,3})$/i.exec(t), e ? { menge: Math.max(1, Number(e[2])), text: e[1].trim() } : { menge: 1, text: t });
}
function fs(a) {
  return a && a.__esModule && Object.prototype.hasOwnProperty.call(a, "default") ? a.default : a;
}
var yi = { exports: {} };
(function(a, t) {
  var e = function() {
    var i = function(B, T) {
      var w = 236, M = 17, f = B, y = r[T], p = null, d = 0, $ = null, x = [], k = {}, I = function(m, _) {
        d = f * 4 + 17, p = function(u) {
          for (var b = new Array(u), v = 0; v < u; v += 1) {
            b[v] = new Array(u);
            for (var C = 0; C < u; C += 1)
              b[v][C] = null;
          }
          return b;
        }(d), P(0, 0), P(d - 7, 0), P(0, d - 7), G(), H(), nt(m, _), f >= 7 && it(m), $ == null && ($ = Ii(f, y, x)), at($, _);
      }, P = function(m, _) {
        for (var u = -1; u <= 7; u += 1)
          if (!(m + u <= -1 || d <= m + u))
            for (var b = -1; b <= 7; b += 1)
              _ + b <= -1 || d <= _ + b || (0 <= u && u <= 6 && (b == 0 || b == 6) || 0 <= b && b <= 6 && (u == 0 || u == 6) || 2 <= u && u <= 4 && 2 <= b && b <= 4 ? p[m + u][_ + b] = !0 : p[m + u][_ + b] = !1);
      }, z = function() {
        for (var m = 0, _ = 0, u = 0; u < 8; u += 1) {
          I(!0, u);
          var b = c.getLostPoint(k);
          (u == 0 || m > b) && (m = b, _ = u);
        }
        return _;
      }, H = function() {
        for (var m = 8; m < d - 8; m += 1)
          p[m][6] == null && (p[m][6] = m % 2 == 0);
        for (var _ = 8; _ < d - 8; _ += 1)
          p[6][_] == null && (p[6][_] = _ % 2 == 0);
      }, G = function() {
        for (var m = c.getPatternPosition(f), _ = 0; _ < m.length; _ += 1)
          for (var u = 0; u < m.length; u += 1) {
            var b = m[_], v = m[u];
            if (p[b][v] == null)
              for (var C = -2; C <= 2; C += 1)
                for (var O = -2; O <= 2; O += 1)
                  C == -2 || C == 2 || O == -2 || O == 2 || C == 0 && O == 0 ? p[b + C][v + O] = !0 : p[b + C][v + O] = !1;
          }
      }, it = function(m) {
        for (var _ = c.getBCHTypeNumber(f), u = 0; u < 18; u += 1) {
          var b = !m && (_ >> u & 1) == 1;
          p[Math.floor(u / 3)][u % 3 + d - 8 - 3] = b;
        }
        for (var u = 0; u < 18; u += 1) {
          var b = !m && (_ >> u & 1) == 1;
          p[u % 3 + d - 8 - 3][Math.floor(u / 3)] = b;
        }
      }, nt = function(m, _) {
        for (var u = y << 3 | _, b = c.getBCHTypeInfo(u), v = 0; v < 15; v += 1) {
          var C = !m && (b >> v & 1) == 1;
          v < 6 ? p[v][8] = C : v < 8 ? p[v + 1][8] = C : p[d - 15 + v][8] = C;
        }
        for (var v = 0; v < 15; v += 1) {
          var C = !m && (b >> v & 1) == 1;
          v < 8 ? p[8][d - v - 1] = C : v < 9 ? p[8][15 - v - 1 + 1] = C : p[8][15 - v - 1] = C;
        }
        p[d - 8][8] = !m;
      }, at = function(m, _) {
        for (var u = -1, b = d - 1, v = 7, C = 0, O = c.getMaskFunction(_), L = d - 1; L > 0; L -= 2)
          for (L == 6 && (L -= 1); ; ) {
            for (var F = 0; F < 2; F += 1)
              if (p[b][L - F] == null) {
                var U = !1;
                C < m.length && (U = (m[C] >>> v & 1) == 1);
                var N = O(b, L - F);
                N && (U = !U), p[b][L - F] = U, v -= 1, v == -1 && (C += 1, v = 7);
              }
            if (b += u, b < 0 || d <= b) {
              b -= u, u = -u;
              break;
            }
          }
      }, xt = function(m, _) {
        for (var u = 0, b = 0, v = 0, C = new Array(_.length), O = new Array(_.length), L = 0; L < _.length; L += 1) {
          var F = _[L].dataCount, U = _[L].totalCount - F;
          b = Math.max(b, F), v = Math.max(v, U), C[L] = new Array(F);
          for (var N = 0; N < C[L].length; N += 1)
            C[L][N] = 255 & m.getBuffer()[N + u];
          u += F;
          var Y = c.getErrorCorrectPolynomial(U), J = A(C[L], Y.getLength() - 1), Fe = J.mod(Y);
          O[L] = new Array(Y.getLength() - 1);
          for (var N = 0; N < O[L].length; N += 1) {
            var qe = N + Fe.getLength() - O[L].length;
            O[L][N] = qe >= 0 ? Fe.getAt(qe) : 0;
          }
        }
        for (var Ue = 0, N = 0; N < _.length; N += 1)
          Ue += _[N].totalCount;
        for (var ae = new Array(Ue), It = 0, N = 0; N < b; N += 1)
          for (var L = 0; L < _.length; L += 1)
            N < C[L].length && (ae[It] = C[L][N], It += 1);
        for (var N = 0; N < v; N += 1)
          for (var L = 0; L < _.length; L += 1)
            N < O[L].length && (ae[It] = O[L][N], It += 1);
        return ae;
      }, Ii = function(m, _, u) {
        for (var b = E.getRSBlocks(m, _), v = S(), C = 0; C < u.length; C += 1) {
          var O = u[C];
          v.put(O.getMode(), 4), v.put(O.getLength(), c.getLengthInBits(O.getMode(), m)), O.write(v);
        }
        for (var L = 0, C = 0; C < b.length; C += 1)
          L += b[C].dataCount;
        if (v.getLengthInBits() > L * 8)
          throw "code length overflow. (" + v.getLengthInBits() + ">" + L * 8 + ")";
        for (v.getLengthInBits() + 4 <= L * 8 && v.put(0, 4); v.getLengthInBits() % 8 != 0; )
          v.putBit(!1);
        for (; !(v.getLengthInBits() >= L * 8 || (v.put(w, 8), v.getLengthInBits() >= L * 8)); )
          v.put(M, 8);
        return xt(v, b);
      };
      k.addData = function(m, _) {
        _ = _ || "Byte";
        var u = null;
        switch (_) {
          case "Numeric":
            u = D(m);
            break;
          case "Alphanumeric":
            u = R(m);
            break;
          case "Byte":
            u = q(m);
            break;
          case "Kanji":
            u = tt(m);
            break;
          default:
            throw "mode:" + _;
        }
        x.push(u), $ = null;
      }, k.isDark = function(m, _) {
        if (m < 0 || d <= m || _ < 0 || d <= _)
          throw m + "," + _;
        return p[m][_];
      }, k.getModuleCount = function() {
        return d;
      }, k.make = function() {
        if (f < 1) {
          for (var m = 1; m < 40; m++) {
            for (var _ = E.getRSBlocks(m, y), u = S(), b = 0; b < x.length; b++) {
              var v = x[b];
              u.put(v.getMode(), 4), u.put(v.getLength(), c.getLengthInBits(v.getMode(), m)), v.write(u);
            }
            for (var C = 0, b = 0; b < _.length; b++)
              C += _[b].dataCount;
            if (u.getLengthInBits() <= C * 8)
              break;
          }
          f = m;
        }
        I(!1, z());
      }, k.createTableTag = function(m, _) {
        m = m || 2, _ = typeof _ > "u" ? m * 4 : _;
        var u = "";
        u += '<table style="', u += " border-width: 0px; border-style: none;", u += " border-collapse: collapse;", u += " padding: 0px; margin: " + _ + "px;", u += '">', u += "<tbody>";
        for (var b = 0; b < k.getModuleCount(); b += 1) {
          u += "<tr>";
          for (var v = 0; v < k.getModuleCount(); v += 1)
            u += '<td style="', u += " border-width: 0px; border-style: none;", u += " border-collapse: collapse;", u += " padding: 0px; margin: 0px;", u += " width: " + m + "px;", u += " height: " + m + "px;", u += " background-color: ", u += k.isDark(b, v) ? "#000000" : "#ffffff", u += ";", u += '"/>';
          u += "</tr>";
        }
        return u += "</tbody>", u += "</table>", u;
      }, k.createSvgTag = function(m, _, u, b) {
        var v = {};
        typeof arguments[0] == "object" && (v = arguments[0], m = v.cellSize, _ = v.margin, u = v.alt, b = v.title), m = m || 2, _ = typeof _ > "u" ? m * 4 : _, u = typeof u == "string" ? { text: u } : u || {}, u.text = u.text || null, u.id = u.text ? u.id || "qrcode-description" : null, b = typeof b == "string" ? { text: b } : b || {}, b.text = b.text || null, b.id = b.text ? b.id || "qrcode-title" : null;
        var C = k.getModuleCount() * m + _ * 2, O, L, F, U, N = "", Y;
        for (Y = "l" + m + ",0 0," + m + " -" + m + ",0 0,-" + m + "z ", N += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"', N += v.scalable ? "" : ' width="' + C + 'px" height="' + C + 'px"', N += ' viewBox="0 0 ' + C + " " + C + '" ', N += ' preserveAspectRatio="xMinYMin meet"', N += b.text || u.text ? ' role="img" aria-labelledby="' + wt([b.id, u.id].join(" ").trim()) + '"' : "", N += ">", N += b.text ? '<title id="' + wt(b.id) + '">' + wt(b.text) + "</title>" : "", N += u.text ? '<description id="' + wt(u.id) + '">' + wt(u.text) + "</description>" : "", N += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>', N += '<path d="', F = 0; F < k.getModuleCount(); F += 1)
          for (U = F * m + _, O = 0; O < k.getModuleCount(); O += 1)
            k.isDark(F, O) && (L = O * m + _, N += "M" + L + "," + U + Y);
        return N += '" stroke="transparent" fill="black"/>', N += "</svg>", N;
      }, k.createDataURL = function(m, _) {
        m = m || 2, _ = typeof _ > "u" ? m * 4 : _;
        var u = k.getModuleCount() * m + _ * 2, b = _, v = u - _;
        return Nt(u, u, function(C, O) {
          if (b <= C && C < v && b <= O && O < v) {
            var L = Math.floor((C - b) / m), F = Math.floor((O - b) / m);
            return k.isDark(F, L) ? 0 : 1;
          } else
            return 1;
        });
      }, k.createImgTag = function(m, _, u) {
        m = m || 2, _ = typeof _ > "u" ? m * 4 : _;
        var b = k.getModuleCount() * m + _ * 2, v = "";
        return v += "<img", v += ' src="', v += k.createDataURL(m, _), v += '"', v += ' width="', v += b, v += '"', v += ' height="', v += b, v += '"', u && (v += ' alt="', v += wt(u), v += '"'), v += "/>", v;
      };
      var wt = function(m) {
        for (var _ = "", u = 0; u < m.length; u += 1) {
          var b = m.charAt(u);
          switch (b) {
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
              _ += b;
              break;
          }
        }
        return _;
      }, Pi = function(m) {
        var _ = 1;
        m = typeof m > "u" ? _ * 2 : m;
        var u = k.getModuleCount() * _ + m * 2, b = m, v = u - m, C, O, L, F, U, N = {
          "██": "█",
          "█ ": "▀",
          " █": "▄",
          "  ": " "
        }, Y = {
          "██": "▀",
          "█ ": "▀",
          " █": " ",
          "  ": " "
        }, J = "";
        for (C = 0; C < u; C += 2) {
          for (L = Math.floor((C - b) / _), F = Math.floor((C + 1 - b) / _), O = 0; O < u; O += 1)
            U = "█", b <= O && O < v && b <= C && C < v && k.isDark(L, Math.floor((O - b) / _)) && (U = " "), b <= O && O < v && b <= C + 1 && C + 1 < v && k.isDark(F, Math.floor((O - b) / _)) ? U += " " : U += "█", J += m < 1 && C + 1 >= v ? Y[U] : N[U];
          J += `
`;
        }
        return u % 2 && m > 0 ? J.substring(0, J.length - u - 1) + Array(u + 1).join("▀") : J.substring(0, J.length - 1);
      };
      return k.createASCII = function(m, _) {
        if (m = m || 1, m < 2)
          return Pi(_);
        m -= 1, _ = typeof _ > "u" ? m * 2 : _;
        var u = k.getModuleCount() * m + _ * 2, b = _, v = u - _, C, O, L, F, U = Array(m + 1).join("██"), N = Array(m + 1).join("  "), Y = "", J = "";
        for (C = 0; C < u; C += 1) {
          for (L = Math.floor((C - b) / m), J = "", O = 0; O < u; O += 1)
            F = 1, b <= O && O < v && b <= C && C < v && k.isDark(L, Math.floor((O - b) / m)) && (F = 0), J += F ? U : N;
          for (L = 0; L < m; L += 1)
            Y += J + `
`;
        }
        return Y.substring(0, Y.length - 1);
      }, k.renderTo2dContext = function(m, _) {
        _ = _ || 2;
        for (var u = k.getModuleCount(), b = 0; b < u; b++)
          for (var v = 0; v < u; v++)
            m.fillStyle = k.isDark(b, v) ? "black" : "white", m.fillRect(b * _, v * _, _, _);
      }, k;
    };
    i.stringToBytesFuncs = {
      default: function(B) {
        for (var T = [], w = 0; w < B.length; w += 1) {
          var M = B.charCodeAt(w);
          T.push(M & 255);
        }
        return T;
      }
    }, i.stringToBytes = i.stringToBytesFuncs.default, i.createStringToBytes = function(B, T) {
      var w = function() {
        for (var f = et(B), y = function() {
          var H = f.read();
          if (H == -1) throw "eof";
          return H;
        }, p = 0, d = {}; ; ) {
          var $ = f.read();
          if ($ == -1) break;
          var x = y(), k = y(), I = y(), P = String.fromCharCode($ << 8 | x), z = k << 8 | I;
          d[P] = z, p += 1;
        }
        if (p != T)
          throw p + " != " + T;
        return d;
      }(), M = 63;
      return function(f) {
        for (var y = [], p = 0; p < f.length; p += 1) {
          var d = f.charCodeAt(p);
          if (d < 128)
            y.push(d);
          else {
            var $ = w[f.charAt(p)];
            typeof $ == "number" ? ($ & 255) == $ ? y.push($) : (y.push($ >>> 8), y.push($ & 255)) : y.push(M);
          }
        }
        return y;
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
    }, c = function() {
      var B = [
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
      ], T = 1335, w = 7973, M = 21522, f = {}, y = function(p) {
        for (var d = 0; p != 0; )
          d += 1, p >>>= 1;
        return d;
      };
      return f.getBCHTypeInfo = function(p) {
        for (var d = p << 10; y(d) - y(T) >= 0; )
          d ^= T << y(d) - y(T);
        return (p << 10 | d) ^ M;
      }, f.getBCHTypeNumber = function(p) {
        for (var d = p << 12; y(d) - y(w) >= 0; )
          d ^= w << y(d) - y(w);
        return p << 12 | d;
      }, f.getPatternPosition = function(p) {
        return B[p - 1];
      }, f.getMaskFunction = function(p) {
        switch (p) {
          case o.PATTERN000:
            return function(d, $) {
              return (d + $) % 2 == 0;
            };
          case o.PATTERN001:
            return function(d, $) {
              return d % 2 == 0;
            };
          case o.PATTERN010:
            return function(d, $) {
              return $ % 3 == 0;
            };
          case o.PATTERN011:
            return function(d, $) {
              return (d + $) % 3 == 0;
            };
          case o.PATTERN100:
            return function(d, $) {
              return (Math.floor(d / 2) + Math.floor($ / 3)) % 2 == 0;
            };
          case o.PATTERN101:
            return function(d, $) {
              return d * $ % 2 + d * $ % 3 == 0;
            };
          case o.PATTERN110:
            return function(d, $) {
              return (d * $ % 2 + d * $ % 3) % 2 == 0;
            };
          case o.PATTERN111:
            return function(d, $) {
              return (d * $ % 3 + (d + $) % 2) % 2 == 0;
            };
          default:
            throw "bad maskPattern:" + p;
        }
      }, f.getErrorCorrectPolynomial = function(p) {
        for (var d = A([1], 0), $ = 0; $ < p; $ += 1)
          d = d.multiply(A([1, h.gexp($)], 0));
        return d;
      }, f.getLengthInBits = function(p, d) {
        if (1 <= d && d < 10)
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
        else if (d < 27)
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
        else if (d < 41)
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
          throw "type:" + d;
      }, f.getLostPoint = function(p) {
        for (var d = p.getModuleCount(), $ = 0, x = 0; x < d; x += 1)
          for (var k = 0; k < d; k += 1) {
            for (var I = 0, P = p.isDark(x, k), z = -1; z <= 1; z += 1)
              if (!(x + z < 0 || d <= x + z))
                for (var H = -1; H <= 1; H += 1)
                  k + H < 0 || d <= k + H || z == 0 && H == 0 || P == p.isDark(x + z, k + H) && (I += 1);
            I > 5 && ($ += 3 + I - 5);
          }
        for (var x = 0; x < d - 1; x += 1)
          for (var k = 0; k < d - 1; k += 1) {
            var G = 0;
            p.isDark(x, k) && (G += 1), p.isDark(x + 1, k) && (G += 1), p.isDark(x, k + 1) && (G += 1), p.isDark(x + 1, k + 1) && (G += 1), (G == 0 || G == 4) && ($ += 3);
          }
        for (var x = 0; x < d; x += 1)
          for (var k = 0; k < d - 6; k += 1)
            p.isDark(x, k) && !p.isDark(x, k + 1) && p.isDark(x, k + 2) && p.isDark(x, k + 3) && p.isDark(x, k + 4) && !p.isDark(x, k + 5) && p.isDark(x, k + 6) && ($ += 40);
        for (var k = 0; k < d; k += 1)
          for (var x = 0; x < d - 6; x += 1)
            p.isDark(x, k) && !p.isDark(x + 1, k) && p.isDark(x + 2, k) && p.isDark(x + 3, k) && p.isDark(x + 4, k) && !p.isDark(x + 5, k) && p.isDark(x + 6, k) && ($ += 40);
        for (var it = 0, k = 0; k < d; k += 1)
          for (var x = 0; x < d; x += 1)
            p.isDark(x, k) && (it += 1);
        var nt = Math.abs(100 * it / d / d - 50) / 5;
        return $ += nt * 10, $;
      }, f;
    }(), h = function() {
      for (var B = new Array(256), T = new Array(256), w = 0; w < 8; w += 1)
        B[w] = 1 << w;
      for (var w = 8; w < 256; w += 1)
        B[w] = B[w - 4] ^ B[w - 5] ^ B[w - 6] ^ B[w - 8];
      for (var w = 0; w < 255; w += 1)
        T[B[w]] = w;
      var M = {};
      return M.glog = function(f) {
        if (f < 1)
          throw "glog(" + f + ")";
        return T[f];
      }, M.gexp = function(f) {
        for (; f < 0; )
          f += 255;
        for (; f >= 256; )
          f -= 255;
        return B[f];
      }, M;
    }();
    function A(B, T) {
      if (typeof B.length > "u")
        throw B.length + "/" + T;
      var w = function() {
        for (var f = 0; f < B.length && B[f] == 0; )
          f += 1;
        for (var y = new Array(B.length - f + T), p = 0; p < B.length - f; p += 1)
          y[p] = B[p + f];
        return y;
      }(), M = {};
      return M.getAt = function(f) {
        return w[f];
      }, M.getLength = function() {
        return w.length;
      }, M.multiply = function(f) {
        for (var y = new Array(M.getLength() + f.getLength() - 1), p = 0; p < M.getLength(); p += 1)
          for (var d = 0; d < f.getLength(); d += 1)
            y[p + d] ^= h.gexp(h.glog(M.getAt(p)) + h.glog(f.getAt(d)));
        return A(y, 0);
      }, M.mod = function(f) {
        if (M.getLength() - f.getLength() < 0)
          return M;
        for (var y = h.glog(M.getAt(0)) - h.glog(f.getAt(0)), p = new Array(M.getLength()), d = 0; d < M.getLength(); d += 1)
          p[d] = M.getAt(d);
        for (var d = 0; d < f.getLength(); d += 1)
          p[d] ^= h.gexp(h.glog(f.getAt(d)) + y);
        return A(p, 0).mod(f);
      }, M;
    }
    var E = function() {
      var B = [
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
      ], T = function(f, y) {
        var p = {};
        return p.totalCount = f, p.dataCount = y, p;
      }, w = {}, M = function(f, y) {
        switch (y) {
          case r.L:
            return B[(f - 1) * 4 + 0];
          case r.M:
            return B[(f - 1) * 4 + 1];
          case r.Q:
            return B[(f - 1) * 4 + 2];
          case r.H:
            return B[(f - 1) * 4 + 3];
          default:
            return;
        }
      };
      return w.getRSBlocks = function(f, y) {
        var p = M(f, y);
        if (typeof p > "u")
          throw "bad rs block @ typeNumber:" + f + "/errorCorrectionLevel:" + y;
        for (var d = p.length / 3, $ = [], x = 0; x < d; x += 1)
          for (var k = p[x * 3 + 0], I = p[x * 3 + 1], P = p[x * 3 + 2], z = 0; z < k; z += 1)
            $.push(T(I, P));
        return $;
      }, w;
    }(), S = function() {
      var B = [], T = 0, w = {};
      return w.getBuffer = function() {
        return B;
      }, w.getAt = function(M) {
        var f = Math.floor(M / 8);
        return (B[f] >>> 7 - M % 8 & 1) == 1;
      }, w.put = function(M, f) {
        for (var y = 0; y < f; y += 1)
          w.putBit((M >>> f - y - 1 & 1) == 1);
      }, w.getLengthInBits = function() {
        return T;
      }, w.putBit = function(M) {
        var f = Math.floor(T / 8);
        B.length <= f && B.push(0), M && (B[f] |= 128 >>> T % 8), T += 1;
      }, w;
    }, D = function(B) {
      var T = s.MODE_NUMBER, w = B, M = {};
      M.getMode = function() {
        return T;
      }, M.getLength = function(p) {
        return w.length;
      }, M.write = function(p) {
        for (var d = w, $ = 0; $ + 2 < d.length; )
          p.put(f(d.substring($, $ + 3)), 10), $ += 3;
        $ < d.length && (d.length - $ == 1 ? p.put(f(d.substring($, $ + 1)), 4) : d.length - $ == 2 && p.put(f(d.substring($, $ + 2)), 7));
      };
      var f = function(p) {
        for (var d = 0, $ = 0; $ < p.length; $ += 1)
          d = d * 10 + y(p.charAt($));
        return d;
      }, y = function(p) {
        if ("0" <= p && p <= "9")
          return p.charCodeAt(0) - 48;
        throw "illegal char :" + p;
      };
      return M;
    }, R = function(B) {
      var T = s.MODE_ALPHA_NUM, w = B, M = {};
      M.getMode = function() {
        return T;
      }, M.getLength = function(y) {
        return w.length;
      }, M.write = function(y) {
        for (var p = w, d = 0; d + 1 < p.length; )
          y.put(
            f(p.charAt(d)) * 45 + f(p.charAt(d + 1)),
            11
          ), d += 2;
        d < p.length && y.put(f(p.charAt(d)), 6);
      };
      var f = function(y) {
        if ("0" <= y && y <= "9")
          return y.charCodeAt(0) - 48;
        if ("A" <= y && y <= "Z")
          return y.charCodeAt(0) - 65 + 10;
        switch (y) {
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
            throw "illegal char :" + y;
        }
      };
      return M;
    }, q = function(B) {
      var T = s.MODE_8BIT_BYTE, w = i.stringToBytes(B), M = {};
      return M.getMode = function() {
        return T;
      }, M.getLength = function(f) {
        return w.length;
      }, M.write = function(f) {
        for (var y = 0; y < w.length; y += 1)
          f.put(w[y], 8);
      }, M;
    }, tt = function(B) {
      var T = s.MODE_KANJI, w = i.stringToBytesFuncs.SJIS;
      if (!w)
        throw "sjis not supported.";
      (function(y, p) {
        var d = w(y);
        if (d.length != 2 || (d[0] << 8 | d[1]) != p)
          throw "sjis not supported.";
      })("友", 38726);
      var M = w(B), f = {};
      return f.getMode = function() {
        return T;
      }, f.getLength = function(y) {
        return ~~(M.length / 2);
      }, f.write = function(y) {
        for (var p = M, d = 0; d + 1 < p.length; ) {
          var $ = (255 & p[d]) << 8 | 255 & p[d + 1];
          if (33088 <= $ && $ <= 40956)
            $ -= 33088;
          else if (57408 <= $ && $ <= 60351)
            $ -= 49472;
          else
            throw "illegal char at " + (d + 1) + "/" + $;
          $ = ($ >>> 8 & 255) * 192 + ($ & 255), y.put($, 13), d += 2;
        }
        if (d < p.length)
          throw "illegal char at " + (d + 1);
      }, f;
    }, K = function() {
      var B = [], T = {};
      return T.writeByte = function(w) {
        B.push(w & 255);
      }, T.writeShort = function(w) {
        T.writeByte(w), T.writeByte(w >>> 8);
      }, T.writeBytes = function(w, M, f) {
        M = M || 0, f = f || w.length;
        for (var y = 0; y < f; y += 1)
          T.writeByte(w[y + M]);
      }, T.writeString = function(w) {
        for (var M = 0; M < w.length; M += 1)
          T.writeByte(w.charCodeAt(M));
      }, T.toByteArray = function() {
        return B;
      }, T.toString = function() {
        var w = "";
        w += "[";
        for (var M = 0; M < B.length; M += 1)
          M > 0 && (w += ","), w += B[M];
        return w += "]", w;
      }, T;
    }, W = function() {
      var B = 0, T = 0, w = 0, M = "", f = {}, y = function(d) {
        M += String.fromCharCode(p(d & 63));
      }, p = function(d) {
        if (!(d < 0)) {
          if (d < 26)
            return 65 + d;
          if (d < 52)
            return 97 + (d - 26);
          if (d < 62)
            return 48 + (d - 52);
          if (d == 62)
            return 43;
          if (d == 63)
            return 47;
        }
        throw "n:" + d;
      };
      return f.writeByte = function(d) {
        for (B = B << 8 | d & 255, T += 8, w += 1; T >= 6; )
          y(B >>> T - 6), T -= 6;
      }, f.flush = function() {
        if (T > 0 && (y(B << 6 - T), B = 0, T = 0), w % 3 != 0)
          for (var d = 3 - w % 3, $ = 0; $ < d; $ += 1)
            M += "=";
      }, f.toString = function() {
        return M;
      }, f;
    }, et = function(B) {
      var T = B, w = 0, M = 0, f = 0, y = {};
      y.read = function() {
        for (; f < 8; ) {
          if (w >= T.length) {
            if (f == 0)
              return -1;
            throw "unexpected end of file./" + f;
          }
          var d = T.charAt(w);
          if (w += 1, d == "=")
            return f = 0, -1;
          if (d.match(/^\s$/))
            continue;
          M = M << 6 | p(d.charCodeAt(0)), f += 6;
        }
        var $ = M >>> f - 8 & 255;
        return f -= 8, $;
      };
      var p = function(d) {
        if (65 <= d && d <= 90)
          return d - 65;
        if (97 <= d && d <= 122)
          return d - 97 + 26;
        if (48 <= d && d <= 57)
          return d - 48 + 52;
        if (d == 43)
          return 62;
        if (d == 47)
          return 63;
        throw "c:" + d;
      };
      return y;
    }, gt = function(B, T) {
      var w = B, M = T, f = new Array(B * T), y = {};
      y.setPixel = function(x, k, I) {
        f[k * w + x] = I;
      }, y.write = function(x) {
        x.writeString("GIF87a"), x.writeShort(w), x.writeShort(M), x.writeByte(128), x.writeByte(0), x.writeByte(0), x.writeByte(0), x.writeByte(0), x.writeByte(0), x.writeByte(255), x.writeByte(255), x.writeByte(255), x.writeString(","), x.writeShort(0), x.writeShort(0), x.writeShort(w), x.writeShort(M), x.writeByte(0);
        var k = 2, I = d(k);
        x.writeByte(k);
        for (var P = 0; I.length - P > 255; )
          x.writeByte(255), x.writeBytes(I, P, 255), P += 255;
        x.writeByte(I.length - P), x.writeBytes(I, P, I.length - P), x.writeByte(0), x.writeString(";");
      };
      var p = function(x) {
        var k = x, I = 0, P = 0, z = {};
        return z.write = function(H, G) {
          if (H >>> G)
            throw "length over";
          for (; I + G >= 8; )
            k.writeByte(255 & (H << I | P)), G -= 8 - I, H >>>= 8 - I, P = 0, I = 0;
          P = H << I | P, I = I + G;
        }, z.flush = function() {
          I > 0 && k.writeByte(P);
        }, z;
      }, d = function(x) {
        for (var k = 1 << x, I = (1 << x) + 1, P = x + 1, z = $(), H = 0; H < k; H += 1)
          z.add(String.fromCharCode(H));
        z.add(String.fromCharCode(k)), z.add(String.fromCharCode(I));
        var G = K(), it = p(G);
        it.write(k, P);
        var nt = 0, at = String.fromCharCode(f[nt]);
        for (nt += 1; nt < f.length; ) {
          var xt = String.fromCharCode(f[nt]);
          nt += 1, z.contains(at + xt) ? at = at + xt : (it.write(z.indexOf(at), P), z.size() < 4095 && (z.size() == 1 << P && (P += 1), z.add(at + xt)), at = xt);
        }
        return it.write(z.indexOf(at), P), it.write(I, P), it.flush(), G.toByteArray();
      }, $ = function() {
        var x = {}, k = 0, I = {};
        return I.add = function(P) {
          if (I.contains(P))
            throw "dup key:" + P;
          x[P] = k, k += 1;
        }, I.size = function() {
          return k;
        }, I.indexOf = function(P) {
          return x[P];
        }, I.contains = function(P) {
          return typeof x[P] < "u";
        }, I;
      };
      return y;
    }, Nt = function(B, T, w) {
      for (var M = gt(B, T), f = 0; f < T; f += 1)
        for (var y = 0; y < B; y += 1)
          M.setPixel(y, f, w(y, f));
      var p = K();
      M.write(p);
      for (var d = W(), $ = p.toByteArray(), x = 0; x < $.length; x += 1)
        d.writeByte($[x]);
      return d.flush(), "data:image/gif;base64," + d;
    };
    return i;
  }();
  (function() {
    e.stringToBytesFuncs["UTF-8"] = function(i) {
      function s(r) {
        for (var o = [], c = 0; c < r.length; c++) {
          var h = r.charCodeAt(c);
          h < 128 ? o.push(h) : h < 2048 ? o.push(
            192 | h >> 6,
            128 | h & 63
          ) : h < 55296 || h >= 57344 ? o.push(
            224 | h >> 12,
            128 | h >> 6 & 63,
            128 | h & 63
          ) : (c++, h = 65536 + ((h & 1023) << 10 | r.charCodeAt(c) & 1023), o.push(
            240 | h >> 18,
            128 | h >> 12 & 63,
            128 | h >> 6 & 63,
            128 | h & 63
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
})(yi);
var gs = yi.exports;
const ms = /* @__PURE__ */ fs(gs), _s = "NSB:", bs = (a) => `${_s}${a}`;
function vs(a) {
  const t = /^NSB:([A-Za-z0-9_-]{1,64})$/.exec((a ?? "").trim());
  return t ? t[1] : null;
}
function xs(a, t) {
  const e = a.filter((i) => i.status !== "archiviert");
  return e.find((i) => i.id === t) ?? e.find((i) => (i.alte_ids ?? []).includes(t)) ?? a.find((i) => i.id === t);
}
function ws(a) {
  const t = ms(0, "M");
  return t.addData(a), t.make(), t.createSvgTag({ cellSize: 4, margin: 0, scalable: !0 });
}
const Ct = (a) => a.replace(/[&<>"']/g, (t) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[t]);
function ks(a) {
  const t = a ?? "";
  if (!t.startsWith(Et)) return Ct(t || jt);
  const e = Le[t.slice(Et.length)];
  return e ? `<svg viewBox="0 0 64 64" width="1em" height="1em">${e}</svg>` : jt;
}
const ge = 12;
function $i(a, t) {
  const e = [a.gruppe, a.einheit].filter(Boolean).map((s) => Ct(s)).join(" · "), i = t.datum ? `<div class="d">${Ct(n("label_date", t.lang, { d: (/* @__PURE__ */ new Date(t.datum + "T00:00:00")).toLocaleDateString(t.lang) }))}</div>` : "";
  return `<div class="lbl"><div class="qr">${ws(bs(a.id))}</div><div class="txt"><div class="sym">${ks(a.symbol)}</div><div class="nm">${Ct(a.name)}</div>` + (e ? `<div class="gr">${e}</div>` : "") + i + '<div class="hint">Nachschub</div></div></div>';
}
const Ai = `
.lbl{display:flex;gap:4mm;align-items:center;box-sizing:border-box;overflow:hidden;font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;color:#000;background:#fff}
.qr{flex:none}.qr svg{display:block;width:100%;height:100%}
.txt{min-width:0}.sym{line-height:1}.sym svg{display:inline-block;vertical-align:-.12em}
.nm{font-weight:800;line-height:1.15;overflow-wrap:anywhere}.gr,.d{color:#444}.hint{color:#999}
.a4 .lbl{height:42mm;padding:3mm;border:.2mm dashed #bbb;border-radius:3mm}.a4 .qr{width:32mm;height:32mm}
.a4 .sym{font-size:20pt}.a4 .nm{font-size:13pt;margin-top:1.5mm}.a4 .gr,.a4 .d{font-size:9pt;margin-top:1mm}.a4 .hint{font-size:7pt;margin-top:2mm}
.small .lbl{width:50mm;height:25mm;padding:2mm;gap:2mm}.small .qr{width:21mm;height:21mm}
.small .sym{display:none}.small .nm{font-size:9pt}.small .gr,.small .d{font-size:7pt;margin-top:.8mm}.small .hint{display:none}
`;
function ys(a, t) {
  const e = $i(a, t), i = Math.max(1, Math.min(t.format === "a4" ? ge : 50, Math.round(t.count))), s = t.format === "a4" ? "@page{size:A4;margin:12mm 10mm}.a4{display:grid;grid-template-columns:repeat(2,1fr);gap:3mm 4mm}" : "@page{size:50mm 25mm;margin:0}.small .lbl{break-after:page}";
  return `<!doctype html><html><head><meta charset="utf-8"><title>${Ct(a.name)}</title><style>html,body{margin:0;background:#fff}${Ai}${s}</style></head><body><div class="${t.format}">${e.repeat(i)}</div></body></html>`;
}
function $s(a) {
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
const rt = j`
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
const Ei = "important", As = " !" + Ei, ct = Te(class extends wi {
  constructor(a) {
    var t;
    if (super(a), a.type !== xi.ATTRIBUTE || a.name !== "style" || ((t = a.strings) == null ? void 0 : t.length) > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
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
        const r = typeof s == "string" && s.endsWith(As);
        i.includes("-") || r ? e.setProperty(i, r ? s.slice(0, -11) : s, r ? Ei : "") : e[i] = s;
      }
    }
    return ft;
  }
}), ai = ["#F6E3DC", "#F4E1E3", "#FAF0CF", "#E3ECF6", "#EAE4F4", "#F0EBDD", "#E1F0E5", "#F3E6D8"];
function Ft(a) {
  let t = 0;
  for (const e of a) t = t * 31 + e.charCodeAt(0) >>> 0;
  return ai[t % ai.length];
}
const Gt = class Gt extends Q {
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
Gt.properties = {
  value: { type: Number },
  min: { type: Number },
  max: { type: Number },
  big: { type: Boolean },
  compact: { type: Boolean }
}, Gt.styles = j`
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
let me = Gt;
customElements.define("nachschub-stepper", me);
const Re = class Re extends Q {
  close() {
    this.dispatchEvent(new CustomEvent("close", { bubbles: !0, composed: !0 }));
  }
  render() {
    return l`<div class="backdrop" @click=${(t) => t.target === t.currentTarget && this.close()}>
      <div class="sheet"><slot></slot></div>
    </div>`;
  }
};
Re.styles = j`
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
let _e = Re;
customElements.define("nachschub-sheet", _e);
function Z(a, t, e = 44) {
  const i = t ? { width: `${e}px`, height: `${e}px`, backgroundImage: `url(${t})` } : { width: `${e}px`, height: `${e}px`, background: Ft(a.name), fontSize: `${Math.round(e * 0.6)}px` };
  return l`<div class="thumb ${t ? "photo" : ""}" style=${ct(i)}>${t ? g : X(a.symbol)}</div>`;
}
const ot = j`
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
`, Si = [
  ...Object.keys(Le).map((a) => Et + a),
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
], Vt = class Vt extends Q {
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
          data-opt=${e} @click=${() => this._pick(e)}>${this.symbols ? X(e) : e}</button>`)}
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
Vt.properties = {
  options: { attribute: !1 },
  value: {},
  placeholder: {},
  addLabel: {},
  allowNone: { type: Boolean },
  symbols: { type: Boolean },
  _text: { state: !0 }
}, Vt.styles = [
  ot,
  j`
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
let be = Vt;
customElements.define("nachschub-picker", be);
const Zt = class Zt extends Q {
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
    this._mode = t, this._err = "", this._n = t === "target" ? e.soll : t === "threshold" ? e.schwelle : t === "pack" ? e.gebinde : t === "add_stock" || t === "label" ? 1 : e.haltbarkeit_tage ?? 7, this._date = t === "add_stock" && e.haltbarkeit_tage ? Wt(fe(/* @__PURE__ */ new Date(), e.haltbarkeit_tage)) : "", this._text = t === "group" ? e.gruppe ?? "" : t === "merge" ? "" : t === "unit" ? e.einheit ?? "" : e.name, t === "label" && (this._fmt = "small", this._withDate = !V(e) || e.gruppe === "Tiefkühl", this._date = Wt(/* @__PURE__ */ new Date())), this._mergeTo = "", this._sym = e.symbol, this._sel = [...e.laeden], this._perish = e.verderblich, this._newShop = "";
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
      label: async () => $s(ys(this.item, this._labelOpts())),
      shelf_life: () => this.api.updateItem(t, { verderblich: this._perish, haltbarkeit_tage: this._perish ? this._n : null })
    };
    return this._doClose(e[this._mode]);
  }
  _labelOpts() {
    return { format: this._fmt, count: this._n, datum: this._withDate ? this._date : void 0, lang: this.lang };
  }
  _labelBody() {
    const t = this.lang, e = this._fmt === "a4" ? ge : 50;
    return l`<div class="labelbody">
      <div class="chips-wrap">
        ${["small", "a4"].map((i) => l`<button class="chipx ${this._fmt === i ? "on" : ""}" data-label-fmt=${i}
          @click=${() => {
      this._fmt = i, this._n = Math.min(this._n, i === "a4" ? ge : 50);
    }}>${n(i === "a4" ? "label_a4" : "label_small", t)}</button>`)}
      </div>
      <div class="mrow"><span>${n("label_count", t)}</span>
        <nachschub-stepper data-label-n .value=${this._n} .min=${1} .max=${e}
          @change=${(i) => this._n = Math.min(e, i.detail)}></nachschub-stepper></div>
      <div class="mrow"><label class="dl inline"><input type="checkbox" data-label-date-on .checked=${this._withDate}
          @change=${(i) => this._withDate = i.target.checked} /> ${n("label_with_date", t)}</label>
        ${this._withDate ? l`<input class="field" type="date" data-label-date .value=${this._date}
              @input=${(i) => this._date = i.target.value} />` : g}</div>
      <div class="preview ${this._fmt}" data-label-preview>
        ${as(`<style>${Ai}</style>` + $i(this.item, this._labelOpts()))}</div>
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
    e && await this._guard(async () => this.api.setPhoto(this.item.id, await vi(e)));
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
      V(t) ? n("stock_of", e, { a: t.bestand, b: `${t.soll}${ht(t)}` }) : `${n("stock_now", e)} ${t.bestand}${ht(t)} · ${n("stock_only", e)}`
    ], s = Oe(t.mhd, e);
    return t.mhd && i.push(n("mhd_short", e, { x: s ? s.text : t.mhd })), t.laeden.length && i.push(t.laeden.join(", ")), i.join(" · ");
  }
  _editor() {
    const t = this.lang, e = this._mode, i = e === "target" || e === "threshold" || e === "pack" ? l`<nachschub-stepper big .value=${this._n} .min=${e === "threshold" ? 0 : 1}
            @change=${(s) => this._n = s.detail}></nachschub-stepper>
            ${e === "pack" ? l`<div class="sub">${n("pack_hint", t)}</div>` : g}` : e === "group" ? l`<nachschub-picker data-group .allowNone=${!0} .options=${this.groups} .value=${this._text}
                .placeholder=${n("new_group", t)} .addLabel=${n("add", t)}
                @change=${(s) => this._text = s.detail}></nachschub-picker>` : e === "name_symbol" ? l`<div class="ns"><input class="field" data-field="name" .value=${this._text} placeholder=${n("name", t)}
                  @input=${(s) => this._text = s.target.value} />
                <nachschub-picker data-symbol .symbols=${!0} .options=${Si} .value=${this._sym}
                  .placeholder=${n("new_symbol", t)} .addLabel=${n("add", t)}
                  @change=${(s) => this._sym = s.detail || this.item.symbol}></nachschub-picker>
                <label class="btn photo-btn">${n("photo", t)}
                  <input type="file" accept="image/*" capture="environment" hidden data-photo
                    @change=${(s) => this._pickPhoto(s)} /></label>
                ${this.photo ? l`<button class="btn" data-remove-photo @click=${() => this._guard(() => this.api.setPhoto(this.item.id, ""))}>${n("remove_photo", t)}</button>` : g}</div>` : e === "merge" ? this._mergeBody() : e === "label" ? this._labelBody() : e === "unit" ? l`<nachschub-picker data-unit .allowNone=${!0} .options=${[.../* @__PURE__ */ new Set([...ki, ...this.item.einheit ? [this.item.einheit] : []])]}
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
                          @change=${(s) => this._n = s.detail}></nachschub-stepper></div>` : g}</div>`;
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
          @click=${() => this._mergeTo = r.id}>${X(r.symbol)} ${r.name}</button>`)}
      </div>
      ${s ? l`<div class="sub" data-merge-summary>${n("merge_sum", t, {
      a: this.item.name,
      b: s.name,
      s: this.item.bestand + s.bestand
    })}</div>` : g}</div>`;
  }
  /** Read-only list of batches ("2 × Mi 23.12. · 1 × So 27.12."); dates change in the MHD card. */
  _batches(t) {
    if ((t.chargen ?? []).filter((r) => r.mhd).length === 0) return g;
    const i = this.lang, s = (t.chargen ?? []).map((r) => `${r.menge} × ${r.mhd ? $t(De(r.mhd), i) : n("no_date", i)}`).join(" · ");
    return l`<div class="mrow" data-batches><span class="ttl">${n("batches", i)}</span><span class="val">${s}</span></div>`;
  }
  _row(t, e, i) {
    return l`<button class="mrow link" data-action=${t} @click=${() => this._open(t)}>
      <span class="ttl">${e}</span><span class="val">${i} ›</span></button>`;
  }
  render() {
    const t = this.lang, e = this.item;
    return l`<div class="shieldwrap">${this._shield ? l`<div class="guard" data-guard></div>` : g}<nachschub-sheet @close=${() => this._close()}>
      <div class="menu">
        <div class="mhead">
          ${Z(e, this.photo, 60)}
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
              ${V(e) ? this._row("target", n("target", t), String(e.soll)) : g}
              ${V(e) ? this._row("stores", n("stores", t), e.laeden.join(", ") || n("stores_hint", t)) : g}
              ${this._row("shelf_life", n("shelf_life", t), e.verderblich ? n("days_n", t, { n: e.haltbarkeit_tage ?? "?" }) : "–")}
              <button class="mrow link" data-action="label" @click=${() => this._open("label")}>
                <span><span class="ttl">${n("label", t)}</span><span class="sub block">${n("label_sub", t)}</span></span>
                <span class="val">▦ ›</span></button>
              <button class="mrow link" data-action="more" @click=${() => this._more = !this._more}>
                <span class="ttl">${n("more_settings", t)}</span><span class="val">${this._more ? "⌃" : "›"}</span></button>
              ${this._more ? l`<div class="more">
                    ${V(e) ? this._row("threshold", n("threshold", t), String(e.schwelle)) : g}
                    ${V(e) ? this._row("pack", n("pack_size", t), String(e.gebinde)) : g}
                    ${this._row("group", n("group", t), e.gruppe ?? "–")}
                    ${this._row("unit", n("unit", t), e.einheit ?? n("pieces", t))}
                    ${this._row("name_symbol", n("name_symbol", t), e.name)}
                    ${e.einmal ? l`<button class="mrow link" data-action="permanent"
                          @click=${() => this._doClose(() => this.api.updateItem(e.id, { einmal: !1 }))}>
                          <span><span class="ttl">${n("kind_toggle_permanent", t)}</span>
                            <span class="sub block">${n("kind_restock_sub", t)}</span></span>
                          <span class="val">›</span></button>` : g}
                    <button class="mrow link" data-action="kind"
                      @click=${() => this._doClose(() => this.api.updateItem(e.id, { nachkauf: !V(e) }))}>
                      <span><span class="ttl">${n(V(e) ? "kind_toggle_stock" : "kind_toggle_restock", t)}</span>
                        <span class="sub block">${n(V(e) ? "kind_stock_sub" : "kind_restock_sub", t)}</span></span>
                      <span class="val">›</span></button>
                    ${this._row("merge", n("merge", t), "")}
                  </div>` : g}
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
Zt.properties = {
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
}, Zt.styles = [
  rt,
  ot,
  j`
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
let ve = Zt;
customElements.define("nachschub-item-menu", ve);
function Mi(a, t, e, { ms: i = 600, moveTolerancePx: s = 10 } = {}) {
  let r, o = !1, c = !1, h = 0, A = 0;
  const E = () => {
    r !== void 0 && clearTimeout(r), r = void 0;
  }, S = (tt) => {
    const K = tt;
    o = !0, c = !1, h = K.clientX, A = K.clientY, E(), r = setTimeout(() => {
      o && (c = !0, e());
    }, i);
  }, D = (tt) => {
    if (!o) return;
    const K = tt;
    Math.hypot(K.clientX - h, K.clientY - A) > s && (o = !1, E());
  }, R = () => {
    o && (o = !1, E(), c || t());
  }, q = () => {
    o = !1, E();
  };
  return a.addEventListener("pointerdown", S), a.addEventListener("pointermove", D), a.addEventListener("pointerup", R), a.addEventListener("pointercancel", q), a.addEventListener("pointerleave", q), () => {
    q(), a.removeEventListener("pointerdown", S), a.removeEventListener("pointermove", D), a.removeEventListener("pointerup", R), a.removeEventListener("pointercancel", q), a.removeEventListener("pointerleave", q);
  };
}
class Es extends HTMLElement {
  connectedCallback() {
    this.detach = Mi(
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
customElements.define("nachschub-press", Es);
const Ss = /* @__PURE__ */ new Set([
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
function Ms(a) {
  return a.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
function Pt(a, t = /* @__PURE__ */ new Set()) {
  return a ? [
    ...new Set(
      Ms(a).split(/[^a-z]+/).filter((e) => e.length >= 3 && !Ss.has(e) && !t.has(e))
    )
  ] : [];
}
function zs(a, t) {
  if (a === t) return !0;
  const [e, i] = a.length <= t.length ? [a, t] : [t, a];
  return e.length < 4 ? !1 : i.includes(e) || e.endsWith("en") && i.includes(e.slice(0, -2)) || e.endsWith("n") && i.includes(e.slice(0, -1));
}
function de(a, t) {
  return a.length === 0 || t.length === 0 ? 0 : a.filter((i) => t.some((s) => zs(i, s))).length / a.length;
}
function Cs(a, t, e = 3) {
  if (!(a != null && a.name)) return [];
  const i = new Set(Pt(a.marke)), s = Pt(a.name, i), r = Pt(a.kategorie, i), o = [];
  for (const c of t) {
    if (c.status !== "aktiv") continue;
    const h = Pt(c.name, i), A = de(h, s), E = de(h, r);
    if (A === 0 && E === 0) continue;
    const S = Ne(c) || (c.korb ?? 0) > 0, D = !!a.gruppe && a.gruppe === c.gruppe, R = de(s, h), q = 3 * A + R + 2 * E + (D ? 1 : 0) + (S ? 1.5 : 0);
    !S && A < 0.5 || o.push({ item: c, score: q, onList: S });
  }
  return o.sort((c, h) => h.score - c.score || c.item.name.localeCompare(h.item.name)).slice(0, e);
}
function ri(a, t = 8) {
  return a.filter((e) => e.status === "aktiv" && Ne(e)).sort((e, i) => e.name.localeCompare(i.name)).slice(0, t);
}
function zi(a) {
  if (!/^\d{6}$/.test(a)) return;
  const t = 2e3 + Number(a.slice(0, 2)), e = Number(a.slice(2, 4));
  let i = Number(a.slice(4, 6));
  if (!(e < 1 || e > 12))
    return i === 0 && (i = new Date(t, e, 0).getDate()), `${t}-${String(e).padStart(2, "0")}-${String(i).padStart(2, "0")}`;
}
const oi = (a, t) => Number(a) / 10 ** t, Ci = "";
function li(a, t) {
  const e = a.indexOf(Ci, t);
  return e < 0 ? [a.slice(t), a.length] : [a.slice(t, e), e + 1];
}
function Bs(a) {
  const t = {};
  let e = 0;
  for (; e < a.length; ) {
    if (a[e] === Ci) {
      e += 1;
      continue;
    }
    const i = a.slice(e, e + 2), s = a.slice(e, e + 4);
    if (i === "01" || i === "02")
      t.gtin ?? (t.gtin = a.slice(e + 2, e + 16)), e += 16;
    else if (i === "15" || i === "17" || i === "11" || i === "13") {
      const r = zi(a.slice(e + 2, e + 8));
      (i === "15" || i === "17") && (t.mhd = r ?? t.mhd), e += 8;
    } else if (/^310\d$/.test(s))
      t.kg = oi(a.slice(e + 4, e + 10), Number(s[3])), e += 10;
    else if (/^392\d$/.test(s)) {
      const [r, o] = li(a, e + 4);
      /^\d+$/.test(r) && (t.preis = oi(r, Number(s[3]))), e = o;
    } else if (i === "10") {
      const [r, o] = li(a, e + 2);
      t.charge = r, e = o;
    } else
      break;
  }
  return t;
}
function Ts(a) {
  const t = a.split("/").filter(Boolean), e = /* @__PURE__ */ new Map(), i = t.indexOf("01");
  if (i < 0) return e;
  for (let s = i; s + 1 < t.length; s += 2) e.set(t[s], decodeURIComponent(t[s + 1]));
  return e;
}
function Ie(a) {
  const t = a.trim();
  if (!t || /^\d+$/.test(t) && !(t.length >= 16 && t.startsWith("01"))) return null;
  let e = {};
  try {
    const r = new URL(t), o = r.searchParams, c = Ts(r.pathname), h = (A) => o.get(A) ?? c.get(A) ?? null;
    e = {
      gtin: h("01") ?? void 0,
      mhd: zi(h("15") ?? h("17") ?? ""),
      charge: h("10") ?? void 0
    };
  } catch {
    const r = t.replace(/^\][A-Za-z]\d/, "").replace(/^\x1d+/, "").replace(/\((\d{2,4})\)/g, "$1");
    /^0[12]\d{14}/.test(r) && (e = Bs(r));
  }
  const i = e.gtin;
  if (!i || !/^\d{8,14}$/.test(i)) return null;
  const s = i.length === 14 && i[0] === "0" ? i.slice(1) : i;
  return Dt(s) ? { ...e, gtin: s } : null;
}
const Bi = (a) => {
  var t;
  return ((t = Ie(a)) == null ? void 0 : t.gtin) ?? null;
};
function Ti(a) {
  const t = a.trim(), e = Ie(t);
  return e ? { code: e.gtin, raw: t, gs1: e } : { code: t };
}
let Li;
const Di = (a, t) => {
  Li = { at: (/* @__PURE__ */ new Date()).toISOString(), via: a, raw: typeof t == "string" ? t : JSON.stringify(t) };
}, Ls = () => Li;
function Ds(a) {
  var e, i;
  const t = (e = a == null ? void 0 : a.auth) == null ? void 0 : e.external;
  return {
    externalBus: !!t && typeof t.sendMessage == "function",
    hasBarCodeScanner: ((i = t == null ? void 0 : t.config) == null ? void 0 : i.hasBarCodeScanner) ?? null,
    barcodeDetector: !!globalThis.BarcodeDetector
  };
}
async function Oi(a, t) {
  var i, s;
  const e = (i = a == null ? void 0 : a.auth) == null ? void 0 : i.external;
  if (e && typeof e.sendMessage == "function" && typeof e.addCommandHandler == "function") {
    const r = (s = e.config) == null ? void 0 : s.hasBarCodeScanner;
    if (r !== 0 && r !== !1) return Os(e, t);
  }
  return Ns();
}
function Os(a, t) {
  return new Promise((e) => {
    let i = !1;
    a.addCommandHandler((s) => {
      var r, o;
      return i ? !1 : (((s == null ? void 0 : s.command) === "bar_code/scan_result" || (s == null ? void 0 : s.command) === "bar_code/aborted") && Di("app", s), (s == null ? void 0 : s.command) === "bar_code/scan_result" ? (i = !0, a.sendMessage({ type: "bar_code/close" }), e({ status: "ok", ...Ti(String(((r = s.payload) == null ? void 0 : r.rawValue) ?? "")) }), !0) : (s == null ? void 0 : s.command) === "bar_code/aborted" ? (i = !0, e(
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
async function Ns() {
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
  }), new Promise((c) => {
    let h = !1;
    const A = (S) => {
      h || (h = !0, t.getTracks().forEach((D) => D.stop()), i.remove(), c(S));
    };
    r.onclick = () => A({ status: "cancelled" });
    const E = async () => {
      if (!h) {
        try {
          const S = await e.detect(s);
          if (S.length)
            return Di("camera", { rawValue: S[0].rawValue, format: S[0].format }), A({ status: "ok", ...Ti(String(S[0].rawValue)) });
        } catch {
        }
        setTimeout(E, 300);
      }
    };
    E();
  });
}
const Is = /fleisch|wurst|schinken|milch|sahne|rahm|cream|butter|joghurt|quark|käse|kaese|frisch|fisch|geflügel|salat|obst|gemüse|brot|meat|dairy|cheese|fresh|fish/i, Qt = class Qt extends Q {
  constructor() {
    super(), this._symAuto = !0, this.groups = [], this.shops = [], this._name = "", this._symbol = "📦", this._gruppe = "", this._soll = 1, this._schwelle = 0, this._gebinde = 1, this._perish = !1, this._days = 3, this._sel = [], this._newShop = "", this._err = "", this._busy = !1, this._kind = "restock", this._stock = 1, this._mhd = "", this._unit = "";
  }
  willUpdate(t) {
    var e, i, s, r;
    if (t.has("prefill") && ((e = this.prefill) != null && e.name) && !this._name && (this._name = this.prefill.name), t.has("prefill") && ((i = this.prefill) != null && i.gebinde) && this.prefill.gebinde > 1 && (this._gebinde = this.prefill.gebinde), t.has("prefill") && ((s = this.prefill) != null && s.gruppe) && !this._gruppe) {
      const o = this.prefill.gruppe.toLowerCase();
      this._gruppe = (this.groups ?? []).find((c) => c.toLowerCase() === o) ?? this.prefill.gruppe;
    }
    t.has("prefill") && this._autoSymbol(), t.has("defaultKind") && this.defaultKind && (this._kind = this.defaultKind), t.has("prefill") && Is.test(((r = this.prefill) == null ? void 0 : r.kategorie) ?? "") && (this._perish = !0);
  }
  /** Pictogram from name/category ("Nutella" -> nut-nougat jar), else the group's, else the default. */
  _autoSymbol() {
    var e, i;
    if (!this._symAuto) return;
    const t = (e = this.prefill) != null && e.gruppe ? os[this.prefill.gruppe] : void 0;
    this._symbol = ds(this._name, (i = this.prefill) == null ? void 0 : i.kategorie) ?? t ?? jt;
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
        this._photo = await vi(e);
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
  render() {
    const t = this.lang, e = this.prefill, i = { name: this._name || "?", symbol: this._symbol };
    return l`<div class="form">
      <h2>${n("new_item", t)}</h2>
      <div class="card">
        <div class="namerow">
          ${Z(i, this._photo, 56)}
          <label class="grow">${n("name", t)}
            <input class="field" data-field="name" .value=${this._name}
              @input=${(s) => {
      this._name = s.target.value, this._autoSymbol();
    }} /></label>
        </div>
        <div class="tags">
          ${e != null && e.packung ? l`<span class="tag">${e.packung}</span>` : g}
          ${e != null && e.kategorie ? l`<span class="tag">${e.kategorie}</span>` : g}
          ${this.hint ? l`<span class="hint">${this.hint}</span>` : g}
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
      ${e != null && e.ean ? g : l`<div class="card">
            <div class="lbl">${n("unit", t)}</div>
            <nachschub-picker data-unit .allowNone=${!0} .options=${ki} .value=${this._unit}
              .placeholder=${n("unit", t)} .addLabel=${n("add", t)}
              @change=${(s) => this._unit = s.detail}></nachschub-picker>
            <div class="hint">${n("unit_hint", t)}</div>
          </div>`}
      <div class="card">
        <div class="lbl">${n("symbol", t)}</div>
        <nachschub-picker data-symbol .symbols=${!0} .options=${Si} .value=${this._symbol}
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
Qt.properties = {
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
  _stock: { state: !0 },
  _mhd: { state: !0 },
  _unit: { state: !0 },
  _err: { state: !0 },
  _busy: { state: !0 }
}, Qt.styles = [
  rt,
  ot,
  j`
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
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 8px;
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
let xe = Qt;
customElements.define("nachschub-artikel-form", xe);
const Yt = class Yt extends Q {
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
    const t = this.lang, e = await Oi((s = this.api) == null ? void 0 : s.hass, {
      title: n("scan_title", t),
      description: n("scan_desc", t),
      alternativeLabel: n("manual_ean", t)
    });
    if (e.status === "cancelled") return this._close();
    if (e.status === "unavailable") {
      this._step = "manual";
      return;
    }
    const i = vs(e.raw ?? e.code);
    if (i) return this._label(i);
    this._ean = e.code, this._gs1 = e.gs1, await this._doLookup();
  }
  /** Own Nachschub label (QR "NSB:<id>"): the item is known without any lookup. */
  _label(t) {
    const e = xs(this.items ?? [], t);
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
    if (!Dt(this._ean)) {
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
    return !this._direct() || this.wishName ? !1 : this._matches().length > 0 || this.mode === "buy" && ri(this.items).length > 0;
  }
  _matches() {
    var t;
    return Cs((t = this._lookup) == null ? void 0 : t.product, this.items);
  }
  _match() {
    var o;
    const t = this.lang, e = this._matches(), i = new Set(e.map((c) => c.item.id)), s = e.length ? [] : this.mode === "buy" ? ri(this.items).filter((c) => !i.has(c.id)) : [], r = (o = this._lookup) == null ? void 0 : o.product;
    return l`<div class="manual match" data-match>
      <h2>${n("match_title", t)}</h2>
      <div class="scanned">${r ? this._name() : n("match_unknown_code", t, { ean: this._ean })}</div>
      ${e.length ? l`<div class="hits">${e.map(
      (c) => l`<button class="hit ${c.onList ? "on" : ""}" data-match-to=${c.item.id} @click=${() => this._assignTo(c.item.id)}>
              <span class="sym">${X(c.item.symbol)}</span>
              <span class="hn">${c.item.name}</span>
              ${c.onList ? l`<span class="tag">${n("match_on_list", t)}</span>` : ""}</button>`
    )}</div>` : l`<div class="sub">${n("match_list_hint", t)}</div>
            <div class="cands">${s.map((c) => l`<button data-match-to=${c.id} @click=${() => this._assignTo(c.id)}>${X(c.symbol)} ${c.name}</button>`)}</div>`}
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
      <div class="cands">${i.map((s) => l`<button data-assign-to=${s.id} @click=${() => this._assignTo(s.id)}>${X(s.symbol)} ${s.name}</button>`)}</div>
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
        <button data-ok class="primary" ?disabled=${!Dt(this._ean)}
          @click=${() => this._doLookup()}>${n("ok", t)}</button>
      </div>
    </div>`;
  }
  render() {
    var e, i, s, r, o, c, h, A;
    const t = this.lang;
    return l`<div class="flow">
      ${this._step === "manual" ? this._manual() : this._step === "known" ? this._known() : this._step === "assign" ? this._assign() : this._step === "match" ? this._match() : this._step === "form" ? l`<div class="formwrap"><button class="link" data-assign @click=${() => {
      this._filter = "", this._from = "form", this._step = "assign";
    }}>${n("assign_ean", t)}</button>
              <nachschub-artikel-form .api=${this.api} .lang=${t}
                .prefill=${{ name: this._name(), ean: this._ean, packung: ((i = (e = this._lookup) == null ? void 0 : e.product) == null ? void 0 : i.menge) ?? null, gebinde: ((r = (s = this._lookup) == null ? void 0 : s.product) == null ? void 0 : r.gebinde) ?? 1, kategorie: ((c = (o = this._lookup) == null ? void 0 : o.product) == null ? void 0 : c.kategorie) ?? null, gruppe: ((A = (h = this._lookup) == null ? void 0 : h.product) == null ? void 0 : A.gruppe) ?? null }}
                .shops=${this.shops}
                .defaultKind=${this.mode === "list" ? "once" : void 0}
                .hint=${this._hint()}
                ?bought=${this._direct()}
                @saved=${(E) => {
      this._direct() && (this._announce(), this.dispatchEvent(new CustomEvent("item-created", { detail: E.detail, bubbles: !0, composed: !0 })));
    }}
                .groups=${[...new Set(this.items.map((E) => E.gruppe).filter(Boolean))]}
                @close=${() => this._close()}></nachschub-artikel-form></div>` : l`<div class="wait">${n("looking_up", t)}</div>`}
    </div>`;
  }
};
Yt.properties = {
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
}, Yt.styles = [
  rt,
  j`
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
let we = Yt;
customElements.define("nachschub-scan-flow", we);
const He = class He extends Q {
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.detach = Mi(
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
    const t = this.item, e = this.variant ?? "klassisch", i = Ne(t), s = !V(t), r = s && t.bestand <= 0, o = Oe(t.mhd, this.lang), c = `${i ? "empty" : r ? "gone" : "ok"} ${s ? "stock-only" : ""} ${this.pulse ? "pulse" : ""} ${this.counted ? "counted-on" : ""}`, h = `${s ? `${t.name}, ${t.bestand}` : `${t.name}, ${t.bestand} / ${t.soll}`}${i ? `, ${n("empty", this.lang)}` : ""}`;
    if (e !== "klassisch") return this._modern(e, { low: i, stockOnly: s, gone: r, badge: o, state: c, label: h });
    const A = this.photo ? { backgroundImage: `url(${this.photo})` } : { background: Ft(t.name) };
    return l`
      <div class="tile ${c}" role="button" aria-label=${h}>
        <div class="img ${this.photo ? "photo" : ""}" style=${ct(A)}>
          ${this.photo ? g : l`<span class="symbol">${X(t.symbol)}</span>`}
          ${t.favorit ? l`<span class="favstar" data-favstar aria-hidden="true">★</span>` : g}
          ${this._pill(i, r) ?? (s ? g : l`<span class="okdot" aria-hidden="true">✓</span>`)}
        </div>
        <div class="name">${t.name}</div>
        <div class="meta">
          <span class="count">${s ? `${t.bestand} ${t.einheit || n("pieces_short", this.lang)}` : `${t.bestand} / ${t.soll}${ht(t)}`}</span>
          ${o ? l`<span class="mhd ${o.level}">${o.text}</span>` : g}
        </div>
        ${s ? l`<div class="bar none"></div>` : l`<div class="bar"><div style=${ct({ width: `${ni(t) * 100}%` })}></div></div>`}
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
    const i = this.item, s = this.lang, r = e.stockOnly ? i.bestand > 0 ? 1 : 0 : ni(i), o = e.low || e.gone ? "red" : !e.stockOnly && r <= 1 / 3 ? "yellow" : "green", c = i.favorit ? l`<span class="favstar" data-favstar aria-hidden="true">★</span>` : g, h = this._pill(e.low, e.gone) ?? g, A = e.badge ? l`<span class="mhd ${e.badge.level}">${e.badge.text}</span>` : g, E = e.stockOnly ? i.einheit || n("pieces_short", s) : i.einheit ?? "", S = l`<span class="big">${i.bestand}<small>${e.stockOnly ? ` ${E}` : `/${i.soll}`}</small></span>`, D = this.photo ? l`<span class="pic" style=${ct({ backgroundImage: `url(${this.photo})` })}></span>` : l`<span class="symbol">${X(i.symbol)}</span>`, R = `tile v-${t} lvl-${o} ${e.state} ${this.photo ? "has-photo" : ""}`;
    if (t === "fuellstand")
      return l`<div class=${R} role="button" aria-label=${e.label}>
        <div class="fill" style=${ct({ height: `${r * 100}%` })}></div>
        ${c}${S}
        <div class="vis">${D}</div>
        <div class="name">${i.name}</div>
        <div class="tags">${h}${A}</div>
      </div>`;
    if (t === "vollbild") {
      const W = this.photo ? { backgroundImage: `url(${this.photo})` } : { background: Ft(i.name) }, et = e.stockOnly ? `${i.bestand} ${E}` : `${n("count_of", s, { n: i.bestand, m: i.soll })}${E ? ` ${E}` : ""}${o === "yellow" ? ` · ${n("tile_low", s)}` : ""}`;
      return l`<div class=${R} role="button" aria-label=${e.label}>
        <div class="bg ${this.photo ? "photo" : ""}" style=${ct(W)}>${this.photo ? g : l`<span class="symbol">${X(i.symbol)}</span>`}</div>
        ${c}
        <div class="tags">${h}${A}</div>
        <div class="shade"><div class="name">${i.name}</div><div class="sub">${et}</div></div>
      </div>`;
    }
    if (t === "ring") {
      const W = 2 * Math.PI * 44;
      return l`<div class=${R} role="button" aria-label=${e.label}>
        ${c}
        <div class="tags">${h}${A}</div>
        <div class="ringwrap">
          <svg class="ringsvg" viewBox="0 0 100 100" aria-hidden="true">
            <circle class="track" cx="50" cy="50" r="44"></circle>
            <circle class="prog" cx="50" cy="50" r="44" stroke-dasharray="${(r * W).toFixed(1)} ${W.toFixed(1)}"></circle>
          </svg>
          <div class="vis">${D}</div>
        </div>
        <div class="name">${i.name}</div>
        <div class="sub">${e.stockOnly ? `${i.bestand} ${E}` : `${i.bestand} / ${i.soll}${ht(i)}`}</div>
      </div>`;
    }
    const q = Math.max(1, i.soll), tt = !e.stockOnly && q <= 12 ? l`<div class="dots">${Array.from({ length: q }, (W, et) => l`<i class=${et < i.bestand ? "on" : ""}></i>`)}</div>` : l`<div class="dots bar"><i class="on" style=${ct({ width: `${r * 100}%` })}></i></div>`, K = this.photo ? { backgroundImage: `url(${this.photo})` } : { background: Ft(i.name) };
    return l`<div class=${R} role="button" aria-label=${e.label}>
      <div class="thumb ${this.photo ? "photo" : ""}" style=${ct(K)}>${this.photo ? g : l`<span class="symbol">${X(i.symbol)}</span>`}</div>
      <div class="mid">
        <div class="line">${i.favorit ? l`<span class="star" data-favstar aria-hidden="true">★</span>` : g}<span class="name">${i.name}</span>${h}${A}</div>
        ${tt}
      </div>
      ${S}
    </div>`;
  }
};
He.properties = {
  item: { attribute: !1 },
  photo: {},
  counted: { type: Boolean },
  pulse: { type: Boolean },
  inBasket: { type: Boolean },
  lang: {},
  variant: {}
};
let ke = He;
customElements.define("nachschub-tile", ke);
const Ps = j`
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
class Rs {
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
const he = 132, ci = 3;
function di(a, t) {
  const e = t > 0 && t <= 520 ? 3 : t > 0 && t <= 900 ? 4 : 1 / 0;
  return Math.min(a || 6, e);
}
const Hs = l`<svg class="logo" width="40" height="40" viewBox="0 0 128 128" aria-hidden="true"><rect width="128" height="128" rx="28" fill="#14532D"></rect><rect x="22" y="22" width="40" height="40" rx="9" fill="#E8F3EC"></rect><rect x="66" y="22" width="40" height="40" rx="9" fill="#E8F3EC"></rect><rect x="22" y="66" width="40" height="40" rx="9" fill="#E8F3EC"></rect><rect x="67.5" y="67.5" width="37" height="37" rx="8" fill="none" stroke="#F2C12E" stroke-width="3" stroke-dasharray="6 5"></rect><path d="M86 98 V76 M76 85 L86 75 L96 85" fill="none" stroke="#F2C12E" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></path></svg>`, lt = (a, t) => ({ value: a, label: t }), Fs = {
  kacheln: ["Kacheln", "Tiles"],
  filter: ["Filter", "Filters"],
  statusleiste: ["Statusleiste unten", "Status bar at the bottom"],
  gruppiert: ["„Alle“ nach Gruppen gliedern", "Split “All” by group"],
  kacheln_wachsen: ["Kacheln in Filtern größer", "Bigger tiles in filters"],
  favoriten: ["Mit Favoriten starten", "Start with favourites"],
  spalten: ["Spalten", "Columns"],
  einkaufen_pfad: ["Pfad zur Einkaufsliste", "Path to the shopping list"],
  sperre: ["Display-Sperre", "Display lock"],
  sperre_sekunden: ["Sperre nach (s)", "Lock after (s)"],
  bearbeiten_sekunden: ["Bearbeiten endet nach (s)", "Edit ends after (s)"],
  geraet: ["Gerätename (Protokoll)", "Device name (log)"],
  person: ["Person (eigener Korb)", "Person (own basket)"]
}, qs = {
  kacheln: ["Klassisch, Füllstand (füllt sich wie ein Glas), Vollbild, Ring oder kompakte Liste", "Classic, fill level, full picture, ring or compact list"],
  filter: ["Chip-Zeile, Seitenleiste links (Querformat) oder Umschalter Alle|★|MHD + Gruppe ▾", "Chip row, left sidebar (landscape) or switch All|★|MHD + Group ▾"],
  statusleiste: ["„N fehlen → Einkaufen“, letzte Aktion und Schloss mit Text unten statt Hinweis-Leisten", "Missing → shopping, last action and a labelled lock instead of banners"],
  kacheln_wachsen: ["Wenige Artikel im Filter: Kacheln bis 1/3 der Höhe", "Few items in a filter: tiles up to a third of the height"]
};
function Us() {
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
                  lt("klassisch", a ? "Klassisch" : "Classic"),
                  lt("fuellstand", a ? "Füllstand" : "Fill level"),
                  lt("vollbild", a ? "Vollbild" : "Full picture"),
                  lt("ring", "Ring"),
                  lt("liste", a ? "Kompakte Liste" : "Compact list")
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
                  lt("chips", a ? "Chip-Zeile" : "Chip row"),
                  lt("seitenleiste", a ? "Seitenleiste" : "Sidebar"),
                  lt("umschalter", a ? "Umschalter" : "Switch")
                ]
              }
            }
          }
        ]
      },
      { name: "statusleiste", selector: { boolean: {} } },
      { name: "gruppiert", selector: { boolean: {} } },
      { name: "kacheln_wachsen", selector: { boolean: {} } },
      { name: "favoriten", selector: { boolean: {} } },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "spalten", selector: { number: { min: 2, max: 10, mode: "box" } } },
          { name: "einkaufen_pfad", selector: { text: {} } }
        ]
      },
      { name: "sperre", selector: { boolean: {} } },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "sperre_sekunden", selector: { number: { min: 5, max: 600, mode: "box", unit_of_measurement: "s" } } },
          { name: "bearbeiten_sekunden", selector: { number: { min: 5, max: 600, mode: "box", unit_of_measurement: "s" } } }
        ]
      },
      {
        type: "grid",
        name: "",
        schema: [
          { name: "geraet", selector: { text: {} } },
          { name: "person", selector: { text: {} } }
        ]
      }
    ],
    computeLabel: (e) => t(Fs, e.name),
    computeHelper: (e) => t(qs, e.name)
  };
}
const js = l`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3"></path><path d="M7 8v8M10 8v8M13 8v8M17 8v8" stroke-width="1.6"></path></svg>`;
function hi(a) {
  history.pushState(null, "", a), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }));
}
const Jt = class Jt extends st {
  constructor() {
    super(), this._lock = new Rs(1500), this._inlineNeed = 0, this._groupsKey = "", this._rows = 1, this._group = "", this._counted = /* @__PURE__ */ new Set(), this._pulse = /* @__PURE__ */ new Set(), this._scanning = !1, this._hist = !1, this._adding = !1, this._query = "", this._mhdOnly = !1, this._favOnly = !1, this._groupsCollapsed = !1, this._groupMenu = !1, this._searching = !1, this._mode = "locked", this._width = 0;
  }
  static getStubConfig() {
    return {};
  }
  /** HA's built-in visual editor (dashboard → edit card): dropdowns instead of YAML. */
  static getConfigForm() {
    return Us();
  }
  onSnapshot(t) {
    const e = this._pending;
    if (e) {
      const i = t.recent[0];
      i && i.item_id === e.itemId && i.id !== e.lastId && i.art === "consume" && (this._pending = void 0, this._showBar(`${i.item_name} −${i.vorher - i.nachher}`, () => this.api.undo(i.id)));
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
    var i, s;
    if (!this._connected || this._mode === "locked") return;
    if (this._mode === "edit") {
      this._menuItem = t;
      return;
    }
    if (!this._lock.tryAcquire(t.id) || (this._flag("_pulse", t.id, 400), t.bestand <= 0)) return;
    this._flag("_counted", t.id, 1500), this._pending = { itemId: t.id, lastId: (s = (i = this._snap) == null ? void 0 : i.recent[0]) == null ? void 0 : s.id }, await this.run(() => this.api.consume(t.id)) || (this._pending = void 0);
  }
  _long(t) {
    this._mode === "free" && (this._menuItem = t);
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
    this._bar = void 0, t && this.run(t.run);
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
      t.style.setProperty("--rows", String(this._rows)), t.style.setProperty("--cols", String(di(this._config.spalten, this._width)));
  }
  /** Many or long group names: collapse them into one chip instead of scrolling sideways. */
  _fitChips() {
    if ((this._config.filter ?? "chips") !== "chips") return;
    const t = this.renderRoot.querySelector(".chips");
    !t || !t.clientWidth || (this._groupsCollapsed ? this._inlineNeed && t.clientWidth >= this._inlineNeed + 2 && (this._groupsCollapsed = !1, this._groupMenu = !1) : t.scrollWidth > t.clientWidth + 2 && (this._inlineNeed = t.scrollWidth, this._groupsCollapsed = !0));
  }
  /** Not in stock and no item yet: note it for the shopping list. */
  async _addWish() {
    const { text: t, menge: e } = Kt(this._query);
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
          @click=${() => this._pick("")}>${n("all_groups", e)}</button>` : g}${t.favs ? l`<button class="chip favchip ${this._favOnly && t.favs ? "active" : ""}" data-fav-filter
          @click=${() => this._pickFav()}>★ ${n("favourites", e)}</button>` : g}${t.mhd ? l`<button class="chip mhdchip ${this._mhdOnly ? "active" : ""} ${t.expiring ? "warn" : ""}" data-mhd-filter
          @click=${() => this._mhdOnly = !this._mhdOnly}>${n("mhd_chip", e)}${t.expiring ? ` · ${t.expiring}` : ""}</button>` : g}</div>`;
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
    const t = this.lang, e = this._snap, i = e ? us(e.items) : [], s = this._query.trim().toLowerCase(), r = i.filter((z) => z.favorit).length, o = Ht(i), c = o.join("|");
    c !== this._groupsKey && (this._groupsKey = c, this._groupsCollapsed = !1, this._inlineNeed = 0);
    const h = i.filter((z) => V(z) || z.bestand > 0 || !!s || this._mode === "edit" || this._mode === "free"), A = h.filter((z) => !!s || !this._group || z.gruppe === this._group).filter((z) => !!s || !this._favOnly || !r || !!z.favorit).filter((z) => !!s || !this._mhdOnly || !!z.mhd).filter((z) => !s || z.name.toLowerCase().includes(s) || (z.gruppe ?? "").toLowerCase().includes(s));
    A.sort((z, H) => +(!V(z) && z.bestand <= 0) - +(!V(H) && H.bestand <= 0));
    const E = di(this._config.spalten, this._width);
    this._mhdOnly && !s && A.sort((z, H) => (z.mhd ?? "").localeCompare(H.mhd ?? ""));
    const S = i.filter((z) => z.mhd), D = (e == null ? void 0 : e.warn_tage) ?? 3, R = S.filter((z) => ut(z.mhd) <= D).length, q = !!e && (this._mode === "edit" || this._mode === "free"), tt = (z) => Math.ceil((z + (q ? 1 : 0)) / E), K = this._config;
    this._rows = K.kacheln_wachsen ? Math.max(ci, tt(A.length)) : Math.max(ci, tt(A.length), tt(h.length));
    const W = e ? e.missing.length : 0, et = ((e == null ? void 0 : e.recent) ?? []).slice(0, 5), gt = this._config.einkaufen_pfad ?? this._config.navigation_path, Nt = K.kacheln ?? "klassisch", B = Nt === "liste", T = K.filter ?? "chips", w = T === "seitenleiste" && !(this._width > 0 && this._width <= 700), M = T === "umschalter" || T === "seitenleiste" && !w, f = !!K.statusleiste, y = { favs: r, groups: o, mhd: S.length > 0, expiring: R }, p = !s && !this._group && !(this._favOnly && r) && !this._mhdOnly, d = K.gruppiert && p && o.length ? this._sections(A) : void 0, $ = s ? "paused" : "", x = (z) => l`<nachschub-tile data-id=${z.id} .item=${z} .lang=${t} .variant=${Nt}
      .photo=${this._mode === "locked" ? void 0 : this.photoOf(z)}
      .inBasket=${((e == null ? void 0 : e.basket) ?? []).includes(z.id) || ((e == null ? void 0 : e.basket_andere) ?? []).includes(z.id)} .counted=${this._counted.has(z.id)} .pulse=${this._pulse.has(z.id)}
      @tile-tap=${() => this._tap(z)}
      @tile-long=${() => this._long(z)}></nachschub-tile>`, k = q ? l`<button class="addtile" data-add-tile aria-label=${n("add_item", t)}
          @click=${() => this._adding = !0}>+</button>` : g, I = { locked: "mode_locked", capture: "mode_capture", edit: "mode_edit", free: "" }[this._mode], P = this._mode === "locked" ? "🔒" : this._mode === "edit" ? "✏️" : "🔓";
    return l`<div class="root" @pointerdown=${() => this._armLock()}>
      <div class="head ${this._searching ? "searching" : ""}">
        ${Hs}
        <nachschub-press @press-long=${() => this._scanning = !0}><h1>Vorrat</h1></nachschub-press>
        ${w ? l`<div class="chips spacer"></div>` : M ? l`<div class="chips seg-row ${$}" title=${s ? n("search_all_hint", t) : ""}>
                ${r || S.length || o.length ? l`<div class="seg" data-segment>${this._baseFilters(y)}</div>` : g}
                ${o.length ? this._groupMenuChip() : g}</div>` : l`<div class="chips ${$}" title=${s ? n("search_all_hint", t) : ""}>
                ${this._baseFilters(y)}
                ${this._groupsCollapsed && o.length ? this._groupMenuChip() : this._groupBtns(o)}</div>`}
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
        <button class="searchbtn scanbtn ${this._searching ? "gone" : ""}" data-scan aria-label=${n("scan_lookup", t)}
          title=${n("scan_lookup", t)} @click=${() => this._scanning = !0}>${js}</button>
        ${f ? g : l`<div class="missing" ?data-some=${W > 0}>
              ${W ? n("missing_n", t, { n: W }) : n("nothing_missing", t)}
            </div>`}
        ${this._mode !== "free" ? l`<nachschub-press ms="1500" @press-tap=${() => this._toggleLock()} @press-long=${() => this._enterEdit()}>
              <button class="lockbtn ${this._mode} ${f ? "pillmode" : ""}" data-lock data-mode=${this._mode}
                aria-label=${this._mode === "locked" ? n("unlock", t) : n("lock", t)}>${P}${f ? l`<span class="locklabel">${n(I, t)}</span>` : g}</button>
            </nachschub-press>` : g}
      </div>
      ${(this._groupsCollapsed || M) && this._groupMenu && !w ? l`<div class="groupmenu" data-group-panel>${this._groupBtns(o)}</div>` : g}
      <div class="notices">
        ${!f && this._mode === "locked" ? l`<div class="banner locked">${n("locked_hint", t)}</div>` : g}
        ${!f && this._mode === "capture" ? l`<div class="banner capture" data-banner="capture">${n("capture_hint", t)}</div>` : g}
        ${!f && this._mode === "edit" ? l`<div class="banner edit" data-banner="edit">${n("edit_hint", t)}</div>` : g}
        ${this._connected ? g : l`<div class="banner">${n("disconnected", t)}</div>`}
        ${this._error ? l`<div class="error">${n("action_failed", t)}: ${this._error}</div>` : g}
      </div>
      <div class="body">
        ${w ? l`<nav class="side ${$}" data-sidebar>
              ${this._baseFilters(y)}
              ${o.length ? l`<div class="fset"><div class="sidehead">${n("groups_head", t)}</div>${this._groupBtns(o)}</div>` : g}
            </nav>` : g}
        ${d ? l`<div class="sections ${this._mode === "locked" ? "dim" : ""}" data-sections>
              ${d.map(
      (z) => l`<section data-section=${z.name}>
                  <h3 class="sechead">${z.name} · ${z.items.length}</h3>
                  <div class="grid sec ${B ? "list" : ""}">${z.items.map(x)}</div>
                </section>`
    )}
              ${q ? l`<div class="grid sec ${B ? "list" : ""}">${k}</div>` : g}
            </div>` : l`<div class="grid ${B ? "list" : ""} ${this._mode === "locked" ? "dim" : ""}">
              ${A.map(x)}
              ${e && s && A.length === 0 ? l`<div class="nohits" data-no-hits>${n("no_hits", t)}
                    <button class="btn wishbtn" data-wish-add @click=${() => this._addWish()}>💭 ${n("wish_add", t, { q: Kt(this._query).text })}</button></div>` : g}
              ${this._wished ? l`<div class="nohits wished" data-wished>${n("wish_added", t, this._wished)}</div>` : g}
              ${k}
            </div>`}
      </div>
      <div class="foot">
        <div class="left">
          <div class="bar-slot">
            ${this._bar ? l`<div class="undo-bar"><span class="txt">${this._bar.text}</span>
                  <button @click=${() => this._barRun()}>${n("undo", t)}</button>
                  <svg class="ring" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15"></circle></svg></div>` : g}
          </div>
          ${f ? l`<div class="statusbar" data-statusbar>
                <button class="stmissing ${W ? "some" : ""}" data-status-missing ?disabled=${!gt || !W}
                  @click=${() => gt && hi(gt)}>${W ? n("status_missing", t, { n: W }) : n("nothing_missing", t)}</button>
                ${et[0] ? l`<button class="strecent" data-history @click=${() => this._hist = !0}>${n("status_recent", t, {
      what: this._describe(et[0]),
      time: this._time(et[0].zeit)
    })} ›</button>` : g}
                <span class="sthint">${n(
      { locked: "locked_hint", capture: "capture_hint", edit: "edit_hint", free: "hint_vorrat" }[this._mode],
      t
    )}</span>
              </div>` : l`<div class="fset">${gt && W ? l`<button class="reorder" data-reorder @click=${() => hi(gt)}>${n("reorder_open", t, { n: W })}</button>` : g}
              <div class="hint">${n("hint_vorrat", t)}
                ${et.length ? l`<button class="histbtn" data-history @click=${() => this._hist = !0}>${n("recent", t)} ›</button>` : g}</div></div>`}
        </div>
      </div>
      ${this._hist ? l`<nachschub-sheet @close=${() => this._hist = !1}><div class="history">
            <h2>${n("recent", t)}</h2><ul>
              ${et.map(
      (z) => l`<li><div class="txt"><div class="what">${this._describe(z)}</div>
                    <div class="meta">${this._time(z.zeit)} · ${z.quelle}</div></div>
                  ${z.rueckgaengig || z.art === "undo" ? l`<span class="nobtn"></span>` : l`<button @click=${() => this._undo(z.id)}>${n("undo", t)}</button>`}</li>`
    )}</ul></div></nachschub-sheet>` : g}
      ${this._adding ? l`<div class="scan-overlay"><div class="add-wrap"><nachschub-artikel-form .api=${this.api} .lang=${t}
            .groups=${Ht(i)} .shops=${(e == null ? void 0 : e.shops) ?? []}
            @close=${() => this._adding = !1}></nachschub-artikel-form></div></div>` : g}
      ${this._scanning ? l`<div class="scan-overlay"><nachschub-scan-flow .api=${this.api} .lang=${t}
            .items=${(e == null ? void 0 : e.items) ?? []} .shops=${(e == null ? void 0 : e.shops) ?? []} .openable=${!0}
            @open-item=${(z) => this._menuItem = e == null ? void 0 : e.items.find((H) => H.id === z.detail)}
            @close=${() => this._scanning = !1}></nachschub-scan-flow></div>` : g}
      ${this._menuItem ? l`<nachschub-item-menu .item=${(e == null ? void 0 : e.items.find((z) => z.id === this._menuItem.id)) ?? this._menuItem}
            .api=${this.api} .groups=${Ht(i)} .shops=${(e == null ? void 0 : e.shops) ?? []} .items=${(e == null ? void 0 : e.items) ?? []}
            .photo=${this.photoOf(this._menuItem)} .lang=${t}
            @status-changed=${(z) => this._statusChanged(z)}
            @close=${() => this._menuItem = void 0}></nachschub-item-menu>` : g}
    </div>`;
  }
};
Jt.properties = {
  ...st.properties,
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
  _mode: { state: !0 },
  _width: { state: !0 }
}, Jt.styles = [
  rt,
  ot,
  Ps,
  j`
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
        grid-template-rows: repeat(var(--rows), minmax(${j`${he}px`}, 1fr));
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
      .sections.dim {
        filter: saturate(0.55);
        opacity: 0.88;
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
      /* option statusleiste */
      .lockbtn.pillmode {
        width: auto;
        padding: 0 16px 0 12px;
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 15px;
        font-weight: 700;
        color: var(--n-text);
        white-space: nowrap;
        border-radius: 22px;
      }
      .lockbtn.pillmode.locked {
        color: var(--n-on-inverse);
      }
      .lockbtn.pillmode.edit {
        color: var(--n-yellow-text);
      }
      .lockbtn.pillmode.capture {
        color: var(--n-accent-text);
      }
      .statusbar {
        display: flex;
        align-items: center;
        gap: 14px;
        flex-wrap: wrap;
        border-top: 1px solid var(--n-line);
        padding-top: 10px;
      }
      .stmissing {
        border: 0;
        border-radius: 22px;
        height: 44px;
        padding: 0 18px;
        font: inherit;
        font-weight: 700;
        font-size: 15px;
        background: var(--n-green-bg);
        color: var(--n-accent-text);
        cursor: pointer;
      }
      .stmissing.some {
        background: var(--n-red-bg);
        color: var(--n-red-text);
      }
      .stmissing:disabled {
        cursor: default;
      }
      .strecent {
        border: 0;
        background: none;
        font: inherit;
        font-weight: 700;
        color: var(--n-accent-text);
        cursor: pointer;
        padding: 4px;
        text-align: left;
      }
      .sthint {
        margin-left: auto;
        font-size: 12px;
        color: var(--n-muted);
      }
      @container (max-width: 700px) {
        .lockbtn.pillmode .locklabel {
          display: none;
        }
        .lockbtn.pillmode {
          width: 44px;
          padding: 0;
          justify-content: center;
        }
        .sthint {
          display: none;
        }
      }
      .addtile {
        min-height: ${j`${he}px`};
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
        min-height: ${j`${he}px`};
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
        /* phone: the logo makes room for search, scan, status and lock */
        .head > .logo {
          display: none;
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
        align-self: stretch;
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
let ye = Jt;
customElements.define("nachschub-vorrat-card", ye);
const Ws = [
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
], Xt = class Xt extends Q {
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
          ${t.quelle ? l`<span class="src">${n(t.quelle === "ean" ? "group_src_ean" : "group_src_name", e)}</span>` : g}</div>
      </div>
      <input class="field ziel" list="nachschub-groups" .value=${t.ziel} placeholder=${n("group_none_found", e)}
        @input=${(i) => {
      const s = i.target.value;
      this._set(t.id, { ziel: s, an: s.trim() !== "" && s.trim() !== t.gruppe });
    }} />
    </label>`;
  }
  render() {
    const t = this.lang, e = this._rows ?? [], i = e.filter((c) => c.vorschlag !== c.gruppe || !c.vorschlag), s = e.filter((c) => c.vorschlag && c.vorschlag === c.gruppe), r = this._changes().length, o = [.../* @__PURE__ */ new Set([...Ws, ...e.map((c) => c.gruppe).filter((c) => !!c)])].sort();
    return l`<div class="sort">
      <div class="top"><button class="btn" data-group-close @click=${() => this._close()}>←</button>
        <b>${n("group_sort", t)}</b></div>
      <div class="hint">${n("group_sort_hint", t)}</div>
      ${this._error ? l`<div class="err">${this._error}</div>` : g}
      ${!this._rows && this._busy ? l`<div class="hint" data-group-loading>${n("group_loading", t)}</div>` : g}
      <datalist id="nachschub-groups">${o.map((c) => l`<option value=${c}></option>`)}</datalist>
      <div class="list">${i.map((c) => this._row(c))}</div>
      ${s.length ? l`<div class="hint" data-group-fine>${n("group_fine", t, { n: s.length })}</div>` : g}
      ${this._rows ? l`<button class="btn primary apply" data-group-apply ?disabled=${this._busy || r === 0} @click=${() => this._apply()}>
            ${this._busy && r ? `${this._done} / ${r}` : n("group_apply", t, { n: r })}</button>` : g}
    </div>`;
  }
};
Xt.properties = {
  api: { attribute: !1 },
  lang: {},
  _rows: { state: !0 },
  _busy: { state: !0 },
  _error: { state: !0 },
  _done: { state: !0 }
}, Xt.styles = [
  rt,
  ot,
  j`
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
let $e = Xt;
customElements.get("nachschub-group-sort") || customElements.define("nachschub-group-sort", $e);
function Ks(a) {
  if (!/^\d{7,}$/.test(a)) return "";
  const e = [...a.slice(0, -1)].map(Number).reverse().reduce((i, s, r) => i + s * (r % 2 === 0 ? 3 : 1), 0);
  return String((10 - e % 10) % 10);
}
function Gs(a) {
  const t = Bi(a), e = Ie(a), i = t ? [`GS1-Daten erkannt → EAN ${t}`] : [];
  e != null && e.mhd && i.push(`  MHD: ${e.mhd}`), (e == null ? void 0 : e.kg) !== void 0 && i.push(`  Gewicht: ${e.kg} kg`), (e == null ? void 0 : e.preis) !== void 0 && i.push(`  Preis: ${e.preis.toFixed(2)}`), e != null && e.charge && i.push(`  Charge: ${e.charge}`);
  const s = t ?? a, r = /^\d+$/.test(s), o = [
    ...i,
    `Code: "${s}" (${s.length} Zeichen)`,
    `Nur Ziffern: ${r ? "ja" : "nein"}`
  ];
  if (r) {
    o.push(`Länge ${s.length}: ${[8, 12, 13, 14].includes(s.length) ? "gültige EAN-Länge" : "keine EAN-Länge (8/12/13/14)"}`), o.push(`Erstes Zeichen: ${s[0]}`);
    const c = Ks(s);
    o.push(`Prüfziffer: ${s.slice(-1)} (erwartet ${c}) → ${Dt(s) ? "gültig" : "UNGÜLTIG"}`), s.length === 13 && s[0] === "2" && o.push(`Gewichtsware (Präfix 2): Artikelteil = ${s.slice(0, 7)}, Rest = ${s.slice(7)}`);
  }
  return o;
}
const te = class te extends Q {
  constructor() {
    super(), this.lang = "de", this._code = "", this._report = "", this._busy = !1;
  }
  _env() {
    var i;
    const t = Ds((i = this.api) == null ? void 0 : i.hass), e = Ls();
    return [
      `Companion-App-Bus: ${t.externalBus ? "ja" : "nein"}, hasBarCodeScanner: ${JSON.stringify(t.hasBarCodeScanner)}, BarcodeDetector: ${t.barcodeDetector ? "ja" : "nein"}`,
      e ? `Letzter Scan ${e.at} (${e.via}): ${e.raw}` : "Noch kein Scan in dieser Sitzung."
    ];
  }
  async _scan() {
    var e;
    const t = await Oi((e = this.api) == null ? void 0 : e.hass, { title: n("diag", this.lang), description: n("diag_hint", this.lang) });
    t.status === "ok" ? (this._code = t.raw ?? t.code, await this._check()) : this._report = [...this._env(), `Scan: ${t.status}`].join(`
`);
  }
  async _check() {
    const t = this._code.trim(), e = Bi(t) ?? t;
    this._busy = !0;
    const i = [...this._env(), "", ...Gs(t)];
    if (e && Dt(e))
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
te.properties = {
  api: { attribute: !1 },
  lang: {},
  _code: { state: !0 },
  _report: { state: !0 },
  _busy: { state: !0 }
}, te.styles = [
  rt,
  ot,
  j`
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
let Ae = te;
customElements.define("nachschub-scan-diag", Ae);
const Ni = "nachschub-store", Vs = () => {
  try {
    return localStorage.getItem(Ni) ?? "";
  } catch {
    return "";
  }
}, Zs = l`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3"></path><path d="M7 8v8M10 8v8M13 8v8M17 8v8" stroke-width="1.6"></path></svg>`, ee = class ee extends st {
  constructor() {
    super(), this._view = "list", this._menu = !1, this._store = Vs(), this._checked = /* @__PURE__ */ new Set(), this._q = "", this._allQ = "", this._fromSearch = !1, this._wishQ = "";
  }
  static getStubConfig() {
    return {};
  }
  _byId(t) {
    var e;
    return (e = this._snap) == null ? void 0 : e.items.find((i) => i.id === t);
  }
  _setStore(t) {
    this._store = t;
    try {
      localStorage.setItem(Ni, t);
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
        this._mhd = { item: t, days: r, date: Wt(fe(/* @__PURE__ */ new Date(), r)) };
      }
    }
  }
  /** Pieces/packs to buy by default: one pack for multi-packs, else up to the target. */
  _packs(t) {
    return t.gebinde > 1 ? 1 : Math.max(1, t.soll - t.bestand);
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
    var h, A;
    const e = this._byId(t);
    if (!e) return;
    if (this._wish) return this._fulfil(e);
    const i = this.lang, s = e.name;
    if (e.status !== "aktiv") return this._say(n("toast_inactive", i, { name: s }));
    const r = n("toast_home", i, { a: e.bestand, b: e.soll });
    if ((h = this._snap) != null && h.basket.includes(t)) return this._say(`${n("toast_in_basket", i, { name: s })} · ${r}`);
    if (!((A = this._snap) != null && A.missing.includes(t))) return this._say(`${n("toast_not_missing", i, { name: s })} · ${r}`, t);
    const o = this._scanInfo;
    this._scanInfo = void 0, await this._bought(e, void 0, o == null ? void 0 : o.mhd);
    const c = o != null && o.mhd ? ` · MHD ${$t(/* @__PURE__ */ new Date(o.mhd + "T00:00"), i)}` : "";
    this._say(`${n("toast_bought", i, { name: s })} · ${r}${c}`);
  }
  /** A new item created while shopping: straight into the basket. */
  async _created(t) {
    if (this._wish) return this._fulfil(t);
    const e = this._scanInfo;
    this._scanInfo = void 0, await this._bought(t, void 0, e == null ? void 0 : e.mhd), this._say(n("toast_bought", this.lang, { name: t.name }), void 0, this._undoBuy(t.id));
  }
  /** Scanned at home because it ran out: stock down to the threshold, so it is missing. */
  async _toList(t) {
    var c;
    const e = this._byId(t);
    if (!e) return;
    const i = this.lang, s = e.name;
    if (e.status !== "aktiv") return this._say(n("toast_inactive", i, { name: s }));
    if (e.nachkauf === !1) return this._say(n("toast_stock_only", i, { name: s }));
    if ((c = this._snap) != null && c.missing.includes(t)) return this._say(n("toast_already_on_list", i, { name: s }));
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
    const { text: e, menge: i } = Kt(t);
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
    }}>▦ ${n("wish_scan", t)}</button>
        <input class="field" data-wish-q .value=${this._wishQ} placeholder=${n("search_items", t)}
          @input=${(o) => this._wishQ = o.target.value} />
        <div class="hits">${s.map((o) => l`<button class="row hit" data-wish-pick=${o.id} @click=${() => this._fulfil(o)}>
            ${Z(o, this.photoOf(o), 40)}<div class="txt"><div class="nm">${o.name}</div>
            <div class="sub">${n("have_target", t, { b: o.bestand, s: `${o.soll}${ht(o)}` })}</div></div><span class="addbtn">+</span></button>`)}</div>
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
    const t = this.lang, e = this._snap, i = new Set((e == null ? void 0 : e.basket) ?? []), s = ((e == null ? void 0 : e.items) ?? []).filter((c) => c.status === "aktiv"), r = this._q.trim().toLowerCase();
    let o;
    if (r) {
      const c = s.filter((h) => h.name.toLowerCase().includes(r) || (h.gruppe ?? "").toLowerCase().includes(r)).slice(0, 20);
      o = l`<div class="hits">
        ${c.map((h) => {
        var A;
        return l`<div class="row hit" data-hit=${h.id}>
          ${Z(h, this.photoOf(h), 44)}
          <div class="txt"><div class="nm">${h.name}</div>
            <div class="sub">${n("have_target", t, { b: h.bestand, s: h.soll })}</div></div>
          ${i.has(h.id) ? l`<span class="pill">${n("in_basket_pill", t)}</span>` : (A = h.korb_andere) != null && A.length ? l`<span class="pill who">${this._othersLabel(h)}</span>
                <button class="check addbtn" data-hit-add aria-label=${h.name} @click=${() => this._quickBuy(h)}>+</button>` : l`<button class="check addbtn" data-hit-add aria-label=${h.name} @click=${() => this._quickBuy(h)}>+</button>`}
        </div>`;
      })}
        <button class="btn create" data-create @click=${() => {
        this._prefill = { name: this._q.trim() }, this._fromSearch = !0, this._view = "add";
      }}>
          ${n("create_named", t, { q: this._q.trim() })}</button>
        <button class="btn create wishbtn" data-wish-add @click=${() => this._addWish(this._q)}>
          💭 ${n("wish_add", t, { q: Kt(this._q).text })}</button>
      </div>`;
    } else {
      const c = s.filter((h) => h.gekauft && !h.ean && !i.has(h.id)).sort((h, A) => (A.gekauft ?? "").localeCompare(h.gekauft ?? "")).slice(0, 10);
      o = c.length ? l`<div class="recent"><div class="section">${n("recent_bought", t)}</div>
            <div class="chips-wrap">${c.map((h) => l`<button class="chipx qb" data-recent=${h.id}
              @click=${() => this._quickBuy(h)}><span class="qs">${X(h.symbol)}</span> ${h.name}</button>`)}</div></div>` : g;
    }
    return l`<div class="searchpanel">
      <input class="field" data-search-input type="text" inputmode="search" enterkeyhint="search" autocomplete="off"
        autocapitalize="off" spellcheck="false" .value=${this._q} placeholder=${n("search_items", t)}
        @input=${(c) => this._q = c.target.value} />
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
    return t.days === "date" ? t.date : Wt(fe(/* @__PURE__ */ new Date(), t.days));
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
  _row(t, e) {
    const i = this.lang;
    return l`<div class="row ${e}" data-row=${t.id}>
      ${Z(t, this.photoOf(t), 52)}
      <div class="txt">
        <div class="nm">${t.name}</div>
        <div class="sub">${e === "basket" ? n("basket_now", i, { a: t.bestand, b: `${t.soll}${ht(t)}`, k: t.korb ?? 0 }) : t.einmal ? n("once_row", i, { s: `${t.soll}${ht(t)}` }) : n("have_target", i, { b: t.bestand, s: `${t.soll}${ht(t)}` })}${t.gebinde > 1 ? " · " + n("pack_of", i, { n: this._packs(t), g: t.gebinde }) : ""}</div>
        ${e === "basket" ? l`<nachschub-stepper compact data-basket-step .min=${0}
              .value=${Math.max(1, Math.round((t.korb ?? 1) / Math.max(1, t.gebinde)))}
              @change=${(s) => this._setBasket(t, s.detail)}></nachschub-stepper>` : g}
      </div>
      ${e === "missing" ? l`<div class="qty" data-qty @click=${() => this._amount = { item: t, n: this._packs(t) }}>${this._packs(t)}</div>` : g}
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
          ${Z(r, this.photoOf(r), 44)}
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
            ${Z(o, this.photoOf(o), 44)}
            <div class="txt"><div class="nm">${o.name}</div><div class="sub">Soll ${o.soll}</div></div>
            <nachschub-stepper compact .value=${o.bestand} .min=${0}
              @change=${async (c) => {
        await this.run(() => this.api.setStock(o.id, c.detail)) && s(o.id);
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
    var c;
    const t = this.lang, e = this._snap, i = (e == null ? void 0 : e.warn_tage) ?? 3, s = ((e == null ? void 0 : e.items) ?? []).filter((h) => h.status === "aktiv" && h.mhd && ut(h.mhd) <= i && h.bestand > 0).sort((h, A) => (h.mhd ?? "").localeCompare(A.mhd ?? ""))[0], r = e != null && e.shopping_finished_at ? new Date(e.shopping_finished_at) : null, o = r && !Number.isNaN(r.getTime());
    return l`<div class="lists empty" data-empty>
      <div class="big">${X("nachschub:tuete")}</div>
      <h2>${n("all_there", t)}</h2>
      <p>${n("all_there_hint", t)}</p>
      ${s ? l`<div class="info warn" data-soon>${Z(s, this.photoOf(s), 44)}
            <div><b>${n("expiry_soon", t, { name: s.name })}</b>
              <small>${((c = Oe(s.mhd, t)) == null ? void 0 : c.text) ?? $t(/* @__PURE__ */ new Date(s.mhd + "T00:00"), t)}</small></div></div>` : g}
      ${o ? l`<div class="info" data-last><div><b>${n("last_shopping", t, { d: $t(r, t) })}</b></div></div>` : g}
    </div>`;
  }
  _list() {
    this.lang;
    const t = this._snap, e = t ? t.missing.filter((S) => !this._taken(S)).map((S) => this._byId(S)).filter((S) => !!S) : [], i = e.filter((S) => this._visibleHere(S)), s = e.filter((S) => !this._visibleHere(S)), r = t ? t.basket.map((S) => this._byId(S)).filter((S) => !!S) : [], o = t ? (t.basket_andere ?? []).map((S) => this._byId(S)).filter((S) => !!S) : [], c = (t == null ? void 0 : t.wishes) ?? [], h = i.length + r.length + c.length, A = this._q.trim() !== "", E = h === 0 && s.length === 0 && o.length === 0 && c.length === 0;
    return l`<div class="lists">${this._searchPanel()}${A ? g : E ? this._empty() : this._content(i, s, r, o, c, h)}</div>`;
  }
  _content(t, e, i, s, r, o) {
    const c = this.lang, h = [...new Set(e.flatMap((D) => D.laeden))], A = /* @__PURE__ */ new Map();
    for (const D of t) A.set(D.gruppe ?? "", [...A.get(D.gruppe ?? "") ?? [], D]);
    const E = [...A.keys()].sort((D, R) => D === "" ? 1 : R === "" ? -1 : D.localeCompare(R)), S = E.some((D) => D !== "");
    return l`<div class="content">
      ${o > 0 ? l`<div class="prog" data-progress-card><b>${n("progress_n", c, { a: i.length, b: o })}</b>
            <div class="ibar"><i data-w=${Math.round(i.length / o * 100)}></i></div></div>` : g}
      ${r.length ? l`<div class="grp wishes-head"><span>${n("wishes", c)}</span><span>${r.length}</span></div>
            <div class="wish-list">${r.map((D) => this._wishRow(D))}</div>` : g}
      <div class="missing-list">${E.map((D) => l`<div class="grpblock">
        ${S ? l`<div class="grp"><span>${D || n("no_group", c)}</span><span>${A.get(D).length}</span></div>` : g}
        ${A.get(D).map((R) => this._row(R, "missing"))}</div>`)}</div>
      ${i.length || !s.length ? l`<div class="section">${n(s.length ? "in_basket_mine" : "in_basket", c)} (${i.length})</div>` : g}
      <div class="basket-list">${i.map((D) => this._row(D, "basket"))}</div>
      ${s.length ? l`<div class="section">${n("in_basket_others", c)} (${s.length})</div>
            <div class="others-list">${s.map((D) => l`<div class="row other" data-other=${D.id}>
              ${Z(D, this.photoOf(D), 44)}
              <div class="txt"><div class="nm">${D.name}</div>
                <div class="sub">${n("have_target", c, { b: D.bestand, s: D.soll })}</div></div>
              <span class="pill who">${this._othersLabel(D)}</span>
            </div>`)}</div>` : g}
      <div class="hidden-slot">
        ${e.length ? l`<div class="hidden-note"><span>${n("only_at", c, { n: e.length, shops: h.join(", ") })}</span>
              <button data-show-all @click=${() => this._setStore("")}>${n("show_all", c)}</button></div>` : g}
      </div></div>`;
  }
  render() {
    var o;
    const t = this.lang, e = this._snap, i = (e == null ? void 0 : e.shops) ?? [], s = (e == null ? void 0 : e.basket.length) ?? 0, r = (c, h, A, E = "") => l`<button class="mentry ${E}" data-menu-action=${c} @click=${() => {
      this._menu = !1, A();
    }}>
        <span class="mic" aria-hidden="true">${h}</span>
        <span class="mtxt"><span class="mt">${n(`menu_${c}`, t)}</span><span class="ms">${n(`menu_${c}_sub`, t)}</span></span>
      </button>`;
    return l`<div class="root">
      <div class="head">
        <h1>${n("shopping", t)}</h1>
        <div class="hbtns">
          <button class="menu-btn scanbuy" data-scan-buy aria-label=${n("scan_buy", t)} title=${n("scan_buy", t)}
            @click=${() => {
      this._menu = !1, this._view = "scanbuy";
    }}>${Zs}<span>${n("scan_buy_short", t)}</span></button>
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
            </div>` : g}
      </div>
      <div class="stores">
        ${i.length && this._view === "list" ? ["", ...i].map((c) => l`<button class="chipx ${this._store === c ? "on" : ""}" data-store=${c}
              @click=${() => this._setStore(c)}>${(c === "" ? n("all", t) : c) + this._countLabel(c)}</button>`) : g}
      </div>
      <div class="notices">
        ${this._connected ? g : l`<div class="banner">${n("disconnected", t)}</div>`}
        ${this._error ? l`<div class="error">${n("action_failed", t)}: ${this._error}</div>` : g}
        ${this._toast ? l`<div class="toast" data-toast><span>${this._toast.text}</span>
              ${this._toast.itemId ? l`<button data-toast-buy @click=${() => {
      const c = this._toast.itemId;
      this._toast = void 0;
      const h = this._byId(c);
      h && this._bought(h);
    }}>${n("buy_anyway", t)}</button>` : g}
              ${this._toast.undo ? l`<button data-toast-undo @click=${() => {
      const c = this._toast.undo;
      this._toast = void 0, c();
    }}>${n("undo", t)}</button>` : g}
              <button data-toast-close aria-label=${n("close", t)} @click=${() => this._toast = void 0}>✕</button></div>` : g}
      </div>
      <div class="body">
        ${this._view === "add" ? l`<nachschub-artikel-form .api=${this.api} .lang=${t} .groups=${Ht((e == null ? void 0 : e.items) ?? [])}
              .shops=${i} .prefill=${this._prefill} ?bought=${!!this._wish}
              @saved=${(c) => {
      this._wish ? this._fulfil(c.detail) : this._fromSearch && this._quickBuy(c.detail);
    }}
              @close=${() => {
      this._view = "list", this._fromSearch = !1, this._prefill = void 0, this._wish = void 0;
    }}></nachschub-artikel-form>` : this._view === "scanbuy" ? l`<nachschub-scan-flow .api=${this.api} .lang=${t} .items=${(e == null ? void 0 : e.items) ?? []} .shops=${i} mode="buy"
                @scan-info=${(c) => this._scanInfo = c.detail}
                @item-created=${(c) => void this._created(c.detail)}
                @item-scanned=${(c) => void this._scanned(c.detail)}
                .wishName=${((o = this._wish) == null ? void 0 : o.text) ?? ""}
                @close=${() => {
      this._view = "list", this._wish = void 0;
    }}></nachschub-scan-flow>` : this._view === "scanlist" ? l`<nachschub-scan-flow .api=${this.api} .lang=${t} .items=${(e == null ? void 0 : e.items) ?? []} .shops=${i} mode="list"
                @item-scanned=${(c) => void this._toList(c.detail)}
                @item-created=${(c) => this._say(n("toast_on_list", t, { name: c.detail.name }))}
                @close=${() => this._view = "list"}></nachschub-scan-flow>` : this._view === "scan" ? l`<nachschub-scan-flow .api=${this.api} .lang=${t} .items=${(e == null ? void 0 : e.items) ?? []} .shops=${i}
                @close=${() => this._view = "list"}></nachschub-scan-flow>` : this._view === "groups" ? l`<nachschub-group-sort .api=${this.api} .lang=${t}
                  @close=${(c) => {
      var h;
      this._view = "list", (h = c.detail) != null && h.n && this._say(n("group_done", t, { n: c.detail.n }));
    }}></nachschub-group-sort>` : this._view === "diag" ? l`<nachschub-scan-diag .api=${this.api} .lang=${t} @close=${() => this._view = "list"}></nachschub-scan-diag>` : this._view === "all" ? this._allItems() : this._view === "count" ? this._countView() : this._list()}
      </div>
      <div class="foot-slot">
        ${this._view === "list" ? l`<div class="foot"><div class="hint">${n("shopping_hint", t)}</div>
              <button class="btn primary finish" data-finish ?disabled=${!this._connected || s === 0}
                @click=${() => this._finish()}>${n("finish_shopping", t)}</button></div>` : g}
      </div>
      <div class="sheets">
        ${this._amount ? this._amountSheet() : g}
        ${this._mhd ? this._mhdSheet() : g}
        ${this._wish && this._view === "list" ? this._wishSheet() : g}
      </div>
    </div>`;
  }
  _amountSheet() {
    const t = this.lang, e = this._amount;
    return l`<nachschub-sheet @close=${() => this._amount = void 0}>
      <div class="amount">
        <div class="sheet-head">${Z(e.item, this.photoOf(e.item), 52)}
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
    const t = this.lang, e = this._mhd, i = [.../* @__PURE__ */ new Set([3, 5, 7, ...typeof e.days == "number" ? [e.days] : []])].sort((h, A) => h - A), s = this._mhdIso(), [r, o, c] = s.split("-").map(Number);
    return l`<nachschub-sheet @close=${() => this._mhd = void 0}>
      <div class="amount">
        <div class="sheet-head">${Z(e.item, this.photoOf(e.item), 52)}
          <div><div class="nm big">${e.item.name}</div><div class="sub">${n("expiry_q", t)}</div></div></div>
        <div class="chips-wrap">
          ${i.map((h) => l`<button class="chipx ${e.days === h ? "on" : ""}" data-days=${h}
            @click=${() => this._mhd = { ...e, days: h }}>${n("days_n", t, { n: h })}</button>`)}
          <button class="chipx ${e.days === "date" ? "on" : ""}" data-days="date"
            @click=${() => this._mhd = { ...e, days: "date" }}>${n("date", t)}</button>
        </div>
        ${e.days === "date" ? l`<input class="field" type="date" data-date .value=${e.date}
              @input=${(h) => this._mhd = { ...e, date: h.target.value }} />` : g}
        <div class="sub">${n("expiry_hint", t)}</div>
        <div class="row-actions">
          <button class="btn" data-skip @click=${() => this._mhd = void 0}>${n("skip", t)}</button>
          <button class="btn primary" data-save ?disabled=${!s} @click=${() => this._saveMhd()}>${n("accept_date", t, { d: $t(new Date(r, o - 1, c), t) })}</button>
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
ee.properties = {
  ...st.properties,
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
}, ee.styles = [
  rt,
  ot,
  j`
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
let Ee = ee;
customElements.define("nachschub-einkaufen-card", Ee);
const ie = class ie extends st {
  constructor() {
    super(), this._date = "";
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
    var e;
    const t = this._config.tage ?? 7;
    return (((e = this._snap) == null ? void 0 : e.items) ?? []).filter((i) => i.status === "aktiv").flatMap(
      (i) => {
        var s;
        return (s = i.chargen) != null && s.length ? i.chargen.filter((r) => r.mhd).map((r) => ({ item: i, mhd: r.mhd, menge: r.menge })) : i.mhd ? [{ item: i, mhd: i.mhd, menge: i.bestand }] : [];
      }
    ).filter((i) => t === void 0 || ut(i.mhd) <= t).sort((i, s) => i.mhd.localeCompare(s.mhd));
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
    const t = this.lang, e = this._rows(), i = e.map((o) => this._level(ut(o.mhd))), s = i.filter((o) => o === "red").length, r = i.filter((o) => o === "yellow").length;
    return l`<div class="root">
      <div class="head">
        <h1>${n("mhd_title", t)}</h1>
        <span class="counts">
          ${s ? l`<span class="pill red" data-count-due>${n("mhd_count_due", t, { n: s })}</span>` : g}
          ${r ? l`<span class="pill yellow" data-count-soon>${n("mhd_count_soon", t, { n: r })}</span>` : g}
        </span>
      </div>
      ${this._connected ? g : l`<div class="banner">${n("disconnected", t)}</div>`}
      ${this._error ? l`<div class="error">${n("action_failed", t)}: ${this._error}</div>` : g}
      <div class="list">
        ${e.length === 0 && this._snap ? l`<div class="empty" data-empty>${n("mhd_empty", t)}</div>` : g}
        ${e.map((o, c) => {
      const h = o.item, A = ut(o.mhd), E = h.einheit || n("pieces_short", t);
      return l`<button class="row ${i[c]}" data-row=${h.id} data-batch=${o.mhd} @click=${() => this._open(h, o.mhd)}>
            ${Z(h, this.photoOf(h), 40)}
            <span class="txt"><span class="nm">${h.name}</span>
              <span class="sub">${$t(De(o.mhd), t)}${this._ago(A)} · ${o.menge} ${E}</span></span>
            <span class="pill when ${i[c]}">${this._when(A)}</span></button>`;
    })}
      </div>
      ${this._edit ? this._sheet() : g}
    </div>`;
  }
  _sheet() {
    const t = this.lang, e = this._edit.item;
    return l`<nachschub-sheet @close=${() => this._edit = void 0}>
      <div class="edit">
        <div class="sheet-head">${Z(e, this.photoOf(e), 52)}<div class="nm big">${e.name}</div></div>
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
ie.properties = {
  ...st.properties,
  _edit: { state: !0 },
  _date: { state: !0 }
}, ie.styles = [
  rt,
  ot,
  j`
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
let Se = ie;
customElements.define("nachschub-mhd-card", Se);
const se = class se extends st {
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
    const e = this.lang, i = ut(t.mhd);
    return i < 0 ? n("expired", e) : i === 0 ? n("today", e) : i === 1 ? n("tomorrow", e) : n("mhd_in_days", e, { n: i });
  }
  _row(t) {
    var s;
    const e = t.mhd ? ut(t.mhd) : null, i = e === null ? "" : e <= 0 ? "red" : e <= (((s = this._snap) == null ? void 0 : s.warn_tage) ?? 3) ? "yellow" : "";
    return l`<div class="row" data-row=${t.id}>
      ${Z(t, this.photoOf(t), 36)}
      <span class="nm">${t.name}</span>
      <span class="mhd ${i}">${this._mhdText(t)}</span>
      <span class="cnt">${t.bestand}</span></div>`;
  }
  render() {
    var A;
    const t = this.lang, e = ((A = this._snap) == null ? void 0 : A.items.filter((E) => E.status === "aktiv")) ?? [], i = [...new Set(e.map((E) => E.gruppe).filter((E) => !!E))].sort((E, S) => E.localeCompare(S)), s = this._items(), r = /* @__PURE__ */ new Map();
    for (const E of s) {
      const S = E.gruppe ?? "";
      r.set(S, [...r.get(S) ?? [], E]);
    }
    const o = this._mhdFirst ? (E, S) => (E.mhd ?? "9999").localeCompare(S.mhd ?? "9999") || E.name.localeCompare(S.name) : (E, S) => E.name.localeCompare(S.name), c = [...r.keys()].sort((E, S) => E === "" ? 1 : S === "" ? -1 : E.localeCompare(S)), h = this._withEmpty ?? this._config.auch_leere ?? !1;
    return l`<div class="root">
      <div class="head"><h1>${n("stock_title", t)}</h1>
        <input class="field" data-q type="text" autocomplete="off" .value=${this._query}
          placeholder=${n("search", t)}
          @input=${(E) => this._query = E.target.value} /></div>
      <div class="chips">
        ${["", ...i].map((E) => l`<button class="chipx ${this._group === E ? "on" : ""}" data-group=${E}
          @click=${() => this._group = E}>${E === "" ? n("all_groups", t) : E}</button>`)}
        <button class="chipx ${h ? "on" : ""}" data-with-empty
          @click=${() => this._withEmpty = !h}>${n("with_empty", t)}</button>
        <button class="chipx ${this._mhdFirst ? "on" : ""}" data-mhd-first
          @click=${() => this._mhdFirst = !this._mhdFirst}>${n("mhd_first", t)}</button>
      </div>
      ${this._connected ? g : l`<div class="banner">${n("disconnected", t)}</div>`}
      <div class="list">
        ${this._snap && s.length === 0 ? l`<div class="empty" data-empty>${n("stock_empty", t)}</div>` : g}
        ${c.map((E) => l`<div class="grp" data-grp=${E}>
          <div class="gh">${E === "" ? n("no_group", t) : E}</div>
          ${(r.get(E) ?? []).sort(o).map((S) => this._row(S))}</div>`)}
      </div>
    </div>`;
  }
};
se.properties = {
  ...st.properties,
  _query: { state: !0 },
  _group: { state: !0 },
  _withEmpty: { state: !0 },
  _mhdFirst: { state: !0 }
}, se.styles = [
  rt,
  ot,
  j`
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
let Me = se;
customElements.define("nachschub-bestand-card", Me);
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
