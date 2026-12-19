// @ts-nocheck
import js from "@eslint/js";
import eslintConfigPrettier from "eslint-config-prettier";
import prettierPlugin from "eslint-plugin-prettier";
import eslintReact from "eslint-plugin-react";
import eslintReactHooks from "eslint-plugin-react-hooks";
import eslintReactRefresh from "eslint-plugin-react-refresh";
import globals from "globals";
import tseslint from "typescript-eslint";

const valueNamingRule = {
  meta: {
    type: "problem",
    schema: [],
    messages: {
      lower:
        "Values and functions must start with a lowercase letter. Only components may use PascalCase.",
      filename: "Helper and hook filenames must start with a lowercase letter.",
    },
  },
  create(context) {
    const filePath = context.filename.replace(/\\/g, "/");
    const filename = filePath.split("/").at(-1);
    const componentName = filePath.endsWith(".tsx")
      ? filename.replace(/\.tsx$/, "")
      : null;

    const checkName = (node, value) => {
      if (
        /^[a-z]/.test(node.name) ||
        (node.name === componentName &&
          [
            "ArrowFunctionExpression",
            "FunctionExpression",
            "FunctionDeclaration",
          ].includes(value?.type)) ||
        (node.name === componentName &&
          value?.type === "CallExpression" &&
          ["forwardRef", "memo"].includes(value.callee?.name))
      ) {
        return;
      }
      context.report({ node, messageId: "lower" });
    };

    return {
      Program(node) {
        if (
          /\/src\/(helpers|hooks)\//.test(filePath) &&
          !/^[a-z]/.test(filename)
        ) {
          context.report({ node, messageId: "filename" });
        }
      },
      VariableDeclarator(node) {
        if (node.id.type === "Identifier") checkName(node.id, node.init);
      },
      FunctionDeclaration(node) {
        if (node.id) checkName(node.id, node);
      },
      Property(node) {
        if (
          node.key.type === "Identifier" &&
          ["ArrowFunctionExpression", "FunctionExpression"].includes(
            node.value.type,
          )
        ) {
          checkName(node.key, node.value);
        }
      },
      MethodDefinition(node) {
        if (node.key.type === "Identifier") checkName(node.key, node.value);
      },
    };
  },
};

/** @type {import('@typescript-eslint/utils').TSESLint.FlatConfig.ConfigFile} */
export default tseslint.config(
  {
    plugins: {
      "@typescript-eslint": tseslint.plugin,
      react: eslintReact,
      "react-hooks": eslintReactHooks,
      "react-refresh": eslintReactRefresh,
      prettier: prettierPlugin,
      local: { rules: { "value-naming": valueNamingRule } },
    },
  },
  {
    ignores: [
      ".hotfix-build",
      "dist",
      "node_modules",
      "coverage",
      "test-results",
      "playwright-report",
      "eslint.config.js",
      "tests/*.mjs",
      "scripts/*.mjs",
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.es2020,
      },
      parserOptions: {
        project: ["tsconfig.json", "tsconfig.node.json", "tsconfig.e2e.json"],
      },
    },
  },
  {
    files: ["**/*.{ts,tsx}"],
    rules: {
      ...prettierPlugin.configs.recommended.rules,
      ...eslintConfigPrettier.rules,
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],
      "prefer-const": "error",
      "react/jsx-curly-brace-presence": [
        "warn",
        { props: "never", children: "never" },
      ],
      "react/function-component-definition": [
        "warn",
        { namedComponents: "arrow-function" },
      ],
      "react/self-closing-comp": ["error", { component: true, html: true }],
      "max-lines": ["warn", { max: 124 }],
      "max-params": ["error", 3],
      "local/value-naming": "error",
      "@typescript-eslint/naming-convention": [
        "error",
        { selector: "typeLike", format: ["PascalCase"] },
      ],
    },
  },
  {
    files: ["src/layers/ui-kit/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "@/api/**",
                "@/hooks/**",
                "@/store/**",
                "@/pages/**",
                "@/layers/widgets/**",
                "@/layers/features/**",
                "@/layers/entities/**",
                "@/type/**",
                "@/helpers/**",
                "react-router-dom",
                "react-redux",
                "@reduxjs/*",
                "react-hook-form",
                "@tanstack/*",
                "**/layers/ui-kit/*/*",
              ],
              message:
                "UI kit accepts data and handlers through props; business dependencies belong in widgets.",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["src/layers/entities/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "@/api/**",
                "@/hooks/**",
                "@/store/**",
                "@/pages/**",
                "@/layers/widgets/**",
                "@/layers/features/**",
              ],
              message:
                "Entities describe domain data and UI; application behavior belongs in features or widgets.",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["src/layers/features/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "@/pages/**",
                "@/layers/widgets/**",
                "!@/layers/widgets/hooks/**",
              ],
              message: "Features must not depend on pages or widgets.",
            },
            {
              group: [
                "**/layers/ui-kit/*/*",
                "**/layers/entities/*/*/*",
                "**/layers/features/*/*/*",
              ],
              message: "Import components through their public index.ts.",
            },
          ],
        },
      ],
    },
  },
  {
    files: [
      "src/layers/entities/**/*.tsx",
      "src/layers/features/**/*.tsx",
      "src/layers/widgets/**/*.tsx",
      "src/pages/**/*.tsx",
    ],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "JSXOpeningElement[name.name='button'], JSXOpeningElement[name.name='input']",
          message: "Use Button or Input from the UI kit public index.",
        },
      ],
    },
  },
  {
    files: [
      "src/pages/**/*.{ts,tsx}",
      "src/App.tsx",
      "tests/e2e/fixtures/**/*.tsx",
    ],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "**/layers/ui-kit/*/*",
                "**/layers/entities/*/*/*",
                "**/layers/features/*/*/*",
                "**/layers/widgets/*/*/*",
              ],
              message: "Import components through their public index.ts.",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["src/layers/widgets/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "**/layers/ui-kit/*/*",
                "**/layers/entities/*/*/*",
                "**/layers/features/*/*/*",
                "**/layers/widgets/*/*/*",
              ],
              message: "Import components through their public index.ts.",
            },
            {
              group: [
                "@/pages/**",
                "@/layers/widgets/**",
                "!@/layers/widgets/hooks/**",
              ],
              message: "Widgets must not depend on pages or sibling widgets.",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["src/layers/ui-kit/Typography/Typography.tsx"],
    rules: {
      "local/value-naming": "off",
    },
  },
);
