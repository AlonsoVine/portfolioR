export type NavLink = {
  label: string;
  href: string;
};

export type SocialIconId = "linkedin" | "github" | "instagram" | "twitter";
export type SkillCardIconId =
  | "code"
  | "layers"
  | "cloud"
  | "database"
  | "wrench"
  | "badge";

export type SocialLink = {
  label: string;
  href: string;
  icon: SocialIconId;
};

export type SkillCard = {
  title: string;
  icon: SkillCardIconId;
  tone: "blue" | "green" | "teal" | "purple" | "amber" | "rose";
  items: string[];
};

export type Experience = {
  position: "left" | "right";
  title: string;
  company: string;
  project?: string;
  location?: string;
  period: string;
  tech?: string[];
  bullets: string[];
};

export type Project = {
  title: string;
  description: string;
  image: string;
  gallery?: string[];
  logo?: string;
  video?: string;
  tech: string[];
  featured?: boolean;
  spotlight?: boolean;
  demoLinkLabel?: string;
  singleImage?: boolean;
  /** Pieza con escenografía propia en lugar de la galería (ver ProjectsGrid). */
  showcase?: "prensa" | "renamer" | "liberty" | "aurelia";
  /** Línea que sustituye a los enlaces cuando no hay demo ni código públicos (encargos de cliente). */
  note?: string;
  /** Mascota sentada sobre el filete superior de la fila (el gato del pie de la web de la finca). */
  /** `tuner`: afinador bajo el título (la web de la violinista). `inscription`: fecha romana con laurel (Aurelia). `pixel`: pantalla de 8 × 8 que pinta un corazón (Del electrón al píxel). */
  mascot?: "cat" | "tuner" | "inscription" | "pixel";
  links: {
    demo?: string;
    code?: string;
  };
};

export type Education = {
  institution: string;
  title: string;
  dates: string;
  details: string;
  image?: string;
};

export const ROUTES = {
  home: "/",
  offer: "/servicios/",
  projects: "/proyectos/",
  about: "/sobre-mi/",
  contact: "/contacto/",
} as const;

export const navLinks: NavLink[] = [
  { label: "Inicio", href: ROUTES.home },
  { label: "Servicios", href: ROUTES.offer },
  { label: "Proyectos", href: ROUTES.projects },
  { label: "Sobre m\u00ed", href: ROUTES.about },
  { label: "Contacto", href: ROUTES.contact },
];

/** Secciones con ancla dentro de cada ruta, con el número que muestran su cabecera y el índice marginal. */
export const PAGE_SECTIONS = {
  home: [
    { id: "hero", index: "00" },
    { id: "doors", index: "00.1" },
    { id: "home-offer", index: "00.2" },
    { id: "home-work", index: "00.3" },
  ],
  offer: [
    { id: "products", index: "01.1" },
    { id: "services", index: "01.2" },
    { id: "process", index: "01.3" },
  ],
  projects: [
    { id: "projects-personal", index: "02.1" },
    { id: "projects-professional", index: "02.2" },
  ],
  about: [
    { id: "about", index: "03" },
    { id: "experience", index: "03.1" },
    { id: "skills", index: "03.2" },
    { id: "education", index: "03.3" },
    { id: "terminal", index: "03.4" },
  ],
  contact: [{ id: "contact", index: "04" }],
};

export const heroContent = {
  title: "Alonso Vi\u00f1\u00e9",
  role: "Full Stack Developer \u00B7 DevOps & IA",
  location: "Madrid, Espa\u00f1a",
  availability: "Disponible para colaborar",
  subtitle:
    "Un poco m\u00e1s geek de lo que me gustar\u00eda admitir, pero por eso tus cosas acaban funcionando solas.",
  image: {
    front: {
      src: "/images/retrato-hero.webp",
      alt: "Retrato de Alonso Vi\u00f1\u00e9",
    },
  },
  ctas: {
    primary: { label: "Qu\u00e9 ofrezco", href: ROUTES.offer },
    secondary: {
      label: "Descargar CV",
      href: "/assets/cv/Alonso Vi\u00f1\u00e9 CV_Espa\u00f1ol.pdf",
      download: true,
    },
    tertiary: { label: "Escribirme", href: ROUTES.contact },
  },
};

export const aboutContent = {
  textBlocks: [
    "Llevo desde 2021 haciendo software para sitios donde un fallo sale caro: Defensa, con Atos e Inetum; FCC, con Fervimax; y ahora Seres, donde me ocupo de que cada versión llegue a producción sin sustos.",
    "Me llamo multidisciplinar porque he elegido estar en todas las fases: entender qué se necesita, diseñarlo, programarlo, desplegarlo y mantenerlo vivo. Hago front y back (Angular, React, Java/Spring, Node), automatizo lo que hay alrededor (GitLab CI/CD, Docker, Maven, Nexus) y uso agentes de IA para quitarme de encima lo repetitivo y dedicar la cabeza a lo que de verdad la necesita.",
    "Fuera del trabajo sigo construyendo: Liberty, una aplicación para llevar el patrimonio de casa sin que tus datos salgan del ordenador, y webs por encargo para negocios reales, como la de una casa rural junto a Doñana.",
  ],
  highlights: [
    {
      title: "Madrid, Espa\u00f1a",
      description:
        "Remoto preferente. Abierto a h\u00edbrido o presencial en Madrid.",
      icon: "pin",
    },
    {
      title: "Ingl\u00e9s C2",
      description:
        "EF SET Proficient. Preparado para entornos internacionales.",
      icon: "languages",
    },
    {
      title: "Foco en IA",
      description:
        "Bootcamp en Neoland; agentes de IA y prompt engineering en el d\u00eda a d\u00eda.",
      icon: "bot",
    },
  ],
  cta: {
    label: "Escribirme",
    href: ROUTES.contact,
  },
};

// Total de repos públicos según el autor; la sección Proyectos muestra solo una selección.
export const GITHUB_PROJECTS = 40;
export const CONTACT_EMAIL = "alonvineba@gmail.com";

export const socialLinks: SocialLink[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/alonso-vi\u00f1\u00e9-barrancos/",
    icon: "linkedin",
  },
  { label: "GitHub", href: "https://github.com/AlonsoVine", icon: "github" },
  { label: "Instagram", href: "https://www.instagram.com/alonso.vine/", icon: "instagram" },
];

// Instagram aparece en hero, contacto y pie en cuanto tenga URL
const INSTAGRAM_URL = "";
if (INSTAGRAM_URL) socialLinks.push({ label: "Instagram", href: INSTAGRAM_URL, icon: "instagram" });

export const skillCards: SkillCard[] = [
  {
    title: "Lenguajes y programación",
    icon: "code",
    tone: "blue",
    items: [
      "Java",
      "TypeScript",
      "JavaScript",
      "Node",
      "Python",
      "SQL",
      "PL/SQL",
      "Rust",
      "HTML5",
      "CSS3",
    ],
  },
  {
    title: "Frameworks y librerías",
    icon: "layers",
    tone: "green",
    items: [
      "Angular",
      "React",
      "Next.js",
      "Astro",
      "Spring Boot",
      "Express",
      "Django",
      "NestJS",
      "Mongoose",
      "PrimeNG",
      "Bootstrap",
      "Tailwind",
      "RxJS",
      "Android SDK",
      "Tauri",
      "GSAP",
      "Framer Motion",
      "WebGL (OGL)",
      "Three.js",
      "Web Audio API",
      "Lenis",
      "Vitest",
      "Playwright",
      "Vite",
    ],
  },
  {
    title: "Cloud y DevOps",
    icon: "cloud",
    tone: "teal",
    items: [
      "AWS",
      "Azure",
      "Docker",
      "Docker Compose",
      "Jenkins",
      "GitHub Actions",
      "GitLab CI/CD",
      "Maven",
      "Nexus",
      "SonarQube",
      "Nginx",
      "Vercel",
      "Cloudflare Workers",
      "GitHub Pages",
    ],
  },
  {
    title: "Bases de datos",
    icon: "database",
    tone: "purple",
    items: [
      "Oracle SQL Developer",
      "MySQL",
      "PostgreSQL",
      "Supabase",
      "MongoDB",
      "Firebase",
      "Análisis de datos (R)",
    ],
  },
  {
    title: "Herramientas y plataformas",
    icon: "wrench",
    tone: "rose",
    items: [
      "Git/GitHub/GitLab",
      "Linux",
      "Selenium",
      "Figma",
      "Postman",
      "Bash/Shell",
      "Power Platform",
      "Power Automate",
      "Power BI",
      "PowerApps",
      "Jira",
      "Scrum",
      "VS Code",
      "IntelliJ IDEA",
      "DBeaver",
      "PuTTY",
      "FileZilla",
      "Tailscale",
      "ffmpeg",
      "yt-dlp",
    ],
  },
  {
    title: "IA aplicada al desarrollo",
    icon: "code",
    tone: "teal",
    items: ["Claude Code", "GitHub Copilot", "ChatGPT", "OpenClaw"],
  },
];

export const experiences: Experience[] = [
  {
    position: "right",
    title: "DevOps Engineer \u00b7 CI/CD & Release Automation",
    company: "Seres",
    project: "Aplicaci\u00f3n central de Seres",
    location: "Madrid, Espa\u00f1a",
    period: "Ene 2026 - Actual",
    tech: [
      "GitLab",
      "GitLab CI/CD",
      "Nexus",
      "Java",
      "Maven",
      "Docker",
      "Jenkins",
      "SonarQube",
      "Bash/Shell",
      "Linux",
      "Scrum",
      "Jira",
    ],
    bullets: [
      "Lidero la modernizaci\u00f3n del ciclo de despliegue de proyectos Java distribuidos por cliente, sustituyendo el flujo manual actual por pipelines reproducibles en GitLab CI/CD.",
      "Dise\u00f1o e implemento pipelines de build, test y release con GitLab CI integrados con Nexus como repositorio de artefactos Maven.",
      "Estandarizo el versionado y la publicaci\u00f3n de artefactos para una cartera amplia de proyectos cliente, reduciendo errores y tiempos de release.",
      "Establezco pr\u00e1cticas de release seguras (semver, rollback, trazabilidad) y documento los pipelines para que el resto del equipo pueda mantenerlos.",
      "Colaboro con los equipos de desarrollo Java para integrar gates de calidad (linting, tests, cobertura con SonarQube) en el pipeline.",
      "Integro asistentes de IA en el día a día del desarrollo: revisión de código, generación de tests y documentación de pipelines, siempre con revisión humana antes de llegar a producción.",
    ],
  },
  {
    position: "left",
    title: "Ingeniero Inform\u00e1tico",
    company: "Inetum",
    project: "Minisdef (Ej\u00e9rcito del Aire y del Espacio)",
    location: "Madrid, Espa\u00f1a",
    period: "Dic 2024 - Jul 2025",
    tech: [
      "Angular",
      "TypeScript",
      "Bootstrap",
      "RxJS",
      "Java",
      "Spring Boot",
      "REST APIs",
      "Scrum",
      "Jira",
      "GitHub",
    ],
    bullets: [
      "Particip\u00e9 en el programa SL2000E para la gesti\u00f3n de la flota de sistemas del Ej\u00e9rcito del Aire.",
      "Desarroll\u00e9 interfaces din\u00e1micas con Angular, TypeScript, Bootstrap y RxJS conectadas a APIs REST.",
      "Colabor\u00e9 con equipos backend para recuperar, filtrar y validar datos operativos expuestos mediante servicios Java/Spring Boot.",
      "Coordin\u00e9 con equipos backend y funcionales dentro de un marco Scrum usando Jira y GitHub.",
      "Impuls\u00e9 mejoras de rendimiento y mantenibilidad durante la modernizaci\u00f3n del sistema.",
    ],
  },
  {
    position: "right",
    title: "Analista de Testing Automatizado y Soluciones Power Platform",
    company: "Fervimax Group (FCC)",
    project: "Digital Services / DevOps",
    location: "Madrid, Espa\u00f1a",
    period: "May 2024 - Nov 2024",
    tech: [
      "Selenium",
      "CI/CD",
      "Power Apps",
      "Power Automate",
      "Power BI",
      "Figma",
    ],
    bullets: [
      "Responsable de la automatizaci\u00f3n de pruebas dentro del pipeline CI/CD usando Selenium, asegurando la calidad y estabilidad del software.",
      "Apoy\u00e9 la preparaci\u00f3n y validaci\u00f3n de datos para pruebas automatizadas.",
      "Desarroll\u00e9 soluciones con Power Apps, Power Automate y Power BI para optimizar procesos y potenciar la toma de decisiones basada en datos.",
      "Apoy\u00e9 al equipo de dise\u00f1o con prototipos en Figma para asegurar experiencias consistentes.",
    ],
  },
  {
    position: "left",
    title: "Desarrollador Full Stack",
    company: "Atos (Cestic)",
    project: "SEMADE - Ministerio de Defensa",
    location: "Madrid, Espa\u00f1a",
    period: "Sep 2022 - Ago 2024",
    tech: [
      "Angular",
      "PrimeNG",
      "Bootstrap",
      "Java",
      "Spring Boot",
      "Oracle SQL",
      "Git",
      "GitHub",
    ],
    bullets: [
      "Desarroll\u00e9 funcionalidades backend con Java y Spring Boot, implementando APIs REST para gestionar y validar datos operativos de las Fuerzas Armadas.",
      "Us\u00e9 Oracle SQL para extraer, filtrar y validar informaci\u00f3n, soportando flujos de datos en la gesti\u00f3n de PCR.",
      "Transmisi\u00f3n peri\u00f3dica de datos al Ministerio de Sanidad para su validaci\u00f3n y consolidaci\u00f3n centralizada.",
      "Cre\u00e9 interfaces con Angular, Bootstrap y PrimeNG para experiencias de usuario intuitivas y atractivas.",
    ],
  },
  {
    position: "right",
    title: "Analista Funcional y de Datos & Scrum Master Assistant",
    company: "Atos (Cestic)",
    project: "SEMADE - Ministerio de Defensa",
    location: "Madrid, Espa\u00f1a",
    period: "Jul 2021 - Ago 2022",
    tech: [
      "SQL",
      "GitHub",
      "Git",
      "Jenkins",
      "Trello",
      "Postman",
      "Scrum",
      "Jira",
    ],
    bullets: [
      "Proyecto para el Ministerio de Defensa (MINISDEF) gestionando las PCR realizadas por las Fuerzas Armadas.",
      "Experiencia con SQL para automatizaci\u00f3n de procesos y flujos ETL sobre Oracle.",
      "Implementaci\u00f3n de pipelines en entornos Oracle, integrando validaciones SQL y transformaciones de datos automatizadas.",
      "Integraci\u00f3n continua con Jenkins y GitHub.",
      "SCRUM: planificaci\u00f3n, estimaci\u00f3n, seguimiento y mejora continua.",
    ],
  },
  {
    position: "left",
    title: "Desarrollador Full Stack",
    company: "Atos",
    project: "Soluciones IoT internas",
    location: "Madrid, Espa\u00f1a",
    period: "Mar 2021 - Jun 2021",
    tech: ["Angular", "Spring Boot", "Azure IoT", "Android", "Java"],
    bullets: [
      "Cre\u00e9 interfaces web responsivas con Angular para monitorear dispositivos IoT.",
      "Desarroll\u00e9 servicios REST con Spring Boot para orquestar la capa de negocio.",
      "Conect\u00e9 dispositivos mediante Azure IoT aportando telemetr\u00eda en tiempo real.",
      "Implement\u00e9 una app Android en Java para interactuar con la plataforma desde campo.",
    ],
  },
];
export const projects: Project[] = [
  {
    title: "Prensa",
    spotlight: true,
    showcase: "prensa",
    description:
      "Aplicación de escritorio que convierte una lista pública de YouTube en una carpeta de MP3 con título, artista, álbum, número de pista y carátula. Todo pasa en tu ordenador: sin cuentas, sin cookies y sin telemetría. Su web, con un vinilo en WebGL que gira a 33⅓ rpm de verdad, forma parte del proyecto.",
    image: "/images/proyectos/prensa/descargando-1920.webp",
    gallery: [
      "/images/proyectos/prensa/descargando-1920.webp",
      "/images/proyectos/prensa/inicio-1920.webp",
      "/images/proyectos/prensa/lista-1920.webp",
      "/images/proyectos/prensa/completado-1920.webp",
    ],
    tech: [
      "Aplicación de escritorio",
      "Tauri 2",
      "Rust",
      "React",
      "TypeScript",
      "yt-dlp",
      "ffmpeg",
      "Web: Vite",
      "GSAP",
      "WebGL (OGL)",
      "Lenis",
      "Playwright",
      "Windows · macOS · Linux",
    ],
    links: {
      demo: "https://prensa.alonsovine.com/",
      code: "https://github.com/AlonsoVine/prensa-web",
    },
  },
  {
    title: "Liberty",
    featured: true,
    spotlight: true,
    showcase: "liberty",
    description:
      "Aplicación de escritorio para gestionar el patrimonio del hogar: reúne cuentas, inversiones, inmuebles y deudas, y ayuda a seguir ingresos, gastos y evolución. Privada por diseño: funciona localmente, sin cuentas ni servidores.",
    image: "/images/proyectos/liberty/panel-inicio.webp",
    gallery: [
      "/images/proyectos/liberty/panel-inicio.webp",
      "/images/proyectos/liberty/panel-cartera.webp",
      "/images/proyectos/liberty/panel-distribucion.webp",
      "/images/proyectos/liberty/panel-evolucion.webp",
      "/images/proyectos/liberty/panel-rentabilidad.webp",
      "/images/proyectos/liberty/panel-ingresos.webp",
      "/images/proyectos/liberty/panel-inmuebles.webp",
      "/images/proyectos/liberty/panel-fiscal.webp",
      "/images/proyectos/liberty/misdatos-activos.webp",
    ],
    logo: "/images/proyectos/liberty/logo_liberty.png",
    video: "/images/proyectos/liberty/liberty-demo.mp4",
    tech: [
      "Aplicación de escritorio",
      "100% local",
      "Gestión patrimonial",
      "Rentabilidad (TIR)",
      "Importación Excel/CSV",
      "Sin nube",
      "Sin cuentas",
      "Sin telemetría",
    ],
    links: {
      demo: "https://liberty.alonsovine.com/",
      code: "https://github.com/AlonsoVine/liberty",
    },
  },
  {
    title: "Aurelia",
    featured: true,
    spotlight: true,
    showcase: "aurelia",
    mascot: "inscription",
    description:
      "App de bienestar inspirada en Marco Aurelio: hábitos y rutinas, entreno con sesión en directo y progresión de pesos, comida con la foto del plato analizada por IA, sueño en un reloj de 24 horas y peso con previsión de llegada. Cada día cumplido dora una corona de laurel y se asciende de Tirón a Emperador. Se instala desde el navegador, gratis y sin cuentas.",
    image: "/images/proyectos/aurelia/hoy-2.webp",
    logo: "/images/proyectos/aurelia/icono.svg",
    tech: [
      "PWA instalable",
      "React",
      "Vite",
      "Node.js",
      "SQLite",
      "Claude API",
      "Avisos push",
      "Docker",
      "Sin cuentas",
    ],
    links: {
      demo: "https://aurelia.alonsovine.com/",
      code: "https://github.com/AlonsoVine/aurelia-app",
    },
  },
  {
    title: "PhotoDateRenamer",
    spotlight: true,
    singleImage: true,
    showcase: "renamer",
    description:
      "Renombra fotos con la fecha de captura EXIF o, si falta, la fecha del archivo. Disponible como web y aplicación portable para Windows; procesa las fotos localmente, sin enviarlas a servicios externos.",
    image: "/images/proyectos/photoDateRenamer/captura_card.webp",
    logo: "/images/proyectos/photoDateRenamer/logo_photo_date_renamer.webp",
    tech: ["Navegador", "Metadatos EXIF", "Procesamiento local", "Renombrado por lotes"],
    links: {
      demo: "https://photodaterenamer.alonsovine.com/",
      code: "https://github.com/AlonsoVine/PhotoDateRenamer",
    },
  },
  {
    title: "Del electrón al píxel",
    mascot: "pixel",
    description:
      "Web didáctica que explica cómo funciona un ordenador bajando con el scroll: de la tensión en un cable al transistor, las puertas lógicas y el píxel en pantalla. Mientras lees, una torre de PC en 3D se monta pieza a pieza, con tus manos y en el orden de un montaje real. Una CPU de juguete de 8 bits, con 32 bytes de memoria y una pantalla de 8 × 8, ejecuta el programa del dibujo que elijas, y al final puedes girar el PC y abrir cada pieza.",
    image: "/images/proyectos/electron/portada.webp",
    tech: ["HTML", "CSS", "JavaScript sin build", "Three.js", "Web Audio", "CSP estricta", "Playwright"],
    links: {
      demo: "https://electron.alonsovine.com/",
      code: "https://github.com/AlonsoVine/del-electron-al-pixel",
    },
  },
  {
    title: "Jardín Digital",
    featured: true,
    description:
      "Web artesana para registrar y acompa\u00f1ar la vida de las plantas. Incluye panel con KPIs, filtros din\u00e1micos, exportaci\u00f3n de fichas (JSON/TXT/CSV), tema claro/oscuro, sonido ambiente y hojas flotantes.",
    image: "/images/proyectos/jardinDigital/jardinDigitalFoto3.webp",
    gallery: [
      "/images/proyectos/jardinDigital/jardinDigitalFoto3.webp",
      "/images/proyectos/jardinDigital/jardinDigitalFoto0.webp",
      "/images/proyectos/jardinDigital/jardinDigitalFoto1.webp",
      "/images/proyectos/jardinDigital/jardinDigitalFoto2.webp",
      "/images/proyectos/jardinDigital/jardinDigitalFoto4.webp",
      "/images/proyectos/jardinDigital/jardinDigitalFoto5.webp",
      "/images/proyectos/jardinDigital/jardinDigitalFoto6.webp",
      "/images/proyectos/jardinDigital/jardinDigitalFoto7.webp",
      "/images/proyectos/jardinDigital/jardinDigitalFoto8.webp",
      "/images/proyectos/jardinDigital/jardinDigitalFoto9.webp",
      "/images/proyectos/jardinDigital/jardindigitalFoto01.webp",
    ],
    tech: ["Angular", "TypeScript", "Tailwind CSS", "LocalStorage", "JSON"],
    links: {
      demo: "https://jardin-digital.alonsovine.com/",
      code: "https://github.com/AlonsoVine/jardin-digital",
    },
  },
  {
    title: "Space Invaders",
    featured: true,
    description:
      "Reimaginaci\u00f3n del cl\u00e1sico arcade en JavaScript + HTML5 Canvas, jugable online. Incluye 6 modos (cl\u00e1sico, oleadas, supervivencia, contrarreloj y 2 jugadores cooperativo y competitivo), sistema de logros y recompensas, personalizaci\u00f3n de nave y bestiario de enemigos derrotados. Con tests (Vitest), linting y hooks de pre-commit.",
    image: "/images/proyectos/spaceInvaders/menu-seleccion-partida.webp",
    gallery: [
      "/images/proyectos/spaceInvaders/menu-seleccion-partida.webp",
      "/images/proyectos/spaceInvaders/gameplay-clasico.webp",
      "/images/proyectos/spaceInvaders/menu-edicion-nave.webp",
      "/images/proyectos/spaceInvaders/gameplay-oleadas.webp",
      "/images/proyectos/spaceInvaders/menu-bestiario.webp",
      "/images/proyectos/spaceInvaders/gameplay-2p-coop.webp",
      "/images/proyectos/spaceInvaders/menu-resumen-partidas.webp",
      "/images/proyectos/spaceInvaders/gameplay-contrareloj.webp",
    ],
    tech: ["JavaScript", "HTML5 Canvas", "Vitest"],
    links: {
      demo: "https://spaceinvaders.alonsovine.com/",
      code: "https://github.com/AlonsoVine/spaceInvaders",
    },
  },
];
/** Encargos para clientes: van en su propio bloque (03.2) y no cuentan en el total de GitHub. */
export const professionalProjects: Project[] = [
  {
    title: "Finca Olivar de Gato",
    featured: true,
    spotlight: true,
    description:
      "Web para una casa rural junto a Doñana, en Villamanrique de la Condesa (Sevilla). El scroll cuenta un día en la finca del amanecer a la noche, un mapa ilustrado enlaza las rutas del entorno y la página de eventos enciende las guirnaldas al anochecer. Reservas por Airbnb, formulario de celebraciones que se envía por WhatsApp o correo sin servidor, galería filtrable y SEO local con sitemap.",
    image: "/images/proyectos/finca/inicio.webp",
    gallery: [
      "/images/proyectos/finca/inicio.webp",
      "/images/proyectos/finca/dia-1.webp",
      "/images/proyectos/finca/dia-2.webp",
      "/images/proyectos/finca/guirnalda.webp",
      "/images/proyectos/finca/alojamiento.webp",
      "/images/proyectos/finca/galeria.webp",
      "/images/proyectos/finca/formulario.webp",
      "/images/proyectos/finca/mapa.webp",
    ],
    tech: ["Astro 5", "TypeScript", "GSAP · ScrollTrigger", "Lenis", "SEO local", "Sitemap", "Accesibilidad", "Sin cookies"],
    note: "Encargo de cliente",
    mascot: "cat",
    links: {
      demo: "https://fincaolivardegato.com/",
      code: "https://github.com/AlonsoVine/cli-finca-olivar-de-gato",
    },
  },
  {
    title: "Belén Pérez",
    featured: true,
    spotlight: true,
    description:
      "Portfolio de la violinista Belén Pérez Mora. El scroll recorre su violín en 3D: se entra en la caja, donde nace el sonido y está su firma en la etiqueta del lutier, y se sale por las cuatro cuerdas, cada una con una faceta de su trayectoria. Repertorio para escuchar, su proyecto propio (ARQEA), galería y contrataciones.",
    image: "/images/proyectos/belen/inicio.webp",
    gallery: [
      "/images/proyectos/belen/inicio.webp",
      "/images/proyectos/belen/arco.webp",
      "/images/proyectos/belen/interior.webp",
      "/images/proyectos/belen/firma.webp",
      "/images/proyectos/belen/cuerdas.webp",
      "/images/proyectos/belen/repertorio.webp",
    ],
    tech: ["Vite", "Three.js", "GSAP", "Lenis", "3D en tiempo real", "Sonido"],
    note: "Encargo de cliente",
    mascot: "tuner",
    links: {
      demo: "https://belen-perez.alonsovine.com/",
      code: "https://github.com/AlonsoVine/belen-perez",
    },
  },
];
export const education: Education[] = [
  {
    institution: "Universidad Tecnol\u00f3gica",
    title: "Inteligencia Artificial para Programadores",
    dates: "2025",
    details:
      "Curso universitario especializado de 200 horas enfocado en el uso pr\u00e1ctico de la IA en desarrollo de software. Incluye aprendizaje autom\u00e1tico, redes neuronales, NLP, visi\u00f3n artificial, big data, optimizaci\u00f3n de modelos y despliegue en producci\u00f3n, proporcionando una base s\u00f3lida y aplicada en IA moderna.",
    image:
      "/images/certificados/Certificado-Utamed-InteligenciaArtificialParaProgramadores_page-0001.webp",
  },
  {
    institution: " Universitat Oberta de Catalunya",
    title: "Iniciaci\u00f3n a la Inteligencia Artificial",
    dates: "2025",
    details:
      "Certificado universitario de formaci\u00f3n continua en fundamentos de Inteligencia Artificial, con 24 cr\u00e9ditos ECTS y una dedicaci\u00f3n de 600 horas. Proporciona conocimientos esenciales sobre los principios de la IA, su contexto acad\u00e9mico y su aplicaci\u00f3n en entornos reales.",
    image: "/images/certificados/Certificado-UOC-Iniciacion-IA_page-0001.webp",
  },
  {
    institution: "Universidad Nebrija",
    title: "Prompt Engineering",
    dates: "2025",
    details:
      "Curso universitario en Prompt Engineering orientado al dise\u00f1o, optimizaci\u00f3n e integraci\u00f3n de prompts avanzados para sistemas de IA generativa. Incluye fundamentos de IA, creaci\u00f3n de chatbots, mejora de interacci\u00f3n, aplicaci\u00f3n \u00e9tica y despliegue de soluciones basadas en ChatGPT en entornos web y aplicaciones.",
    image:
      "/images/certificados/Certificado-UniversidadNebrija-PromptEngineering.webp",
  },
  {
    institution: "Neoland",
    title: "Bootcamp Full Stack Web \u00b7 Especializaci\u00f3n en Desarrollo con Agentes IA",
    dates: "2025",
    details:
      "Bootcamp intensivo de 360 horas en desarrollo web full stack (HTML5, CSS3, JavaScript, TypeScript, React y Node.js) con especializaci\u00f3n en construcci\u00f3n de aplicaciones potenciadas por agentes de IA y prompt engineering.",
    image: "/images/certificados/certificado_bootcamp_neoland_desarrolloWeb.webp",
  },
  {
    institution: "AWS",
    title: "AWS Certified Cloud Practitioner",
    dates: "2024",
    details:
      "El certificado AWS Cloud Practitioner acredita conocimientos fundamentales sobre la nube, incluyendo los servicios principales de AWS, seguridad, modelos de precios y conceptos clave de facturaci\u00f3n.",
    image: "/images/certificados/Certificado AWS.webp",
  },
  {
    institution: "EF SET",
    title: "EF SET English Certificate (C2 Proficient)",
    dates: "2024",
    details:
      "Certifica el nivel de ingl\u00e9s seg\u00fan el Marco Com\u00fan Europeo, evaluando habilidades de lectura y comprensi\u00f3n auditiva.",
    image: "/images/certificados/EF SET Certificate ingl\u00e9s_recortada.webp",
  },
  {
    institution: "GitHub",
    title: "GitHub Foundations",
    dates: "2024",
    details:
      "Valida conocimientos de Git y GitHub para gesti\u00f3n de proyectos y colaboraci\u00f3n en repositorios.",
    image: "/images/certificados/GitHubFoundations_Badge20241008_page-0001.webp",
  },
  {
    institution: "LPI",
    title: "LPI Linux Essentials",
    dates: "2024",
    details:
      "Acredita habilidades para manejar conceptos b\u00e1sicos de Linux, incluyendo su funcionamiento, l\u00ednea de comandos y gesti\u00f3n de archivos, fomentando una base s\u00f3lida en software de c\u00f3digo abierto.",
    image: "/images/certificados/Udemy_certificate_Linux_essentials.webp",
  },
  {
    institution: "Microsoft Learn",
    title: "Crear y administrar aplicaciones de lienzo con Power Apps",
    dates: "2024",
    details:
      "Reconoce habilidades para dise\u00f1ar, construir y gesti\u00f3nar aplicaciones en Power Apps, integrando datos y creando soluciones personalizadas sin programaci\u00f3n avanzada.",
    image:
      "/images/certificados/Credencial - vinebarrancoalonso _ Microsoft Learn_Crea y administra aplicaciones de lienzo con Power Apps_page-0001.webp",
  },
  {
    institution: "Udemy",
    title: "Scrum Master",
    dates: "2024",
    details:
      "Certifica habilidades para liderar equipos \u00e1giles, aplicando principios y pr\u00e1cticas de Scrum, facilitando reuniones clave, eliminando impedimentos y promoviendo la mejora continua en proyectos de desarrollo \u00e1gil.",
    image: "/images/certificados/Udemy_certificate_Scrum_master.webp",
  },
  {
    institution: "Udemy",
    title: "Selenium 4",
    dates: "2024",
    details:
      "Habilidades para automatizar pruebas de software utilizando Selenium 4 con Java, cubriendo desde la instalaci\u00f3n y configuraci\u00f3n hasta la creaci\u00f3n de scripts de prueba avanzados, garantizando un desarrollo de software m\u00e1s eficiente y confiable.",
    image: "/images/certificados/Udemy_certificate_Selenium.webp",
  },
];
