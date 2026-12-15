import { prisma } from '../config/database.js';

// BÔNUS — REPOSITÓRIO de Inscricao (a junção do N-N).
// Métodos úteis: buscarPorParticipanteEvento(pid, eid), contarPorEvento(eid),
//   listarPorEvento(eid) (traga o participante), criar({ participanteId, eventoId }).
export class InscricoesRepositoryPrisma {
  async buscarPorParticipanteEvento(pid, eid) {
    return await prisma.inscricao.findUnique({
      where: {
        participanteId_eventoId: {
          participanteId: Number(pid),
          eventoId: Number(eid),
        },
      },
    });
  }

  async contarPorEvento(eid) {
    return await prisma.inscricao.count({
      where: { eventoId: Number(eid) },
    });
  }

  async listarPorEvento(eid) {
    return await prisma.inscricao.findMany({
      where: { eventoId: Number(eid) },
      include: {
        participante: true,
      },
    });
  }

  async criar({ participanteId, eventoId }) {
    return await prisma.inscricao.create({
      data: {
        participanteId: Number(participanteId),
        eventoId: Number(eventoId),
      },
    });
  }
}
