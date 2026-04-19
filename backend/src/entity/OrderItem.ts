import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";
import { Order } from "./Order";
import { Product } from "./Product";

@Entity()
export class OrderItem {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    quantity!: number;

    @Column()
    price!: number;

    @ManyToOne(() => Order, order => order.items)
    order!: Order;

    @ManyToOne(() => Product)
    product!: Product;
}