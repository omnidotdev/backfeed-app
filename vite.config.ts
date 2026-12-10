import { appBuildId } from "@omnidotdev/thornberry/app-update-vite";
import tailwindcss from "@tailwindcss/vite";
import { nitroV2Plugin } from "@tanstack/nitro-v2-vite-plugin";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import mkcert from "vite-plugin-mkcert";
import tsConfigPaths from "vite-tsconfig-paths";

/**
 * Vite configuration.
 * @see https://vite.dev/config
 */
const viteConfig = defineConfig(({ command }) => ({
  server: {
    port: Number(process.env.PORT) || 3000,
    strictPort: true,
    host: "0.0.0.0",
  },
  ssr: {
    // TanStack Start's server code needs cookie-es 3 (installed nested), but
    // a bare import left in the SSR output is resolved by Nitro from the app
    // root, where nitropack keeps cookie-es 2. Bundling it here resolves each
    // import from its own package
    noExternal: ["cookie-es"],
  },
  plugins: [
    // Build id an open tab compares with the deployed one (AppUpdateNotice)
    appBuildId(),
    // NB: command is `serve` in development, `build` in production
    // MKCERT_PATH points at an installed mkcert; otherwise the plugin downloads
    // one, which asks the GitHub API unauthenticated and gets rate limited in CI
    command === "serve" &&
      mkcert({ mkcertPath: process.env.MKCERT_PATH || undefined }),
    tailwindcss(),
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tanstackStart(),
    // NB: must follow `tanstackStart()`. In dev its preamble loads the Vite client before app code, which installs the `process.env.TSS_*` defines that server function stubs read
    viteReact(),
    nitroV2Plugin({
      preset: "node-server",
      externals: {
        inline: ["srvx", "react-dom", "better-auth", "@better-auth"],
      },
      routeRules: {
        "/**": {
          headers: {
            "Permissions-Policy": "geolocation=(), camera=(), microphone=()",
            "Cache-Control": "public, max-age=0, must-revalidate",
          },
        },
      },
    }),
  ],
}));

export default viteConfig;
