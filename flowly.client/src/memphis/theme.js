// Data-art / editorial palette (NYT Upshot / The Pudding inspired)
// Kept under the same `M` name + same exports for backward-compat with all dashboards.
export const M = {
    // Background paper tones
    cream: '#fafaf6',      // main bg
    white: '#ffffff',      // paper / cards
    ghost: '#d8d4c8',      // muted divider

    // Ink
    black: '#1a1a1a',      // primary text + UI ink

    // Accents
    pink: '#d22222',       // (was hot-pink) — now the protagonist red
    red: '#d22222',
    teal: '#2a5fe8',       // (was teal) — now the comparison blue
    blue: '#2a5fe8',
    yellow: '#f4c400',     // highlighter (text marker)
    green: '#138a4e',      // positive
    lilac: '#6b6b6b',      // (was lilac) — now neutral grey
};

// Fonts: serif for editorial reading, sans for UI labels/metadata.
export const FONT = 'Charter, Georgia, "Times New Roman", serif';
export const FONT_UI = '"Helvetica Neue", -apple-system, BlinkMacSystemFont, Arial, sans-serif';
export const FONT_HEAD = '"Tiempos Headline", Charter, Georgia, serif';

// Editorial uses thin hairlines, no chunky borders/shadows.
export const BORDER = `1px solid ${M.black}`;
export const BORDER_THIN = `1px solid ${M.black}`;
export const BORDER_HAIR = `1px solid ${M.black}33`;

// Shadows kept as named exports for backward-compat but reduced to near-flat.
export const SHADOW = 'none';
export const SHADOW_SM = 'none';
export const SHADOW_MD = 'none';
