const http = require("node:http");
const { version } = require("./package.json");
http
  .createServer((req, res) => {
    if (req.url === "/health") {
      res.setHeader("Content-Type", "application/json");
      return res.end(JSON.stringify({ status: "ok", version }));
    }
    if (req.url !== "/") {
      res.writeHead(404);
      return res.end("Not found");
    }
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.end(
      `<!doctype html><meta name="viewport" content="width=device-width"><title>Webhook Demo</title><style>body{background:#0f172a;color:#f8fafc;font:18px system-ui;max-width:640px;margin:70px auto;padding:24px}section{border:1px solid #334155;border-radius:16px;padding:24px}strong{color:#38bdf8;font-size:42px}small{color:#94a3b8}</style><small>ENGINEERING LABS · ONLINE</small><h1>Webhook Demo</h1><p>GitHub Auto-deployment Lab</p><section>Application version<br><strong>v${version}</strong><p>Runtime: Node.js · Environment: VPS</p></section><p><small>GitHub Webhook Deployment Lab</small></p>`,
    );
  })
  .listen(3000, "0.0.0.0", () => console.log("App listening on 3000"));
