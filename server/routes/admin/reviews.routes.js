import {Router} from "express";
import verifyAdminToken from "../../middleware/jwt/admin.middleware.js";

import { getTurfsWithReviews } from "../../controllers/admin/review.controller.js";
const reviewsRouter = Router();

reviewsRouter.get("/turfs-with-reviews", verifyAdminToken, getTurfsWithReviews);

export default reviewsRouter;