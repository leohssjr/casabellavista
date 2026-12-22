import type { MidiaId } from '@/content/midia.gerado'
import { Moldura } from '../ui/LinhaJustificada'

const quartos: MidiaId[] = ['quarto-laranja', 'quarto-amarelo', 'quarto-mosaico', 'quarto-azul', 'quarto-verde', 'quarto-violeta']

const comuns = ['Vista para o mar', 'Cama queen', 'Ar-condicionado silencioso', 'Alexa', 'Cortinas blackout', 'Longe da área social']

export function Quartos() {
  return (
    <section id="quartos" className="caixa respiro">
      <div className="mb-12 max-w-2xl">
        <h2 className="titulo">Seis quartos para hóspedes</h2>
        <p className="texto mt-6">
          São quatro suítes e duas semissuítes, cada uma com cama queen e uma tela própria na cabeceira. Há ainda um
          sofá-cama na sala.
        </p>
      </div>
      <div className="grid gap-[var(--vao)] sm:grid-cols-2 lg:grid-cols-3" data-grade-quartos>
        {quartos.map((id) => (
          <Moldura key={id} id={id} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
        ))}
      </div>
      <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-tinta/15 pt-6 text-[0.95rem] font-light md:grid-cols-3 lg:grid-cols-6">
        {comuns.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
    </section>
  )
}
