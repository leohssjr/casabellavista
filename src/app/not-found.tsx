import { Botao } from '@/components/ui/Botao'

export default function NaoEncontrada() {
  return (
    <div className="caixa flex min-h-[70svh] flex-col items-start justify-center gap-8 pt-24">
      <h1 className="titulo">Esta página não existe</h1>
      <Botao href="/">Voltar para a casa</Botao>
    </div>
  )
}
