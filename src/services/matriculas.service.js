import { AppError } from "../utils/appError.js";

export class MatriculasService {
  constructor(matriculasRepository, alunosRepository, aulasRepository) {
    this.repository = matriculasRepository;
    this.alunosRepository = alunosRepository;
    this.aulasRepository = aulasRepository;
  }

  async inscrever({ alunoId, aulaId }) {
    const aluno = await this.alunosRepository.buscarPorId(alunoId);
    if (!aluno) throw new AppError("aluno não encontrado", 404);

    const aula = await this.aulasRepository.buscarPorId(aulaId);
    if (!aula) throw new AppError("aula não encontrada", 404);

    if (await this.repository.buscarPorAlunoAula(alunoId, aulaId))
      throw new AppError("aluno já matriculado nesta aula", 409);

    const inscritos = await this.repository.contarPorAula(aulaId);
    if (inscritos >= aula.vagas) throw new AppError("aula sem vagas", 422);

    return this.repository.criar({ alunoId, aulaId });
  }

  async listarAlunosDaAula(aulaId) {
    const aula = await this.aulasRepository.buscarPorId(aulaId);
    if (!aula) throw new AppError("aula não encontrada", 404);
    return this.repository.listarAlunosPorAula(aulaId);
  }
}
