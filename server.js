import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import "dotenv/config";
import userRouter from "./routes/userRoutes.js";
import orderRouter from "./routes/orderRoutes.js";
import productRouter from "./routes/productRoutes.js";
import cartRouter from "./routes/cartRoutes.js";
import adminRouter from "./routes/adminRoutes.js";
import Stripe from "stripe";

const app = express();
const PORT = 7000;
const stripe = Stripe(process.env.STRIPE_SECRET_KEY); // ضع مفتاح Stripe السري في .env

// 🔹 إعداد CORS
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://localhost:5175",
  "http://localhost:5176",
];
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

// 🔹 السماح بقراءة JSON
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

// 🔹 Request logging
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// 🔹 إعداد المسارات الحالية
app.use("/images", express.static("uploads"));
app.use("/api/users", userRouter);
app.use("/api/order", orderRouter);
app.use("/api/product", productRouter);
app.use("/api/cart", cartRouter);
app.use("/api/admin", adminRouter);

// 🔹 Route اختبارية
app.get("/", (req, res) => {
  res.send("API working");
});

// 🔹 مسار الدفع عبر Stripe
app.post("/api/payment", async (req, res) => {
  const { paymentMethodId, cart } = req.body;

  try {
    // حساب المبلغ بالـ cents
    const amount = cart.reduce((acc, item) => acc + item.price * item.quantity, 0) * 100;

    // إنشاء PaymentIntent في Stripe
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: "usd", // يمكن تغييره حسب العملة المطلوبة
      payment_method: paymentMethodId,
      confirm: true,
    });

    res.json({ success: true, paymentIntent });
  } catch (err) {
    console.error(err);
    res.status(400).json({ success: false, error: err.message });
  }
});

// 🔹 تشغيل السيرفر مع الاتصال بقاعدة البيانات
app.listen(PORT, async () => {
  await connectDB();
  console.log(`Server is running on port ${PORT}`);
});