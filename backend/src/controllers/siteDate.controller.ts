import { Request, Response } from "express";
import { HTTPSTATUS } from "../config/http.config";
import { asyncHandler } from "../middlewares/asyncHandler.middeware";
import {
  listSiteDatesService,
  upsertSiteDateService,
  deleteSiteDateByIdService,
} from "../services/siteDate.service";

export const listSiteDatesController = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const rows = await listSiteDatesService();
  res.status(HTTPSTATUS.OK).json({ days: rows });
});

export const createSiteDateController = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const row = await upsertSiteDateService(req.body);
  res.status(HTTPSTATUS.CREATED).json({ date: row });
});

export const deleteSiteDateController = asyncHandler(async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const row = await deleteSiteDateByIdService(id);
  res.status(HTTPSTATUS.OK).json({ date: row });
});

/*
Optional: If you want request validation using DTO, replace the create handler export with:

import { asyncHandlerAndValidation } from "../middlewares/withValidation.middleware";
import { DateAvailabilityDto } from "../database/dto/availability.dto"; // or a dedicated DTO

export const createSiteDateController = asyncHandlerAndValidation(
  DateAvailabilityDto,
  "body",
  async (req: Request, res: Response, bodyDto) => {
    const row = await upsertSiteDateService(bodyDto);
    return res.status(HTTPSTATUS.CREATED).json({ date: row });
  }
);
*/

