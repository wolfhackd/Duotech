export type Locale = "pt" | "en" | "es";

export interface ServiceItem {
  id: string;
  category: "digital" | "hardware" | "support";
  icon: "globe" | "cpu" | "cloud" | "shield" | "wrench" | "code";
  title: string;
  description: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  tag: string;
  title: string;
  client: string;
  summary: string;
  metrics: string;
  details: string;
  stack: string[];
}

export interface SiteContent {
  nav: {
    home: string;
    about: string;
    services: string;
    portfolio: string;
    contact: string;
    cta: string;
  };
  hero: {
    badge: string;
    headlineLine1: string;
    headlineLine2: string;
    subheadline: string;
    chips: [string, string, string];
    primaryCta: string;
    secondaryCta: string;
    partnersLabel: string;
    clientsServed: string;
    callouts: {
      hardware: { line1: string; line2: string };
      cloud: { line1: string; line2: string };
      support: { line1: string; line2: string };
    };
  };
  about: {
    eyebrow: string;
    title: string;
    description: string;
    pillars: {
      title: string;
      description: string;
      items: string[];
    }[];
    stats: { value: string; label: string }[];
  };
  services: {
    eyebrow: string;
    title: string;
    description: string;
    filters: {
      all: string;
      digital: string;
      hardware: string;
      support: string;
    };
    learnMore: string;
    items: ServiceItem[];
  };
  portfolio: {
    eyebrow: string;
    title: string;
    description: string;
    viewCase: string;
    close: string;
    stackLabel: string;
    items: ProjectItem[];
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    channels: {
      title: string;
      value: string;
      hint: string;
      href?: string;
    }[];
    form: {
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      subject: string;
      subjects: string[];
      message: string;
      messagePlaceholder: string;
      submit: string;
      successTitle: string;
      successBody: string;
      sendAnother: string;
      errorRequired: string;
    };
  };
  footer: {
    tagline: string;
    rights: string;
  };
}

export const CONTENT: Record<Locale, SiteContent> = {
  pt: {
    nav: {
      home: "Início",
      about: "Sobre Nós",
      services: "Serviços",
      portfolio: "Portfólio",
      contact: "Contato",
      cta: "Fale Conosco",
    },
    hero: {
      badge: "Inovação & Performance",
      headlineLine1: "Duas mentes. Uma missão.",
      headlineLine2: "Tecnologia em ação.",
      subheadline:
        "Uma empresa focada em soluções digitais e manutenção de hardware.",
      chips: ["Soluções Digitais", "Manutenção de Hardware", "Suporte 24/7"],
      primaryCta: "Conheça Nossos Serviços",
      secondaryCta: "Falar com Especialista",
      partnersLabel: "Parceiros & Certificações",
      clientsServed: "+500 Clientes Atendidos",
      callouts: {
        hardware: { line1: "Hardware Lab", line2: "100% Equipado" },
        cloud: { line1: "Sistemas Web", line2: "& Cloud" },
        support: { line1: "Suporte", line2: "Especializado" },
      },
    },
    about: {
      eyebrow: "Sobre Nós",
      title: "Engenharia de software e precisão em hardware no mesmo lugar.",
      description:
        "A DUOTECH nasceu da união de duas especialidades complementares: desenvolvimento digital de alta performance e diagnóstico eletrônico avançado. Entregamos tecnologia ponta a ponta para empresas que não podem parar.",
      pillars: [
        {
          title: "Divisão Digital & Cloud",
          description:
            "Arquitetamos sistemas web rápidos, APIs seguras, painéis analíticos e migrações em nuvem sob medida para escalar o seu negócio.",
          items: [
            "Aplicações Web modernas em Next.js & TypeScript",
            "Automação de processos e integrações de API",
            "Infraestrutura cloud resiliente com monitoramento contínuo",
          ],
        },
        {
          title: "Laboratório de Hardware",
          description:
            "Bancada 100% equipada para micro-soldagem, recuperação de placas, manutenção preventiva e upgrade de estações de trabalho e servidores.",
          items: [
            "Diagnóstico eletrônico de alta precisão",
            "Manutenção de servidores, notebooks e workstations",
            "Laudo técnico detalhado e garantia estendida",
          ],
        },
      ],
      stats: [
        { value: "+500", label: "Clientes Atendidos" },
        { value: "99.8%", label: "Uptime em Sistemas Cloud" },
        { value: "24/7", label: "Suporte Especializado" },
        { value: "< 2h", label: "Tempo Médio de Resposta" },
      ],
    },
    services: {
      eyebrow: "Serviços",
      title: "Soluções integradas para impulsionar sua operação.",
      description:
        "Combine desenvolvimento digital, infraestrutura em nuvem e manutenção física de equipamentos com um único parceiro estratégico.",
      filters: {
        all: "Todos",
        digital: "Soluções Digitais",
        hardware: "Hardware Lab",
        support: "Suporte & Cloud",
      },
      learnMore: "Solicitar orçamento",
      items: [
        {
          id: "web-systems",
          category: "digital",
          icon: "globe",
          title: "Sistemas Web & SaaS",
          description:
            "Plataformas web sob medida, portais corporativos e dashboards em tempo real com foco em velocidade, UX e SEO.",
          highlights: ["Next.js & React", "APIs REST / GraphQL", "Performance A+"],
        },
        {
          id: "hardware-repair",
          category: "hardware",
          icon: "cpu",
          title: "Manutenção de Hardware",
          description:
            "Reparo avançado de placas-mãe, troca de componentes SMD, limpeza térmica e otimização para notebooks e desktops.",
          highlights: ["Micro-soldagem", "Diagnóstico em Bancada", "Garantia Técnica"],
        },
        {
          id: "cloud-infra",
          category: "support",
          icon: "cloud",
          title: "Infraestrutura & Cloud",
          description:
            "Arquitetura, migração e gerenciamento de ambientes AWS, Azure e GCP com backup automatizado e alta disponibilidade.",
          highlights: ["CI/CD Automatizado", "Backups Diários", "Escalabilidade"],
        },
        {
          id: "automation-code",
          category: "digital",
          icon: "code",
          title: "Integrações & Automação",
          description:
            "Conectamos ERPs, CRMs, gateways de pagamento e fluxos internos para eliminar tarefas repetitivas e erros manuais.",
          highlights: ["Webhooks & Bots", "ETL de Dados", "Dashboards"],
        },
        {
          id: "workstation-upgrade",
          category: "hardware",
          icon: "wrench",
          title: "Workstations & Servidores",
          description:
            "Montagem personalizada de máquinas de alta performance para engenharia, IA, edição e servidores locais corporativos.",
          highlights: ["Testes de Stress", "Refrigeração Otimizada", "Upgrade NVMe/RAM"],
        },
        {
          id: "support-247",
          category: "support",
          icon: "shield",
          title: "Suporte 24/7 & Segurança",
          description:
            "Atendimento contínuo remoto e presencial, hardening de redes, prevenção de incidentes e monitoração proativa.",
          highlights: ["SLA Contratual", "Plantão 24/7", "Auditoria Preventiva"],
        },
      ],
    },
    portfolio: {
      eyebrow: "Portfólio",
      title: "Projetos entregues com impacto real.",
      description:
        "Conheça alguns dos cases onde combinamos código limpo, cloud robusta e engenharia de hardware.",
      viewCase: "Ver detalhes",
      close: "Fechar",
      stackLabel: "Tecnologias & Recursos",
      items: [
        {
          id: "core-cloud",
          tag: "Sistemas Web & Cloud",
          title: "Plataforma de Telemetria Industrial",
          client: "Apex Logística",
          summary:
            "Dashboard em tempo real para monitorar 1.200 ativos conectados com alertas preditivos de falha.",
          metrics: "-42% em paradas não planejadas",
          details:
            "Desenvolvemos uma interface reativa em Next.js conectada a microsserviços de ingestão em nuvem, permitindo que operadores identifiquem anomalias térmicas e de energia antes de comprometer a linha.",
          stack: ["Next.js", "TypeScript", "PostgreSQL", "Docker", "AWS"],
        },
        {
          id: "lab-recovery",
          tag: "Hardware Lab",
          title: "Recuperação de Cluster de Renderização",
          client: "Estúdio Vértice",
          summary:
            "Diagnóstico, reparo eletrônico de placas e reestruturação térmica de 18 workstations de alta carga.",
          metrics: "100% do parque restaurado em 72h",
          details:
            "Nossa equipe executou reparos em circuito VRM, substituição de controladores danificados, troca de interface térmica de grau servidor e validação sob carga contínua por 24 horas.",
          stack: ["Micro-soldagem", "Diagnóstico SMD", "Thermal Lab", "QA 24h"],
        },
        {
          id: "erp-portal",
          tag: "Soluções Digitais",
          title: "Portal B2B & Automação de Pedidos",
          client: "Nova Med Distribuidora",
          summary:
            "Novo portal de autoatendimento integrado ao ERP fiscal com precificação dinâmica e rastreio ao vivo.",
          metrics: "3.1x mais velocidade no checkout",
          details:
            "Reconstruímos a jornada de compra B2B com carregamento instantâneo, autenticação baseada em perfil, sincronização bidirecional com estoque e painel gerencial de vendas.",
          stack: ["Next.js", "Tailwind CSS", "Node.js", "Redis", "REST API"],
        },
      ],
    },
    contact: {
      eyebrow: "Contato",
      title: "Pronto para elevar a tecnologia da sua empresa?",
      description:
        "Fale diretamente com nossos especialistas em software ou laboratório de hardware. Respondemos rápido com diagnóstico claro.",
      channels: [
        {
          title: "E-mail Corporativo",
          value: "duotech2027mw@gmail.com",
          hint: "Atendimento comercial e técnico",
          href: "mailto:duotech2027mw@gmail.com",
        },
        {
          title: "WhatsApp / Plantão 24/7",
          value: "+55 (81) 98712-9674",
          hint: "Suporte prioritário para clientes",
          href: "https://wa.me/5581987129674",
        },
        {
          title: "Localidade",
          value: "Atendimento Remoto",
          hint: "Atendimento online em todo o Brasil",
        },
      ],
      form: {
        name: "Nome completo",
        namePlaceholder: "Seu nome",
        email: "E-mail",
        emailPlaceholder: "voce@empresa.com.br",
        subject: "Área de interesse",
        subjects: [
          "Sistemas Web & Cloud",
          "Manutenção de Hardware",
          "Suporte Especializado 24/7",
          "Consultoria & Projetos",
        ],
        message: "Como podemos ajudar?",
        messagePlaceholder: "Descreva brevemente seu projeto ou problema técnico...",
        submit: "Enviar Mensagem",
        successTitle: "Mensagem enviada com sucesso!",
        successBody:
          "Nossa equipe recebeu sua solicitação e um especialista entrará em contato em breve.",
        sendAnother: "Enviar nova mensagem",
        errorRequired: "Preencha nome, e-mail e mensagem para enviar.",
      },
    },
    footer: {
      tagline: "Duas mentes. Uma missão. Tecnologia em ação.",
      rights: "Todos os direitos reservados.",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About Us",
      services: "Services",
      portfolio: "Portfolio",
      contact: "Contact",
      cta: "Contact Us",
    },
    hero: {
      badge: "Innovation & Performance",
      headlineLine1: "Two minds. One mission.",
      headlineLine2: "Technology in action.",
      subheadline:
        "A company focused on digital solutions and hardware maintenance.",
      chips: ["Digital Solutions", "Hardware Maintenance", "24/7 Support"],
      primaryCta: "Explore Our Services",
      secondaryCta: "Talk to a Specialist",
      partnersLabel: "Partners & Certifications",
      clientsServed: "+500 Clients Served",
      callouts: {
        hardware: { line1: "Hardware Lab", line2: "100% Equipped" },
        cloud: { line1: "Web Systems", line2: "& Cloud" },
        support: { line1: "Specialized", line2: "Support" },
      },
    },
    about: {
      eyebrow: "About Us",
      title: "Software engineering and hardware precision under one roof.",
      description:
        "DUOTECH was born from two complementary specialties: high-performance digital development and advanced electronic diagnostics. We deliver end-to-end technology for teams that cannot afford downtime.",
      pillars: [
        {
          title: "Digital & Cloud Division",
          description:
            "We architect fast web systems, secure APIs, analytics dashboards, and resilient cloud migrations tailored to scale your business.",
          items: [
            "Modern web apps built with Next.js & TypeScript",
            "Workflow automation and API integrations",
            "Resilient cloud infrastructure with continuous monitoring",
          ],
        },
        {
          title: "Hardware Laboratory",
          description:
            "Fully equipped workbench for micro-soldering, board recovery, preventive maintenance, and workstation/server upgrades.",
          items: [
            "High-precision electronic diagnostics",
            "Servers, laptops, and workstation maintenance",
            "Detailed technical report and extended warranty",
          ],
        },
      ],
      stats: [
        { value: "+500", label: "Clients Served" },
        { value: "99.8%", label: "Cloud Systems Uptime" },
        { value: "24/7", label: "Specialized Support" },
        { value: "< 2h", label: "Avg. Response Time" },
      ],
    },
    services: {
      eyebrow: "Services",
      title: "Integrated solutions to power your operations.",
      description:
        "Combine digital engineering, cloud infrastructure, and physical hardware maintenance with a single strategic partner.",
      filters: {
        all: "All",
        digital: "Digital Solutions",
        hardware: "Hardware Lab",
        support: "Support & Cloud",
      },
      learnMore: "Request a quote",
      items: [
        {
          id: "web-systems",
          category: "digital",
          icon: "globe",
          title: "Web Systems & SaaS",
          description:
            "Custom web platforms, corporate portals, and real-time dashboards crafted for speed, UX, and SEO.",
          highlights: ["Next.js & React", "REST / GraphQL APIs", "A+ Performance"],
        },
        {
          id: "hardware-repair",
          category: "hardware",
          icon: "cpu",
          title: "Hardware Maintenance",
          description:
            "Advanced motherboard repair, SMD component replacement, thermal servicing, and laptop/desktop tuning.",
          highlights: ["Micro-soldering", "Bench Diagnostics", "Tech Warranty"],
        },
        {
          id: "cloud-infra",
          category: "support",
          icon: "cloud",
          title: "Infrastructure & Cloud",
          description:
            "Architecture, migration, and management for AWS, Azure, and GCP with automated backups and high availability.",
          highlights: ["Automated CI/CD", "Daily Backups", "Scalability"],
        },
        {
          id: "automation-code",
          category: "digital",
          icon: "code",
          title: "Integrations & Automation",
          description:
            "Connect ERPs, CRMs, payment gateways, and internal workflows to remove repetitive tasks and manual errors.",
          highlights: ["Webhooks & Bots", "Data Pipelines", "Dashboards"],
        },
        {
          id: "workstation-upgrade",
          category: "hardware",
          icon: "wrench",
          title: "Workstations & Servers",
          description:
            "Custom high-performance rigs for engineering, AI, editing, and on-premise corporate servers.",
          highlights: ["Stress Testing", "Optimized Cooling", "NVMe/RAM Upgrades"],
        },
        {
          id: "support-247",
          category: "support",
          icon: "shield",
          title: "24/7 Support & Security",
          description:
            "Continuous remote and on-site assistance, network hardening, incident prevention, and proactive monitoring.",
          highlights: ["Contract SLA", "24/7 On-Call", "Preventive Audit"],
        },
      ],
    },
    portfolio: {
      eyebrow: "Portfolio",
      title: "Delivered projects with measurable impact.",
      description:
        "Explore selected cases where clean code, robust cloud, and hardware engineering came together.",
      viewCase: "View details",
      close: "Close",
      stackLabel: "Technologies & Resources",
      items: [
        {
          id: "core-cloud",
          tag: "Web Systems & Cloud",
          title: "Industrial Telemetry Platform",
          client: "Apex Logistics",
          summary:
            "Real-time dashboard monitoring 1,200 connected assets with predictive failure alerts.",
          metrics: "-42% unplanned downtime",
          details:
            "We built a reactive Next.js interface wired to cloud ingestion microservices, letting operators catch thermal and power anomalies before impacting operations.",
          stack: ["Next.js", "TypeScript", "PostgreSQL", "Docker", "AWS"],
        },
        {
          id: "lab-recovery",
          tag: "Hardware Lab",
          title: "Render Cluster Recovery",
          client: "Vertex Studio",
          summary:
            "Diagnostics, electronic board repair, and thermal rebuild across 18 heavy-load workstations.",
          metrics: "100% fleet restored in 72h",
          details:
            "Our lab performed VRM circuit repairs, replaced failed controllers, applied server-grade thermal interfaces, and validated stability under 24-hour continuous load.",
          stack: ["Micro-soldering", "SMD Diagnostics", "Thermal Lab", "24h QA"],
        },
        {
          id: "erp-portal",
          tag: "Digital Solutions",
          title: "B2B Portal & Order Automation",
          client: "Nova Med Supply",
          summary:
            "Self-service portal integrated with fiscal ERP, dynamic pricing, and live order tracking.",
          metrics: "3.1x faster checkout flow",
          details:
            "We rebuilt the B2B ordering journey with instant navigation, role-based access, bidirectional inventory sync, and an executive sales dashboard.",
          stack: ["Next.js", "Tailwind CSS", "Node.js", "Redis", "REST API"],
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Ready to upgrade your company's technology?",
      description:
        "Speak directly with our software engineers or hardware lab specialists for a clear, fast diagnosis.",
      channels: [
        {
          title: "Corporate Email",
          value: "duotech2027mw@gmail.com",
          hint: "Sales and technical inquiries",
          href: "mailto:duotech2027mw@gmail.com",
        },
        {
          title: "WhatsApp / 24/7 Desk",
          value: "+55 (81) 98712-9674",
          hint: "Priority client support",
          href: "https://wa.me/5581987129674",
        },
        {
          title: "Location",
          value: "Remote",
          hint: "Online service across Brazil & worldwide",
        },
      ],
      form: {
        name: "Full name",
        namePlaceholder: "Your name",
        email: "Email",
        emailPlaceholder: "you@company.com",
        subject: "Area of interest",
        subjects: [
          "Web Systems & Cloud",
          "Hardware Maintenance",
          "Specialized 24/7 Support",
          "Consulting & Projects",
        ],
        message: "How can we help?",
        messagePlaceholder: "Briefly describe your project or technical issue...",
        submit: "Send Message",
        successTitle: "Message sent successfully!",
        successBody:
          "Our team received your request and a specialist will get back to you shortly.",
        sendAnother: "Send another message",
        errorRequired: "Please fill in your name, email, and message.",
      },
    },
    footer: {
      tagline: "Two minds. One mission. Technology in action.",
      rights: "All rights reserved.",
    },
  },
  es: {
    nav: {
      home: "Inicio",
      about: "Nosotros",
      services: "Servicios",
      portfolio: "Portafolio",
      contact: "Contacto",
      cta: "Contáctanos",
    },
    hero: {
      badge: "Innovación & Performance",
      headlineLine1: "Dos mentes. Una misión.",
      headlineLine2: "Tecnología en acción.",
      subheadline:
        "Una empresa enfocada en soluciones digitales y mantenimiento de hardware.",
      chips: ["Soluciones Digitales", "Mantenimiento de Hardware", "Soporte 24/7"],
      primaryCta: "Conoce Nuestros Servicios",
      secondaryCta: "Hablar con Especialista",
      partnersLabel: "Socios & Certificaciones",
      clientsServed: "+500 Clientes Atendidos",
      callouts: {
        hardware: { line1: "Hardware Lab", line2: "100% Equipado" },
        cloud: { line1: "Sistemas Web", line2: "& Cloud" },
        support: { line1: "Soporte", line2: "Especializado" },
      },
    },
    about: {
      eyebrow: "Nosotros",
      title: "Ingeniería de software y precisión en hardware en un solo lugar.",
      description:
        "DUOTECH nació de la unión de dos especialidades complementarias: desarrollo digital de alto rendimiento y diagnóstico electrónico avanzado.",
      pillars: [
        {
          title: "División Digital & Cloud",
          description:
            "Arquitectamos sistemas web rápidos, APIs seguras, paneles analíticos y migraciones en la nube a medida.",
          items: [
            "Aplicaciones web modernas con Next.js & TypeScript",
            "Automatización de procesos e integraciones de API",
            "Infraestructura cloud resiliente con monitoreo continuo",
          ],
        },
        {
          title: "Laboratorio de Hardware",
          description:
            "Banco 100% equipado para micro-soldadura, recuperación de placas y mejora de estaciones de trabajo y servidores.",
          items: [
            "Diagnóstico electrónico de alta precisión",
            "Mantenimiento de servidores, portátiles y workstations",
            "Informe técnico detallado y garantía extendida",
          ],
        },
      ],
      stats: [
        { value: "+500", label: "Clientes Atendidos" },
        { value: "99.8%", label: "Uptime en Cloud" },
        { value: "24/7", label: "Soporte Especializado" },
        { value: "< 2h", label: "Respuesta Promedio" },
      ],
    },
    services: {
      eyebrow: "Servicios",
      title: "Soluciones integradas para potenciar tu operación.",
      description:
        "Combina desarrollo digital, infraestructura en la nube y mantenimiento físico con un solo socio estratégico.",
      filters: {
        all: "Todos",
        digital: "Soluciones Digitales",
        hardware: "Hardware Lab",
        support: "Soporte & Cloud",
      },
      learnMore: "Solicitar presupuesto",
      items: [
        {
          id: "web-systems",
          category: "digital",
          icon: "globe",
          title: "Sistemas Web & SaaS",
          description:
            "Plataformas web a medida, portales corporativos y dashboards en tiempo real con enfoque en velocidad y UX.",
          highlights: ["Next.js & React", "APIs REST / GraphQL", "Rendimiento A+"],
        },
        {
          id: "hardware-repair",
          category: "hardware",
          icon: "cpu",
          title: "Mantenimiento de Hardware",
          description:
            "Reparación avanzada de placas madre, reemplazo SMD, limpieza térmica y optimización de equipos.",
          highlights: ["Micro-soldadura", "Diagnóstico Técnico", "Garantía"],
        },
        {
          id: "cloud-infra",
          category: "support",
          icon: "cloud",
          title: "Infraestructura & Cloud",
          description:
            "Arquitectura, migración y gestión de entornos AWS, Azure y GCP con copias automatizadas.",
          highlights: ["CI/CD Automatizado", "Backups Diarios", "Escalabilidad"],
        },
        {
          id: "automation-code",
          category: "digital",
          icon: "code",
          title: "Integraciones & Automatización",
          description:
            "Conectamos ERPs, CRMs y flujos internos para eliminar tareas repetitivas y errores manuales.",
          highlights: ["Webhooks & Bots", "Pipelines de Datos", "Dashboards"],
        },
        {
          id: "workstation-upgrade",
          category: "hardware",
          icon: "wrench",
          title: "Workstations & Servidores",
          description:
            "Ensamblaje de equipos de alto rendimiento para ingeniería, IA, edición y servidores locales.",
          highlights: ["Pruebas de Estrés", "Refrigeración", "Upgrade NVMe/RAM"],
        },
        {
          id: "support-247",
          category: "support",
          icon: "shield",
          title: "Soporte 24/7 & Seguridad",
          description:
            "Atención continua remota y presencial, hardening de redes y monitoreo proactivo.",
          highlights: ["SLA Contractual", "Guardia 24/7", "Auditoría Preventiva"],
        },
      ],
    },
    portfolio: {
      eyebrow: "Portafolio",
      title: "Proyectos entregados con impacto real.",
      description:
        "Descubre algunos casos donde combinamos código limpio, cloud robusta e ingeniería de hardware.",
      viewCase: "Ver detalles",
      close: "Cerrar",
      stackLabel: "Tecnologías & Recursos",
      items: [
        {
          id: "core-cloud",
          tag: "Sistemas Web & Cloud",
          title: "Plataforma de Telemetría Industrial",
          client: "Apex Logística",
          summary:
            "Dashboard en tiempo real para monitorear 1.200 activos conectados con alertas predictivas.",
          metrics: "-42% paradas no planificadas",
          details:
            "Desarrollamos una interfaz reactiva en Next.js conectada a microservicios en la nube para detectar anomalías térmicas y eléctricas antes de fallos críticos.",
          stack: ["Next.js", "TypeScript", "PostgreSQL", "Docker", "AWS"],
        },
        {
          id: "lab-recovery",
          tag: "Hardware Lab",
          title: "Recuperación de Cluster de Render",
          client: "Estudio Vértice",
          summary:
            "Diagnóstico, reparación electrónica y reestructuración térmica de 18 estaciones de trabajo.",
          metrics: "100% restaurado en 72h",
          details:
            "Reparamos circuitos VRM, sustituimos controladores dañados y validamos el rendimiento bajo carga continua de 24 horas.",
          stack: ["Micro-soldadura", "Diagnóstico SMD", "Thermal Lab", "QA 24h"],
        },
        {
          id: "erp-portal",
          tag: "Soluciones Digitales",
          title: "Portal B2B & Automatización",
          client: "Nova Med",
          summary:
            "Portal de autoservicio integrado al ERP con precios dinámicos y seguimiento en vivo.",
          metrics: "3.1x más velocidad de compra",
          details:
            "Reconstruimos la experiencia B2B con carga instantánea, roles de usuario y sincronización bidireccional de inventario.",
          stack: ["Next.js", "Tailwind CSS", "Node.js", "Redis", "REST API"],
        },
      ],
    },
    contact: {
      eyebrow: "Contacto",
      title: "¿Listo para elevar la tecnología de tu empresa?",
      description:
        "Habla directamente con nuestros especialistas en software o hardware para un diagnóstico claro y rápido.",
      channels: [
        {
          title: "Correo Corporativo",
          value: "duotech2027mw@gmail.com",
          hint: "Atención comercial y técnica",
          href: "mailto:duotech2027mw@gmail.com",
        },
        {
          title: "WhatsApp / Guardia 24/7",
          value: "+55 (81) 98712-9674",
          hint: "Soporte prioritario para clientes",
          href: "https://wa.me/5581987129674",
        },
        {
          title: "Ubicación",
          value: "Atención Remota",
          hint: "Servicio online para todo Brasil y exterior",
        },
      ],
      form: {
        name: "Nombre completo",
        namePlaceholder: "Tu nombre",
        email: "Correo electrónico",
        emailPlaceholder: "tu@empresa.com",
        subject: "Área de interés",
        subjects: [
          "Sistemas Web & Cloud",
          "Mantenimiento de Hardware",
          "Soporte Especializado 24/7",
          "Consultoría & Proyectos",
        ],
        message: "¿Cómo podemos ayudarte?",
        messagePlaceholder: "Describe brevemente tu proyecto o necesidad técnica...",
        submit: "Enviar Mensaje",
        successTitle: "¡Mensaje enviado con éxito!",
        successBody:
          "Nuestro equipo recibió tu solicitud y un especialista se pondrá en contacto pronto.",
        sendAnother: "Enviar otro mensaje",
        errorRequired: "Completa nombre, correo y mensaje para enviar.",
      },
    },
    footer: {
      tagline: "Dos mentes. Una misión. Tecnología en acción.",
      rights: "Todos los derechos reservados.",
    },
  },
};
