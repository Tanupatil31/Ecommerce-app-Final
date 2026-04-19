import { Request, Response } from "express";
import { AppDataSource } from "../config/db";
import { User } from "../entity/User";
import { hashPassword, comparePassword } from "../utils/hash";
import sessionStore from "../utils/sessionStore";
import { v4 as uuidv4 } from "uuid";
import resetStore from "../utils/resetStore";

const userRepo = AppDataSource.getRepository(User);

// REGISTER
export const register = async (req: Request, res: Response) => {
    let { name, email, password } = req.body;

    // SANITIZATION
    name = name?.trim();
    email = email?.trim().toLowerCase();
    password = password?.trim();

    // VALIDATION

    // Name validation
    if (!name || name.length < 3) {
        return res.status(400).json({
            message: "Name must be at least 3 characters"
        });
    }

    // Email validation (strong regex)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        return res.status(400).json({
            message: "Invalid email format"
        });
    }

    // Password validation (strong)
    if (!password || password.length < 6) {
        return res.status(400).json({
            message: "Password must be at least 6 characters"
        });
    }

    
    // at least 1 uppercase, 1 number, 1 special char
    const strongPassword = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/;
    if (!strongPassword.test(password)) {
        return res.status(400).json({
            message: "Password must contain uppercase, number and special character"
        });
    }

    //  CHECK EXISTING USER
    const existingUser = await userRepo.findOne({ where: { email } });
    if (existingUser) {
        return res.status(400).json({
            message: "User already exists"
        });
    }

    //  HASH PASSWORD
    const hashed = await hashPassword(password);

    const user = userRepo.create({
        name,
        email,
        password: hashed
    });

    await userRepo.save(user);

    res.json({ message: "Registered successfully" });
};
//  GET CURRENT USER
export const me = async (req: Request, res: Response) => {
    const token = req.cookies.token;

    if (!token || !sessionStore.has(token)) {
        return res.status(401).json({ message: "Not logged in" });
    }

    const session = sessionStore.get(token);

    res.json({
        userId: session.userId,
        role: session.role,
        isLocked: session.isLocked
    });
};

// LOGIN
export const login = async (req: Request, res: Response) => {

    let { email, password } = req.body;

    //  SANITIZATION
    email = email?.trim().toLowerCase();
    password = password?.trim();

    //  VALIDATION

    if (!email) {
        return res.status(400).json({ message: "Email is required" });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ message: "Invalid email format" });
    }

    if (!password || password.length < 6) {
        return res.status(400).json({ message: "Invalid credentials" });
    }

    //  ORIGINAL LOGIC (UNCHANGED)

    const user = await userRepo.findOne({ where: { email } });

    if (!user) {
        return res.status(400).json({ message: "Invalid credentials" });
    }

    if (user.isLocked) {
        return res.status(403).json({ message: "Account locked" });
    }

    const isMatch = await comparePassword(password, user.password);

    if (!isMatch) {
        return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = uuidv4();

    sessionStore.set(token, {
        userId: user.id,
        role: user.role
    });

    res.cookie("token", token, {
        httpOnly: true,
        sameSite: "lax",
        secure: false,
    });

    res.json({
        message: "Login successful",
        role: user.role
    });
};

//  LOGOUT
export const logout = (req: Request, res: Response) => {
    const token = req.cookies.token;

    sessionStore.delete(token);

    res.clearCookie("token");

    res.json({ message: "Logged out" });
};



//  REQUEST RESET
export const requestReset = async (req: Request, res: Response) => {
  const { email } = req.body;

  const user = await userRepo.findOne({ where: { email } });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  //  generate 6 digit code
  const code = Math.floor(100000 + Math.random() * 900000).toString();

  // expire in 2 minutes
  resetStore.set(email, {
    code,
    expiresAt: Date.now() + 2 * 60 * 1000
  });

  
  res.json({
    message: "Reset code generated",
    code 
  });
};

export const verifyResetCode = (req: Request, res: Response) => {
  const { email, code } = req.body;

  const data = resetStore.get(email);

  if (!data) {
    return res.status(400).json({ message: "No reset request found" });
  }

  if (Date.now() > data.expiresAt) {
    resetStore.delete(email);
    return res.status(400).json({ message: "Code expired" });
  }

  if (data.code !== code) {
    return res.status(400).json({ message: "Invalid code" });
  }

  res.json({ message: "Code verified" });
};

export const resetPassword = async (req: Request, res: Response) => {
  const { email, code, newPassword } = req.body;

  const data = resetStore.get(email);

  if (!data || data.code !== code) {
    return res.status(400).json({ message: "Invalid request" });
  }

  const user = await userRepo.findOne({ where: { email } });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.password = await hashPassword(newPassword);

  await userRepo.save(user);

  resetStore.delete(email); 

  res.json({ message: "Password reset successful" });
};