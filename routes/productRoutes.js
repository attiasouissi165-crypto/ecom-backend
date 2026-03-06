import express from "express";
import multer from "multer";
import {
  addProduct,
  listProducts,
  removeProduct,
} from "../controllers/productController.js";
import { verifyAdmin } from "../controllers/adminController.js";

const router = express.Router();

const storage = multer.diskStorage({
  destination: "uploads",
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    console.log("File received:", file.fieldname);
    cb(null, true);
  },
});

// رفع المنتجات مع التحقق من الحقول
router.post("/add", verifyAdmin, (req, res, next) => {
  upload.array("images", 10)(req, res, (err) => {
    if (err) {
      console.error("Upload error:", err.message);
      return res.status(400).json({ success: false, message: err.message });
    }
    addProduct(req, res);
  });
});

router.get("/list", listProducts);
router.post("/remove", verifyAdmin, removeProduct);

export default router;
