import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { SubCategory } from "./SubCategory";

@Entity()
export class Product {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    name!: string;

    @Column("text")
    description!: string;

    @Column("float")
    price!: number;

    @Column()
    stock!: number;

    @Column({ nullable: true })
    image!: string;

    @ManyToOne(() => SubCategory, sub => sub.products)
    subCategory!: SubCategory;
}