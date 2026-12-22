import { LinhaJustificada } from '../ui/LinhaJustificada'

export function Residencia() {
  return (
    <section id="residencia" className="caixa pb-[var(--secao)]">
      <div className="mb-12 max-w-2xl">
        <h2 className="titulo">Um andar inteiro para ficar junto</h2>
        <p className="texto mt-6">
          Sala, cozinha, mesa de jantar e área gourmet se abrem para a piscina por portas de correr. Os quartos ficam
          separados da área social, então quem vai dormir cedo descansa enquanto a conversa continua.
        </p>
      </div>
      <div className="linhas">
        <LinhaJustificada fotos={['living-aberto', 'cafe-na-varanda']} />
        <LinhaJustificada fotos={['passagem-para-o-estar', 'sala-ao-entardecer']} />
        <LinhaJustificada fotos={['entrada', 'fachada-aerea']} />
      </div>
    </section>
  )
}
