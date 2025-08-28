import * as express from "express";

declare global {
  namespace Express {
    interface Request {
      userId?: number;
      role?: "user" | "admin";
      sessionId?: string;
    }
  }
}