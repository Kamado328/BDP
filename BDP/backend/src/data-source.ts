import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "./modules/users/entity/User";

export const AppDataSource = new DataSource({
    type: "mysql",
    host: "localhost",
    port: 3306,
    username: "root",
    password: "password",
    database: "backend_db",
    synchronize: true, // Apenas para ambiente de desenvolvimento
    logging: false,
    entities: [User],
    migrations: [],
    subscribers: [],
});
