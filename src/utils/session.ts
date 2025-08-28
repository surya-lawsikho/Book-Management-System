import { redis } from "../config/redis";

const SESSION_PREFIX = "session:";

type SessionData = { userId: number; role: "user" | "admin" };

export const createSession = async (userId: number, role: "user" | "admin") => {
  const token = `sess_${Math.random().toString(36).slice(2)}`;
  const data: SessionData = { userId, role };
  await redis.set(`${SESSION_PREFIX}${token}`, JSON.stringify(data), "EX", 60 * 60);
  return token;
};

export const getUserFromSession = async (token: string) => {
  if (!token) return null;
  const raw = await redis.get(`${SESSION_PREFIX}${token}`);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as SessionData;
  } catch {
    return null;
  }
};