import { Request, Response } from "express";
import { Faq } from "../models/faq.model";
import { AppDataSource } from "../../../core/database/config";
import { asyncHandler, AppError } from "../../../core/middlewares/error.middleware";
import { successResponse } from "../../../core/utils/response";

const faqRepository = AppDataSource.getRepository(Faq);

export const getActiveFaqs = asyncHandler(async (req: Request, res: Response) => {
  const faqs = await faqRepository.find({ where: { isActive: true } });
  return successResponse(res, faqs);
});

export const getFaqById = asyncHandler(async (req: Request, res: Response) => {
  const faq = await faqRepository.findOne({ where: { id: req.params.id } });
  if (!faq) {
    throw new AppError("FAQ not found", 404);
  }
  return successResponse(res, faq);
});

export const createFaq = asyncHandler(async (req: Request, res: Response) => {
  const { question, answer, is_active } = req.body;

  const faq = faqRepository.create({
    question,
    answer,
    isActive: is_active,
    createdBy: req.user.userId,
  });

  await faqRepository.save(faq);
  return successResponse(res, faq, 201);
});

export const deleteFaq = asyncHandler(async (req: Request, res: Response) => {
  const faq = await faqRepository.findOne({ where: { id: req.params.id } });
  if (!faq) {
    throw new AppError("FAQ not found", 404);
  }

  await faqRepository.remove(faq);
  return successResponse(res, { id: req.params.id });
});
