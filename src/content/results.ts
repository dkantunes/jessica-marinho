/**
 * Resultados reais extraídos dos prints do painel de vendas.
 * Ao trocar os prints, atualize também os números abaixo para que correspondam às imagens.
 */

export const resultHighlights = [
  {
    value: "+398,55%",
    label: "visitantes na loja",
    detail: "23.741 visitantes",
  },
  {
    value: "+71,70%",
    label: "compradores",
    detail: "91 compradores com pedido feito",
  },
  {
    value: "+56,92%",
    label: "em vendas",
    detail: "R$ 38.518,69 em pedidos feitos",
  },
  {
    value: "+48,97%",
    label: "em vendas pagas",
    detail: "R$ 23.554,63 em pedidos pagos",
  },
];

export type ResultShot = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  /** Print estreito (vertical), exibido em coluna menor. */
  narrow?: boolean;
};

export const resultShots: ResultShot[] = [
  {
    src: "/images/resultados/painel-visao-geral.webp",
    width: 1339,
    height: 609,
    alt: "Painel de vendas com 23.741 visitantes (+398,55%), 91 compradores (+71,70%), R$ 38.518,69 em vendas (+56,92%) e R$ 23.554,63 em vendas pagas (+48,97%), comparados ao dia anterior.",
    caption:
      "Visão geral das vendas do dia até as 16h: visitantes, compradores e vendas, com o comparativo do dia anterior.",
  },
  {
    src: "/images/resultados/painel-metricas-tendencia.webp",
    width: 1361,
    height: 409,
    alt: "Métricas principais até as 11h: R$ 7.652,48 em vendas (+46,37%), 23 pedidos (+64,29%) e taxa de conversão de 0,76%, com gráfico de tendência de vendas, visitantes e cliques por produto.",
    caption:
      "Métricas principais e tendência ao longo do dia: vendas, visitantes e cliques por produto em alta.",
  },
  {
    src: "/images/resultados/painel-tempo-real.webp",
    narrow: true,
    width: 342,
    height: 429,
    alt: "Métricas em tempo real: R$ 8.172,38 em vendas no dia, 2.453 visitantes, 3.145 cliques por produto, 24 pedidos e taxa de conversão de 0,76%.",
    caption: "Métricas em tempo real: vendas do dia, visitantes, cliques, pedidos e conversão.",
  },
];
