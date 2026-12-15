// BÔNUS — CONTROLLER de Inscricao (API). criar -> 201 json; listarPorEvento -> 200 json.
export class InscricoesController {
  constructor(service) {
    this.service = service;
    this.criar = this.criar.bind(this);
    this.listarPorEvento = this.listarPorEvento.bind(this);
  }

  async criar(req, res, next) {
    try {
      const eventoId = req.params.eventoId || req.params.id || req.body.eventoId;
      const participanteId = req.body.participanteId;

      const inscricao = await this.service.inscrever({ participanteId, eventoId });
      return res.status(201).json(inscricao);
    } catch (e) {
      next(e);
    }
  }

  async listarPorEvento(req, res, next) {
    try {
      const eventoId = req.params.eventoId || req.params.id;
      const inscricoes = await this.service.listarPorEvento(eventoId);
      return res.status(200).json(inscricoes);
    } catch (e) {
      next(e);
    }
  }
}
