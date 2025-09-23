import { Router } from "express"

import dashboardRouter from "./dashboard.routes.js";
import turfRouter from "./turf.routes.js"
import transactionRouter from "./transaction.routes.js"
import userManagementRouter from "./userManagement.routes.js"
import verifyAdminToken from "../../middleware/jwt/admin.middleware.js";

import authRouter from "./auth.routes.js"
import reviewsRouter from "./reviews.routes.js"
import bookingsRouter from "./bookings.routes.js"

const adminRouter = Router()

adminRouter.use("/dashboard", verifyAdminToken, dashboardRouter);
adminRouter.use("/turf",turfRouter);
adminRouter.use("/transactions", verifyAdminToken, transactionRouter);
adminRouter.use("/users", verifyAdminToken, userManagementRouter);

adminRouter.use("/auth",authRouter);
adminRouter.use("/reviews",reviewsRouter);
adminRouter.use("/bookings",bookingsRouter);


export default adminRouter;

