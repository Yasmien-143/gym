import express from "express";
import path from "path";
import cors from "cors";
import dotenv from "dotenv";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 10000;

// ===== FIX __dirname FOR ES MODULES =====
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ===== MIDDLEWARE =====
app.use(cors());
app.use(express.json({ limit: "10mb" }));

// ===== SERVE VITE BUILD =====
app.use(express.static(path.join(__dirname, "dist")));

// ===== HEALTH CHECK =====
app.get("/health", (_req, res) => {
  res.json({
    success: true,
    status: "ok",
    message: "Server is running",
  });
});

// ===== API FALLBACK =====
app.all("/api/*", (req, res) => {
  res.status(404).json({
    success: false,
    error: "API endpoint not found",
  });
});

// ===== SPA FALLBACK =====
app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

// ===== START SERVER =====
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
