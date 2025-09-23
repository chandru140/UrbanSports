import mongoose from "mongoose";

const ownerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true }, // Add unique constraint
    password: { type: String, required: true },
    phone: { type: String, required: true },
    role: { type: String, enum: ["admin", "owner"], default: "admin" },
    
    // NEW FIELDS FROM ADMIN CONTROLLER:
    isActive: { 
      type: Boolean, 
      default: true 
    },
    lastLogin: { 
      type: Date 
    }
  },
  { timestamps: true } // This already gives you createdAt and updatedAt
);

export default mongoose.model("Owner", ownerSchema);