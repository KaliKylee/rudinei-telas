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
 {name:'Tela soldada quadriculada',description:'Malha de fios soldados, com desenho quadrado e fechamento uniforme.',uses:['Quintais','Terrenos','Chácaras'],categories:['Casa e terreno','Campo e animais'],image:t0.url},
 {name:'Alambrado losangular',description:'A tradicional malha em losangos para cercar áreas de diferentes tamanhos.',uses:['Quadras','Divisas','Sítios'],categories:['Casa e terreno','Campo e animais'],image:t1.url},
 {name:'Gradil',description:'Painéis rígidos para um cercamento alinhado e um acabamento definido.',uses:['Casas','Piscinas','Áreas de lazer'],categories:['Casa e terreno','Segurança'],image:t2.url},
 {name:'Tela hexagonal para galinheiro',description:'Malha hexagonal para fechar espaços de criação e pequenos cercados.',uses:['Galinheiros','Cercados','Criação de aves'],categories:['Campo e animais'],image:t3.url},
 {name:'Tela viveiro e pinteiro',description:'Malha fina para o fechamento de viveiros e espaços para aves pequenas.',uses:['Viveiros','Pinteiros','Coberturas'],categories:['Campo e animais'],image:t4.url},
 {name:'Tela ondulada e portões',description:'Fios ondulados entrelaçados para fechamentos e portões sob medida.',uses:['Portões','Divisórias','Fechamentos'],categories:['Casa e terreno','Segurança'],image:t5.url},
 {name:'Arame farpado',description:'Cercamento com fios e farpas para delimitar áreas no campo.',uses:['Pastagens','Fazendas','Divisas rurais'],categories:['Campo e animais','Segurança'],image:t6.url},
 {name:'Concertina',description:'Espirais de arame com lâminas para complementar o fechamento de muros.',uses:['Muros','Perímetros','Áreas de segurança'],categories:['Segurança'],image:t7.url},
];
export function filterProducts(filter:string) { return filter === 'Todos' ? products : products.filter(p => p.categories.includes(filter)); }
export const terrains = [
 {name:'Plano e quintal',image:g0.url}, {name:'Inclinado e morro',image:g1.url}, {name:'Fechamento alto e cobertura',image:g2.url}, {name:'Chácara e sítio',image:g3.url}, {name:'Quadra esportiva',image:g4.url}, {name:'Piscina e lazer',image:g5.url}, {name:'Galinheiro e viveiro',image:g6.url}, {name:'Fazenda e pastagem',image:g7.url}, {name:'Divisa e lote vazio',image:g8.url},
];
export const steps = [
 ['Medição e orçamento','Entender a metragem, a altura e o que o terreno precisa.'],
 ['Marcação','Definir o traçado da cerca e a posição dos postes e do portão.'],
 ['Postes firmes e alinhados','Preparar a base do cercamento, seguindo o terreno.'],
 ['Tela esticada e fixada','Instalar a tela com fixação e tensionamento.'],
 ['Portão e acabamento','Finalizar os acessos e o fechamento.'],
];
export const services = ['Instalação completa','Troca de tela velha','Reparo e reesticamento','Portões sob medida','Concertina sobre muro','Cerca de arame farpado'];
export const faqs = [
 ['Vocês vendem só o material?','Sim. Você pode contratar material + instalação, só o material ou só a mão de obra, conforme precisar.'],
 ['Vocês fazem reparo em cercas existentes?','Sim. A mão de obra inclui troca de tela velha, reparo e reesticamento, além da instalação completa.'],
 ['O que preciso informar para pedir orçamento?','Informe quantos metros precisa cercar, a altura e como é o terreno. Cidade e bairro também ajudam. Uma foto do terreno pode ser enviada na conversa pelo WhatsApp.'],
 ['Como é definido o preço?','O preço depende do tipo de material, da malha, da altura e da metragem. Todos os produtos têm preço sob consulta.'],
 ['Vocês cercam terrenos inclinados?','Sim. A página apresenta cercamento para terrenos planos, quintais, terrenos inclinados e morros, entre outras aplicações. Informe essas características no pedido.'],
 ['Posso incluir um portão no orçamento?','Sim. Informe no formulário se precisa de portão e acrescente as medidas ou outras informações nas observações. Há portões sob medida.'],
];
