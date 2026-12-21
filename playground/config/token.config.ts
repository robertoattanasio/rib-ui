import { css } from "@linaria/core";

export const TOKEN = {
  color: {
    main: "var(--color-main)",
    onMain: "var(--color-on-main)",
    surface: "var(--color-surface)",
    border: "var(--color-border)",
    muted: "var(--color-muted)",
    primary: "var(--color-primary)",
    onPrimary: "var(--color-on-primary)",
    backdrop: "var(--color-backdrop)",
    shadow: "var(--color-shadow)",
  },
  font: {
    body: "var(--font-body)",
  },
  text: {
    xs: "var(--text-xs)",
    sm: "var(--text-sm)",
    md: "var(--text-md)",
    lg: "var(--text-lg)",
    xl: "var(--text-xl)",
  },
  radius: {
    sm: "var(--radius-sm)",
    md: "var(--radius-md)",
    lg: "var(--radius-lg)",
    full: "var(--radius-full)",
  },
  z: {
    top: "var(--z-index-top)",
  },
};

export const TOKEN_ROOT = {
  "--font-body": "system-ui, sans-serif",
  "--text-xs": "0.75rem",
  "--text-sm": "0.875rem",
  "--text-md": "1rem",
  "--text-lg": "1.5rem",
  "--text-xl": "2rem",
  "--radius-sm": "0.375rem",
  "--radius-md": "0.625rem",
  "--radius-lg": "1rem",
  "--radius-full": "999px",
  "--z-index-top": "50",
};

export const TOKEN_LIGHT = {
  "--color-main": "#fafafa",
  "--color-on-main": "#141414",
  "--color-surface": "#ffffff",
  "--color-border": "#e4e4e7",
  "--color-muted": "#71717a",
  "--color-primary": "#2563eb",
  "--color-on-primary": "#ffffff",
  "--color-backdrop": "rgb(0 0 0 / 0.4)",
  "--color-shadow": "rgb(0 0 0 / 0.08)",
};

export const TOKEN_DARK = {
  "--color-main": "#141414",
  "--color-on-main": "#fafafa",
  "--color-surface": "#1c1c1f",
  "--color-border": "#2e2e33",
  "--color-muted": "#a1a1aa",
  "--color-primary": "#60a5fa",
  "--color-on-primary": "#0a0a0a",
  "--color-backdrop": "rgb(0 0 0 / 0.6)",
  "--color-shadow": "rgb(0 0 0 / 0.4)",
};

const tokenDeclaration = (record: Record<string, string>) => {
  return Object.entries(record)
    .map(([name, value]) => `${name}: ${value};`)
    .join("\n");
};

export const TOKEN_GLOBAL = css`
  :global() {
    html:root {
      color-scheme: light;
      ${tokenDeclaration(TOKEN_ROOT)}
      ${tokenDeclaration(TOKEN_LIGHT)}
    }

    html.dark {
      color-scheme: dark;
      ${tokenDeclaration(TOKEN_DARK)}
    }

    *,
    ::before,
    ::after {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      background-color: ${TOKEN.color.main};
      color: ${TOKEN.color.onMain};
      font-family: ${TOKEN.font.body};
    }

    p {
      margin: 0;
    }
  }
`;
