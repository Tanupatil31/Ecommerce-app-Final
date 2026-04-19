import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from "typeorm";
import { Category } from "./Category";
import { Product } from "./Product";

@Entity()
export class SubCategory {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    name!: string;

    @ManyToOne(() => Category, cat => cat.subCategories)
    category!: Category;

    @OneToMany(() => Product, product => product.subCategory)
    products!: Product[];
}