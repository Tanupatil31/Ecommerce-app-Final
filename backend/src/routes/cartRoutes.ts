import { Router } from "express";
import { isAuthenticated } from "../middleware/authMiddleware";
import { addToCart, getCart, removeItem, updateQuantity } from "../controller/cartController";

const cartrouter = Router();

cartrouter.post("/", isAuthenticated, addToCart);
cartrouter.get("/", isAuthenticated, getCart);
cartrouter.delete("/:id", isAuthenticated, removeItem);
cartrouter.put("/:id", isAuthenticated, updateQuantity);

export default cartrouter;