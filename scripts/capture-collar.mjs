/**
 * Capture the live hero collar (Edge + real WebGL).
 * Usage: node scripts/capture-collar.mjs [out.png]
 */
import { spawn } from "child_process";
import { mkdirSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const out = process.argv[2] || join(root, "tmp-collar-shot.png");
const edge = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const profile = join(root, ".tmp-edge-profile");
mkdirSync(profile, { recursive: true });

const proc = spawn(
  edge,
  [
    "--headless=new",
    "--remote-debugging-port=9333",
    `--user-data-dir=${profile}`,
    "--window-size=1440,900",
    "--no-first-run",
    "--disable-extensions",
    "about:blank",
  ],
  { stdio: "ignore" }
);

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function waitJson() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch("http://127.0.0.1:9333/json/list");
      const list = await res.json();
      const page = list.find((t) => t.type === "page" && t.webSocketDebuggerUrl);
      if (page) return page;
    } catch {
      /* booting */
    }
    await sleep(250);
  }
  throw new Error("Edge CDP not ready");
}

function cdp(ws) {
  let id = 0;
  const pending = new Map();
  ws.addEventListener("message", (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message));
      else resolve(msg.result);
    }
  });
  return (method, params = {}) =>
    new Promise((resolve, reject) => {
      const msgId = ++id;
      pending.set(msgId, { resolve, reject });
      ws.send(JSON.stringify({ id: msgId, method, params }));
    });
}

try {
  const page = await waitJson();
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve);
    ws.addEventListener("error", reject);
  });
  const send = cdp(ws);
  await send("Page.enable");
  await send("Runtime.enable");
  await send("Page.navigate", { url: "http://127.0.0.1:3460/fr" });
  await sleep(2500);

  const clicked = await send("Runtime.evaluate", {
    expression: `(() => {
      const btn = [...document.querySelectorAll('button')].find(b => /entrer/i.test(b.textContent||''));
      if (btn) { btn.click(); return 'enter'; }
      return document.body.innerText.slice(0, 180);
    })()`,
    returnByValue: true,
  });
  console.log("click", clicked.result?.value);
  await sleep(1200);
  await send("Runtime.evaluate", {
    expression: `(() => {
      const btn = [...document.querySelectorAll('button')].find(b => /entrer/i.test(b.textContent||''));
      if (btn) btn.click();
      document.querySelectorAll('nextjs-portal').forEach(el => el.remove());
    })()`,
  });

  // Wait until the canvas has non-empty pixels (model drawn)
  let drawn = false;
  for (let i = 0; i < 25; i++) {
    const sample = await send("Runtime.evaluate", {
      expression: `(() => {
        const c = document.querySelector('canvas');
        if (!c || !c.width) return 'no-canvas';
        const g = document.createElement('canvas').getContext('2d');
        const probe = document.createElement('canvas');
        probe.width = 80; probe.height = 80;
        const ctx = probe.getContext('2d');
        ctx.drawImage(c, c.width*0.55, c.height*0.12, c.width*0.4, c.height*0.55, 0, 0, 80, 80);
        const d = ctx.getImageData(0,0,80,80).data;
        let ink = 0;
        for (let i = 0; i < d.length; i += 16) {
          if (d[i] + d[i+1] + d[i+2] > 30) ink++;
        }
        return ink;
      })()`,
      returnByValue: true,
    });
    const ink = sample.result?.value;
    console.log("ink", ink);
    if (typeof ink === "number" && ink > 40) {
      drawn = true;
      break;
    }
    await sleep(800);
  }
  if (!drawn) console.warn("canvas still empty");

  const shot = await send("Page.captureScreenshot", { format: "png" });
  writeFileSync(out, Buffer.from(shot.data, "base64"));
  console.log("wrote", out);
  ws.close();
} finally {
  proc.kill();
}
