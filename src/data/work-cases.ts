import type { HomeLanguage } from './home-copy';

/* Historias de trabajo en eagerworks, anonimizadas a propósito.
   Nunca van nombres de clientes, rubros, cifras exactas del negocio ni temas de personas del equipo. */
export interface WorkCase { id: string; featured?: boolean; title: string; before: string; did: string; after: string }
export interface WorkCasesCopy {
  page: string; description: string; kicker: string; h1: [string, string]; intro: string; labels: [string, string, string];
  back: string; menu: string; navLabel: string; skip: string; note: string;
  home: { title: [string, string]; sub: string; link: string };
  groups: { id: string; title: string; cases: WorkCase[] }[];
}

export const workCases: Record<HomeLanguage, WorkCasesCopy> = {
  es: {
    page: 'Mi trabajo en eagerworks',
    description: 'Once historias de Romina Caubarrere como Project Manager en eagerworks: planificación con números, producto, clientes, calidad y equipo.',
    kicker: 'mi trabajo de todos los días', h1: ['Lo que pasa entre un problema y ', 'una entrega'],
    intro: 'En mi primer año en eagerworks llegué a coordinar cuatro proyectos de software en paralelo, con clientes de Uruguay, Argentina y Estados Unidos. Estas son algunas historias, contadas sin nombres para cuidar a los clientes.',
    labels: ['Qué pasaba', 'Qué hice', 'Qué cambió'], back: 'Volver al estudio', menu: 'Menú', navLabel: 'Secciones de Mi trabajo en eagerworks', skip: 'Saltar al contenido principal',
    note: 'Todo esto fue trabajo en equipo. Acá cuento mi parte.',
    home: { title: ['Mi trabajo en ', 'eagerworks'], sub: 'tres historias de mis proyectos, sin nombres para cuidar a los clientes', link: 'Ver todas las historias' },
    groups: [
      { id: 'planificacion', title: 'Planificar con números', cases: [
        { id: 'fecha', featured: true, title: 'Una fecha que se pudiera cumplir', before: 'Faltaba poco para un lanzamiento y los sprints no estaban cerrando todo lo planificado.', did: 'Armé el plan con la velocidad real de cada persona, cruzada día por día con las licencias, y lo dejé a la vista de todo el equipo.', after: 'Vimos con números dónde no llegábamos y en qué temas sumar apoyo. El cliente tuvo una fecha realista.' },
        { id: 'arranque', title: 'De cero a listo para arrancar', before: 'Me asignaron un proyecto nuevo que empezaba a la semana siguiente.', did: 'Cargué el tablero con prioridades, dependencias y criterios de aceptación, y agendé las reuniones con el equipo y el cliente.', after: 'Al otro día el proyecto estaba listo para empezar.' }
      ] },
      { id: 'producto', title: 'Producto y clientes', cases: [
        { id: 'propuesta', featured: true, title: 'De tres ideas sueltas a un plan aprobado', before: 'Un cliente trajo tres ideas y no quería sumarlas sin saber cuánto esfuerzo llevaban.', did: 'Junté lo que veían desarrollo y diseño, y encontré un problema que esas ideas dejaban sin resolver. Llevé opciones con bocetos y una recomendación.', after: 'La propuesta se aprobó a los dos días y pasó al plan de trabajo.' },
        { id: 'competencia', title: 'Mirar afuera antes de proponer', before: 'Un producto terminaba una etapa y había que pensar la siguiente.', did: 'Analicé a la competencia y diseñé una propuesta completa, con pantallas, para poder conversar sobre algo concreto.', after: 'El cliente usó ese análisis para definir qué quería en la próxima versión.' },
        { id: 'refinar', title: 'Preguntar antes, decidir más rápido', before: 'Las dudas aparecían recién en la reunión de planificación y al cliente le costaba responder.', did: 'Empecé a diseñar las funcionalidades con anticipación y a revisarlas con desarrollo una semana antes.', after: 'Llegamos a cada demo con las preguntas resueltas y las decisiones salen más rápido.' }
      ] },
      { id: 'calidad', title: 'Calidad y datos', cases: [
        { id: 'caida', featured: true, title: 'La caída que no era', before: 'Un cliente vio en sus métricas que las visitas se habían desplomado.', did: 'Con el análisis de desarrollo, crucé dos herramientas de medición y le expliqué lo que pasaba en palabras simples.', after: 'Cada vista se había estado contando tres veces. Las visitas reales se mantenían.' },
        { id: 'antes', title: 'Encontrarlo antes que el cliente', before: 'Teníamos una demo a la tarde con una función nueva.', did: 'La probé esa mañana y la respuesta automática no llegaba. Avisé con el caso concreto.', after: 'Desarrollo encontró la causa en menos de una hora, antes de la demo.' },
        { id: 'despues', title: 'Mirar qué pasó después de lanzar', before: 'Salió una mejora grande para que un sitio apareciera más en Google.', did: 'Hice el control de resultados a las cuatro y a las ocho semanas, para decidir qué ajustar.', after: 'En unas diez semanas las páginas en Google se multiplicaron por cinco. Los clics diarios se duplicaron.' }
      ] },
      { id: 'equipo', title: 'Equipo y forma de trabajar', cases: [
        { id: 'diseno', title: 'Diseño y desarrollo al mismo ritmo', before: 'Aparecían cambios en medio del sprint porque los diseños no se revisaban a fondo antes.', did: 'Propuse mostrar avances en las dailies y aprobar en dos etapas, una general y otra técnica. También llevamos los pedidos a un canal propio.', after: 'Diseño trabaja un sprint adelante y desarrollo arranca con las definiciones que necesita.' },
        { id: 'conocimiento', title: 'Que nada dependa de una sola persona', before: 'Las definiciones empezaban a quedar en las notas personales de cada uno.', did: 'Llevé todo a un único espacio, con las minutas de más de 90 reuniones. Para quien se sumaba sin contexto, preparé una guía con glosario y capturas.', after: 'Quien entra puede aportar desde el primer día, y lo acordado se encuentra en minutos.' },
        { id: 'automatizar', title: 'Menos trabajo manual, más criterio', before: 'Una parte de la semana se iba en minutas, seguimiento de tableros y resúmenes.', did: 'Armé automatizaciones con IA para esas tareas, con alertas cuando un sprint está en riesgo. Reviso lo que generan antes de compartirlo.', after: 'Me queda más tiempo para el cliente, la planificación y el equipo.' }
      ] }
    ]
  },
  en: {
    page: 'My work at eagerworks',
    description: 'Eleven stories from Romina Caubarrere as a Project Manager at eagerworks: planning with numbers, product, clients, quality and teamwork.',
    kicker: 'my everyday work', h1: ['What happens between a problem and ', 'a delivery'],
    intro: 'In my first year at eagerworks I coordinated up to four software projects in parallel, with clients in Uruguay, Argentina and the United States. These are some of the stories, told without names to protect the clients.',
    labels: ['What was going on', 'What I did', 'What changed'], back: 'Back to the studio', menu: 'Menu', navLabel: 'My work at eagerworks sections', skip: 'Skip to main content',
    note: 'All of this was teamwork. Here I tell my part.',
    home: { title: ['My work at ', 'eagerworks'], sub: 'three stories from my projects, without names to protect the clients', link: 'See all the stories' },
    groups: [
      { id: 'planificacion', title: 'Planning with numbers', cases: [
        { id: 'fecha', featured: true, title: 'A date we could actually meet', before: 'A launch was close and sprints were not closing everything we had planned.', did: 'I built the plan from each person’s real velocity, checked day by day against time off, and kept it visible to the whole team.', after: 'The numbers showed where we would fall short and where to add support. The client got a realistic date.' },
        { id: 'arranque', title: 'From zero to ready to start', before: 'I was assigned a new project that started the following week.', did: 'I set up the board with priorities, dependencies and acceptance criteria, and scheduled the meetings with the team and the client.', after: 'The next day the project was ready to begin.' }
      ] },
      { id: 'producto', title: 'Product and clients', cases: [
        { id: 'propuesta', featured: true, title: 'From three loose ideas to an approved plan', before: 'A client brought three ideas and did not want to add them without knowing the effort.', did: 'I gathered input from development and design, and found a problem those ideas left unsolved. I brought options with sketches and a recommendation.', after: 'The proposal was approved two days later and became part of the work plan.' },
        { id: 'competencia', title: 'Looking outside before proposing', before: 'A product was closing one stage and we had to think about the next.', did: 'I analyzed the competition and designed a full proposal, with screens, so we could discuss something concrete.', after: 'The client used that analysis to define what they wanted in the next version.' },
        { id: 'refinar', title: 'Ask earlier, decide faster', before: 'Questions only came up in the planning meeting and the client struggled to answer.', did: 'I started designing features ahead of time and reviewing them with development a week earlier.', after: 'We reach each demo with the questions solved, and decisions come faster.' }
      ] },
      { id: 'calidad', title: 'Quality and data', cases: [
        { id: 'caida', featured: true, title: 'The drop that never happened', before: 'A client saw in their metrics that visits had plunged.', did: 'Using the development team’s analysis, I compared two measurement tools and explained what was going on in plain words.', after: 'Each view had been counted three times. Real visits were holding steady.' },
        { id: 'antes', title: 'Finding it before the client does', before: 'We had an afternoon demo with a new feature.', did: 'I tested it that morning and the automatic reply never arrived. I reported the exact case.', after: 'Development found the cause in under an hour, before the demo.' },
        { id: 'despues', title: 'Checking what happened after launch', before: 'A big improvement went live to help a site show up more on Google.', did: 'I reviewed the results at four and eight weeks to decide what to adjust.', after: 'In about ten weeks, pages on Google grew fivefold. Daily clicks doubled.' }
      ] },
      { id: 'equipo', title: 'Team and ways of working', cases: [
        { id: 'diseno', title: 'Design and development in step', before: 'Changes appeared mid-sprint because designs were not reviewed in depth beforehand.', did: 'I proposed showing progress in dailies and approving in two stages, one general and one technical. We also moved requests to their own channel.', after: 'Design works one sprint ahead and development starts with the definitions it needs.' },
        { id: 'conocimiento', title: 'Nothing should depend on one person', before: 'Definitions were starting to live in each person’s own notes.', did: 'I moved everything to a single space, with notes from more than 90 meetings. For someone joining without context, I prepared a guide with a glossary and screenshots.', after: 'New people can contribute from day one, and agreements are found in minutes.' },
        { id: 'automatizar', title: 'Less manual work, more judgment', before: 'Part of the week went into meeting notes, board tracking and summaries.', did: 'I built AI automations for those tasks, with alerts when a sprint is at risk. I review what they produce before sharing it.', after: 'I have more time for the client, planning and the team.' }
      ] }
    ]
  },
  pt: {
    page: 'Meu trabalho na eagerworks',
    description: 'Onze histórias de Romina Caubarrere como Project Manager na eagerworks: planejamento com números, produto, clientes, qualidade e equipe.',
    kicker: 'meu trabalho de todos os dias', h1: ['O que acontece entre um problema e ', 'uma entrega'],
    intro: 'No meu primeiro ano na eagerworks cheguei a coordenar quatro projetos de software em paralelo, com clientes do Uruguai, da Argentina e dos Estados Unidos. Estas são algumas histórias, contadas sem nomes para proteger os clientes.',
    labels: ['O que acontecia', 'O que eu fiz', 'O que mudou'], back: 'Voltar ao estúdio', menu: 'Menu', navLabel: 'Seções de Meu trabalho na eagerworks', skip: 'Pular para o conteúdo principal',
    note: 'Tudo isso foi trabalho em equipe. Aqui conto a minha parte.',
    home: { title: ['Meu trabalho na ', 'eagerworks'], sub: 'três histórias dos meus projetos, sem nomes para proteger os clientes', link: 'Ver todas as histórias' },
    groups: [
      { id: 'planificacion', title: 'Planejar com números', cases: [
        { id: 'fecha', featured: true, title: 'Uma data que desse para cumprir', before: 'Faltava pouco para um lançamento e os sprints não estavam fechando tudo o que foi planejado.', did: 'Montei o plano com a velocidade real de cada pessoa, cruzada dia a dia com as folgas, e deixei tudo visível para a equipe.', after: 'Vimos com números onde não chegaríamos e em quais temas somar apoio. O cliente teve uma data realista.' },
        { id: 'arranque', title: 'Do zero a pronto para começar', before: 'Recebi um projeto novo que começava na semana seguinte.', did: 'Montei o quadro com prioridades, dependências e critérios de aceitação, e agendei as reuniões com a equipe e o cliente.', after: 'No dia seguinte o projeto estava pronto para começar.' }
      ] },
      { id: 'producto', title: 'Produto e clientes', cases: [
        { id: 'propuesta', featured: true, title: 'De três ideias soltas a um plano aprovado', before: 'Um cliente trouxe três ideias e não queria incluí-las sem saber o esforço.', did: 'Reuni a visão de desenvolvimento e design, e encontrei um problema que essas ideias deixavam sem solução. Levei opções com esboços e uma recomendação.', after: 'A proposta foi aprovada em dois dias e entrou no plano de trabalho.' },
        { id: 'competencia', title: 'Olhar para fora antes de propor', before: 'Um produto encerrava uma etapa e era preciso pensar na seguinte.', did: 'Analisei a concorrência e desenhei uma proposta completa, com telas, para conversar sobre algo concreto.', after: 'O cliente usou essa análise para definir o que queria na próxima versão.' },
        { id: 'refinar', title: 'Perguntar antes, decidir mais rápido', before: 'As dúvidas só apareciam na reunião de planejamento e o cliente tinha dificuldade para responder.', did: 'Comecei a desenhar as funcionalidades com antecedência e a revisá-las com desenvolvimento uma semana antes.', after: 'Chegamos a cada demo com as perguntas resolvidas e as decisões saem mais rápido.' }
      ] },
      { id: 'calidad', title: 'Qualidade e dados', cases: [
        { id: 'caida', featured: true, title: 'A queda que não existiu', before: 'Um cliente viu nas métricas que as visitas tinham despencado.', did: 'Com a análise de desenvolvimento, cruzei duas ferramentas de medição e expliquei o que acontecia em palavras simples.', after: 'Cada visualização tinha sido contada três vezes. As visitas reais se mantinham.' },
        { id: 'antes', title: 'Encontrar antes do cliente', before: 'Tínhamos uma demo à tarde com uma função nova.', did: 'Testei naquela manhã e a resposta automática não chegava. Avisei com o caso concreto.', after: 'Desenvolvimento encontrou a causa em menos de uma hora, antes da demo.' },
        { id: 'despues', title: 'Ver o que aconteceu depois de lançar', before: 'Saiu uma melhoria grande para que um site aparecesse mais no Google.', did: 'Acompanhei os resultados em quatro e em oito semanas, para decidir o que ajustar.', after: 'Em cerca de dez semanas as páginas no Google se multiplicaram por cinco. Os cliques diários dobraram.' }
      ] },
      { id: 'equipo', title: 'Equipe e forma de trabalhar', cases: [
        { id: 'diseno', title: 'Design e desenvolvimento no mesmo ritmo', before: 'Apareciam mudanças no meio do sprint porque os designs não eram revisados a fundo antes.', did: 'Propus mostrar avanços nas dailies e aprovar em duas etapas, uma geral e outra técnica. Também levamos os pedidos para um canal próprio.', after: 'Design trabalha um sprint à frente e desenvolvimento começa com as definições de que precisa.' },
        { id: 'conocimiento', title: 'Que nada dependa de uma só pessoa', before: 'As definições começavam a ficar nas anotações pessoais de cada um.', did: 'Levei tudo para um único espaço, com as atas de mais de 90 reuniões. Para quem chegava sem contexto, preparei um guia com glossário e capturas.', after: 'Quem entra pode contribuir desde o primeiro dia, e o combinado se encontra em minutos.' },
        { id: 'automatizar', title: 'Menos trabalho manual, mais critério', before: 'Uma parte da semana ia para atas, acompanhamento de quadros e resumos.', did: 'Criei automações com IA para essas tarefas, com alertas quando um sprint está em risco. Reviso o que elas geram antes de compartilhar.', after: 'Sobra mais tempo para o cliente, o planejamento e a equipe.' }
      ] }
    ]
  }
};
