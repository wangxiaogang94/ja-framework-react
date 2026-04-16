import js from '@eslint/js'
import { FlatCompat } from '@eslint/eslintrc'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const require = createRequire(import.meta.url)
const legacyConfig = require('./.eslintrc.cjs')

const compat = new FlatCompat({
  baseDirectory: __dirname,
  recommendedConfig: js.configs.recommended,
  allConfig: js.configs.all,
})

export default [
  {
    ignores: ['auto-imports.d.ts', 'public/**'],
  },
  ...compat.config(legacyConfig),
]
