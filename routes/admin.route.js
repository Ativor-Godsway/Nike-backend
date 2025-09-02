import express from "express";
import { adminLogin, createAdmin } from "../controllers/admin.controller.js";

const Adminrouter = express.Router();

Adminrouter.post("/login", adminLogin).post("/create", createAdmin);

export default Adminrouter;
