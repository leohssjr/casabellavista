export const calendario = {
  fuso: 'America/Bahia',
  mesesAFrente: 12,
  /** O anúncio não publica estadia mínima; o Airbnb aplica a regra dele na consulta. */
  estadiaMinima: 1,
  status: {
    erro: 'Não foi possível ler o calendário agora. Escolha as datas e confirme a disponibilidade no Airbnb.',
    naoConfigurado: 'O calendário do site ainda não mostra datas ocupadas. Confirme a disponibilidade no Airbnb.',
    carregando: 'Consultando o calendário…',
  },
} as const
