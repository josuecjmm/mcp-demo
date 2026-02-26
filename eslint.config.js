import { FlatCompat } from '@eslint/eslintrc';
import js from '@eslint/js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const compat = new FlatCompat({
    baseDirectory: __dirname,
    recommendedConfig: js.configs.recommended,
    allConfig: js.configs.all
});

export default [
    ...compat.config({
        parser: '@typescript-eslint/parser',
        plugins: ['@typescript-eslint', 'wdio', 'prettier'],
        extends: [
            'eslint:recommended',
            'plugin:wdio/recommended',
            'plugin:@typescript-eslint/recommended',
            'plugin:prettier/recommended'
        ],
        env: {
            node: true,
            es6: true
        },
        globals: {
            browser: true,
            document: true
        },
        parserOptions: {
            ecmaVersion: 2020,
            sourceType: 'module'
        },
        rules: {
            semi: ['error', 'always'],
            indent: 'off',
            'no-multiple-empty-lines': ['error', { max: 1, maxEOF: 1 }],
            quotes: ['error', 'single', { avoidEscape: true }],
            'object-curly-spacing': ['error', 'always'],
            'prettier/prettier': 'error'
        },
        overrides: [
            {
                files: ['*.ts'],
                rules: {
                    'no-unused-vars': 'off',
                    '@typescript-eslint/no-unused-vars': 'warn',
                    'no-undef': 'off'
                }
            }
        ]
    })
];
