# Workarounds

## Keep TypeScript on 6.x

`make update-deps` (`makefiles/make-astro.mk`) skips TypeScript in the `--latest`
pass and updates it within `^6.0.3` separately. TypeScript 7 is outside the peer
ranges of `@astrojs/check` 0.9.12 (`^5.0.0 || ^6.0.0`) and Volar 2.4.33 (`<7`).
Bun installs TypeScript 7.0.2, but Astro 7.4.14 rejects it at `astro check`.
Bun 1.4.5 cannot combine `--latest` with a version constraint for one package.

Remove the exclusion when the Astro type checker supports stable TypeScript 7.
Astro's experimental `@astrojs/ts-content-mapper` requires TypeScript 7.1 or later.
After upgrading, run `make build` and verify that it checks `.astro` files and
builds the site with TypeScript 7. Then restore `bun update --latest` as the
only command in `update-deps` and remove this entry.
