export class MatriculasController {
  constructor(service) {
    this.service = service;
    for (const m of ["criar", "alunosDaAula"]) this[m] = this[m].bind(this);
  }

  async criar(req, res, next) {
    try { res.status(201).json(await this.service.inscrever(req.body)); } catch (e) { next(e); }
  }

  async alunosDaAula(req, res, next) {
    try { res.json(await this.service.listarAlunosDaAula(Number(req.params.id))); } catch (e) { next(e); }
  }
}
