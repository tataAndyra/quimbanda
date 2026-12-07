const fs = require('fs');

const entitiesData = `import { AncestralEntity } from "../types";

export const entities: AncestralEntity[] = [
  // LIRA
  {
    id: 'lucifer', name: 'Exu Lucifér / Rei da Lira', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: [],
    meaning: 'Rei do Reino da Lira',
    beverage: 'Vinho, Conhaque, Whisky', smoke: 'Charuto, Fumo de corda, Cigarro de filtro vermelho',
    offerings: 'Ouro, Moedas, Bife Mal Passado', herbs: ['Sândalo', 'Alecrim'],
    description: 'Governa o Reino da Lira, triunfo sobre a matéria, poder aquisitivo e altruísmo.'
  },
  {
    id: 'padilha-lira', name: 'Maria Padilha Rainha da Lira', type: 'pombagira',
    primaryKingdom: 'lira', secondaryKingdoms: [],
    meaning: 'Rainha do Reino da Lira',
    beverage: 'Champagne, Vinho', smoke: 'Cigarrilha',
    offerings: 'Rosas vermelhas, Maçãs', herbs: ['Rosa Vermelha', 'Canela'],
    description: 'Rainha da Lira, atua na sabedoria, consciência e elevação dos pensamentos.'
  },
  {
    id: 'rei-inferno', name: 'Exu Rei dos sete Infernos', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: [],
    meaning: 'Chefe do Povo do Inferno (Lira)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Dendê, Carnes', herbs: ['Pimenta'],
    description: 'Libertação de comportamentos destrutivos e viciosos.'
  },
  {
    id: 'rainha-inferno', name: 'Pombogira Rainha dos sete Infernos', type: 'pombagira',
    primaryKingdom: 'lira', secondaryKingdoms: [],
    meaning: 'Chefe do Povo do Inferno (Lira)',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Rosas, Padê', herbs: ['Losna'],
    description: 'Acompanha e orienta almas sofredoras e errantes, dando propósito.'
  },
  {
    id: 'rei-cabare', name: 'Exu Rei dos Cabarés', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: [],
    meaning: 'Chefe do Povo do Cabaré (Lira)',
    beverage: 'Bebidas', smoke: 'Charuto',
    offerings: 'Moedas, Padê Frio', herbs: ['Hortelã'],
    description: 'Antigos banqueiros, políticos e magnatas. Exímios negociadores.'
  },
  {
    id: 'rainha-cabare', name: 'Rainha dos Cabarés', type: 'pombagira',
    primaryKingdom: 'lira', secondaryKingdoms: [],
    meaning: 'Chefe do Povo do Cabaré (Lira)',
    beverage: 'Champagne', smoke: 'Cigarrilha',
    offerings: 'Joias, Frutas cristalizadas', herbs: ['Rosas'],
    description: 'Damas da noite, artistas. Facilitam a resolução de inúmeros problemas amorosos e financeiros.'
  },
  {
    id: 'ze-pelintra', name: 'Zé Pelintra', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: [],
    meaning: 'Chefe do Povo dos Malandros (Lira)',
    beverage: 'Cerveja, Cachaça, Batida de coco, Licor de coco', smoke: 'Cigarro, Charuto, Fumo de corda',
    offerings: 'Padê com carne seca, Bolinho de carne, Farofa com carne seca, Fitas vermelhas e brancas, Velas bicolores ou tricolores, Cravo', herbs: ['Alevante', 'Manjericão', 'Guiné', 'Cravo', 'Jurema'],
    description: 'Ser que tem a capacidade de apaziguar grandes confusões com a dita Lábia.'
  },
  {
    id: 'maria-navalha', name: 'Maria Navalha', type: 'pombagira',
    primaryKingdom: 'lira', secondaryKingdoms: [],
    meaning: 'Chefe do Povo dos Malandros (Lira)',
    beverage: 'Cerveja, Sidra', smoke: 'Cigarro',
    offerings: 'Padê, Navalhas, Moedas', herbs: ['Pimenta', 'Guiné', 'Saião'],
    description: 'Grandes estrategistas, sabem onde pisar e o exato momento de agir.'
  },
  {
    id: 'pagao', name: 'Exu Pagão', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: [],
    meaning: 'Chefe do Povo do Oriente (Lira)',
    beverage: 'Vinho', smoke: 'Charuto',
    offerings: 'Cristais, Tecidos', herbs: ['Sândalo'],
    description: 'Conhecedores das medicinas antigas, mistérios, rezas e encantamentos diversos.'
  },
  {
    id: 'oriente-pomba', name: 'Pombogira do Oriente', type: 'pombagira',
    primaryKingdom: 'lira', secondaryKingdoms: [],
    meaning: 'Chefe do Povo do Oriente (Lira)',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Perfumes, Especiarias', herbs: ['Mirra'],
    description: 'Trazem fertilidade, vitalidade e curas.'
  },
  {
    id: 'chama-dinheiro', name: 'Exu Chama Dinheiro', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: [],
    meaning: 'Chefe do Povo do Ouro (Lira)',
    beverage: 'Conhaque', smoke: 'Charuto',
    offerings: 'Moedas de Ouro, Padê Amarelo', herbs: ['Canela', 'Girassol'],
    description: 'Ouro se refere a conhecimento e sabedoria que geram fluxo monetário.'
  },
  {
    id: 'pombogira-chama-dinheiro', name: 'Pombogira Chama Dinheiro', type: 'pombagira',
    primaryKingdom: 'lira', secondaryKingdoms: [],
    meaning: 'Chefe do Povo do Ouro (Lira)',
    beverage: 'Champagne, Licor', smoke: 'Cigarrilha',
    offerings: 'Joias, Frutas', herbs: ['Canela'],
    description: 'Propiciam grande conforto e realizações materiais.'
  },
  {
    id: 'veludo-lira', name: 'Exu Veludo', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Praças (Lira)',
    beverage: 'Whisky, Conhaque', smoke: 'Charuto',
    offerings: 'Padê, Tecido Veludo', herbs: ['Alecrim', 'Cravo'],
    description: 'Ligados diretamente a vitalidade das cidades, habilidade em negociações e comunicações.'
  },
  {
    id: 'sete-saias-praca', name: 'Pombogira Sete Saias', type: 'pombagira',
    primaryKingdom: 'lira', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Praças (Lira) e Povo do Comércio',
    beverage: 'Champagne, Licor', smoke: 'Cigarrilha',
    offerings: '7 rosas, Perfumes', herbs: ['Rosas de cores variadas', 'Trombeta do Diabo'],
    description: 'Capazes de unir e trabalhar com as mais diversas energias, possibilitando realizações.'
  },
  {
    id: 'cigano', name: 'Exu Cigano', type: 'exu',
    primaryKingdom: 'lira', secondaryKingdoms: [],
    meaning: 'Chefe do Povo do Comércio (Lira)',
    beverage: 'Vinho', smoke: 'Cigarro',
    offerings: 'Moedas, Frutas secas', herbs: ['Louro'],
    description: 'O Comércio abrange empresas, gerando mão de obra, fazendo girar o fluxo monetário.'
  },
  // ALMAS
  {
    id: 'rei-almas', name: 'Exu Rei das Almas', type: 'exu',
    primaryKingdom: 'almas', secondaryKingdoms: [],
    meaning: 'Rei do Reino das Almas',
    beverage: 'Vinho, Cachaça', smoke: 'Charuto',
    offerings: 'Padê branco e preto, Velas', herbs: ['Losna'],
    description: 'Governa as emoções, forças intuitivas, energia fértil ligada diretamente ao Feminino Receptivo.'
  },
  {
    id: 'rainha-almas', name: 'Pombogira Rainha das Almas', type: 'pombagira',
    primaryKingdom: 'almas', secondaryKingdoms: [],
    meaning: 'Rainha do Reino das Almas',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Rosas brancas, Perfumes', herbs: ['Artemísia'],
    description: 'Faz ligação com o mental, imaginação e nossa parte ancestral.'
  },
  {
    id: 'sete-lombas', name: 'Exu Sete Lombas', type: 'exu',
    primaryKingdom: 'almas', secondaryKingdoms: [],
    meaning: 'Chefe do Povo da Lomba (Almas)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê de dendê na subida', herbs: ['Pinhão roxo'],
    description: 'Crescimento e ascensão da alma em busca de seu caminho, superando dificuldades.'
  },
  {
    id: 'maria-mulambo-lombas', name: 'Maria Mulambo das Sete Lombas', type: 'pombagira',
    primaryKingdom: 'almas', secondaryKingdoms: [],
    meaning: 'Chefe do Povo da Lomba (Almas)',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Padê, Rosas velhas', herbs: ['Figueira'],
    description: 'Fortalecendo a vontade para a verdadeira transformação. Leva a lugares desconhecidos.'
  },
  {
    id: 'maraba', name: 'Exu Marabá', type: 'exu',
    primaryKingdom: 'almas', secondaryKingdoms: [],
    meaning: 'Chefe do Povo dos Velórios (Almas)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê, Velas brancas', herbs: ['Cipreste'],
    description: 'Guardião das passagens e da memória ancestral. Acompanha os mortos e resguarda os vivos. Sua força não se limita ao luto: também é fé, proteção e continuidade das raízes que atravessaram terras e mares.'
  },
  {
    id: 'pombogira-almas', name: 'Pombogira das Almas', type: 'pombagira',
    primaryKingdom: 'almas', secondaryKingdoms: [],
    meaning: 'Chefe do Povo dos Velórios (Almas) e Encruzilhadas da Lomba',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Rosas, Velas', herbs: ['Rosas brancas'],
    description: 'Condução dos mortos para correntes energéticas de acordo com as características.'
  },
  {
    id: 'curador', name: 'Exu Curador', type: 'exu',
    primaryKingdom: 'almas', secondaryKingdoms: [],
    meaning: 'Chefe do Povo dos Hospitais e Templos (Almas)',
    beverage: 'Água, Cachaça', smoke: 'Charuto',
    offerings: 'Padê branco, Ervas curativas', herbs: ['Hortelã', 'Alecrim'],
    description: 'Atendem almas que buscam tratamento físico ou espiritual, acalmando dores.'
  },
  {
    id: 'maria-quiteria', name: 'Pombogira Maria Quitéria', type: 'pombagira',
    primaryKingdom: 'almas', secondaryKingdoms: [],
    meaning: 'Chefe do Povo dos Hospitais e Templos (Almas)',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Rosas, Punhais, Bife', herbs: ['Manjericão'],
    description: 'Operadores de milagres. Inteligência e lógica aplicada com ciência espiritual.'
  },
  {
    id: 'exu-matas', name: 'Exu das Matas', type: 'exu',
    primaryKingdom: 'almas', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Almas da Mata',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Milho, Frutas', herbs: ['Guiné'],
    description: 'Cuidam de cemitérios antigos dentro das matas. Orientam mortos por acidentes.'
  },
  {
    id: 'pombogira-matas', name: 'Pombogira das Matas', type: 'pombagira',
    primaryKingdom: 'almas', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Almas da Mata',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Frutas, Flores silvestres', herbs: ['Samambaia'],
    description: 'Nos tiram de situações difíceis e vícios, dando oportunidades de caminhar pelas trilhas corretas.'
  },
  {
    id: 'tata-caveira', name: 'Exu Tatá Caveira', type: 'exu',
    primaryKingdom: 'almas', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Almas da Kalunga Pequena',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê de dendê com pimenta, Carne de porco com osso, Carne de gado com osso, Cebola roxa, Limão em rodelas', herbs: ['Aroeira', 'Pimenta', 'Mamona', 'Folha de Fogo', 'Barba-de-Velho'],
    description: 'Orientação e acolhimento dos recém desencarnados. Ajudam no desapego do mundo material.'
  },
  {
    id: 'rosa-caveira', name: 'Rosa Caveira', type: 'pombagira',
    primaryKingdom: 'almas', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Almas da Kalunga Pequena',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Rosas vermelhas com espinhos, Padê de mel, Pipoca, Coração de galinha, Pé de frango, Miúdos de frango, Velas bicolores', herbs: ['Rosas vermelhas'],
    description: 'Reciclam energias dando calor e movimento. Quebram feitiços e demandas.'
  },
  {
    id: 'sete-almas', name: 'Exu Sete Almas', type: 'exu',
    primaryKingdom: 'almas', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Almas da Kalunga Grande',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê, Moedas', herbs: ['Arruda'],
    description: 'Resgatam almas perdidas em alto mar. Comunicadores e persuasivos.'
  },
  {
    id: 'pombogira-sete-almas', name: 'Pombogira Sete Almas', type: 'pombagira',
    primaryKingdom: 'almas', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Almas da Kalunga Grande',
    beverage: 'Vinho, Licor', smoke: 'Cigarrilha',
    offerings: 'Sete rosas brancas', herbs: ['Alfazema'],
    description: 'Responsáveis por mudanças comportamentais, trazem paciência e entendimento.'
  },
  {
    id: 'sete-poeiras', name: 'Exu Sete Poeiras', type: 'exu',
    primaryKingdom: 'almas', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Almas do Oriente',
    beverage: 'Vinho', smoke: 'Charuto',
    offerings: 'Pós, Cristais', herbs: ['Sândalo'],
    description: 'Responsável por trazer novas visões sobre o mundo espiritual. Ensinam sobre símbolos e magias.'
  },
  {
    id: 'pombogira-sete-poeiras', name: 'Pombogira Sete Poeiras', type: 'pombagira',
    primaryKingdom: 'almas', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Almas do Oriente',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Perfumes orientais, Pós', herbs: ['Mirra'],
    description: 'Usam das medicinas exóticas para tratar todo tipo de doença e trauma energético.'
  },
  // CRUZEIROS
  {
    id: 'rei-cruzeiros', name: 'Exu Rei dos Cruzeiros', type: 'exu',
    primaryKingdom: 'cruzeiros', secondaryKingdoms: [],
    meaning: 'Rei do Reino dos Cruzeiros',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê, Velas bicolores', herbs: ['Aroeira'],
    description: 'Representa o poder de ação que gera união do corpo, mente e espírito. Portal de duplo-fluxo.'
  },
  {
    id: 'rainha-cruzeiros', name: 'Pombogira Rainha dos Cruzeiros', type: 'pombagira',
    primaryKingdom: 'cruzeiros', secondaryKingdoms: [],
    meaning: 'Rainha do Reino dos Cruzeiros',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Rosas, Velas pretas e vermelhas', herbs: ['Pinhão roxo'],
    description: 'Equilíbrio e transformação de ideias, palavras fortes e mente fértil. Abre os caminhos.'
  },
  {
    id: 'tranca-tudo', name: 'Exu Tranca Tudo', type: 'exu',
    primaryKingdom: 'cruzeiros', secondaryKingdoms: [],
    meaning: 'Chefe do Povo dos Cruzeiros da Estrada/Rua',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê', herbs: ['Guiné'],
    description: 'Instigam a colocar em prática a verdadeira vontade, encorajando a realizar sonhos.'
  },
  {
    id: 'pombogira-sete-cruzeiros', name: 'Pombogira dos Sete Cruzeiros', type: 'pombagira',
    primaryKingdom: 'cruzeiros', secondaryKingdoms: [],
    meaning: 'Chefe do Povo dos Cruzeiros da Estrada/Rua',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Sete rosas', herbs: ['Rosas'],
    description: 'Localizam-se em cruzeiros de estrada ou áreas urbanas. Trazem proteção na travessia.'
  },
  {
    id: 'sete-cruzeiros-lira', name: 'Exu Sete Cruzeiros da Lira', type: 'exu',
    primaryKingdom: 'cruzeiros', secondaryKingdoms: [],
    meaning: 'Chefe do Povo dos Cruzeiros da Lira',
    beverage: 'Bebidas', smoke: 'Charuto',
    offerings: 'Moedas, Padê', herbs: ['Alecrim'],
    description: 'Pontos de força em grandes Teatros, Restaurantes e Bibliotecas. Trazem a força de vontade.'
  },
  {
    id: 'pombogira-sete-cruzeiros-lira', name: 'Pombogira dos Sete Cruzeiros da Lira', type: 'pombagira',
    primaryKingdom: 'cruzeiros', secondaryKingdoms: [],
    meaning: 'Chefe do Povo dos Cruzeiros da Lira',
    beverage: 'Champagne', smoke: 'Cigarrilha',
    offerings: 'Rosas vermelhas, Joias', herbs: ['Canela'],
    description: 'Poder liberador de vícios e de medos que aprisionam os sentimentos.'
  },
  {
    id: 'tranca-ruas-almas', name: 'Exu Tranca ruas das Almas', type: 'exu',
    primaryKingdom: 'cruzeiros', secondaryKingdoms: [],
    meaning: 'Chefe do Povo dos Cruzeiros das Almas',
    beverage: 'Cachaça, Whisky', smoke: 'Charuto',
    offerings: 'Padê de dendê, Bife', herbs: ['Aroeira'],
    description: 'Controle dos Mortos que entram e saem de nosso mundo. Farol para almas errantes.'
  },
  {
    id: 'maria-padilha-almas', name: 'Maria Padilha das Almas', type: 'pombagira',
    primaryKingdom: 'cruzeiros', secondaryKingdoms: [],
    meaning: 'Chefe do Povo dos Cruzeiros das Almas',
    beverage: 'Vinho, Champagne', smoke: 'Cigarrilha',
    offerings: 'Rosas vermelhas, Padê', herbs: ['Rosas'],
    description: 'Conselheiras e protetoras. Trazem paciência para provações e conforto.'
  },
  {
    id: 'figueira', name: 'Exu Figueira', type: 'exu',
    primaryKingdom: 'cruzeiros', secondaryKingdoms: [],
    meaning: 'Chefe do Povo dos Cruzeiros das Matas',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê, Frutas', herbs: ['Folhas de Figueira'],
    description: 'Atuam em cruzeiros nas entradas das matas, demarcando tragédias. Ponte orientadora.'
  },
  {
    id: 'pombogira-figueira', name: 'Pombogira da Figueira', type: 'pombagira',
    primaryKingdom: 'cruzeiros', secondaryKingdoms: [],
    meaning: 'Chefe do Povo dos Cruzeiros das Matas',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Frutas doces, Flores', herbs: ['Figueira'],
    description: 'Curam o sofrimento de espíritos errantes perdidos nas matas. Respostas para dilemas complexos.'
  },
  {
    id: 'exu-sete-cruzeiros', name: 'Exu dos Sete Cruzeiros', type: 'exu',
    primaryKingdom: 'cruzeiros', secondaryKingdoms: [],
    meaning: 'Chefe do Povo dos Cruzeiros da Kalunga Pequena',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê, Velas cruzadas', herbs: ['Guiné'],
    description: 'Demarcação de túmulos. Agressivos nas abordagens, trazem respostas rápidas e incisivas.'
  },
  {
    id: 'mulambo-cruzeiro', name: 'Maria Mulambo do Cruzeiro', type: 'pombagira',
    primaryKingdom: 'cruzeiros', secondaryKingdoms: [],
    meaning: 'Chefe do Povo dos Cruzeiros da Kalunga Pequena',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Padê de mel, Flores murchas', herbs: ['Folha da fortuna'],
    description: 'Trabalho direto nos interiores dos cemitérios. Exigem foco e objetividade nos pedidos.'
  },
  {
    id: 'kirombo', name: 'Exu Kirombó', type: 'exu',
    primaryKingdom: 'cruzeiros', secondaryKingdoms: [],
    meaning: 'Chefe do Povo dos Cruzeiros da Praça',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê', herbs: ['Alecrim'],
    description: 'Guarda os cruzeiros das praças, lugares de encontro, decisão e organização coletiva. Na leitura desta casa, seu nome evoca o kilombo: união e força comunitária. Protege quem se reúne para defender sua voz, autonomia e espaço.'
  },
  {
    id: 'pombogira-cruzeiro-praca', name: 'Pombogira do Cruzeiro da Praça', type: 'pombagira',
    primaryKingdom: 'cruzeiros', secondaryKingdoms: [],
    meaning: 'Chefe do Povo dos Cruzeiros da Praça',
    beverage: 'Vinho, Licor', smoke: 'Cigarrilha',
    offerings: 'Rosas, Velas', herbs: ['Artemísia'],
    description: 'Inspiradores, atendem de curas de doenças a vitórias em meios judiciais.'
  },
  {
    id: 'mare', name: 'Exu Maré', type: 'exu',
    primaryKingdom: 'cruzeiros', secondaryKingdoms: [],
    meaning: 'Chefe do Povo dos Cruzeiros da Praia e Povo do Mar',
    beverage: 'Cachaça, Whisky', smoke: 'Charuto',
    offerings: 'Padê, Moedas, Conchas', herbs: ['Alfazema'],
    description: 'Orientam almas vagantes encontradas nas praias, escravos e vítimas de naufrágios.'
  },
  {
    id: 'pombogira-cruzeiro-praia', name: 'Pombogira do Cruzeiro da Praia', type: 'pombagira',
    primaryKingdom: 'cruzeiros', secondaryKingdoms: [],
    meaning: 'Chefe do Povo dos Cruzeiros da Praia (Kalunga Grande)',
    beverage: 'Champagne, Vinho', smoke: 'Cigarrilha',
    offerings: 'Rosas, Perfumes', herbs: ['Alfazema'],
    description: 'Ligados às transformações e quebra de padrões como vícios e maldições profundas.'
  },
  // ENCRUZILHADAS
  {
    id: 'rei-sete-encruzilhadas', name: 'Exu Rei das Sete Encruzilhadas', type: 'exu',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: [],
    meaning: 'Rei do Reino das Encruzilhadas',
    beverage: 'Cachaça, Conhaque', smoke: 'Charuto',
    offerings: 'Padê com carne, Frutas', herbs: ['Pimenta'],
    description: 'Reino da comunicação, velocidade e harmonia. Abre caminhos para novos projetos e prosperidade.'
  },
  {
    id: 'rainha-sete-encruzilhadas', name: 'Rainha das Sete Encruzilhadas', type: 'pombagira',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: [],
    meaning: 'Rainha do Reino das Encruzilhadas',
    beverage: 'Champagne, Licor', smoke: 'Cigarrilha',
    offerings: 'Rosas vermelhas, Frutas', herbs: ['Canela'],
    description: 'Equilíbrio físico e espiritual. Traz dinamismo, virilidade e astúcia incomparável.'
  },
  {
    id: 'tranca-ruas-encruzilhadas', name: 'Exu Tranca Ruas das Encruzilhadas', type: 'exu',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Encruzilhadas das Ruas/Estradas',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê, Bife, Pimenta', herbs: ['Aroeira'],
    description: 'Atendem a casos que exigem rapidez. Antigos negociadores inteligentes.'
  },
  {
    id: 'maria-padilha-encruzilhadas', name: 'Maria Padilha Das Encruzilhadas', type: 'pombagira',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Encruzilhadas das Ruas/Estradas',
    beverage: 'Vinho, Champagne', smoke: 'Cigarrilha',
    offerings: 'Rosas vermelhas, Maçãs', herbs: ['Rosas vermelhas'],
    description: 'São como andarilhos que trazem todo tipo de respostas.'
  },
  {
    id: 'sete-encruzilhadas', name: 'Exu Sete Encruzilhadas', type: 'exu',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Encruzilhadas da Lira',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê de dendê', herbs: ['Pimenta'],
    description: 'Forças de casas de espetáculos. Energia de Mascarar e Desmascarar demandas.'
  },
  {
    id: 'pombogira-sete-encruzilhadas', name: 'Pombogira Sete Encruzilhadas', type: 'pombagira',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Encruzilhadas da Lira',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Sete rosas, Frutas', herbs: ['Arruda'],
    description: 'Ação propícia para quebra de vícios e resolução de negociações prósperas.'
  },
  {
    id: 'marabo', name: 'Exu Marabô', type: 'exu',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Encruzilhadas dos Trilhos',
    beverage: 'Cachaça, Whisky', smoke: 'Charuto',
    offerings: 'Padê, Carnes', herbs: ['Aroeira'],
    description: 'Fonte de calor e movimento, quebram obstáculos com expansão elétrica/ferroviária.'
  },
  {
    id: 'maria-trilhos', name: 'Pombogira Maria dos Trilhos', type: 'pombagira',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Encruzilhadas dos Trilhos',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Rosas, Velas bicolores', herbs: ['Pinhão roxo'],
    description: 'Reativam o que está estagnado, promovendo curas e a quebra de maldições imensas.'
  },
  {
    id: 'tiriri', name: 'Exu Tiriri', type: 'exu',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Encruzilhadas das Matas',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê de mel, Frutas', herbs: ['Guiné'],
    description: 'Encaminham energias brutas das matas a nosso favor, livrando-nos de depressões.'
  },
  {
    id: 'pombogira-encruzilhadas-matas', name: 'Pombogira das Encruzilhadas das Matas', type: 'pombagira',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Encruzilhadas das Matas',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Frutas da mata, Flores', herbs: ['Folhas de pitanga'],
    description: 'Possibilitam novas ideias e criatividade, abrindo a mente para prosperidade.'
  },
  {
    id: 'sete-caveiras', name: 'Exu Sete Caveiras', type: 'exu',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Encruzilhadas da Kalunga Pequena',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê com pimenta, Carne crua', herbs: ['Mamona'],
    description: 'Mundos dentro do mundo. Reaproveitam planos e sonhos deixados pelos falecidos.'
  },
  {
    id: 'pombogira-sete-caveiras', name: 'Pombogira Sete Caveiras', type: 'pombagira',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Encruzilhadas da Kalunga Pequena',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Sete rosas pretas e vermelhas', herbs: ['Comigo-ninguém-pode'],
    description: 'Estes senhores não se importam "como" curam ou atacam, cumprem ordens de forma brutal.'
  },
  {
    id: 'meia-noite', name: 'Exu Meia Noite', type: 'exu',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Encruzilhadas da Kalunga Grande',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê, Moedas, Búzios', herbs: ['Arruda'],
    description: 'Tiram desilusões mundanas e a "cegueira" mental. Fortemente ligados às marés e irradiação lunar.'
  },
  {
    id: 'sete-gargalhadas', name: 'Pomboria Sete Gargalhadas', type: 'pombagira',
    primaryKingdom: 'encruzilhada', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Encruzilhadas da Kalunga Grande',
    beverage: 'Champagne, Licor', smoke: 'Cigarrilha',
    offerings: 'Frutas cristalizadas, Rosas', herbs: ['Alfazema'],
    description: 'Exímios orientadores que traçam novos rumos aos que perderam suas antigas embarcações (esperanças).'
  },
  // MATAS
  {
    id: 'pantera-negra', name: 'Exu Pantera Negra', type: 'exu',
    primaryKingdom: 'matas', secondaryKingdoms: [],
    meaning: 'Rei do Reino das Matas',
    beverage: 'Cachaça, Licor', smoke: 'Charuto',
    offerings: 'Frutas, Milho, Padê', herbs: ['Guiné'],
    description: 'Ligado à justiça, verdade e honestidade. O equilíbrio, lei e sabedoria dentro do caos selvagem.'
  },
  {
    id: 'rainha-matas', name: 'Pombogia Rainha das Matas', type: 'pombagira',
    primaryKingdom: 'matas', secondaryKingdoms: [],
    meaning: 'Rainha do Reino das Matas',
    beverage: 'Vinho, Cidra', smoke: 'Cigarrilha',
    offerings: 'Flores silvestres, Maçãs', herbs: ['Samambaia'],
    description: 'Boa saúde e equilíbrio das emoções. Energia latente de cura, fertilidade e fartura.'
  },
  {
    id: 'mangueira', name: 'Exu Mangueira', type: 'exu',
    primaryKingdom: 'matas', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Árvores (Matas)',
    beverage: 'Cachaça, Garapa', smoke: 'Charuto',
    offerings: 'Milho verde, Fumo', herbs: ['Folhas de Mangueira'],
    description: 'Mestres da fundamentação raiz. Ensinam magias para curar diversas doenças da carne e do espírito.'
  },
  {
    id: 'morcego', name: 'Exu Morcego', type: 'exu',
    primaryKingdom: 'matas', secondaryKingdoms: [],
    meaning: 'Chefe do Povo dos Parques (Matas)',
    beverage: 'Cachaça, Vinho', smoke: 'Charuto',
    offerings: 'Padê, Carnes', herbs: ['Mamona'],
    description: 'Chefe do Povo dos Parques, simboliza a visão que atravessa a noite, a escuta atenta, a observação e os segredos ocultos. No fundamento desta casa, traz uma força ancestral xamânica.'
  },
  {
    id: 'maria-farrapo-praca', name: 'Maria Farrapo da Praça', type: 'pombagira',
    primaryKingdom: 'matas', secondaryKingdoms: [],
    meaning: 'Chefe do Povo dos Parques (Matas)',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Rosas, Padê de mel', herbs: ['Alfazema'],
    description: 'Ajudam a canalizar energias vitais e filtram demandas no meio urbano.'
  },
  {
    id: 'kaminaloa', name: 'Exu Kaminaloá', type: 'exu',
    primaryKingdom: 'matas', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Matas da Praia (Kalunga Grande)',
    beverage: 'Cachaça, Whisky', smoke: 'Charuto',
    offerings: 'Padê, Moedas, Búzios', herbs: ['Arruda'],
    description: 'Guarda as passagens entre mata, mangue e mar. No fundamento desta casa, simboliza o labirinto da alma e rege a circulação de saberes e trocas pelas rotas costeiras.'
  },
  {
    id: 'campina', name: 'Exu Campina', type: 'exu',
    primaryKingdom: 'matas', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Campinas (Matas)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Milho, Padê', herbs: ['Guiné'],
    description: 'Orientam almas perdidas nas grandes extensões abertas, edificando fé e pluralidade.'
  },
  {
    id: 'pombogira-campinas', name: 'Pombogira das Campinas', type: 'pombagira',
    primaryKingdom: 'matas', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Campinas (Matas)',
    beverage: 'Vinho, Licor', smoke: 'Cigarrilha',
    offerings: 'Flores do campo, Frutas', herbs: ['Alecrim'],
    description: 'Ajudam no crescimento de caminhos e filtram energias de prosperidade aberta.'
  },
  {
    id: 'serra-negra', name: 'Exu Serra Negra', type: 'exu',
    primaryKingdom: 'matas', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Serras (Matas)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê com pedras, Moedas', herbs: ['Aroeira'],
    description: 'Auxílio na travessia difícil da vida, fortificando a alma para os obstáculos físicos e astrais.'
  },
  {
    id: 'sete-pedreiras', name: 'Exu Sete Pedreiras', type: 'exu',
    primaryKingdom: 'matas', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Minas (Matas)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê de dendê, Cristais', herbs: ['Aroeira'],
    description: 'Afloram o nosso interior, ajudam a escavar nossos defeitos para alcançar equilíbrio.'
  },
  {
    id: 'sete-montanhas', name: 'Exu Sete Montanhas', type: 'exu',
    primaryKingdom: 'matas', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Montanhas (Matas)',
    beverage: 'Cachaça, Vinho', smoke: 'Charuto',
    offerings: 'Padê, Moedas de alto valor', herbs: ['Guiné'],
    description: 'Máxima concentração de poderes e superação. Controlam emoções como ansiedade e agressividade.'
  },
  // KALUNGA GRANDE (PRAIA)
  {
    id: 'rei-praias', name: 'Exu Rei das Praias', type: 'exu',
    primaryKingdom: 'praia', secondaryKingdoms: [],
    meaning: 'Rei do Reino da Kalunga Grande (Praia)',
    beverage: 'Cachaça, Whisky', smoke: 'Charuto',
    offerings: 'Peixes, Padê, Moedas, Conchas', herbs: ['Alfazema'],
    description: 'Ligado à criatividade, originalidade e controle da ansiedade. Equilíbrio emocional e novos ciclos.'
  },
  {
    id: 'rainha-praias', name: 'Pombogira Rainha das Praias', type: 'pombagira',
    primaryKingdom: 'praia', secondaryKingdoms: [],
    meaning: 'Rainha do Reino da Kalunga Grande (Praia)',
    beverage: 'Champagne, Licor', smoke: 'Cigarrilha',
    offerings: 'Rosas brancas, Espelhos, Conchas', herbs: ['Alfazema', 'Rosas'],
    description: 'Influência do sagrado feminino: fertilidade, sedução, beleza, autoestima e prosperidade fluida.'
  },
  {
    id: 'exu-rios', name: 'Exu dos Rios', type: 'exu',
    primaryKingdom: 'praia', secondaryKingdoms: [],
    meaning: 'Chefe do Povo dos Rios (Kalunga Grande)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Peixe assado, Moedas', herbs: ['Folhas de riacho'],
    description: 'Capacidade de locomoção e de contornar percalços. Pescadores e antigos indígenas.'
  },
  {
    id: 'sete-cachoeiras', name: 'Exu das Sete Cachoeiras', type: 'exu',
    primaryKingdom: 'praia', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Cachoeiras (Kalunga Grande)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê, Velas brancas e azuis', herbs: ['Alfazema'],
    description: 'Purificação vigorosa, imunidade do coração e corpo. Pressão gigantesca contra demandas.'
  },
  {
    id: 'pedra-lisa', name: 'Exu Pedra Lisa', type: 'exu',
    primaryKingdom: 'praia', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Pedras (Kalunga Grande)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê com azeite, Conchas', herbs: ['Pinhão roxo'],
    description: 'Transição Água/Terra. Guardam segredos e mostram os caminhos quando saímos da zona de conforto.'
  },
  {
    id: 'pombogira-pedra-preta', name: 'Pombogira da Pedra Preta', type: 'pombagira',
    primaryKingdom: 'praia', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Pedras (Kalunga Grande)',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Rosas, Pedras negras', herbs: ['Arruda'],
    description: 'Exploração dos recursos ocultos e proteção densa à beira mar.'
  },
  {
    id: 'marinheiro', name: 'Exu Marinheiro', type: 'exu',
    primaryKingdom: 'praia', secondaryKingdoms: [],
    meaning: 'Chefe do Povo dos Marinheiros (Kalunga Grande)',
    beverage: 'Cachaça, Rum', smoke: 'Charuto',
    offerings: 'Peixes, Padê, Fitas azuis', herbs: ['Alfazema'],
    description: 'Conhecidos pela abundância, contatos multiculturais e comunicação fluida sem medos.'
  },
  {
    id: 'maria-cais', name: 'Pombogira Maria do Cais', type: 'pombagira',
    primaryKingdom: 'praia', secondaryKingdoms: [],
    meaning: 'Chefe do Povo dos Marinheiros (Kalunga Grande)',
    beverage: 'Champagne, Licor', smoke: 'Cigarrilha',
    offerings: 'Rosas, Joias, Conchas', herbs: ['Rosas brancas'],
    description: 'Extremamente influentes em comércios e seduções portuárias.'
  },
  {
    id: 'exu-lodo', name: 'Exu do Lodo', type: 'exu',
    primaryKingdom: 'praia', secondaryKingdoms: [],
    meaning: 'Chefe do Povo do Lodo (Kalunga Grande)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê de dendê, Moedas oxidadas', herbs: ['Guiné'],
    description: 'Mestres da reciclagem de energia. Usam a podridão e matérias densas para refazer a vitalidade.'
  },
  {
    id: 'menina-praia', name: 'Pombogira Menina da Praia', type: 'pombagira',
    primaryKingdom: 'praia', secondaryKingdoms: [],
    meaning: 'Chefe do Povo do Mar (Kalunga Grande)',
    beverage: 'Champagne, Cidra', smoke: 'Cigarrilha',
    offerings: 'Flores brancas, Perfumes', herbs: ['Alfazema'],
    description: 'Força geradora, movimento violento. Rígidos, mas grandes orientadores pro triunfo das mudanças.'
  },
  {
    id: 'ventania', name: 'Exu Ventania', type: 'exu',
    primaryKingdom: 'praia', secondaryKingdoms: [],
    meaning: 'Chefe do Povo dos Ventos (Kalunga Grande)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê, Moedas', herbs: ['Alecrim'],
    description: 'Ação geradora e dispersora. Movimento àquilo que está estagnado, rapidez em curas e vitórias.'
  },
  {
    id: 'rosa-ventos', name: 'Pombogira Rosa dos Ventos', type: 'pombagira',
    primaryKingdom: 'praia', secondaryKingdoms: [],
    meaning: 'Chefe do Povo dos Ventos (Kalunga Grande)',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Rosas de todas as cores', herbs: ['Rosas'],
    description: 'Traz a mudança e o direcionamento exato no momento de caos.'
  },
  // CEMITÉRIO
  {
    id: 'omulu', name: 'Exu Rei / Omulu', type: 'exu',
    primaryKingdom: 'cemiterio', secondaryKingdoms: [],
    meaning: 'Rei da Kalunga Pequena (Cemitério)',
    beverage: 'Cachaça, Água', smoke: 'Charuto',
    offerings: 'Pipoca, Padê, Bife, Moedas', herbs: ['Mamona', 'Aroeira'],
    description: 'A perfeição intrínseca. Ligado ao oculto, solidez, saúde plena, seriedade e à sabedoria silenciosa.'
  },
  {
    id: 'rainha-cemiterio', name: 'Pombogira Rainha do Cemitério', type: 'pombagira',
    primaryKingdom: 'cemiterio', secondaryKingdoms: [],
    meaning: 'Rainha da Kalunga Pequena (Cemitério)',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Sete rosas vermelhas e pretas, Padê, Pipoca', herbs: ['Rosas Escuras', 'Arruda'],
    description: 'Rege as transformações profundas e a reciclagem energética dentro dos portais da morte.'
  },
  {
    id: 'sete-porteiras', name: 'Exu Sete Porteiras', type: 'exu',
    primaryKingdom: 'cemiterio', secondaryKingdoms: [],
    meaning: 'Chefe do Povo da Porteira (Kalunga Pequena)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê, Chaves, Moedas', herbs: ['Pinhão roxo'],
    description: 'Guarnecem as entradas, filtrando visitantes. Rígidos e essenciais em aberturas difíceis de caminhos.'
  },
  {
    id: 'sete-catacumbas', name: 'Exu Sete Catacumbas', type: 'exu',
    primaryKingdom: 'cemiterio', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Tumbas (Kalunga Pequena)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê, Velas pretas', herbs: ['Mamona'],
    description: 'Galerias subterrâneas. Usam a energia da decomposição de forma violenta para reciclagem e transformação.'
  },
  {
    id: 'pinga-fogo', name: 'Exu Pinga Fogo', type: 'exu',
    primaryKingdom: 'cemiterio', secondaryKingdoms: [],
    meaning: 'Chefe do Povo do Forno (Kalunga Pequena)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê quente, Dendê, Pimentas', herbs: ['Pimenta'],
    description: 'Atuam sobre a cremação (queima do corpo para cinzas), orientando almas traumatizadas pelo fogo.'
  },
  {
    id: 'rainha-forno', name: 'Pombogira Rainha do Forno', type: 'pombagira',
    primaryKingdom: 'cemiterio', secondaryKingdoms: [],
    meaning: 'Chefe do Povo do Forno (Kalunga Pequena)',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Rosas, Pimentas, Padê', herbs: ['Arruda'],
    description: 'Expiação dos espíritos revoltados. Domínio profundo sobre o fogo transformador.'
  },
  {
    id: 'exu-caveira', name: 'Exu Caveira', type: 'exu',
    primaryKingdom: 'cemiterio', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Caveiras (Kalunga Pequena)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê de dendê, Milho, Bife mal passado, Limão', herbs: ['Aroeira'],
    description: 'Conhecedores do antigo, igualdade absoluta. Destemidos para nos dar coragem perante a vida e magias.'
  },
  {
    id: 'pombogira-caveira', name: 'Pombogira Caveira', type: 'pombagira',
    primaryKingdom: 'cemiterio', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Caveiras (Kalunga Pequena)',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Rosas, Pipoca, Velas pretas', herbs: ['Rosas vermelhas'],
    description: 'Trata dos ciclos de vida e morte, quebrando ilusões do materialismo com ética espiritual.'
  },
  {
    id: 'exu-pimenta', name: 'Exu Pimenta', type: 'exu',
    primaryKingdom: 'cemiterio', secondaryKingdoms: [],
    meaning: 'Chefe do Povo da Kalunga da Mata',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê com muitas pimentas', herbs: ['Pimenta'],
    description: 'Controlam os mortos antigos ou clandestinos em matas. Cegas e agressivas, desorientam inimigos.'
  },
  {
    id: 'exu-corcunda', name: 'Exu Corcunda', type: 'exu',
    primaryKingdom: 'cemiterio', secondaryKingdoms: [],
    meaning: 'Chefe do Povo da Lomba (Kalunga Pequena)',
    beverage: 'Cachaça', smoke: 'Charuto',
    offerings: 'Padê', herbs: ['Guiné'],
    description: 'Conduzem recém enterrados para ascensão e mascaram demandas, cegando atacantes.'
  },
  {
    id: 'exu-male', name: 'Exu Malê', type: 'exu',
    primaryKingdom: 'cemiterio', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Mirongas (Kalunga Pequena)',
    beverage: 'Vinho', smoke: 'Charuto',
    offerings: 'Padê, Ervas', herbs: ['Ervas curativas diversas'],
    description: 'Senhores dos segredos do desencarne. Antigos curandeiros de corpo e de conflitos energéticos.'
  },
  {
    id: 'rainha-mironga', name: 'Pombogira Rainha da Mironga', type: 'pombagira',
    primaryKingdom: 'cemiterio', secondaryKingdoms: [],
    meaning: 'Chefe do Povo das Mirongas (Kalunga Pequena)',
    beverage: 'Vinho', smoke: 'Cigarrilha',
    offerings: 'Flores, Pós, Perfumes', herbs: ['Artemísia'],
    description: 'Magias antigas de apaziguamento, resolução de distúrbios de forma velada e poderosa.'
  }
];
`;
fs.writeFileSync('src/data/entities.ts', entitiesData);
