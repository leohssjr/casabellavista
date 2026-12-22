import { LinhaJustificada } from '../ui/LinhaJustificada'

export function BemEstar() {
  return (
    <section className="caixa respiro">
      <div className="mb-12 max-w-2xl">
        <h2 className="titulo">Treino e ioga sem sair de casa</h2>
        <p className="texto mt-6">
          Academia privativa com pesos livres, banco, barra e tapetes de ioga. Quem prefere caminhar chega à praia em
          pouco tempo.
        </p>
      </div>
      <div className="linhas">
        <LinhaJustificada fotos={['academia', 'mar-da-poltrona']} />
      </div>
    </section>
  )
}
