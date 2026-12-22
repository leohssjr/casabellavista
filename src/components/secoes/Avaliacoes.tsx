import { avaliacoes } from '@/content/avaliacoes'
import { links } from '@/content/links'
import { Cabecalho } from '../ui/Titulo'

export function Avaliacoes() {
  return (
    <section className="bg-noite text-papel">
      <div className="caixa respiro">
        <Cabecalho titulo={`Nota ${avaliacoes.nota} no Airbnb, com ${avaliacoes.total} avaliações`}>
          O anúncio tem o selo Preferido dos hóspedes.
        </Cabecalho>
        <div className="grid gap-10 md:grid-cols-3 md:gap-[var(--vao)]">
          {avaliacoes.trechos.map((a) => (
            <figure key={a.autor} className="flex flex-col items-center justify-between gap-6 border-t border-ouro/40 pt-8 text-center md:px-6">
              <blockquote className="font-serif text-2xl leading-snug">“{a.texto}”</blockquote>
              <figcaption className="text-xs tracking-[0.2em] text-ouro uppercase">
                {a.autor}, {a.quando}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-14 text-center">
          <a href={links.airbnbAvaliacoes} target="_blank" rel="noopener noreferrer" className="underline decoration-ouro underline-offset-8">
            Ler todas no Airbnb
          </a>
        </p>
      </div>
    </section>
  )
}
