import * as argon2 from "argon2";
import chalk from "chalk";
import { generateAdminToken } from "../../utils/generateJwtToken.js";

// Changed to import the Admin model
import Admin from "../../models/owner.model.js";
import { validationResult } from "express-validator";

// Renamed function for clarity
export const registerAdmin = async (req, res) => {
  const { name, email, phone, password } = req.body;
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, message: errors.array() });
  }

  try {
    // Check in the Admin collection
    const existingAdmin = await Admin.findOne({ email });

    if (existingAdmin) {
      return res
        .status(400)
        .json({ success: false, message: "Admin already exists" });
    }

    const hashedPassword = await argon2.hash(password);

    // Create a new Admin instance
    const newAdmin = new Admin({
      name,
      email,
      phone,
      password: hashedPassword,
    });

    await newAdmin.save();

    const token = generateAdminToken(newAdmin);

    return res.status(201).json({
      success: true,
      // Updated success message
      message: "Admin created successfully",
      token,
      // Role can be hardcoded or retrieved if needed
      role: "admin",
    });
  } catch (err) {
    console.log(chalk.red(err.message));
    return res.status(500).json({ success: false, message: err.message });
  }
};

// Renamed function for clarity
export const loginAdmin = async (req, res) => {
  const { email, password } = req.body;
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  try {
    // Find the admin in the Admin collection
    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res
        .status(400)
        .json({ success: false, message: "Admin does not exist" });
    }

    const isPasswordCorrect = await argon2.verify(admin.password, password);
    if (!isPasswordCorrect) {
      return res
        .status(400)
        .json({ success: false, message: "Incorrect password" });
    }

    // ✅ FIXED: Correctly call generateAdminToken
    const token = generateAdminToken(admin);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      role: "admin",
    });
  } catch (err) {
    console.log(chalk.red(err.message));
    return res.status(400).json({ success: false, message: err.message });
  }
};