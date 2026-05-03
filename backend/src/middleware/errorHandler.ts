import { ErrorRequestHandler, RequestHandler } from "express";
import multer from "multer";
import { ZodError } from "zod";
import { env } from "../config/env";

export const notFoundHandler: RequestHandler = (req, res) => {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
};

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof ZodError) {
    return res.status(400).json({
      message: "Validation failed.",
      errors: error.flatten()
    });
  }

  if (error instanceof multer.MulterError) {
    return res.status(400).json({ message: error.message });
  }

  const status = typeof error.status === "number" ? error.status : 500;
  const payload: { message: string; stack?: string } = {
    message: error.message || "Internal server error."
  };

  if (env.NODE_ENV !== "production") {
    payload.stack = error.stack;
  }

  return res.status(status).json(payload);
};
