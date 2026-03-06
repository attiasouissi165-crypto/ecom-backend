import express from "express";
import { loginuser, registeruser } from "../controllers/usercontroller.js";

const router = express.Router();

// تسجيل مستخدم جديد
router.post("/register", registeruser);

// تسجيل الدخول
router.post("/login", loginuser);

export default router;
