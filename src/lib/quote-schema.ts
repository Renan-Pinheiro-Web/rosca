import { z } from "zod";

const digits = (value: string) => value.replace(/\D/g, "");

export const quoteSchema = z.object({
  company: z.string().min(2, "Informe a razão social"),
  cnpj: z.string().refine((value) => digits(value).length === 14, "O CNPJ tem 14 dígitos"),
  contact: z.string().min(3, "Informe o nome do responsável"),
  email: z.string().email("Informe um e-mail válido"),
  phone: z.string().refine((value) => digits(value).length >= 10, "Informe o telefone com DDD"),
  deadline: z.enum(["padrao", "urgente", "programada"]),
  notes: z.string().max(500, "Máximo de 500 caracteres").optional(),
});

export type QuoteValues = z.infer<typeof quoteSchema>;

export const DEADLINE_LABELS: Record<QuoteValues["deadline"], string> = {
  padrao: "Prazo padrão do item",
  urgente: "Urgente (até 48h)",
  programada: "Entrega programada",
};
