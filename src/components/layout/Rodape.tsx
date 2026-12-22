import Link from 'next/link'
import { links, navegacao } from '@/content/links'
import { Cidade, Monograma } from '../ui/Marca'

export function Rodape() {
  const externo = { target: '_blank', rel: 'noopener noreferrer', className: 'underline-offset-8 hover:underline' }
  return (
    <footer id="rodape" className="border-t border-ouro/30 bg-noite text-papel">
      <div className="caixa grade12 py-16">
        <div className="flex flex-col items-start gap-4 lg:col-span-5">
          <Monograma className="h-24 w-auto text-ouro" titulo="Casa Bella Vista" />
          <Cidade className="h-3 w-auto text-ouro" titulo="Itacaré" />
          <p className="text-sm font-light">Casa Bella Vista, Itacaré, Bahia</p>
        </div>
        <nav aria-label="Rodapé" className="flex flex-col items-start gap-3 font-light lg:col-span-3 lg:col-start-7">
          {navegacao.map((n) => (
            <Link key={n.href} href={n.href} className="underline-offset-8 hover:underline">
              {n.rotulo}
            </Link>
          ))}
        </nav>
        <div className="flex flex-col items-start gap-3 font-light lg:col-span-3">
          <a href={links.instagramDirect} {...externo}>Contato pelo Instagram</a>
          <a href={links.instagram} {...externo}>@bellavistaitacare</a>
          <a href={links.airbnb} {...externo}>Anúncio no Airbnb</a>
        </div>
        <p className="border-t border-ouro/25 pt-6 pb-16 text-sm font-light lg:col-span-12 lg:pb-0">
          © {new Date().getFullYear()} Casa Bella Vista. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}
