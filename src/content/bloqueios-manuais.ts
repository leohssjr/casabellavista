// Bloqueios extras, para casos raros (manutenção, uso próprio) que não foram bloqueados no Airbnb.
// O caminho normal é bloquear as datas no calendário do Airbnb: veja o README.
//
// Cada item bloqueia as noites de `inicio` (inclusive) até `fim` (exclusive), como no Airbnb:
// { inicio: '2027-01-10', fim: '2027-01-13', motivo: 'manutenção' } bloqueia as noites de 10, 11 e 12.
export interface BloqueioManual {
  inicio: string
  fim: string
  motivo?: string
}

export const bloqueiosManuais: BloqueioManual[] = []
