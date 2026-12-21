import { css, html } from "lit";

/** The Nachschub mark (shelf with the dashed "refill" slot), shown in every card header. */
export const LOGO = html`<svg class="logo" width="40" height="40" viewBox="0 0 128 128" aria-hidden="true"><rect width="128" height="128" rx="28" fill="#14532D"></rect><rect x="22" y="22" width="40" height="40" rx="9" fill="#E8F3EC"></rect><rect x="66" y="22" width="40" height="40" rx="9" fill="#E8F3EC"></rect><rect x="22" y="66" width="40" height="40" rx="9" fill="#E8F3EC"></rect><rect x="67.5" y="67.5" width="37" height="37" rx="8" fill="none" stroke="#F2C12E" stroke-width="3" stroke-dasharray="6 5"></rect><path d="M86 98 V76 M76 85 L86 75 L96 85" fill="none" stroke="#F2C12E" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"></path></svg>`;

/** Size and spacing of the mark; cards override --logo for their header height. */
export const logoStyles = css`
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
`;
