const t0 = { url: '/imagens/tela-0.jpg' };
const t1 = { url: '/imagens/tela-1.jpg' };
const t2 = { url: '/imagens/tela-2.jpg' };
const t3 = { url: '/imagens/tela-3.jpg' };
const t4 = { url: '/imagens/tela-4.jpg' };
const t5 = { url: '/imagens/tela-5.jpg' };
const t6 = { url: '/imagens/tela-6.jpg' };
const t7 = { url: '/imagens/tela-7.jpg' };
const g0 = { url: '/imagens/terreno-0.jpg' };
const g1 = { url: '/imagens/terreno-1.jpg' };
const g2 = { url: '/imagens/terreno-2.jpg' };
const g3 = { url: '/imagens/terreno-3.jpg' };
const g4 = { url: '/imagens/terreno-4.jpg' };
const g5 = { url: '/imagens/terreno-5.jpg' };
const g6 = { url: '/imagens/terreno-6.jpg' };
const g7 = { url: '/imagens/terreno-7.jpg' };
const g8 = { url: '/imagens/terreno-8.jpg' };
export const filters = ['Todos','Casa e terreno','Campo e animais','Segurança'];
export const products = [
 {name:'Tela soldada quadriculada',description:'Quadrados regulares e boa rigidez, com aparência discreta.',uses:['Quintais','Terrenos','Chácaras'],categories:['Casa e terreno','Campo e animais'],image:t0.url},
 {name:'Alambrado losangular',description:'Arame trançado e flexível, muito usado em divisas compridas.',uses:['Quadras','Divisas','Sítios'],categories:['Casa e terreno','Campo e animais'],image:t1.url},
 {name:'Gradil',description:'Módulos firmes com dobras, indicados onde a aparência conta.',uses:['Casas','Piscinas','Áreas de lazer'],categories:['Casa e terreno','Segurança'],image:t2.url},
 {name:'Tela hexagonal para galinheiro',description:'Leve e fácil de moldar, para manter as aves no lugar.',uses:['Galinheiros','Cercados','Criação de aves'],categories:['Campo e animais'],image:t3.url},
 {name:'Tela viveiro e pinteiro',description:'Aberturas pequenas, que seguram filhotes e pássaros.',uses:['Viveiros','Pinteiros','Coberturas'],categories:['Campo e animais'],image:t4.url},
 {name:'Tela ondulada e portões',description:'Trama encorpada para portões e divisões internas.',uses:['Portões','Divisórias','Fechamentos'],categories:['Casa e terreno','Segurança'],image:t5.url},
 {name:'Arame farpado',description:'Solução simples para marcar pastos e conter o gado.',uses:['Pastagens','Fazendas','Divisas rurais'],categories:['Campo e animais','Segurança'],image:t6.url},
 {name:'Concertina',description:'Reforço cortante no alto de muros contra invasões.',uses:['Muros','Perímetros','Áreas de segurança'],categories:['Segurança'],image:t7.url},
];
export function filterProducts(filter:string) { return filter === 'Todos' ? products : products.filter(p => p.categories.includes(filter)); }
export const terrains = [
 {name:'Quintais',image:g0.url}, {name:'Encostas',image:g1.url}, {name:'Áreas cobertas com tela',image:g2.url}, {name:'Propriedades rurais',image:g3.url}, {name:'Campos e quadras',image:g4.url}, {name:'Entorno de piscinas',image:g5.url}, {name:'Criação de aves',image:g6.url}, {name:'Pastos',image:g7.url}, {name:'Lotes sem construção',image:g8.url},
];
export const steps = [
 ['Conversa','Ouvimos a necessidade e levantamos as medidas.'],
 ['Traçado','Demarcamos por onde a cerca vai passar.'],
 ['Sustentação','Fixamos os mourões no prumo.'],
 ['Montagem','Prendemos e tensionamos a malha.'],
 ['Revisão','Ajustamos as entradas e conferimos o conjunto.'],
];
export const services = ['Montagem do zero','Substituição de malha gasta','Retensionamento e consertos','Fabricação de portões','Reforço no topo do muro','Fios para pasto'];
export const faqs = [
 ['Posso comprar e instalar por conta própria?','Pode. Basta marcar “Apenas materiais” na cotação.'],
 ['Minha cerca está frouxa ou rasgada. Tem jeito?','Fazemos consertos, retensionamento e substituição da malha. Uma foto ajuda a avaliar.'],
 ['Não sei medir. E agora?','Envie a cotação sem as medidas e combine os detalhes na conversa.'],
 ['Por que não há preços no site?','O valor muda conforme o modelo, o tamanho, a altura e o local.'],
 ['O terreno é em subida. Atrapalha?','Indique isso no formulário para que a montagem seja planejada.'],
 ['Dá para incluir entrada para carro ou pedestre?','Sim. Descreva o portão desejado no campo de observações.'],
];
