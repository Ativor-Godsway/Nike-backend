import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema(
  {
    cartItems: [
      {
        name: { type: String, required: true },
        quantity: { type: Number, required: true },
        price: { type: Number, required: true },
        imageUrl: { type: String }, // optional
      },
    ],

    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },

    country: { type: String, default: "Ghana" },
    region: { type: String, required: true },
    city: { type: String, required: true },
    digitalAddress: { type: String, required: true },
    landmark: { type: String },
    notes: { type: String },

    deliveryMethod: {
      type: String,
      enum: ["standard", "express", "pickup"],
      default: "standard",
    },

    paymentMethod: {
      type: String,
      enum: ["momo", "card", "cod"],
      required: true,
    },

    totalQuantity: { type: Number, required: true },
    totalPrice: { type: Number, required: true },

    status: {
      type: String,
      enum: ["pending", "processing", "shipped", "delivered", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true }
);

const Order = mongoose.model("Order", OrderSchema);
export default Order;
