export type TokenHardcodeAllowlistEntry = {
  file: string;
  snippet: string;
  reason: string;
};

/**
 * Closed list of hardcoded style values allowed in kit sources.
 * A new hex, rgb/hsl, or px must be added here with a reason before the gate can pass.
 */
export const TOKEN_HARDCODE_ALLOWLIST: readonly TokenHardcodeAllowlistEntry[] = [
  {
    file: 'channel-theme/b2c-tokens.css',
    snippet: '#1b1f3b',
    reason: 'B2C card face token: Core has no card-face semantic.',
  },
  {
    file: 'channel-theme/b2c-tokens.css',
    snippet: '#d4b46a',
    reason: 'B2C card chip token: Core has no card-chip semantic.',
  },
  {
    file: 'channel-theme/b2c-tokens.css',
    snippet: '#ff6b4a',
    reason: 'B2C card secondary mark token: Core has no matching semantic.',
  },
  {
    file: 'channel-theme/b2c-card-colors.ts',
    snippet: '#1b1f3b',
    reason:
      'ProductCover img cannot read page CSS variables, so the card face hex is resolved here.',
  },
  {
    file: 'channel-theme/b2c-card-colors.ts',
    snippet: '#d4b46a',
    reason:
      'ProductCover img cannot read page CSS variables, so the card chip hex is resolved here.',
  },
  {
    file: 'channel-theme/b2c-card-colors.ts',
    snippet: '#ff6b4a',
    reason:
      'ProductCover img cannot read page CSS variables, so the secondary mark hex is resolved here.',
  },
  {
    file: 'channel-theme/b2c-card-colors.ts',
    snippet: '#ef3124',
    reason: 'Pin value of Core --color-light-accent-primary in vars 11.6.1 bluetint.',
  },
  {
    file: 'demo/demo.css',
    snippet: '1px',
    reason: 'Demo hairline: Core has no 1px border token.',
  },
  {
    file: 'demo/demo.css',
    snippet: '44px',
    reason: 'Demo tab hit area: Core has no 44px size token.',
  },
  {
    file: 'demo/demo.css',
    snippet: '200px',
    reason: 'Demo studio layout column.',
  },
  {
    file: 'demo/demo.css',
    snippet: '240px',
    reason: 'Demo studio layout column.',
  },
  {
    file: 'demo/demo.css',
    snippet: '280px',
    reason: 'Demo studio layout column.',
  },
  {
    file: 'demo/demo.css',
    snippet: '300px',
    reason: 'Demo studio layout column at the 1100px breakpoint.',
  },
  {
    file: 'demo/demo.css',
    snippet: '320px',
    reason: 'Demo studio agent column.',
  },
  {
    file: 'demo/demo.css',
    snippet: '360px',
    reason: 'Demo focus stage minimum height.',
  },
  {
    file: 'demo/demo.css',
    snippet: '640px',
    reason: 'Demo phone minimum height at the 1100px breakpoint.',
  },
  {
    file: 'demo/demo.css',
    snippet: '1100px',
    reason: 'Demo gallery breakpoint.',
  },
  {
    file: 'demo/demo.css',
    snippet: '840px',
    reason: 'Demo studio breakpoint.',
  },
  {
    file: 'demo/demo-gallery-mode.ts',
    snippet: '840px',
    reason: 'Phone gallery query matches the demo studio breakpoint.',
  },
  {
    file: 'demo/demo.css',
    snippet: '12px',
    reason: 'Demo agent example type size: kit has no typography token.',
  },
  {
    file: 'demo/demo-copy-text.ts',
    snippet: '-9999px',
    reason: 'Off-screen clipboard helper: Core has no spacing token for -9999px.',
  },
  {
    file: 'demo/demo.css',
    snippet: '-9999px',
    reason: 'Demo stylesheet comment documents the off-screen clipboard helper exception.',
  },
];
