import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { env } from "../config/env";

type AdminTokenPayload = JwtPayload & {
  email: string;
  role: "admin";
};

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Admin token required." });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, env.JWT_SECRET) as AdminTokenPayload;

    if (decoded.role !== "admin" || decoded.email !== env.ADMIN_EMAIL) {
      return res.status(403).json({ message: "Admin access denied." });
    }

    req.admin = { email: decoded.email };
    return next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired token." });
  }
}
