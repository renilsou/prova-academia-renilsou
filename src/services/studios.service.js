export class StudiosService {
  constructor(repository) {
    this.repository = repository;
  }

  async listar() {
    return this.repository.listarTodos();
  }

  async criar({ nome, bairro }) {
    return this.repository.criar({ nome: nome.trim(), bairro: bairro.trim() });
  }
}
