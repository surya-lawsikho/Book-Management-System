import { Request, Response } from "express";
import { signup, login } from "../services/authService";
import { signupSchema, loginSchema } from "../schemas/authSchema";

export const signupController = async (req: Request, res: Response) => {
  try {
    const data = signupSchema.parse(req.body);
    const result = await signup(data.email, data.password);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const loginController = async (req: Request, res: Response) => {
  try {
    const data = loginSchema.parse(req.body);
    const result = await login(data.email, data.password);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};
