import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
    {
        userId: { type: String, required: true },
        items: [
            {
                name: { type: String, required: true },
                price: { type: Number, required: true },
                quantity: { type: Number, required: true },
                image: { type: String },
            }
        ],
        amount: { type: Number, required: true },
        address: { type: Object, required: true },
        status: { type: String, enum: ["pending","on the way", "delivered"], default: "pending" },
        date: { type: String, default: Date.now },
        payment: { type: Boolean, default: false },
    }
);

const orderModel = mongoose.models.orders || mongoose.model("orders", orderSchema);

export default orderModel;