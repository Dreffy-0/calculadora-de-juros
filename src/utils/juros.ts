export type OpcaoAmizade = {
  id: string;
  titulo: string;
  taxaPercentual: number;
  personalizado?: boolean;
};

export type ResultadoCalculo = {
  valorOriginal: number;
  valorJuros: number;
  valorFinal: number;
  taxaPercentual: number;
  arredondado: boolean;
};

export const OPCOES_JUROS: OpcaoAmizade[] = [
  {
    id: 'melhor-amigo',
    titulo: 'Melhor amigo (Sem juros para os brothers)',
    taxaPercentual: 0,
  },
  {
    id: 'amigo',
    titulo: 'Amigo (5%)',
    taxaPercentual: 5,
  },
  {
    id: 'colega',
    titulo: 'Colega (10%)',
    taxaPercentual: 10,
  },
  {
    id: 'desconhecido',
    titulo: 'Desconhecido (25%)',
    taxaPercentual: 25,
  },
  {
    id: 'personalizado',
    titulo: 'Taxa personalizada (usar Slider)',
    taxaPercentual: 15,
    personalizado: true,
  },
];

export function parseValorMonetario(texto: string): number {
  const limpo = texto.trim().replace(/\s+/g, '').replace('R$', '').replace(',', '.');
  if (!limpo) {
    return NaN;
  }
  const numero = Number(limpo);
  if (!Number.isFinite(numero) || numero < 0) {
    return NaN;
  }
  return numero;
}

export function calcularJuros(
  valorOriginal: number,
  taxaPercentual: number,
  arredondar: boolean
): ResultadoCalculo {
  const valorJurosBruto = valorOriginal * (taxaPercentual / 100);
  const totalBruto = valorOriginal + valorJurosBruto;
  const valorFinal = arredondar ? Math.ceil(totalBruto) : totalBruto;
  const valorJuros = valorFinal - valorOriginal;

  return {
    valorOriginal,
    valorJuros,
    valorFinal,
    taxaPercentual,
    arredondado: arredondar,
  };
}

export function formatarReal(valor: number): string {
  const fixo = valor.toFixed(2);
  const [inteiro, centavos] = fixo.split('.');
  const inteiroFormatado = inteiro.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `R$ ${inteiroFormatado},${centavos}`;
}
