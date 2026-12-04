import {Router} from "express";

import { AlunosRepositoryPrisma } from "../repositories/alunos.repository.prisma.js";
import { AlunosService } from "../services/alunos.service.js";
import { AlunosController } from "../controllers/alunos.controller.js";

import {validarCriacaoAluno} from "../middlewares/validacao.middleware.js";


const respository = new AlunosRepositoryPrisma();
const service = new AlunosService(respository);
const controller = new AlunosController(service);

const router = Router(); //um mini-app só de rotas

router.get("/", controller.listarTodos);
router.get("/:id", controller.buscarPorId);
router.post("/", validarCriacaoAluno, controller.criar);

export { router as alunosRouter }; 