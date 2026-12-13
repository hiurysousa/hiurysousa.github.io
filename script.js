/* ==========================================================================
   Hiury Sousa — Portfolio Interactions
   - Full-bleed infinite book shelf (drag + smooth loop + grayscale-to-color)
   - Favorite albums exhibition (iTunes high-res cover hydration + fallback)
   - Bilingual PT-BR / EN switcher
   ========================================================================== */

(() => {
  const BOOKS = [
    {
      title: "Entendendo Algoritmos",
      author: "Aditya Bhargava",
      isbns: ["9788575225639", "9781617292231"],
      accent: "#3d2c5e",
      code: "01"
    },
    {
      title: "Carta ao Pai",
      author: "Franz Kafka",
      coverUrls: [
        "https://m.media-amazon.com/images/I/61MUzEngavL._SY522_.jpg",
        "https://m.media-amazon.com/images/I/61MUzEngavL._SL1500_.jpg"
      ],
      isbns: ["9788525413567"],
      accent: "#4a3228",
      code: "02"
    },
    {
      title: "Helena",
      author: "Machado de Assis",
      coverUrls: [
        "https://m.media-amazon.com/images/I/61KDbIA7t6L._SY522_.jpg",
        "https://m.media-amazon.com/images/I/61KDbIA7t6L._SL1360_.jpg"
      ],
      isbns: ["9786555522525"],
      accent: "#2d4338",
      code: "03"
    },
    {
      title: "Macbeth",
      author: "William Shakespeare",
      coverUrls: [
        "https://www.lpm.com.br/livros/imagens/macbeth_nova_9788525410245_hd.jpg",
        "https://www.lpm.com.br/livros/Imagens/macbeth_nova_9788525410245_g.jpg"
      ],
      isbns: ["9788525410245"],
      accent: "#5b1e24",
      code: "04"
    },
    {
      title: "Essencialismo",
      author: "Greg McKeown",
      isbns: ["9788543102146", "9780804137386"],
      accent: "#2f3d4c",
      code: "05"
    },
    {
      title: "O Poder do Hábito",
      author: "Charles Duhigg",
      isbns: ["9788539004119", "9780812981605"],
      accent: "#b58b18",
      code: "06"
    }
  ];

  const ALBUMS = [
    {
      index: "01",
      title: "333",
      artist: "Matuê",
      year: "2024",
      query: "Matue 333",
      matchArtist: "matu",
      accent: "#2b2438",
      note: {
        pt: "ceará no fone; produção cirúrgica para virar a noite codando.",
        en: "ceará in the headphones; sharp production for late-night coding sessions."
      }
    },
    {
      index: "02",
      title: "The Best of Sade",
      artist: "Sade",
      year: "1994",
      query: "The Best of Sade",
      matchArtist: "sade",
      accent: "#3c2f27",
      note: {
        pt: "calma, precisão e zero excesso — o oposto do ruído.",
        en: "calm, precision, and zero excess — the opposite of noise."
      }
    },
    {
      index: "03",
      title: "7 Vezes",
      artist: "O Rappa",
      year: "2008",
      query: "O Rappa Sete Vezes",
      matchArtist: "rappa",
      matchAlbum: "sete vezes",
      accent: "#4d2b1d",
      note: {
        pt: "peso rítmico e letra que não envelhece.",
        en: "rhythmic weight and lyrics that never age."
      }
    },
    {
      index: "04",
      title: "Random Access Memories",
      artist: "Daft Punk",
      year: "2013",
      query: "Daft Punk Random Access Memories",
      matchArtist: "daft punk",
      accent: "#1e2a38",
      note: {
        pt: "engenharia sonora obcecada por detalhe e calor analógico.",
        en: "sound engineering obsessed with detail and analog warmth."
      }
    }
  ];

  const I18N = {
    pt: {
      "nav.about": "sobre",
      "nav.path": "trajetória",
      "nav.projects": "projetos",
      "nav.skills": "habilidades",
      "nav.books": "estante",
      "nav.albums": "álbuns",
      "nav.contact": "vamos conversar",
      "hero.lead":
        "sou hiury sousa — estudante de ciência da computação no ifce aracati. construo aplicações com llms, rag e orquestração de dados, apoiado em uma formação sólida em c, estruturas de dados e bancos relacionais.",
      "hero.cvPrimary": "baixar currículo (estágio)",
      "hero.cvJunior": "versão júnior",
      "hero.cvEnglish": "english cv",
      "hero.note":
        'aracati, ceará · previsão de formatura 06/2028 · <a href="https://lnkd.in/p/dmnfXMva" target="_blank" rel="noopener">1º lugar (2026)</a> e <a href="https://lnkd.in/p/dT6zngZF" target="_blank" rel="noopener">2º lugar (2025)</a> na maratona de programação do ifce.',
      "path.index": "trajetória",
      "path.title": "por onde<br />venho passando.",
      "path.groupWork": "experiência e projetos práticos",
      "path.exp1Role": "estagiário em ldr · dados",
      "path.exp1Desc":
        "coleta, higienização e estruturação de registros extraídos de plataforma comercial em planilhas organizadas. foco na integridade e confiabilidade da base usada diariamente nas análises e decisões da equipe.",
      "path.exp2Role": "reformulação de dashboards",
      "path.exp2Desc":
        "tratamento, análise e exposição de dados reais de três processos seletivos de uma edtech. orquestração de pipeline com apache airflow, limpeza em python, integrações em google sheets e painéis estratégicos no looker studio.",
      "path.exp3Role": "maratona de programação · 2º lugar",
      "path.exp3Desc":
        "segundo lugar geral em trio na maratona de programação aberta do ifce campus aracati, resolvendo problemas algorítmicos exclusivamente em c sob restrição de tempo.",
      "path.exp4Role": "maratona de programação · 1º lugar",
      "path.exp4Desc":
        "primeiro lugar geral na maratona de programação aberta do ifce campus aracati, resolvendo problemas algorítmicos sob restrição de tempo.",
      "path.viewLinkedin": "ver publicação no linkedin",
      "path.groupEdu": "formação e certificações",
      "path.edu1Role": "ciência da computação",
      "path.edu1Desc":
        "bacharelado em andamento (previsão 06/2028). disciplinas cursadas com foco prático em estrutura de dados, linguagem de programação i e ii, programação orientada a objetos, banco de dados i e ii e desenvolvimento mobile.",
      "path.edu2Role": "bootcamp analista de dados · 480h",
      "path.edu2Desc":
        "formação intensiva de 480 horas cobrindo google cloud platform (gcp), python, pandas, sql e nosql, etl, looker studio, power bi, pyspark e google sheets.",
      "path.edu3Org": "curso em vídeo & ufersa",
      "path.edu3Role": "python (120h), excel (40h) e git",
      "path.edu3Desc":
        "trilha completa de python 3 (mundos 1, 2 e 3 — 120h) e excel intermediário (40h) pelo curso em vídeo, cursos de extensão em python e git pela ufersa, além de oficina de front-end na valetech 2025.",
      "tag.internship": "estágio",
      "tag.project": "projeto",
      "tag.competition": "competição",
      "tag.degree": "graduação",
      "tag.cert": "certificação",
      "projects.index": "projetos",
      "projects.title": "coisas que<br />construí.",
      "projects.p1Desc":
        "aplicativo mobile gamificado que transforma os programas de unidades didáticas (puds) de ciência da computação do ifce em quizzes personalizados por disciplina e nível. o backend em fastapi combina orquestração de agentes com agno, modelos via openrouter e arquitetura rag (pypdf) para injetar o trecho exato do catálogo curricular como contexto — evitando alucinação e mantendo cada questão alinhada à ementa oficial. inclui autenticação firebase, firestore, xp, conquistas e ranking. construído em trio com witalo félix e guilherme carvalho.",
      "projects.p1Toggle": "ver telas e apresentação",
      "projects.p1Cap1": "apresentação no ifce aracati",
      "projects.p1Cap2": "início e progresso",
      "projects.p1Cap3": "catálogo de disciplinas",
      "projects.p1Cap4": "perfil, nível e xp",
      "projects.p2Desc":
        "sistema de quiz em python integrado à api da groq para correção automatizada de questões discursivas por llm. estruturado em torno de uma camada de serviço desacoplada (LLMService e CorrecaoUtil) que constrói prompts com retorno estruturado em json (nota, feedback e explicação), trata timeouts e rate limits internamente e suporta mocks nos testes unitários.",
      "projects.p2Stack":
        "python · groq api · llm · prompt engineering · poo · testes unitários · uml",
      "projects.p3Title": "reformulação de dashboards · soulcode",
      "projects.p3Desc":
        "pipeline completo de tratamento, orquestração e visualização sobre dados reais de três processos seletivos. apache airflow na orquestração das rotinas, python na limpeza e padronização, google sheets nas integrações intermediárias e looker studio na entrega dos painéis de perfil e funil de aprovação.",
      "projects.p3Stack":
        "apache airflow · orquestração · python · pandas · google sheets · looker studio · etl",
      "projects.p3Toggle": "ver painel",
      "projects.p3Cap": "kp1 — visão dos inscritos e funil de aprovação",
      "projects.p4Link2": "concorrência bd ii",
      "projects.p4Desc":
        "dois olhares sobre o mesmo domínio de concessionária: um erp web completo em python, flask e supabase/postgresql (deploy serverless na vercel) para estoque, vendas, locações e financeiro; e uma api em fastapi + sqlite com transações BEGIN IMMEDIATE simulando dois vendedores concorrendo pelo mesmo veículo para garantir atomicidade e impedir venda duplicada.",
      "projects.p4Stack":
        "python · flask · fastapi · postgresql · supabase · sqlite · transações · pytest · ruff · vercel",
      "projects.p5Link1": "análise perse",
      "projects.p5Link2": "dados esportivos",
      "projects.p5Desc":
        "exploração dos dados abertos do governo federal sobre os R$ 97,7 bilhões em benefícios fiscais do programa perse (54.901 empresas) publicada em painel interativo no looker studio — acompanhada de projetos paralelos movidos por curiosidade, como força de tabela do brasileirão série a via dados da espn, nba 25–26 e análise social da copa de 2026.",
      "projects.p5Stack":
        "python · jupyter · pandas · looker studio · dados públicos · análise exploratória",
      "projects.p5Toggle": "ver painel perse",
      "projects.p5Cap": "análise perse 2024 — 54.901 empresas e R$ 97,7 bi",
      "foundations.label": "cadernos de graduação",
      "foundations.intro":
        "ferramentas mudam rápido; fundamentos ficam. mantenho públicos no github os repositórios das disciplinas base do ifce — onde a lógica acontece sem abstrações prontas.",
      "foundations.ed": "c · ponteiros, alocação dinâmica e estruturas de dados",
      "foundations.lpi": "c · listas heterogêneas e genéricas, pilhas, filas e arquivos",
      "foundations.poo": "python · orientação a objetos, programação funcional e modelagem",
      "skills.index": "habilidades",
      "skills.title": "o que uso<br />no dia a dia.",
      "skills.g1": "ia, llms e orquestração",
      "skills.g1Val":
        "LLMs, RAG, Agno, OpenRouter, Groq API, PyPDF, Apache Airflow, engenharia de prompts",
      "skills.g2": "dados e visualização",
      "skills.g3": "linguagens",
      "skills.g4": "back-end e apis",
      "skills.g5": "front-end e mobile",
      "skills.g6": "bancos de dados",
      "skills.g7": "idiomas",
      "skills.g7Val": "português (nativo), inglês (leitura e escrita intermediárias)",
      "books.index": "leitura",
      "books.title": "na<br />estante.",
      "books.intro":
        "livros que moldaram como penso código, atenção e narrativa — passe o mouse para revelar as cores ou arraste a estante.",
      "albums.index": "música",
      "albums.title": "em<br />rotação.",
      "albums.intro":
        "quatro discos que acompanham a rotina de estudo e código — do ceará ao soul, do peso rítmico à engenharia analógica.",
      "footer.contact": "contato",
      "footer.cvIntern": "currículo estágio (pt-br) ↓",
      "footer.cvJr": "currículo júnior (pt-br) ↓",
      "footer.cvEn": "resume (english) ↓",
      "footer.links": "links",
      "footer.top": "voltar ao topo ↑"
    },
    en: {
      "nav.about": "about",
      "nav.path": "path",
      "nav.projects": "projects",
      "nav.skills": "skills",
      "nav.books": "books",
      "nav.albums": "albums",
      "nav.contact": "let's talk",
      "hero.lead":
        "i'm hiury sousa — a computer science student at ifce aracati. i build applications with llms, rag, and data orchestration, backed by a solid foundation in c, data structures, and relational databases.",
      "hero.cvPrimary": "download resume (en)",
      "hero.cvJunior": "pt-br junior",
      "hero.cvEnglish": "pt-br internship",
      "hero.note":
        'aracati, ceará, brazil · expected graduation 06/2028 · <a href="https://lnkd.in/p/dmnfXMva" target="_blank" rel="noopener">1st place (2026)</a> &amp; <a href="https://lnkd.in/p/dT6zngZF" target="_blank" rel="noopener">2nd place (2025)</a> at ifce programming marathon.',
      "path.index": "path",
      "path.title": "where i've<br />been.",
      "path.groupWork": "experience & applied projects",
      "path.exp1Role": "ldr intern · data",
      "path.exp1Desc":
        "collected, cleaned, and structured records from a commercial platform into organized spreadsheets, maintaining data quality and reliability for downstream team analysis.",
      "path.exp2Role": "dashboard redesign",
      "path.exp2Desc":
        "processed and analyzed real data from three recruitment processes at an edtech company. orchestrated pipelines with apache airflow, cleaned data in python, integrated google sheets, and built looker studio dashboards.",
      "path.exp3Role": "programming marathon · 2nd place",
      "path.exp3Desc":
        "placed 2nd overall in a team of three at the ifce aracati open programming marathon, solving algorithmic challenges exclusively in c under time pressure.",
      "path.exp4Role": "programming marathon · 1st place",
      "path.exp4Desc":
        "placed 1st overall at the ifce aracati open programming marathon, solving algorithmic challenges under time pressure.",
      "path.viewLinkedin": "view post on linkedin",
      "path.groupEdu": "education & certifications",
      "path.edu1Role": "b.sc. in computer science",
      "path.edu1Desc":
        "undergraduate degree in progress (expected 06/2028). core coursework in data structures, programming languages i & ii, object-oriented programming, databases i & ii, and mobile development.",
      "path.edu2Role": "data analyst bootcamp · 480h",
      "path.edu2Desc":
        "480-hour intensive covering google cloud platform (gcp), python, pandas, sql & nosql, etl, looker studio, power bi, pyspark, and google sheets.",
      "path.edu3Org": "curso em vídeo & ufersa",
      "path.edu3Role": "python (120h), excel (40h) & git",
      "path.edu3Desc":
        "complete 120-hour python 3 track and 40-hour intermediate excel via curso em vídeo, python and git courses at ufersa, plus front-end workshop at valetech 2025.",
      "tag.internship": "internship",
      "tag.project": "project",
      "tag.competition": "competition",
      "tag.degree": "degree",
      "tag.cert": "certification",
      "projects.index": "projects",
      "projects.title": "things i've<br />built.",
      "projects.p1Desc":
        "gamified mobile app that turns ifce computer science course syllabi (puds) into personalized quizzes by subject and difficulty. the fastapi backend combines agent orchestration with agno, llms via openrouter, and rag (pypdf) to inject the exact indexed syllabus section as context — grounding every generated question in official academic material. includes firebase auth, firestore, xp, achievements, and rankings. built with witalo félix and guilherme carvalho.",
      "projects.p1Toggle": "view screens & presentation",
      "projects.p1Cap1": "presentation at ifce aracati",
      "projects.p1Cap2": "home & progress",
      "projects.p1Cap3": "course catalog",
      "projects.p1Cap4": "profile, level & xp",
      "projects.p2Desc":
        "python quiz engine integrated with the groq api for automated llm grading of open-ended answers. structured around decoupled service classes (LLMService and CorrecaoUtil) that build structured json prompts (score, feedback, explanation), handle timeouts and rate limits internally, and support mocked unit tests.",
      "projects.p2Stack":
        "python · groq api · llm · prompt engineering · oop · unit testing · uml",
      "projects.p3Title": "soulcode dashboard redesign",
      "projects.p3Desc":
        "end-to-end data pipeline covering orchestration, cleaning, and visualization across three real recruitment processes. apache airflow for orchestration, python for data preparation, google sheets for integrations, and looker studio for applicant & funnel dashboards.",
      "projects.p3Stack":
        "apache airflow · orchestration · python · pandas · google sheets · looker studio · etl",
      "projects.p3Toggle": "view dashboard",
      "projects.p3Cap": "kp1 — applicant overview & approval funnel",
      "projects.p4Link2": "db ii concurrency",
      "projects.p4Desc":
        "two perspectives on the same car dealership domain: a full-stack web erp in python, flask, and supabase/postgresql (vercel serverless) managing inventory, sales, rentals, and finances; and a fastapi + sqlite api using BEGIN IMMEDIATE transactions to simulate concurrent salespeople and guarantee atomicity.",
      "projects.p4Stack":
        "python · flask · fastapi · postgresql · supabase · sqlite · transactions · pytest · ruff · vercel",
      "projects.p5Link1": "perse analysis",
      "projects.p5Link2": "sports analytics",
      "projects.p5Desc":
        "public-data investigation into R$ 97.7B in brazilian federal tax benefits under programa perse (54,901 companies) published in an interactive looker studio dashboard — alongside curiosity-driven sports analytics for brasileirão schedule strength (espn data), nba 25–26, and world cup 2026.",
      "projects.p5Stack":
        "python · jupyter · pandas · looker studio · public data · exploratory analysis",
      "projects.p5Toggle": "view perse dashboard",
      "projects.p5Cap": "perse 2024 analysis — 54,901 companies & R$ 97.7B",
      "foundations.label": "undergrad notebooks",
      "foundations.intro":
        "tools move fast; fundamentals stay. i keep my core ifce computer science coursework public on github — where logic happens without ready-made abstractions.",
      "foundations.ed": "c · pointers, dynamic memory allocation & data structures",
      "foundations.lpi": "c · heterogeneous & generic lists, stacks, queues & file i/o",
      "foundations.poo": "python · object-oriented design, functional programming & modeling",
      "skills.index": "skills",
      "skills.title": "what i use<br />day to day.",
      "skills.g1": "ai, llms & orchestration",
      "skills.g1Val":
        "LLMs, RAG, Agno, OpenRouter, Groq API, PyPDF, Apache Airflow, prompt engineering",
      "skills.g2": "data & visualization",
      "skills.g3": "languages",
      "skills.g4": "back-end & apis",
      "skills.g5": "front-end & mobile",
      "skills.g6": "databases",
      "skills.g7": "languages spoken",
      "skills.g7Val": "portuguese (native), english (intermediate reading & writing)",
      "books.index": "reading",
      "books.title": "on the<br />shelf.",
      "books.intro":
        "books that shaped how i think about code, focus, and narrative — hover to reveal color or drag the shelf.",
      "albums.index": "music",
      "albums.title": "in<br />rotation.",
      "albums.intro":
        "four records that soundtrack my study and coding routine — from ceará to soul, rhythmic weight to analog engineering.",
      "footer.contact": "contact",
      "footer.cvIntern": "internship cv (pt-br) ↓",
      "footer.cvJr": "junior cv (pt-br) ↓",
      "footer.cvEn": "resume (english) ↓",
      "footer.links": "links",
      "footer.top": "back to top ↑"
    }
  };

  let currentLang = "pt";

  /* ------------------------------------------------------------------------
     1. Books Shelf — 3x Seamless Infinite Loop + Drag + Grayscale-to-Color
     ------------------------------------------------------------------------ */
  function createBookElement(book, isClone) {
    const li = document.createElement("li");
    li.className = "loop__item";
    if (isClone) li.setAttribute("aria-hidden", "true");

    const article = document.createElement("article");
    article.className = "book";

    const cover = document.createElement("div");
    cover.className = "book__cover";

    const fallback = document.createElement("div");
    fallback.className = "book__fallback";
    fallback.style.setProperty("--accent", book.accent);
    fallback.innerHTML = `
      <span class="book__fallback-spine">${book.code}</span>
      <span class="book__fallback-title">${book.title}</span>
      <span class="book__fallback-author">${book.author}</span>
    `;
    cover.appendChild(fallback);

    const img = document.createElement("img");
    img.alt = isClone ? "" : `capa de ${book.title}`;
    img.draggable = false;
    img.loading = "lazy";
    img.decoding = "async";
    img.style.opacity = "0";

    const sources = [
      ...(book.coverUrls || []),
      ...(book.isbns || []).map((isbn) => `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg?default=false`)
    ];

    let srcIdx = 0;
    const tryLoadCover = () => {
      if (srcIdx >= sources.length) {
        img.remove();
        return;
      }
      img.src = sources[srcIdx++];
    };

    img.addEventListener("load", () => {
      if (img.naturalWidth > 40 && img.naturalHeight > 40) {
        img.style.opacity = "1";
        fallback.style.display = "none";
      } else {
        tryLoadCover();
      }
    });
    img.addEventListener("error", tryLoadCover);
    tryLoadCover();

    cover.appendChild(img);

    const titleEl = document.createElement(isClone ? "p" : "h3");
    titleEl.className = "book__title";
    titleEl.textContent = book.title;

    const authorEl = document.createElement("p");
    authorEl.className = "book__author";
    authorEl.textContent = book.author;

    article.appendChild(cover);
    article.appendChild(titleEl);
    article.appendChild(authorEl);
    li.appendChild(article);
    return li;
  }

  function initBooksShelf() {
    const loop = document.querySelector('[data-loop="books"]');
    if (!loop) return;
    const track = loop.querySelector(".loop__track");
    if (!track) return;

    // 3x sets: [clone set] [canonical set] [clone set]
    const fragment = document.createDocumentFragment();
    for (let set = 0; set < 3; set++) {
      const isClone = set !== 1;
      BOOKS.forEach((book) => fragment.appendChild(createBookElement(book, isClone)));
    }
    track.appendChild(fragment);

    // Compute exact full-bleed offset from parent container
    const updateBleed = () => {
      const parentRect = loop.parentElement.getBoundingClientRect();
      loop.style.setProperty("--bleed", `${Math.round(parentRect.left)}px`);
    };
    updateBleed();
    window.addEventListener("resize", updateBleed, { passive: true });

    // Start positioned at the beginning of the canonical middle set
    const getSetWidth = () => track.scrollWidth / 3;
    requestAnimationFrame(() => {
      track.scrollLeft = getSetWidth();
    });

    // Seamless wrap helper
    const wrapScroll = () => {
      const setWidth = getSetWidth();
      if (setWidth <= 0) return;
      if (track.scrollLeft < setWidth * 0.25) {
        track.scrollLeft += setWidth;
      } else if (track.scrollLeft > setWidth * 1.75) {
        track.scrollLeft -= setWidth;
      }
    };

    // Drag to scroll
    let isDragging = false;
    let startX = 0;
    let startScroll = 0;
    let isHovered = false;

    track.addEventListener("pointerdown", (e) => {
      isDragging = true;
      startX = e.clientX;
      startScroll = track.scrollLeft;
      track.setPointerCapture(e.pointerId);
    });

    track.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      track.scrollLeft = startScroll - dx;
      wrapScroll();
    });

    const endDrag = () => {
      isDragging = false;
    };
    track.addEventListener("pointerup", endDrag);
    track.addEventListener("pointercancel", endDrag);
    track.addEventListener("mouseenter", () => { isHovered = true; });
    track.addEventListener("mouseleave", () => { isHovered = false; });
    track.addEventListener("scroll", wrapScroll, { passive: true });

    // Continuous smooth drift (respects prefers-reduced-motion)
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReduced) {
      let accum = 0;
      const speed = 0.45; // px per frame
      const tick = () => {
        if (!isDragging && !isHovered) {
          accum += speed;
          if (accum >= 1) {
            const step = Math.floor(accum);
            track.scrollLeft += step;
            accum -= step;
            wrapScroll();
          }
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  }

  /* ------------------------------------------------------------------------
     2. Favorite Albums Exhibition + iTunes Artwork Hydration
     ------------------------------------------------------------------------ */
  function renderAlbums() {
    const grid = document.getElementById("albums-grid");
    if (!grid) return;

    grid.innerHTML = "";

    ALBUMS.forEach((album) => {
      const li = document.createElement("li");
      li.className = "album";

      li.innerHTML = `
        <div class="album__stage">
          <div class="album__vinyl" aria-hidden="true"></div>
          <div class="album__sleeve">
            <div class="album__fallback" style="--accent: ${album.accent}">
              <span class="book__fallback-spine">${album.index} / ${album.year}</span>
              <span class="book__fallback-title">${album.title}</span>
              <span class="book__fallback-author">${album.artist}</span>
            </div>
            <img alt="capa do álbum ${album.title} de ${album.artist}" loading="lazy" decoding="async" style="opacity:0" />
          </div>
        </div>
        <div class="album__meta-row">
          <span class="album__index">${album.index}</span>
          <h3 class="album__title">${album.title}</h3>
        </div>
        <p class="album__artist">${album.artist} · ${album.year}</p>
        <p class="album__note" data-album-note="${album.index}">${album.note[currentLang]}</p>
      `;

      grid.appendChild(li);

      // Hydrate official 600x600 album art via Apple iTunes Search API (BR catalog)
      const img = li.querySelector("img");
      const fallback = li.querySelector(".album__fallback");
      const url = `https://itunes.apple.com/search?term=${encodeURIComponent(album.query)}&entity=album&country=BR&limit=10`;

      fetch(url)
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (!data || !Array.isArray(data.results) || data.results.length === 0) return;
          const match =
            data.results.find((r) => {
              const artistOk = (r.artistName || "").toLowerCase().includes(album.matchArtist);
              const albumOk = !album.matchAlbum || (r.collectionName || "").toLowerCase().includes(album.matchAlbum);
              return artistOk && albumOk;
            }) ||
            data.results.find((r) =>
              (r.artistName || "").toLowerCase().includes(album.matchArtist)
            ) ||
            data.results[0];
          if (!match || !match.artworkUrl100) return;
          const hiRes = match.artworkUrl100.replace(/100x100bb\.jpg$/, "600x600bb.jpg");
          img.addEventListener("load", () => {
            img.style.opacity = "1";
            fallback.style.display = "none";
          });
          img.src = hiRes;
        })
        .catch(() => {
          // Keep clean editorial fallback sleeve silently
        });
    });
  }

  /* ------------------------------------------------------------------------
     3. Bilingual Switcher (PT-BR <-> EN)
     ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "pt";
    document.documentElement.lang = currentLang === "en" ? "en" : "pt-BR";
    document.title =
      currentLang === "en"
        ? "hiury sousa — computer science, data & ai"
        : "hiury sousa — ciência da computação, dados e ia";

    const dict = I18N[currentLang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    // Update album notes
    ALBUMS.forEach((album) => {
      const noteEl = document.querySelector(`[data-album-note="${album.index}"]`);
      if (noteEl) noteEl.textContent = album.note[currentLang];
    });

    // Swap primary CV target cleanly based on language
    const primaryCv = document.getElementById("primary-cv");
    const altLinks = document.querySelectorAll(".hero__resume-alts a");
    if (primaryCv && altLinks.length >= 2) {
      if (currentLang === "en") {
        primaryCv.href = "assets/cv/HiurySousa-EN.pdf";
        altLinks[0].href = "assets/cv/HiurySousa-Junior.pdf";
        altLinks[1].href = "assets/cv/HiurySousa-Estagio.pdf";
      } else {
        primaryCv.href = "assets/cv/HiurySousa-Estagio.pdf";
        altLinks[0].href = "assets/cv/HiurySousa-Junior.pdf";
        altLinks[1].href = "assets/cv/HiurySousa-EN.pdf";
      }
    }
  }

  function initLangSwitch() {
    const select = document.getElementById("lang-select");
    if (!select) return;
    select.addEventListener("change", (e) => applyLanguage(e.target.value));
  }

  document.addEventListener("DOMContentLoaded", () => {
    initBooksShelf();
    renderAlbums();
    initLangSwitch();
  });
})();
