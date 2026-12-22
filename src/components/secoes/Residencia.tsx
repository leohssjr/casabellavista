import { Cabecalho } from '../ui/Titulo'
import { LinhaJustificada } from '../ui/LinhaJustificada'

export function Residencia() {
  return (
    <section id="residencia" className="caixa pb-[var(--secao)]">
      <Cabecalho titulo="Um andar inteiro para ficar junto">
          Sala, cozinha, mesa de jantar e área gourmet se abrem para a piscina por portas de correr. Os quartos ficam separados da área social, então quem vai dormir cedo descansa enquanto a conversa continua.
        </Cabecalho>
      <div className="linhas">
        <LinhaJustificada fotos={['living-aberto', 'cafe-na-varanda']} />
        <LinhaJustificada fotos={['passagem-para-o-estar', 'sala-ao-entardecer']} />
        <LinhaJustificada fotos={['entrada', 'fachada-aerea']} />
      </div>
    </section>
  )
}
