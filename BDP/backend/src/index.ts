import "reflect-metadata";
import express from "express";
import cors from "cors";
import { AppDataSource } from "./data-source";
import routes from "./routes";

AppDataSource.initialize().then(async () => {
    const app = express();
    const port = 3000;

    app.use(cors());
    app.use(express.json());

    // Rotas da aplicação
    app.use(routes);

    app.listen(port, () => {
        console.log(`Servidor rodando na porta ${port}`);
    });

}).catch(error => console.log("Erro ao conectar no banco de dados:", error));
