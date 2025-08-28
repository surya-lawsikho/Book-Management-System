import { Request, Response, NextFunction } from "express";

export const requireRole = (role: "admin") => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (req.role !== role) return res.status(403).json({ error: "Forbidden" });
    next();
  };
};