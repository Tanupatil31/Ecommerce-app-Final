
import { Request, Response } from "express";
import { AppDataSource } from "../config/db";
import { User } from "../entity/User";
import { comparePassword, hashPassword } from "../utils/hash";

const userRepo = AppDataSource.getRepository(User);


// GET CURRENT USER
export const getProfile = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.userId;

        const user = await userRepo.findOne({
            where: { id: userId }
        });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Don't send password
        const { password, ...safeUser } = user;

        res.json(safeUser);

    } catch (err) {
        res.status(500).json({ message: "Error fetching profile" });
    }
};


// UPDATE PROFILE (name + email)
export const updateProfile = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.userId;
        const { name, email } = req.body;

        const user = await userRepo.findOne({
            where: { id: userId }
        });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        if (name) user.name = name;
        if (email) user.email = email;

        await userRepo.save(user);

        res.json({
            message: "Profile updated successfully",
            user
        });

    } catch (err) {
        res.status(500).json({ message: "Error updating profile" });
    }
};


// CHANGE PASSWORD
export const changePassword = async (req: Request, res: Response) => {
    try {
        const userId = (req as any).user.userId;

        const { currentPassword, newPassword } = req.body;

        const user = await userRepo.findOne({
            where: { id: userId }
        });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // check current password
        const isMatch = await comparePassword(currentPassword, user.password);

        if (!isMatch) {
            return res.status(400).json({ message: "Current password incorrect" });
        }

        //  hash new password
        user.password = await hashPassword(newPassword);

        await userRepo.save(user);

        res.json({ message: "Password changed successfully" });

    } catch (err) {
        res.status(500).json({ message: "Error changing password" });
    }
};

// (OPTIONAL) GET USER BY ID (Admin use)
export const getUserById = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);

        const user = await userRepo.findOne({
            where: { id }
        });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const { password, ...safeUser } = user;

        res.json(safeUser);

    } catch (err) {
        res.status(500).json({ message: "Error fetching user" });
    }
};