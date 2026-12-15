import { prisma } from '../config/database.js';

// BÔNUS — REPOSITÓRIO de Participante.
// Métodos: buscarPorId(id), buscarPorEmail(email), criar({ nome, email }).
export class ParticipantesRepositoryPrisma {
  async buscarPorId(id) {
    return await prisma.participante.findUnique({
      where: { id: Number(id) },
    });
  }

  async buscarPorEmail(email) {
    return await prisma.participante.findUnique({
      where: { email },
    });
  }

  async criar({ nome, email }) {
    return await prisma.participante.create({
      data: { nome, email },
    });
  }
}
