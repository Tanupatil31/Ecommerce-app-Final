// routes/userRoutes.ts
import { Router } from "express";
import { updateProfile, changePassword, getProfile } from "../controller/userController";
import { isAuthenticated } from "../middleware/authMiddleware";

const userrouter = Router();

userrouter.put("/profile", isAuthenticated, updateProfile);
userrouter.put("/change-password", isAuthenticated, changePassword);
userrouter.get("/getprofile",isAuthenticated,getProfile);

export default userrouter;