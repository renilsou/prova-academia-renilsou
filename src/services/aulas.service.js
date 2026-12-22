import { AppError } from "../utils/appError.js";

const comNomeDoStudio = (aula) => ({ ...aula, studioNome: aula.studio?.nome ?? null });

export class AulasService {
  constructor(aulasRepository, studiosRepository) {
    this.repository = aulasRepository;
    this.studiosRepository = studiosRepository;
  }

  async listar() {
    const aulas = await this.repository.listarTodos();
    return aulas.map(comNomeDoStudio);
  }

  async criar({ titulo, data, vagas, studioId }) {
    const studio = await this.studiosRepository.buscarPorId(studioId);
    if (!studio) throw new AppError("studio inexistente", 404);

    const aula = await this.repository.criar({ titulo: titulo.trim(), data, vagas, studioId });
    return comNomeDoStudio(aula);
  }
}
