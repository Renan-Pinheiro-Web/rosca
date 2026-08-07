const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  minimumFractionDigits: 2,
});

const decimal = new Intl.NumberFormat("pt-BR");

export const formatPrice = (cents: number) => currency.format(cents / 100);

export const formatNumber = (value: number) => decimal.format(value);

export const CATEGORY_LABELS: Record<string, string> = {
  fixadores: "Fixadores",
  ferramentas: "Ferramentas",
  vedacao: "Vedação",
  transmissao: "Transmissão",
};

export const MATERIAL_LABELS: Record<string, string> = {
  "aco-inox": "Aço inox",
  "aco-carbono": "Aço carbono",
  latao: "Latão",
  nylon: "Nylon",
  aluminio: "Alumínio",
};
