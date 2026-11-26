export const CONTATO = {
  professor: 'Roger',
  telefone: '+55 71 9192-9405',
  whatsapp: 'https://wa.me/557191929405?text=' +
    encodeURIComponent('Olá, professor Roger! Quero agendar uma aula experimental no CT Raiz Jiu-Jitsu Point 🥋'),
  instagram: 'https://www.instagram.com/ctraizjiujitsu_point/',
  instagramUser: '@ctraizjiujitsu_point',
  endereco: 'Rua Beira Rio, Verde Horizonte, Camaçari - BA',
}

const q = encodeURIComponent('Rua Beira Rio, Verde Horizonte, Camaçari - BA')
export const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${q}`
export const MAPS_EMBED = `https://maps.google.com/maps?q=${q}&z=16&output=embed`

export const DIAS = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta']

// Grade de horários: cada linha = horário, cada coluna = dia (null = sem aula)
export const GRADE = [
  { hora: '09:00', aulas: [null, 'Kids', null, 'Kids', null] },
  { hora: '10:10', aulas: [null, 'Adulto', null, 'Adulto', null] },
  { hora: '15:00', aulas: ['Kids', 'Kids', 'Kids', 'Kids', null] },
  { hora: '17:30', aulas: [null, 'Kids', null, 'Kids', null] },
  { hora: '18:00', aulas: ['Kids', null, 'Kids', null, null] },
  { hora: '18:30', aulas: [null, 'Infantojuvenil', null, 'Infantojuvenil', null] },
  { hora: '19:00', aulas: ['Iniciante', null, 'Iniciante', null, null] },
  { hora: '19:30', aulas: [null, 'Adulto', null, 'Adulto', null] },
]

export const TURMAS = {
  Kids: { cor: 'kids', emoji: '🧒', desc: 'Coordenação, disciplina e muita diversão.' },
  Infantojuvenil: { cor: 'juvenil', emoji: '🧑', desc: 'Técnica, foco e autoconfiança na adolescência.' },
  Iniciante: { cor: 'iniciante', emoji: '🌱', desc: 'Nunca treinou? Começa aqui, do zero.' },
  Adulto: { cor: 'adulto', emoji: '🥋', desc: 'Treino técnico, condicionamento e rola.' },
}
