import { Request, Response, NextFunction } from "express";
import sessionStore from "../utils/sessionStore";
import { AppDataSource } from "../config/db";
import { User } from "../entity/User";

const userRepo = AppDataSource.getRepository(User);
export const isAuthenticated = async (req: Request, res: Response, next: NextFunction) => {
    const token = req.cookies.token;

    if (!token || !sessionStore.has(token)) {
        return res.status(401).json({ message: "Unauthorized" });
    }

    const session = sessionStore.get(token);

    const user = await userRepo.findOne({ where: { id: session.userId } });

    if (!user || user.isLocked) {
        sessionStore.delete(token);
        return res.status(403).json({ message: "Account locked" });
    }

    
    (req as any).user = session;

    next();
};