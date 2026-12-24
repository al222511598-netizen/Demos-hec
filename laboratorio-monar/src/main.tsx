import "@fontsource-variable/public-sans";
import { createRoot } from "react-dom/client";
import App from "./App";
import { ESTUDIOS, SUCURSALES } from "./datos";
import "./estilos.css";

let datos = { estudios: ESTUDIOS, sucursales: SUCURSALES };
const modo = new URLSearchParams(location.search).get("datos");
if (import.meta.env.DEV && modo) {
  const { CASOS, MODOS } = await import("./pruebas");
  datos = CASOS[modo] ?? datos;
  const nav = document.createElement("nav");
  nav.style.cssText = "position:fixed;top:44px;left:50%;transform:translateX(-50%);z-index:99;display:flex;gap:2px;padding:3px;background:#ddd;border-radius:9px;font:12px system-ui;white-space:nowrap";
  nav.innerHTML = MODOS.map(([v, t]) => `<a href="?datos=${v}" style="padding:5px 8px;border-radius:7px;color:#111;text-decoration:none;${v === modo ? "background:#fff" : ""}">${t}</a>`).join("");
  document.body.append(nav);
}
createRoot(document.getElementById("raiz")!).render(<App {...datos} />);
