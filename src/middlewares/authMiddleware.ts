import { Request, Response, NextFunction } from "express";
import { getUserFromSession } from "../utils/session";

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  const header = req.headers["authorization"];
  const token = typeof header === "string" && header.startsWith("Bearer ") ? header.slice(7) : (header as string);
  if (!token) return res.status(401).json({ error: "Unauthorized" });

  const session = await getUserFromSession(token);
  if (!session) return res.status(401).json({ error: "Invalid session" });

  req.userId = session.userId;
  req.role = session.role;
  next();
};