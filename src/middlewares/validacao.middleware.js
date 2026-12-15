// Validação de ENTRADA (formato/obrigatoriedade). Em caso de erro, responda
// `res.status(400).json({ erros: [...] })` e NÃO chame next().

export function validarLocal(req, res, next) {
  const erros = [];
  const { nome, cidade } = req.body || {};

  if (!nome || typeof nome !== 'string' || !nome.trim()) {
    erros.push('O campo nome é obrigatório.');
  }

  if (!cidade || typeof cidade !== 'string' || !cidade.trim()) {
    erros.push('O campo cidade é obrigatório.');
  }

  if (erros.length > 0) {
    return res.status(400).json({ erros });
  }

  next();
}

export function validarEvento(req, res, next) {
  const erros = [];
  const { titulo, data, vagas, localId } = req.body || {};

  if (!titulo || typeof titulo !== 'string' || !titulo.trim()) {
    erros.push('O campo titulo é obrigatório.');
  }

  // Validação da data no formato AAAA-MM-DD
  if (!data || typeof data !== 'string' || data.trim().length !== 10) {
    erros.push('O campo data é obrigatório e deve estar no formato AAAA-MM-DD.');
  } else {
    const partes = data.trim().split('-');
    const formatoValido =
      partes.length === 3 &&
      partes[0].length === 4 &&
      partes[1].length === 2 &&
      partes[2].length === 2 &&
      !isNaN(Number(partes[0])) &&
      !isNaN(Number(partes[1])) &&
      !isNaN(Number(partes[2]));

    if (!formatoValido) {
      erros.push('A data deve estar no formato AAAA-MM-DD.');
    }
  }

  const vagasNum = Number(vagas);
  if (vagas === undefined || vagas === '' || !Number.isInteger(vagasNum) || vagasNum <= 0) {
    erros.push('O campo vagas deve ser um número inteiro maior que zero.');
  }

  const localIdNum = Number(localId);
  if (localId === undefined || localId === '' || !Number.isInteger(localIdNum) || localIdNum <= 0) {
    erros.push('O campo localId deve ser um inteiro válido.');
  }

  if (erros.length > 0) {
    return res.status(400).json({ erros });
  }

  next();
}

// ── BÔNUS ──
export function validarParticipante(req, res, next) {
  const erros = [];
  const { nome, email } = req.body || {};

  if (!nome || typeof nome !== 'string' || !nome.trim()) {
    erros.push('O campo nome é obrigatório.');
  }

  // Validação simples de e-mail sem regex
  if (!email || typeof email !== 'string' || !email.trim()) {
    erros.push('O campo email é obrigatório.');
  } else {
    const emailLimpo = email.trim();
    const partes = emailLimpo.split('@');
    const emailValido =
      partes.length === 2 &&
      partes[0].length > 0 &&
      partes[1].includes('.') &&
      !partes[1].startsWith('.') &&
      !partes[1].endsWith('.') &&
      !emailLimpo.includes(' ');

    if (!emailValido) {
      erros.push('O campo email deve ter um formato válido.');
    }
  }

  if (erros.length > 0) {
    return res.status(400).json({ erros });
  }

  next();
}

export function validarInscricao(req, res, next) {
  const erros = [];
  const { participanteId, eventoId } = req.body || {};

  const pIdNum = Number(participanteId);
  if (
    participanteId === undefined ||
    participanteId === '' ||
    !Number.isInteger(pIdNum) ||
    pIdNum <= 0
  ) {
    erros.push('O campo participanteId deve ser um inteiro válido.');
  }

  const eIdNum = Number(eventoId);
  if (eventoId === undefined || eventoId === '' || !Number.isInteger(eIdNum) || eIdNum <= 0) {
    erros.push('O campo eventoId deve ser um inteiro válido.');
  }

  if (erros.length > 0) {
    return res.status(400).json({ erros });
  }

  next();
}
