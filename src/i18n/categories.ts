import type { Locale } from './config';

type Topic = Record<Locale, { slug: string; label: string; summary: string }>;

// Slugs remain stable when editors change the visible labels.
const topics: Topic[] = [
  {
    es: { slug: 'agentes', label: 'Agentes de IA', summary: '¿Qué tareas puedes delegar a un agente? Sigue la evolución de OpenClaw y descubre cómo se usa en proyectos reales.' },
    en: { slug: 'agents', label: 'AI agents', summary: 'Which tasks can you delegate to an AI agent? Follow the evolution of OpenClaw and see how it works in real projects.' },
    pt: { slug: 'agentes', label: 'Agentes de IA', summary: 'Quais tarefas você pode delegar a um agente de IA? Acompanhe a evolução do OpenClaw e veja como ele funciona na prática.' }
  },
  {
    es: { slug: 'comunidad', label: 'Comunidad', summary: 'Conoce a los jóvenes que aprenden a crear con inteligencia artificial en Medellín y las iniciativas que los reúnen.' },
    en: { slug: 'community', label: 'Community', summary: 'Meet young creators learning to use AI in Medellín and explore the community projects that bring them together.' },
    pt: { slug: 'comunidade', label: 'Comunidade', summary: 'Conheça os jovens que aprendem a criar com inteligência artificial em Medellín e as iniciativas que os reúnem.' }
  },
  {
    es: { slug: 'conferencias', label: 'Conferencias', summary: 'Ideas de mis charlas sobre programación, desde cómo elegir un primer lenguaje hasta cómo retomar el aprendizaje después de una pausa.' },
    en: { slug: 'conferences', label: 'Talks', summary: 'Notes from my talks on learning to code, from choosing a first programming language to starting again after a break.' },
    pt: { slug: 'conferencias', label: 'Conferências', summary: 'Ideias das minhas palestras sobre programação, desde a escolha da primeira linguagem até a retomada dos estudos após uma pausa.' }
  },
  {
    es: { slug: 'css', label: 'CSS', summary: 'Explora herramientas gratuitas para crear interfaces con Tailwind CSS y encontrar componentes para tu próxima página web.' },
    en: { slug: 'css', label: 'CSS', summary: 'Explore free tools for building interfaces with Tailwind CSS and finding components for your next website.' },
    pt: { slug: 'css', label: 'CSS', summary: 'Explore ferramentas gratuitas para criar interfaces com Tailwind CSS e encontrar componentes para seu próximo site.' }
  },
  {
    es: { slug: 'desarrollo-de-software', label: 'Desarrollo de software', summary: 'Del presupuesto de un MVP a las pruebas antes del lanzamiento. Aprende a definir el alcance y a revisar una aplicación creada con IA.' },
    en: { slug: 'software-development', label: 'Software development', summary: 'From estimating an MVP to testing before launch, learn how to define scope and review an application built with AI.' },
    pt: { slug: 'desenvolvimento-de-software', label: 'Desenvolvimento de software', summary: 'Do orçamento de um MVP aos testes antes do lançamento, veja como definir o escopo e revisar uma aplicação criada com IA.' }
  },
  {
    es: { slug: 'educacion', label: 'Educación', summary: 'Encuentra un punto de partida para aprender a programar y conoce experiencias de formación en tecnología con jóvenes de Medellín.' },
    en: { slug: 'education', label: 'Education', summary: 'Find a starting point for learning to code and see how young people in Medellín are getting hands-on experience with technology.' },
    pt: { slug: 'educacao', label: 'Educação', summary: 'Descubra por onde começar a programar e conheça experiências de formação em tecnologia com jovens de Medellín.' }
  },
  {
    es: { slug: 'git', label: 'Git', summary: 'Usa Gitmoji desde la terminal para distinguir correcciones, nuevas funciones y cambios de documentación en el historial de Git.' },
    en: { slug: 'git', label: 'Git', summary: 'Use Gitmoji from the command line to distinguish bug fixes, new features and documentation updates in your Git history.' },
    pt: { slug: 'git', label: 'Git', summary: 'Use o Gitmoji no terminal para identificar correções, novos recursos e mudanças na documentação no histórico do Git.' }
  },
  {
    es: { slug: 'github', label: 'GitHub', summary: 'Recupera espacio en disco al revisar las dependencias locales de proyectos de JavaScript que descargaste de GitHub.' },
    en: { slug: 'github', label: 'GitHub', summary: 'Reclaim disk space by reviewing local dependencies in JavaScript projects you have downloaded from GitHub.' },
    pt: { slug: 'github', label: 'GitHub', summary: 'Recupere espaço em disco ao revisar as dependências locais de projetos JavaScript que você baixou do GitHub.' }
  },
  {
    es: { slug: 'herramientas', label: 'Herramientas', summary: 'Así uso Search Console para investigar caídas de tráfico y herramientas de IA para producir videos cortos.' },
    en: { slug: 'tools', label: 'Tools', summary: 'See how I investigate traffic drops in Search Console and use AI tools to produce short videos for social media.' },
    pt: { slug: 'ferramentas', label: 'Ferramentas', summary: 'Veja como investigo quedas de tráfego no Search Console e uso ferramentas de IA para produzir vídeos curtos.' }
  },
  {
    es: { slug: 'hospedaje', label: 'Hospedaje web', summary: '¿Dónde alojar tu primera página? Sigue el proceso de configurar un sitio de WordPress en un servicio de hospedaje web.' },
    en: { slug: 'lodging', label: 'Web hosting', summary: 'Where should you host your first website? Follow the process of setting up a WordPress site with a web hosting provider.' },
    pt: { slug: 'alojamento', label: 'Hospedagem de sites', summary: 'Onde hospedar seu primeiro site? Acompanhe o processo de configuração de um site WordPress em um serviço de hospedagem.' }
  },
  {
    es: { slug: 'hostgator', label: 'HostGator', summary: 'Conoce el flujo de creación de un sitio con HostGator y las opciones de inteligencia artificial integradas en WordPress.' },
    en: { slug: 'hostgator', label: 'HostGator', summary: 'Walk through the HostGator website setup process and explore the AI features available when creating a WordPress site.' },
    pt: { slug: 'hostgator', label: 'HostGator', summary: 'Conheça as etapas de criação de um site com a HostGator e os recursos de inteligência artificial integrados ao WordPress.' }
  },
  {
    es: { slug: 'ia', label: 'Inteligencia artificial', summary: 'Prueba modelos en tu teléfono, automatiza tareas con agentes y revisa el código de aplicaciones creadas con IA antes de publicarlas.' },
    en: { slug: 'ai', label: 'Artificial intelligence', summary: 'Try models on your phone, automate tasks with agents and review the code of AI-built applications before shipping them.' },
    pt: { slug: 'ia', label: 'Inteligência artificial', summary: 'Teste modelos no celular, automatize tarefas com agentes e revise o código de aplicações criadas com IA antes de publicá-las.' }
  },
  {
    es: { slug: 'imagenes', label: 'Imágenes con IA', summary: 'Aprende a combinar una foto de referencia y un prompt para crear una imagen personalizada con la Copa del Mundo en LEGO.' },
    en: { slug: 'images', label: 'AI images', summary: 'Learn how to combine a reference photo and a prompt to create a personalized image with a LEGO World Cup trophy.' },
    pt: { slug: 'imagens', label: 'Imagens com IA', summary: 'Aprenda a combinar uma foto de referência e um prompt para criar uma imagem personalizada com a taça da Copa do Mundo em LEGO.' }
  },
  {
    es: { slug: 'javascript', label: 'JavaScript', summary: 'Practica con arreglos, funciones y palíndromos en JavaScript. Explora ejemplos de código y herramientas para tus proyectos.' },
    en: { slug: 'javascript', label: 'JavaScript', summary: 'Practice working with arrays, functions and palindromes in JavaScript. Explore code examples and tools for your projects.' },
    pt: { slug: 'javascript', label: 'JavaScript', summary: 'Pratique com arrays, funções e palíndromos em JavaScript. Explore exemplos de código e ferramentas para seus projetos.' }
  },
  {
    es: { slug: 'moviles', label: 'Dispositivos móviles', summary: 'Instala Gemma 4 en iPhone o Android y aprende a ejecutar un modelo de inteligencia artificial sin conexión a Internet.' },
    en: { slug: 'mobile', label: 'Mobile devices', summary: 'Install Gemma 4 on an iPhone or Android device and learn how to run an AI model on your phone without an internet connection.' },
    pt: { slug: 'mobile', label: 'Dispositivos móveis', summary: 'Instale o Gemma 4 no iPhone ou Android e aprenda a executar um modelo de inteligência artificial no celular sem internet.' }
  },
  {
    es: { slug: 'node', label: 'Node.js', summary: 'Configura Node.js con NVM en Ubuntu y libera espacio en tu equipo al eliminar dependencias de proyectos que ya no utilizas.' },
    en: { slug: 'node', label: 'Node.js', summary: 'Set up Node.js with NVM on Ubuntu and free up disk space by removing local dependencies from projects you no longer use.' },
    pt: { slug: 'node', label: 'Node.js', summary: 'Configure o Node.js com NVM no Ubuntu e libere espaço em disco removendo dependências de projetos que você não usa mais.' }
  },
  {
    es: { slug: 'open-source', label: 'Código abierto', summary: 'Explora proyectos de código abierto que puedes adaptar, desde la plantilla EV0 para Astro hasta el agente de IA OpenClaw.' },
    en: { slug: 'open-source', label: 'Open source', summary: 'Explore open source projects you can adapt, from the EV0 theme for Astro to the OpenClaw AI agent.' },
    pt: { slug: 'codigo-aberto', label: 'Código aberto', summary: 'Explore projetos de código aberto que você pode adaptar, desde o tema EV0 para Astro até o agente de IA OpenClaw.' }
  },
  {
    es: { slug: 'openclaw', label: 'OpenClaw', summary: 'Descubre cómo funciona OpenClaw en la práctica y qué conviene evaluar antes de delegar tareas a un agente de IA.' },
    en: { slug: 'openclaw', label: 'OpenClaw', summary: 'Find out how OpenClaw works in practice and what to evaluate before handing everyday tasks over to an AI agent.' },
    pt: { slug: 'openclaw', label: 'OpenClaw', summary: 'Descubra como o OpenClaw funciona na prática e o que avaliar antes de delegar tarefas do dia a dia a um agente de IA.' }
  },
  {
    es: { slug: 'others', label: 'Más temas', summary: 'Recorre el archivo personal de Oscar Barajas con experiencias de desarrollo, recomendaciones de libros y relatos de la comunidad tecnológica.' },
    en: { slug: 'others', label: 'More topics', summary: 'Browse the personal archive of Oscar Barajas for developer experiences, book recommendations and stories from the tech community.' },
    pt: { slug: 'others', label: 'Outros temas', summary: 'Explore o arquivo pessoal de Oscar Barajas com experiências de desenvolvimento, recomendações de livros e histórias da comunidade de tecnologia.' }
  },
  {
    es: { slug: 'productos', label: 'Productos digitales', summary: 'Antes de comprar un dominio .com, revisa las ofertas, las opciones de privacidad y la gestión de DNS en Namecheap.' },
    en: { slug: 'products', label: 'Digital products', summary: 'Before buying a .com domain, explore pricing, privacy options and DNS management in the Namecheap dashboard.' },
    pt: { slug: 'produtos', label: 'Produtos digitais', summary: 'Antes de comprar um domínio .com, confira as ofertas, as opções de privacidade e o gerenciamento de DNS na Namecheap.' }
  },
  {
    es: { slug: 'python', label: 'Python', summary: 'Configura Python en macOS Sonoma con Homebrew y pyenv. Aprende a elegir una versión y comprueba cuál usa tu terminal.' },
    en: { slug: 'python', label: 'Python', summary: 'Set up Python on macOS Sonoma with Homebrew and pyenv. Learn how to choose a version and check which one your terminal uses.' },
    pt: { slug: 'python', label: 'Python', summary: 'Configure o Python no macOS Sonoma com Homebrew e pyenv. Aprenda a escolher uma versão e confira qual delas o terminal usa.' }
  },
  {
    es: { slug: 'robot', label: 'Robots y automatización', summary: '¿Qué hay detrás de las promesas de dinero fácil con IA? Una mirada crítica al entusiasmo por automatizar el trabajo.' },
    en: { slug: 'robot', label: 'Robots and automation', summary: 'What lies behind promises of easy money with AI? A critical look at the rush to automate work and the effort it takes.' },
    pt: { slug: 'robo', label: 'Robôs e automação', summary: 'O que existe por trás das promessas de dinheiro fácil com IA? Uma visão crítica sobre a corrida para automatizar o trabalho.' }
  },
  {
    es: { slug: 'terminal', label: 'Terminal', summary: 'Prepara la línea de comandos en Windows 11 con Warp y WSL 2 para trabajar con herramientas de desarrollo y Linux.' },
    en: { slug: 'terminal', label: 'Terminal', summary: 'Set up your command line on Windows 11 with Warp and WSL 2 to work with Linux and development tools.' },
    pt: { slug: 'terminal', label: 'Terminal', summary: 'Prepare a linha de comando no Windows 11 com Warp e WSL 2 para usar Linux e ferramentas de desenvolvimento.' }
  },
  {
    es: { slug: 'themes', label: 'Temas y plantillas', summary: 'Encuentra inspiración para tu portafolio, explora una plantilla de Astro y personaliza el aspecto de tu terminal.' },
    en: { slug: 'themes', label: 'Themes and templates', summary: 'Find inspiration for your portfolio, explore a blog theme for Astro and customize the look of your terminal.' },
    pt: { slug: 'temas', label: 'Temas e modelos', summary: 'Encontre inspiração para seu portfólio, explore um tema de blog para Astro e personalize a aparência do terminal.' }
  },
  {
    es: { slug: 'tutorial', label: 'Tutoriales', summary: 'Sigue los pasos para transformar una fotografía con IA y adaptar el texto de ejemplo para crear tu propia escena.' },
    en: { slug: 'tutorial', label: 'Tutorials', summary: 'Follow a step-by-step example of transforming a photo with AI and adapting the sample prompt to create your own scene.' },
    pt: { slug: 'tutorial', label: 'Tutoriais', summary: 'Siga o passo a passo para transformar uma fotografia com IA e adaptar o texto do exemplo para criar sua própria cena.' }
  },
  {
    es: { slug: 'vibecoding', label: 'Vibe coding', summary: 'Descubre qué significa programar con IA en modo conversacional y qué riesgos debes revisar al pasar del prototipo a producción.' },
    en: { slug: 'vibecoding', label: 'Vibe coding', summary: 'Explore what it means to build software by talking to an AI and which risks to review when moving from prototype to production.' },
    pt: { slug: 'vibecoding', label: 'Vibe coding', summary: 'Entenda o que é programar conversando com uma IA e quais riscos avaliar ao levar um protótipo para produção.' }
  },
  {
    es: { slug: 'warp', label: 'Warp', summary: 'Instala Warp en Windows 11 y conoce las funciones de inteligencia artificial que puedes utilizar desde la terminal.' },
    en: { slug: 'warp', label: 'Warp', summary: 'Install Warp on Windows 11 and discover the AI features you can use directly from the command line.' },
    pt: { slug: 'warp', label: 'Warp', summary: 'Instale o Warp no Windows 11 e conheça os recursos de inteligência artificial disponíveis na linha de comando.' }
  },
  {
    es: { slug: 'web', label: 'Creación de sitios web', summary: 'Aprende a publicar una página web con WordPress y herramientas de IA, desde la configuración inicial hasta la creación del contenido.' },
    en: { slug: 'web', label: 'Website creation', summary: 'Learn how to publish a website with WordPress and AI tools, from the initial setup to creating your page content.' },
    pt: { slug: 'rede', label: 'Criação de sites', summary: 'Aprenda a publicar um site com WordPress e ferramentas de IA, desde a configuração inicial até a criação do conteúdo.' }
  },
  {
    es: { slug: 'windows', label: 'Windows', summary: 'Convierte Windows 11 en un entorno de desarrollo con Linux. Explora las guías de instalación de WSL 2 y la terminal Warp.' },
    en: { slug: 'windows', label: 'Windows', summary: 'Turn Windows 11 into a Linux development environment. Explore installation guides for WSL 2 and the Warp terminal.' },
    pt: { slug: 'windows', label: 'Windows', summary: 'Transforme o Windows 11 em um ambiente de desenvolvimento com Linux. Confira os guias de instalação do WSL 2 e do terminal Warp.' }
  },
  {
    es: { slug: 'youtube', label: 'YouTube', summary: 'Aprende a crear subtítulos para YouTube con Whisper y sigue tutoriales en video para configurar tu entorno de desarrollo.' },
    en: { slug: 'youtube', label: 'YouTube', summary: 'Learn how to create YouTube subtitles with Whisper and follow video tutorials to customize your development environment.' },
    pt: { slug: 'youtube', label: 'YouTube', summary: 'Aprenda a criar legendas para o YouTube com Whisper e siga tutoriais em vídeo para configurar seu ambiente de desenvolvimento.' }
  }
];

export const getTopic = (locale: Locale, slug: string) =>
  topics.find(entry => entry[locale].slug === slug);
