import { Router } from "express";
import {
  registerAdmin,
  loginAdmin,
} from "../../controllers/admin/auth.controller.js";
import {
  validateRegisterInput,
  validateLoginInput,
} from "../../middleware/validators/admin/authValidator.js";

const authRouter = Router();
authRouter.post("/register",validateRegisterInput, registerAdmin);
authRouter.post("/login",validateLoginInput, loginAdmin);

export default authRouter;



