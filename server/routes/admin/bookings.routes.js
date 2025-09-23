import express from "express";
import {getAllBookings} from "../../controllers/admin/booking.controller.js";
import verifyAdminToken from "../../middleware/jwt/admin.middleware.js";

const bookingsRouter = express.Router();
bookingsRouter.get("/", verifyAdminToken , getAllBookings);


export default bookingsRouter;