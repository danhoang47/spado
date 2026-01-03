import { nextJsConfig } from '@repo/eslint-config/next-js'

/** @type {import("eslint").Linter.Config[]} */

const eslintConfig = [
    ...nextJsConfig,
    {
        rules: {
            // Disable the base rule to prevent conflicts
            'no-unused-vars': 'off',

            // Configure the TypeScript specific rule
            '@typescript-eslint/no-unused-vars': [
                'error',
                {
                    argsIgnorePattern: '^_',
                    varsIgnorePattern: '^_',
                    caughtErrorsIgnorePattern: '^_'
                }
            ]
        }
    }
]

export default eslintConfig
