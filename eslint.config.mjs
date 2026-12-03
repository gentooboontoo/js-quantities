import jsdoc from "eslint-plugin-jsdoc";
import globals from "globals";

export default [{
  files: ["src/**/*.js", "spec/**/*.js"],
  languageOptions: {
    ecmaVersion: 2015,
    sourceType: "module",
    globals: {
      ...globals.browser,
      define: "writable",
      module: "writable"
    }
  },
  plugins: { jsdoc },
  settings: { jsdoc: { mode: "closure" } },
  rules: {
    "brace-style": ["error", "stroustrup", { allowSingleLine: true }],
    "camelcase": ["error", { properties: "never" }],
    "curly": ["error", "all"],
    "eqeqeq": "error",
    "eol-last": "error",
    "guard-for-in": "error",
    "indent": ["error", 2, { SwitchCase: 1 }],
    "keyword-spacing": "error",
    "new-cap": "off",
    "no-implicit-coercion": ["error", {
      boolean: false,
      string: true,
      number: false
    }],
    "no-bitwise": "error",
    "no-mixed-spaces-and-tabs": "error",
    "no-multiple-empty-lines": "error",
    "no-trailing-spaces": "error",
    "no-undef": "error",
    "no-unused-vars": ["error", { caughtErrors: "none" }],
    "no-with": "error",
    "quotes": ["error", "double"],
    "semi": ["error", "always"],
    "space-before-function-paren": ["error", "never"],
    "space-infix-ops": "error",
    "space-unary-ops": ["error", { nonwords: false, words: true }],
    "strict": ["error", "function"],
    "jsdoc/check-param-names": ["error", { allowExtraTrailingParamDocs: true }],
    "jsdoc/check-syntax": "error",
    "jsdoc/require-param": "error",
    "jsdoc/require-param-description": "error",
    "jsdoc/require-param-type": "error",
    "jsdoc/require-returns": ["error", { forceRequireReturn: true }],
    "jsdoc/require-returns-description": "error",
    "jsdoc/require-returns-type": "error",
    "wrap-iife": "error"
  }
}];
