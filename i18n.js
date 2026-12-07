/* ==========================================================
   Cambio de idioma ES / EN
   - El HTML queda en español (idioma base, bueno para SEO).
   - Al elegir EN, el script busca cada texto en español y lo
     reemplaza por su traducción. Al volver a ES, restaura el original.
   - Si agregas texto nuevo al HTML, añade su traducción en `EN`.
   ========================================================== */
(function () {
  'use strict';

  // Clave = texto en español (con espacios normalizados) → valor = inglés
  const EN = {
    // Barra superior y navegación
    'Diseñadora Web | Diseñadora Gráfica | UX/UI': 'Web Designer | Graphic Designer | UX/UI',
    'Navegación principal': 'Main navigation',
    'Abrir menú': 'Open menu',
    'Idioma': 'Language',
    'Diseño UX/UI': 'UX/UI Design',
    'Proyectos': 'Projects',
    'Diseño gráfico': 'Graphic Design',
    'Acerca de': 'About',
    'Experiencia': 'Experience',

    // Hero
    'Diseñando experiencias digitales claras, funcionales y con propósito.': 'Designing clear, functional digital experiences with purpose.',
    'Soy Diana Montero,': "I'm Diana Montero,",
    'diseñadora web especializada en UX/UI,': 'a web designer specialized in UX/UI,',
    'con experiencia en diseño de interfaces, desarrollo front-end y SEO técnico. Combino una mirada estética cuidada con conocimientos técnicos sólidos.': 'with experience in interface design, front-end development and technical SEO. I combine a refined aesthetic eye with solid technical knowledge.',
    'Contáctame': 'Contact me',
    'Diseño web': 'Web design',
    'Foto de perfil de Diana Montero': 'Diana Montero profile photo',

    // Marquesina
    'Diseño Web • Diseño Gráfico • UI/UX Design • SEO Técnico • Desarrollo front-end •': 'Web Design • Graphic Design • UI/UX Design • Technical SEO • Front-end Development •',

    // Acerca
    'No solo una diseñadora': 'More than just a designer',
    'Mi trabajo une diseño, desarrollo y estrategia.': 'My work blends design, development and strategy.',
    'Cada sitio no solo se ve bien, también está optimizado para posicionar correctamente.': 'Every site not only looks good, it is also optimized to rank properly.',
    'Creo': 'I create',
    'experiencias digitales intencionales, funcionales y visibles.': 'intentional, functional and visible digital experiences.',
    'Ver proyectos': 'View projects',

    // Diseño web y desarrollo
    'Diseño web y desarrollo': 'Web design and development',
    'Proyecto de diseño web de Diana Montero. Mockup de un smartphone con la pantalla encendida mostrando la interfaz web de consultoría de Digital Twins de Innovision, colocado sobre un fondo de sofá azul.': "Web design project by Diana Montero. Smartphone mockup with the screen on, showing Innovision's Digital Twins consulting web interface, placed on a blue sofa background.",
    'Herramientas de diseño.': 'Design tools.',
    'Trabajo principalmente con Figma, Photoshop e Illustrator para crear experiencias visuales atractivas, enfocadas en la usabilidad y la identidad de marca.': 'I mainly work with Figma, Photoshop and Illustrator to create appealing visual experiences focused on usability and brand identity.',
    'Habilidades de desarrollo.': 'Development skills.',
    'Tengo experiencia práctica con HTML5, CSS, Tailwind, React y JavaScript, lo que me permite construir interfaces responsivas y dinámicas, integradas con herramientas modernas como Firebase.': 'I have hands-on experience with HTML5, CSS, Tailwind, React and JavaScript, which lets me build responsive, dynamic interfaces integrated with modern tools like Firebase.',

    // Habilidades
    'Mis habilidades': 'My skills',
    'Diseño Web.': 'Web Design.',
    'Desde el wireframe hasta el sitio terminado, construyo páginas funcionales, rápidas y visualmente sólidas.': 'From wireframe to finished site, I build functional, fast and visually solid pages.',
    'Diseño Gráfico.': 'Graphic Design.',
    'Edición de imágenes, creación de iconos y optimización de gráficos para piezas que se ven bien y cargan rápido.': 'Image editing, icon creation and graphics optimization for pieces that look great and load fast.',
    'Interfaces pensadas en el usuario: intuitivas, claras y con un flujo que invita a la acción.': 'User-centered interfaces: intuitive, clear, and with a flow that invites action.',
    'SEO Técnico.': 'Technical SEO.',
    'Estructura, velocidad y buenas prácticas técnicas para que los sitios no solo se vean bien, sino que sean encontrados.': "Structure, speed and technical best practices so sites don't just look good, they get found.",
    'Diseño web, UI/UX y desarrollo front-end': 'Web design, UI/UX and front-end development',
    'en distintos equipos y proyectos': 'across different teams and projects',

    // Experiencia
    'Sitio web de Hidrosinan': 'Hidrosinan website',
    'Figma diseño landings pages Innovision': 'Figma landing page design for Innovision',
    'Diseñadora Web, Cocktail Marketing': 'Web Designer, Cocktail Marketing',
    'Auxiliar de Diseño, Jungle System': 'Design Assistant, Jungle System',
    'Practicante en Desarrollo Web, DENEDIG': 'Web Development Intern, DENEDIG',
    'Becaria en Diseño Digital y Web, Invita Shopping': 'Digital & Web Design Intern, Invita Shopping',
    'jun. 2025 – actualidad': 'Jun 2025 – present',
    'dic. 2024 – may. 2025': 'Dec 2024 – May 2025',
    'may. 2024 – sept. 2024': 'May 2024 – Sep 2024',
    'ene. 2022 – nov. 2022': 'Jan 2022 – Nov 2022',
    'Empresas con las que he trabajado': "Companies I've worked with",
    'jun. 2026 – actualidad': 'Jun 2026 – present',
    'ago. 2025 – abr. 2026': 'Aug 2025 – Apr 2026',
    'nov. 2025 – abr. 2026': 'Nov 2025 – Apr 2026',
    'nov. 2025 – feb. 2026': 'Nov 2025 – Feb 2026',

    // Diseño UX/UI
    'Maquetados de sitios web y aplicaciones diseñados en Figma.': 'Website and app mockups designed in Figma.',
    'Maquetado web de Innovision en Figma': 'Innovision web mockup in Figma',
    'Diseño de la experiencia web y arquitectura de interfaz para dos landing pages especializadas en soluciones de Digital Twins (gemelos digitales) y Real Estate tecnológico.': 'Web experience design and interface architecture for two landing pages specialized in Digital Twins solutions and tech-driven Real Estate.',
    'Ver proyecto': 'View project',
    'Rediseño web y UX de AFEECI en Figma': 'AFEECI web and UX redesign in Figma',
    'AFEECI — Rediseño Web y Optimización UX': 'AFEECI — Web Redesign and UX Optimization',
    'Evolución digital de la plataforma de la ONG mediante una identidad visual más atractiva, jerarquía de color optimizada y una experiencia de usuario (UX) centrada en la accesibilidad y donación.': "Digital evolution of the NGO's platform through a more appealing visual identity, optimized color hierarchy and a user experience (UX) focused on accessibility and donations.",
    'Rediseño de etiquetado y organización para Brother': 'Labeling and organization redesign for Brother',
    'Brother — Rediseño de Etiquetado y Organización': 'Brother — Labeling and Organization Redesign',
    'Definición de paleta cromática y optimización visual para el rediseño de la línea de etiquetas y sistemas de organización orientados al usuario.': 'Color palette definition and visual optimization for the redesign of the label line and user-oriented organization systems.',
    'Nuevos bloques funcionales para la app interna Appletini': 'New functional blocks for the Appletini internal app',
    'Appletini — Expansión de Aplicación Web Interna': 'Appletini — Internal Web App Expansion',
    'Investigación, diseño e integración de nuevos bloques funcionales para escalar una herramienta web de uso interno, priorizando la eficiencia operativa.': 'Research, design and integration of new functional blocks to scale an internal web tool, prioritizing operational efficiency.',

    // Proyectos
    'Sitio web de Jogare': 'Jogare website',
    'Rediseño de la página de proveedor de juegos infantiles para Gobierno, con enfoque institucional.': "Redesign of the children's play equipment supplier page for Government, with an institutional focus.",
    'Sitio web de Hidrosina': 'Hidrosina website',
    'Diseño web para una empresa del sector energético.': 'Web design for a company in the energy sector.',
    'Sitio web de GSL Logística': 'GSL Logística website',
    'Diseño del sitio web de GSL Logística.': 'Website design for GSL Logística.',
    'Sitios web de Brother México': 'Brother México websites',
    'Brother Sitios 2026': 'Brother Sites 2026',
    'Landing pages, rediseño de páginas de producto y auditorías UX para Brother México.': 'Landing pages, product page redesigns and UX audits for Brother México.',
    'Sitio web de Cimatic': 'Cimatic website',
    'Diseño web, contenido y SEO técnico para una empresa de ERP.': 'Web design, content and technical SEO for an ERP company.',
    'Sitio web de Jungle System': 'Jungle System website',
    'Diseño web para una página enfocada en desarrollo de soluciones TI.': 'Web design for a site focused on IT solutions development.',
    'Sitio web de DAMA México': 'DAMA México website',
    'Diseño de una página de certificaciones de análisis de datos.': 'Design of a data analysis certifications page.',
    'Sitio web de Maestría en negocios digitales': "Master's in Digital Business website",
    'Maestría en negocios digitales': "Master's in Digital Business",
    'Sistema de comentarios desarrollado con React, Tailwind y Firebase.': 'Comment system built with React, Tailwind and Firebase.',

    // Footer y extras
    'Navegación': 'Navigation',
    'Contacto': 'Contact',
    'Volver arriba': 'Back to top',

    // <title> y meta description
    'Diana Montero — Diseñadora Web UX/UI y Diseño Gráfico': 'Diana Montero — UX/UI Web Designer & Graphic Design',
    'Portafolio de Diana Montero, diseñadora web especializada en UX/UI, diseño gráfico y SEO técnico.': 'Portfolio of Diana Montero, a web designer specialized in UX/UI, graphic design and technical SEO.'
  };

  // Alt de las imágenes de diseño gráfico (Aggreko 005–013)
  for (let n = 5; n <= 13; n++) {
    const num = String(n).padStart(3, '0');
    EN['Diseño gráfico Aggreko ' + num] = 'Aggreko graphic design ' + num;
  }

  const ATTRS = ['alt', 'aria-label', 'title'];
  const SKIP = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT']);
  const norm = s => s.replace(/\s+/g, ' ').trim();

  const origText = new WeakMap(); // nodo de texto → texto original
  const origAttr = new WeakMap(); // elemento → { atributo: original }
  let metaDesc = document.querySelector('meta[name="description"]');
  const origMeta = metaDesc ? metaDesc.getAttribute('content') : '';
  const origTitle = document.title;

  function translateText(node, lang) {
    if (!origText.has(node)) origText.set(node, node.nodeValue);
    const original = origText.get(node);
    if (lang === 'es') { node.nodeValue = original; return; }
    const key = norm(original);
    if (!key || !(key in EN)) return;
    const lead = original.match(/^\s*/)[0];
    const trail = original.match(/\s*$/)[0];
    node.nodeValue = lead + EN[key] + trail;
  }

  function translateAttrs(el, lang) {
    ATTRS.forEach(attr => {
      if (!el.hasAttribute(attr)) return;
      let store = origAttr.get(el);
      if (!store) { store = {}; origAttr.set(el, store); }
      if (!(attr in store)) store[attr] = el.getAttribute(attr);
      const original = store[attr];
      const key = norm(original);
      el.setAttribute(attr, lang === 'en' && key in EN ? EN[key] : original);
    });
  }

  function apply(lang) {
    // Textos
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: n => SKIP.has(n.parentNode.nodeName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => translateText(n, lang));

    // Atributos (alt, aria-label, title)
    document.querySelectorAll('[alt], [aria-label], [title]').forEach(el => translateAttrs(el, lang));

    // <title>, meta description y <html lang>
    document.title = lang === 'en' && norm(origTitle) in EN ? EN[norm(origTitle)] : origTitle;
    if (metaDesc) {
      const k = norm(origMeta);
      metaDesc.setAttribute('content', lang === 'en' && k in EN ? EN[k] : origMeta);
    }
    document.documentElement.lang = lang;

    // Estado visual de los botones
    document.querySelectorAll('.lang-switch__btn').forEach(btn => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    try { localStorage.setItem('lang', lang); } catch (e) { /* sin almacenamiento */ }
  }

  document.querySelectorAll('.lang-switch__btn').forEach(btn => {
    btn.addEventListener('click', () => apply(btn.dataset.lang));
  });

  // Idioma guardado (por defecto, español)
  let saved = 'es';
  try { saved = localStorage.getItem('lang') || 'es'; } catch (e) { /* noop */ }
  if (saved === 'en') apply('en');
})();
