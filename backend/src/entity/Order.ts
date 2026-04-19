import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from "typeorm";
import { User } from "./User";
import { OrderItem } from "./OrderItem";

@Entity()
export class Order {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    total!: number;

    @Column()
    paymentMethod!: string;

    @Column()
    date!: Date;

    @ManyToOne(() => User, user => user.orders)
    user!: User;

    @OneToMany(() => OrderItem, item => item.order)
    items!: OrderItem[];
}