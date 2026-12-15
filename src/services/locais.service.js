import { AppError } from '../utils/appError.js';

// SERVIÇO de Local — regras de negócio. Métodos: listar(), criar(dados).
export class LocaisService {
  constructor(repository) {
    this.repository = repository;
  }

  async listar() {
    return await this.repository.listarTodos();
  }

  async criar(dados) {
    const nome = dados?.nome?.trim();
    const cidade = dados?.cidade?.trim();

    if (!nome || !cidade) {
      throw new AppError('Nome e cidade são obrigatórios', 400);
    }

    return await this.repository.criar({ nome, cidade });
  }
}
