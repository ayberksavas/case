import { Router } from "express";
import { body, param } from "express-validator";
import { validate } from "../../core/middlewares/validator.middleware";
import { authenticate, authorize } from "../../core/middlewares/auth.middleware";
import {
  getActiveFaqs,
  getFaqById,
  createFaq,
  deleteFaq,
} from "./views/faq.view";

const router = Router();

router.get("/active", authenticate, getActiveFaqs);

router.get(
  "/:id",
  authenticate,
  validate([param("id").isUUID()]),
  getFaqById
);

router.post(
  "/",
  authenticate,
  authorize("super_admin", "system"),
  validate([
    body("question").notEmpty().withMessage("question is required"),
    body("answer").notEmpty().withMessage("answer is required"),
    body("is_active").optional().isBoolean(),
  ]),
  createFaq
);

router.delete(
  "/:id",
  authenticate,
  authorize("super_admin", "system"),
  validate([param("id").isUUID()]),
  deleteFaq
);

export default router;
