import { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";

export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction
) {
  console.error("Error: ", err);

  // Handle Zod validation errors
  if (err instanceof ZodError) {
    return res.status(400).json({
      error: "Validation Error",
      details: err.issues.map(e => ({
        path: e.path.join("."),
        message: e.message
      })),
    });
  }

  // Handle known errors with statusCode
  if (typeof err === "object" && err !== null && "statusCode" in err) {
    const statusCode = (err as any).statusCode || 500;
    const message = (err as any).message || "Something went wrong";
    return res.status(statusCode).json({ error: message });
  }

  // Fallback: internal server error
  res.status(500).json({ error: "Internal Server Error" });
}