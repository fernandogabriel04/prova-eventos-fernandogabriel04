import { AppError } from '../utils/appError.js';

// BÔNUS — SERVIÇO de Inscricao (N-N). Regras ao inscrever:
//   - participante e evento precisam EXISTIR (404);
//   - não pode haver inscrição DUPLICADA do mesmo par (409);
//   - o evento não pode exceder o número de `vagas` (422).
// Métodos: inscrever({ participanteId, eventoId }), listarPorEvento(eventoId).
export class InscricoesService {
  constructor(repository, participantesRepo, eventosRepo) {
    this.repository = repository;
    this.participantesRepo = participantesRepo;
    this.eventosRepo = eventosRepo;
  }

  async inscrever({ participanteId, eventoId }) {
    if (!participanteId || !eventoId) {
      throw new AppError('Participante e evento são obrigatórios', 400);
    }

    const participante = await this.participantesRepo.buscarPorId(participanteId);
    if (!participante) {
      throw new AppError('Participante não encontrado', 404);
    }

    const evento = await this.eventosRepo.buscarPorId(eventoId);
    if (!evento) {
      throw new AppError('Evento não encontrado', 404);
    }

    const inscricaoExistente = await this.repository.buscarPorParticipanteEvento(
      participanteId,
      eventoId
    );
    if (inscricaoExistente) {
      throw new AppError('Participante já inscrito neste evento', 409);
    }
    const totalInscritos = await this.repository.contarPorEvento(eventoId);
    if (totalInscritos >= evento.vagas) {
      throw new AppError('Não há mais vagas disponíveis para este evento', 422);
    }

    return await this.repository.criar({
      participanteId: Number(participanteId),
      eventoId: Number(eventoId),
    });
  }

  async listarPorEvento(eventoId) {
    const evento = await this.eventosRepo.buscarPorId(eventoId);
    if (!evento) {
      throw new AppError('Evento não encontrado', 404);
    }

    return await this.repository.listarPorEvento(eventoId);
  }
}
