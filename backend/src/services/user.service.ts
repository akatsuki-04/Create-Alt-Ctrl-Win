import { AppDataSource } from "../config/database.config";
import { User } from "../database/entities/user.entity";

export const findByIdUserService = async (userId: string) => {
  const userRepository = AppDataSource.getRepository(User);
  return await userRepository.findOne({ where: { id: userId } });
};

export const getAllUsersService = async () => {
  const userRepository = AppDataSource.getRepository(User);

  const users = await userRepository.find({
    order: { createdAt: "DESC" },
  });

  // Remove password from each user
  const sanitizedUsers = users.map((user) => user.omitPassword());

  return sanitizedUsers;
};

