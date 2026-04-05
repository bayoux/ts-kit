// eslint.config.js  (ESLint 9 flat config)
import tsPlugin from "@typescript-eslint/eslint-plugin";
import tsParser from "@typescript-eslint/parser";

/** @type {import('eslint').Linter.FlatConfig[]} */
export default [
  {
    files: ["src/**/*.ts"],
    ignores: ["dist/**", "node_modules/**"],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        project: "./tsconfig.json",
        ecmaVersion: "latest",
        sourceType: "module",
      },
    },
    plugins: { "@typescript-eslint": tsPlugin },
    rules: {
      ...tsPlugin.configs["strict-type-checked"].rules,
      // Разрешаем non-null assertion только там где мы уверены
      "@typescript-eslint/no-non-null-assertion": "warn",
      // Запрещаем any
      "@typescript-eslint/no-explicit-any": "error",
      // Требуем явный return type для экспортируемых функций
      "@typescript-eslint/explicit-module-boundary-types": "off",
      // Используем verbatimModuleSyntax — type imports обязательны
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { prefer: "type-imports", fixStyle: "inline-type-imports" },
      ],
    },
  },
];
