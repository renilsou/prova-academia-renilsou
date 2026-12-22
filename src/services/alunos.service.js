import { AppError } from "../utils/appError.js";

export class AlunosService {
  constructor(repository) {
    this.repository = repository;
  }

  async criar({ nome, email }) {
    if (await this.repository.buscarPorEmail(email))
      throw new AppError("já existe um aluno com esse email", 409);

    return this.repository.criar({ nome: nome.trim(), email: email.trim() });
  }
}
