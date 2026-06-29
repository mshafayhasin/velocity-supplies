import "dotenv/config";
import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import dns from "dns";
import { connectDB } from "./config/db.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

import contactRoutes from "./routes/contactRoutes.js";
import rfqRoutes from "./routes/rfqRoutes.js";

const app = express();
dns.setServers(["1.1.1.1", "8.8.8.8"]);

/* ---------- CORS ---------- */
const allowedOrigins = (process.env.CLIENT_ORIGINS || "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // allow requests with no origin (curl, server-to-server, mobile apps)
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
  })
);

/* ---------- Body parsing ---------- */
app.use(express.json());

/* ---------- Rate limiting (basic abuse protection on public submit routes) ---------- */
const submitLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20,
  message: { error: "Too many submissions. Please try again later." },
});

/* ---------- Routes ---------- */
app.get("/api/health", (req, res) => res.json({ status: "ok" }));

// Apply rate limiting only to POST (public submission) requests
app.use("/api/contact", (req, res, next) => (req.method === "POST" ? submitLimiter(req, res, next) : next()));
app.use("/api/contact", contactRoutes);

app.use("/api/rfq", (req, res, next) => (req.method === "POST" ? submitLimiter(req, res, next) : next()));
app.use("/api/rfq", rfqRoutes);

/* ---------- 404 + error handling ---------- */
app.use(notFound);
app.use(errorHandler);

/* ---------- Start ---------- */
const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Velocity Supplies API running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to start server:", err);
    process.exit(1);
  });
