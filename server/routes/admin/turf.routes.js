import { Router } from "express";
import { getAllTurfs } from "../../controllers/admin/turf.controller.js";
import verifyAdminToken from "../../middleware/jwt/admin.middleware.js";

import {
    turfRegister,
    //getTurfByOwner,
    editTurfById,
  } from "../../controllers/admin/turf.controller.js";

import upload from "../../middleware/uploads/upload.middleware.js";

const turfRouter = Router();

turfRouter.get("/all", verifyAdminToken,getAllTurfs);

turfRouter.post(
    "/register",
    verifyAdminToken,
    upload.single("image"),
    turfRegister
  );

// turfRouter.get("/all", verifyOwnerToken, getTurfByOwner);
turfRouter.put("/:id", verifyAdminToken,  editTurfById);
  

export default turfRouter;