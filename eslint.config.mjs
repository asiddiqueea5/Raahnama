import nextCoreWebVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  {
    ignores: [".next/**", "node_modules/**", "prisma/dev.db"],
  },
  ...nextCoreWebVitals,
];

export default eslintConfig;
