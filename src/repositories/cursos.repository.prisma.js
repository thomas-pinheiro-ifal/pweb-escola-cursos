import { prisma } from "../config/database.js";

export class CursosRepositoryPrisma {

    async listarTodos() {
        return prisma.curso.findMany({ orderBy: { id: "asc" } });
    }
    async buscarPorId(id) {
        return prisma.curso.findUnique({ where: { id } });
    }
    async buscarPorNome(nome) {
        const alvo = nome.trim().toLowerCase();
        const todos = await prisma.curso.findMany();
        return todos.find((c) => c.nome.trim().toLowerCase() === alvo) ?? null;
    }

    async atualizar(id, dados) {
        return prisma.curso.update({ where: { id }, data: dados });
    }

    async criar(dados) {
        return prisma.curso.create({ data: dados });
    }
}
