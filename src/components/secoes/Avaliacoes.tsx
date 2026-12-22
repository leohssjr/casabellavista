import { avaliacoes } from '@/content/avaliacoes'
import { links } from '@/content/links'

export function Avaliacoes() {
  return (
    <section className="border-t border-tinta/15">
      <div className="caixa respiro">
        <h2 className="titulo max-w-3xl">
          Nota {avaliacoes.nota} no Airbnb, com {avaliacoes.total} avaliações
        </h2>
        <p className="texto mt-6">O anúncio tem o selo Preferido dos hóspedes.</p>
        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-[var(--vao)]">
          {avaliacoes.trechos.map((a) => (
            <figure key={a.autor} className="flex flex-col justify-between gap-6 border-t border-tinta/30 pt-6 md:pr-8">
              <blockquote className="font-serif text-2xl leading-snug font-light">“{a.texto}”</blockquote>
              <figcaption className="text-sm font-light">
                {a.autor}, {a.quando}
              </figcaption>
            </figure>
          ))}
        </div>
        <a href={links.airbnbAvaliacoes} target="_blank" rel="noopener noreferrer" className="mt-12 inline-block underline underline-offset-8">
          Ler todas no Airbnb
        </a>
      </div>
    </section>
  )
}
