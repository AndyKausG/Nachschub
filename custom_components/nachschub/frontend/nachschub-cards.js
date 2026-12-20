/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const It = globalThis, Se = It.ShadowRoot && (It.ShadyCSS === void 0 || It.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Me = Symbol(), qe = /* @__PURE__ */ new WeakMap();
let li = class {
  constructor(t, e, i) {
    if (this._$cssResult$ = !0, i !== Me) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (Se && t === void 0) {
      const i = e !== void 0 && e.length === 1;
      i && (t = qe.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), i && qe.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const Oi = (n) => new li(typeof n == "string" ? n : n + "", void 0, Me), j = (n, ...t) => {
  const e = n.length === 1 ? n[0] : t.reduce((i, s, r) => i + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + n[r + 1], n[0]);
  return new li(e, n, Me);
}, Ni = (n, t) => {
  if (Se) n.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const i = document.createElement("style"), s = It.litNonce;
    s !== void 0 && i.setAttribute("nonce", s), i.textContent = e.cssText, n.appendChild(i);
  }
}, Ue = Se ? (n) => n : (n) => n instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const i of t.cssRules) e += i.cssText;
  return Oi(e);
})(n) : n;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Ii, defineProperty: Pi, getOwnPropertyDescriptor: Ri, getOwnPropertyNames: Hi, getOwnPropertySymbols: Fi, getPrototypeOf: qi } = Object, ct = globalThis, je = ct.trustedTypes, Ui = je ? je.emptyScript : "", se = ct.reactiveElementPolyfillSupport, At = (n, t) => n, ce = { toAttribute(n, t) {
  switch (t) {
    case Boolean:
      n = n ? Ui : null;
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
} }, ci = (n, t) => !Ii(n, t), We = { attribute: !0, type: String, converter: ce, reflect: !1, useDefault: !1, hasChanged: ci };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), ct.litPropertyMetadata ?? (ct.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let bt = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = We) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const i = Symbol(), s = this.getPropertyDescriptor(t, i, e);
      s !== void 0 && Pi(this.prototype, t, s);
    }
  }
  static getPropertyDescriptor(t, e, i) {
    const { get: s, set: r } = Ri(this.prototype, t) ?? { get() {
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
    return this.elementProperties.get(t) ?? We;
  }
  static _$Ei() {
    if (this.hasOwnProperty(At("elementProperties"))) return;
    const t = qi(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(At("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(At("properties"))) {
      const e = this.properties, i = [...Hi(e), ...Fi(e)];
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
      for (const s of i) e.unshift(Ue(s));
    } else t !== void 0 && e.push(Ue(t));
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
    return Ni(t, this.constructor.elementStyles), t;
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
      const o = (((r = i.converter) == null ? void 0 : r.toAttribute) !== void 0 ? i.converter : ce).toAttribute(e, i.type);
      this._$Em = t, o == null ? this.removeAttribute(s) : this.setAttribute(s, o), this._$Em = null;
    }
  }
  _$AK(t, e) {
    var r, o;
    const i = this.constructor, s = i._$Eh.get(t);
    if (s !== void 0 && this._$Em !== s) {
      const d = i.getPropertyOptions(s), h = typeof d.converter == "function" ? { fromAttribute: d.converter } : ((r = d.converter) == null ? void 0 : r.fromAttribute) !== void 0 ? d.converter : ce;
      this._$Em = s;
      const S = h.fromAttribute(e, d.type);
      this[s] = S ?? ((o = this._$Ej) == null ? void 0 : o.get(s)) ?? S, this._$Em = null;
    }
  }
  requestUpdate(t, e, i, s = !1, r) {
    var o;
    if (t !== void 0) {
      const d = this.constructor;
      if (s === !1 && (r = this[t]), i ?? (i = d.getPropertyOptions(t)), !((i.hasChanged ?? ci)(r, e) || i.useDefault && i.reflect && r === ((o = this._$Ej) == null ? void 0 : o.get(t)) && !this.hasAttribute(d._$Eu(t, i)))) return;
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
        const { wrapped: d } = o, h = this[r];
        d !== !0 || this._$AL.has(r) || h === void 0 || this.C(r, void 0, o, h);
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
bt.elementStyles = [], bt.shadowRootOptions = { mode: "open" }, bt[At("elementProperties")] = /* @__PURE__ */ new Map(), bt[At("finalized")] = /* @__PURE__ */ new Map(), se == null || se({ ReactiveElement: bt }), (ct.reactiveElementVersions ?? (ct.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Et = globalThis, Ke = (n) => n, Rt = Et.trustedTypes, Ge = Rt ? Rt.createPolicy("lit-html", { createHTML: (n) => n }) : void 0, hi = "$lit$", lt = `lit$${Math.random().toFixed(9).slice(2)}$`, di = "?" + lt, ji = `<${di}>`, gt = document, Mt = () => gt.createComment(""), Ct = (n) => n === null || typeof n != "object" && typeof n != "function", Ce = Array.isArray, Wi = (n) => Ce(n) || typeof (n == null ? void 0 : n[Symbol.iterator]) == "function", ae = `[ 	
\f\r]`, $t = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Ve = /-->/g, Ze = />/g, ut = RegExp(`>|${ae}(?:([^\\s"'>=/]+)(${ae}*=${ae}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Qe = /'/g, Ye = /"/g, ui = /^(?:script|style|textarea|title)$/i, Ki = (n) => (t, ...e) => ({ _$litType$: n, strings: t, values: e }), l = Ki(1), dt = Symbol.for("lit-noChange"), v = Symbol.for("lit-nothing"), Je = /* @__PURE__ */ new WeakMap(), pt = gt.createTreeWalker(gt, 129);
function pi(n, t) {
  if (!Ce(n) || !n.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Ge !== void 0 ? Ge.createHTML(t) : t;
}
const Gi = (n, t) => {
  const e = n.length - 1, i = [];
  let s, r = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = $t;
  for (let d = 0; d < e; d++) {
    const h = n[d];
    let S, M, E = -1, O = 0;
    for (; O < h.length && (o.lastIndex = O, M = o.exec(h), M !== null); ) O = o.lastIndex, o === $t ? M[1] === "!--" ? o = Ve : M[1] !== void 0 ? o = Ze : M[2] !== void 0 ? (ui.test(M[2]) && (s = RegExp("</" + M[2], "g")), o = ut) : M[3] !== void 0 && (o = ut) : o === ut ? M[0] === ">" ? (o = s ?? $t, E = -1) : M[1] === void 0 ? E = -2 : (E = o.lastIndex - M[2].length, S = M[1], o = M[3] === void 0 ? ut : M[3] === '"' ? Ye : Qe) : o === Ye || o === Qe ? o = ut : o === Ve || o === Ze ? o = $t : (o = ut, s = void 0);
    const F = o === ut && n[d + 1].startsWith("/>") ? " " : "";
    r += o === $t ? h + ji : E >= 0 ? (i.push(S), h.slice(0, E) + hi + h.slice(E) + lt + F) : h + lt + (E === -2 ? d : F);
  }
  return [pi(n, r + (n[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), i];
};
class zt {
  constructor({ strings: t, _$litType$: e }, i) {
    let s;
    this.parts = [];
    let r = 0, o = 0;
    const d = t.length - 1, h = this.parts, [S, M] = Gi(t, e);
    if (this.el = zt.createElement(S, i), pt.currentNode = this.el.content, e === 2 || e === 3) {
      const E = this.el.content.firstChild;
      E.replaceWith(...E.childNodes);
    }
    for (; (s = pt.nextNode()) !== null && h.length < d; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const E of s.getAttributeNames()) if (E.endsWith(hi)) {
          const O = M[o++], F = s.getAttribute(E).split(lt), W = /([.?@])?(.*)/.exec(O);
          h.push({ type: 1, index: r, name: W[2], strings: F, ctor: W[1] === "." ? Zi : W[1] === "?" ? Qi : W[1] === "@" ? Yi : ee }), s.removeAttribute(E);
        } else E.startsWith(lt) && (h.push({ type: 6, index: r }), s.removeAttribute(E));
        if (ui.test(s.tagName)) {
          const E = s.textContent.split(lt), O = E.length - 1;
          if (O > 0) {
            s.textContent = Rt ? Rt.emptyScript : "";
            for (let F = 0; F < O; F++) s.append(E[F], Mt()), pt.nextNode(), h.push({ type: 2, index: ++r });
            s.append(E[O], Mt());
          }
        }
      } else if (s.nodeType === 8) if (s.data === di) h.push({ type: 2, index: r });
      else {
        let E = -1;
        for (; (E = s.data.indexOf(lt, E + 1)) !== -1; ) h.push({ type: 7, index: r }), E += lt.length - 1;
      }
      r++;
    }
  }
  static createElement(t, e) {
    const i = gt.createElement("template");
    return i.innerHTML = t, i;
  }
}
function kt(n, t, e = n, i) {
  var o, d;
  if (t === dt) return t;
  let s = i !== void 0 ? (o = e._$Co) == null ? void 0 : o[i] : e._$Cl;
  const r = Ct(t) ? void 0 : t._$litDirective$;
  return (s == null ? void 0 : s.constructor) !== r && ((d = s == null ? void 0 : s._$AO) == null || d.call(s, !1), r === void 0 ? s = void 0 : (s = new r(n), s._$AT(n, e, i)), i !== void 0 ? (e._$Co ?? (e._$Co = []))[i] = s : e._$Cl = s), s !== void 0 && (t = kt(n, s._$AS(n, t.values), s, i)), t;
}
class Vi {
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
    const { el: { content: e }, parts: i } = this._$AD, s = ((t == null ? void 0 : t.creationScope) ?? gt).importNode(e, !0);
    pt.currentNode = s;
    let r = pt.nextNode(), o = 0, d = 0, h = i[0];
    for (; h !== void 0; ) {
      if (o === h.index) {
        let S;
        h.type === 2 ? S = new Bt(r, r.nextSibling, this, t) : h.type === 1 ? S = new h.ctor(r, h.name, h.strings, this, t) : h.type === 6 && (S = new Ji(r, this, t)), this._$AV.push(S), h = i[++d];
      }
      o !== (h == null ? void 0 : h.index) && (r = pt.nextNode(), o++);
    }
    return pt.currentNode = gt, s;
  }
  p(t) {
    let e = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(t, i, e), e += i.strings.length - 2) : i._$AI(t[e])), e++;
  }
}
class Bt {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, e, i, s) {
    this.type = 2, this._$AH = v, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = i, this.options = s, this._$Cv = (s == null ? void 0 : s.isConnected) ?? !0;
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
    t = kt(this, t, e), Ct(t) ? t === v || t == null || t === "" ? (this._$AH !== v && this._$AR(), this._$AH = v) : t !== this._$AH && t !== dt && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Wi(t) ? this.k(t) : this._(t);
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
    const { values: e, _$litType$: i } = t, s = typeof i == "number" ? this._$AC(t) : (i.el === void 0 && (i.el = zt.createElement(pi(i.h, i.h[0]), this.options)), i);
    if (((r = this._$AH) == null ? void 0 : r._$AD) === s) this._$AH.p(e);
    else {
      const o = new Vi(s, this), d = o.u(this.options);
      o.p(e), this.T(d), this._$AH = o;
    }
  }
  _$AC(t) {
    let e = Je.get(t.strings);
    return e === void 0 && Je.set(t.strings, e = new zt(t)), e;
  }
  k(t) {
    Ce(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let i, s = 0;
    for (const r of t) s === e.length ? e.push(i = new Bt(this.O(Mt()), this.O(Mt()), this, this.options)) : i = e[s], i._$AI(r), s++;
    s < e.length && (this._$AR(i && i._$AB.nextSibling, s), e.length = s);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, e); t !== this._$AB; ) {
      const s = Ke(t).nextSibling;
      Ke(t).remove(), t = s;
    }
  }
  setConnected(t) {
    var e;
    this._$AM === void 0 && (this._$Cv = t, (e = this._$AP) == null || e.call(this, t));
  }
}
class ee {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, i, s, r) {
    this.type = 1, this._$AH = v, this._$AN = void 0, this.element = t, this.name = e, this._$AM = s, this.options = r, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = v;
  }
  _$AI(t, e = this, i, s) {
    const r = this.strings;
    let o = !1;
    if (r === void 0) t = kt(this, t, e, 0), o = !Ct(t) || t !== this._$AH && t !== dt, o && (this._$AH = t);
    else {
      const d = t;
      let h, S;
      for (t = r[0], h = 0; h < r.length - 1; h++) S = kt(this, d[i + h], e, h), S === dt && (S = this._$AH[h]), o || (o = !Ct(S) || S !== this._$AH[h]), S === v ? t = v : t !== v && (t += (S ?? "") + r[h + 1]), this._$AH[h] = S;
    }
    o && !s && this.j(t);
  }
  j(t) {
    t === v ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class Zi extends ee {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === v ? void 0 : t;
  }
}
class Qi extends ee {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== v);
  }
}
class Yi extends ee {
  constructor(t, e, i, s, r) {
    super(t, e, i, s, r), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = kt(this, t, e, 0) ?? v) === dt) return;
    const i = this._$AH, s = t === v && i !== v || t.capture !== i.capture || t.once !== i.once || t.passive !== i.passive, r = t !== v && (i === v || s);
    s && this.element.removeEventListener(this.name, this, i), r && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var e;
    typeof this._$AH == "function" ? this._$AH.call(((e = this.options) == null ? void 0 : e.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Ji {
  constructor(t, e, i) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    kt(this, t);
  }
}
const ne = Et.litHtmlPolyfillSupport;
ne == null || ne(zt, Bt), (Et.litHtmlVersions ?? (Et.litHtmlVersions = [])).push("3.3.3");
const Xi = (n, t, e) => {
  const i = (e == null ? void 0 : e.renderBefore) ?? t;
  let s = i._$litPart$;
  if (s === void 0) {
    const r = (e == null ? void 0 : e.renderBefore) ?? null;
    i._$litPart$ = s = new Bt(t.insertBefore(Mt(), r), r, void 0, e ?? {});
  }
  return s._$AI(n), s;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ft = globalThis;
let Q = class extends bt {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Xi(e, this.renderRoot, this.renderOptions);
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
var oi;
Q._$litElement$ = !0, Q.finalized = !0, (oi = ft.litElementHydrateSupport) == null || oi.call(ft, { LitElement: Q });
const re = ft.litElementPolyfillSupport;
re == null || re({ LitElement: Q });
(ft.litElementVersions ?? (ft.litElementVersions = [])).push("4.2.2");
const Xe = "nachschub";
class vt extends Error {
  constructor() {
    super("not connected"), this.name = "NotConnectedError";
  }
}
class ti {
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
    if (!this.connected) throw new vt();
    return this.hass.callService(Xe, t, e);
  }
  async callResponse(t, e) {
    if (!this.connected) throw new vt();
    return (await this.hass.callWS({
      type: "call_service",
      domain: Xe,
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
class ts {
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
async function fi(n, t = 256, e = 0.8) {
  const i = await createImageBitmap(n), s = Math.min(1, t / Math.max(i.width, i.height)), r = document.createElement("canvas");
  return r.width = Math.round(i.width * s), r.height = Math.round(i.height * s), r.getContext("2d").drawImage(i, 0, 0, r.width, r.height), r.toDataURL("image/jpeg", e);
}
const Ne = class Ne extends Q {
  constructor() {
    super(), this._config = {}, this.photos = new ts(), this._subscribing = !1, this._wasConnected = !1, this._error = "", this._connected = !0;
    for (const t of ["keydown", "keyup", "keypress"])
      this.addEventListener(t, (e) => {
        const i = e.composedPath()[0];
        i && (i.tagName === "INPUT" || i.tagName === "TEXTAREA") && e.stopPropagation();
      });
  }
  setConfig(t) {
    this._config = t ?? {}, this.api && (this.api = new ti(this.api.hass, this._config.geraet, this._config.person), this._unsub && this._subscribe());
  }
  getCardSize() {
    return 6;
  }
  set hass(t) {
    this.api ? this.api.hass = t : this.api = new ti(t, this._config.geraet, this._config.person);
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
Ne.properties = {
  _snap: { state: !0 },
  _error: { state: !0 },
  _connected: { state: !0 }
};
let tt = Ne;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const gi = { ATTRIBUTE: 1, CHILD: 2 }, ze = (n) => (...t) => ({ _$litDirective$: n, values: t });
let _i = class {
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
class Ht extends _i {
  constructor(t) {
    if (super(t), this.it = v, t.type !== gi.CHILD) throw Error(this.constructor.directiveName + "() can only be used in child bindings");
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
Ht.directiveName = "unsafeHTML", Ht.resultType = 1;
const es = ze(Ht);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
let he = class extends Ht {
};
he.directiveName = "unsafeSVG", he.resultType = 2;
const is = ze(he), Te = {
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
}, yt = "nachschub:", ss = {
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
}, Ft = "📦";
function st(n) {
  const t = n ?? "";
  if (!t.startsWith(yt)) return t;
  const e = Te[t.slice(yt.length)];
  return e ? l`<svg viewBox="0 0 64 64" width="1em" height="1em" style="display:inline-block;vertical-align:-0.12em" aria-hidden="true">${is(e)}</svg>` : Ft;
}
const as = [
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
], ns = (n) => n.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
function rs(...n) {
  const t = ns(n.filter(Boolean).join(" "));
  if (!t.trim()) return null;
  const e = as.find(([i]) => i.test(t));
  return e ? yt + e[1] : null;
}
const os = {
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
}, ei = {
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
function a(n, t = "en", e = {}) {
  let s = (t.startsWith("de") ? os : ei)[n] ?? ei[n] ?? n;
  for (const [r, o] of Object.entries(e)) s = s.replace(`{${r}}`, String(o));
  return s;
}
const ls = 864e5, qt = (n) => `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`;
function Be(n) {
  const [t, e, i] = n.split("-").map(Number);
  return new Date(t, e - 1, i);
}
function de(n, t) {
  return new Date(n.getFullYear(), n.getMonth(), n.getDate() + t);
}
function ht(n, t = /* @__PURE__ */ new Date()) {
  const e = new Date(t.getFullYear(), t.getMonth(), t.getDate());
  return Math.round((Be(n).getTime() - e.getTime()) / ls);
}
function Le(n, t, e = /* @__PURE__ */ new Date()) {
  if (!n) return;
  const i = ht(n, e);
  if (i < 0) return { text: a("expired", t), level: "red" };
  if (i === 0) return { text: a("today", t), level: "red" };
  if (i === 1) return { text: a("tomorrow", t), level: "yellow" };
  if (i === 2) return { text: a("in_days", t, { n: 2 }), level: "yellow" };
}
function xt(n, t) {
  return `${new Intl.DateTimeFormat(t.startsWith("de") ? "de-DE" : "en-GB", {
    weekday: "short"
  }).format(n).replace(".", "")} ${String(n.getDate()).padStart(2, "0")}.${String(n.getMonth() + 1).padStart(2, "0")}.`;
}
const V = (n) => n.nachkauf !== !1, De = (n) => V(n) && n.bestand <= n.schwelle, cs = (n) => Math.max(0, Math.min(1, n.bestand / Math.max(1, n.soll))), hs = (n) => n.filter((t) => t.status === "aktiv");
function Pt(n) {
  return [
    ...new Set(n.map((t) => t.gruppe).filter((t) => !!t))
  ].sort((t, e) => t.localeCompare(e));
}
function Tt(n) {
  if (!/^\d+$/.test(n) || ![8, 12, 13, 14].includes(n.length)) return !1;
  const t = [...n].map(Number), e = t.pop();
  return (10 - t.reverse().reduce((s, r, o) => s + r * (o % 2 === 0 ? 3 : 1), 0) % 10) % 10 === e;
}
const wt = (n) => n.einheit ? ` ${n.einheit}` : "", mi = ["Bund", "Netz", "Laib", "Portion", "Glas", "Beutel", "Dose", "Flasche", "Packung", "Kopf", "Schale"];
function Ut(n) {
  const t = n.trim().replace(/\s+/g, " ");
  let e = /^(\d{1,3})(?:\s*[x×*]\s*|\s+)(\S.*)$/i.exec(t);
  return e && !/^\d/.test(e[2]) ? { menge: Math.max(1, Number(e[1])), text: e[2].trim() } : (e = /^(.*\S)\s*[x×*]\s*(\d{1,3})$/i.exec(t), e ? { menge: Math.max(1, Number(e[2])), text: e[1].trim() } : { menge: 1, text: t });
}
function ds(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
var bi = { exports: {} };
(function(n, t) {
  var e = function() {
    var i = function(z, B) {
      var w = 236, A = 17, f = z, y = r[B], u = null, c = 0, $ = null, x = [], k = {}, I = function(g, _) {
        c = f * 4 + 17, u = function(p) {
          for (var m = new Array(p), b = 0; b < p; b += 1) {
            m[b] = new Array(p);
            for (var C = 0; C < p; C += 1)
              m[b][C] = null;
          }
          return m;
        }(c), P(0, 0), P(c - 7, 0), P(0, c - 7), K(), q(), et(g, _), f >= 7 && X(g), $ == null && ($ = Li(f, y, x)), it($, _);
      }, P = function(g, _) {
        for (var p = -1; p <= 7; p += 1)
          if (!(g + p <= -1 || c <= g + p))
            for (var m = -1; m <= 7; m += 1)
              _ + m <= -1 || c <= _ + m || (0 <= p && p <= 6 && (m == 0 || m == 6) || 0 <= m && m <= 6 && (p == 0 || p == 6) || 2 <= p && p <= 4 && 2 <= m && m <= 4 ? u[g + p][_ + m] = !0 : u[g + p][_ + m] = !1);
      }, R = function() {
        for (var g = 0, _ = 0, p = 0; p < 8; p += 1) {
          I(!0, p);
          var m = d.getLostPoint(k);
          (p == 0 || g > m) && (g = m, _ = p);
        }
        return _;
      }, q = function() {
        for (var g = 8; g < c - 8; g += 1)
          u[g][6] == null && (u[g][6] = g % 2 == 0);
        for (var _ = 8; _ < c - 8; _ += 1)
          u[6][_] == null && (u[6][_] = _ % 2 == 0);
      }, K = function() {
        for (var g = d.getPatternPosition(f), _ = 0; _ < g.length; _ += 1)
          for (var p = 0; p < g.length; p += 1) {
            var m = g[_], b = g[p];
            if (u[m][b] == null)
              for (var C = -2; C <= 2; C += 1)
                for (var D = -2; D <= 2; D += 1)
                  C == -2 || C == 2 || D == -2 || D == 2 || C == 0 && D == 0 ? u[m + C][b + D] = !0 : u[m + C][b + D] = !1;
          }
      }, X = function(g) {
        for (var _ = d.getBCHTypeNumber(f), p = 0; p < 18; p += 1) {
          var m = !g && (_ >> p & 1) == 1;
          u[Math.floor(p / 3)][p % 3 + c - 8 - 3] = m;
        }
        for (var p = 0; p < 18; p += 1) {
          var m = !g && (_ >> p & 1) == 1;
          u[p % 3 + c - 8 - 3][Math.floor(p / 3)] = m;
        }
      }, et = function(g, _) {
        for (var p = y << 3 | _, m = d.getBCHTypeInfo(p), b = 0; b < 15; b += 1) {
          var C = !g && (m >> b & 1) == 1;
          b < 6 ? u[b][8] = C : b < 8 ? u[b + 1][8] = C : u[c - 15 + b][8] = C;
        }
        for (var b = 0; b < 15; b += 1) {
          var C = !g && (m >> b & 1) == 1;
          b < 8 ? u[8][c - b - 1] = C : b < 9 ? u[8][15 - b - 1 + 1] = C : u[8][15 - b - 1] = C;
        }
        u[c - 8][8] = !g;
      }, it = function(g, _) {
        for (var p = -1, m = c - 1, b = 7, C = 0, D = d.getMaskFunction(_), L = c - 1; L > 0; L -= 2)
          for (L == 6 && (L -= 1); ; ) {
            for (var H = 0; H < 2; H += 1)
              if (u[m][L - H] == null) {
                var U = !1;
                C < g.length && (U = (g[C] >>> b & 1) == 1);
                var N = D(m, L - H);
                N && (U = !U), u[m][L - H] = U, b -= 1, b == -1 && (C += 1, b = 7);
              }
            if (m += p, m < 0 || c <= m) {
              m -= p, p = -p;
              break;
            }
          }
      }, _t = function(g, _) {
        for (var p = 0, m = 0, b = 0, C = new Array(_.length), D = new Array(_.length), L = 0; L < _.length; L += 1) {
          var H = _[L].dataCount, U = _[L].totalCount - H;
          m = Math.max(m, H), b = Math.max(b, U), C[L] = new Array(H);
          for (var N = 0; N < C[L].length; N += 1)
            C[L][N] = 255 & g.getBuffer()[N + p];
          p += H;
          var Y = d.getErrorCorrectPolynomial(U), J = S(C[L], Y.getLength() - 1), Re = J.mod(Y);
          D[L] = new Array(Y.getLength() - 1);
          for (var N = 0; N < D[L].length; N += 1) {
            var He = N + Re.getLength() - D[L].length;
            D[L][N] = He >= 0 ? Re.getAt(He) : 0;
          }
        }
        for (var Fe = 0, N = 0; N < _.length; N += 1)
          Fe += _[N].totalCount;
        for (var ie = new Array(Fe), Ot = 0, N = 0; N < m; N += 1)
          for (var L = 0; L < _.length; L += 1)
            N < C[L].length && (ie[Ot] = C[L][N], Ot += 1);
        for (var N = 0; N < b; N += 1)
          for (var L = 0; L < _.length; L += 1)
            N < D[L].length && (ie[Ot] = D[L][N], Ot += 1);
        return ie;
      }, Li = function(g, _, p) {
        for (var m = M.getRSBlocks(g, _), b = E(), C = 0; C < p.length; C += 1) {
          var D = p[C];
          b.put(D.getMode(), 4), b.put(D.getLength(), d.getLengthInBits(D.getMode(), g)), D.write(b);
        }
        for (var L = 0, C = 0; C < m.length; C += 1)
          L += m[C].dataCount;
        if (b.getLengthInBits() > L * 8)
          throw "code length overflow. (" + b.getLengthInBits() + ">" + L * 8 + ")";
        for (b.getLengthInBits() + 4 <= L * 8 && b.put(0, 4); b.getLengthInBits() % 8 != 0; )
          b.putBit(!1);
        for (; !(b.getLengthInBits() >= L * 8 || (b.put(w, 8), b.getLengthInBits() >= L * 8)); )
          b.put(A, 8);
        return _t(b, m);
      };
      k.addData = function(g, _) {
        _ = _ || "Byte";
        var p = null;
        switch (_) {
          case "Numeric":
            p = O(g);
            break;
          case "Alphanumeric":
            p = F(g);
            break;
          case "Byte":
            p = W(g);
            break;
          case "Kanji":
            p = rt(g);
            break;
          default:
            throw "mode:" + _;
        }
        x.push(p), $ = null;
      }, k.isDark = function(g, _) {
        if (g < 0 || c <= g || _ < 0 || c <= _)
          throw g + "," + _;
        return u[g][_];
      }, k.getModuleCount = function() {
        return c;
      }, k.make = function() {
        if (f < 1) {
          for (var g = 1; g < 40; g++) {
            for (var _ = M.getRSBlocks(g, y), p = E(), m = 0; m < x.length; m++) {
              var b = x[m];
              p.put(b.getMode(), 4), p.put(b.getLength(), d.getLengthInBits(b.getMode(), g)), b.write(p);
            }
            for (var C = 0, m = 0; m < _.length; m++)
              C += _[m].dataCount;
            if (p.getLengthInBits() <= C * 8)
              break;
          }
          f = g;
        }
        I(!1, R());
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
        var C = k.getModuleCount() * g + _ * 2, D, L, H, U, N = "", Y;
        for (Y = "l" + g + ",0 0," + g + " -" + g + ",0 0,-" + g + "z ", N += '<svg version="1.1" xmlns="http://www.w3.org/2000/svg"', N += b.scalable ? "" : ' width="' + C + 'px" height="' + C + 'px"', N += ' viewBox="0 0 ' + C + " " + C + '" ', N += ' preserveAspectRatio="xMinYMin meet"', N += m.text || p.text ? ' role="img" aria-labelledby="' + mt([m.id, p.id].join(" ").trim()) + '"' : "", N += ">", N += m.text ? '<title id="' + mt(m.id) + '">' + mt(m.text) + "</title>" : "", N += p.text ? '<description id="' + mt(p.id) + '">' + mt(p.text) + "</description>" : "", N += '<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>', N += '<path d="', H = 0; H < k.getModuleCount(); H += 1)
          for (U = H * g + _, D = 0; D < k.getModuleCount(); D += 1)
            k.isDark(H, D) && (L = D * g + _, N += "M" + L + "," + U + Y);
        return N += '" stroke="transparent" fill="black"/>', N += "</svg>", N;
      }, k.createDataURL = function(g, _) {
        g = g || 2, _ = typeof _ > "u" ? g * 4 : _;
        var p = k.getModuleCount() * g + _ * 2, m = _, b = p - _;
        return ot(p, p, function(C, D) {
          if (m <= C && C < b && m <= D && D < b) {
            var L = Math.floor((C - m) / g), H = Math.floor((D - m) / g);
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
      }, Di = function(g) {
        var _ = 1;
        g = typeof g > "u" ? _ * 2 : g;
        var p = k.getModuleCount() * _ + g * 2, m = g, b = p - g, C, D, L, H, U, N = {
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
        for (C = 0; C < p; C += 2) {
          for (L = Math.floor((C - m) / _), H = Math.floor((C + 1 - m) / _), D = 0; D < p; D += 1)
            U = "█", m <= D && D < b && m <= C && C < b && k.isDark(L, Math.floor((D - m) / _)) && (U = " "), m <= D && D < b && m <= C + 1 && C + 1 < b && k.isDark(H, Math.floor((D - m) / _)) ? U += " " : U += "█", J += g < 1 && C + 1 >= b ? Y[U] : N[U];
          J += `
`;
        }
        return p % 2 && g > 0 ? J.substring(0, J.length - p - 1) + Array(p + 1).join("▀") : J.substring(0, J.length - 1);
      };
      return k.createASCII = function(g, _) {
        if (g = g || 1, g < 2)
          return Di(_);
        g -= 1, _ = typeof _ > "u" ? g * 2 : _;
        var p = k.getModuleCount() * g + _ * 2, m = _, b = p - _, C, D, L, H, U = Array(g + 1).join("██"), N = Array(g + 1).join("  "), Y = "", J = "";
        for (C = 0; C < p; C += 1) {
          for (L = Math.floor((C - m) / g), J = "", D = 0; D < p; D += 1)
            H = 1, m <= D && D < b && m <= C && C < b && k.isDark(L, Math.floor((D - m) / g)) && (H = 0), J += H ? U : N;
          for (L = 0; L < g; L += 1)
            Y += J + `
`;
        }
        return Y.substring(0, Y.length - 1);
      }, k.renderTo2dContext = function(g, _) {
        _ = _ || 2;
        for (var p = k.getModuleCount(), m = 0; m < p; m++)
          for (var b = 0; b < p; b++)
            g.fillStyle = k.isDark(m, b) ? "black" : "white", g.fillRect(m * _, b * _, _, _);
      }, k;
    };
    i.stringToBytesFuncs = {
      default: function(z) {
        for (var B = [], w = 0; w < z.length; w += 1) {
          var A = z.charCodeAt(w);
          B.push(A & 255);
        }
        return B;
      }
    }, i.stringToBytes = i.stringToBytesFuncs.default, i.createStringToBytes = function(z, B) {
      var w = function() {
        for (var f = Dt(z), y = function() {
          var q = f.read();
          if (q == -1) throw "eof";
          return q;
        }, u = 0, c = {}; ; ) {
          var $ = f.read();
          if ($ == -1) break;
          var x = y(), k = y(), I = y(), P = String.fromCharCode($ << 8 | x), R = k << 8 | I;
          c[P] = R, u += 1;
        }
        if (u != B)
          throw u + " != " + B;
        return c;
      }(), A = 63;
      return function(f) {
        for (var y = [], u = 0; u < f.length; u += 1) {
          var c = f.charCodeAt(u);
          if (c < 128)
            y.push(c);
          else {
            var $ = w[f.charAt(u)];
            typeof $ == "number" ? ($ & 255) == $ ? y.push($) : (y.push($ >>> 8), y.push($ & 255)) : y.push(A);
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
    }, d = function() {
      var z = [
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
      ], B = 1335, w = 7973, A = 21522, f = {}, y = function(u) {
        for (var c = 0; u != 0; )
          c += 1, u >>>= 1;
        return c;
      };
      return f.getBCHTypeInfo = function(u) {
        for (var c = u << 10; y(c) - y(B) >= 0; )
          c ^= B << y(c) - y(B);
        return (u << 10 | c) ^ A;
      }, f.getBCHTypeNumber = function(u) {
        for (var c = u << 12; y(c) - y(w) >= 0; )
          c ^= w << y(c) - y(w);
        return u << 12 | c;
      }, f.getPatternPosition = function(u) {
        return z[u - 1];
      }, f.getMaskFunction = function(u) {
        switch (u) {
          case o.PATTERN000:
            return function(c, $) {
              return (c + $) % 2 == 0;
            };
          case o.PATTERN001:
            return function(c, $) {
              return c % 2 == 0;
            };
          case o.PATTERN010:
            return function(c, $) {
              return $ % 3 == 0;
            };
          case o.PATTERN011:
            return function(c, $) {
              return (c + $) % 3 == 0;
            };
          case o.PATTERN100:
            return function(c, $) {
              return (Math.floor(c / 2) + Math.floor($ / 3)) % 2 == 0;
            };
          case o.PATTERN101:
            return function(c, $) {
              return c * $ % 2 + c * $ % 3 == 0;
            };
          case o.PATTERN110:
            return function(c, $) {
              return (c * $ % 2 + c * $ % 3) % 2 == 0;
            };
          case o.PATTERN111:
            return function(c, $) {
              return (c * $ % 3 + (c + $) % 2) % 2 == 0;
            };
          default:
            throw "bad maskPattern:" + u;
        }
      }, f.getErrorCorrectPolynomial = function(u) {
        for (var c = S([1], 0), $ = 0; $ < u; $ += 1)
          c = c.multiply(S([1, h.gexp($)], 0));
        return c;
      }, f.getLengthInBits = function(u, c) {
        if (1 <= c && c < 10)
          switch (u) {
            case s.MODE_NUMBER:
              return 10;
            case s.MODE_ALPHA_NUM:
              return 9;
            case s.MODE_8BIT_BYTE:
              return 8;
            case s.MODE_KANJI:
              return 8;
            default:
              throw "mode:" + u;
          }
        else if (c < 27)
          switch (u) {
            case s.MODE_NUMBER:
              return 12;
            case s.MODE_ALPHA_NUM:
              return 11;
            case s.MODE_8BIT_BYTE:
              return 16;
            case s.MODE_KANJI:
              return 10;
            default:
              throw "mode:" + u;
          }
        else if (c < 41)
          switch (u) {
            case s.MODE_NUMBER:
              return 14;
            case s.MODE_ALPHA_NUM:
              return 13;
            case s.MODE_8BIT_BYTE:
              return 16;
            case s.MODE_KANJI:
              return 12;
            default:
              throw "mode:" + u;
          }
        else
          throw "type:" + c;
      }, f.getLostPoint = function(u) {
        for (var c = u.getModuleCount(), $ = 0, x = 0; x < c; x += 1)
          for (var k = 0; k < c; k += 1) {
            for (var I = 0, P = u.isDark(x, k), R = -1; R <= 1; R += 1)
              if (!(x + R < 0 || c <= x + R))
                for (var q = -1; q <= 1; q += 1)
                  k + q < 0 || c <= k + q || R == 0 && q == 0 || P == u.isDark(x + R, k + q) && (I += 1);
            I > 5 && ($ += 3 + I - 5);
          }
        for (var x = 0; x < c - 1; x += 1)
          for (var k = 0; k < c - 1; k += 1) {
            var K = 0;
            u.isDark(x, k) && (K += 1), u.isDark(x + 1, k) && (K += 1), u.isDark(x, k + 1) && (K += 1), u.isDark(x + 1, k + 1) && (K += 1), (K == 0 || K == 4) && ($ += 3);
          }
        for (var x = 0; x < c; x += 1)
          for (var k = 0; k < c - 6; k += 1)
            u.isDark(x, k) && !u.isDark(x, k + 1) && u.isDark(x, k + 2) && u.isDark(x, k + 3) && u.isDark(x, k + 4) && !u.isDark(x, k + 5) && u.isDark(x, k + 6) && ($ += 40);
        for (var k = 0; k < c; k += 1)
          for (var x = 0; x < c - 6; x += 1)
            u.isDark(x, k) && !u.isDark(x + 1, k) && u.isDark(x + 2, k) && u.isDark(x + 3, k) && u.isDark(x + 4, k) && !u.isDark(x + 5, k) && u.isDark(x + 6, k) && ($ += 40);
        for (var X = 0, k = 0; k < c; k += 1)
          for (var x = 0; x < c; x += 1)
            u.isDark(x, k) && (X += 1);
        var et = Math.abs(100 * X / c / c - 50) / 5;
        return $ += et * 10, $;
      }, f;
    }(), h = function() {
      for (var z = new Array(256), B = new Array(256), w = 0; w < 8; w += 1)
        z[w] = 1 << w;
      for (var w = 8; w < 256; w += 1)
        z[w] = z[w - 4] ^ z[w - 5] ^ z[w - 6] ^ z[w - 8];
      for (var w = 0; w < 255; w += 1)
        B[z[w]] = w;
      var A = {};
      return A.glog = function(f) {
        if (f < 1)
          throw "glog(" + f + ")";
        return B[f];
      }, A.gexp = function(f) {
        for (; f < 0; )
          f += 255;
        for (; f >= 256; )
          f -= 255;
        return z[f];
      }, A;
    }();
    function S(z, B) {
      if (typeof z.length > "u")
        throw z.length + "/" + B;
      var w = function() {
        for (var f = 0; f < z.length && z[f] == 0; )
          f += 1;
        for (var y = new Array(z.length - f + B), u = 0; u < z.length - f; u += 1)
          y[u] = z[u + f];
        return y;
      }(), A = {};
      return A.getAt = function(f) {
        return w[f];
      }, A.getLength = function() {
        return w.length;
      }, A.multiply = function(f) {
        for (var y = new Array(A.getLength() + f.getLength() - 1), u = 0; u < A.getLength(); u += 1)
          for (var c = 0; c < f.getLength(); c += 1)
            y[u + c] ^= h.gexp(h.glog(A.getAt(u)) + h.glog(f.getAt(c)));
        return S(y, 0);
      }, A.mod = function(f) {
        if (A.getLength() - f.getLength() < 0)
          return A;
        for (var y = h.glog(A.getAt(0)) - h.glog(f.getAt(0)), u = new Array(A.getLength()), c = 0; c < A.getLength(); c += 1)
          u[c] = A.getAt(c);
        for (var c = 0; c < f.getLength(); c += 1)
          u[c] ^= h.gexp(h.glog(f.getAt(c)) + y);
        return S(u, 0).mod(f);
      }, A;
    }
    var M = function() {
      var z = [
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
      ], B = function(f, y) {
        var u = {};
        return u.totalCount = f, u.dataCount = y, u;
      }, w = {}, A = function(f, y) {
        switch (y) {
          case r.L:
            return z[(f - 1) * 4 + 0];
          case r.M:
            return z[(f - 1) * 4 + 1];
          case r.Q:
            return z[(f - 1) * 4 + 2];
          case r.H:
            return z[(f - 1) * 4 + 3];
          default:
            return;
        }
      };
      return w.getRSBlocks = function(f, y) {
        var u = A(f, y);
        if (typeof u > "u")
          throw "bad rs block @ typeNumber:" + f + "/errorCorrectionLevel:" + y;
        for (var c = u.length / 3, $ = [], x = 0; x < c; x += 1)
          for (var k = u[x * 3 + 0], I = u[x * 3 + 1], P = u[x * 3 + 2], R = 0; R < k; R += 1)
            $.push(B(I, P));
        return $;
      }, w;
    }(), E = function() {
      var z = [], B = 0, w = {};
      return w.getBuffer = function() {
        return z;
      }, w.getAt = function(A) {
        var f = Math.floor(A / 8);
        return (z[f] >>> 7 - A % 8 & 1) == 1;
      }, w.put = function(A, f) {
        for (var y = 0; y < f; y += 1)
          w.putBit((A >>> f - y - 1 & 1) == 1);
      }, w.getLengthInBits = function() {
        return B;
      }, w.putBit = function(A) {
        var f = Math.floor(B / 8);
        z.length <= f && z.push(0), A && (z[f] |= 128 >>> B % 8), B += 1;
      }, w;
    }, O = function(z) {
      var B = s.MODE_NUMBER, w = z, A = {};
      A.getMode = function() {
        return B;
      }, A.getLength = function(u) {
        return w.length;
      }, A.write = function(u) {
        for (var c = w, $ = 0; $ + 2 < c.length; )
          u.put(f(c.substring($, $ + 3)), 10), $ += 3;
        $ < c.length && (c.length - $ == 1 ? u.put(f(c.substring($, $ + 1)), 4) : c.length - $ == 2 && u.put(f(c.substring($, $ + 2)), 7));
      };
      var f = function(u) {
        for (var c = 0, $ = 0; $ < u.length; $ += 1)
          c = c * 10 + y(u.charAt($));
        return c;
      }, y = function(u) {
        if ("0" <= u && u <= "9")
          return u.charCodeAt(0) - 48;
        throw "illegal char :" + u;
      };
      return A;
    }, F = function(z) {
      var B = s.MODE_ALPHA_NUM, w = z, A = {};
      A.getMode = function() {
        return B;
      }, A.getLength = function(y) {
        return w.length;
      }, A.write = function(y) {
        for (var u = w, c = 0; c + 1 < u.length; )
          y.put(
            f(u.charAt(c)) * 45 + f(u.charAt(c + 1)),
            11
          ), c += 2;
        c < u.length && y.put(f(u.charAt(c)), 6);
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
      return A;
    }, W = function(z) {
      var B = s.MODE_8BIT_BYTE, w = i.stringToBytes(z), A = {};
      return A.getMode = function() {
        return B;
      }, A.getLength = function(f) {
        return w.length;
      }, A.write = function(f) {
        for (var y = 0; y < w.length; y += 1)
          f.put(w[y], 8);
      }, A;
    }, rt = function(z) {
      var B = s.MODE_KANJI, w = i.stringToBytesFuncs.SJIS;
      if (!w)
        throw "sjis not supported.";
      (function(y, u) {
        var c = w(y);
        if (c.length != 2 || (c[0] << 8 | c[1]) != u)
          throw "sjis not supported.";
      })("友", 38726);
      var A = w(z), f = {};
      return f.getMode = function() {
        return B;
      }, f.getLength = function(y) {
        return ~~(A.length / 2);
      }, f.write = function(y) {
        for (var u = A, c = 0; c + 1 < u.length; ) {
          var $ = (255 & u[c]) << 8 | 255 & u[c + 1];
          if (33088 <= $ && $ <= 40956)
            $ -= 33088;
          else if (57408 <= $ && $ <= 60351)
            $ -= 49472;
          else
            throw "illegal char at " + (c + 1) + "/" + $;
          $ = ($ >>> 8 & 255) * 192 + ($ & 255), y.put($, 13), c += 2;
        }
        if (c < u.length)
          throw "illegal char at " + (c + 1);
      }, f;
    }, G = function() {
      var z = [], B = {};
      return B.writeByte = function(w) {
        z.push(w & 255);
      }, B.writeShort = function(w) {
        B.writeByte(w), B.writeByte(w >>> 8);
      }, B.writeBytes = function(w, A, f) {
        A = A || 0, f = f || w.length;
        for (var y = 0; y < f; y += 1)
          B.writeByte(w[y + A]);
      }, B.writeString = function(w) {
        for (var A = 0; A < w.length; A += 1)
          B.writeByte(w.charCodeAt(A));
      }, B.toByteArray = function() {
        return z;
      }, B.toString = function() {
        var w = "";
        w += "[";
        for (var A = 0; A < z.length; A += 1)
          A > 0 && (w += ","), w += z[A];
        return w += "]", w;
      }, B;
    }, Lt = function() {
      var z = 0, B = 0, w = 0, A = "", f = {}, y = function(c) {
        A += String.fromCharCode(u(c & 63));
      }, u = function(c) {
        if (!(c < 0)) {
          if (c < 26)
            return 65 + c;
          if (c < 52)
            return 97 + (c - 26);
          if (c < 62)
            return 48 + (c - 52);
          if (c == 62)
            return 43;
          if (c == 63)
            return 47;
        }
        throw "n:" + c;
      };
      return f.writeByte = function(c) {
        for (z = z << 8 | c & 255, B += 8, w += 1; B >= 6; )
          y(z >>> B - 6), B -= 6;
      }, f.flush = function() {
        if (B > 0 && (y(z << 6 - B), z = 0, B = 0), w % 3 != 0)
          for (var c = 3 - w % 3, $ = 0; $ < c; $ += 1)
            A += "=";
      }, f.toString = function() {
        return A;
      }, f;
    }, Dt = function(z) {
      var B = z, w = 0, A = 0, f = 0, y = {};
      y.read = function() {
        for (; f < 8; ) {
          if (w >= B.length) {
            if (f == 0)
              return -1;
            throw "unexpected end of file./" + f;
          }
          var c = B.charAt(w);
          if (w += 1, c == "=")
            return f = 0, -1;
          if (c.match(/^\s$/))
            continue;
          A = A << 6 | u(c.charCodeAt(0)), f += 6;
        }
        var $ = A >>> f - 8 & 255;
        return f -= 8, $;
      };
      var u = function(c) {
        if (65 <= c && c <= 90)
          return c - 65;
        if (97 <= c && c <= 122)
          return c - 97 + 26;
        if (48 <= c && c <= 57)
          return c - 48 + 52;
        if (c == 43)
          return 62;
        if (c == 47)
          return 63;
        throw "c:" + c;
      };
      return y;
    }, T = function(z, B) {
      var w = z, A = B, f = new Array(z * B), y = {};
      y.setPixel = function(x, k, I) {
        f[k * w + x] = I;
      }, y.write = function(x) {
        x.writeString("GIF87a"), x.writeShort(w), x.writeShort(A), x.writeByte(128), x.writeByte(0), x.writeByte(0), x.writeByte(0), x.writeByte(0), x.writeByte(0), x.writeByte(255), x.writeByte(255), x.writeByte(255), x.writeString(","), x.writeShort(0), x.writeShort(0), x.writeShort(w), x.writeShort(A), x.writeByte(0);
        var k = 2, I = c(k);
        x.writeByte(k);
        for (var P = 0; I.length - P > 255; )
          x.writeByte(255), x.writeBytes(I, P, 255), P += 255;
        x.writeByte(I.length - P), x.writeBytes(I, P, I.length - P), x.writeByte(0), x.writeString(";");
      };
      var u = function(x) {
        var k = x, I = 0, P = 0, R = {};
        return R.write = function(q, K) {
          if (q >>> K)
            throw "length over";
          for (; I + K >= 8; )
            k.writeByte(255 & (q << I | P)), K -= 8 - I, q >>>= 8 - I, P = 0, I = 0;
          P = q << I | P, I = I + K;
        }, R.flush = function() {
          I > 0 && k.writeByte(P);
        }, R;
      }, c = function(x) {
        for (var k = 1 << x, I = (1 << x) + 1, P = x + 1, R = $(), q = 0; q < k; q += 1)
          R.add(String.fromCharCode(q));
        R.add(String.fromCharCode(k)), R.add(String.fromCharCode(I));
        var K = G(), X = u(K);
        X.write(k, P);
        var et = 0, it = String.fromCharCode(f[et]);
        for (et += 1; et < f.length; ) {
          var _t = String.fromCharCode(f[et]);
          et += 1, R.contains(it + _t) ? it = it + _t : (X.write(R.indexOf(it), P), R.size() < 4095 && (R.size() == 1 << P && (P += 1), R.add(it + _t)), it = _t);
        }
        return X.write(R.indexOf(it), P), X.write(I, P), X.flush(), K.toByteArray();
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
    }, ot = function(z, B, w) {
      for (var A = T(z, B), f = 0; f < B; f += 1)
        for (var y = 0; y < z; y += 1)
          A.setPixel(y, f, w(y, f));
      var u = G();
      A.write(u);
      for (var c = Lt(), $ = u.toByteArray(), x = 0; x < $.length; x += 1)
        c.writeByte($[x]);
      return c.flush(), "data:image/gif;base64," + c;
    };
    return i;
  }();
  (function() {
    e.stringToBytesFuncs["UTF-8"] = function(i) {
      function s(r) {
        for (var o = [], d = 0; d < r.length; d++) {
          var h = r.charCodeAt(d);
          h < 128 ? o.push(h) : h < 2048 ? o.push(
            192 | h >> 6,
            128 | h & 63
          ) : h < 55296 || h >= 57344 ? o.push(
            224 | h >> 12,
            128 | h >> 6 & 63,
            128 | h & 63
          ) : (d++, h = 65536 + ((h & 1023) << 10 | r.charCodeAt(d) & 1023), o.push(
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
    n.exports = i();
  }(function() {
    return e;
  });
})(bi);
var us = bi.exports;
const ps = /* @__PURE__ */ ds(us), fs = "NSB:", gs = (n) => `${fs}${n}`;
function _s(n) {
  const t = /^NSB:([A-Za-z0-9_-]{1,64})$/.exec((n ?? "").trim());
  return t ? t[1] : null;
}
function ms(n, t) {
  const e = n.filter((i) => i.status !== "archiviert");
  return e.find((i) => i.id === t) ?? e.find((i) => (i.alte_ids ?? []).includes(t)) ?? n.find((i) => i.id === t);
}
function bs(n) {
  const t = ps(0, "M");
  return t.addData(n), t.make(), t.createSvgTag({ cellSize: 4, margin: 0, scalable: !0 });
}
const St = (n) => n.replace(/[&<>"']/g, (t) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[t]);
function vs(n) {
  const t = n ?? "";
  if (!t.startsWith(yt)) return St(t || Ft);
  const e = Te[t.slice(yt.length)];
  return e ? `<svg viewBox="0 0 64 64" width="1em" height="1em">${e}</svg>` : Ft;
}
const ue = 12;
function vi(n, t) {
  const e = [n.gruppe, n.einheit].filter(Boolean).map((s) => St(s)).join(" · "), i = t.datum ? `<div class="d">${St(a("label_date", t.lang, { d: (/* @__PURE__ */ new Date(t.datum + "T00:00:00")).toLocaleDateString(t.lang) }))}</div>` : "";
  return `<div class="lbl"><div class="qr">${bs(gs(n.id))}</div><div class="txt"><div class="sym">${vs(n.symbol)}</div><div class="nm">${St(n.name)}</div>` + (e ? `<div class="gr">${e}</div>` : "") + i + '<div class="hint">Nachschub</div></div></div>';
}
const xi = `
.lbl{display:flex;gap:4mm;align-items:center;box-sizing:border-box;overflow:hidden;font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;color:#000;background:#fff}
.qr{flex:none}.qr svg{display:block;width:100%;height:100%}
.txt{min-width:0}.sym{line-height:1}.sym svg{display:inline-block;vertical-align:-.12em}
.nm{font-weight:800;line-height:1.15;overflow-wrap:anywhere}.gr,.d{color:#444}.hint{color:#999}
.a4 .lbl{height:42mm;padding:3mm;border:.2mm dashed #bbb;border-radius:3mm}.a4 .qr{width:32mm;height:32mm}
.a4 .sym{font-size:20pt}.a4 .nm{font-size:13pt;margin-top:1.5mm}.a4 .gr,.a4 .d{font-size:9pt;margin-top:1mm}.a4 .hint{font-size:7pt;margin-top:2mm}
.small .lbl{width:50mm;height:25mm;padding:2mm;gap:2mm}.small .qr{width:21mm;height:21mm}
.small .sym{display:none}.small .nm{font-size:9pt}.small .gr,.small .d{font-size:7pt;margin-top:.8mm}.small .hint{display:none}
`;
function xs(n, t) {
  const e = vi(n, t), i = Math.max(1, Math.min(t.format === "a4" ? ue : 50, Math.round(t.count))), s = t.format === "a4" ? "@page{size:A4;margin:12mm 10mm}.a4{display:grid;grid-template-columns:repeat(2,1fr);gap:3mm 4mm}" : "@page{size:50mm 25mm;margin:0}.small .lbl{break-after:page}";
  return `<!doctype html><html><head><meta charset="utf-8"><title>${St(n.name)}</title><style>html,body{margin:0;background:#fff}${xi}${s}</style></head><body><div class="${t.format}">${e.repeat(i)}</div></body></html>`;
}
function ws(n) {
  const t = document.createElement("iframe");
  t.setAttribute("aria-hidden", "true"), t.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden", t.onload = () => {
    const e = t.contentWindow;
    try {
      e.focus(), e.print();
    } catch {
      const i = URL.createObjectURL(new Blob([n], { type: "text/html" }));
      window.open(i, "_blank"), setTimeout(() => URL.revokeObjectURL(i), 6e4);
    }
    setTimeout(() => t.remove(), 6e4);
  }, t.srcdoc = n, document.body.appendChild(t);
}
const at = j`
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
const wi = "important", ks = " !" + wi, pe = ze(class extends _i {
  constructor(n) {
    var t;
    if (super(n), n.type !== gi.ATTRIBUTE || n.name !== "style" || ((t = n.strings) == null ? void 0 : t.length) > 2) throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.");
  }
  render(n) {
    return Object.keys(n).reduce((t, e) => {
      const i = n[e];
      return i == null ? t : t + `${e = e.includes("-") ? e : e.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g, "-$&").toLowerCase()}:${i};`;
    }, "");
  }
  update(n, [t]) {
    const { style: e } = n.element;
    if (this.ft === void 0) return this.ft = new Set(Object.keys(t)), this.render(t);
    for (const i of this.ft) t[i] == null && (this.ft.delete(i), i.includes("-") ? e.removeProperty(i) : e[i] = null);
    for (const i in t) {
      const s = t[i];
      if (s != null) {
        this.ft.add(i);
        const r = typeof s == "string" && s.endsWith(ks);
        i.includes("-") || r ? e.setProperty(i, r ? s.slice(0, -11) : s, r ? wi : "") : e[i] = s;
      }
    }
    return dt;
  }
}), ii = ["#F6E3DC", "#F4E1E3", "#FAF0CF", "#E3ECF6", "#EAE4F4", "#F0EBDD", "#E1F0E5", "#F3E6D8"];
function ki(n) {
  let t = 0;
  for (const e of n) t = t * 31 + e.charCodeAt(0) >>> 0;
  return ii[t % ii.length];
}
const jt = class jt extends Q {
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
jt.properties = {
  value: { type: Number },
  min: { type: Number },
  max: { type: Number },
  big: { type: Boolean },
  compact: { type: Boolean }
}, jt.styles = j`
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
let fe = jt;
customElements.define("nachschub-stepper", fe);
const Ie = class Ie extends Q {
  close() {
    this.dispatchEvent(new CustomEvent("close", { bubbles: !0, composed: !0 }));
  }
  render() {
    return l`<div class="backdrop" @click=${(t) => t.target === t.currentTarget && this.close()}>
      <div class="sheet"><slot></slot></div>
    </div>`;
  }
};
Ie.styles = j`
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
let ge = Ie;
customElements.define("nachschub-sheet", ge);
function Z(n, t, e = 44) {
  const i = t ? { width: `${e}px`, height: `${e}px`, backgroundImage: `url(${t})` } : { width: `${e}px`, height: `${e}px`, background: ki(n.name), fontSize: `${Math.round(e * 0.6)}px` };
  return l`<div class="thumb ${t ? "photo" : ""}" style=${pe(i)}>${t ? v : st(n.symbol)}</div>`;
}
const nt = j`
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
`, yi = [
  ...Object.keys(Te).map((n) => yt + n),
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
], Wt = class Wt extends Q {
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
          data-opt=${e} @click=${() => this._pick(e)}>${this.symbols ? st(e) : e}</button>`)}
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
Wt.properties = {
  options: { attribute: !1 },
  value: {},
  placeholder: {},
  addLabel: {},
  allowNone: { type: Boolean },
  symbols: { type: Boolean },
  _text: { state: !0 }
}, Wt.styles = [
  nt,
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
let _e = Wt;
customElements.define("nachschub-picker", _e);
const Kt = class Kt extends Q {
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
    this._mode = t, this._err = "", this._n = t === "target" ? e.soll : t === "threshold" ? e.schwelle : t === "pack" ? e.gebinde : t === "add_stock" || t === "label" ? 1 : e.haltbarkeit_tage ?? 7, this._date = t === "add_stock" && e.haltbarkeit_tage ? qt(de(/* @__PURE__ */ new Date(), e.haltbarkeit_tage)) : "", this._text = t === "group" ? e.gruppe ?? "" : t === "merge" ? "" : t === "unit" ? e.einheit ?? "" : e.name, t === "label" && (this._fmt = "small", this._withDate = !V(e) || e.gruppe === "Tiefkühl", this._date = qt(/* @__PURE__ */ new Date())), this._mergeTo = "", this._sym = e.symbol, this._sel = [...e.laeden], this._perish = e.verderblich, this._newShop = "";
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
      label: async () => ws(xs(this.item, this._labelOpts())),
      shelf_life: () => this.api.updateItem(t, { verderblich: this._perish, haltbarkeit_tage: this._perish ? this._n : null })
    };
    return this._doClose(e[this._mode]);
  }
  _labelOpts() {
    return { format: this._fmt, count: this._n, datum: this._withDate ? this._date : void 0, lang: this.lang };
  }
  _labelBody() {
    const t = this.lang, e = this._fmt === "a4" ? ue : 50;
    return l`<div class="labelbody">
      <div class="chips-wrap">
        ${["small", "a4"].map((i) => l`<button class="chipx ${this._fmt === i ? "on" : ""}" data-label-fmt=${i}
          @click=${() => {
      this._fmt = i, this._n = Math.min(this._n, i === "a4" ? ue : 50);
    }}>${a(i === "a4" ? "label_a4" : "label_small", t)}</button>`)}
      </div>
      <div class="mrow"><span>${a("label_count", t)}</span>
        <nachschub-stepper data-label-n .value=${this._n} .min=${1} .max=${e}
          @change=${(i) => this._n = Math.min(e, i.detail)}></nachschub-stepper></div>
      <div class="mrow"><label class="dl inline"><input type="checkbox" data-label-date-on .checked=${this._withDate}
          @change=${(i) => this._withDate = i.target.checked} /> ${a("label_with_date", t)}</label>
        ${this._withDate ? l`<input class="field" type="date" data-label-date .value=${this._date}
              @input=${(i) => this._date = i.target.value} />` : v}</div>
      <div class="preview ${this._fmt}" data-label-preview>
        ${es(`<style>${xi}</style>` + vi(this.item, this._labelOpts()))}</div>
      <div class="sub">${a("label_sub", t)}</div>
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
    e && await this._guard(async () => this.api.setPhoto(this.item.id, await fi(e)));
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
      V(t) ? a("stock_of", e, { a: t.bestand, b: `${t.soll}${wt(t)}` }) : `${a("stock_now", e)} ${t.bestand}${wt(t)} · ${a("stock_only", e)}`
    ], s = Le(t.mhd, e);
    return t.mhd && i.push(a("mhd_short", e, { x: s ? s.text : t.mhd })), t.laeden.length && i.push(t.laeden.join(", ")), i.join(" · ");
  }
  _editor() {
    const t = this.lang, e = this._mode, i = e === "target" || e === "threshold" || e === "pack" ? l`<nachschub-stepper big .value=${this._n} .min=${e === "threshold" ? 0 : 1}
            @change=${(s) => this._n = s.detail}></nachschub-stepper>
            ${e === "pack" ? l`<div class="sub">${a("pack_hint", t)}</div>` : v}` : e === "group" ? l`<nachschub-picker data-group .allowNone=${!0} .options=${this.groups} .value=${this._text}
                .placeholder=${a("new_group", t)} .addLabel=${a("add", t)}
                @change=${(s) => this._text = s.detail}></nachschub-picker>` : e === "name_symbol" ? l`<div class="ns"><input class="field" data-field="name" .value=${this._text} placeholder=${a("name", t)}
                  @input=${(s) => this._text = s.target.value} />
                <nachschub-picker data-symbol .symbols=${!0} .options=${yi} .value=${this._sym}
                  .placeholder=${a("new_symbol", t)} .addLabel=${a("add", t)}
                  @change=${(s) => this._sym = s.detail || this.item.symbol}></nachschub-picker>
                <label class="btn photo-btn">${a("photo", t)}
                  <input type="file" accept="image/*" capture="environment" hidden data-photo
                    @change=${(s) => this._pickPhoto(s)} /></label>
                ${this.photo ? l`<button class="btn" data-remove-photo @click=${() => this._guard(() => this.api.setPhoto(this.item.id, ""))}>${a("remove_photo", t)}</button>` : v}</div>` : e === "merge" ? this._mergeBody() : e === "label" ? this._labelBody() : e === "unit" ? l`<nachschub-picker data-unit .allowNone=${!0} .options=${[.../* @__PURE__ */ new Set([...mi, ...this.item.einheit ? [this.item.einheit] : []])]}
                    .value=${this._text} .placeholder=${a("unit", t)} .addLabel=${a("add", t)}
                    @change=${(s) => this._text = s.detail}></nachschub-picker>
                  <div class="sub">${a("unit_hint", t)}</div>` : e === "add_stock" ? l`<div class="addstock"><nachschub-stepper big data-add-n .value=${this._n} .min=${1}
                    @change=${(s) => this._n = s.detail}></nachschub-stepper>
                  <label class="dl">${a("mhd_optional", t)}
                    <input class="field" type="date" data-add-mhd .value=${this._date}
                      @input=${(s) => this._date = s.target.value} /></label>
                  <div class="sub">${a("add_stock_sub", t)}</div></div>` : e === "stores" ? l`<div class="chips-wrap">
                    ${[.../* @__PURE__ */ new Set([...this.shops, ...this._sel])].map(
      (s) => l`<button class="chipx ${this._sel.includes(s) ? "on" : ""}" data-shop=${s}
                        @click=${() => this._toggleShop(s)}>${s}</button>`
    )}
                  </div>
                  <div class="row-actions">
                    <input class="field" data-new-shop .value=${this._newShop} placeholder=${a("new_shop", t)}
                      @input=${(s) => this._newShop = s.target.value} />
                    <button class="btn" data-add-shop @click=${() => this._addShop()}>${a("add", t)}</button>
                  </div>
                  <div class="sub">${a("stores_hint", t)}</div>` : l`<div class="sl"><button class="chipx ${this._perish ? "on" : ""}" data-perish
                    @click=${() => this._perish = !this._perish}>${a("perishable", t)}</button>
                  ${this._perish ? l`<div class="mrow"><span>${a("days_n", t, { n: "" }).trim()}</span>
                        <nachschub-stepper big .value=${this._n} .min=${1}
                          @change=${(s) => this._n = s.detail}></nachschub-stepper></div>` : v}</div>`;
    return l`<div class="editor">
      <div class="etitle">${a(e, t)}</div>
      ${i}
      <div class="err">${this._err}</div>
      <div class="row-actions">
        <button class="btn" data-cancel @click=${() => this._mode = ""}>${a("cancel", t)}</button>
        <button class="btn primary" data-save ?disabled=${!this._valid() || this._busy}
          @click=${() => this._save()}>${e === "add_stock" ? a("add_stock_btn", t, { n: this._n }) : a(e === "label" ? "label_print" : "save", t)}</button>
      </div>
    </div>`;
  }
  _mergeBody() {
    const t = this.lang, e = this._text.trim().toLowerCase(), i = (this.items ?? []).filter(
      (r) => r.id !== this.item.id && r.status !== "archiviert" && r.name.toLowerCase().includes(e)
    ), s = (this.items ?? []).find((r) => r.id === this._mergeTo);
    return l`<div class="mergebody"><div class="sub">${a("merge_title", t)}</div>
      <input class="field" data-merge-filter .value=${this._text} placeholder=${a("merge_filter", t)}
        @input=${(r) => this._text = r.target.value} />
      <div class="cands">
        ${i.map((r) => l`<button class="chipx ${r.id === this._mergeTo ? "on" : ""}" data-merge-target=${r.id}
          @click=${() => this._mergeTo = r.id}>${st(r.symbol)} ${r.name}</button>`)}
      </div>
      ${s ? l`<div class="sub" data-merge-summary>${a("merge_sum", t, {
      a: this.item.name,
      b: s.name,
      s: this.item.bestand + s.bestand
    })}</div>` : v}</div>`;
  }
  /** Read-only list of batches ("2 × Mi 23.12. · 1 × So 27.12."); dates change in the MHD card. */
  _batches(t) {
    if ((t.chargen ?? []).filter((r) => r.mhd).length === 0) return v;
    const i = this.lang, s = (t.chargen ?? []).map((r) => `${r.menge} × ${r.mhd ? xt(Be(r.mhd), i) : a("no_date", i)}`).join(" · ");
    return l`<div class="mrow" data-batches><span class="ttl">${a("batches", i)}</span><span class="val">${s}</span></div>`;
  }
  _row(t, e, i) {
    return l`<button class="mrow link" data-action=${t} @click=${() => this._open(t)}>
      <span class="ttl">${e}</span><span class="val">${i} ›</span></button>`;
  }
  render() {
    const t = this.lang, e = this.item;
    return l`<div class="shieldwrap">${this._shield ? l`<div class="guard" data-guard></div>` : v}<nachschub-sheet @close=${() => this._close()}>
      <div class="menu">
        <div class="mhead">
          ${Z(e, this.photo, 60)}
          <div class="mtitle"><div class="nm">${e.name}</div><div class="sub">${this._sub()}</div></div>
          <button class="fav ${e.favorit ? "on" : ""}" data-fav aria-pressed=${e.favorit ? "true" : "false"}
            aria-label=${a(e.favorit ? "fav_remove" : "fav_add", t)} title=${a(e.favorit ? "fav_remove" : "fav_add", t)}
            @click=${() => this._guard(() => this.api.updateItem(e.id, { favorit: !e.favorit }))}>${e.favorit ? "★" : "☆"}</button>
          <button class="x" data-cancel aria-label=${a("close", t)} @click=${() => this._close()}>✕</button>
        </div>
        ${this._mode ? this._editor() : l`<div class="rows">
              <div class="mrow hl">
                <div><div class="ttl">${a("set_stock", t)}</div><div class="sub">${a("set_stock_sub", t)}</div></div>
                <div class="ctl">
                  <nachschub-stepper .value=${this._stock} .min=${0}
                    @change=${(i) => this._setStockSoon(i.detail)}></nachschub-stepper>
                </div>
              </div>
              ${this._batches(e)}
              <button class="mrow link" data-action="add_stock" @click=${() => this._open("add_stock")}>
                <span><span class="ttl">${a("add_stock", t)}</span><span class="sub block">${a("add_stock_sub", t)}</span></span>
                <span class="val">+ ›</span></button>
              ${V(e) ? this._row("target", a("target", t), String(e.soll)) : v}
              ${V(e) ? this._row("stores", a("stores", t), e.laeden.join(", ") || a("stores_hint", t)) : v}
              ${this._row("shelf_life", a("shelf_life", t), e.verderblich ? a("days_n", t, { n: e.haltbarkeit_tage ?? "?" }) : "–")}
              <button class="mrow link" data-action="label" @click=${() => this._open("label")}>
                <span><span class="ttl">${a("label", t)}</span><span class="sub block">${a("label_sub", t)}</span></span>
                <span class="val">▦ ›</span></button>
              <button class="mrow link" data-action="more" @click=${() => this._more = !this._more}>
                <span class="ttl">${a("more_settings", t)}</span><span class="val">${this._more ? "⌃" : "›"}</span></button>
              ${this._more ? l`<div class="more">
                    ${V(e) ? this._row("threshold", a("threshold", t), String(e.schwelle)) : v}
                    ${V(e) ? this._row("pack", a("pack_size", t), String(e.gebinde)) : v}
                    ${this._row("group", a("group", t), e.gruppe ?? "–")}
                    ${this._row("unit", a("unit", t), e.einheit ?? a("pieces", t))}
                    ${this._row("name_symbol", a("name_symbol", t), e.name)}
                    <button class="mrow link" data-action="kind"
                      @click=${() => this._doClose(() => this.api.updateItem(e.id, { nachkauf: !V(e) }))}>
                      <span><span class="ttl">${a(V(e) ? "kind_toggle_stock" : "kind_toggle_restock", t)}</span>
                        <span class="sub block">${a(V(e) ? "kind_stock_sub" : "kind_restock_sub", t)}</span></span>
                      <span class="val">›</span></button>
                    ${this._row("merge", a("merge", t), "")}
                  </div>` : v}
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
Kt.properties = {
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
}, Kt.styles = [
  at,
  nt,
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
let me = Kt;
customElements.define("nachschub-item-menu", me);
function $i(n, t, e, { ms: i = 600, moveTolerancePx: s = 10 } = {}) {
  let r, o = !1, d = !1, h = 0, S = 0;
  const M = () => {
    r !== void 0 && clearTimeout(r), r = void 0;
  }, E = (rt) => {
    const G = rt;
    o = !0, d = !1, h = G.clientX, S = G.clientY, M(), r = setTimeout(() => {
      o && (d = !0, e());
    }, i);
  }, O = (rt) => {
    if (!o) return;
    const G = rt;
    Math.hypot(G.clientX - h, G.clientY - S) > s && (o = !1, M());
  }, F = () => {
    o && (o = !1, M(), d || t());
  }, W = () => {
    o = !1, M();
  };
  return n.addEventListener("pointerdown", E), n.addEventListener("pointermove", O), n.addEventListener("pointerup", F), n.addEventListener("pointercancel", W), n.addEventListener("pointerleave", W), () => {
    W(), n.removeEventListener("pointerdown", E), n.removeEventListener("pointermove", O), n.removeEventListener("pointerup", F), n.removeEventListener("pointercancel", W), n.removeEventListener("pointerleave", W);
  };
}
class ys extends HTMLElement {
  connectedCallback() {
    this.detach = $i(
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
customElements.define("nachschub-press", ys);
const $s = /* @__PURE__ */ new Set([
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
function As(n) {
  return n.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
function Nt(n, t = /* @__PURE__ */ new Set()) {
  return n ? [
    ...new Set(
      As(n).split(/[^a-z]+/).filter((e) => e.length >= 3 && !$s.has(e) && !t.has(e))
    )
  ] : [];
}
function Es(n, t) {
  if (n === t) return !0;
  const [e, i] = n.length <= t.length ? [n, t] : [t, n];
  return e.length < 4 ? !1 : i.includes(e) || e.endsWith("en") && i.includes(e.slice(0, -2)) || e.endsWith("n") && i.includes(e.slice(0, -1));
}
function oe(n, t) {
  return n.length === 0 || t.length === 0 ? 0 : n.filter((i) => t.some((s) => Es(i, s))).length / n.length;
}
function Ss(n, t, e = 3) {
  if (!(n != null && n.name)) return [];
  const i = new Set(Nt(n.marke)), s = Nt(n.name, i), r = Nt(n.kategorie, i), o = [];
  for (const d of t) {
    if (d.status !== "aktiv") continue;
    const h = Nt(d.name, i), S = oe(h, s), M = oe(h, r);
    if (S === 0 && M === 0) continue;
    const E = De(d) || (d.korb ?? 0) > 0, O = !!n.gruppe && n.gruppe === d.gruppe, F = oe(s, h), W = 3 * S + F + 2 * M + (O ? 1 : 0) + (E ? 1.5 : 0);
    !E && S < 0.5 || o.push({ item: d, score: W, onList: E });
  }
  return o.sort((d, h) => h.score - d.score || d.item.name.localeCompare(h.item.name)).slice(0, e);
}
function si(n, t = 8) {
  return n.filter((e) => e.status === "aktiv" && De(e)).sort((e, i) => e.name.localeCompare(i.name)).slice(0, t);
}
function Ai(n) {
  if (!/^\d{6}$/.test(n)) return;
  const t = 2e3 + Number(n.slice(0, 2)), e = Number(n.slice(2, 4));
  let i = Number(n.slice(4, 6));
  if (!(e < 1 || e > 12))
    return i === 0 && (i = new Date(t, e, 0).getDate()), `${t}-${String(e).padStart(2, "0")}-${String(i).padStart(2, "0")}`;
}
const ai = (n, t) => Number(n) / 10 ** t, Ei = "";
function ni(n, t) {
  const e = n.indexOf(Ei, t);
  return e < 0 ? [n.slice(t), n.length] : [n.slice(t, e), e + 1];
}
function Ms(n) {
  const t = {};
  let e = 0;
  for (; e < n.length; ) {
    if (n[e] === Ei) {
      e += 1;
      continue;
    }
    const i = n.slice(e, e + 2), s = n.slice(e, e + 4);
    if (i === "01" || i === "02")
      t.gtin ?? (t.gtin = n.slice(e + 2, e + 16)), e += 16;
    else if (i === "15" || i === "17" || i === "11" || i === "13") {
      const r = Ai(n.slice(e + 2, e + 8));
      (i === "15" || i === "17") && (t.mhd = r ?? t.mhd), e += 8;
    } else if (/^310\d$/.test(s))
      t.kg = ai(n.slice(e + 4, e + 10), Number(s[3])), e += 10;
    else if (/^392\d$/.test(s)) {
      const [r, o] = ni(n, e + 4);
      /^\d+$/.test(r) && (t.preis = ai(r, Number(s[3]))), e = o;
    } else if (i === "10") {
      const [r, o] = ni(n, e + 2);
      t.charge = r, e = o;
    } else
      break;
  }
  return t;
}
function Cs(n) {
  const t = n.split("/").filter(Boolean), e = /* @__PURE__ */ new Map(), i = t.indexOf("01");
  if (i < 0) return e;
  for (let s = i; s + 1 < t.length; s += 2) e.set(t[s], decodeURIComponent(t[s + 1]));
  return e;
}
function Oe(n) {
  const t = n.trim();
  if (!t || /^\d+$/.test(t) && !(t.length >= 16 && t.startsWith("01"))) return null;
  let e = {};
  try {
    const r = new URL(t), o = r.searchParams, d = Cs(r.pathname), h = (S) => o.get(S) ?? d.get(S) ?? null;
    e = {
      gtin: h("01") ?? void 0,
      mhd: Ai(h("15") ?? h("17") ?? ""),
      charge: h("10") ?? void 0
    };
  } catch {
    const r = t.replace(/^\][A-Za-z]\d/, "").replace(/^\x1d+/, "").replace(/\((\d{2,4})\)/g, "$1");
    /^0[12]\d{14}/.test(r) && (e = Ms(r));
  }
  const i = e.gtin;
  if (!i || !/^\d{8,14}$/.test(i)) return null;
  const s = i.length === 14 && i[0] === "0" ? i.slice(1) : i;
  return Tt(s) ? { ...e, gtin: s } : null;
}
const Si = (n) => {
  var t;
  return ((t = Oe(n)) == null ? void 0 : t.gtin) ?? null;
};
function Mi(n) {
  const t = n.trim(), e = Oe(t);
  return e ? { code: e.gtin, raw: t, gs1: e } : { code: t };
}
let Ci;
const zi = (n, t) => {
  Ci = { at: (/* @__PURE__ */ new Date()).toISOString(), via: n, raw: typeof t == "string" ? t : JSON.stringify(t) };
}, zs = () => Ci;
function Ts(n) {
  var e, i;
  const t = (e = n == null ? void 0 : n.auth) == null ? void 0 : e.external;
  return {
    externalBus: !!t && typeof t.sendMessage == "function",
    hasBarCodeScanner: ((i = t == null ? void 0 : t.config) == null ? void 0 : i.hasBarCodeScanner) ?? null,
    barcodeDetector: !!globalThis.BarcodeDetector
  };
}
async function Ti(n, t) {
  var i, s;
  const e = (i = n == null ? void 0 : n.auth) == null ? void 0 : i.external;
  if (e && typeof e.sendMessage == "function" && typeof e.addCommandHandler == "function") {
    const r = (s = e.config) == null ? void 0 : s.hasBarCodeScanner;
    if (r !== 0 && r !== !1) return Bs(e, t);
  }
  return Ls();
}
function Bs(n, t) {
  return new Promise((e) => {
    let i = !1;
    n.addCommandHandler((s) => {
      var r, o;
      return i ? !1 : (((s == null ? void 0 : s.command) === "bar_code/scan_result" || (s == null ? void 0 : s.command) === "bar_code/aborted") && zi("app", s), (s == null ? void 0 : s.command) === "bar_code/scan_result" ? (i = !0, n.sendMessage({ type: "bar_code/close" }), e({ status: "ok", ...Mi(String(((r = s.payload) == null ? void 0 : r.rawValue) ?? "")) }), !0) : (s == null ? void 0 : s.command) === "bar_code/aborted" ? (i = !0, e(
        ((o = s.payload) == null ? void 0 : o.reason) === "alternative_options" ? { status: "unavailable" } : { status: "cancelled" }
      ), !0) : !1);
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
async function Ls() {
  var o;
  const n = globalThis.BarcodeDetector;
  if (!n || !((o = navigator == null ? void 0 : navigator.mediaDevices) != null && o.getUserMedia)) return { status: "unavailable" };
  let t;
  try {
    t = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
  } catch {
    return { status: "unavailable" };
  }
  const e = new n({ formats: ["ean_13", "ean_8", "upc_a", "upc_e"] }), i = document.createElement("div");
  i.style.cssText = "position:fixed;inset:0;z-index:1000;background:#000;display:flex;flex-direction:column";
  const s = document.createElement("video");
  s.style.cssText = "flex:1;min-height:0;object-fit:cover", s.setAttribute("playsinline", ""), s.srcObject = t;
  const r = document.createElement("button");
  return r.textContent = "✕", r.style.cssText = "padding:18px;font-size:20px", i.append(s, r), document.body.appendChild(i), await s.play().catch(() => {
  }), new Promise((d) => {
    let h = !1;
    const S = (E) => {
      h || (h = !0, t.getTracks().forEach((O) => O.stop()), i.remove(), d(E));
    };
    r.onclick = () => S({ status: "cancelled" });
    const M = async () => {
      if (!h) {
        try {
          const E = await e.detect(s);
          if (E.length)
            return zi("camera", { rawValue: E[0].rawValue, format: E[0].format }), S({ status: "ok", ...Mi(String(E[0].rawValue)) });
        } catch {
        }
        setTimeout(M, 300);
      }
    };
    M();
  });
}
const Ds = /fleisch|wurst|schinken|milch|sahne|rahm|cream|butter|joghurt|quark|käse|kaese|frisch|fisch|geflügel|salat|obst|gemüse|brot|meat|dairy|cheese|fresh|fish/i, Gt = class Gt extends Q {
  constructor() {
    super(), this._symAuto = !0, this.groups = [], this.shops = [], this._name = "", this._symbol = "📦", this._gruppe = "", this._soll = 1, this._schwelle = 0, this._gebinde = 1, this._perish = !1, this._days = 3, this._sel = [], this._newShop = "", this._err = "", this._busy = !1, this._kind = "restock", this._stock = 1, this._mhd = "", this._unit = "";
  }
  willUpdate(t) {
    var e, i, s, r;
    if (t.has("prefill") && ((e = this.prefill) != null && e.name) && !this._name && (this._name = this.prefill.name), t.has("prefill") && ((i = this.prefill) != null && i.gebinde) && this.prefill.gebinde > 1 && (this._gebinde = this.prefill.gebinde), t.has("prefill") && ((s = this.prefill) != null && s.gruppe) && !this._gruppe) {
      const o = this.prefill.gruppe.toLowerCase();
      this._gruppe = (this.groups ?? []).find((d) => d.toLowerCase() === o) ?? this.prefill.gruppe;
    }
    t.has("prefill") && this._autoSymbol(), t.has("prefill") && Ds.test(((r = this.prefill) == null ? void 0 : r.kategorie) ?? "") && (this._perish = !0);
  }
  /** Pictogram from name/category ("Nutella" -> nut-nougat jar), else the group's, else the default. */
  _autoSymbol() {
    var e, i;
    if (!this._symAuto) return;
    const t = (e = this.prefill) != null && e.gruppe ? ss[this.prefill.gruppe] : void 0;
    this._symbol = rs(this._name, (i = this.prefill) == null ? void 0 : i.kategorie) ?? t ?? Ft;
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
        this._photo = await fi(e);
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
          ...this.bought ? { bestand: 0 } : {},
          schwelle: this._schwelle,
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
        <div class="card"><div class="lbl">${a("target", t)}</div>
          <nachschub-stepper compact data-soll .value=${this._soll} .min=${1}
            @change=${(i) => this._soll = i.detail}></nachschub-stepper></div>
        <div class="card"><div class="lbl">${a("threshold_long", t)}</div>
          <nachschub-stepper compact data-schwelle .value=${this._schwelle} .min=${0}
            @change=${(i) => this._schwelle = i.detail}></nachschub-stepper></div>
      </div>
      <div class="card">
        <div class="lbl">${a("stores", t)} (${a("stores_hint", t)})</div>
        <div class="chips-wrap">
          ${e.map((i) => l`<button class="chipx ${this._sel.includes(i) ? "on" : ""}" data-shop=${i}
            @click=${() => this._toggle(i)}>${i}</button>`)}
        </div>
        <div class="row-actions">
          <input class="field" data-new-shop .value=${this._newShop} placeholder=${a("new_shop", t)}
            @input=${(i) => this._newShop = i.target.value} />
          <button class="btn" data-add-shop @click=${() => this._addShop()}>${a("add", t)}</button>
        </div>
      </div>
      <div class="card">
        <div class="lbl">${a("pack_size", t)}</div>
        <nachschub-stepper compact data-gebinde .value=${this._gebinde} .min=${1}
          @change=${(i) => this._gebinde = i.detail}></nachschub-stepper>
        <div class="hint">${a("pack_hint", t)}</div>
      </div>
      ${this._perishCard()}</div>`;
  }
  _perishCard() {
    const t = this.lang;
    return l`<div class="card">
        <button class="chipx ${this._perish ? "on" : ""}" data-perish
          @click=${() => this._perish = !this._perish}>${a(this._kind === "stock" ? "perishable_stock" : "perishable", t)}</button>
        <div class="mrow2" ?hidden=${!this._perish}><span>${a("shelf_default", t)}</span>
          <nachschub-stepper compact data-days .value=${this._days} .min=${1}
            @change=${(e) => this._days = e.detail}></nachschub-stepper></div>
      </div>`;
  }
  /** Stock only: how many are there now, and until when are they good. */
  _stockFields() {
    const t = this.lang;
    return l`<div class="fields"><div class="two">
        <div class="card"><div class="lbl">${a("stock_now", t)}</div>
          <nachschub-stepper compact data-stock .value=${this._stock} .min=${0}
            @change=${(e) => this._stock = e.detail}></nachschub-stepper></div>
        <div class="card"><label class="lbl">${a("mhd_optional", t)}
          <input class="field" type="date" data-mhd .value=${this._mhd}
            @input=${(e) => this._mhd = e.target.value} /></label></div>
      </div>
      ${this._perishCard()}</div>`;
  }
  render() {
    const t = this.lang, e = this.prefill, i = { name: this._name || "?", symbol: this._symbol };
    return l`<div class="form">
      <h2>${a("new_item", t)}</h2>
      <div class="card">
        <div class="namerow">
          ${Z(i, this._photo, 56)}
          <label class="grow">${a("name", t)}
            <input class="field" data-field="name" .value=${this._name}
              @input=${(s) => {
      this._name = s.target.value, this._autoSymbol();
    }} /></label>
        </div>
        <div class="tags">
          ${e != null && e.packung ? l`<span class="tag">${e.packung}</span>` : v}
          ${e != null && e.kategorie ? l`<span class="tag">${e.kategorie}</span>` : v}
          ${this.hint ? l`<span class="hint">${this.hint}</span>` : v}
        </div>
      </div>
      <div class="kinds" role="radiogroup" aria-label=${a("kind", t)}>
        ${["restock", "stock"].map((s) => l`<button class="kindbtn ${this._kind === s ? "on" : ""}"
          role="radio" aria-checked=${this._kind === s ? "true" : "false"} data-kind=${s}
          @click=${() => this._kind = s}>
          <span class="kt">${a(s === "restock" ? "kind_restock" : "kind_stock", t)}</span>
          <span class="ks">${a(s === "restock" ? "kind_restock_sub" : "kind_stock_sub", t)}</span></button>`)}
      </div>
      ${this._kind === "stock" ? this._stockFields() : this._restockFields()}
      <div class="card">
        <div class="lbl">${a("group", t)}</div>
        <nachschub-picker data-group .allowNone=${!0} .options=${this.groups ?? []} .value=${this._gruppe}
          .placeholder=${a("new_group", t)} .addLabel=${a("add", t)}
          @change=${(s) => this._gruppe = s.detail}></nachschub-picker>
      </div>
      ${e != null && e.ean ? v : l`<div class="card">
            <div class="lbl">${a("unit", t)}</div>
            <nachschub-picker data-unit .allowNone=${!0} .options=${mi} .value=${this._unit}
              .placeholder=${a("unit", t)} .addLabel=${a("add", t)}
              @change=${(s) => this._unit = s.detail}></nachschub-picker>
            <div class="hint">${a("unit_hint", t)}</div>
          </div>`}
      <div class="card">
        <div class="lbl">${a("symbol", t)}</div>
        <nachschub-picker data-symbol .symbols=${!0} .options=${yi} .value=${this._symbol}
          .placeholder=${a("new_symbol", t)} .addLabel=${a("add", t)}
          @change=${(s) => {
      this._symbol = s.detail || "📦", this._symAuto = !1;
    }}></nachschub-picker>
      </div>
      <div class="err">${this._err}</div>
      <label class="btn photo">${e != null && e.ean ? a("photo", t) : a("photo_no_barcode", t)}
        <input type="file" accept="image/*" capture="environment" hidden data-photo @change=${(s) => this._pick(s)} /></label>
      <div class="row-actions">
        <button class="btn" data-cancel @click=${() => this._close()}>${a("cancel", t)}</button>
        <button class="btn primary" data-save ?disabled=${!this._valid() || this._busy}
          @click=${() => this._save()}>${a("save", t)}</button>
      </div>
    </div>`;
  }
};
Gt.properties = {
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
}, Gt.styles = [
  at,
  nt,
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
let be = Gt;
customElements.define("nachschub-artikel-form", be);
const Vt = class Vt extends Q {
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
    const t = this.lang, e = await Ti((s = this.api) == null ? void 0 : s.hass, {
      title: a("scan_title", t),
      description: a("scan_desc", t),
      alternativeLabel: a("manual_ean", t)
    });
    if (e.status === "cancelled") return this._close();
    if (e.status === "unavailable") {
      this._step = "manual";
      return;
    }
    const i = _s(e.raw ?? e.code);
    if (i) return this._label(i);
    this._ean = e.code, this._gs1 = e.gs1, await this._doLookup();
  }
  /** Own Nachschub label (QR "NSB:<id>"): the item is known without any lookup. */
  _label(t) {
    const e = ms(this.items ?? [], t);
    if (!e) {
      this._err = a("label_unknown", this.lang), this._step = "manual";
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
    if (!Tt(this._ean)) {
      this._err = a("invalid_ean", this.lang), this._step = "manual";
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
    return !this._direct() || this.wishName ? !1 : this._matches().length > 0 || this.mode === "buy" && si(this.items).length > 0;
  }
  _matches() {
    var t;
    return Ss((t = this._lookup) == null ? void 0 : t.product, this.items);
  }
  _match() {
    var o;
    const t = this.lang, e = this._matches(), i = new Set(e.map((d) => d.item.id)), s = e.length ? [] : this.mode === "buy" ? si(this.items).filter((d) => !i.has(d.id)) : [], r = (o = this._lookup) == null ? void 0 : o.product;
    return l`<div class="manual match" data-match>
      <h2>${a("match_title", t)}</h2>
      <div class="scanned">${r ? this._name() : a("match_unknown_code", t, { ean: this._ean })}</div>
      ${e.length ? l`<div class="hits">${e.map(
      (d) => l`<button class="hit ${d.onList ? "on" : ""}" data-match-to=${d.item.id} @click=${() => this._assignTo(d.item.id)}>
              <span class="sym">${st(d.item.symbol)}</span>
              <span class="hn">${d.item.name}</span>
              ${d.onList ? l`<span class="tag">${a("match_on_list", t)}</span>` : ""}</button>`
    )}</div>` : l`<div class="sub">${a("match_list_hint", t)}</div>
            <div class="cands">${s.map((d) => l`<button data-match-to=${d.id} @click=${() => this._assignTo(d.id)}>${st(d.symbol)} ${d.name}</button>`)}</div>`}
      <div class="sub">${a("match_note", t)}</div>
      <div class="err">${this._err}</div>
      <div class="buttons">
        <button data-match-other @click=${() => {
      this._filter = "", this._from = "match", this._step = "assign";
    }}>${a("match_other", t)}</button>
        <button data-match-new @click=${() => this._step = "form"}>${a("match_new", t)}</button>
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
    if (e != null && e.variable) return a("hint_variable", t);
    if (e != null && e.lookup_failed) return a("hint_offline", t);
    if (!(e != null && e.product)) return a("hint_not_found", t);
    const i = e.product.quelle;
    return a(i === "obf" ? "from_obf" : i === "opf" ? "from_opf" : "from_off", t);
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
    return l`<div class="manual"><div>${a("assign_title", t, { ean: this._ean })}</div>
      <input data-assign-filter .value=${this._filter} placeholder=${a("merge_filter", t)}
        @input=${(s) => this._filter = s.target.value} />
      <div class="cands">${i.map((s) => l`<button data-assign-to=${s.id} @click=${() => this._assignTo(s.id)}>${st(s.symbol)} ${s.name}</button>`)}</div>
      <div class="err">${this._err}</div>
      <div class="buttons"><button data-back @click=${() => this._step = this._from}>${a("cancel", t)}</button></div>
    </div>`;
  }
  _known() {
    const t = this.lang, e = this._lookup.known_item_id, i = this.items.find((s) => s.id === e);
    return l`<div class="known">
      <div>${a("known_item", t, { name: (i == null ? void 0 : i.name) ?? e })}</div>
      <div class="err">${this._err}</div>
      <div class="buttons">
        ${i && i.status !== "aktiv" ? l`<button data-reactivate class="primary" @click=${() => this._reactivate(e)}>${a("reactivate", t)}</button>` : ""}
        ${this.openable ? l`<button data-open @click=${() => {
      this.dispatchEvent(new CustomEvent("open-item", { detail: e, bubbles: !0, composed: !0 })), this._close();
    }}>${a("open", t)}</button>` : ""}
        <button data-cancel @click=${() => this._close()}>${a("cancel", t)}</button>
      </div>
    </div>`;
  }
  _manual() {
    const t = this.lang;
    return l`<div class="manual">
      <h2>${a("manual_ean", t)}</h2>
      <input inputmode="numeric" placeholder=${a("ean", t)} .value=${this._ean}
        @input=${(e) => this._ean = e.target.value.trim()} />
      <div class="err">${this._err}</div>
      <div class="buttons">
        <button data-cancel @click=${() => this._close()}>${a("cancel", t)}</button>
        <button data-ok class="primary" ?disabled=${!Tt(this._ean)}
          @click=${() => this._doLookup()}>${a("ok", t)}</button>
      </div>
    </div>`;
  }
  render() {
    var e, i, s, r, o, d, h, S;
    const t = this.lang;
    return l`<div class="flow">
      ${this._step === "manual" ? this._manual() : this._step === "known" ? this._known() : this._step === "assign" ? this._assign() : this._step === "match" ? this._match() : this._step === "form" ? l`<div class="formwrap"><button class="link" data-assign @click=${() => {
      this._filter = "", this._from = "form", this._step = "assign";
    }}>${a("assign_ean", t)}</button>
              <nachschub-artikel-form .api=${this.api} .lang=${t}
                .prefill=${{ name: this._name(), ean: this._ean, packung: ((i = (e = this._lookup) == null ? void 0 : e.product) == null ? void 0 : i.menge) ?? null, gebinde: ((r = (s = this._lookup) == null ? void 0 : s.product) == null ? void 0 : r.gebinde) ?? 1, kategorie: ((d = (o = this._lookup) == null ? void 0 : o.product) == null ? void 0 : d.kategorie) ?? null, gruppe: ((S = (h = this._lookup) == null ? void 0 : h.product) == null ? void 0 : S.gruppe) ?? null }}
                .shops=${this.shops}
                .hint=${this._hint()}
                ?bought=${this._direct()}
                @saved=${(M) => {
      this._direct() && (this._announce(), this.dispatchEvent(new CustomEvent("item-created", { detail: M.detail, bubbles: !0, composed: !0 })));
    }}
                .groups=${[...new Set(this.items.map((M) => M.gruppe).filter(Boolean))]}
                @close=${() => this._close()}></nachschub-artikel-form></div>` : l`<div class="wait">${a("looking_up", t)}</div>`}
    </div>`;
  }
};
Vt.properties = {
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
}, Vt.styles = [
  at,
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
let ve = Vt;
customElements.define("nachschub-scan-flow", ve);
const Pe = class Pe extends Q {
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.detach = $i(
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
    const t = this.item, e = De(t), i = !V(t), s = i && t.bestand <= 0, r = Le(t.mhd, this.lang), o = this.photo ? { backgroundImage: `url(${this.photo})` } : { background: ki(t.name) };
    return l`
      <div class="tile ${e ? "empty" : s ? "gone" : "ok"} ${i ? "stock-only" : ""} ${this.pulse ? "pulse" : ""} ${this.counted ? "counted-on" : ""}"
        role="button" aria-label="${i ? `${t.name}, ${t.bestand}` : `${t.name}, ${t.bestand} / ${t.soll}`}${e ? `, ${a("empty", this.lang)}` : ""}">
        <div class="img ${this.photo ? "photo" : ""}" style=${pe(o)}>
          ${this.photo ? v : l`<span class="symbol">${st(t.symbol)}</span>`}
          ${t.favorit ? l`<span class="favstar" data-favstar aria-hidden="true">★</span>` : v}
          ${this.inBasket ? l`<span class="pill basket">${a("in_basket_pill", this.lang)}</span>` : this.counted ? l`<span class="pill counted">${a("counted", this.lang)}</span>` : e ? l`<span class="pill empty-pill">${a("empty", this.lang)}</span>` : s ? l`<span class="pill gone-pill">${a("empty", this.lang)}</span>` : i ? v : l`<span class="okdot" aria-hidden="true">✓</span>`}
        </div>
        <div class="name">${t.name}</div>
        <div class="meta">
          <span class="count">${i ? `${t.bestand} ${t.einheit || a("pieces_short", this.lang)}` : `${t.bestand} / ${t.soll}${wt(t)}`}</span>
          ${r ? l`<span class="mhd ${r.level}">${r.text}</span>` : v}
        </div>
        ${i ? l`<div class="bar none"></div>` : l`<div class="bar"><div style=${pe({ width: `${cs(t) * 100}%` })}></div></div>`}
      </div>
    `;
  }
};
Pe.properties = {
  item: { attribute: !1 },
  photo: {},
  counted: { type: Boolean },
  pulse: { type: Boolean },
  inBasket: { type: Boolean },
  lang: {}
};
let xe = Pe;
customElements.define("nachschub-tile", xe);
const Os = j`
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
class Ns {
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
const le = 132, Is = 3;
function ri(n, t) {
  const e = t > 0 && t <= 520 ? 3 : t > 0 && t <= 900 ? 4 : 1 / 0;
  return Math.min(n || 6, e);
}
const Ps = l`<svg class="logo" width="40" height="40" viewBox="0 0 128 128" aria-hidden="true"><rect width="128" height="128" rx="28" fill="#14532D"></rect><rect x="22" y="22" width="40" height="40" rx="9" fill="#E8F3EC"></rect><rect x="66" y="22" width="40" height="40" rx="9" fill="#E8F3EC"></rect><rect x="22" y="66" width="40" height="40" rx="9" fill="#E8F3EC"></rect><rect x="67.5" y="67.5" width="37" height="37" rx="8" fill="none" stroke="#F2C12E" stroke-width="3" stroke-dasharray="6 5"></rect><path d="M86 98 V76 M76 85 L86 75 L96 85" fill="none" stroke="#F2C12E" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></path></svg>`;
function Rs(n) {
  history.pushState(null, "", n), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }));
}
const Zt = class Zt extends tt {
  constructor() {
    super(), this._lock = new Ns(1500), this._inlineNeed = 0, this._groupsKey = "", this._rows = 1, this._group = "", this._counted = /* @__PURE__ */ new Set(), this._pulse = /* @__PURE__ */ new Set(), this._scanning = !1, this._hist = !1, this._adding = !1, this._query = "", this._mhdOnly = !1, this._favOnly = !1, this._groupsCollapsed = !1, this._groupMenu = !1, this._searching = !1, this._mode = "locked", this._width = 0;
  }
  static getStubConfig() {
    return {};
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
        return a("hist_consume", e, { name: i, n: t.vorher - t.nachher });
      case "restock":
        return a("hist_restock", e, { name: i });
      case "set_stock":
        return a("hist_set_stock", e, { name: i, n: t.nachher });
      case "undo":
        return t.item_id ? a("hist_undo", e, { name: i }) : a("hist_undo_finish", e);
      case "finish":
        return a("hist_finish", e, { n: t.nachher });
      case "merge":
        return a("hist_merge", e, { name: i, n: t.nachher });
      default:
        return a("hist_check", e, { name: i });
    }
  }
  updated() {
    this._fitChips();
    const t = this.renderRoot.querySelector(".grid");
    t && (t.style.setProperty("--rows", String(this._rows)), t.style.setProperty("--cols", String(ri(this._config.spalten, this._width))));
  }
  /** Many or long group names: collapse them into one chip instead of scrolling sideways. */
  _fitChips() {
    const t = this.renderRoot.querySelector(".chips");
    !t || !t.clientWidth || (this._groupsCollapsed ? this._inlineNeed && t.clientWidth >= this._inlineNeed + 2 && (this._groupsCollapsed = !1, this._groupMenu = !1) : t.scrollWidth > t.clientWidth + 2 && (this._inlineNeed = t.scrollWidth, this._groupsCollapsed = !0));
  }
  /** Not in stock and no item yet: note it for the shopping list. */
  async _addWish() {
    const { text: t, menge: e } = Ut(this._query);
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
  render() {
    const t = this.lang, e = this._snap, i = e ? hs(e.items) : [], s = this._query.trim().toLowerCase(), r = i.filter((T) => T.favorit).length, o = Pt(i), d = o.join("|");
    d !== this._groupsKey && (this._groupsKey = d, this._groupsCollapsed = !1, this._inlineNeed = 0);
    const h = i.filter((T) => V(T) || T.bestand > 0 || !!s || this._mode === "edit" || this._mode === "free"), S = h.filter((T) => !!s || !this._group || T.gruppe === this._group).filter((T) => !!s || !this._favOnly || !r || !!T.favorit).filter((T) => !!s || !this._mhdOnly || !!T.mhd).filter((T) => !s || T.name.toLowerCase().includes(s) || (T.gruppe ?? "").toLowerCase().includes(s));
    S.sort((T, ot) => +(!V(T) && T.bestand <= 0) - +(!V(ot) && ot.bestand <= 0));
    const M = ri(this._config.spalten, this._width);
    this._mhdOnly && !s && S.sort((T, ot) => (T.mhd ?? "").localeCompare(ot.mhd ?? ""));
    const E = i.filter((T) => T.mhd), O = (e == null ? void 0 : e.warn_tage) ?? 3, F = E.filter((T) => ht(T.mhd) <= O).length, W = !!e && (this._mode === "edit" || this._mode === "free"), rt = (T) => Math.ceil((T + (W ? 1 : 0)) / M);
    this._rows = Math.max(Is, rt(S.length), rt(h.length));
    const G = e ? e.missing.length : 0, Lt = ((e == null ? void 0 : e.recent) ?? []).slice(0, 5), Dt = this._config.einkaufen_pfad ?? this._config.navigation_path;
    return l`<div class="root" @pointerdown=${() => this._armLock()}>
      <div class="head ${this._searching ? "searching" : ""}">
        ${Ps}
        <nachschub-press @press-long=${() => this._scanning = !0}><h1>Vorrat</h1></nachschub-press>
        <div class="chips ${s ? "paused" : ""}" title=${s ? a("search_all_hint", t) : ""}>
          ${o.length || r ? l`<button class="chip ${!this._group && !(this._favOnly && r) ? "active" : ""}" data-group=""
                @click=${() => this._pick("")}>${a("all_groups", t)}</button>` : v}
          ${r ? l`<button class="chip favchip ${this._favOnly && r ? "active" : ""}" data-fav-filter
                @click=${() => this._pickFav()}>★ ${a("favourites", t)}</button>` : v}
          ${E.length ? l`<button class="chip mhdchip ${this._mhdOnly ? "active" : ""} ${F ? "warn" : ""}" data-mhd-filter
                @click=${() => this._mhdOnly = !this._mhdOnly}>${a("mhd_chip", t)}${F ? ` · ${F}` : ""}</button>` : v}
          ${this._groupsCollapsed && o.length ? l`<button class="chip groupchip ${this._group ? "active" : ""} ${this._groupMenu ? "open" : ""}" data-group-menu
                aria-expanded=${this._groupMenu ? "true" : "false"}
                @click=${() => this._groupMenu = !this._groupMenu}>${this._group || a("group", t)} ▾</button>` : o.map(
      (T) => l`<button class="chip ${this._group === T ? "active" : ""}" data-group=${T}
                  @click=${() => this._pick(T)}>${T}</button>`
    )}
        </div>
        <div class="search ${this._searching ? "open" : ""}">
          <input data-search-input type="text" inputmode="search" enterkeyhint="search" autocomplete="off"
            autocapitalize="off" spellcheck="false" .value=${this._query} placeholder=${a("search", t)}
            @input=${(T) => this._query = T.target.value} />
          <button data-search-close aria-label=${a("close", t)}
            @click=${() => {
      this._query = "", this._searching = !1;
    }}>✕</button></div>
        <button class="searchbtn ${this._searching ? "gone" : ""}" data-search aria-label=${a("search", t)}
          @click=${() => this._openSearch()}>🔍</button>
        <div class="missing" ?data-some=${G > 0}>
          ${G ? a("missing_n", t, { n: G }) : a("nothing_missing", t)}
        </div>
        ${this._mode !== "free" ? l`<nachschub-press ms="1500" @press-tap=${() => this._toggleLock()} @press-long=${() => this._enterEdit()}>
              <button class="lockbtn ${this._mode}" data-lock data-mode=${this._mode}
                aria-label=${this._mode === "locked" ? a("unlock", t) : a("lock", t)}>${this._mode === "locked" ? "🔒" : this._mode === "edit" ? "✏️" : "🔓"}</button>
            </nachschub-press>` : v}
      </div>
      ${this._groupsCollapsed && this._groupMenu ? l`<div class="groupmenu" data-group-panel>
            ${o.map(
      (T) => l`<button class="chip ${this._group === T ? "active" : ""}" data-group=${T}
                @click=${() => this._pick(T)}>${T}</button>`
    )}
          </div>` : v}
      <div class="notices">
        ${this._mode === "locked" ? l`<div class="banner locked">${a("locked_hint", t)}</div>` : v}
        ${this._mode === "capture" ? l`<div class="banner capture" data-banner="capture">${a("capture_hint", t)}</div>` : v}
        ${this._mode === "edit" ? l`<div class="banner edit" data-banner="edit">${a("edit_hint", t)}</div>` : v}
        ${this._connected ? v : l`<div class="banner">${a("disconnected", t)}</div>`}
        ${this._error ? l`<div class="error">${a("action_failed", t)}: ${this._error}</div>` : v}
      </div>
      <div class="grid ${this._mode === "locked" ? "dim" : ""}">
        ${S.map(
      (T) => l`<nachschub-tile data-id=${T.id} .item=${T} .lang=${t} .photo=${this._mode === "locked" ? void 0 : this.photoOf(T)}
            .inBasket=${((e == null ? void 0 : e.basket) ?? []).includes(T.id) || ((e == null ? void 0 : e.basket_andere) ?? []).includes(T.id)} .counted=${this._counted.has(T.id)} .pulse=${this._pulse.has(T.id)}
            @tile-tap=${() => this._tap(T)}
            @tile-long=${() => this._long(T)}></nachschub-tile>`
    )}
        ${e && s && S.length === 0 ? l`<div class="nohits" data-no-hits>${a("no_hits", t)}
              <button class="btn wishbtn" data-wish-add @click=${() => this._addWish()}>💭 ${a("wish_add", t, { q: Ut(this._query).text })}</button></div>` : v}
        ${this._wished ? l`<div class="nohits wished" data-wished>${a("wish_added", t, this._wished)}</div>` : v}
        ${W ? l`<button class="addtile" data-add-tile aria-label=${a("add_item", t)}
          @click=${() => this._adding = !0}>+</button>` : v}
      </div>
      <div class="foot">
        <div class="left">
          <div class="bar-slot">
            ${this._bar ? l`<div class="undo-bar"><span class="txt">${this._bar.text}</span>
                  <button @click=${() => this._barRun()}>${a("undo", t)}</button>
                  <svg class="ring" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15"></circle></svg></div>` : v}
          </div>
          ${Dt && G ? l`<button class="reorder" data-reorder @click=${() => Rs(Dt)}>${a("reorder_open", t, { n: G })}</button>` : v}
          <div class="hint">${a("hint_vorrat", t)}
            ${Lt.length ? l`<button class="histbtn" data-history @click=${() => this._hist = !0}>${a("recent", t)} ›</button>` : v}</div>
        </div>
      </div>
      ${this._hist ? l`<nachschub-sheet @close=${() => this._hist = !1}><div class="history">
            <h2>${a("recent", t)}</h2><ul>
              ${Lt.map(
      (T) => l`<li><div class="txt"><div class="what">${this._describe(T)}</div>
                    <div class="meta">${this._time(T.zeit)} · ${T.quelle}</div></div>
                  ${T.rueckgaengig || T.art === "undo" ? l`<span class="nobtn"></span>` : l`<button @click=${() => this._undo(T.id)}>${a("undo", t)}</button>`}</li>`
    )}</ul></div></nachschub-sheet>` : v}
      ${this._adding ? l`<div class="scan-overlay"><div class="add-wrap"><nachschub-artikel-form .api=${this.api} .lang=${t}
            .groups=${Pt(i)} .shops=${(e == null ? void 0 : e.shops) ?? []}
            @close=${() => this._adding = !1}></nachschub-artikel-form></div></div>` : v}
      ${this._scanning ? l`<div class="scan-overlay"><nachschub-scan-flow .api=${this.api} .lang=${t}
            .items=${(e == null ? void 0 : e.items) ?? []} .shops=${(e == null ? void 0 : e.shops) ?? []} .openable=${!0}
            @open-item=${(T) => this._menuItem = e == null ? void 0 : e.items.find((ot) => ot.id === T.detail)}
            @close=${() => this._scanning = !1}></nachschub-scan-flow></div>` : v}
      ${this._menuItem ? l`<nachschub-item-menu .item=${(e == null ? void 0 : e.items.find((T) => T.id === this._menuItem.id)) ?? this._menuItem}
            .api=${this.api} .groups=${Pt(i)} .shops=${(e == null ? void 0 : e.shops) ?? []} .items=${(e == null ? void 0 : e.items) ?? []}
            .photo=${this.photoOf(this._menuItem)} .lang=${t}
            @status-changed=${(T) => this._statusChanged(T)}
            @close=${() => this._menuItem = void 0}></nachschub-item-menu>` : v}
    </div>`;
  }
};
Zt.properties = {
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
  _groupsCollapsed: { state: !0 },
  _groupMenu: { state: !0 },
  _searching: { state: !0 },
  _mode: { state: !0 },
  _width: { state: !0 }
}, Zt.styles = [
  at,
  nt,
  Os,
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
        grid-template-rows: repeat(var(--rows), minmax(${j`${le}px`}, 1fr));
        overflow: auto;
      }
      .addtile {
        min-height: ${j`${le}px`};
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
        min-height: ${j`${le}px`};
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
let we = Zt;
customElements.define("nachschub-vorrat-card", we);
const Hs = [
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
], Qt = class Qt extends Q {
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
              aria-label=${a("rename", e)} .value=${t.neu}
              @click=${(i) => i.preventDefault()}
              @input=${(i) => this._set(t.id, { neu: i.target.value })}
              @keydown=${(i) => {
      i.stopPropagation(), i.key === "Enter" && this._endEdit(t), i.key === "Escape" && this._endEdit(t, !0);
    }}
              @blur=${() => this._endEdit(t)} />` : l`<button class="nm namebtn" data-rename title=${a("rename", e)} @click=${(i) => this._startEdit(i, t)}>
              ${this._renamed(t) ? l`<span class="new">${t.neu}</span> <s class="old">${t.name}</s>` : l`<span class="new">${t.name}</span>`}<span class="pen" aria-hidden="true">✎</span></button>`}
        <div class="sub">${t.gruppe ?? a("no_group", e)}${t.vorschlag || t.ziel ? " →" : ` · ${a("group_no_suggestion", e)}`}
          ${t.quelle ? l`<span class="src">${a(t.quelle === "ean" ? "group_src_ean" : "group_src_name", e)}</span>` : v}</div>
      </div>
      <input class="field ziel" list="nachschub-groups" .value=${t.ziel} placeholder=${a("group_none_found", e)}
        @input=${(i) => {
      const s = i.target.value;
      this._set(t.id, { ziel: s, an: s.trim() !== "" && s.trim() !== t.gruppe });
    }} />
    </label>`;
  }
  render() {
    const t = this.lang, e = this._rows ?? [], i = e.filter((d) => d.vorschlag !== d.gruppe || !d.vorschlag), s = e.filter((d) => d.vorschlag && d.vorschlag === d.gruppe), r = this._changes().length, o = [.../* @__PURE__ */ new Set([...Hs, ...e.map((d) => d.gruppe).filter((d) => !!d)])].sort();
    return l`<div class="sort">
      <div class="top"><button class="btn" data-group-close @click=${() => this._close()}>←</button>
        <b>${a("group_sort", t)}</b></div>
      <div class="hint">${a("group_sort_hint", t)}</div>
      ${this._error ? l`<div class="err">${this._error}</div>` : v}
      ${!this._rows && this._busy ? l`<div class="hint" data-group-loading>${a("group_loading", t)}</div>` : v}
      <datalist id="nachschub-groups">${o.map((d) => l`<option value=${d}></option>`)}</datalist>
      <div class="list">${i.map((d) => this._row(d))}</div>
      ${s.length ? l`<div class="hint" data-group-fine>${a("group_fine", t, { n: s.length })}</div>` : v}
      ${this._rows ? l`<button class="btn primary apply" data-group-apply ?disabled=${this._busy || r === 0} @click=${() => this._apply()}>
            ${this._busy && r ? `${this._done} / ${r}` : a("group_apply", t, { n: r })}</button>` : v}
    </div>`;
  }
};
Qt.properties = {
  api: { attribute: !1 },
  lang: {},
  _rows: { state: !0 },
  _busy: { state: !0 },
  _error: { state: !0 },
  _done: { state: !0 }
}, Qt.styles = [
  at,
  nt,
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
let ke = Qt;
customElements.get("nachschub-group-sort") || customElements.define("nachschub-group-sort", ke);
function Fs(n) {
  if (!/^\d{7,}$/.test(n)) return "";
  const e = [...n.slice(0, -1)].map(Number).reverse().reduce((i, s, r) => i + s * (r % 2 === 0 ? 3 : 1), 0);
  return String((10 - e % 10) % 10);
}
function qs(n) {
  const t = Si(n), e = Oe(n), i = t ? [`GS1-Daten erkannt → EAN ${t}`] : [];
  e != null && e.mhd && i.push(`  MHD: ${e.mhd}`), (e == null ? void 0 : e.kg) !== void 0 && i.push(`  Gewicht: ${e.kg} kg`), (e == null ? void 0 : e.preis) !== void 0 && i.push(`  Preis: ${e.preis.toFixed(2)}`), e != null && e.charge && i.push(`  Charge: ${e.charge}`);
  const s = t ?? n, r = /^\d+$/.test(s), o = [
    ...i,
    `Code: "${s}" (${s.length} Zeichen)`,
    `Nur Ziffern: ${r ? "ja" : "nein"}`
  ];
  if (r) {
    o.push(`Länge ${s.length}: ${[8, 12, 13, 14].includes(s.length) ? "gültige EAN-Länge" : "keine EAN-Länge (8/12/13/14)"}`), o.push(`Erstes Zeichen: ${s[0]}`);
    const d = Fs(s);
    o.push(`Prüfziffer: ${s.slice(-1)} (erwartet ${d}) → ${Tt(s) ? "gültig" : "UNGÜLTIG"}`), s.length === 13 && s[0] === "2" && o.push(`Gewichtsware (Präfix 2): Artikelteil = ${s.slice(0, 7)}, Rest = ${s.slice(7)}`);
  }
  return o;
}
const Yt = class Yt extends Q {
  constructor() {
    super(), this.lang = "de", this._code = "", this._report = "", this._busy = !1;
  }
  _env() {
    var i;
    const t = Ts((i = this.api) == null ? void 0 : i.hass), e = zs();
    return [
      `Companion-App-Bus: ${t.externalBus ? "ja" : "nein"}, hasBarCodeScanner: ${JSON.stringify(t.hasBarCodeScanner)}, BarcodeDetector: ${t.barcodeDetector ? "ja" : "nein"}`,
      e ? `Letzter Scan ${e.at} (${e.via}): ${e.raw}` : "Noch kein Scan in dieser Sitzung."
    ];
  }
  async _scan() {
    var e;
    const t = await Ti((e = this.api) == null ? void 0 : e.hass, { title: a("diag", this.lang), description: a("diag_hint", this.lang) });
    t.status === "ok" ? (this._code = t.raw ?? t.code, await this._check()) : this._report = [...this._env(), `Scan: ${t.status}`].join(`
`);
  }
  async _check() {
    const t = this._code.trim(), e = Si(t) ?? t;
    this._busy = !0;
    const i = [...this._env(), "", ...qs(t)];
    if (e && Tt(e))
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
        <b>${a("diag", t)}</b></div>
      <div class="hint">${a("diag_hint", t)}</div>
      <div class="row-actions">
        <button class="btn primary" data-diag-scan @click=${() => this._scan()}>${a("diag_scan", t)}</button>
      </div>
      <input class="field" data-diag-input inputmode="numeric" autocomplete="off" .value=${this._code} placeholder="EAN"
        @input=${(e) => this._code = e.target.value} />
      <div class="row-actions">
        <button class="btn" data-diag-check ?disabled=${this._busy} @click=${() => this._check()}>${a("diag_check", t)}</button>
        <button class="btn" data-diag-copy @click=${() => this._copy()}>${a("diag_copy", t)}</button>
      </div>
      <pre data-diag-report>${this._report || this._env().join(`
`)}</pre>
    </div>`;
  }
};
Yt.properties = {
  api: { attribute: !1 },
  lang: {},
  _code: { state: !0 },
  _report: { state: !0 },
  _busy: { state: !0 }
}, Yt.styles = [
  at,
  nt,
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
let ye = Yt;
customElements.define("nachschub-scan-diag", ye);
const Bi = "nachschub-store", Us = () => {
  try {
    return localStorage.getItem(Bi) ?? "";
  } catch {
    return "";
  }
}, Jt = class Jt extends tt {
  constructor() {
    super(), this._view = "list", this._menu = !1, this._store = Us(), this._checked = /* @__PURE__ */ new Set(), this._q = "", this._allQ = "", this._fromSearch = !1, this._wishQ = "";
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
      localStorage.setItem(Bi, t);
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
        this._mhd = { item: t, days: r, date: qt(de(/* @__PURE__ */ new Date(), r)) };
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
    var h, S;
    const e = this._byId(t);
    if (!e) return;
    if (this._wish) return this._fulfil(e);
    const i = this.lang, s = e.name;
    if (e.status !== "aktiv") return this._say(a("toast_inactive", i, { name: s }));
    const r = a("toast_home", i, { a: e.bestand, b: e.soll });
    if ((h = this._snap) != null && h.basket.includes(t)) return this._say(`${a("toast_in_basket", i, { name: s })} · ${r}`);
    if (!((S = this._snap) != null && S.missing.includes(t))) return this._say(`${a("toast_not_missing", i, { name: s })} · ${r}`, t);
    const o = this._scanInfo;
    this._scanInfo = void 0, await this._bought(e, void 0, o == null ? void 0 : o.mhd);
    const d = o != null && o.mhd ? ` · MHD ${xt(/* @__PURE__ */ new Date(o.mhd + "T00:00"), i)}` : "";
    this._say(`${a("toast_bought", i, { name: s })} · ${r}${d}`);
  }
  /** A new item created while shopping: straight into the basket. */
  async _created(t) {
    if (this._wish) return this._fulfil(t);
    const e = this._scanInfo;
    this._scanInfo = void 0, await this._bought(t, void 0, e == null ? void 0 : e.mhd), this._say(a("toast_bought", this.lang, { name: t.name }), void 0, this._undoBuy(t.id));
  }
  /** Scanned at home because it ran out: stock down to the threshold, so it is missing. */
  async _toList(t) {
    var d;
    const e = this._byId(t);
    if (!e) return;
    const i = this.lang, s = e.name;
    if (e.status !== "aktiv") return this._say(a("toast_inactive", i, { name: s }));
    if (e.nachkauf === !1) return this._say(a("toast_stock_only", i, { name: s }));
    if ((d = this._snap) != null && d.missing.includes(t)) return this._say(a("toast_already_on_list", i, { name: s }));
    const r = e.bestand, o = Math.min(r, e.schwelle);
    await this.run(() => this.api.setStock(t, o)) && this._say(a("toast_on_list", i, { name: s }), void 0, () => this.run(() => this.api.setStock(t, r)));
  }
  /** A wish is bought as this item: into the basket with the wished amount. */
  async _fulfil(t) {
    const e = this._wish;
    this._wish = void 0;
    const i = this._scanInfo;
    if (this._scanInfo = void 0, t.status !== "aktiv") return this._say(a("toast_inactive", this.lang, { name: t.name }));
    await this._bought(t, e.menge, i == null ? void 0 : i.mhd), await this.run(() => this.api.removeWish(e.id)) && this._say(a("wish_bought", this.lang, { w: e.text, name: t.name }), void 0, async () => {
      await this.run(() => this.api.takeFromBasket(t.id)), await this.run(() => this.api.addWish(e.text, e.menge));
    });
  }
  /** A wish noted from the search field; "3x Schokolade" gives the amount. */
  async _addWish(t) {
    const { text: e, menge: i } = Ut(t);
    if (!e || !this._connected) return;
    let s = "";
    await this.run(async () => s = await this.api.addWish(e, i)) && (this._q = "", this._say(a("wish_added", this.lang, { n: i, w: e }), void 0, () => this.run(() => this.api.removeWish(s))));
  }
  /** Ticked off without an item (bought something unrelated, or not wanted any more). */
  async _wishDone(t) {
    this._wish = void 0, await this.run(() => this.api.removeWish(t.id)) && this._say(a("wish_done", this.lang, { w: t.text }), void 0, () => this.run(() => this.api.addWish(t.text, t.menge)));
  }
  _openWish(t) {
    this._wish = t, this._wishQ = t.text;
  }
  _wishRow(t) {
    const e = this.lang;
    return l`<div class="row wish" data-wish=${t.id}>
      <div class="wsym" aria-hidden="true">💭</div>
      <div class="txt"><div class="nm">${t.text}</div>
        <div class="sub">${t.von ? a("wish_by", e, { who: t.von }) : a("wish", e)}</div></div>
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
          <div><div class="nm big">${e.menge} × ${e.text}</div><div class="sub">${a("wish_how", t)}</div></div></div>
        <button class="btn primary" data-wish-scan @click=${() => {
      this._view = "scanbuy";
    }}>▦ ${a("wish_scan", t)}</button>
        <input class="field" data-wish-q .value=${this._wishQ} placeholder=${a("search_items", t)}
          @input=${(o) => this._wishQ = o.target.value} />
        <div class="hits">${s.map((o) => l`<button class="row hit" data-wish-pick=${o.id} @click=${() => this._fulfil(o)}>
            ${Z(o, this.photoOf(o), 40)}<div class="txt"><div class="nm">${o.name}</div>
            <div class="sub">${a("have_target", t, { b: o.bestand, s: `${o.soll}${wt(o)}` })}</div></div><span class="addbtn">+</span></button>`)}</div>
        <button class="btn create" data-wish-new @click=${() => {
      this._view = "add", this._prefill = { name: e.text }, this._fromSearch = !0;
    }}>
          ${a("create_named", t, { q: e.text })}</button>
        <div class="row-actions">
          <button class="btn" data-wish-done @click=${() => this._wishDone(e)}>${a("wish_done_btn", t)}</button>
          <button class="btn" data-wish-cancel @click=${() => this._wish = void 0}>${a("cancel", t)}</button>
        </div>
      </div>
    </nachschub-sheet>`;
  }
  /** Search hit or quick pick: into the basket, with undo. */
  async _quickBuy(t) {
    if (!this._connected) return;
    const e = this.lang;
    await this._bought(t), this._say(a("added_to_basket", e, { name: t.name, a: t.bestand, b: t.soll }), void 0, this._undoBuy(t.id)), this._q = "";
  }
  _searchPanel() {
    const t = this.lang, e = this._snap, i = new Set((e == null ? void 0 : e.basket) ?? []), s = ((e == null ? void 0 : e.items) ?? []).filter((d) => d.status === "aktiv"), r = this._q.trim().toLowerCase();
    let o;
    if (r) {
      const d = s.filter((h) => h.name.toLowerCase().includes(r) || (h.gruppe ?? "").toLowerCase().includes(r)).slice(0, 20);
      o = l`<div class="hits">
        ${d.map((h) => {
        var S;
        return l`<div class="row hit" data-hit=${h.id}>
          ${Z(h, this.photoOf(h), 44)}
          <div class="txt"><div class="nm">${h.name}</div>
            <div class="sub">${a("have_target", t, { b: h.bestand, s: h.soll })}</div></div>
          ${i.has(h.id) ? l`<span class="pill">${a("in_basket_pill", t)}</span>` : (S = h.korb_andere) != null && S.length ? l`<span class="pill who">${this._othersLabel(h)}</span>
                <button class="check addbtn" data-hit-add aria-label=${h.name} @click=${() => this._quickBuy(h)}>+</button>` : l`<button class="check addbtn" data-hit-add aria-label=${h.name} @click=${() => this._quickBuy(h)}>+</button>`}
        </div>`;
      })}
        <button class="btn create" data-create @click=${() => {
        this._prefill = { name: this._q.trim() }, this._fromSearch = !0, this._view = "add";
      }}>
          ${a("create_named", t, { q: this._q.trim() })}</button>
        <button class="btn create wishbtn" data-wish-add @click=${() => this._addWish(this._q)}>
          💭 ${a("wish_add", t, { q: Ut(this._q).text })}</button>
      </div>`;
    } else {
      const d = s.filter((h) => h.gekauft && !h.ean && !i.has(h.id)).sort((h, S) => (S.gekauft ?? "").localeCompare(h.gekauft ?? "")).slice(0, 10);
      o = d.length ? l`<div class="recent"><div class="section">${a("recent_bought", t)}</div>
            <div class="chips-wrap">${d.map((h) => l`<button class="chipx qb" data-recent=${h.id}
              @click=${() => this._quickBuy(h)}><span class="qs">${st(h.symbol)}</span> ${h.name}</button>`)}</div></div>` : v;
    }
    return l`<div class="searchpanel">
      <input class="field" data-search-input type="text" inputmode="search" enterkeyhint="search" autocomplete="off"
        autocapitalize="off" spellcheck="false" .value=${this._q} placeholder=${a("search_items", t)}
        @input=${(d) => this._q = d.target.value} />
      ${o}
    </div>`;
  }
  /** Out of the basket again; the toast can put it back with amount and date. */
  async _uncheck(t) {
    if (!this._connected) return;
    const e = t.korb ?? void 0, i = t.korb_mhd ?? void 0;
    await this.run(() => this.api.takeFromBasket(t.id)) && this._say(
      a("toast_out_of_basket", this.lang, { name: t.name }),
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
      this._say(a("toast_finished", this.lang), void 0, () => this.run(() => this.api.undo(i)), 1e4);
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
    return t.days === "date" ? t.date : qt(de(/* @__PURE__ */ new Date(), t.days));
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
        <div class="sub">${e === "basket" ? a("basket_now", i, { a: t.bestand, b: `${t.soll}${wt(t)}`, k: t.korb ?? 0 }) : a("have_target", i, { b: t.bestand, s: `${t.soll}${wt(t)}` })}${t.gebinde > 1 ? " · " + a("pack_of", i, { n: this._packs(t), g: t.gebinde }) : ""}</div>
        ${e === "basket" ? l`<nachschub-stepper compact data-basket-step .min=${0}
              .value=${Math.max(1, Math.round((t.korb ?? 1) / Math.max(1, t.gebinde)))}
              @change=${(s) => this._setBasket(t, s.detail)}></nachschub-stepper>` : v}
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
    var s;
    const t = this.lang, e = this._allQ.trim().toLowerCase(), i = (((s = this._snap) == null ? void 0 : s.items) ?? []).filter(
      (r) => !e || r.name.toLowerCase().includes(e) || (r.gruppe ?? "").toLowerCase().includes(e)
    );
    return l`<div class="all-items">
      <button class="btn" data-back @click=${() => {
      this._view = "list", this._allQ = "";
    }}>←</button>
      <input class="field" data-all-search type="text" inputmode="search" enterkeyhint="search" autocomplete="off"
        autocapitalize="off" spellcheck="false" .value=${this._allQ} placeholder=${a("search_items", t)}
        @input=${(r) => this._allQ = r.target.value} />
      ${i.map(
      (r) => l`<div class="row" data-row=${r.id}>
          ${Z(r, this.photoOf(r), 44)}
          <div class="txt"><div class="nm">${r.name}</div>
            <div class="sub">${[
        r.status === "aktiv" ? "" : a(r.status === "pausiert" ? "paused" : "archived", t),
        r.nachkauf === !1 ? a("stock_only", t) : ""
      ].filter(Boolean).join(" · ")}</div></div>
          ${r.status === "aktiv" ? l`<button class="btn small" data-pause @click=${() => this.run(() => this.api.updateItem(r.id, { status: "pausiert" }))}>${a("pause", t)}</button>` : l`<button class="btn small" data-reactivate @click=${() => this.run(() => this.api.updateItem(r.id, { status: "aktiv" }))}>${a("reactivate", t)}</button>`}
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
      <div class="count-banner"><span>${a("count_title", t)}</span>
        <span data-progress>${a("checked_n", t, { a: i, b: e.length })}</span></div>
      <div class="progress"><div class="pbar" data-pbar=${e.length ? Math.round(i / e.length * 100) : 0}></div></div>
      <div class="hint">${a("count_hint", t)}</div>
      <div class="count-list">
        ${e.map(
      (o) => l`<div class="row ${this._checked.has(o.id) ? "ok" : ""}" data-row=${o.id}>
            ${Z(o, this.photoOf(o), 44)}
            <div class="txt"><div class="nm">${o.name}</div><div class="sub">Soll ${o.soll}</div></div>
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
    }}>${a("finish", t)}</button>
        <button class="btn primary" data-all-ok @click=${() => this._checkAll()}>${a("all_ok", t)}</button>
      </div>
    </div>`;
  }
  /** Nothing to buy: friendly hint plus expiry and last-shopping info. */
  _empty() {
    var d;
    const t = this.lang, e = this._snap, i = (e == null ? void 0 : e.warn_tage) ?? 3, s = ((e == null ? void 0 : e.items) ?? []).filter((h) => h.status === "aktiv" && h.mhd && ht(h.mhd) <= i && h.bestand > 0).sort((h, S) => (h.mhd ?? "").localeCompare(S.mhd ?? ""))[0], r = e != null && e.shopping_finished_at ? new Date(e.shopping_finished_at) : null, o = r && !Number.isNaN(r.getTime());
    return l`<div class="lists empty" data-empty>
      <div class="big">${st("nachschub:tuete")}</div>
      <h2>${a("all_there", t)}</h2>
      <p>${a("all_there_hint", t)}</p>
      ${s ? l`<div class="info warn" data-soon>${Z(s, this.photoOf(s), 44)}
            <div><b>${a("expiry_soon", t, { name: s.name })}</b>
              <small>${((d = Le(s.mhd, t)) == null ? void 0 : d.text) ?? xt(/* @__PURE__ */ new Date(s.mhd + "T00:00"), t)}</small></div></div>` : v}
      ${o ? l`<div class="info" data-last><div><b>${a("last_shopping", t, { d: xt(r, t) })}</b></div></div>` : v}
    </div>`;
  }
  _list() {
    this.lang;
    const t = this._snap, e = t ? t.missing.filter((E) => !this._taken(E)).map((E) => this._byId(E)).filter((E) => !!E) : [], i = e.filter((E) => this._visibleHere(E)), s = e.filter((E) => !this._visibleHere(E)), r = t ? t.basket.map((E) => this._byId(E)).filter((E) => !!E) : [], o = t ? (t.basket_andere ?? []).map((E) => this._byId(E)).filter((E) => !!E) : [], d = (t == null ? void 0 : t.wishes) ?? [], h = i.length + r.length + d.length, S = this._q.trim() !== "", M = h === 0 && s.length === 0 && o.length === 0 && d.length === 0;
    return l`<div class="lists">${this._searchPanel()}${S ? v : M ? this._empty() : this._content(i, s, r, o, d, h)}</div>`;
  }
  _content(t, e, i, s, r, o) {
    const d = this.lang, h = [...new Set(e.flatMap((O) => O.laeden))], S = /* @__PURE__ */ new Map();
    for (const O of t) S.set(O.gruppe ?? "", [...S.get(O.gruppe ?? "") ?? [], O]);
    const M = [...S.keys()].sort((O, F) => O === "" ? 1 : F === "" ? -1 : O.localeCompare(F)), E = M.some((O) => O !== "");
    return l`<div class="content">
      ${o > 0 ? l`<div class="prog" data-progress-card><b>${a("progress_n", d, { a: i.length, b: o })}</b>
            <div class="ibar"><i data-w=${Math.round(i.length / o * 100)}></i></div></div>` : v}
      ${r.length ? l`<div class="grp wishes-head"><span>${a("wishes", d)}</span><span>${r.length}</span></div>
            <div class="wish-list">${r.map((O) => this._wishRow(O))}</div>` : v}
      <div class="missing-list">${M.map((O) => l`<div class="grpblock">
        ${E ? l`<div class="grp"><span>${O || a("no_group", d)}</span><span>${S.get(O).length}</span></div>` : v}
        ${S.get(O).map((F) => this._row(F, "missing"))}</div>`)}</div>
      ${i.length || !s.length ? l`<div class="section">${a(s.length ? "in_basket_mine" : "in_basket", d)} (${i.length})</div>` : v}
      <div class="basket-list">${i.map((O) => this._row(O, "basket"))}</div>
      ${s.length ? l`<div class="section">${a("in_basket_others", d)} (${s.length})</div>
            <div class="others-list">${s.map((O) => l`<div class="row other" data-other=${O.id}>
              ${Z(O, this.photoOf(O), 44)}
              <div class="txt"><div class="nm">${O.name}</div>
                <div class="sub">${a("have_target", d, { b: O.bestand, s: O.soll })}</div></div>
              <span class="pill who">${this._othersLabel(O)}</span>
            </div>`)}</div>` : v}
      <div class="hidden-slot">
        ${e.length ? l`<div class="hidden-note"><span>${a("only_at", d, { n: e.length, shops: h.join(", ") })}</span>
              <button data-show-all @click=${() => this._setStore("")}>${a("show_all", d)}</button></div>` : v}
      </div></div>`;
  }
  render() {
    var r;
    const t = this.lang, e = this._snap, i = (e == null ? void 0 : e.shops) ?? [], s = (e == null ? void 0 : e.basket.length) ?? 0;
    return l`<div class="root">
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
        ${this._menu ? l`<div class="menu">
              <button data-menu-action="add_item" @click=${() => {
      this._menu = !1, this._view = "add";
    }}>${a("add_item", t)}</button>
              <button data-menu-action="scan_list" @click=${() => {
      this._menu = !1, this._view = "scanlist";
    }}>${a("scan_list", t)}</button>
              <button data-menu-action="scan_item" @click=${() => {
      this._menu = !1, this._view = "scan";
    }}>${a("scan_item", t)}</button>
              <button data-menu-action="count_mode" @click=${() => {
      this._menu = !1, this._checked = /* @__PURE__ */ new Set(), this._view = "count";
    }}>${a("count_mode", t)}</button>
              <button data-menu-action="all_items" @click=${() => {
      this._menu = !1, this._view = "all";
    }}>${a("all_items", t)}</button>
              <button data-menu-action="group_sort" @click=${() => {
      this._menu = !1, this._view = "groups";
    }}>${a("group_sort", t)}</button>
              <button data-menu-action="diag" class="muted" @click=${() => {
      this._menu = !1, this._view = "diag";
    }}>${a("diag", t)}</button>
            </div>` : v}
      </div>
      <div class="stores">
        ${i.length && this._view === "list" ? ["", ...i].map((o) => l`<button class="chipx ${this._store === o ? "on" : ""}" data-store=${o}
              @click=${() => this._setStore(o)}>${(o === "" ? a("all", t) : o) + this._countLabel(o)}</button>`) : v}
      </div>
      <div class="notices">
        ${this._connected ? v : l`<div class="banner">${a("disconnected", t)}</div>`}
        ${this._error ? l`<div class="error">${a("action_failed", t)}: ${this._error}</div>` : v}
        ${this._toast ? l`<div class="toast" data-toast><span>${this._toast.text}</span>
              ${this._toast.itemId ? l`<button data-toast-buy @click=${() => {
      const o = this._toast.itemId;
      this._toast = void 0;
      const d = this._byId(o);
      d && this._bought(d);
    }}>${a("buy_anyway", t)}</button>` : v}
              ${this._toast.undo ? l`<button data-toast-undo @click=${() => {
      const o = this._toast.undo;
      this._toast = void 0, o();
    }}>${a("undo", t)}</button>` : v}
              <button data-toast-close aria-label=${a("close", t)} @click=${() => this._toast = void 0}>✕</button></div>` : v}
      </div>
      <div class="body">
        ${this._view === "add" ? l`<nachschub-artikel-form .api=${this.api} .lang=${t} .groups=${Pt((e == null ? void 0 : e.items) ?? [])}
              .shops=${i} .prefill=${this._prefill} ?bought=${!!this._wish}
              @saved=${(o) => {
      this._wish ? this._fulfil(o.detail) : this._fromSearch && this._quickBuy(o.detail);
    }}
              @close=${() => {
      this._view = "list", this._fromSearch = !1, this._prefill = void 0, this._wish = void 0;
    }}></nachschub-artikel-form>` : this._view === "scanbuy" ? l`<nachschub-scan-flow .api=${this.api} .lang=${t} .items=${(e == null ? void 0 : e.items) ?? []} .shops=${i} mode="buy"
                @scan-info=${(o) => this._scanInfo = o.detail}
                @item-created=${(o) => void this._created(o.detail)}
                @item-scanned=${(o) => void this._scanned(o.detail)}
                .wishName=${((r = this._wish) == null ? void 0 : r.text) ?? ""}
                @close=${() => {
      this._view = "list", this._wish = void 0;
    }}></nachschub-scan-flow>` : this._view === "scanlist" ? l`<nachschub-scan-flow .api=${this.api} .lang=${t} .items=${(e == null ? void 0 : e.items) ?? []} .shops=${i} mode="list"
                @item-scanned=${(o) => void this._toList(o.detail)}
                @item-created=${(o) => this._say(a("toast_on_list", t, { name: o.detail.name }))}
                @close=${() => this._view = "list"}></nachschub-scan-flow>` : this._view === "scan" ? l`<nachschub-scan-flow .api=${this.api} .lang=${t} .items=${(e == null ? void 0 : e.items) ?? []} .shops=${i}
                @close=${() => this._view = "list"}></nachschub-scan-flow>` : this._view === "groups" ? l`<nachschub-group-sort .api=${this.api} .lang=${t}
                  @close=${(o) => {
      var d;
      this._view = "list", (d = o.detail) != null && d.n && this._say(a("group_done", t, { n: o.detail.n }));
    }}></nachschub-group-sort>` : this._view === "diag" ? l`<nachschub-scan-diag .api=${this.api} .lang=${t} @close=${() => this._view = "list"}></nachschub-scan-diag>` : this._view === "all" ? this._allItems() : this._view === "count" ? this._countView() : this._list()}
      </div>
      <div class="foot-slot">
        ${this._view === "list" ? l`<div class="foot"><div class="hint">${a("shopping_hint", t)}</div>
              <button class="btn primary finish" data-finish ?disabled=${!this._connected || s === 0}
                @click=${() => this._finish()}>${a("finish_shopping", t)}</button></div>` : v}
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
        <div class="sheet-head">${Z(e.item, this.photoOf(e.item), 52)}
          <div><div class="nm big">${e.item.name}</div><div class="sub">${a("buy_amount_title", t)}</div></div></div>
        <div class="buyrow"><span class="lbl">${a("buy", t)}</span>
          <nachschub-stepper big .value=${e.n} .min=${1}
            @change=${(i) => this._amount = { ...e, n: i.detail }}></nachschub-stepper></div>
        <div class="sub">${e.item.gebinde > 1 ? a("pack_of", t, { n: e.n, g: e.item.gebinde }) : a("buy_note", t, { n: e.n })}</div>
        <div class="row-actions">
          <button class="btn" data-cancel @click=${() => this._amount = void 0}>${a("cancel", t)}</button>
          <button class="btn primary" data-save ?disabled=${e.n < 1} @click=${() => this._saveAmount()}>${a("apply", t)}</button>
        </div>
      </div>
    </nachschub-sheet>`;
  }
  _mhdSheet() {
    const t = this.lang, e = this._mhd, i = [.../* @__PURE__ */ new Set([3, 5, 7, ...typeof e.days == "number" ? [e.days] : []])].sort((h, S) => h - S), s = this._mhdIso(), [r, o, d] = s.split("-").map(Number);
    return l`<nachschub-sheet @close=${() => this._mhd = void 0}>
      <div class="amount">
        <div class="sheet-head">${Z(e.item, this.photoOf(e.item), 52)}
          <div><div class="nm big">${e.item.name}</div><div class="sub">${a("expiry_q", t)}</div></div></div>
        <div class="chips-wrap">
          ${i.map((h) => l`<button class="chipx ${e.days === h ? "on" : ""}" data-days=${h}
            @click=${() => this._mhd = { ...e, days: h }}>${a("days_n", t, { n: h })}</button>`)}
          <button class="chipx ${e.days === "date" ? "on" : ""}" data-days="date"
            @click=${() => this._mhd = { ...e, days: "date" }}>${a("date", t)}</button>
        </div>
        ${e.days === "date" ? l`<input class="field" type="date" data-date .value=${e.date}
              @input=${(h) => this._mhd = { ...e, date: h.target.value }} />` : v}
        <div class="sub">${a("expiry_hint", t)}</div>
        <div class="row-actions">
          <button class="btn" data-skip @click=${() => this._mhd = void 0}>${a("skip", t)}</button>
          <button class="btn primary" data-save ?disabled=${!s} @click=${() => this._saveMhd()}>${a("accept_date", t, { d: xt(new Date(r, o - 1, d), t) })}</button>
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
Jt.properties = {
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
}, Jt.styles = [
  at,
  nt,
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
let $e = Jt;
customElements.define("nachschub-einkaufen-card", $e);
const Xt = class Xt extends tt {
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
    ).filter((i) => t === void 0 || ht(i.mhd) <= t).sort((i, s) => i.mhd.localeCompare(s.mhd));
  }
  _level(t) {
    var i;
    const e = ((i = this._snap) == null ? void 0 : i.warn_tage) ?? 3;
    return t <= 0 ? "red" : t <= e ? "yellow" : "ok";
  }
  _when(t) {
    const e = this.lang;
    return t < 0 ? a("mhd_expired", e) : t === 0 ? a("today", e) : t === 1 ? a("tomorrow", e) : a("mhd_in_days", e, { n: t });
  }
  /** Expired rows: how long ago, next to the date (the pill only says "expired"). */
  _ago(t) {
    if (t >= 0) return "";
    const e = this.lang;
    return ` · ${t === -1 ? a("yesterday", e) : a("mhd_days_ago", e, { n: -t })}`;
  }
  render() {
    const t = this.lang, e = this._rows(), i = e.map((o) => this._level(ht(o.mhd))), s = i.filter((o) => o === "red").length, r = i.filter((o) => o === "yellow").length;
    return l`<div class="root">
      <div class="head">
        <h1>${a("mhd_title", t)}</h1>
        <span class="counts">
          ${s ? l`<span class="pill red" data-count-due>${a("mhd_count_due", t, { n: s })}</span>` : v}
          ${r ? l`<span class="pill yellow" data-count-soon>${a("mhd_count_soon", t, { n: r })}</span>` : v}
        </span>
      </div>
      ${this._connected ? v : l`<div class="banner">${a("disconnected", t)}</div>`}
      ${this._error ? l`<div class="error">${a("action_failed", t)}: ${this._error}</div>` : v}
      <div class="list">
        ${e.length === 0 && this._snap ? l`<div class="empty" data-empty>${a("mhd_empty", t)}</div>` : v}
        ${e.map((o, d) => {
      const h = o.item, S = ht(o.mhd), M = h.einheit || a("pieces_short", t);
      return l`<button class="row ${i[d]}" data-row=${h.id} data-batch=${o.mhd} @click=${() => this._open(h, o.mhd)}>
            ${Z(h, this.photoOf(h), 40)}
            <span class="txt"><span class="nm">${h.name}</span>
              <span class="sub">${xt(Be(o.mhd), t)}${this._ago(S)} · ${o.menge} ${M}</span></span>
            <span class="pill when ${i[d]}">${this._when(S)}</span></button>`;
    })}
      </div>
      ${this._edit ? this._sheet() : v}
    </div>`;
  }
  _sheet() {
    const t = this.lang, e = this._edit.item;
    return l`<nachschub-sheet @close=${() => this._edit = void 0}>
      <div class="edit">
        <div class="sheet-head">${Z(e, this.photoOf(e), 52)}<div class="nm big">${e.name}</div></div>
        <label>${a("mhd_new_date", t)}
          <input class="field" type="date" data-date .value=${this._date}
            @input=${(i) => this._date = i.target.value} /></label>
        <div class="row-actions">
          <button class="btn" data-remove @click=${() => this._save(null)}>${a("mhd_remove", t)}</button>
          <button class="btn primary" data-save ?disabled=${!this._date}
            @click=${() => this._save(this._date)}>${a("save", t)}</button>
        </div>
      </div>
    </nachschub-sheet>`;
  }
};
Xt.properties = {
  ...tt.properties,
  _edit: { state: !0 },
  _date: { state: !0 }
}, Xt.styles = [
  at,
  nt,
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
let Ae = Xt;
customElements.define("nachschub-mhd-card", Ae);
const te = class te extends tt {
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
    const e = this.lang, i = ht(t.mhd);
    return i < 0 ? a("expired", e) : i === 0 ? a("today", e) : i === 1 ? a("tomorrow", e) : a("mhd_in_days", e, { n: i });
  }
  _row(t) {
    var s;
    const e = t.mhd ? ht(t.mhd) : null, i = e === null ? "" : e <= 0 ? "red" : e <= (((s = this._snap) == null ? void 0 : s.warn_tage) ?? 3) ? "yellow" : "";
    return l`<div class="row" data-row=${t.id}>
      ${Z(t, this.photoOf(t), 36)}
      <span class="nm">${t.name}</span>
      <span class="mhd ${i}">${this._mhdText(t)}</span>
      <span class="cnt">${t.bestand}</span></div>`;
  }
  render() {
    var S;
    const t = this.lang, e = ((S = this._snap) == null ? void 0 : S.items.filter((M) => M.status === "aktiv")) ?? [], i = [...new Set(e.map((M) => M.gruppe).filter((M) => !!M))].sort((M, E) => M.localeCompare(E)), s = this._items(), r = /* @__PURE__ */ new Map();
    for (const M of s) {
      const E = M.gruppe ?? "";
      r.set(E, [...r.get(E) ?? [], M]);
    }
    const o = this._mhdFirst ? (M, E) => (M.mhd ?? "9999").localeCompare(E.mhd ?? "9999") || M.name.localeCompare(E.name) : (M, E) => M.name.localeCompare(E.name), d = [...r.keys()].sort((M, E) => M === "" ? 1 : E === "" ? -1 : M.localeCompare(E)), h = this._withEmpty ?? this._config.auch_leere ?? !1;
    return l`<div class="root">
      <div class="head"><h1>${a("stock_title", t)}</h1>
        <input class="field" data-q type="text" autocomplete="off" .value=${this._query}
          placeholder=${a("search", t)}
          @input=${(M) => this._query = M.target.value} /></div>
      <div class="chips">
        ${["", ...i].map((M) => l`<button class="chipx ${this._group === M ? "on" : ""}" data-group=${M}
          @click=${() => this._group = M}>${M === "" ? a("all_groups", t) : M}</button>`)}
        <button class="chipx ${h ? "on" : ""}" data-with-empty
          @click=${() => this._withEmpty = !h}>${a("with_empty", t)}</button>
        <button class="chipx ${this._mhdFirst ? "on" : ""}" data-mhd-first
          @click=${() => this._mhdFirst = !this._mhdFirst}>${a("mhd_first", t)}</button>
      </div>
      ${this._connected ? v : l`<div class="banner">${a("disconnected", t)}</div>`}
      <div class="list">
        ${this._snap && s.length === 0 ? l`<div class="empty" data-empty>${a("stock_empty", t)}</div>` : v}
        ${d.map((M) => l`<div class="grp" data-grp=${M}>
          <div class="gh">${M === "" ? a("no_group", t) : M}</div>
          ${(r.get(M) ?? []).sort(o).map((E) => this._row(E))}</div>`)}
      </div>
    </div>`;
  }
};
te.properties = {
  ...tt.properties,
  _query: { state: !0 },
  _group: { state: !0 },
  _withEmpty: { state: !0 },
  _mhdFirst: { state: !0 }
}, te.styles = [
  at,
  nt,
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
let Ee = te;
customElements.define("nachschub-bestand-card", Ee);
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
