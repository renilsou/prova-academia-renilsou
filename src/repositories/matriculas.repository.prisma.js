import { prisma } from "../config/database.js";

export class MatriculasRepositoryPrisma {
  async buscarPorAlunoAula(alunoId, aulaId) {
    return prisma.matricula.findUnique({ where: { alunoId_aulaId: { alunoId, aulaId } } });
  }
  async contarPorAula(aulaId) {
    return prisma.matricula.count({ where: { aulaId } });
  }
  async criar(dados) {
    return prisma.matricula.create({ data: dados, include: { aluno: true, aula: true } });
  }
  async listarAlunosPorAula(aulaId) {
    const matriculas = await prisma.matricula.findMany({
      where: { aulaId },
      include: { aluno: true },
      orderBy: { id: "asc" },
    });
    return matriculas.map((m) => m.aluno);
  }
}
