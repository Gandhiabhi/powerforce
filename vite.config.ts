import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import { defineConfig, type Plugin } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { nitro } from "nitro/vite";

const PUBLIC_MIME_TYPES: Record<string, string> = {
  ".avif": "image/avif",
  ".css": "text/css; charset=utf-8",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".mp4": "video/mp4",
  ".pdf": "application/pdf",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
};

/** Serves public/ files added after dev startup when public/** watching is disabled on Windows. */
function publicDirFallback(): Plugin {
  return {
    name: "public-dir-fallback",
    apply: "serve",
    configureServer(server) {
      const publicRoot = path.resolve(server.config.publicDir);
      return () => {
        server.middlewares.use(async (req, res, next) => {
          if (req.method !== "GET" && req.method !== "HEAD") return next();
          const rawUrl = req.url ?? "";
          if (!rawUrl || rawUrl.startsWith("/@") || rawUrl.includes("?import")) {
            return next();
          }

          let pathname: string;
          try {
            pathname = decodeURIComponent(rawUrl.split("?")[0] ?? "/");
          } catch {
            return next();
          }
          if (pathname === "/" || pathname.endsWith("/")) return next();

          const candidate = path.resolve(publicRoot, `.${pathname}`);
          if (!candidate.startsWith(`${publicRoot}${path.sep}`)) return next();

          try {
            const stat = await fsp.stat(candidate);
            if (!stat.isFile()) return next();

            const ext = path.extname(candidate).toLowerCase();
            res.statusCode = 200;
            res.setHeader("Content-Type", PUBLIC_MIME_TYPES[ext] ?? "application/octet-stream");
            res.setHeader("Content-Length", stat.size);
            if (req.method === "HEAD") {
              res.end();
              return;
            }
            fs.createReadStream(candidate).pipe(res);
          } catch {
            return next();
          }
        });
      };
    },
  };
}

export default defineConfig({
  server: {
    watch: {
      ignored: ["**/public/**", "**/.output/**"],
    },
  },
  plugins: [
    tsConfigPaths(),
    tanstackStart({
      server: { entry: "server" },
    }),
    viteReact(),
    tailwindcss(),
    publicDirFallback(),
    nitro(),
  ],
});
