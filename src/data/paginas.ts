/**
 * Páginas de serviço e de veículos (SEO local). Todo o texto fica aqui; o layout é o
 * componente src/components/sections/PaginaConteudo.astro, reaproveitado por todas.
 * A bateria de cada carro segue a tabela de aplicação da Moura (a mesma do buscador do site).
 */

export type Bloco =
  | { t: 'p'; texto: string }
  | { t: 'h2'; texto: string }
  | { t: 'ul'; itens: string[] }
  | { t: 'ol'; itens: string[] }
  | { t: 'tabela'; colunas: string[]; linhas: string[][] };

export interface Link {
  rotulo: string;
  href: string;
}

export interface Pagina {
  tipo: 'servico' | 'veiculo' | 'indice';
  slug: string;
  caminho: string;
  title: string;
  description: string;
  h1: string;
  rotulo: string;
  lead?: string;
  blocos: Bloco[];
  faq: { p: string; r: string }[];
  /** Links internos (rótulo → caminho) */
  links: Link[];
  whatsapp: string;
  /** Nome para os dados estruturados */
  nome: string;
  /** Preço que aparece escrito no texto da página (usado só nos dados estruturados) */
  preco?: { valor: number; descricao: string };
}

const SERVICO = (slug: string) => `/${slug}/`;
const CARRO = (slug: string) => `/bateria-para/${slug}/`;

export const URL_SERVICOS = {
  domicilio: SERVICO('troca-de-bateria-a-domicilio-marilia'),
  startStop: SERVICO('bateria-start-stop-marilia'),
  moura: SERVICO('bateria-moura-marilia'),
  zetta: SERVICO('bateria-zetta-marilia'),
} as const;

const L = {
  startStop: { rotulo: 'bateria start-stop', href: URL_SERVICOS.startStop },
  moura: { rotulo: 'bateria Moura', href: URL_SERVICOS.moura },
  zetta: { rotulo: 'bateria Zetta', href: URL_SERVICOS.zetta },
  onix: { rotulo: 'bateria para Onix', href: CARRO('onix') },
  strada: { rotulo: 'bateria para Strada', href: CARRO('strada') },
  gol: { rotulo: 'bateria para Gol', href: CARRO('gol') },
  polo: { rotulo: 'bateria para Polo', href: CARRO('polo') },
  argo: { rotulo: 'bateria para Argo', href: CARRO('argo') },
  kwid: { rotulo: 'bateria para Kwid', href: CARRO('kwid') },
  toro: { rotulo: 'bateria para Toro', href: CARRO('toro') },
  corolla: { rotulo: 'bateria para Corolla', href: CARRO('corolla') },
  renegade: { rotulo: 'bateria para Renegade', href: CARRO('renegade') },
};

const FRASE_CONVERSAO = 'Entrega, teste e instalação grátis em Marília em até 50 minutos. Pague só depois da instalação.';
export { FRASE_CONVERSAO };

/* ------------------------------------------------------------------ Serviços */

export const servicos: Pagina[] = [
  {
    tipo: 'servico',
    slug: 'troca-de-bateria-a-domicilio-marilia',
    caminho: URL_SERVICOS.domicilio,
    nome: 'Troca de bateria a domicílio em Marília',
    title: 'Troca de Bateria a Domicílio em Marília em até 50 min | A Brasil Baterias',
    description:
      'Seu carro não liga? Levamos a bateria, testamos e instalamos onde você estiver em Marília, em até 50 minutos. Entrega grátis e pagamento na instalação.',
    h1: 'Troca de bateria a domicílio em Marília, em até 50 minutos',
    rotulo: 'Serviço',
    whatsapp: 'Olá, vim pela página de troca de bateria a domicílio e preciso de ajuda com a bateria do meu carro.',
    blocos: [
      {
        t: 'p',
        texto:
          'O carro não ligou em casa, no trabalho ou no estacionamento? A A Brasil Baterias leva a bateria nova até você em qualquer bairro de Marília, testa a bateria atual e faz a troca no local. O prazo é de até 50 minutos depois da confirmação pelo WhatsApp.',
      },
      {
        t: 'p',
        texto:
          'A entrega, o teste e a instalação são gratuitos. Você só paga depois que a bateria nova estiver instalada e o carro ligar.',
      },
      { t: 'h2', texto: 'Como funciona' },
      {
        t: 'ol',
        itens: [
          'Mande o modelo e o ano do carro pelo WhatsApp (14) 3433-0722, ou use o buscador do site.',
          'Confirmamos a bateria indicada, o valor e o horário.',
          'O técnico chega, testa a bateria e o sistema de carga e faz a troca.',
          'Você paga na hora, por Pix, cartão de crédito em até 5x sem juros, débito ou dinheiro.',
          'Levamos a bateria usada para descarte correto, como manda a Lei 12.305/2010.',
        ],
      },
      {
        t: 'p',
        texto:
          'Se preferir vir até a loja, a troca é feita na hora na Av. Pedro de Toledo, 1894, no Palmital. Funcionamos de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 13h.',
      },
      {
        t: 'p',
        texto:
          'Também dá para agendar. Se não for urgente, escolha o período da manhã (8h às 12h) ou da tarde (13h às 18h) e o dia que for melhor para você.',
      },
    ],
    faq: [
      {
        p: 'Quanto custa a troca a domicílio?',
        r: 'A entrega e a instalação são grátis em Marília. Você paga só a bateria, com preço à base de troca.',
      },
      {
        p: 'E se o problema não for a bateria?',
        r: 'O técnico testa a bateria antes da troca. Se o defeito estiver em outra parte do carro, ele avisa antes de qualquer serviço, e pode haver cobrança pelo atendimento.',
      },
      {
        p: 'Vocês atendem fora de Marília?',
        r: 'Consulte pelo WhatsApp: o prazo de 50 minutos vale para a cidade.',
      },
      {
        p: 'Preciso entregar a bateria velha?',
        r: 'Sim. O preço já considera a troca, e a devolução da bateria usada é obrigatória por lei. Sem a usada pode haver acréscimo no valor.',
      },
    ],
    links: [L.startStop, L.moura, L.onix, L.strada, L.gol],
  },
  {
    tipo: 'servico',
    slug: 'bateria-start-stop-marilia',
    caminho: URL_SERVICOS.startStop,
    nome: 'Bateria start-stop EFB em Marília',
    title: 'Bateria Start-Stop EFB em Marília | Moura com Instalação Grátis',
    description:
      'Bateria EFB para carros com start-stop em Marília: Moura 50, 60 e 72 Ah com instalação grátis em até 50 minutos. Veja qual serve no seu carro.',
    h1: 'Bateria start-stop em Marília: a EFB certa para o seu carro',
    rotulo: 'Serviço',
    whatsapp: 'Olá, vim pela página de bateria start-stop e gostaria de confirmar a bateria EFB do meu carro.',
    blocos: [
      {
        t: 'p',
        texto:
          'Carro com start-stop desliga o motor no semáforo e religa quando você tira o pé do freio. Por isso ele precisa de uma bateria EFB, feita para muitas partidas por dia. Uma bateria comum até funciona no começo, mas dura bem menos e pode fazer o sistema start-stop parar de funcionar.',
      },
      {
        t: 'p',
        texto:
          'Na A Brasil Baterias você encontra a linha Moura EFB, indicada pela engenharia Moura para cada modelo:',
      },
      {
        t: 'tabela',
        colunas: ['Bateria', 'Onde costuma ir', 'Preço à base de troca'],
        linhas: [
          ['Moura EFB 50 Ah (MF50ED)', 'Polo, Nivus e T-Cross 1.0 com start-stop', 'Chame no WhatsApp'],
          [
            'Moura EFB 60 Ah (MF60AD)',
            'Argo, Strada 1.0 e 1.3 (2020 em diante), Mobi (2021 a 2024), Kwid (2023 em diante), T-Cross 1.4',
            'Chame no WhatsApp',
          ],
          ['Moura EFB 72 Ah (MF72LD)', 'Toro flex, Renegade, Compass e Creta 2.0 com start-stop', 'R$ 900,00'],
        ],
      },
      {
        t: 'p',
        texto:
          'A tabela é um resumo: a bateria certa depende do motor e do ano. Informe o carro no buscador do site ou mande pelo WhatsApp que confirmamos o modelo antes de sair para a entrega.',
      },
      { t: 'h2', texto: 'Como saber se o seu carro tem start-stop' },
      {
        t: 'ul',
        itens: [
          'Há um botão com um "A" dentro de uma seta circular no painel ou no console',
          'O motor desliga sozinho quando o carro para com o pé no freio',
          'O manual ou a etiqueta da bateria original traz "EFB" ou "AGM"',
        ],
      },
      { t: 'h2', texto: 'Sinais de que a bateria start-stop está no fim' },
      {
        t: 'ul',
        itens: [
          'O start-stop para de desligar o motor, mesmo com o sistema ligado',
          'Aparece um aviso de bateria ou de start-stop indisponível no painel',
          'A partida fica mais lenta nas manhãs frias',
        ],
      },
    ],
    faq: [
      {
        p: 'Posso colocar uma bateria comum no lugar da EFB?',
        r: 'Não é recomendado: ela se desgasta rápido com as religadas e o start-stop pode deixar de funcionar.',
      },
      {
        p: 'Quanto tempo dura uma bateria EFB?',
        r: 'Depende do uso. A garantia da Moura EFB é de 24 meses, conforme o modelo.',
      },
      {
        p: 'A instalação é diferente?',
        r: 'O técnico confere o modelo e faz a troca no local, como em uma bateria comum. Entrega e instalação continuam grátis em Marília.',
      },
    ],
    links: [L.argo, L.toro, L.renegade, L.polo, L.moura],
  },
  {
    tipo: 'servico',
    slug: 'bateria-moura-marilia',
    caminho: URL_SERVICOS.moura,
    nome: 'Bateria Moura em Marília',
    title: 'Bateria Moura em Marília | Revenda desde 1980 com Instalação Grátis',
    description:
      'Baterias Moura para carro, caminhonete e caminhão em Marília, com 24 meses de garantia conforme o modelo. Entrega e instalação grátis em até 50 minutos.',
    h1: 'Bateria Moura em Marília, com entrega e instalação grátis',
    rotulo: 'Marca',
    whatsapp: 'Olá, vim pela página da bateria Moura e gostaria de ajuda para escolher o modelo certo.',
    blocos: [
      {
        t: 'p',
        texto:
          'A A Brasil Baterias vende Moura em Marília desde 1980. Trabalhamos com a linha completa: baterias convencionais, EFB para start-stop e modelos para caminhonete, caminhão e máquina.',
      },
      {
        t: 'tabela',
        colunas: ['Bateria', 'Garantia', 'Preço à base de troca'],
        linhas: [
          ['Moura 60 Ah', '24 meses', 'R$ 450,00'],
          ['Moura 72 Ah EFB Start-Stop', '24 meses', 'R$ 900,00'],
          ['Demais modelos (40 a 180 Ah)', 'Conforme o modelo', 'Consulte pelo WhatsApp'],
        ],
      },
      {
        t: 'p',
        texto:
          'A indicação de cada carro segue a tabela de aplicação da Moura. É a mesma usada no buscador do site, então você vê o modelo certo antes de pedir.',
      },
      { t: 'h2', texto: 'Por que comprar a Moura aqui' },
      {
        t: 'ul',
        itens: [
          'Revenda em Marília há 46 anos, no mesmo endereço',
          'Teste da bateria e do sistema de carga antes da troca',
          'Garantia atendida na própria loja, na Av. Pedro de Toledo, 1894',
          'Pagamento só depois da instalação, em até 5x sem juros no cartão',
        ],
      },
    ],
    faq: [
      {
        p: 'Qual a garantia da bateria Moura?',
        r: 'Até 24 meses, conforme o modelo. A garantia é acionada na loja.',
      },
      {
        p: 'A Moura vale a diferença de preço para a Zetta?',
        r: 'Para quem vai ficar com o carro por mais tempo, sim: a garantia é 6 meses maior. Para um carro que vai ser vendido logo, a Zetta resolve.',
      },
      {
        p: 'Vocês têm Moura para caminhão?',
        r: 'Sim. Informe o modelo pelo WhatsApp que confirmamos a bateria e o prazo.',
      },
    ],
    links: [L.zetta, L.startStop, L.onix, L.corolla],
  },
  {
    tipo: 'servico',
    slug: 'bateria-zetta-marilia',
    caminho: URL_SERVICOS.zetta,
    nome: 'Bateria Zetta em Marília',
    title: 'Bateria Zetta em Marília a partir de R$ 370 | A Brasil Baterias',
    description:
      'Bateria Zetta 60 Ah por R$ 370 à base de troca, com 18 meses de garantia. Fabricação Moura, entrega e instalação grátis em Marília em até 50 minutos.',
    h1: 'Bateria Zetta em Marília: preço baixo com fabricação Moura',
    rotulo: 'Marca',
    whatsapp: 'Olá, vim pela página da bateria Zetta e tenho interesse na Zetta 60 Ah.',
    blocos: [
      {
        t: 'p',
        texto:
          'A Zetta é fabricada pela Moura e custa menos que a linha principal. É a escolha de quem quer gastar menos sem comprar uma bateria de procedência duvidosa.',
      },
      {
        t: 'tabela',
        colunas: ['Bateria', 'Garantia', 'Preço à base de troca'],
        linhas: [
          ['Zetta 60 Ah', '18 meses', 'R$ 370,00'],
        ],
      },
      {
        t: 'p',
        texto:
          'A Zetta 60 Ah serve em boa parte dos carros populares, como Gol, Strada até 2019, Kwid até 2022 e Corolla. O buscador do site mostra quando ela é uma opção para o seu carro.',
      },
      { t: 'h2', texto: 'Quando vale escolher a Zetta' },
      {
        t: 'ul',
        itens: [
          'Carro sem start-stop, de uso diário na cidade',
          'Carro que vai ser vendido nos próximos meses',
          'Quando o orçamento está apertado e a bateria parou de vez',
        ],
      },
      { t: 'h2', texto: 'Quando é melhor a Moura' },
      {
        t: 'ul',
        itens: [
          'Carros com start-stop: precisam de bateria EFB, que a Zetta não substitui',
          'Carros que ficam muito tempo parados ou têm muitos acessórios elétricos',
        ],
      },
    ],
    faq: [
      { p: 'A Zetta é boa?', r: 'É fabricada pela Moura, com 18 meses de garantia no modelo de 60 Ah.' },
      {
        p: 'Qual a diferença para a Moura?',
        r: 'O preço e a garantia: a Zetta 60 Ah sai por R$ 370, e a Moura 60 Ah por R$ 450, com 24 meses.',
      },
      {
        p: 'A instalação também é grátis?',
        r: 'Sim, entrega, teste e instalação são grátis em Marília para qualquer marca.',
      },
    ],
    links: [L.moura, L.gol, L.strada, L.kwid],
  },
];

/* ------------------------------------------------------------------ Veículos */

interface DadosVeiculo {
  slug: string;
  nome: string;
  title: string;
  description: string;
  h1: string;
  tabela: string[][];
  texto: string;
  faq: { p: string; r: string }[];
  preco?: { valor: number; descricao: string };
  /** Como achar o carro no catálogo do buscador (marca e modelo, em regex) */
  casar: { marca: string; modelo: string };
}

const COLUNAS = ['Versão', 'Anos', 'Bateria indicada'];

const dados: DadosVeiculo[] = [
  {
    slug: 'onix',
    nome: 'Chevrolet Onix',
    title: 'Bateria para Onix em Marília | Modelo Certo por Ano e Câmbio',
    description:
      'Qual bateria vai no Onix? Veja o modelo Moura certo para manual e automático, de 2012 a 2026, com instalação grátis em Marília em até 50 minutos.',
    h1: 'Bateria para Onix em Marília',
    casar: { marca: '^CHEVROLET$', modelo: '^ONIX\\b' },
    tabela: [
      ['Manual (todos)', '2012 a 2026', 'Moura 50 Ah (M50ED)'],
      ['Automático', '2014 a 2019', 'Moura 50 Ah (M50ED)'],
      ['Automático', '2020 a 2024', 'Moura 75 Ah (M75LD)'],
      ['Automático', '2025 e 2026', 'Moura 60 Ah (M60AD)'],
    ],
    texto:
      'Atenção no Onix automático 2020 a 2024. Ele usa uma bateria bem maior que a do manual, de 75 Ah. Colocar a de 50 Ah, que serve no manual, encurta a vida útil e pode causar falha na partida. Por isso o câmbio é a primeira coisa que perguntamos.',
    faq: [
      {
        p: 'Quanto custa a bateria do Onix?',
        r: 'Depende da versão. Mande ano e câmbio pelo WhatsApp que passamos o valor à base de troca.',
      },
      {
        p: 'Onix com central multimídia e alarme gasta mais bateria?',
        r: 'Sim, principalmente se o carro fica dias parado. Nesses casos vale testar a bateria a cada revisão.',
      },
    ],
  },
  {
    slug: 'strada',
    nome: 'Fiat Strada',
    title: 'Bateria para Strada em Marília | Antiga e Nova Strada',
    description:
      'Bateria para Fiat Strada até 2019 e para a nova Strada 1.0, 1.3 e 1.4. Moura e Zetta com instalação grátis em Marília em até 50 minutos.',
    h1: 'Bateria para Fiat Strada em Marília',
    casar: { marca: '^FIAT$', modelo: '^STRADA\\b' },
    preco: { valor: 370, descricao: 'Zetta 60 Ah (Z60D), à base de troca' },
    tabela: [
      ['Todas', '1998 a 2019', 'Moura 50 Ah (M50ED) ou Zetta 60 Ah (Z60D)'],
      ['1.0 e 1.3 flex', '2020 a 2025', 'Moura EFB 60 Ah (MF60AD)'],
      ['1.4 flex', '2020 a 2025', 'Moura 50 Ah (M50ED)'],
      ['Todas', '2026', 'Moura EFB 60 Ah (MF60AD)'],
    ],
    texto:
      'A nova Strada 1.0 e 1.3 usa bateria EFB. É o tipo de bateria feita para start-stop, e não pode ser trocada por uma comum. A Strada 1.4 da mesma geração usa bateria convencional. Na Strada antiga, até 2019, a Zetta 60 Ah é a opção mais em conta.',
    faq: [
      {
        p: 'Strada de trabalho, com muita partida no dia, precisa de bateria especial?',
        r: 'Para as versões até 2019, a Moura 50 Ah aguenta bem. Se o carro faz muitas paradas curtas, prefira a Moura à Zetta.',
      },
      {
        p: 'Quanto custa a bateria da Strada antiga?',
        r: 'A Zetta 60 Ah sai por R$ 370 à base de troca, com 18 meses de garantia.',
      },
    ],
  },
  {
    slug: 'gol',
    nome: 'Volkswagen Gol',
    title: 'Bateria para Gol em Marília a partir de R$ 370 | Moura e Zetta',
    description:
      'Bateria para VW Gol de 1980 a 2022: Moura ou Zetta 60 Ah a partir de R$ 370 à base de troca. Entrega e instalação grátis em Marília.',
    h1: 'Bateria para Gol em Marília',
    casar: { marca: 'VOLKSWAGEN', modelo: '^GOL\\b' },
    preco: { valor: 370, descricao: 'Zetta 60 Ah (Z60D), à base de troca' },
    tabela: [
      ['Todas', '1980 a 2015', 'Moura 60 Ah (M60GD) ou Zetta 60 Ah (Z60D)'],
      ['Todas', '2016 a 2022', 'Moura 50 Ah (M50ED) ou Zetta 60 Ah (Z60D)'],
    ],
    texto:
      'O Gol aceita Zetta em todas as gerações. É um dos carros em que dá para escolher pelo preço: a Zetta 60 Ah custa R$ 370, e a Moura, que tem garantia maior, sai um pouco mais cara. Para Gol com mais de 10 anos e uso diário na cidade, a Zetta costuma ser a escolha mais econômica.',
    faq: [
      {
        p: 'Gol G5 ou G6 usa qual bateria?',
        r: 'Gol até 2015 usa a Moura 60 Ah (M60GD) ou a Zetta 60 Ah. De 2016 em diante, Moura 50 Ah (M50ED) ou Zetta 60 Ah.',
      },
      {
        p: 'Gol com som automotivo precisa de bateria maior?',
        r: 'Pode precisar. Conte o que tem instalado pelo WhatsApp que indicamos a capacidade.',
      },
    ],
  },
  {
    slug: 'polo',
    nome: 'Volkswagen Polo',
    title: 'Bateria para Polo em Marília | Com e sem Start-Stop, e GTS',
    description:
      'Bateria para VW Polo com e sem start-stop, GTS e Polo antigo. Moura EFB e convencional com instalação grátis em Marília em até 50 minutos.',
    h1: 'Bateria para Polo em Marília',
    casar: { marca: 'VOLKSWAGEN', modelo: '^POLO\\b' },
    tabela: [
      ['Todas', '1997 a 2015', 'Moura 60 Ah (M60GD)'],
      ['Sem start-stop (exceto GTS)', '2017 a 2026', 'Moura 50 Ah (M50ED)'],
      ['Com start-stop (exceto GTS)', '2017 a 2026', 'Moura EFB 50 Ah (MF50ED)'],
      ['GTS', '2020 a 2025', 'Moura EFB 60 Ah (MF60AD)'],
    ],
    texto:
      'No Polo novo, a bateria muda conforme o start-stop. Duas unidades do mesmo ano podem usar baterias diferentes: com start-stop, a EFB 50 Ah; sem start-stop, a convencional de 50 Ah. O GTS tem bateria própria, a EFB de 60 Ah. Veja se há o botão "A" no console antes de pedir.',
    faq: [
      {
        p: 'Posso pôr bateria comum no Polo com start-stop?',
        r: 'Não é recomendado: ela se desgasta rápido e o start-stop pode parar de funcionar.',
      },
      {
        p: 'O Polo até 2015 usa a mesma bateria do novo?',
        r: 'Não. Ele usa a Moura 60 Ah (M60GD), maior que a do Polo atual sem start-stop.',
      },
    ],
  },
  {
    slug: 'argo',
    nome: 'Fiat Argo',
    title: 'Bateria para Argo em Marília | Com e sem Start-Stop',
    description:
      'Bateria para Fiat Argo de 2017 a 2026: Moura EFB para start-stop e Moura convencional. Instalação grátis em Marília em até 50 minutos.',
    h1: 'Bateria para Fiat Argo em Marília',
    casar: { marca: '^FIAT$', modelo: '^ARGO\\b' },
    tabela: [
      ['Com start-stop', '2017 a 2026', 'Moura EFB 60 Ah (MF60AD)'],
      ['Sem start-stop', '2017 a 2019', 'Moura 60 Ah (M60AD)'],
      ['Sem start-stop', '2020 a 2026', 'Moura 50 Ah (M50ED)'],
    ],
    texto:
      'No Argo sem start-stop, o ano faz diferença. Até 2019 ele usa bateria de 60 Ah. De 2020 em diante, a de 50 Ah. Já o Argo com start-stop usa a EFB de 60 Ah em qualquer ano.',
    faq: [
      {
        p: 'Como sei se meu Argo tem start-stop?',
        r: 'Procure o botão com a letra "A" e a seta circular perto do câmbio, ou veja se o motor desliga sozinho no semáforo.',
      },
      {
        p: 'A bateria do Argo tem garantia?',
        r: 'As baterias Moura têm até 24 meses de garantia, conforme o modelo, atendida na própria loja.',
      },
    ],
  },
  {
    slug: 'kwid',
    nome: 'Renault Kwid',
    title: 'Bateria para Kwid em Marília | Kwid até 2022 e Kwid 2023+',
    description:
      'Bateria para Renault Kwid: Moura ou Zetta até 2022 e Moura EFB a partir de 2023. Instalação grátis em Marília em até 50 minutos.',
    h1: 'Bateria para Renault Kwid em Marília',
    casar: { marca: '^RENAULT$', modelo: '^KWID\\b' },
    preco: { valor: 370, descricao: 'Zetta 60 Ah (Z60D), à base de troca, para o Kwid até 2022' },
    tabela: [
      ['Todas', '2017 a 2022', 'Moura 50 Ah (M50ED) ou Zetta 60 Ah (Z60D)'],
      ['Todas', '2023 a 2026', 'Moura EFB 60 Ah (MF60AD)'],
    ],
    texto:
      'O Kwid mudou de bateria em 2023. Até 2022 ele aceita bateria convencional, inclusive a Zetta, que é a opção mais barata. A partir de 2023, a indicação da Moura passa a ser a EFB de 60 Ah. Na hora de pedir, informe o ano do carro, não só o modelo.',
    faq: [
      {
        p: 'Qual a bateria mais barata para o Kwid?',
        r: 'Para o Kwid até 2022, a Zetta 60 Ah, por R$ 370 à base de troca.',
      },
      {
        p: 'Kwid parado muito tempo descarrega a bateria?',
        r: 'Sim, como qualquer carro. Se ele fica mais de 2 semanas sem rodar, vale ligar o motor uma vez por semana.',
      },
    ],
  },
  {
    slug: 'mobi',
    nome: 'Fiat Mobi',
    title: 'Bateria para Fiat Mobi em Marília | 2016 a 2024',
    description:
      'Bateria para Fiat Mobi: Moura 60 Ah até 2020 e Moura EFB 60 Ah de 2021 a 2024. Entrega, teste e instalação grátis em Marília.',
    h1: 'Bateria para Fiat Mobi em Marília',
    casar: { marca: '^FIAT$', modelo: '^MOBI\\b' },
    preco: { valor: 450, descricao: 'Moura 60 Ah (M60AD), à base de troca, para o Mobi até 2020' },
    tabela: [
      ['Todas', '2016 a 2020', 'Moura 60 Ah (M60AD)'],
      ['Todas', '2021 a 2024', 'Moura EFB 60 Ah (MF60AD)'],
    ],
    texto:
      'No Mobi, as duas baterias têm 60 Ah, mas não são iguais. O Mobi até 2020 usa a Moura 60 Ah convencional, que sai por R$ 450 à base de troca. De 2021 a 2024, a indicação é a EFB, mais resistente a partidas repetidas.',
    faq: [
      {
        p: 'Quanto custa a bateria do Mobi?',
        r: 'Para o Mobi até 2020, R$ 450 à base de troca. Para 2021 em diante, consulte o valor da EFB pelo WhatsApp.',
      },
      {
        p: 'Mobi de aplicativo gasta bateria mais rápido?',
        r: 'O uso intenso, com muitas partidas por dia, desgasta mais. Vale testar a bateria com frequência; o teste é grátis na loja.',
      },
    ],
  },
  {
    slug: 'toro',
    nome: 'Fiat Toro',
    title: 'Bateria para Fiat Toro em Marília | Flex e Diesel',
    description:
      'Bateria para Fiat Toro flex e diesel: Moura EFB 72 Ah e Moura 75 Ah, com instalação grátis em Marília em até 50 minutos.',
    h1: 'Bateria para Fiat Toro em Marília',
    casar: { marca: '^FIAT$', modelo: '^TORO\\b' },
    preco: { valor: 900, descricao: 'Moura EFB 72 Ah (MF72LD), à base de troca' },
    tabela: [
      ['Flex', '2015 a 2022', 'Moura EFB 72 Ah (MF72LD)'],
      ['Diesel', '2015 a 2022', 'Moura 75 Ah (M75LD)'],
      ['Todas', '2023 a 2026', 'Moura EFB 72 Ah (MF72LD)'],
    ],
    texto:
      'Na Toro, o combustível decide a bateria até 2022. A flex usa a EFB de 72 Ah, e a diesel, a convencional de 75 Ah. Da linha 2023 em diante, todas usam a EFB de 72 Ah, que sai por R$ 900 à base de troca, com 24 meses de garantia.',
    faq: [
      {
        p: 'Quanto custa a bateria da Toro?',
        r: 'A Moura EFB 72 Ah custa R$ 900 à base de troca. Para a Toro diesel até 2022, consulte o valor da 75 Ah pelo WhatsApp.',
      },
      {
        p: 'Posso usar a bateria da diesel na Toro flex?',
        r: 'Não é o indicado: a flex até 2022 usa a EFB de 72 Ah, e a diesel, a convencional de 75 Ah.',
      },
    ],
  },
  {
    slug: 'corolla',
    nome: 'Toyota Corolla',
    title: 'Bateria para Corolla em Marília | Corolla e Corolla Cross',
    description:
      'Bateria para Toyota Corolla de 1998 a 2025 e Corolla Cross: Moura e Zetta com instalação grátis em Marília em até 50 minutos.',
    h1: 'Bateria para Toyota Corolla em Marília',
    casar: { marca: '^TOYOTA$', modelo: '^COROLLA\\b' },
    tabela: [
      ['XEi', '1998 e 1999', 'Moura 60 Ah (M60AD)'],
      ['XEi', '2000 a 2002', 'Moura 50 Ah (M50JD)'],
      ['Todas', '2003 a 2012', 'Moura 60 Ah (M60AD)'],
      ['2.0 (exceto XEi)', '2013 a 2020', 'Moura 60 Ah (M60AD)'],
      ['Demais versões, incluindo XEi 1.8 e 2.0', '2013 a 2025', 'Moura 50 Ah (M50ED) ou Zetta 60 Ah (Z60D)'],
      ['Corolla Cross', '2021 a 2026', 'Moura 50 Ah (M50ED)'],
    ],
    texto:
      'O Corolla tem muitas variações de bateria. Ano, motor e versão mudam a indicação: o 2.0 de 2013 a 2020 usa uma bateria diferente da do XEi do mesmo período. Confira a versão no documento do carro antes de pedir, ou mande a foto pelo WhatsApp.',
    faq: [
      {
        p: 'Corolla híbrido usa a mesma bateria?',
        r: 'O híbrido tem sistema elétrico próprio. Consulte pelo WhatsApp antes de pedir.',
      },
      {
        p: 'Corolla Cross usa a mesma bateria do sedã?',
        r: 'A indicação é a Moura 50 Ah (M50ED), a mesma da maioria dos sedãs de 2013 a 2025.',
      },
    ],
  },
  {
    slug: 'renegade',
    nome: 'Jeep Renegade',
    title: 'Bateria para Jeep Renegade em Marília | Start-Stop EFB 72 Ah',
    description:
      'Bateria para Jeep Renegade com e sem start-stop: Moura EFB 72 Ah por R$ 900 e Moura 75 Ah. Instalação grátis em Marília em até 50 minutos.',
    h1: 'Bateria para Jeep Renegade em Marília',
    casar: { marca: '^JEEP$', modelo: '^RENEGADE\\b' },
    preco: { valor: 900, descricao: 'Moura EFB 72 Ah (MF72LD), à base de troca' },
    tabela: [
      ['Com start-stop', '2015 a 2026', 'Moura EFB 72 Ah (MF72LD)'],
      ['Sem start-stop', '2016 a 2021', 'Moura 75 Ah (M75LD)'],
    ],
    texto:
      'O Renegade com start-stop usa a EFB de 72 Ah. É uma bateria mais cara que a de carro popular, R$ 900 à base de troca, porque aguenta as religadas constantes do sistema. Os Renegade sem start-stop, de 2016 a 2021, usam a Moura 75 Ah convencional.',
    faq: [
      {
        p: 'O aviso de start-stop indisponível no Renegade é bateria?',
        r: 'Muitas vezes é o primeiro sinal de bateria fraca. O teste na loja é grátis e mostra se é hora de trocar.',
      },
      {
        p: 'Serve bateria comum no Renegade com start-stop?',
        r: 'Não é recomendado: dura menos e o sistema pode parar de funcionar.',
      },
    ],
  },
  {
    slug: 'hb20',
    nome: 'Hyundai HB20',
    title: 'Bateria para HB20 em Marília | HB20 e HB20S, 1.0 e 1.6',
    description:
      'Bateria para Hyundai HB20 e HB20S de 2012 a 2026: Moura 50 e 60 Ah conforme o motor e o ano. Instalação grátis em Marília em até 50 minutos.',
    h1: 'Bateria para Hyundai HB20 em Marília',
    casar: { marca: '^HYUNDAI$', modelo: '^HB20' },
    tabela: [
      ['HB20 e HB20S 1.0', '2012 a 2019', 'Moura 50 Ah (M50ED)'],
      ['HB20 e HB20S 1.0 (exceto edição Copa do Mundo Qatar e 1.0 Turbo)', '2020 a 2026', 'Moura 60 Ah (M60AD)'],
      ['Edição Copa do Mundo Qatar', '2022 e 2023', 'Moura 50 Ah (M50ED)'],
      ['HB20 e HB20S 1.6', '2012 a 2015', 'Moura 60 Ah (M60GX)'],
      ['HB20 e HB20S 1.6', '2016 a 2026', 'Moura 60 Ah (M60AD)'],
    ],
    texto:
      'No HB20, o motor e o ano mudam a bateria. O 1.0 até 2019 usa a Moura 50 Ah. De 2020 em diante, a indicação passa para a de 60 Ah. A edição Copa do Mundo Qatar, de 2022 e 2023, é a exceção: volta à de 50 Ah. Já o 1.6 usa bateria de 60 Ah, mas o modelo muda a partir de 2016.',
    faq: [
      {
        p: 'Qual bateria vai no HB20 1.0?',
        r: 'Até 2019, a Moura 50 Ah (M50ED). De 2020 em diante, a Moura 60 Ah (M60AD). A edição Copa do Mundo Qatar, de 2022 e 2023, usa a de 50 Ah.',
      },
      {
        p: 'O HB20 1.0 Turbo usa a mesma bateria?',
        r: 'O 1.0 Turbo não consta na tabela de aplicação que usamos. Mande o ano pelo WhatsApp que confirmamos a bateria antes da entrega.',
      },
    ],
  },
];

/** Quais páginas de serviço combinam com cada veículo, a partir do que a tabela traz. */
function linksDoVeiculo(tabela: string[][]): Link[] {
  const texto = tabela.map((l) => l.join(' ')).join(' ');
  const links: Link[] = [L.moura];
  if (/Zetta/.test(texto)) links.push(L.zetta);
  if (/EFB/.test(texto)) links.push(L.startStop);
  return links;
}

export const veiculos: Pagina[] = dados.map((d) => ({
  tipo: 'veiculo',
  slug: d.slug,
  caminho: CARRO(d.slug),
  nome: d.nome,
  title: d.title,
  description: d.description,
  h1: d.h1,
  rotulo: 'Bateria para o seu carro',
  lead: `Veja qual bateria vai no ${d.nome}. A indicação segue a tabela de aplicação da Moura, a mesma usada no buscador do site.`,
  whatsapp: `Olá, vim pela página do ${d.nome.split(' ').slice(1).join(' ')} e gostaria de confirmar a bateria do meu carro.`,
  preco: d.preco,
  blocos: [
    { t: 'tabela', colunas: COLUNAS, linhas: d.tabela },
    { t: 'p', texto: d.texto },
  ],
  faq: d.faq,
  links: linksDoVeiculo(d.tabela),
}));

/** Como o buscador reconhece cada carro que tem página própria. */
export const casamentos = dados.map((d) => ({ slug: d.slug, nome: d.nome, ...d.casar }));

export const indice: Pagina = {
  tipo: 'indice',
  slug: 'bateria-para',
  caminho: '/bateria-para/',
  nome: 'Bateria para o seu carro em Marília',
  title: 'Bateria para Carro em Marília | Modelo Certo por Veículo | A Brasil Baterias',
  description:
    'Veja qual bateria vai no seu carro: Onix, Strada, Gol, Polo, Argo, Kwid, Mobi, Toro, Corolla, Renegade e HB20. Instalação grátis em Marília em até 50 minutos.',
  h1: 'Bateria para o seu carro em Marília',
  rotulo: 'Bateria para o seu carro',
  lead: 'Escolha o seu carro para ver a bateria indicada por ano e versão, conforme a tabela de aplicação da Moura. Não achou o seu? Use o buscador da página inicial, que tem mais de 900 veículos.',
  whatsapp: 'Olá, vim pela página de baterias por veículo e gostaria de ajuda para achar a bateria do meu carro.',
  blocos: [],
  faq: [],
  links: [],
};

export const todasAsPaginas: Pagina[] = [...servicos, indice, ...veiculos];
