import { z } from 'zod';

export const WHATSAPP = "5521988014259";
const text = (max: number) => z.string().trim().max(max);
export const quoteSchema = z.object({
  name: text(100).min(2, 'Informe seu nome.'),
  phone: text(20).refine(v => /^\+?[\d\s().-]+$/.test(v) && v.replace(/\D/g, '').length >= 10 && v.replace(/\D/g, '').length <= 13, 'Informe um WhatsApp válido com DDD.'),
  location: text(160).min(3, 'Informe a cidade e o bairro.'),
  type: text(80).min(1, 'Escolha o tipo de tela ou a opção de ajuda.'),
  need: z.enum(['Material + instalação', 'Só o material', 'Só a mão de obra']),
  meters: text(12).refine(v => !v || validNumber(v, 100000), 'Informe uma metragem válida maior que zero.'),
  height: text(12).refine(v => !v || validNumber(v, 30), 'Informe uma altura válida maior que zero.'),
  terrain: text(100).min(1, 'Escolha como é o terreno.'),
  gate: text(80).min(1, 'Escolha se precisa de portão.'),
  notes: text(1000),
});
export type Quote = z.infer<typeof quoteSchema>;
export const emptyQuote: Quote = { name:'', phone:'', location:'', type:'', need:'Material + instalação', meters:'', height:'', terrain:'', gate:'', notes:'' };
function validNumber(v: string, max: number) { return /^\d+(?:[.,]\d+)?$/.test(v) && Number(v.replace(',', '.')) > 0 && Number(v.replace(',', '.')) <= max; }
export function approximateArea(meters: string, height: string): number | null {
  if (!validNumber(meters, 100000) || !validNumber(height, 30)) return null;
  return Math.round(Number(meters.replace(',', '.')) * Number(height.replace(',', '.')) * 100) / 100;
}
export function formatNumber(value: number) { return new Intl.NumberFormat('pt-BR', {maximumFractionDigits: 2}).format(value); }
export function quoteMessage(input: Quote): string {
  const q = quoteSchema.parse(input);
  const area = approximateArea(q.meters,q.height);
  return ['Olá, Rudinei Telas! Gostaria de pedir um orçamento.', '', `Nome: ${q.name}`, `Meu WhatsApp: ${q.phone}`, `Cidade e bairro: ${q.location}`, `Tipo de tela: ${q.type}`, `O que preciso: ${q.need}`, `Metragem: ${q.meters ? q.meters + ' m' : 'Ainda não sei'}`, `Altura: ${q.height ? q.height + ' m' : 'Ainda não sei'}`, ...(area === null ? [] : [`Área aproximada: ${formatNumber(area)} m²`]), `Terreno: ${q.terrain}`, `Portão: ${q.gate}`, ...(q.notes ? [`Observações: ${q.notes}`] : [])].join('\n');
}
export function whatsappUrl(message: string) { return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`; }
