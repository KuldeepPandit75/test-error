// [ERR-CFG-04] Configuration Error: Unknown/unresolvable PostCSS plugin configuration
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
    "postcss-nonexistent-plugin": {
      invalidOption: true,
    },
  },
};

export default config;
