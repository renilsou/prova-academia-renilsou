import { prisma } from "../config/database.js";

export class AlunosRepositoryPrisma {
  async buscarPorId(id) {
    return prisma.aluno.findUnique({ where: { id } });
  }
  async buscarPorEmail(email) {
    const alvo = email.trim().toLowerCase();
    const todos = await prisma.aluno.findMany();
    return todos.find((a) => a.email.trim().toLowerCase() === alvo) ?? null;
  }
  async criar(dados) {
    return prisma.aluno.create({ data: dados });
  }
}
