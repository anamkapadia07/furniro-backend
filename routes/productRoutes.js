import express from "express";
import { getProducts } from "../controllers/productController.js";

const router = express.Router();

// this is what you are missing
router.get("/", getProducts);

export default router;