import { Request, Response } from "express";
import { AppDataSource } from "../config/db";
import { Order } from "../entity/Order";
import { OrderItem } from "../entity/OrderItem";
import { Cart } from "../entity/Cart";
import { User } from "../entity/User";
import { CartItem } from "../entity/CartItem";
import { Product } from "../entity/Product";

const orderRepo = AppDataSource.getRepository(Order);
const itemRepo = AppDataSource.getRepository(OrderItem);
const cartRepo = AppDataSource.getRepository(Cart);
const cartItemRepo = AppDataSource.getRepository(CartItem);
const productRepo = AppDataSource.getRepository(Product);

// 🔹 CHECKOUT
export const checkout = async (req: Request, res: Response) => {
    const userSession = (req as any).user;
    const { paymentMethod } = req.body;

    const user = await AppDataSource.getRepository(User).findOne({
        where: { id: userSession.userId }
    });

    if (!user) {
        return res.status(400).json({ message: "User not found" });
    }

    const cart = await cartRepo.findOne({
        where: { user: { id: user.id } },
        relations: ["items", "items.product"]
    });

    if (!cart || cart.items.length === 0) {
        return res.status(400).json({ message: "Cart empty" });
    }

    let total = 0;

    const order = orderRepo.create({
        user,
        paymentMethod,
        date: new Date(),
        total: 0
    });

    await orderRepo.save(order);

    //  PROCESS ITEMS
    for (let item of cart.items) {

        const product = await productRepo.findOne({
            where: { id: item.product.id }
        });

        if (!product) {
            return res.status(400).json({ message: "Product not found" });
        }

        //  STOCK CHECK
        if (product.stock < item.quantity) {
            return res.status(400).json({
                message: `${product.name} is out of stock`
            });
        }

        //  DEDUCT STOCK
        product.stock -= item.quantity;
        await productRepo.save(product);

        total += product.price * item.quantity;

        const orderItem = itemRepo.create({
            order,
            product,
            quantity: item.quantity,
            price: product.price
        });

        await itemRepo.save(orderItem);
    }

    order.total = total;
    await orderRepo.save(order);

    //  CLEAR CART
    for (let item of cart.items) {
        await cartItemRepo.remove(item);
    }

    await cartRepo.remove(cart);

    res.json({ message: "Order placed", order });
};

// 🔹 GET USER ORDERS
export const getOrders = async (req: Request, res: Response) => {
    const user = (req as any).user;

    const orders = await orderRepo.find({
        where: { user: { id: user.userId } },
        relations: ["items", "items.product"]
    });

    res.json(orders);
};