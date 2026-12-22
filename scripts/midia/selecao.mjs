// Curadoria das fotos. `n` é o número do original (midia/originais/NN.jpg).
// forma: 'h' sai em 3:2 e 'v' em 2:3. Com só duas proporções, as linhas da galeria fecham sem sobras.
// foco: ponto (x%, y%) preservado no recorte. tom: 'quente' corrige fotos azuladas.

/** [id, n, categoria, forma, texto alternativo, opções] */
const lista = [
  // Arquitetura
  ['fachada-aerea', '09', 'arquitetura', 'h', 'A casa vista de cima, entre a mata, com os quartos em dois andares e a varanda da piscina'],
  ['entrada', '62', 'arquitetura', 'h', 'Entrada da Casa Bella Vista com a porta de madeira aberta e o mar ao fundo', { foco: [50, 55] }],
  ['porta-para-o-mar', '01', 'arquitetura', 'v', 'Porta de madeira entreaberta para a varanda, com o oceano no horizonte'],
  ['telhado-e-jardim', '05', 'arquitetura', 'h', 'Vista aérea do telhado, da piscina e do jardim cercado de mata'],
  ['passagem-para-o-estar', '26', 'arquitetura', 'v', 'Passagem de madeira que leva à sala de TV, com pé-direito alto'],
  // Piscina e mar
  ['piscina-mata-e-mar', '12', 'piscina-e-mar', 'h', 'Pérgola sobre o deque, piscina e mata com o mar ao fundo', { foco: [50, 50], larguraMax: 2560 }],
  ['espreguicadeira-e-oceano', '03', 'piscina-e-mar', 'v', 'Espreguiçadeira de madeira à beira da piscina, de frente para o oceano'],
  ['piscina-de-cima', '02', 'piscina-e-mar', 'v', 'Piscina em L vista de cima, com uma pessoa nadando'],
  ['borda-da-piscina', '04', 'piscina-e-mar', 'h', 'Vista de cima da borda da piscina, com espreguiçadeiras e a mata ao lado'],
  ['coco-e-chapeu', '13', 'piscina-e-mar', 'v', 'Coco verde, chapéu de palha e toalha sobre a espreguiçadeira'],
  ['sol-na-piscina', '08', 'piscina-e-mar', 'v', 'Hóspede sentada à beira da piscina de pastilhas azuis, vista de cima'],
  ['deque-e-espreguicadeiras', '11', 'piscina-e-mar', 'h', 'Deque de pedra com espreguiçadeiras, piscina e o living aberto ao lado'],
  ['piscina-no-gramado', '58', 'piscina-e-mar', 'v', 'Piscina e deque vistos de cima, sobre o gramado'],
  // Área social
  ['piscina-e-mesa-de-jantar', '07', 'area-social', 'h', 'Portas de correr abertas entre a piscina e a longa mesa de jantar de madeira'],
  ['sala-ao-entardecer', '10', 'area-social', 'h', 'Sala com janelas de canto para o mar, sofá claro e luz do fim de tarde'],
  ['living-aberto', '57', 'area-social', 'h', 'Living integrado à piscina, com sofás, mesa de jantar e pérgola'],
  ['cafe-na-varanda', '15', 'area-social', 'v', 'Hóspede tomando café na mesa redonda da varanda, cercada de verde'],
  // Gastronomia
  ['mesa-e-cozinha', '22', 'gastronomia', 'h', 'Mesa de madeira maciça com frutas, voltada para a cozinha integrada'],
  ['espaco-gourmet', '59', 'gastronomia', 'h', 'Espaço gourmet com churrasqueira e mesa redonda para refeições ao ar livre'],
  ['bancada-com-frutas', '21', 'gastronomia', 'v', 'Bancada da cozinha com cestos de frutas e armários de madeira'],
  ['cozinha', '16', 'gastronomia', 'v', 'Cozinha completa com marcenaria de madeira e geladeira de inox'],
  ['cafe-da-manha', '20', 'gastronomia', 'v', 'Cafeteira, xícaras e flores sobre a bancada'],
  // Suítes
  ['quarto-laranja', '35', 'suites', 'h', 'Quarto com cama queen, tela laranja na parede e janela para o mar'],
  ['quarto-amarelo', '39', 'suites', 'h', 'Quarto com cama queen, tela amarela e varanda de frente para o oceano'],
  ['quarto-mosaico', '52', 'suites', 'h', 'Quarto com cama queen, tela colorida e escrivaninha de madeira', { tom: 'quente' }],
  ['quarto-azul', '53', 'suites', 'h', 'Quarto com cama queen, tela azul, armário aberto e espelho', { tom: 'quente' }],
  ['quarto-verde', '40', 'suites', 'h', 'Quarto com cama queen e tela redonda verde', { foco: [50, 58], tom: 'quente' }],
  ['quarto-violeta', '23', 'suites', 'h', 'Quarto com cama queen, tela em tons de violeta e armário de madeira', { foco: [50, 58], tom: 'quente' }],
  ['quarto-amarelo-varanda', '38', 'suites', 'h', 'Cama queen voltada para a varanda e o mar'],
  ['quarto-com-tv', '29', 'suites', 'h', 'Quarto amplo com cama, TV, escrivaninha e ar-condicionado', { tom: 'quente' }],
  ['varanda-do-quarto', '56', 'suites', 'v', 'Cortina de linho e cadeira de madeira na varanda do quarto, diante do mar'],
  ['cabeceira', '25', 'suites', 'v', 'Cabeceira de palha trançada, mesa de apoio e flores', { tom: 'quente' }],
  ['chapeu-na-parede', '34', 'suites', 'v', 'Hóspede pendurando um chapéu de palha na parede do quarto'],
  ['banheiro-com-duas-cubas', '30', 'suites', 'v', 'Banheiro com duas cubas, espelho grande e bancada de madeira', { tom: 'quente' }],
  ['banheiro-iluminado', '45', 'suites', 'v', 'Banheiro com espelho iluminado e box de vidro'],
  // Bem-estar
  ['academia', '67', 'bem-estar', 'h', 'Anilhas, halteres, bolas e colchonete da academia da casa', { tom: 'quente' }],
  ['academia-aparelhos', '66', 'bem-estar', 'v', 'Banco e suporte de barra na academia da casa'],
  // Mar e natureza
  ['costa-aerea', '61', 'mar-e-natureza', 'h', 'Ondas quebrando nas pedras da costa de Itacaré, vistas do alto', { larguraMax: 2560 }],
  ['mar-da-poltrona', '14', 'mar-e-natureza', 'v', 'Poltrona de couro com o mar e o costão ao fundo'],
  ['mirante', '06', 'mar-e-natureza', 'h', 'Varanda com guarda-corpo de vidro sobre a mata, o mar e a praia', { larguraMax: 2560 }],
  ['enseada', '55', 'mar-e-natureza', 'v', 'Sol sobre a enseada vista da piscina'],
]

export const fotos = lista.map(([id, n, categoria, forma, alt, opcoes = {}]) => ({
  id,
  origem: `midia/originais/${n}.jpg`,
  categoria,
  forma,
  alt,
  foco: [50, 50],
  larguraMax: 2400,
  ...opcoes,
}))
