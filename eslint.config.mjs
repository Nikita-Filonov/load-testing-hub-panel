import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const layers = ['shared', 'entities', 'features', 'widgets', 'pages', 'app'];

const layerBoundaries = layers.slice(0, -1).map((layer, index) => ({
  files: [`src/${layer}/**/*.{ts,tsx}`],
  ignores: ['**/*.test.{ts,tsx}'],
  rules: {
    'no-restricted-imports': [
      'error',
      {
        patterns: layers.slice(index + 1).map((higherLayer) => ({
          group: [`@/${higherLayer}`, `@/${higherLayer}/**`],
          message: `Compose ${layer} and ${higherLayer} in the higher layer.`
        }))
      }
    ]
  }
}));

export default tseslint.config(
  { ignores: ['build/**', 'coverage/**', 'public/**', 'test-results/**', 'playwright-report/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  prettier,
  ...layerBoundaries,
  {
    files: ['**/*.{js,mjs,ts,tsx}'],
    languageOptions: {
      globals: { ...globals.browser, ...globals.node, ...globals.es2022, ...globals.vitest }
    },
    rules: {
      // Existing form dialogs synchronize their draft state when opened.
      'react-hooks/exhaustive-deps': 'error',
      'react-hooks/immutability': 'off',
      'react-hooks/set-state-in-effect': 'off'
    }
  }
);
