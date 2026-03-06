import productModel from "../models/productModel.js";
import fs from "fs";

// إضافة منتج
const addProduct = async (req, res) => {
  try {
    console.log("Files received:", req.files);
    console.log("Body received:", req.body);

    if (!req.files || req.files.length === 0) {
      return res
        .status(400)
        .json({ success: false, message: "No images uploaded" });
    }

    const images_filenames = req.files.map((file) => file.filename);

    const priceNumber = Number(req.body.price);
    if (isNaN(priceNumber)) {
      return res
        .status(400)
        .json({ success: false, message: "Price must be a number" });
    }

    const product = new productModel({
      name: req.body.name || "",
      description: req.body.description || "",
      price: priceNumber,
      category: req.body.category || "Men",
      images: images_filenames,
    });

    await product.save();

    res.status(200).json({ success: true, message: "Product Added" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// جلب المنتجات
const listProducts = async (req, res) => {
  try {
    const products = await productModel.find({});
    res.status(200).json({ success: true, data: products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// حذف المنتج
const removeProduct = async (req, res) => {
  try {
    const product = await productModel.findById(req.body.id);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    // حذف الصور مع تجاهل الأخطاء
    product.images.forEach((img) =>
      fs.unlink(`uploads/${img}`, (err) => {
        if (err) console.warn("Failed to delete image:", img, err.message);
      })
    );

    await productModel.findByIdAndDelete(req.body.id);
    res.status(200).json({ success: true, message: "Product Removed" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export { addProduct, listProducts, removeProduct };