import { Moldura } from '../ui/LinhaJustificada'

export function Praias() {
  return (
    <section id="praias" className="caixa pb-[var(--secao)]">
      <Moldura id="costa-aerea" sizes="(min-width: 1360px) 1360px, 100vw" />
      <div className="grade12 mt-12">
        <h2 className="titulo lg:col-span-6">São José e Prainha, por dentro do condomínio</h2>
        <p className="texto lg:col-span-5 lg:col-start-8">
          O condomínio tem acesso privativo às duas praias. Elas são públicas, como as demais do litoral, e quem se
          hospeda na casa chega até elas por dentro do condomínio.
        </p>
      </div>
    </section>
  )
}
