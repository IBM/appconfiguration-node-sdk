const {
    defineConfig,
    globalIgnores,
} = require("eslint/config");

const globals = require("globals");
const js = require("@eslint/js");

const {
    FlatCompat,
} = require("@eslint/eslintrc");

const compat = new FlatCompat({
    baseDirectory: __dirname,
    recommendedConfig: js.configs.recommended,
    allConfig: js.configs.all
});

module.exports = defineConfig([{
    languageOptions: {
        globals: {
            ...globals.commonjs,
            ...globals.node,
        },

        ecmaVersion: 12,
        parserOptions: {},
    },

    extends: compat.extends("eslint:recommended"),

    rules: {
        "no-underscore-dangle": ["off"],
        "no-console": ["off"],
        "global-require": ["off"],
        "no-param-reassign": ["off"],
    },
}, globalIgnores(
    ["**/docs/", "**/coverage/", "**/node_modules/", "**/examples/", "**/test/"],
)]);
