import { AppError } from '../utils/appError.js';

// SERVIÇO de Evento — inclui a REGRA DO 1-N: o local informado precisa EXISTIR
// (senão lance `new AppError('local inexistente', 404)`).
// Métodos: listar(), buscarPorId(id), criar({ titulo, data, vagas, localId }).
export class EventosService {
  constructor(repository, locaisRepo) {
    this.repository = repository;
    this.locaisRepo = locaisRepo;
  }

  async listar() {
    return await this.repository.listarTodos();
  }

  async buscarPorId(id) {
    const evento = await this.repository.buscarPorId(id);
    if (!evento) {
      throw new AppError('Evento não encontrado', 404);
    }
    return evento;
  }

  async criar({ titulo, data, vagas, localId }) {
    const tituloLimpo = titulo?.trim();
    const dataLimpa = data?.trim();
    const vagasNum = Number(vagas);

    if (!tituloLimpo || !dataLimpa) {
      throw new AppError('Título e data são obrigatórios', 400);
    }

    if (!Number.isInteger(vagasNum) || vagasNum <= 0) {
      throw new AppError('Vagas deve ser um número inteiro maior que zero', 400);
    }

    if (!localId) {
      throw new AppError('Local é obrigatório', 400);
    }

    // Regra: o local informado precisa existir
    const localExiste = await this.locaisRepo.buscarPorId(localId);
    if (!localExiste) {
      throw new AppError('local inexistente', 404);
    }

    return await this.repository.criar({
      titulo: tituloLimpo,
      data: dataLimpa,
      vagas: vagasNum,
      localId: Number(localId),
    });
  }
}
