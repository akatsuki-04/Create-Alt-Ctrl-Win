import { AppDataSource } from "../config/database.config";
import { NotFoundException, BadRequestException } from "../utils/app-error";

export type SiteDatePayload = {
  date: string;
  startTime?: string;
  endTime?: string;
  isAvailable?: boolean;
  reason?: string | null;
};

export const listSiteDatesService = async () => {
  return await AppDataSource.query(
    `SELECT id,
            date,
            starttime    AS "startTime",
            endtime      AS "endTime",
            isavailable  AS "isAvailable",
            reason
     FROM site_date_availability
     ORDER BY date ASC`
  );
};

export const upsertSiteDateService = async (payload: SiteDatePayload) => {
  const { date, startTime = "00:00:00", endTime = "23:59:59", isAvailable = false, reason = null } = payload;
  if (!date) throw new BadRequestException("date required");
  const inserted = await AppDataSource.query(
    `INSERT INTO site_date_availability (date, starttime, endtime, isavailable, reason)
     VALUES ($1, $2, $3, $4, $5)
     ON CONFLICT (date) DO UPDATE
       SET starttime = EXCLUDED.starttime,
           endtime = EXCLUDED.endtime,
           isavailable = EXCLUDED.isavailable,
           reason = EXCLUDED.reason,
           updatedat = now()
     RETURNING id,
               date,
               starttime AS "startTime",
               endtime   AS "endTime",
               isavailable AS "isAvailable",
               reason`,
    [date, startTime, endTime, isAvailable, reason]
  );
  return inserted[0];
};

export const deleteSiteDateByDateService = async (date: string) => {
  const deleted = await AppDataSource.query(
    `DELETE FROM site_date_availability WHERE date = $1 RETURNING id, date`,
    [date]
  );
  return deleted[0];
};

export const deleteSiteDateByIdService = async (id: string) => {
  const deleted = await AppDataSource.query(
    `DELETE FROM site_date_availability WHERE id = $1 RETURNING id, date`,
    [id]
  );
  if (!deleted[0]) throw new NotFoundException("site date not found");
  return deleted[0];
};

export const getSiteDatesByDatesService = async (dates: string[]) => {
  if (!dates || dates.length === 0) return [];
  const params = dates.map((_, i) => `$${i + 1}`).join(",");
  const rows = await AppDataSource.query(
    `SELECT id,
            date,
            starttime AS "startTime",
            endtime   AS "endTime",
            isavailable AS "isAvailable",
            reason
     FROM site_date_availability
     WHERE date IN (${params})`,
    dates
  );
  return rows;
};

export const syncSiteDatesService = async (datesPayload: SiteDatePayload[]) => {
  const incomingDates = (datesPayload || []).map((d) => d.date);
  const existingRows: Array<{ id: string; date: string }> = await AppDataSource.query(
    `SELECT id, date FROM site_date_availability`
  );
  const existingDates = existingRows.map((r) => r.date);

  const toCreateOrUpdate = datesPayload || [];
  const toDelete = existingDates.filter((d) => !incomingDates.includes(d));

  await Promise.all(
    toCreateOrUpdate.map((p) =>
      upsertSiteDateService({
        date: p.date,
        startTime: p.startTime,
        endTime: p.endTime,
        isAvailable: typeof p.isAvailable === "boolean" ? p.isAvailable : false,
        reason: p.reason ?? null,
      })
    )
  );

  await Promise.all(toDelete.map((d) => deleteSiteDateByDateService(d)));

  const rows = await listSiteDatesService();
  return rows;
};

