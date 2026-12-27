/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard'],
  plugins: ['stylelint-declaration-strict-value'],
  rules: {
    'color-no-hex': true,
    'function-disallowed-list': ['rgb', 'rgba', 'hsl', 'hsla'],
    'scale-unlimited/declaration-strict-value': [
      [
        '/color$/',
        'fill',
        'stroke',
        'background',
        'background-color',
        'gap',
        'row-gap',
        'column-gap',
        'padding',
        'padding-top',
        'padding-right',
        'padding-bottom',
        'padding-left',
        'margin',
        'margin-top',
        'margin-right',
        'margin-bottom',
        'margin-left',
        'border-radius',
        'box-shadow',
      ],
      {
        ignoreValues: ['transparent', 'inherit', 'currentColor', 'none', '0', 'unset', 'initial'],
      },
    ],
    'selector-class-pattern': null,
    'custom-property-pattern': null,
    'no-descending-specificity': null,
  },
  overrides: [
    {
      files: ['src/channel-theme/b2c-tokens.css'],
      rules: {
        'color-no-hex': null,
      },
    },
    {
      files: ['src/demo/demo.css'],
      rules: {
        'scale-unlimited/declaration-strict-value': null,
      },
    },
  ],
};
