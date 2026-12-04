import {Router} from "express";
import { TurmasRepositoryPrisma } from "../repositories/turmas.repository.prisma.js";
import { AlunosRepositoryPrisma } from "../repositories/alunos.repository.prisma.js";
import { MatriculasRepositoryPrisma } from "../repositories/matriculas.repository.prisma.js";
import { MatriculasService } from "../services/matriculas.service.js";
import { MatriculasController } from "../controllers/matriculas.controller.js";

import { validarCriacaoMatricula } from "../middlewares/validacao.middleware.js";

const turmasRepository = new TurmasRepositoryPrisma();
const alunosRepository = new AlunosRepositoryPrisma(); 
const matriculasRepository = new MatriculasRepositoryPrisma(); 

const service = new MatriculasService(matriculasRepository, alunosRepository, turmasRepository);
const controller = new MatriculasController(service);


const router = Router(); //um mini-app só de rotas

router.patch("/:id/nota", controller.lancarNota);
router.post("/", validarCriacaoMatricula, controller.criar);

export { router as matriculasRouter }; 