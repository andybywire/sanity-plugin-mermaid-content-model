import {defineConfig} from '@sanity/pkg-utils'

export default defineConfig({
  dist: 'dist',
  tsconfig: 'tsconfig.dist.json',

  // Keep `sideEffects: false` in package.json as written; pkg-utils would
  // otherwise recompute and rewrite the field on every build.
  sideEffects: false,

  // Quiet api-extractor's release-tag lint. The plugin's public surface is
  // small and we don't annotate every export with @public/@internal; revisit
  // if/when the API stabilises for the standalone-repo extraction.
  tsdoc: {
    rules: {
      'ae-incompatible-release-tags': 'off',
      'ae-internal-missing-underscore': 'off',
      'ae-missing-release-tag': 'off',
    },
  },
})
