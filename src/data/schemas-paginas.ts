import { site } from './site';
import type { Pagina } from './paginas';

const LOJA = { '@id': `${site.url}/#loja` };

/** Service (páginas de serviço) ou Product (páginas de veículo), ligados à loja pelo @id. */
export function schemaDaPagina(p: Pagina): object[] {
  const url = `${site.url}${p.caminho}`;

  if (p.tipo === 'servico') {
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${url}#servico`,
        name: p.nome,
        description: p.description,
        url,
        serviceType: p.nome,
        provider: LOJA,
        areaServed: { '@type': 'City', name: 'Marília' },
      },
    ];
  }

  if (p.tipo === 'veiculo') {
    const produto: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      '@id': `${url}#produto`,
      name: `Bateria para ${p.nome}`,
      description: p.description,
      url,
      image: `${site.url}/imagens/moura.webp`,
      category: 'Bateria automotiva',
      // O Google aceita uma marca só por produto. A Zetta é fabricada pela Moura.
      brand: { '@type': 'Brand', name: 'Moura' },
    };
    // Preço só entra quando está escrito no texto da página
    if (p.preco) {
      produto.offers = {
        '@type': 'Offer',
        url,
        name: p.preco.descricao,
        priceCurrency: 'BRL',
        price: p.preco.valor.toFixed(2),
        availability: 'https://schema.org/InStock',
        seller: LOJA,
      };
    }
    return [produto];
  }

  return [];
}
