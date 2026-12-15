// CONTROLLER de Local (API JSON). listar -> 200 json; criar -> 201 json.
// Lembre de dar bind nos métodos no construtor e de usar try/catch -> next(e).
export class LocaisController {
  constructor(service) {
    this.service = service;
    this.listar = this.listar.bind(this);
    this.criar = this.criar.bind(this);
  }

  async listar(req, res, next) {
    try {
      const locais = await this.service.listar();
      return res.status(200).json(locais);
    } catch (e) {
      next(e);
    }
  }

  async criar(req, res, next) {
    try {
      const local = await this.service.criar(req.body);
      return res.status(201).json(local);
    } catch (e) {
      next(e);
    }
  }
}
