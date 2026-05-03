import bcrypt from "bcryptjs";
import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { env } from "../config/env";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

let adminPasswordHash: string | null = null;

async function getAdminPasswordHash() {
  if (!adminPasswordHash) {
    adminPasswordHash = await bcrypt.hash(env.ADMIN_PASSWORD, 12);
  }

  return adminPasswordHash;
}

export async function loginAdmin(req: Request, res: Response) {
  const credentials = loginSchema.parse(req.body);
  const emailMatches =
    credentials.email.toLowerCase() === env.ADMIN_EMAIL.toLowerCase();
  const passwordMatches = await bcrypt.compare(
    credentials.password,
    await getAdminPasswordHash()
  );

  if (!emailMatches || !passwordMatches) {
    return res.status(401).json({ message: "Invalid admin credentials." });
  }

  const token = jwt.sign(
    {
      email: env.ADMIN_EMAIL,
      role: "admin"
    },
    env.JWT_SECRET,
    {
      expiresIn: "8h"
    }
  );

  return res.json({
    token,
    admin: {
      email: env.ADMIN_EMAIL
    }
  });
}

export function getAdminProfile(req: Request, res: Response) {
  return res.json({
    admin: {
      email: req.admin?.email ?? env.ADMIN_EMAIL
    }
  });
}
