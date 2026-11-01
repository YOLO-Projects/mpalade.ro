import { fileURLToPath } from 'node:url';

export default (ctx) => {
  const src = (path) => fileURLToPath(new URL(`./src/${path}`, import.meta.url));

  return {
    boot: ['i18n'],

    css: ['app.sass'],

    extras: ['fontawesome-v7', 'roboto-font', 'material-icons'],

    framework: {
      config: {
        screen: {
          bodyClasses: true,
        },
      },
      iconSet: 'material-icons',
      lang: 'en-us',
      plugins: ['Meta'],
    },

    build: {
      // app-vite 3 only ships '@' by default; keep the classic Quasar aliases
      alias: {
        src: src(''),
        boot: src('boot'),
        components: src('components'),
        layouts: src('layouts'),
        pages: src('pages'),
        assets: src('assets'),
      },

      vueRouterMode: 'history',
      gzip: true,

      // app-vite 3 no longer defines process.env for client deps; vue-i18n
      // dev builds reference NODE_ENV and quasar's router wrapper reads
      // VUE_ROUTER_MODE/VUE_ROUTER_BASE, so provide them explicitly
      define: {
        'process.env.NODE_ENV': JSON.stringify(ctx.dev ? 'development' : 'production'),
        'process.env.VUE_ROUTER_MODE': JSON.stringify(ctx.dev.vueRouterMode || 'history'),
        'process.env.VUE_ROUTER_BASE': JSON.stringify('/'),
      },

      target: {
        browser: ['es2019', 'edge88', 'firefox78', 'chrome87', 'safari13.1'],
        node: 'node24',
      },
    },

    devServer: {
      open: false,
      port: 8080,
    },

    animations: [],
  };
};
