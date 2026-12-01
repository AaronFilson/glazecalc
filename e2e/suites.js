/**
 * Named browser test units run in parallel by CI (.github/workflows/ci.yml) and
 * locally with `--project=<name>`. Every `e2e/*.spec.js` not listed below runs
 * automatically under the catch-all `app` project.
 */
const SUITE_FILES = {
  prerender: [
    'prerender.spec.js',
    'reference.spec.js',
    'famous-glazes.spec.js',
    'material-pages.spec.js',
    'first-paint.spec.js',
    'csp.spec.js'
  ],
  auth: [
    'auth.spec.js',
    'account-email.spec.js',
    'password.spec.js',
    'mfa.spec.js',
    'oauth.spec.js',
    'connect.spec.js',
    'connections.spec.js',
    'confirm-changes.spec.js',
    'tokens.spec.js',
    'trial.spec.js'
  ],
  offline: [
    'offline.spec.js',
    'offline-records.spec.js',
    'offline-edits.spec.js',
    'offline-signout.spec.js',
    'offline-r17.spec.js'
  ],
  'a11y-i18n': [
    'accessibility.spec.js',
    'rtl.spec.js',
    'pseudo.spec.js',
    'i18n.spec.js',
    'locale.spec.js',
    'picker.spec.js',
    'regions.spec.js'
  ],
  languages: ['languages.spec.js']
};

const EXPLICIT_FILES = Object.values(SUITE_FILES).flat();

module.exports = { SUITE_FILES, EXPLICIT_FILES };
