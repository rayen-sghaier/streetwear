import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import path from "path";
import { env } from "./config/env";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler";
import { authRouter } from "./routes/authRoutes";
import { orderRouter } from "./routes/orderRoutes";
import { productRouter } from "./routes/productRoutes";

const allowedOrigins = new Set([
  ...env.FRONTEND_URL.split(",").map((origin) => origin.trim()),
  "http://localhost:3000",
  "http://127.0.0.1:3000"
]);

const app = express();

function isAllowedDevelopmentOrigin(origin: string) {
  if (env.NODE_ENV === "production") {
    return false;
  }

  try {
    const { hostname } = new URL(origin);
    return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1";
  } catch {
    return false;
  }
}

app.use(
  helmet({
    crossOriginResourcePolicy: {
      policy: "cross-origin"
    }
  })
);
app.use(
  cors({
    origin(origin, callback) {
      if (
        !origin ||
        allowedOrigins.has(origin) ||
        isAllowedDevelopmentOrigin(origin)
      ) {
        callback(null, true);
        return;
      }

      callback(new Error(`CORS blocked origin: ${origin}`));
    },
    credentials: true
  })
);
app.use(morgan("dev"));
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.resolve(process.cwd(), "uploads")));

app.get("/", (_req, res) => {
  res.json({
    status: "ok",
    service: "dropzone-api",
    docs: {
      health: "/api/health",
      products: "/api/products"
    }
  });
});

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "dropzone-api"
  });
});

app.use("/api/auth", authRouter);
app.use("/api/products", productRouter);
app.use("/api/orders", orderRouter);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
