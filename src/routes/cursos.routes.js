import {Router} from "express";

import { CursosRepositoryPrisma } from "../repositories/cursos.repository.prisma.js";
import { CursosService } from "../services/cursos.service.js";
import { CursosController } from "../controllers/cursos.controller.js";

import {validarCurso} from "../middlewares/validacao.middleware.js";


const respository = new CursosRepositoryPrisma();
const service = new CursosService(respository);
const controller = new CursosController(service);

const router = Router(); //um mini-app só de rotas

router.get("/", controller.listarCursos);
router.get("/:id", controller.buscarCursoPorId);
router.post("/", validarCurso, controller.criarCurso);
router.put("/:id", validarCurso, controller.atualizarCurso);

export { router as cursosRouter }; 