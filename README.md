# Backfeed

Backfeed is an open-source feedback reporting platform.

## Local Development

First, `cp .env.local.template .env.local` and fill in the values.

### Building and Running

```sh
bun install
```

```sh
bun run dev
```

### Brand Kit

The product logo, favicons, and app icons come from the Omni product catalog (omni-api owns every product logo), not from hand-kept files. `bun brand:sync` pulls the kit for the `productId` in `src/lib/config/app.config.ts` into `public/brand/` (and copies the favicon to `public/favicon.ico`). The output is committed, so builds never depend on the network.

Run it whenever the logo changes in the catalog, then commit `public/brand/` and `public/favicon.ico`:

```sh
bun brand:sync
```

It skips the download when the committed kit is already current. An unknown product or a network failure prints a warning and exits successfully, leaving the committed kit in place.

## License

The code in this repository is licensed under Apache 2.0, &copy; [Omni LLC](https://omni.dev). See [LICENSE.md](LICENSE.md) for more information.
