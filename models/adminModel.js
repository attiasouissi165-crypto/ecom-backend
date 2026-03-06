import mongoose from "mongoose";

const adminSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  isAdmin: { type: Boolean, default: true } // دائمًا true للأدمن
});

const adminModel = mongoose.model("Admin", adminSchema); // ✅ موديل منفصل
export default adminModel;