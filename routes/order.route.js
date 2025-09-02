import express from "express";
import {
  createOrder,
  getOrderById,
  updateOrderStatus,
  getOrders,
  deleteOrder,
} from "../controllers/order.controller.js";
import protect from "../middleware/auth.js";

const OrderRouter = express.Router();

OrderRouter.route("/").post(createOrder).get(protect, getOrders);

OrderRouter.route("/:id")
  .get(getOrderById)
  .put(protect, updateOrderStatus)
  .delete(protect, deleteOrder);

export default OrderRouter;
