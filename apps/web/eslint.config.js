import react from "@jobless-jetpack/eslint-config/react";

export default [
  ...react,
  {
    files: ["src/routes/**/*.tsx"],
    rules: {
      "react-refresh/only-export-components": "off",
    },
  },
];
