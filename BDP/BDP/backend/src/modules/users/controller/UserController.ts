import { Request, Response } from "express";
import { UserService } from "../service/UserService";

export class UserController {
    private userService: UserService;

    constructor() {
        this.userService = new UserService();
    }

    create = async (req: Request, res: Response) => {
        try {
            const user = await this.userService.create(req.body);
            // Evitar retornar a senha na resposta
            const { senha, ...userWithoutPassword } = user as any;
            return res.status(201).json(userWithoutPassword);
        } catch (error: any) {
            return res.status(400).json({ error: error.message });
        }
    };

    findAll = async (req: Request, res: Response) => {
        try {
            const users = await this.userService.findAll();
            return res.json(users);
        } catch (error: any) {
            return res.status(500).json({ error: "Erro interno no servidor" });
        }
    };

    findById = async (req: Request, res: Response) => {
        try {
            const { id } = req.params;
            const user = await this.userService.findById(Number(id));
            if (!user) {
                return res.status(404).json({ error: "Usuário não encontrado" });
            }
            return res.json(user);
        } catch (error: any) {
            return res.status(500).json({ error: "Erro interno no servidor" });
        }
    };
}
