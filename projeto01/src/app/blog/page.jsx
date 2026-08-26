import Link from "next/link";
import "./blog.css";

export default function blog(){
const noticias = [
      {
       id:1,
       titulo:"GTA 6 é adiado de novo: novo lançamento fica para 19 de novembro de 2026",

       noticia: "A Rockstar Games confirmou um novo adiamento de Grand Theft Auto VI, que agora chega às lojas em 19 de novembro de 2026, seis meses depois da data anterior, prevista para maio. O estúdio publicou um comunicado se desculpando pela espera extra, explicando que o tempo adicional será usado para entregar o nível de polimento que os jogadores esperam do jogo mais aguardado da história dos games.\n Durante a teleconferência trimestral com investidores, o CEO da Take-Two Interactive, Strauss Zelnick, reforçou a confiança da empresa no projeto, afirmando que o resultado final será uma experiência de entretenimento em um patamar inédito. Esse é o segundo grande atraso do título: originalmente cogitado para o fim de 2025, GTA 6 já havia sido remarcado para 26 de maio de 2026 antes de receber essa nova data.\n Enquanto isso, rumores recentes indicam que os IDs digitais do jogo já teriam aparecido no banco de dados da PlayStation Store, um movimento que costuma anteceder a abertura de pré-vendas — o que pode ser o primeiro sinal concreto de que a data de novembro está mesmo confirmada.",

        fonte:"TechRadar, Notebookcheck"
      },
      {
       id:2,
       titulo: "Pesquisa mostra que boa parte dos brasileiros topa pagar até R$ 600 por GTA 6",

       noticia:"Um levantamento da consultoria Go Gamers, que ouviu 1.200 jogadores brasileiros, revelou que 33,2% dos entrevistados consideram justo pagar o equivalente a US$ 100 por Grand Theft Auto VI, mesmo diante da renda média mensal do país, estimada em cerca de R$ 3.350. Uma parcela significativa do público disse estar dispensada a desembolsar entre R$ 500 e R$ 600 pelo jogo, e cerca de metade dos participantes afirmou já estar se planejando financeiramente para comprá-lo assim que for lançado.\n O estudo aponta que essa disposição em gastar mais do que o habitual reflete o desejo dos jogadores de fazerem parte de um fenômeno cultural, mesmo em um mercado onde o poder de compra é mais restrito e onde jogos como Death Stranding 2 já chegaram a custar valores elevados em dólar. A expectativa é que o lançamento de GTA 6 funcione como um novo patamar de referência de preço para toda a indústria, inclusive no Brasil.",

       fonte: "Notebookcheck"
      },
      {
       id:3,
       titulo: "Crise global de memória RAM ameaça adiar o PlayStation 6 para 2028 ou 2029",

       noticia:"A escalada nos preços dos chips de memória RAM, turbinada pela demanda das gigantes de inteligência artificial por componentes para data centers, pode forçar a Sony a empurrar o lançamento do PlayStation 6 para 2028 ou até 2029. Segundo reportagem da Bloomberg, a fabricante japonesa estaria reavaliando internamente sua estratégia de hardware, o que representaria uma guinada em relação às expectativas anteriores, que apontavam para o fim de 2027.\nDe acordo com a consultoria Counterpoint Research, o preço dos chips de RAM subiu cerca de 600% no último ano, e a Trendforce projeta que os valores podem dobrar apenas no primeiro trimestre de 2026. Um vazamento anterior indicava que o PS6 traria 30 GB de memória GDDR7, praticamente o dobro do que o PS5 oferece hoje — o que tornaria o console ainda mais vulnerável à alta de preços dos componentes.\nAdiar o lançamento evitaria repassar o custo extra ao consumidor logo de cara, mas quebraria o ciclo tradicional de sete anos que a Sony costuma seguir entre gerações de consoles.",

       fonte:"Notebookcheck, Yahoo Finance/Bloomberg"
      },
      {
       id:4,
       titulo: "Apesar da crise de RAM, vazador acredita que PS6 ainda mira o Natal de 2027",

       noticia:"Nem todo mundo concorda que o PlayStation 6 vai atrasar tanto assim. O youtuber Moore's Law Is Dead, conhecido por vazamentos relacionados às APUs customizadas que equiparão os consoles de próxima geração, afirmou que a Sony dificilmente abandonará seu cronograma original. Segundo ele, seria mais caro atrasar o lançamento do que simplesmente arcar com um preço mais alto nos primeiros meses de vida do console.\nO vazador diz ter tido acesso a cláusulas de contratos da Sony com a AMD e a TSMC que mencionam o segundo trimestre de 2027 como janela de produção. Caso a empresa não cumpra essa data, correria o risco de perder sua reserva de capacidade de manufatura em processo de 3 nanômetros — o que tornaria um adiamento ainda mais custoso do que simplesmente absorver o encarecimento da memória.\nA expectativa geral do mercado, portanto, segue dividida entre um lançamento ainda em 2027 e um adiamento para 2028, com a hipótese de 2029 sendo tratada como cenário extremo.",

       fonte:"Notebookcheck"
      },
      {
       id:5,
       titulo: "Asha Sharma assume a Xbox e promete rejeitar 'lixo' gerado por inteligência artificial",

       noticia: "Depois da aposentadoria de Phil Spencer, que liderou a Xbox por 12 anos dentro dos 38 que passou na Microsoft, a executiva Asha Sharma assumiu oficialmente como CEO da divisão de games da empresa em 23 de fevereiro de 2026. Ex-presidente da divisão CoreAI da Microsoft e antiga COO da Instacart, Sharma chegou ao cargo em meio a desconfiança de parte da comunidade gamer, que temia uma guinada forte da Xbox rumo à inteligência artificial generativa.\nEm entrevistas concedidas após assumir o posto, a nova CEO afirmou que sua prioridade é devolver a Xbox ao espírito que fundou a marca, destacando que os jogos são e sempre serão obra humana. Ela declarou publicamente que a empresa não vai inundar seu ecossistema com conteúdo sem alma gerado por IA, buscando acalmar os ânimos dos fãs mais céticos.\nSharma também sinalizou que devem vir novidades sobre hardware em breve, embora não tenha cravado datas, e reforçou que quer levar os jogos da Xbox a jogadores que hoje não têm um console da marca.",

       fonte:"TechRadar, Tom's Guide, Notebookcheck"
      },
      {
       id:6,
       titulo: "Samsung leva final mundial da PlayGalaxy Cup para a Gamescom 2026",

       noticia:"A Samsung confirmou presença na Gamescom 2026, que acontece em Colônia, na Alemanha, entre os dias 26 e 30 de agosto, sob o tema 'Games Spark Excitement for the Future'. O evento, considerado a maior feira de games do mundo, reúne cerca de 1.500 empresas de software, hardware e conteúdo do universo gamer, e recebeu 360 mil visitantes na edição anterior.\nComo parte de sua participação, a Samsung vai sediar nos dias 27 e 28 de agosto a final mundial da PlayGalaxy Cup, torneio global voltado a demonstrar o desempenho dos smartphones Galaxy em jogos mobile. A disputa começa com uma partida especial de PUBG Mobile entre influenciadores globais de games, seguida pela final entre dez equipes que se classificaram através de cinco eliminatórias regionais: América do Norte, América Latina, Europa, Sudeste Asiático e Sudoeste Asiático.\nO evento reforça a estratégia da Samsung de se posicionar como ponte entre diferentes plataformas de jogos, da tela do celular aos monitores de alta performance.",
 
       fonte:"Samsung Newsroom Brasil"
      },
      {
       id:7,
       titulo: "Elden Ring: Tarnished Edition mostra evolução técnica após anos de dor de cabeça no Switch 2",

       noticia:"A versão exclusiva de Elden Ring para o Nintendo Switch 2, batizada de Tarnished Edition, vive um verdadeiro vaivém desde que foi anunciada. Revelada em abril de 2025 com previsão inicial de lançamento ainda naquele ano, a versão sofreu forte crítica após demonstrações na Gamescom 2025, quando a taxa de quadros despencava visivelmente em áreas abertas — a ponto de a imprensa especializada descrever a experiência como um desastre.\nDiante dos problemas, a FromSoftware optou por adiar o lançamento para 2026, citando a necessidade de ajustes de performance. Desde então, builds mais recentes mostradas em eventos como a PAX West e a GDC indicam evolução real: testes recentes chegaram a apontar desempenho em modo portátil superior ao do Steam Deck em alguns trechos.\nApesar da melhora, nem a FromSoftware nem a Bandai Namco cravaram uma data exata de lançamento até agora — a expectativa é que o anúncio oficial aconteça em algum momento de 2026, conforme a própria editora reforçou em relatórios recentes a investidores.",

       fonte:"TechRadar, Notebookcheck"
      },
      {
       id:8,
       titulo: "Agosto de 2026 chega recheado de lançamentos para PC e consoles",

       noticia:"O calendário de lançamentos de agosto de 2026 mistura grandes apostas comerciais e propostas mais autorais. Um dos destaques do mês é a estreia de MARVEL Tokon: Fighting Souls, jogo de luta ambientado no universo dos quadrinhos da Marvel, que chega no dia 6 de agosto para PlayStation 5 e PC. O mês também recebe Metal Gear Solid Master Collection Vol. 2, reunindo remasterizações de clássicos da saga stealth, além de Star Wars: Zero Company e Resonance: A Plague Tale Legacy.\nPara quem busca experiências mais tranquilas, o mês também traz opções como Capy Castaway e Big Walk, jogos indies com propostas mais relaxantes e conceituais. A diversidade do calendário reflete uma tendência já observada ao longo de 2026: o segundo semestre do ano concentra boa parte dos lançamentos de peso da indústria, obrigando jogadores a organizar o backlog e liberar espaço de armazenamento.\nA convivência entre gerações de consoles — com o Nintendo Switch 2 ao lado de PlayStation 5 e da linha Xbox Series — também amplia as possibilidades de design dos estúdios, que hoje conseguem mirar simultaneamente hardwares mais antigos e mais modernos.",

       fonte:"Adrenaline, Feede Digno"
      },
      {
       id:9,
       titulo: "Madden NFL 27 aposta em inteligência artificial para melhorar física das partidas",

       noticia:"A EA Sports lançou em agosto de 2026 uma nova edição de sua franquia anual de simulação de futebol americano, Madden NFL 27. A principal promessa do título é o avanço da inteligência artificial que controla o comportamento dos jogadores em campo, aliado a melhorias na física das jogadas, área historicamente criticada pelos fãs da série ao longo dos anos.\nO lançamento acontece em um momento de transição tecnológica no mercado de consoles, com o Nintendo Switch 2 dividindo espaço com PlayStation 5 e Xbox Series, o que amplia o público-alvo de simuladores esportivos anuais como Madden. A atualização da fórmula do jogo busca responder às críticas recorrentes sobre a repetição de mecânicas de uma edição para outra, um desafio comum a franquias esportivas que precisam entregar novidades relevantes todos os anos sem alterar radicalmente a base que já funciona.",
        
       fonte:"Mix Vale"
      },
      {
       id:10,
       titulo: "PC segue como plataforma preferida para grande maioria dos lançamentos de agosto",

       noticia:"Um levantamento sobre o calendário de lançamentos de agosto de 2026 reforça uma tendência que já vem se consolidando nos últimos anos: o computador continua recebendo a esmagadora maioria dos jogos que chegam ao mercado, um reflexo direto da forma como plataformas de distribuição digital garantem acesso imediato às novidades do setor, sem depender de fabricação física ou logística de consoles.\nEssa centralidade do PC convive com uma disputa cada vez mais acirrada entre publishers, que buscam maximizar o alcance de seus jogos oferecendo versões tanto para consoles mais antigos quanto para hardwares de ponta, como o próprio Nintendo Switch 2. A estratégia visa atender tanto jogadores que ainda não migraram para a nova geração quanto entusiastas que já têm acesso às tecnologias mais recentes, ampliando a base de consumidores potenciais para cada lançamento.\nO cenário evidencia como a fragmentação de plataformas, antes vista como um desafio para as desenvolvedoras, hoje é tratada como parte da estratégia comercial padrão da indústria.",

      fonte:"Mix Vale"
      }
    ];
  }
  {
    return (
    <>
      {noticias.map((noticia, idx) => {
        return (
          <CardNoticia
            key={idx}
            titulo={noticia.titulo}
            noticia={noticia.noticia}
            fonte={noticia.fonte}
          />
        );
      })}
    </>
  );
}