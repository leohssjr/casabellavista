import { Cabecalho } from '../ui/Titulo'
import { Botao } from '../ui/Botao'
import { LinhaJustificada } from '../ui/LinhaJustificada'

export function PreviaGaleria() {
  return (
    <section className="caixa pb-[var(--secao)]">
      <Cabecalho titulo="A casa em detalhes" />
      <div className="linhas">
        <LinhaJustificada fotos={['sol-na-piscina', 'piscina-e-mesa-de-jantar', 'varanda-do-quarto']} />
        <LinhaJustificada fotos={['telhado-e-jardim', 'chapeu-na-parede', 'quarto-amarelo-varanda']} />
      </div>
      <div className="mt-12 flex justify-center">
        <Botao href="/galeria" variante="contorno">
          Explorar a galeria
        </Botao>
      </div>
    </section>
  )
}
