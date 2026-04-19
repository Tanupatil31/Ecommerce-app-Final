import { Request, Response } from "express";
import { AppDataSource } from "../config/db";
import { Product } from "../entity/Product";
import { SubCategory } from "../entity/SubCategory";
import { CartItem } from "../entity/CartItem";
import { OrderItem } from "../entity/OrderItem";

const productRepo = AppDataSource.getRepository(Product);
const subRepo = AppDataSource.getRepository(SubCategory);
const cartItemRepo = AppDataSource.getRepository(CartItem);
const orderItemRepo = AppDataSource.getRepository(OrderItem);

// ADD PRODUCT (Admin)
export const addProduct = async (req: Request, res: Response) => {
    const { name, description, price, stock, subCategoryId } = req.body;

    const sub = await subRepo.findOne({ where: { id: subCategoryId } });
    if (!sub) return res.status(400).json({ message: "Invalid SubCategory" });

    const imagePath = req.file
        ? `/images/${req.file.filename}`
        : "/images/default.png";

    const product = productRepo.create({
        name,
        description,
        price,
        stock,
        subCategory: sub,
        image: imagePath
    });

    await productRepo.save(product);

    res.json(product);
};

//  GET ALL PRODUCTS
// export const getProducts = async (req: Request, res: Response) => {
//     const page = Number(req.query.page) || 1;
//     const limit = 5;

//     const [products, total] = await productRepo.findAndCount({
//         relations: ["subCategory"],
//         skip: (page - 1) * limit,
//         take: limit
//     });

//     res.json({
//         total,
//         page,
//         products
//     });
// };

export const getProducts = async (req: Request, res: Response) => {

    const isAdmin = (req as any).user?.role === 'admin';

    //  ADMIN → get ALL products
    if (isAdmin) {
        const products = await productRepo.find({
            relations: ["subCategory"],
            order: { id: "DESC" }   // latest first
        });

        return res.json(products);
    }

    //  NORMAL USER → pagination
    const page = Number(req.query.page) || 1;
    const limit = 4;

    const [products, total] = await productRepo.findAndCount({
        relations: ["subCategory"],
        order: { id: "DESC" },   
        skip: (page - 1) * limit,
        take: limit
    });

    res.json({
        total,
        page,
        products
    });
};

//  SEARCH + FILTER
export const searchProducts = async (req: Request, res: Response) => {
    const { keyword, minPrice, maxPrice, typeId, categoryId, subCategoryId } = req.query;

    let query = productRepo.createQueryBuilder("product")
        .leftJoinAndSelect("product.subCategory", "subCategory")
        .leftJoinAndSelect("subCategory.category", "category")
        .leftJoinAndSelect("category.type", "type");

    //  KEYWORD SEARCH (name + description)
    if (keyword) {
        query = query.andWhere(
            "(product.name LIKE :keyword OR product.description LIKE :keyword)",
            { keyword: `%${keyword}%` }
        );
    }

    //  PRICE FILTER
    if (minPrice && maxPrice) {
        query = query.andWhere("product.price BETWEEN :min AND :max", {
            min: Number(minPrice),
            max: Number(maxPrice)
        });
    }

    //  TYPE FILTER
    if (typeId) {
        query = query.andWhere("type.id = :typeId", {
            typeId: Number(typeId)
        });
    }

    //  CATEGORY FILTER
    if (categoryId) {
        query = query.andWhere("category.id = :categoryId", {
            categoryId: Number(categoryId)
        });
    }

    //  SUBCATEGORY FILTER
    if (subCategoryId) {
        query = query.andWhere("subCategory.id = :subCategoryId", {
            subCategoryId: Number(subCategoryId)
        });
    }

    const products = await query.getMany();

    res.json(products);
};

//  DELETE PRODUCT
export const deleteProduct = async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    
    await cartItemRepo.delete({ product: { id } });
    await orderItemRepo.delete({ product: { id } });

    
    await productRepo.delete(id);

    res.json({ message: "Product deleted successfully" });
};

export const updateProduct = async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    const product = await productRepo.findOne({
        where: { id },
        relations: ["subCategory"]
    });

    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }

    const { name, description, price, stock, subCategoryId } = req.body;

    if (name) product.name = name;
    if (description) product.description = description;
    if (price) product.price = price;
    if (stock) product.stock = stock;

    if (subCategoryId) {
        const sub = await subRepo.findOne({ where: { id: subCategoryId } });
        if (!sub) return res.status(400).json({ message: "Invalid SubCategory" });
        product.subCategory = sub;
    }

    // update image if new uploaded
    if (req.file) {
        product.image = `/images/${req.file.filename}`;
    }

    await productRepo.save(product);

    res.json({ message: "Product updated", product });
};

export const getProductById = async (req: Request, res: Response) => {
    const product = await productRepo.findOne({
        where: { id: Number(req.params.id) },
        relations: ["subCategory", "subCategory.category", "subCategory.category.type"]
    });

    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
};

