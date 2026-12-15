import { AppError } from '../utils/appError.js';

// BÔNUS — SERVIÇO de Participante. Regra: e-mail ÚNICO (senão 409). Método: criar({ nome, email }).
export class ParticipantesService {
  constructor(repository) {
    this.repository = repository;
  }

  async criar({ nome, email }) {
    const nomeLimpo = nome?.trim();
    const emailLimpo = email?.trim().toLowerCase();

    if (!nomeLimpo || !emailLimpo) {
      throw new AppError('Nome e e-mail são obrigatórios', 400);
    }

    // Validação de formato de e-mail sem regex
    if (!emailLimpo.includes('@')) {
      throw new AppError('E-mail inválido', 400);
    }


    // Regra: e-mail único
    const emailJaExiste = await this.repository.buscarPorEmail(emailLimpo);
    if (emailJaExiste) {
      throw new AppError('E-mail já cadastrado', 409);
    }

    return await this.repository.criar({
      nome: nomeLimpo,
      email: emailLimpo,
    });
  }
}
