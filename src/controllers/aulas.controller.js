export class AulasController {
  constructor(service) {
    this.service = service;
    for (const m of ["listar", "criar", "pagina"]) this[m] = this[m].bind(this);
  }

  async listar(req, res, next) {
    try { res.json(await this.service.listar()); } catch (e) { next(e); }
  }

  async criar(req, res, next) {
    try { res.status(201).json(await this.service.criar(req.body)); } catch (e) { next(e); }
  }

  async pagina(req, res, next) {
    try {
      res.render("aulas/index", { titulo: "Aulas", aulas: await this.service.listar() });
    } catch (e) { next(e); }
  }
}
