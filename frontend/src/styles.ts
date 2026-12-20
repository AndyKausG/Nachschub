import { css } from "lit";

export const baseStyles = css`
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
    --n-surface: #fff;
    --n-muted: #3f4a45;
    --n-green-bg: #e8f3ec;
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
    height: 44px;
    border-radius: 22px;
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
