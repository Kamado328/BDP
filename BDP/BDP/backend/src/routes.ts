import { Router } from "express";
import { UserController } from "./modules/users/controller/UserController";

const routes = Router();
const userController = new UserController();

// Rotas de usuários
routes.post("/users", userController.create);
routes.get("/users", userController.findAll);
routes.get("/users/:id", userController.findById);

export default routes;
