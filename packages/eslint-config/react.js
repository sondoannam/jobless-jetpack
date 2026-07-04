import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import globals from "globals";

import base from "./base.js";

export default [
  ...base,
  reactHooks.configs.flat.recommended,
  reactRefresh.configs.recommended,
  {
    languageOptions: {
      globals: globals.browser,
    },
  },
];
