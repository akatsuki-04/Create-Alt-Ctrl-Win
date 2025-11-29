import { Request, Response } from "express";
import { HTTPSTATUS } from "../config/http.config";
import { AppDataSource } from "../config/database.config";
import { User } from "../database/entities/user.entity";


export const findByIdUserService = async (userId: string) => {
      const userRepository = AppDataSource.getRepository(User);
      return await userRepository.findOne({ where: { id: userId } });
};

export const getAllUsersController = async (
  req: Request,
  res: Response
): Promise<void> => {
  const users = await AppDataSource.query(`
    SELECT
      id,
      name,
      username
    FROM users
    ORDER BY name ASC
  `);

  res.status(HTTPSTATUS.OK).json({
    message: "Users fetched successfully",
    users,
  });
};

