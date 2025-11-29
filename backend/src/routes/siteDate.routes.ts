import { Router } from "express";
import passport from "passport";
import {
  listSiteDatesController,
  createSiteDateController,
  deleteSiteDateController,
} from "../controllers/siteDate.controller";

const router = Router();

router.get("/", listSiteDatesController);
router.post("/", passport.authenticate("jwt", { session: false }), createSiteDateController);
router.delete("/:id", passport.authenticate("jwt", { session: false }), deleteSiteDateController);

export default router;

