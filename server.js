import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import connectDB from "./config/db.js";

import productRoutes from "./routes/productRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import matchRoutes from "./routes/matchRoutes.js";

dotenv.config();
connectDB();

const app = express();

/* =========================
   ✅ CORS CONFIG (LOCAL + NETLIFY)
========================= */

const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:5173",
  "https://ceramicsshowrrom.netlify.app"
];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      } else {
        return callback(new Error("CORS not allowed from this origin"));
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true
  })
);

/* =========================
   MIDDLEWARE
========================= */

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* =========================
   STATIC FILES
========================= */

app.use("/uploads", express.static("uploads"));

/* =========================
   ROUTES
========================= */

// Products
app.use("/api/products", productRoutes);

// Admin
app.use("/api/admin", adminRoutes);

// Contact
app.use("/api/contact", contactRoutes);

// ✅ FIXED MATCH ROUTE (IMPORTANT)
app.use("/api", matchRoutes);

/* =========================
   ROOT CHECK
========================= */

app.get("/", (req, res) => {
  res.send("Backend running successfully 🚀");
});

/* =========================
   SERVER START
========================= */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});