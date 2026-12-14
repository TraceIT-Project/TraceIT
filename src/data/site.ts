// Datos globales de la web. Cambia aquí y se actualiza en todas las páginas.
// Los marcados como PROVISIONAL son inventados y hay que sustituirlos.

export const SITE = {
  name: "TraceIT",
  url: "https://traceit.es",
  email: "info@traceit.es",
  // Teléfono oficial de la empresa (p. ej. "+34 951 00 00 00" y "+34951000000").
  // Mientras esté vacío no se muestra en ninguna parte de la web.
  phone: "",
  phoneHref: "",
  linkedin: "https://www.linkedin.com/company/traceit-agency/",
  // Clave de acceso de https://web3forms.com. Mientras empiece por "TU_",
  // el formulario abre el programa de correo del usuario como alternativa.
  web3formsKey: "fbda6e1f-7269-4671-a83b-8eb2173e6fbf",
  // Enlace de reservas de Cal.com. Si se vacía, desaparecen los botones de
  // "Reserva una reunión" y la mención a Cal.com en la política de privacidad.
  bookingUrl: "https://cal.com/traceit/30min",
  legal: {
    razonSocial: "TraceIT Software, S.L.", // PROVISIONAL
    cif: "B00000000", // PROVISIONAL
    domicilio: "Calle Astrea, 12, 29190 Málaga",
    registro: "Registro Mercantil de Málaga, tomo 0000, folio 00, hoja MA-000000", // PROVISIONAL
  },
};

// Espacios de no separación: el número no se parte en dos líneas
export const PHONE_TEXT = SITE.phone.replaceAll(" ", "\u00A0");

export const NAV = [
  { id: "servicios", href: "/servicios/", label: "Servicios" },
  { id: "proyectos", href: "/proyectos/", label: "Proyectos" },
  { id: "formacion", href: "/formacion/", label: "Formación" },
  { id: "proceso", href: "/como-trabajamos/", label: "Cómo trabajamos" },
  { id: "nosotros", href: "/nosotros/", label: "Nosotros" },
];

export const SERVICE_LINKS = [
  { href: "/servicios/#aplicaciones-web", label: "Aplicaciones web" },
  { href: "/servicios/#apps-moviles", label: "Apps móviles" },
  { href: "/servicios/#inteligencia-artificial", label: "Inteligencia artificial" },
  { href: "/servicios/#plataformas-datos", label: "Datos y data warehouse" },
  { href: "/formacion/", label: "Formación en IA" },
  { href: "/servicios/#intranets", label: "Intranets" },
  { href: "/servicios/#dashboards", label: "Dashboards" },
  { href: "/servicios/#integraciones", label: "Integraciones" },
  { href: "/servicios/#modernizacion", label: "Modernización" },
  { href: "/servicios/#mantenimiento", label: "Mantenimiento" },
];

// Carrusel de la portada y baldosas de Servicios.
// icon: logotipo t-* de src/data/icons.json. color: color oficial, usado en las baldosas.
export const TECH = {
  frontend: [
    { name: "HTML5", icon: "html5", color: "#E34F26" },
    { name: "CSS3", icon: "css3", color: "#1572B6" },
    { name: "JavaScript", icon: "javascript-color", color: "#F7DF1E" },
    { name: "TypeScript", icon: "typescript", color: "#3178C6" },
    { name: "React", icon: "react", color: "#61DAFB" },
    { name: "Angular", icon: "angular", color: "#0F0F11" },
    { name: "Vue.js", icon: "vuedotjs", color: "#4FC08D" },
    { name: "Next.js", icon: "nextdotjs", color: "#000000" },
  ],
  backend: [
    { name: "Java", icon: "java", color: "#007396" },
    { name: "Spring Boot", icon: "springboot", color: "#6DB33F" },
    { name: "Node.js", icon: "nodedotjs", color: "#5FA04E" },
    { name: ".NET", icon: "dotnet", color: "#512BD4" },
    { name: "PHP", icon: "php", color: "#777BB4" },
    { name: "Laravel", icon: "laravel", color: "#FF2D20" },
    { name: "Python", icon: "python", color: "#3776AB" },
  ],
  datos: [
    { name: "SQL Server", icon: "microsoftsqlserver", color: "#CC2927" },
    { name: "PostgreSQL", icon: "postgresql", color: "#4169E1" },
    { name: "MySQL", icon: "mysql", color: "#4479A1" },
    { name: "Power BI", icon: "powerbi", color: "#F2C811" },
  ],
  cloud: [
    { name: "Azure", icon: "azure", color: "#0078D4" },
    { name: "AWS", icon: "amazonwebservices", color: "#232F3E" },
    { name: "Google Cloud", icon: "googlecloud", color: "#4285F4" },
    { name: "Docker", icon: "docker", color: "#2496ED" },
  ],
};

export const PROJECT_CATEGORIES = {
  ia: "Inteligencia artificial",
  datos: "Plataforma de datos",
  web: "Aplicación web",
  movil: "App móvil",
  intranet: "Intranet",
  dashboard: "Dashboard",
  integracion: "Integración y automatización",
  modernizacion: "Modernización",
} as const;
