import { attachLongPress } from "../longpress";

/** Wrapper that turns pointer input on its children into press-tap / press-long. */
export class NachschubPress extends HTMLElement {
  private detach?: () => void;

  connectedCallback() {
    this.detach = attachLongPress(
      this,
      () => this.dispatchEvent(new CustomEvent("press-tap", { bubbles: true })),
      () => this.dispatchEvent(new CustomEvent("press-long", { bubbles: true })),
      { ms: Number(this.getAttribute("ms")) || 600 },
    );
  }

  disconnectedCallback() {
    this.detach?.();
  }
}
customElements.define("nachschub-press", NachschubPress);
