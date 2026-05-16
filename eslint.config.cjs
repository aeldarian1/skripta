// Flat config for ESLint v9 reusing Next.js 'core-web-vitals' shareable config
/* eslint-disable global-require */
try {
  const nextConfig = require('eslint-config-next');
  const cfg = nextConfig.configs?.['core-web-vitals'] || nextConfig;
  module.exports = Array.isArray(cfg) ? cfg[0] : cfg;
} catch (e) {
  // Fallback minimal config if require fails
  module.exports = [
    {
      languageOptions: { ecmaVersion: 2023, sourceType: 'module' },
      rules: {},
    },
  ];
}
