import { prisma } from '../config/database.js';

// REPOSITÓRIO de Evento.
// IMPORTANTE: na listagem, TRAGA JUNTO o local de cada evento (include) — a API e a
// tela precisam do nome do local. Métodos: listarTodos(), buscarPorId(id), criar(dados).
export class EventosRepositoryPrisma {
  async listarTodos() {
    return await prisma.evento.findMany({
      include: {
        local: true,
      },
    });
  }

  async buscarPorId(id) {
    return await prisma.evento.findUnique({
      where: { id: Number(id) },
      include: {
        local: true,
      },
    });
  }

  async criar(dados) {
    return await prisma.evento.create({
      data: {
        titulo: dados.titulo,
        data: dados.data,
        vagas: Number(dados.vagas),
        localId: Number(dados.localId),
      },
      include: {
        local: true,
      },
    });
  }
}
