import { prisma } from "../config/database.js";

export class StudiosRepositoryPrisma {
  async listarTodos() {
    return prisma.studio.findMany({ orderBy: { id: "asc" } });
  }
  async buscarPorId(id) {
    return prisma.studio.findUnique({ where: { id } });
  }
  async criar(dados) {
    return prisma.studio.create({ data: dados });
  }
}
