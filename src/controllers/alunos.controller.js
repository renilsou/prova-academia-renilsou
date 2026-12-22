export class AlunosController {
  constructor(service) {
    this.service = service;
    for (const m of ["criar"]) this[m] = this[m].bind(this);
  }

  async criar(req, res, next) {
    try { res.status(201).json(await this.service.criar(req.body)); } catch (e) { next(e); }
  }
}
