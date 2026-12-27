/** Black first paint only — full styles come from the blocking stylesheet (no double-style snap). */
export const CRITICAL_CSS = `
html{color-scheme:dark;background:#000}
body{margin:0;background:#000}
`.replace(/\n/g, "");
