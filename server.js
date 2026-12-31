"use strict";

const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

const PUBLIC_DIR = path.join(__dirname, "public");
const PAGES_DIR = path.join(__dirname, "pages");

// Render gibi proxy'lerin arkasında doğru IP/protokol için
app.set("trust proxy", 1);
app.disable("x-powered-by");

// Temel güvenlik başlıkları
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  next();
});

// ---------- /uptime ----------
// UptimeRobot buraya istek atar. Sitede hiçbir yerde link verilmez.
// GET ve HEAD ikisi de çalışır, önbelleğe alınmaz, arama motorlarından gizlenir.
app.get("/uptime", (req, res) => {
  res.set({
    "Cache-Control": "no-store, no-cache, must-revalidate",
    "X-Robots-Tag": "noindex, nofollow",
  });
  res.status(200).type("text/plain").send("OK");
});

// ---------- /english ----------
// Adres çubuğunda /english kalır, pages/english.html gösterilir.
app.get(["/english", "/english/"], (req, res) => {
  res.sendFile(path.join(PAGES_DIR, "english.html"));
});

app.get(["/formyhusband", "/formyhusband/"], (req, res) => {
  res.sendFile(path.join(PAGES_DIR, "formyhusband.html"));
});

app.get(["/game/lefcraft-classic", "/game/lefcraft-classic/"], (req, res) => {
  res.sendFile(path.join(PAGES_DIR, "lefcraft_classic.html"));
});

app.get(["/game/lefcraft", "/game/lefcraft/"], (req, res) => {
  res.sendFile(path.join(PAGES_DIR, "lefcraft.html"));
});

app.get(["/game/anthena-beta", "/game/anthena-beta/"], (req, res) => {
  res.sendFile(path.join(PAGES_DIR, "anthena_beta.html"));
});

app.get(["/game/buysell", "/game/buysell/"], (req, res) => {
  res.sendFile(path.join(PAGES_DIR, "buysell.html"));
});

app.get(["/game/okey", "/game/okey/"], (req, res) => {
  res.sendFile(path.join(PAGES_DIR, "okey.html"));
});

app.get(["/game/tabu", "/game/tabu/"], (req, res) => {
  res.sendFile(path.join(PAGES_DIR, "tabu.html"));
});

app.get(["/game/turbogol", "/game/turbogol/"], (req, res) => {
  res.sendFile(path.join(PAGES_DIR, "turbogol.html"));
});

// ---------- Statik dosyalar ( / => public/index.html ) ----------
app.use(
  express.static(PUBLIC_DIR, {
    maxAge: "1h",
    extensions: ["html"],
  })
);

// ---------- 404 ----------
app.use((req, res) => {
  res.status(404).sendFile(path.join(PUBLIC_DIR, "404.html"));
});

// ---------- Hata yakalama ----------
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).type("text/plain").send("Sunucu hatası");
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`LEFUENA ${PORT} portunda çalışıyor`);
});
