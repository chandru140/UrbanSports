import { Router } from "express";
import {
  registerUser,
  loginUser,
  isAuthenticated, 
  resetPassword, 
  sendResetOtp, 
  sendVerifyOtp, 
  verifyEmail
} from "../../controllers/user/auth.controller.js";
import {
  validateRegisterInput,
  validateLoginInput,
  userAuth
} from "../../middleware/validators/user/authValidator.js";
//import {userAuth} from "../../middleware/validators/user/userAuth.js"

const authRouter = Router();
authRouter.post("/register", validateRegisterInput, registerUser);
authRouter.post("/login", validateLoginInput, loginUser);

authRouter.post('/send-verify-otp' , userAuth , sendVerifyOtp );
authRouter.post('/verify-account' , userAuth , verifyEmail );
authRouter.post ('/is-auth',userAuth, isAuthenticated);
authRouter.post('/send-reset-otp', sendResetOtp);
authRouter.post('/reset-password',resetPassword);


export default authRouter;
