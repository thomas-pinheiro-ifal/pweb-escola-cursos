
import { prisma } from "../config/database.js";

export class TurmasRepositoryPrisma {
    async listarTodos() {
        // include: traz o CURSO de cada turma (senão, viria só o cursoId — um número).
        return prisma.turma.findMany({ orderBy: { id: "asc" }, include: { curso: true } });
    }
    async buscarPorId(id) {
        return prisma.turma.findUnique({
            where: { id },
            include: {
                curso: true, matriculas: true
            }
        });
    }
    async buscarPorCodigoSemestre(codigo, semestre) {
        // o par (codigo, semestre) é único -> vira uma chave composta no Prisma.
        return prisma.turma.findUnique({ where: { codigo_semestre: { codigo, semestre } } });
    }
    async criar(dados) {
        return prisma.turma.create({ data: dados, include: { curso: true } });
    }
}