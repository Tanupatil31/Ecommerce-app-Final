import { Router } from "express";
import { getUsers, lockUser, unlockUser, getAllOrders, getOrderById, addType, getTypes, addCategory, getCategories, addSubCategory, getSubCategories } from "../controller/adminController";
import { isAuthenticated } from "../middleware/authMiddleware";
import { isAdmin } from "../middleware/roleMiddleware";
import { getProducts } from "../controller/productController";

const adminrouter = Router();

adminrouter.get("/users", isAuthenticated, isAdmin, getUsers);
adminrouter.put("/lock/:id", isAuthenticated, isAdmin, lockUser);
adminrouter.put("/unlock/:id", isAuthenticated, isAdmin, unlockUser);
adminrouter.get("/orders", isAuthenticated, isAdmin, getAllOrders);
adminrouter.get("/orders/:id", isAuthenticated, isAdmin, getOrderById);
adminrouter.get("/products", isAuthenticated, isAdmin, getProducts);

// TYPE
adminrouter.post("/type", isAuthenticated, isAdmin, addType);
adminrouter.get("/type", getTypes);

// CATEGORY
adminrouter.post("/category", isAuthenticated, isAdmin, addCategory);
adminrouter.get("/category", getCategories);

// SUBCATEGORY
adminrouter.post("/subcategory", isAuthenticated, isAdmin, addSubCategory);
adminrouter.get("/subcategory", getSubCategories);

export default adminrouter;