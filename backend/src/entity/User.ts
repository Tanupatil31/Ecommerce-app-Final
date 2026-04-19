import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { Order } from "./Order";
import { Cart } from "./Cart";

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    name!: string;

    @Column({ unique: true })
    email!: string;

    @Column()
    password!: string;

    @Column({ default: "customer" })
    role!: string; // customer or admin

    @Column({ default: false })
    isLocked!: boolean;

    @OneToMany(() => Order, order => order.user)
    orders!: Order[];

    @OneToMany(() => Cart, cart => cart.user)
    carts!: Cart[];

    
}