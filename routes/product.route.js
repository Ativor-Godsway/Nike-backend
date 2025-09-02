import express from "express";
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/product.controller.js";
import { protect } from "../middleware/auth.js";

const Productrouter = express.Router();

Productrouter.route("/").get(getProducts).post(protect, createProduct);
Productrouter.route("/:id")
  .get(getProductById)
  .put(protect, updateProduct)
  .delete(protect, deleteProduct);

export default Productrouter;
