import mongoose from "mongoose";
import bcrypt from "bcrypt";
import "dotenv/config";
import adminModel from "./models/adminModel.js";

// بيانات الأدمن الجديد
const adminData = {
  fullName: "Admin User",
  email: "admin@example.com",
  password: "Admin123!",
};

const createAdmin = async () => {
  try {
    const mongoURI = process.env.MONGO_URI;
    if (!mongoURI) throw new Error("MONGO_URI not found in .env");

    await mongoose.connect(mongoURI);
    console.log("✅ Connected to MongoDB");

    // حذف أي أدمن بنفس البريد لتجنب التعارض
    await adminModel.deleteOne({ email: adminData.email });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(adminData.password, salt);

    const admin = new adminModel({
      fullName: adminData.fullName,
      email: adminData.email,
      password: hashedPassword,
      isAdmin: true,
    });

    await admin.save();
    console.log("✅ Admin created successfully!");
    console.log(`Email: ${admin.email}`);
    console.log(`Password: ${adminData.password}`);

    process.exit(0);
  } catch (err) {
    console.error("❌ Error creating admin:", err);
    process.exit(1);
  }
};

createAdmin();