import express from "express";
import cors from "cors";
import routes from "./routes";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./docs/swagger";
import { errorHandler } from "./middlewares/errorHandler";

export const createApp = () => {
  const app = express();
  
  app.use(cors());
  app.use(express.json());

  app.use("/api", routes);
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

  // Error handling middleware (must be last)
  app.use(errorHandler);

  return app;
};