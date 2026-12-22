import { Ornamento } from '../ui/Titulo'
import { Moldura } from '../ui/LinhaJustificada'

export function Manifesto() {
  return (
    <section className="caixa respiro">
      <div className="grade12 lg:items-end">
        <div className="lg:col-span-5">
          <Moldura id="porta-para-o-mar" sizes="(min-width: 1024px) 40vw, 100vw" />
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <h2 className="titulo">A mata em volta, o mar à frente.</h2>
          <Ornamento className="mt-6" />
          <p className="texto mt-8">
            A Casa Bella Vista fica no alto, dentro do Condomínio Villa da Fonte, nos Villas de São José. Do hall de
            entrada já se vê o oceano, emoldurado pela porta de madeira.
          </p>
          <p className="texto mt-5">
            Inaugurada no verão de 2024, ela recebe famílias e grupos de até 16 pessoas que querem a casa inteira, com
            gente cuidando dela todos os dias.
          </p>
        </div>
      </div>
    </section>
  )
}
