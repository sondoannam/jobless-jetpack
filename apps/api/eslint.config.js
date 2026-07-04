import node from "@jobless-jetpack/eslint-config/node";

export default [
  ...node,
  {
    rules: {
      "@typescript-eslint/no-extraneous-class": "off",
    },
  },
];
