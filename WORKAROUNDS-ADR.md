# Workarounds

## Keep TypeScript on 6.x

`make update-deps` updates TypeScript within 6.x because `@astrojs/check` 0.9.12
does not support 7.x. Restore `bun update --latest` when `make build` checks
the `.astro` files and builds the site with TypeScript 7.
