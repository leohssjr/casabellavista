import { Botao } from '../ui/Botao'
import { LinhaJustificada } from '../ui/LinhaJustificada'

export function PreviaGaleria() {
  return (
    <section className="caixa pb-[var(--secao)]">
      <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <h2 className="titulo">A casa em detalhes</h2>
        <Botao href="/galeria" variante="contorno">
          Explorar a galeria
        </Botao>
      </div>
      <div className="linhas">
        <LinhaJustificada fotos={['sol-na-piscina', 'piscina-e-mesa-de-jantar', 'varanda-do-quarto']} />
        <LinhaJustificada fotos={['telhado-e-jardim', 'chapeu-na-parede', 'quarto-amarelo-varanda']} />
      </div>
    </section>
  )
}
