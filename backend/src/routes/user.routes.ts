import { Router } from "express";
import passport from "passport";
import { getAllUsersController } from "../controllers/user.controller";

const userRoutes = Router();

// GET /api/user  → list all users (requires JWT)
userRoutes.get("/", getAllUsersController);


export default userRoutes;

