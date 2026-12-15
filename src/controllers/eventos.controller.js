// CONTROLLER de Evento. API: listarApi -> 200 json; criar -> 201 json.
// TELA (SSR): pagina(req,res,next) deve renderizar 'eventos/index' com { titulo, eventos }.
export class EventosController {
  constructor(service) {
    this.service = service;
  }

  async listarApi(req, res, next) {
    try {
      const eventos = await this.service.listar();
      return res.status(200).json(eventos);
    } catch (error) {
      next(error);
    }
  }

  async criar(req, res, next) {
    try {
      const evento = await this.service.criar(req.body);
      return res.status(201).json(evento);
    } catch (error) {
      next(error);
    }
  }

  async pagina(req, res, next) {
    try {
      const eventos = await this.service.listar();
      return res.render('eventos/index', {
        titulo: 'Eventos',
        eventos,
      });
    } catch (error) {
      next(error);
    }
  }
}
