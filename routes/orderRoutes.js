import express from "express";
import {
  placeorder,
  verifyOrder,
  userOrders,
  listOrders,
  updateStatus,
} from "../controllers/orderController.js";

import authMiddleware from "../middielware/auth.js";
const orderRouter = express.Router();

orderRouter.post("/place", authMiddleware, placeorder);
orderRouter.post("/verify", verifyOrder);
orderRouter.post("/userorders", authMiddleware, userOrders);
orderRouter.post("/list", listOrders);
orderRouter.post("/status", updateStatus);

export default orderRouter;
