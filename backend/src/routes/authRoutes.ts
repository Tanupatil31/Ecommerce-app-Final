import { Router } from "express";
import { register, login, logout, me, requestReset, verifyResetCode, resetPassword } from "../controller/authController";
import { isAuthenticated } from "../middleware/authMiddleware";

const authRoutes = Router();

authRoutes.post("/register", register);
authRoutes.post("/login", login);
authRoutes.post("/logout", logout);
authRoutes.get("/me",isAuthenticated,me);
authRoutes.post("/forgot", requestReset);
authRoutes.post("/verify-code", verifyResetCode);
authRoutes.post("/reset-password", resetPassword);

export default authRoutes;