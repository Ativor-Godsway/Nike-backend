import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/connectDB.js";
import productRouter from "./routes/product.route.js";
import OrderRouter from "./routes/order.route.js";
import Adminrouter from "./routes/admin.route.js";

dotenv.config();
const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173", "https://nike-lac-five.vercel.app"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
app.use(express.json());

app.use("/api/products", productRouter);
app.use("/api/orders", OrderRouter);
app.use("/api/admin", Adminrouter);

const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
