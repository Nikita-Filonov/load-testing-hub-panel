import { relative, sep } from 'node:path';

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

const lowerKebabCasePath = {
  meta: {
    type: 'problem',
    schema: [],
    messages: {
      invalidPath: 'Use lower-kebab-case for source file and directory names.'
    }
  },
  create(context) {
    const [root, ...segments] = relative(context.cwd, context.filename).split(sep);
    const filename = segments.pop();
    const directoriesValid = segments.every((segment) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(segment));
    const filenameValid = /^[a-z0-9]+(?:-[a-z0-9]+)*(?:\.[a-z0-9]+)*\.tsx?$/.test(filename ?? '');
    if ((root === 'src' || root === 'tests') && (!directoriesValid || !filenameValid)) {
      return {
        Program(node) {
          context.report({ node, messageId: 'invalidPath' });
        }
      };
    }
    return {};
  }
};

export default tseslint.config(
  { ignores: ['build/**', 'coverage/**', 'public/**', 'test-results/**', 'playwright-report/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  prettier,
  ...layerBoundaries,
  {
    files: ['{src,tests}/**/*.{ts,tsx}'],
    plugins: { 'source-paths': { rules: { 'lower-kebab-case': lowerKebabCasePath } } },
    rules: { 'source-paths/lower-kebab-case': 'error' }
  },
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
