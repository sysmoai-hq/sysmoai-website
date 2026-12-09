import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import fs from "fs";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";

const rawPort = process.env.PORT ?? "3000";
const port = Number(rawPort);
const basePath = process.env.BASE_PATH ?? "/";

export default defineConfig(async ({ isSsrBuild }) => ({
  base: basePath,
  plugins: [
    react(),
    tailwindcss(),
    runtimeErrorOverlay(),
    {
      name: "serve-route-specific-html",
      configurePreviewServer(server) {
        const distDir = path.resolve(import.meta.dirname, "dist/public");
        server.middlewares.use((req, res, next) => {
          const url = (req.url || "/").split("?")[0];
          if (url !== "/" && !path.extname(url)) {
            const routeHtml = path.join(distDir, url, "index.html");
            if (fs.existsSync(routeHtml)) {
              res.setHeader("Content-Type", "text/html; charset=utf-8");
              res.end(fs.readFileSync(routeHtml));
              return;
            }
          }
          next();
        });
      },
    },
    ...(process.env.NODE_ENV !== "production" &&
    process.env.REPL_ID !== undefined
      ? [
          await import("@replit/vite-plugin-cartographer").then((m) =>
            m.cartographer({
              root: path.resolve(import.meta.dirname, ".."),
            }),
          ),
          await import("@replit/vite-plugin-dev-banner").then((m) =>
            m.devBanner(),
          ),
        ]
      : []),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
      "@assets": path.resolve(import.meta.dirname, "..", "..", "attached_assets"),
    },
    dedupe: ["react", "react-dom"],
  },
  root: path.resolve(import.meta.dirname),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
    // public/ (_headers, sitemap.xml, images) belongs only in the browser build.
    copyPublicDir: !isSsrBuild,
    // The SSR bundle (scripts/generate-static.ts) is one Node file; the
    // vendor chunk split only makes sense for the browser build.
    rollupOptions: isSsrBuild
      ? {}
      : {
          output: {
            manualChunks: {
              "vendor-react": ["react", "react-dom"],
              "vendor-motion": ["framer-motion"],
              "vendor-gsap": ["gsap", "@gsap/react"],
            },
          },
        },
  },
  // Bundle every dependency into the build-time SSR file so prerendering does
  // not depend on how each package ships its CommonJS / ESM entry points.
  ssr: { noExternal: true },
  server: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
  preview: {
    port,
    host: "0.0.0.0",
    allowedHosts: true,
  },
}));
