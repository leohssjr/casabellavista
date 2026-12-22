import { servicos } from '@/content/servicos'
import { LinhaJustificada } from '../ui/LinhaJustificada'

export function Servicos() {
  return (
    <section id="servicos" className="bg-areia/45">
      <div className="caixa respiro">
        <div className="mb-12 max-w-2xl">
          <h2 className="titulo">Gente cuidando da casa e da mesa</h2>
          <p className="texto mt-6">
            A cozinha é completa, com máquina de gelo, cervejeira, frigobar, lava-louças e cafeteira Nespresso. Do lado
            de fora ficam a churrasqueira e a área de refeições.
          </p>
        </div>
        <div className="linhas">
          <LinhaJustificada fotos={['mesa-e-cozinha']} />
          <LinhaJustificada fotos={['espaco-gourmet', 'bancada-com-frutas']} />
        </div>
        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-[var(--vao)]">
          {servicos.map((s) => (
            <div key={s.grupo} className="border-t border-tinta/30 pt-6 md:pr-8">
              <h3 className="text-base font-medium">{s.grupo}</h3>
              <dl className="mt-6 space-y-6">
                {s.itens.map((i) => (
                  <div key={i.nome}>
                    <dt className="font-serif text-3xl font-light">{i.nome}</dt>
                    <dd className="mt-2 font-light">{i.detalhe}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
