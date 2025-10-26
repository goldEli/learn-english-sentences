import eslintConfigNext from "eslint-config-next";

export default [
  ...eslintConfigNext,
  {
    rules: {
      "import/no-anonymous-default-export": "off",
      "@next/next/no-img-element": "off"
    }
  }
];
