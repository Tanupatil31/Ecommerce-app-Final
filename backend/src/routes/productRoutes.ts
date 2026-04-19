import { Router } from "express";
import { addProduct, getProducts, searchProducts, deleteProduct, getProductById, updateProduct } from "../controller/productController";
import { isAuthenticated } from "../middleware/authMiddleware";
import { isAdmin } from "../middleware/roleMiddleware";
import upload from "../middleware/upload";

const productRoutes = Router();

productRoutes.get("/", getProducts);
productRoutes.get("/search", searchProducts);
productRoutes.post("/", isAuthenticated, isAdmin, upload.single("image"), addProduct);
productRoutes.delete("/:id", isAuthenticated, isAdmin, deleteProduct);
productRoutes.get("/:id", getProductById);
productRoutes.put("/:id", isAuthenticated, isAdmin, upload.single("image"), updateProduct);

export default productRoutes;