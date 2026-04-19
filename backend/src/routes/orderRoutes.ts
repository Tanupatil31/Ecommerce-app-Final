import { Router } from "express";
import { checkout, getOrders } from "../controller/orderController";
import { isAuthenticated } from "../middleware/authMiddleware";

const orderrouter = Router();

orderrouter.post("/checkout", isAuthenticated, checkout);
orderrouter.get("/", isAuthenticated, getOrders);

export default orderrouter;