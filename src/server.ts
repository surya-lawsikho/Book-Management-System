import "reflect-metadata";
import dotenv from "dotenv";
import { AppDataSource } from "../ormconfig";
import { createApp } from "./app";

dotenv.config();

const PORT = process.env.PORT || 4000;

AppDataSource.initialize().then(async () => {
  console.log("✅ Database connected successfully");
  const app = createApp();
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`�� API Documentation: http://localhost:${PORT}/api-docs`);
  });
}).catch(err => {
  console.error("❌ Error during Data Source initialization:", err);
});