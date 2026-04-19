import { Request, Response } from "express";
import { AppDataSource } from "../config/db";
import { User } from "../entity/User";
import { Order } from "../entity/Order";
import { Type } from "../entity/Type";
import { Category } from "../entity/Category";
import { SubCategory } from "../entity/SubCategory";

const userRepo = AppDataSource.getRepository(User);
const orderRepo = AppDataSource.getRepository(Order);
const typeRepo = AppDataSource.getRepository(Type);
const catRepo = AppDataSource.getRepository(Category);
const subRepo = AppDataSource.getRepository(SubCategory);

//  GET ALL USERS
export const getUsers = async (req: Request, res: Response) => {
    const users = await userRepo.find({
        where: { role: "customer" }   
    });

    res.json(users);
};

//  LOCK USER
export const lockUser = async (req: Request, res: Response) => {
    const user = await userRepo.findOne({ where: { id: Number(req.params.id) } });

    if (!user) return res.status(404).json({ message: "User not found" });

    user.isLocked = true;
    await userRepo.save(user);

    res.json({ message: "User locked" });
};



//  UNLOCK USER
export const unlockUser = async (req: Request, res: Response) => {
    const user = await userRepo.findOne({ where: { id: Number(req.params.id) } });

    if (!user) return res.status(404).json({ message: "User not found" });

    user.isLocked = false;
    await userRepo.save(user);

    res.json({ message: "User unlocked" });
};

//  GET ALL ORDERS
export const getAllOrders = async (req: Request, res: Response) => {
    const orders = await orderRepo.find({
        relations: ["user", "items", "items.product"]
    });

    res.json(orders);
};

export const getOrderById = async (req: Request, res: Response) => {
    const order = await orderRepo.findOne({
        where: { id: Number(req.params.id) },
        relations: ["user", "items", "items.product"]
    });

    if (!order) {
        return res.status(404).json({ message: "Order not found" });
    }

    res.json(order);
};

//  ADD TYPE
export const addType = async (req: Request, res: Response) => {
  const { name } = req.body;

  const exists = await typeRepo.findOne({ where: { name } });
  if (exists) return res.status(400).json({ message: "Type already exists" });

  const type = typeRepo.create({ name });
  await typeRepo.save(type);

  res.json(type);
};

//  GET TYPES
export const getTypes = async (_: Request, res: Response) => {
  const types = await typeRepo.find();
  res.json(types);
};

//  ADD CATEGORY
export const addCategory = async (req: Request, res: Response) => {
  const { name, typeId } = req.body;

  const type = await typeRepo.findOne({ where: { id: typeId } });
  if (!type) return res.status(400).json({ message: "Invalid Type" });

  const category = catRepo.create({ name, type });
  await catRepo.save(category);

  res.json(category);
};

//  GET CATEGORIES
export const getCategories = async (_: Request, res: Response) => {
  const categories = await catRepo.find({ relations: ["type"] });
  res.json(categories);
};

//  ADD SUBCATEGORY
export const addSubCategory = async (req: Request, res: Response) => {
  const { name, categoryId } = req.body;

  const category = await catRepo.findOne({ where: { id: categoryId } });
  if (!category) return res.status(400).json({ message: "Invalid Category" });

  const sub = subRepo.create({ name, category });
  await subRepo.save(sub);

  res.json(sub);
};

//  GET SUBCATEGORIES
export const getSubCategories = async (_: Request, res: Response) => {
  const subs = await subRepo.find({
    relations: ["category", "category.type"]
  });
  res.json(subs);
};