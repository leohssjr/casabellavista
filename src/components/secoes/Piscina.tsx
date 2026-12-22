import { Ornamento } from '../ui/Titulo'
import { Foto } from '../ui/Foto'
import { LinhaJustificada } from '../ui/LinhaJustificada'

export function Piscina() {
  return (
    <section id="piscina" className="bg-mar-escuro text-papel border-y border-ouro/40">
      <div className="relative h-[62svh] overflow-hidden md:h-[88svh]">
        <div className="absolute -inset-y-[8%] inset-x-0" data-parallax>
          <Foto id="mirante" sizes="(max-aspect-ratio: 3/2) 150vh, 100vw" className="object-left md:object-center" />
        </div>
      </div>
      <div className="caixa respiro">
        <div className="grade12 mb-12 lg:items-end">
          <div className="lg:col-span-6">
            <h2 className="titulo">A piscina encontra o horizonte</h2>
            <Ornamento className="mt-6" />
          </div>
          <p className="texto lg:col-span-5 lg:col-start-8">
            A piscina em L contorna o deque, com guarda-corpo de vidro para deixar o mar à vista de dentro da água. Há
            espreguiçadeiras ao sol e sofás baixos à sombra da pérgola.
          </p>
        </div>
        <div className="linhas">
          <LinhaJustificada fotos={['piscina-de-cima', 'deque-e-espreguicadeiras']} />
          <LinhaJustificada fotos={['espreguicadeira-e-oceano', 'borda-da-piscina', 'coco-e-chapeu']} />
        </div>
      </div>
    </section>
  )
}
