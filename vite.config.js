/**
* @type {import('vite').UserConfig}
*/
const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1];

// Studio sandbox serves the dev server on 0.0.0.0:3000 behind a proxied domain.
export default {
  base: repositoryName ? `/${repositoryName}/` : '/',
  build: {
    sourcemap: true
  },
  server: { host: '0.0.0.0', port: 3000, allowedHosts: true },
  preview: { host: '0.0.0.0', port: 3000, allowedHosts: true }
}
