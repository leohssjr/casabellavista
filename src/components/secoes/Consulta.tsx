import { duvidas } from '@/content/duvidas'
import { CalendarioReserva } from '../calendario/CalendarioReserva'

export function Consulta() {
  return (
    <section id="consulta" className="bg-areia/45">
      <div className="caixa respiro">
        <div className="grade12 lg:items-start">
          <div className="lg:col-span-4">
            <h2 className="titulo">Escolha seus dias</h2>
            <p className="texto mt-6">
              Marque entrada, saída e hóspedes. O valor muda conforme o período e é informado na consulta, direto com o
              anfitrião.
            </p>
          </div>
          <div className="bg-papel p-5 sm:p-10 lg:col-span-7 lg:col-start-6">
            <CalendarioReserva />
          </div>
        </div>
        <div className="grade12 mt-[var(--secao)]">
          <h3 className="font-serif text-3xl font-light lg:col-span-4">Antes de reservar</h3>
          <div className="lg:col-span-7 lg:col-start-6">
            {duvidas.map((d) => (
              <details key={d.pergunta} className="group border-b border-tinta/20">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                  {d.pergunta}
                  <span aria-hidden className="text-2xl font-light transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="texto pb-5">{d.resposta}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
