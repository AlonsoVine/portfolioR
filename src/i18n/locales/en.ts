import {
  education,
  experiences,
  heroContent,
  navLinks,
  ROUTES,
  projects,
  professionalProjects,
  skillCards,
  aboutContent,
  socialLinks,
} from "@/data/portfolio";

const stripAccents = (text: string) => text.normalize("NFD").replace(/[̀-ͯ]/g, "");
const MONTHS_EN: Record<string, string> = { Ene: "Jan", Abr: "Apr", Ago: "Aug", Dic: "Dec", Actual: "Present" };

export const en = {
  lang: "en",
  nav: {
    links: navLinks.map((item) => {
      const map: Record<string, string> = {
        [ROUTES.home]: "Home",
        [ROUTES.offer]: "Services",
        [ROUTES.projects]: "Projects",
        [ROUTES.about]: "About",
        [ROUTES.contact]: "Contact",
      };
      return { ...item, label: map[item.href] ?? item.label };
    }),
    next: "Next stop",
    sections: {
      hero: "Home",
      doors: "Where to start",
      "home-offer": "What I offer",
      "home-work": "Recent work",
      contact: "Contact",
      products: "Products",
      services: "Services",
      process: "How I work",
      "projects-personal": "Personal",
      "projects-professional": "Professional",
      about: "Profile",
      experience: "Experience",
      skills: "Toolkit",
      education: "Education",
      terminal: "Console",
    } as Record<string, string>,
  },
  hero: {
    ...heroContent,
    title: heroContent.title,
    role: "Full Stack Developer · DevOps & AI",
    location: "Madrid, Spain",
    availability: "Available for collaboration",
    subtitle:
      "A bit more of a geek than I'd like to admit, but that's why your stuff ends up running itself.",
    ctas: {
      ...heroContent.ctas,
      primary: { ...heroContent.ctas.primary, label: "What I offer" },
      secondary: {
        ...heroContent.ctas.secondary,
        label: "Download CV",
        href: "/assets/cv/Alonso Viñé CV_English.pdf",
      },
      tertiary: { ...heroContent.ctas.tertiary, label: "Write to me" },
    },
  },
  about: {
    ...aboutContent,
    eyebrow: "Profile",
    photoCaption: "Photo · 2022",
    photoCaptionNow: "Now",
    photoToggle: "See the current photo next to the 2022 one",
    pullQuote: "It is not enough that it works: I want to know why.",
    title: "Multidisciplinary by choice",
    description:
      "Full stack development and DevOps since 2021.",
    textBlocks: [
      "Since 2021 I have been building software for places where a failure is expensive: Defence, with Atos and Inetum; FCC, with Fervimax; and now Seres, where I make sure every release reaches production without surprises.",
      "I call myself multidisciplinary because I chose to be in every phase: understanding what is needed, designing it, building it, deploying it and keeping it alive. I do front and back end (Angular, React, Java/Spring, Node), automate everything around it (GitLab CI/CD, Docker, Maven, Nexus) and use AI agents to get the repetitive work out of the way and keep my head for what really needs it.",
      "Outside work I keep building: Liberty, an app to track your household wealth without your data ever leaving your computer, and commissioned websites for real businesses, like the one for a country house next to Doñana.",
    ],
    highlights: aboutContent.highlights.map((item) => {
      if (item.title === "Madrid, España") {
        return {
          ...item,
          title: "Madrid, Spain",
          description:
            "Remote-first. Open to hybrid or on-site in Madrid.",
        };
      }
      if (item.title === "Inglés C2") {
        return {
          ...item,
          title: "English C2",
          description:
            "EF SET Proficient. Comfortable in international, English-speaking teams.",
        };
      }
      if (item.title === "Foco en IA") {
        return {
          ...item,
          title: "AI focus",
          description:
            "Neoland bootcamp, AI agents and prompt engineering in my daily work.",
        };
      }
      return item;
    }),
    cta: {
      ...aboutContent.cta,
      label: "Write to me",
    },
  },
  skills: {
    packages: "{n} packages",
    noMatch: "no matches",
    eyebrow: "Toolkit",
    title: "Stack and tools",
    description: "Languages, frameworks, platforms and tools, grouped by area.",
    cards: skillCards.map((card) => ({
      ...card,
      title:
        card.title === "Lenguajes y programación"
          ? "Languages & Programming"
          : card.title === "Frameworks y librerías"
          ? "Frameworks & Libraries"
          : card.title === "Cloud y DevOps"
          ? "Cloud & DevOps"
          : card.title === "Bases de datos"
          ? "Databases"
          : card.title === "Herramientas y plataformas"
          ? "Tools & Platforms"
          : card.title === "IA aplicada al desarrollo"
          ? "AI-assisted development"
          : card.title,
      items: card.items.map((item) => (item === "Análisis de datos (R)" ? "Data analysis (R)" : item)),
    })),
  },
  experienceHeading: {
    eyebrow: "Experience",
    title: "Career",
    description: "From the current role back to the first.",
  },
  experiences: experiences.map((exp) => ({
    ...exp,
    title:
      stripAccents(exp.title) === "Ingeniero Informatico"
        ? "Software Engineer"
        : exp.title === "Analista de Testing Automatizado y Soluciones Power Platform"
        ? "Automated Testing Analyst & Power Platform Solutions Developer"
        : exp.title === "Desarrollador Full Stack"
        ? "Full Stack Developer"
        : exp.title === "Analista Funcional y de Datos & Scrum Master Assistant"
        ? "Functional and Data Analyst & Scrum Master Assistant"
        : exp.title,
    period: exp.period.replace(/\b(Ene|Abr|Ago|Dic|Actual)\b/g, (m) => MONTHS_EN[m] ?? m),
    location: exp.location?.replace("España", "Spain"),
    company: exp.company,
    project:
      exp.project === "Aplicación central de Seres"
        ? "Seres core application"
        : exp.project === "Soluciones IoT internas"
        ? "Internal IoT solutions"
        : exp.project,
    bullets: exp.bullets.map((bullet) => {
      // Preserve proper nouns by only translating common phrases
      const map: Record<string, string> = {
        "Lidero la modernización del ciclo de despliegue de proyectos Java distribuidos por cliente, sustituyendo el flujo manual actual por pipelines reproducibles en GitLab CI/CD.":
          "Leading the modernization of the deployment cycle for per-client Java projects, replacing the current manual flow with reproducible pipelines in GitLab CI/CD.",
        "Diseño e implemento pipelines de build, test y release con GitLab CI integrados con Nexus como repositorio de artefactos Maven.":
          "Designing and implementing build, test and release pipelines with GitLab CI, integrated with Nexus as the Maven artifact repository.",
        "Estandarizo el versionado y la publicación de artefactos para una cartera amplia de proyectos cliente, reduciendo errores y tiempos de release.":
          "Standardizing versioning and artifact publishing across a wide portfolio of client projects, reducing release errors and lead time.",
        "Establezco prácticas de release seguras (semver, rollback, trazabilidad) y documento los pipelines para que el resto del equipo pueda mantenerlos.":
          "Establishing safe release practices (semver, rollback, traceability) and documenting pipelines so the team can maintain them.",
        "Colaboro con los equipos de desarrollo Java para integrar gates de calidad (linting, tests, cobertura con SonarQube) en el pipeline.":
          "Collaborating with Java development teams to integrate quality gates (linting, tests, SonarQube coverage) into the pipeline.",
        "Integro asistentes de IA en el día a día del desarrollo: revisión de código, generación de tests y documentación de pipelines, siempre con revisión humana antes de llegar a producción.":
          "Bringing AI assistants into everyday development: code review, test generation and pipeline documentation, always with human review before anything reaches production.",
        "Participe en el programa SL2000E para la gestion de la flota de sistemas del Ejercito del Aire.":
          "Participated in the SL2000E program to manage the fleet systems of the Air Force.",
        "Desarrolle interfaces dinamicas con Angular, TypeScript, Bootstrap y RxJS conectadas a APIs REST.":
          "Developed dynamic interfaces with Angular, TypeScript, Bootstrap and RxJS connected to REST APIs.",
        "Colabore con equipos backend para recuperar, filtrar y validar datos operativos expuestos mediante servicios Java/Spring Boot.":
          "Collaborated with backend teams to retrieve, filter, and validate operational data exposed through Java/Spring Boot services.",
        "Coordine con equipos backend y funcionales dentro de un marco Scrum usando Jira y GitHub.":
          "Coordinated with backend and functional teams within a Scrum framework using Jira and GitHub.",
        "Impulse mejoras de rendimiento y mantenibilidad durante la modernizacion del sistema.":
          "Drove performance and maintainability improvements during system modernization.",
        "Integre suites de pruebas automaticas con Selenium dentro del pipeline CI/CD del area DevOps.":
          "Integrated automated test suites with Selenium inside the CI/CD pipeline of the DevOps area.",
        "Responsable de la automatizacion de pruebas dentro del pipeline CI/CD usando Selenium, asegurando la calidad y estabilidad del software.":
          "Responsible for test automation within the CI/CD pipeline using Selenium, ensuring software quality and stability.",
        "Apoye la preparacion y validacion de datos para pruebas automatizadas.":
          "Supported data preparation and validation for automated testing.",
        "Desarrolle soluciones con Power Apps, Power Automate y Power BI para optimizar procesos y potenciar la toma de decisiones basada en datos.":
          "Developed solutions with Power Apps, Power Automate, and Power BI to streamline processes and enhance data-driven decision-making.",
        "Apoye al equipo de diseno con prototipos en Figma para asegurar experiencias consistentes.":
          "Supported the design team with Figma prototypes to ensure consistent experiences.",
        "Lidere el desarrollo frontend de portales corporativos usando Angular, PrimeNG y Bootstrap.":
          "Built interfaces with Angular, Bootstrap and PrimeNG to create intuitive and visually appealing user experiences.",
        "Implemente microservicios en Java y Spring Boot respaldados por Oracle SQL.":
          "Developed backend functionalities with Java and Spring Boot, implementing REST APIs to manage and validate operational data for the Armed Forces.",
        "Use Oracle SQL para extraer, filtrar y validar informacion, soportando flujos de datos en la gestion de PCR.":
          "Used Oracle SQL to extract, filter and validate information, supporting data-driven flows in PCR management.",
        "Transmision periodica de datos al Ministerio de Sanidad para su validacion y consolidacion centralizada.":
          "Periodic data transmission to the Ministry of Health for centralized validation and consolidation.",
        "Coordine discovery y analisis funcional para iniciativas corporativas de SEMADE.":
          "Project for the Ministry of Defence (MINISDEF) managing PCR tests performed by the Armed Forces.",
        "Experiencia con SQL para automatizacion de procesos y flujos ETL sobre Oracle.":
          "Experience with SQL for process automation and ETL workflows on Oracle.",
        "Implementacion de pipelines en entornos Oracle, integrando validaciones SQL y transformaciones de datos automatizadas.":
          "Implemented pipelines in Oracle environments, integrating SQL validations and automated data transformations.",
        "Integracion continua con Jenkins y GitHub.":
          "Continuous integration with Jenkins and GitHub.",
        "SCRUM: planificacion, estimacion, seguimiento y mejora continua.":
          "SCRUM: planning, estimation, tracking and continuous improvement.",
        "Proyecto para el Ministerio de Defensa (MINISDEF) gestionando las PCR realizadas por las Fuerzas Armadas.":
          "Project for the Ministry of Defence (MINISDEF) managing the PCR tests performed by the Armed Forces.",
        "Cree interfaces web responsivas con Angular para monitorear dispositivos IoT.":
          "Built responsive web interfaces with Angular to monitor IoT devices.",
        "Desarrolle servicios REST con Spring Boot para orquestar la capa de negocio.":
          "Developed REST services with Spring Boot to orchestrate the business layer.",
        "Conecte dispositivos mediante Azure IoT aportando telemetria en tiempo real.":
          "Connected devices via Azure IoT providing real-time telemetry.",
        "Implemente una app Android en Java para interactuar con la plataforma desde campo.":
          "Implemented an Android app in Java to interact with the platform from the field.",
        "Desarrollé funcionalidades backend con Java y Spring Boot, implementando APIs REST para gestionar y validar datos operativos de las Fuerzas Armadas.":
          "Developed backend functionalities with Java and Spring Boot, implementing REST APIs to manage and validate operational data for the Armed Forces.",
        "Creé interfaces con Angular, Bootstrap y PrimeNG para experiencias de usuario intuitivas y atractivas.":
          "Built interfaces with Angular, Bootstrap and PrimeNG to create intuitive and visually appealing user experiences.",
      };
      const byKey = new Map(Object.entries(map).map(([es, en]) => [stripAccents(es), en]));
      return byKey.get(stripAccents(bullet)) ?? bullet;
    }),
  })),
  projects: {
    eyebrow: "Projects",
    title: "Projects",
    description: "What I build on my own and what I build for real businesses.",
    groups: {
      personal: {
        label: "Personal",
        description:
          "Seven projects picked from the more than {projects} I keep on GitHub. Open source and, where there is one, a live demo.",
      },
      professional: {
        label: "Professional",
        description: "Websites built for clients, from first idea to handover.",
      },
    },
    professionalItems: professionalProjects.map((p) => ({
      ...p,
      demoLinkLabel: "View website",
      ...(p.title === "Finca Olivar de Gato"
        ? {
            description:
              "Website for a country house next to Doñana, in Villamanrique de la Condesa (Seville). Scrolling tells a day at the estate from sunrise to night, an illustrated map links the routes around it, and the events page lights up its string lights at dusk. Bookings through Airbnb, a serverless celebrations form sent by WhatsApp or email, a filterable gallery and local SEO with a sitemap.",
            tech: ["Astro 5", "TypeScript", "GSAP · ScrollTrigger", "Lenis", "Local SEO", "Sitemap", "Accessibility", "No cookies"],
            note: "Client project",
          }
        : {}),
      ...(p.title === "Belén Pérez"
        ? {
            description:
              "Portfolio of the violinist Belén Pérez Mora. Scrolling travels through her violin in 3D: you go inside the body, where the sound is born and her signature sits on the luthier's label, and come out through the four strings, each one a facet of her career. Repertoire to listen to, her own project (ARQEA), a gallery and bookings.",
            tech: ["Vite", "Three.js", "GSAP", "Lenis", "Real-time 3D", "Sound"],
            note: "Client project",
          }
        : {}),
    })),
    codeLabel: "Code",
    demoLabel: "View demo",
    moreLabel: "The rest of my projects on GitHub",
    featuredLabel: "Featured",
    galleryLabel: "Screenshots",
    videoLabel: "Video",
    mediaToggleLabel: "Liberty media view",
    logoAlt: "Project logo",
    videoAlt: "Liberty product demo video",
    liberty: {
      chartLabel: "Chart",
      title: "Your net worth",
      subtitle: "everything at home: your portfolio and your property",
      growth: "How it has grown",
      then: "Where it stood in {month}",
      start: "Starting point",
      delta: "{amount} in {span}",
      months: "{n} months",
      month: "1 month",
      portfolio: "Portfolio",
      property: "Property",
      portfolioRow: "Net portfolio",
      portfolioHint: "investments, cash and debt",
      propertyRow: "Net property",
      propertyHint: "value − mortgages",
      hint: "Scrub the chart to travel through time",
      range: "Step month by month through the sample household's net worth",
      milestones: ["Buys the rental flat", "Buys the house", "Buys the storage room", "Buys the garage", "Starts the portfolio"],
      irr: "Portfolio IRR",
      irrValue: "+11.17%",
      freedom: "Financial freedom",
      freedomValue: "42% covered",
      sample: "The app's sample household",
    },
    aurelia: {
      screens: {
        routines: "Aurelia's Today screen on a phone: the laurel crown, the streak and the day's habits",
        food: "Aurelia's Food screen: calories left, the day's macros and what was logged for breakfast",
        training: "Aurelia's Training screen: the week's plan by muscle group and today's leg session",
        sleep: "Aurelia's Sleep screen: last night on a 24-hour clock with Roman numerals, 7 h 50",
      },
      today: "TODAY",
      habits: [
        { name: "Creatine", detail: "5 g" },
        { name: "Water", detail: "8 glasses" },
        { name: "10,000 steps", detail: "any time" },
        { name: "Read", detail: "evening · 20 pages" },
      ],
      tiles: [
        { area: "training" as const, title: "Training", todo: "Legs today", done: "Session done", xp: 50 },
        { area: "sleep" as const, title: "Sleep", todo: "Last night 7 h 50", done: "Night logged" },
        { area: "food" as const, title: "Food", todo: "1,073 kcal left", done: "Day logged", xp: 15 },
      ],
      of: "of {n} done",
      complete: "Day complete",
      seal: "DIES PERFECTVS",
      hint: "Hover to start another day",
      inscription: "today, {date}",
    },
    tuner: { note: "A" },
    renamer: {
      window: "PhotoDateRenamer · holidays/",
      exif: "EXIF",
      fallback: "file date",
      summary: "{n} photos renamed · nothing leaves your device",
      replay: "Hover to run it again",
    },
    prensa: {
      coverAlt: "Prensa downloading a playlist: the record spins while the tracks are pressed",
      tagline: "Your YouTube playlists, pressed into MP3.",
      rec: "REC · Matrix A · 33⅓ rpm",
      facts: "Local · no accounts · no telemetry",
      discLabel: "PRENSA · PRS-001 · A · 33 1/3 RPM · MADRID · STEREO · ",
      hint: "Hover to press",
    },
    items: projects.map((p) => ({
      ...p,
      title: p.title,
      demoLinkLabel:
        p.title === "Prensa" ||
        p.title === "Liberty" ||
        p.title === "Aurelia" ||
        p.title === "Del electrón al píxel" ||
        p.title === "Jardín Digital" ||
        p.title === "PhotoDateRenamer"
          ? "View website"
          : undefined,
      tech:
        p.title === "Prensa"
          ? [
              "Desktop app",
              "Tauri 2",
              "Rust",
              "React",
              "TypeScript",
              "yt-dlp",
              "ffmpeg",
              "Website: Vite",
              "GSAP",
              "WebGL (OGL)",
              "Lenis",
              "Playwright",
              "Windows · macOS · Linux",
            ]
          : p.title === "Liberty"
          ? [
              "Desktop app",
              "100% local",
              "Wealth management",
              "Investment returns (IRR)",
              "Excel/CSV import",
              "No cloud",
              "No accounts",
              "No telemetry",
            ]
          : p.title === "Aurelia"
          ? ["Installable PWA", "React", "Vite", "Node.js", "SQLite", "Claude API", "Push notifications", "Docker", "No accounts"]
          : p.title === "Del electrón al píxel"
          ? ["HTML", "CSS", "No-build JavaScript", "Three.js", "Web Audio", "Strict CSP", "Playwright"]
          : p.title === "PhotoDateRenamer"
          ? ["Browser", "EXIF metadata", "Local processing", "Batch renaming"]
          : p.tech,
      description:
        p.title === "Prensa"
          ? "Desktop app that turns a public YouTube playlist into a folder of MP3s with title, artist, album, track number and cover art. Everything happens on your computer: no accounts, no cookies and no telemetry. Its website, with a WebGL record spinning at a true 33⅓ rpm, is part of the project."
          : p.title === "Liberty"
          ? "Desktop app for managing household wealth: bring accounts, investments, property and debt together, and track income, spending and performance over time. Private by design: runs locally, with no accounts or servers."
          : p.title === "Aurelia"
          ? "Wellbeing app inspired by Marcus Aurelius: habits and routines, training with a live session and weight progression, meals with the plate photo analysed by AI, sleep on a 24-hour clock, and weight with a projected arrival date. Every completed day gilds a laurel crown and you rise from Tiro to Emperor. Installs from the browser, free and with no accounts."
          : p.title === "Del electrón al píxel"
          ? "A scroll-driven explainer of how a computer works: from the voltage in a wire to the transistor, logic gates and the pixel on screen. As you read, a 3D PC tower is built piece by piece, by your own hands and in the order of a real build. A toy 8-bit CPU, with 32 bytes of memory and an 8 × 8 screen, runs the program for the drawing you pick, and at the end you can spin the PC and open every part."
          : p.title === "Jardín Digital"
          ? "Handcrafted web app to record and accompany the life of plants. Includes KPI dashboard, dynamic search/filters, export to JSON/TXT/CSV, light/dark theme, ambient sound and floating leaves."
          : p.title === "PhotoDateRenamer"
          ? "Renames photos using EXIF capture dates, falling back to file dates when needed. Available as a web app and portable Windows app; photos stay on your device and are never sent to external services."
          : p.title === "Space Invaders"
          ? "A reimagining of the arcade classic in JavaScript + HTML5 Canvas, playable online. Six game modes (classic, waves, survival, time-attack, plus 2-player co-op and versus), an achievement and reward system, ship customization, and a bestiary of defeated enemies. Backed by tests (Vitest), linting and pre-commit hooks."
          : p.description,
    })),
  },
  education: {
    eyebrow: "Education",
    title: "Education and certifications",
    description: "University courses, a bootcamp and certifications. Each entry opens its certificate.",
    items: education.map((item, index) => {
      let title = item.title;
      let details = item.details;

      if (index === 0) {
        title = "Artificial Intelligence for Developers";
        details =
          "Specialized 200-hour university course focused on the practical use of AI in software development. Includes machine learning, neural networks, NLP, computer vision, big data, model optimization and production deployment, providing a solid applied foundation in modern AI.";
      } else if (index === 1) {
        title = "Introduction to Artificial Intelligence";
        details =
          "Continuing education certificate in Artificial Intelligence fundamentals, with 24 ECTS credits and 600 hours. Provides essential knowledge about AI principles, its academic context and application in real environments.";
      } else if (index === 2) {
        details =
          "University course in Prompt Engineering focused on designing, optimizing and integrating advanced prompts for generative AI systems. Covers AI fundamentals, chatbot creation, interaction improvements, ethical application and deployment of ChatGPT-based solutions in web and app environments.";
      } else if (index === 3) {
        title = "Full Stack Web Bootcamp · Specialization in AI-Agent Development";
        details =
          "360-hour intensive bootcamp in full stack web development (HTML5, CSS3, JavaScript, TypeScript, React, Node.js) with a specialization in building applications powered by AI agents and prompt engineering.";
      } else if (index === 4) {
        details =
          "AWS Cloud Practitioner certificate validating fundamental cloud knowledge, including core AWS services, security, pricing models and key billing concepts.";
      } else if (index === 5) {
        details =
          "Certifies English level according to the CEFR framework, assessing reading and listening comprehension.";
      } else if (index === 6) {
        details =
          "Validates knowledge of Git and GitHub for project management and repository collaboration.";
      } else if (index === 7) {
        details =
          "Certifies skills to manage basic Linux concepts: system operation, command line, file management, providing a solid base in open-source software.";
      } else if (index === 8) {
        title = "Create and manage canvas apps with Power Apps";
        details =
          "Recognizes skills to design, build and manage apps in Power Apps, integrating data and creating personalized solutions without advanced programming.";
      } else if (index === 9) {
        details =
          "Certifies skills to lead agile teams applying Scrum principles and practices, facilitating key meetings, removing impediments and promoting continuous improvement.";
      } else if (index === 10) {
        details =
          "Skills to automate software testing with Selenium 4 and Java, from setup to advanced test scripts, ensuring efficient and reliable development.";
      }

      return {
        ...item,
        title,
        details,
      };
    }),
  },
  home: {
    doors: {
      eyebrow: "Where to start",
      client: {
        tag: "For clients",
        title: "Work with me",
        body: "Products that already work and bespoke services: AI automation, websites and deployments.",
        cta: "See what I offer",
      },
      recruiter: {
        tag: "For teams and recruiters",
        title: "My background",
        body: "Experience since 2021, stack, education and the CV as a PDF.",
        cta: "See my background",
      },
    },
    offer: { eyebrow: "What I offer", title: "How I can help", more: "See products and services" },
    work: { eyebrow: "Selection", title: "Recent work", more: "All projects" },
  },
  offer: {
    eyebrow: "What I offer",
    title: "Products and services",
    description: "Systems I already use and can set up for you, and bespoke work when your case does not fit in a box.",
    kinds: { product: "Product", service: "Service" },
    interest: "I am interested",
    proof: "See it in projects",
    products: {
      label: "Products",
      description: "Ready-made systems I adapt to your case. Fixed scope and a quick start.",
      items: [
        {
          id: "marketing",
          title: "Automated marketing team",
          status: "In development",
          summary:
            "A team of AI agents that plans, writes and prepares your business content. You review and approve.",
          points: ["Editorial calendar and drafts", "Tuned to your voice and channels", "Nothing goes out without your sign-off"],
        },
        {
          id: "brian",
          title: "Your own Brian",
          status: "In personal use",
          summary:
            "A second brain with an assistant: you jot things down, ask, and get daily summaries, to-dos and whatever you left half done.",
          points: ["Notes, to-dos and lists in one place", "A daily summary of where you stand", "Built around you: your topics and routines"],
        },
      ],
    },
    services: {
      label: "Services",
      description: "Bespoke work, from the first conversation to delivery.",
      items: [
        {
          id: "web",
          title: "Bespoke websites",
          summary: "From design to launch: fast websites, multilingual when needed and easy to maintain.",
          points: ["Design and development", "Technical SEO and performance", "Domain and deployment"],
          proof: true,
        },
        {
          id: "automation",
          title: "Automation with AI agents",
          summary: "I find the repetitive parts of your day and turn them into a flow that runs on its own, with oversight where it matters.",
          points: ["Process analysis", "Custom agents and flows", "Human review at the key steps"],
          proof: false,
        },
        {
          id: "devops",
          title: "CI/CD and deployments",
          summary: "Pipelines, environments and reproducible deployments: what I do every day as a DevOps Engineer.",
          points: ["Build and test pipelines", "Automated deployment", "Documented release cycle"],
          proof: false,
        },
        {
          id: "advice",
          title: "Technical guidance",
          summary: "A project review, a stack decision or hands-on training in AI-assisted development.",
          points: ["Code and architecture review", "Stack selection", "Hands-on sessions with your team"],
          proof: false,
        },
      ],
    },
    process: {
      label: "How I work",
      description: "Four steps, no surprises.",
      steps: [
        { title: "Conversation", body: "You tell me the problem. If I am not the right person, I will say so." },
        { title: "Proposal", body: "Scope, timeline and price, in writing." },
        { title: "Build", body: "Short deliveries you can see and try." },
        { title: "Handover", body: "Documented and in your hands, with support at launch." },
      ],
    },
  },
  contact: {
    eyebrow: "Contact",
    title: "Write to me",
    description:
      "Job offers, projects or a technical question. Use the form or write straight to my inbox.",
    form: {
      title: "Form",
      helper: "All fields are required. I reply by email.",
      name: { label: "Name", placeholder: "Your name" },
      email: { label: "Email", placeholder: "your@email.com" },
      message: { label: "Message", placeholder: "Context and timing, if any" },
      submit: "Send message",
    },
    platforms: {
      title: "Elsewhere",
      subtitle: "Professional profile, code and email.",
    },
    availability: {
      title: "Available for collaboration",
      description:
        "Open to new roles and projects. Remote-first; hybrid or on-site in Madrid.",
    },
  },
  ui: {
    present: "now",
    stage: "Stage",
    hero: {
      status: {
        title: "Status",
        uptime: "uptime",
        years: "{n} years · since {from}",
        head: "HEAD",
        build: "last build",
        focus: "focus",
        focusValue: "CI/CD · applied AI",
      },
      now: "Now",
      contact: "Contact",
    },
    sectionNav: "Section index",
    socialProfile: "{name} profile",
    projectCounter: "Project",
    copyEmail: "Copy email",
    copyLinkShort: "Link",
    emailCopied: "Email copied",
    madridTime: "Time in Madrid",
    languageCurrent: "Language",
    languageSwitch: "switch to Spanish",
    carousel: {
      zoom: "Enlarge image {n} of {total}",
      prev: "Previous image",
      next: "Next image",
      goTo: "Go to image {n} of {total}",
      zoomed: "enlarged view",
      close: "Close enlarged view",
    },
    scrollTop: "Back to top",
    a11y: {
      skipToContent: "Skip to main content",
      mainNav: "Main navigation",
      footerNav: "Footer navigation",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      logoAlt: "Personal logo",
      aboutPhotoAlt: "Alonso Viñé, developer and analyst",
      toDark: "Switch to dark mode",
      toLight: "Switch to light mode",
      copyLink: "Copy link to this section",
      linkCopied: "Link copied",
      close: "Close",
    },
    locale: "en-GB",
    contactCta: "Write to me",
    menu: "Menu",
    notFound: {
      title: "Page not found",
      body: "This address does not exist, or no longer does. The portfolio is still on the home page.",
      back: "Back to home",
    },
    cursor: { zoom: "Zoom", open: "Open" },
    print: {
      label: "Print or save as PDF",
      hint: "A4 version generated from this very page",
    },
    theme: { light: "Light", dark: "Dark" },
    build: { label: "Build", audit: "Audit on PageSpeed" },
    boot: {
      command: "npm run build -- --profile alonso-vine",
      engine: "Next.js 16 · static export · GitHub Pages",
      compiling: "compiling sections",
      ready: "ready in",
      skip: "Press any key to skip",
    },
    palette: {
      label: "Command palette",
      open: "Commands",
      placeholder: "Type a section or an action",
      empty: "Nothing matches “{q}”.",
      footer: "↑ ↓ move · ↵ run · esc close",
      groups: { nav: "Go to", actions: "Actions", links: "Links" },
      actions: {
        theme: "Switch to {mode} mode",
        lang: "Cambiar a español",
        copyEmail: "Copy the email address",
        cv: "Download the CV as PDF",
        print: "Print or save as PDF",
        terminal: "Open the terminal",
        retro: "Toggle retro mode",
        top: "Back to the top",
      },
      done: { copied: "Email copied to the clipboard", failed: "Could not copy; the email is {email}" },
    },
    terminal: {
      eyebrow: "Console",
      title: "The CV, in a terminal",
      description: "Everything above, queryable with commands. Type help to start, or press Ctrl K (⌘K on a Mac) anywhere.",
      window: "alonso@portfolio: ~",
      inputLabel: "Terminal command",
      hint: "Try: whoami · ls · git log · stack · projects · contact",
      notFound: "command not found: {cmd}. Type help.",
      denied: "Permission denied: this portfolio is read-only.",
      exit: "Nowhere to exit to: this is the web. Try cd contact.",
      moved: "→ {section}",
      noSection: "No such section. Options: {list}",
      downloading: "Downloading {file}…",
      themeSet: "Theme: {mode}",
      langSet: "Language: Español",
      retro: "Retro mode toggled. Esc to leave.",
      help: [
        ["help", "this help"],
        ["whoami", "who I am"],
        ["now", "current role"],
        ["ls", "what the portfolio holds"],
        ["cd <section>", "jump to a section"],
        ["git log", "career as a history"],
        ["stack [area]", "technologies by area"],
        ["projects", "personal projects and links"],
        ["education", "courses and certifications"],
        ["contact", "email and profiles"],
        ["cv", "download the CV"],
        ["theme · lang · retro", "preferences"],
        ["clear", "clear the screen"],
      ],
    },
    pipeline: {
      title: "How this site ships",
      description: "GitHub Actions, on every commit to main that starts with deploy:. The stages are the real workflow's.",
      steps: ["checkout", "setup node 22", "npm ci", "next build", "upload artifact", "deploy pages"],
      status: { queued: "queued", running: "running", done: "done" },
      replay: "Replay",
    },
    colophon:
      "Set in Instrument Serif, Schibsted Grotesk and IBM Plex Mono. Static site exported with Next.js.",
    experience: {
      tech: "Technologies",
      current: "Ongoing",
      project: "Project",
      more: "{n} more",
      less: "show less",
    },
    education: {
      certificate: "Certificate",
      view: "View certificate",
    },
    retro: {
      on: "RETRO MODE ON",
      off: "RETRO MODE OFF",
      hint: "Press Esc or konami again to toggle",
      close: "Close retro mode",
    },
    form: {
      intents: {
        job: "Job offer",
        freelance: "Freelance / Project",
        networking: "Networking",
        technical: "Technical question",
        other: "Other",
      },
      intentLabel: "What's this about?",
      intentPlaceholder: "Pick a topic",
      responseTime: "I usually reply within 24h",
      topic: "Topic",
      sending: "Sending...",
      successTitle: "Got it · message received.",
      successBefore: "I'll reply within 24 hours. In the meantime, check out my ",
      successProjects: "projects",
      successMiddle: " or my ",
      successExperience: "experience",
      sendAnother: "Send another message",
      linkedinDesc: "Professional profile",
      githubDesc: "Projects and code",
      instagramDesc: "Professional account",
      errors: {
        intent: "Pick a topic for your message.",
        nameRequired: "Name is required.",
        min: "Must be at least {n} characters.",
        max: "Can't exceed {n} characters.",
        emailRequired: "Email is required.",
        emailLong: "Email is too long.",
        emailInvalid: "Please enter a valid email.",
        messageRequired: "Message is required.",
        tooFast: "Please take a moment to fill out the form.",
        fix: "Please fix the errors above.",
        wait: "Please wait {n}s before sending another message.",
        keys: "Missing EmailJS keys",
        failed: "Something went wrong. Please try later.",
      },
    },
  },
  socialLinks,
};
