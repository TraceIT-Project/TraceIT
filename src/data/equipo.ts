// Socios fundadores de TraceIT. Se muestran en /nosotros/ y en los datos para Google (founder).
//
// Fotos: en src/assets/equipo/ (vertical, mínimo 800 × 1000 px, con la cara en el tercio superior).
// Para cambiar una basta con sustituir el archivo con el mismo nombre. Si una ficha no tiene
// `photo`, se muestran sus iniciales.
import type { ImageMetadata } from "astro";
import fotoIvan from "../assets/equipo/ivan.jpg";
import fotoRazvan from "../assets/equipo/razvan.jpg";
import fotoFederico from "../assets/equipo/federico.jpg";

export interface Socio {
  name: string;
  /** Iniciales para el hueco de la foto */
  initials: string;
  /** Área de la que es responsable */
  area: string;
  /** Cargo para los datos estructurados */
  jobTitle: string;
  text: string;
  sectors: string[];
  stack: string[];
  linkedin: string;
  photo?: ImageMetadata;
}

export const SOCIOS: Socio[] = [
  {
    name: "Iván García Martín",
    initials: "IG",
    area: "Dirección técnica y frontend",
    jobTitle: "Socio fundador y director técnico",
    text: "Dirige el área técnica y el desarrollo frontend: aplicaciones web, portales y paneles de uso diario. Ha liderado equipos en proyectos aeroespaciales, de defensa y de banca, con requisitos exigentes de seguridad, rendimiento y calidad.",
    sectors: ["Aeroespacial y defensa", "Banca", "Construcción", "Ingeniería"],
    stack: ["Angular", "React", "JavaScript", "TypeScript", "Next.js", "Node.js", "Redux", "GraphQL"],
    linkedin: "https://www.linkedin.com/in/ivan-garcia-martin/",
    photo: fotoIvan,
  },
  {
    name: "Razvan Andrei Bade",
    initials: "RB",
    area: "Backend, arquitectura y cloud",
    jobTitle: "Socio fundador y responsable de backend y arquitectura",
    text: "Dirige el área de backend y arquitectura: APIs, bases de datos, despliegue en la nube y seguridad. Diseña sistemas seguros y escalables, que se integran con las herramientas de cada empresa y cumplen la normativa de su sector.",
    sectors: ["Agroalimentario", "Seguros", "Logística", "Hostelería", "Consultoría"],
    stack: ["Python", "Spring Boot", ".NET", "NestJS", "Express", "PostgreSQL", "Kubernetes"],
    linkedin: "https://www.linkedin.com/in/razvan-andrei-bade-7126b3220/",
    photo: fotoRazvan,
  },
  {
    name: "Federico Espinosa Jiménez",
    initials: "FE",
    area: "Datos e inteligencia artificial",
    jobTitle: "Socio fundador y responsable de datos e inteligencia artificial",
    text: "Dirige el área de datos e IA: arquitectura de datos, data warehouse, machine learning, chatbots y búsqueda con IA en documentos. Ha diseñado plataformas que procesan más de 10 TB de datos al día y ha automatizado más de 40 procesos de negocio.",
    sectors: ["Banca y finanzas", "Industria", "Comercio y retail", "Salud"],
    stack: ["Python", "Databricks", "Snowflake", "dbt", "Kafka", "PyTorch", "Plotly", "FastAPI"],
    linkedin: "https://www.linkedin.com/in/federico-espinosa-jimenez/",
    photo: fotoFederico,
  },
];
