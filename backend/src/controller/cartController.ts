import { Request, Response } from "express";
import { AppDataSource } from "../config/db";
import { Cart } from "../entity/Cart";
import { CartItem } from "../entity/CartItem";
import { Product } from "../entity/Product";
import { User } from "../entity/User";

const cartRepo = AppDataSource.getRepository(Cart);
const itemRepo = AppDataSource.getRepository(CartItem);
const productRepo = AppDataSource.getRepository(Product);

// ADD TO CART
export const addToCart = async (req: Request, res: Response) => {
    const userSession = (req as any).user;
    const { productId, quantity } = req.body;

    const user = await AppDataSource.getRepository(User).findOne({
        where: { id: userSession.userId }
    });

    if (!user) {
        return res.status(400).json({ message: "User not found" });
    }

    let cart = await cartRepo.findOne({
        where: { user: { id: user.id } },
        relations: ["items"]
    });

    if (!cart) {
        cart = cartRepo.create({ user });
        await cartRepo.save(cart);
    }

    const product = await productRepo.findOne({
        where: { id: productId }
    });

    if (!product) {
        return res.status(400).json({ message: "Product not found" });
    }

    // OUT OF STOCK
    if (product.stock <= 0) {
        return res.status(400).json({
            message: "Product is out of stock"
        });
    }

    // NOT ENOUGH STOCK
    if (product.stock < quantity) {
        return res.status(400).json({
            message: "Not enough stock available"
        });
    }

    const item = itemRepo.create({
        cart,
        product,
        quantity
    });

    await itemRepo.save(item);

    res.json({ message: "Added to cart" });
};
//  VIEW CART
export const getCart = async (req: Request, res: Response) => {
    const user = (req as any).user;

    const cart = await cartRepo.findOne({
        where: { user: { id: user.userId } },
        relations: ["items", "items.product"]
    });

    res.json(cart);
};

//  REMOVE ITEM
export const removeItem = async (req: Request, res: Response) => {
    await itemRepo.delete(req.params.id);
    res.json({ message: "Removed" });
};

// UPDATE QUANTITY
export const updateQuantity = async (req: Request, res: Response) => {
    const { id } = req.params; // cart item id
    const { quantity } = req.body;

    if (quantity < 1) {
        return res.status(400).json({ message: "Quantity must be at least 1" });
    }

    const item = await itemRepo.findOne({
        where: { id: Number(id) },
        relations: ["product"]
    });

    if (!item) {
        return res.status(404).json({ message: "Item not found" });
    }

    // optional: stock check
    if (quantity > item.product.stock) {
        return res.status(400).json({ message: "Not enough stock" });
    }

    item.quantity = quantity;
    await itemRepo.save(item);

    res.json({ message: "Quantity updated", item });
};