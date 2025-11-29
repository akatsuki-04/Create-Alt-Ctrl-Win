import { Request, Response } from "express";
import { asyncHandler } from "../middlewares/asyncHandler.middeware";
import { HTTPSTATUS } from "../config/http.config";
import {
  getAvailabilityForPublicEventService,
  getUserAvailabilityService,
  updateAvailabilityService,
} from "../services/availability.service";
import { asyncHandlerAndValidation } from "../middlewares/withValidation.middleware";
import { UpdateAvailabilityDto } from "../database/dto/availability.dto";
import { EventIdDTO } from "../database/dto/event.dto";
import { listSiteDatesService, syncSiteDatesService } from "../services/siteDate.service";

export const getUserAvailabilityController = asyncHandler(
  async (req: Request, res: Response) => {
    const userId = req.user?.id as string;
    const availability = await getUserAvailabilityService(userId);
    const siteDates = await listSiteDatesService();
    return res.status(HTTPSTATUS.OK).json({
      message: "Fetched availability successfully",
      availability,
      siteDates,
    });
  }
);

export const updateAvailabilityController = asyncHandlerAndValidation(
  UpdateAvailabilityDto,
  "body",
  async (req: Request, res: Response, updateAvailabilityDto: UpdateAvailabilityDto) => {
    const userId = req.user?.id as string;
    await updateAvailabilityService(userId, updateAvailabilityDto);
    if (Array.isArray((updateAvailabilityDto as any).dates)) {
      await syncSiteDatesService((updateAvailabilityDto as any).dates);
    }
    return res.status(HTTPSTATUS.OK).json({
      message: "Availability updated successfully",
    });
  }
);

export const getAvailabilityForPublicEventController =
  asyncHandlerAndValidation(
    EventIdDTO,
    "params",
    async (req: Request, res: Response, eventIdDto) => {
      const availability = await getAvailabilityForPublicEventService(
        eventIdDto.eventId
      );
      const siteDates = await listSiteDatesService();
      return res.status(HTTPSTATUS.OK).json({
        message: "Event availability fetched successfully",
        data: availability,
        siteDates,
      });
    }
  );

