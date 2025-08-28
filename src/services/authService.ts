import { AppDataSource } from "../../ormconfig";
import { User } from "../entities/User";
import { hashPassword, comparePassword } from "../utils/hash";
import { createSession } from "../utils/session";

const userRepo = AppDataSource.getRepository(User);

export const signup = async (email: string, password: string, role?: "user" | "admin") => {
  const existing = await userRepo.findOne({ where: { email } });
  if (existing) throw new Error("User already exists");

  const hashed = await hashPassword(password);
  const user = userRepo.create({ email, password: hashed, role: role || "user" });
  await userRepo.save(user);

  const token = await createSession(user.id, user.role);
  return { user, token };
};

export const login = async (email: string, password: string) => {
  const user = await userRepo.findOne({ where: { email } });
  if (!user) throw new Error("Invalid credentials");

  const valid = await comparePassword(password, user.password);
  if (!valid) throw new Error("Invalid credentials");

  const token = await createSession(user.id, user.role);
  return { user, token };
};