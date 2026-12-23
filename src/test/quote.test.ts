import {describe,it,expect} from 'vitest';
import {approximateArea,emptyQuote,quoteMessage,quoteSchema,whatsappUrl} from '@/lib/quote';
import {filterProducts} from '@/lib/catalog';
describe('Regras de orçamento',()=>{
 it('calcula metragem vezes altura',()=>expect(approximateArea('90','1,80')).toBe(162));
 it('não calcula valores vazios ou negativos',()=>{expect(approximateArea('','1.8')).toBeNull();expect(approximateArea('-15','2')).toBeNull();});
 it('mantém o WhatsApp empresarial fixo e codifica a mensagem',()=>expect(whatsappUrl('Olá & orçamento')).toBe('https://wa.me/5521988014259?text=Ol%C3%A1%20%26%20or%C3%A7amento'));
 it('inclui o produto escolhido e as medidas no pedido',()=>{const message=quoteMessage({...emptyQuote,name:'Cliente teste',phone:'21999999999',location:'Cidade, bairro',type:'Gradil',meters:'90',height:'1,80',terrain:'Plano',gate:'Não preciso'});expect(message).toContain('Tipo de tela: Gradil');expect(message).toContain('Área aproximada: 162 m²');});
 it('não prepara pedido sem contato válido',()=>expect(quoteSchema.safeParse({...emptyQuote,phone:'abc'}).success).toBe(false));
 it('filtra todos os oito produtos e separa segurança',()=>{expect(filterProducts('Todos')).toHaveLength(8);expect(filterProducts('Segurança').map(p=>p.name)).toEqual(['Gradil','Tela ondulada e portões','Arame farpado','Concertina']);});
});
