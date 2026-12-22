import { prisma } from "../config/database.js";

export class AulasRepositoryPrisma {
  async listarTodos() {
    return prisma.aula.findMany({ include: { studio: true }, orderBy: { id: "asc" } });
  }
  async buscarPorId(id) {
    return prisma.aula.findUnique({ where: { id } });
  }
  async criar(dados) {
    return prisma.aula.create({ data: dados, include: { studio: true } });
  }
}
