import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

/** Mete el código dentro de dist/index.html: un solo archivo que abre con doble clic. */
const unSoloArchivo = (): Plugin => ({
  name: "un-solo-archivo",
  apply: "build",
  enforce: "post",
  generateBundle(_, archivos) {
    const html = archivos["index.html"];
    if (html?.type !== "asset") return;
    let codigo = "";
    for (const [nombre, a] of Object.entries(archivos)) {
      if (a.type === "chunk") { codigo += a.code; delete archivos[nombre]; }
    }
    html.source = String(html.source)
      .replace(/\s*<script type="module"[^>]*><\/script>/, "")
      .replace("</body>", () => `<script>${codigo.replace(/<\/script/gi, "<\\/script")}</script>\n</body>`);
  }
});

export default defineConfig({
  base: "./",
  plugins: [react(), unSoloArchivo()],
  server: { port: 4173, strictPort: true, host: "localhost" },
  build: { modulePreload: false, assetsInlineLimit: 10_000_000, rollupOptions: { output: { format: "iife" } } }
});
