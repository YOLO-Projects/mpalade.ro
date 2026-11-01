# mpalade website (mpalade.ro)

Marius Palade's official website — Quasar (Vue 3) SPA, built with Bun.

## Install the dependencies
```bash
bun install
```

### Start the app in development mode (hot-code reloading, error reporting, etc.)
```bash
bun run dev
```

### Lint the files
```bash
bun run lint        # biome + eslint
bun run lint:fix    # auto-fix
```

### Build the app for production
```bash
bun run build
```

### Deploy to production
Builds, lints, syncs `dist/spa` to the server and fixes web-server permissions:
```bash
./scripts/deploy_prod.sh            # root@mpalade.ro:31222 (defaults)
./scripts/deploy_prod.sh user@host 2222
```
