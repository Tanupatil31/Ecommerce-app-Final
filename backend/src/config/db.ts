import "reflect-metadata";
import { DataSource } from "typeorm";

export const AppDataSource = new DataSource({
  type: "sqlite",
  database: "database.sqlite",
  synchronize: true, // auto create tables
  logging: false,
  entities: [__dirname + "/../entity/*.ts"],
});