import * as argon2 from "argon2";
import chalk from "chalk";
import User from "../../models/user.model.js";
import { generateUserToken } from "../../utils/generateJwtToken.js";
import { validationResult } from "express-validator";
import  generateEmail , {Account_Verification_OTP , Password_otp} from "../../utils/generateEmail.js"; // Assuming you have email config
//import generateEmail, {} from "../../utils/generateEmail.js";

export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, message: errors.array() });
  }

  try {
    const user = await User.findOne({ email });
    if (user) {
      return res
        .status(400)
        .json({ success: false, message: "User already exists" });
    }
    const hashedPassword = await argon2.hash(password);

    const newUser = new User({ name, email, password: hashedPassword });
    await newUser.save();
    const token = generateUserToken(newUser._id);
    return res
      .status(201)
      .json({ success: true, message: "User created successfully", token });
  } catch (err) {
    console.log(chalk.red(err.message));
    return res.status(400).json({ success: false, message: err.message });
  }
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid email" });
    }
    const isPasswordCorrect = await argon2.verify(user.password, password);
    if (!isPasswordCorrect) {
      return res
        .status(400)
        .json({ success: false, message: "Incorrect password" });
    }
    const token = generateUserToken(user._id);
    return res
      .status(200)
      .json({ success: true, message: "Login successful", token });
  } catch (err) {
    console.log(chalk.red(err.message));
    return res.status(400).json({ success: false, message: err.message });
  }
};


// SEND VERIFICATION OTP
export const sendVerifyOtp = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: "User not found" 
      });
    }

    if (user.isAccountVerified) {
      return res.status(400).json({ 
        success: false, 
        message: "Account already verified" 
      });
    }

    // Generate 6-digit OTP
    const otp = String(Math.floor(100000 + Math.random() * 900000));
    
    // Set OTP and expiration (24 hours)
    user.verifyOtp = otp;
    user.verifyOtpExpiredAt = Date.now() + 24 * 60 * 60 * 1000;
    await user.save();
   
    // Send confirmation email
    try {
      const htmlContent = Account_Verification_OTP(
        user.name,
        otp
      );
      await generateEmail(user.email, "Account_Verification_OTP - Urban Sports", htmlContent);
      console.log("Email send succesfully")
    } catch (err) {
      console.error("⚠️ Email sending failed:", err);
      // Not critical → booking is still successful
    }
    // // Email configuration
    // const mailOptions = {
    //   from: process.env.SENDER_EMAIL,
    //   to: user.email,
    //   subject: "Account Verification OTP - UrbanSports",
    //   html: `
    //     <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
    //       <h2 style="color: #16a34a;">Account Verification</h2>
    //       <p>Hello ${user.name},</p>
    //       <p>Your OTP for account verification is:</p>
    //       <div style="background: #f0f9ff; padding: 20px; text-align: center; margin: 20px 0;">
    //         <h1 style="color: #16a34a; font-size: 32px; margin: 0;">${otp}</h1>
    //       </div>
    //       <p>This OTP will expire in 24 hours.</p>
    //       <p>If you didn't request this verification, please ignore this email.</p>
    //       <br>
    //       <p>Best regards,<br>Urban Sports Team</p>
    //     </div>
    //   `,
    //   text: `Your OTP for account verification is ${otp}. Use this to verify your account. It expires in 24 hours.`,
    // };

    //await generateEmail.sendMail(mailOptions);
    
    console.log(chalk.green(`Verification OTP sent to: ${user.email}`));
    
    return res.status(200).json({ 
      success: true, 
      message: "Verification OTP sent successfully to your email" 
    });

  } catch (error) {
    console.log(chalk.red("Send verify OTP error:", error.message));
    return res.status(500).json({ 
      success: false, 
      message: "Failed to send verification OTP" 
    });
  }
};

// VERIFY EMAIL OTP
export const verifyEmail = async (req, res) => {
  const userId = req.user.id;
  const { otp } = req.body;

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ 
      success: false, 
      message: "Validation failed",
      errors: errors.array() 
    });
  }

  if (!otp || !userId) {
    return res.status(400).json({ 
      success: false, 
      message: "OTP and user ID are required" 
    });
  }

  try {
    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: "User not found" 
      });
    }

    if (user.isAccountVerified) {
      return res.status(400).json({ 
        success: false, 
        message: "Account is already verified" 
      });
    }

    if (!user.verifyOtp || user.verifyOtp !== otp) {
      return res.status(400).json({ 
        success: false, 
        message: "Invalid OTP" 
      });
    }

    if (user.verifyOtpExpiredAt < Date.now()) {
      return res.status(400).json({ 
        success: false, 
        message: "OTP has expired. Please request a new one" 
      });
    }

    // Mark account as verified and clear OTP
    user.isAccountVerified = true;
    user.verifyOtp = '';
    user.verifyOtpExpiredAt = 0;
    await user.save();

    console.log(chalk.green(`Account verified for user: ${user.email}`));

    return res.status(200).json({ 
      success: true, 
      message: "Email verified successfully" 
    });

  } catch (error) {
    console.log(chalk.red("Verify email error:", error.message));
    return res.status(500).json({ 
      success: false, 
      message: "Failed to verify email" 
    });
  }
};

// CHECK IF USER IS AUTHENTICATED
export const isAuthenticated = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password -verifyOtp -resetOtp');
    
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: "User not found" 
      });
    }

    return res.status(200).json({ 
      success: true,
      message: "User is authenticated",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        isAccountVerified: user.isAccountVerified,
        role: user.role || 'user'
      }
    });

  } catch (error) {
    console.log(chalk.red("Authentication check error:", error.message));
    return res.status(500).json({ 
      success: false, 
      message: "Authentication check failed" 
    });
  }
};

// SEND PASSWORD RESET OTP
export const sendResetOtp = async (req, res) => {
  const { email } = req.body;

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ 
      success: false, 
      message: "Validation failed",
      errors: errors.array() 
    });
  }

  if (!email) {
    return res.status(400).json({ 
      success: false, 
      message: "Email is required" 
    });
  }

  try {
    const user = await User.findOne({ email: email.toLowerCase() });
    
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: "No account found with this email address" 
      });
    }

    // Generate 6-digit OTP
    const otp = String(Math.floor(100000 + Math.random() * 900000));
    
    // Set reset OTP and expiration (15 minutes)
    user.resetOtp = otp;
    user.resetOtpExpiredAt = Date.now() + 15 * 60 * 1000;
    await user.save();

    try {
      const htmlContent = Password_otp(
        user.name,
        otp
      );
      await generateEmail(user.email, "Password Reset OTP - UrbanSports", htmlContent);
      console.log("Email send succesfully")
    } catch (err) {
      console.error("⚠️ Email sending failed:", err);
    }
    
    console.log(chalk.yellow(`Password reset OTP sent to: ${user.email}`));

    return res.status(200).json({ 
      success: true, 
      message: "Password reset OTP sent to your email" 
    });

  } catch (error) {
    console.log(chalk.red("Send reset OTP error:", error.message));
    return res.status(500).json({ 
      success: false, 
      message: "Failed to send password reset OTP" 
    });
  }
};

// RESET PASSWORD
export const resetPassword = async (req, res) => {
  const { email, otp, newPassword } = req.body;

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ 
      success: false, 
      message: "Validation failed",
      errors: errors.array() 
    });
  }

  if (!email || !otp || !newPassword) {
    return res.status(400).json({ 
      success: false, 
      message: "Email, OTP, and new password are required" 
    });
  }

  try {
    const user = await User.findOne({ email: email.toLowerCase() });
    
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: "No account found with this email address" 
      });
    }

    if (!user.resetOtp || user.resetOtp !== otp) {
      return res.status(400).json({ 
        success: false, 
        message: "Invalid OTP" 
      });
    }

    if (user.resetOtpExpiredAt < Date.now()) {
      return res.status(400).json({ 
        success: false, 
        message: "OTP has expired. Please request a new one" 
      });
    }

    // Hash new password with argon2
    const hashedPassword = await argon2.hash(newPassword);
    
    // Update password and clear reset OTP
    user.password = hashedPassword;
    user.resetOtp = '';
    user.resetOtpExpiredAt = 0;
    await user.save();

    console.log(chalk.green(`Password reset successfully for user: ${user.email}`));

    return res.status(200).json({ 
      success: true, 
      message: "Password reset successfully. You can now login with your new password" 
    });

  } catch (error) {
    console.log(chalk.red("Reset password error:", error.message));
    return res.status(500).json({ 
      success: false, 
      message: "Failed to reset password" 
    });
  }
};
