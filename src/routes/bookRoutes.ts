import { Router } from "express";
import {
  getAllBooksPublicController,
  getBookByIdController,
  adminAddBookController,
  adminUpdateBookController,
  adminDeleteBookController,
  adminGetAllBooksController,
} from "../controllers/bookController";
import { authMiddleware } from "../middlewares/authMiddleware";
import { requireRole } from "../middlewares/authorize";

const router = Router();

// User (read-only)
router.get("/", authMiddleware, getAllBooksPublicController);
router.get("/:id", authMiddleware, getBookByIdController);

// Admin (manage all)
router.post("/admin", authMiddleware, requireRole("admin"), adminAddBookController);
router.patch("/admin/:id", authMiddleware, requireRole("admin"), adminUpdateBookController);
router.delete("/admin/:id", authMiddleware, requireRole("admin"), adminDeleteBookController);
router.get("/admin/all", authMiddleware, requireRole("admin"), adminGetAllBooksController);

export default router;