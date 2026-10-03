// Contenido de ejemplo. Lo que va entre [corchetes] es PLACEHOLDER:
// antes de publicar en main, buscar "[" en el sitio (GIT.md §6).
// Servicios y testimonios viven en la base de datos (editables en /admin);
// este archivo es el seed inicial y el respaldo cuando no hay base de datos.

export type ServicioPublico = {
  id: number;
  slug: string;
  nombre: string;
  descripcion: string;
  incluye: string[];
  precioBase: number;
  tipo: 'exclusivo' | 'por_cupo';
  capacidadMin: number | null;
  capacidadMax: number;
  duracion: string | null;
  esExtra: boolean;
  imagenUrl: string | null;
};

export type TestimonioPublico = {
  id: number;
  nombre: string;
  texto: string;
  estrellas: number;
  origen: 'web' | 'google' | 'instagram';
};

// Paquetes reales tomados del Wix y del IG (TIPOGRAFIA_Y_ANIMACIONES.md §5).
// Faltan precios de 02–05 y confirmar capacidades y tipo (exclusivo / por cupo).
export const SERVICIOS_DEMO: ServicioPublico[] = [
  {
    id: 1,
    slug: 'paquete-nogal',
    nombre: 'Paquete Nogal',
    descripcion: 'La granja para tu reunión: 1.3 hectáreas entre nogales para festejar con tu familia o amigos.',
    incluye: ['Mesas y sillas', 'Bocina', 'Asador y disco', 'Área de 1.3 hectáreas'],
    precioBase: 3500,
    tipo: 'exclusivo',
    capacidadMin: 1, // el Wix dice 2–30; el IG, 1–30: confirmar
    capacidadMax: 30,
    duracion: '6 horas',
    esExtra: false,
    imagenUrl: null,
  },
  {
    id: 2,
    slug: 'paquete-bellota',
    nombre: 'Paquete Bellota',
    descripcion: 'Estancia en cabaña para desconectarte y aprovechar lo que la naturaleza te puede ofrecer.',
    incluye: ['[Incluido 1]', '[Incluido 2]', '[Incluido 3]'],
    precioBase: 0,
    tipo: 'por_cupo',
    capacidadMin: 2,
    capacidadMax: 4,
    duracion: '[X noches]',
    esExtra: false,
    imagenUrl: null,
  },
  {
    id: 3,
    slug: 'paquete-camping',
    nombre: 'Paquete Camping',
    descripcion: 'Disfruta el lugar para hacer tus campamentos bajo los nogales.',
    incluye: ['[Incluido 1]', '[Incluido 2]', '[Incluido 3]'],
    precioBase: 0,
    tipo: 'por_cupo',
    capacidadMin: null,
    capacidadMax: 20, // [confirmar cupo]
    duracion: '[X horas]',
    esExtra: false,
    imagenUrl: null,
  },
  {
    id: 4,
    slug: 'carmelita-fest',
    nombre: 'Carmelita Fest',
    descripcion: 'Evento y camping en un mismo plan: festeja de día y quédate a acampar.',
    incluye: ['[Incluido 1]', '[Incluido 2]', '[Incluido 3]'],
    precioBase: 0,
    tipo: 'exclusivo',
    capacidadMin: 2,
    capacidadMax: 6,
    duracion: '24 horas',
    esExtra: false,
    imagenUrl: null,
  },
  {
    id: 5,
    slug: 'paquete-escolar',
    nombre: 'Paquete Escolar',
    descripcion: 'Visitas para escuelas y universidades: aprender en el campo, entre animales y nogales.',
    incluye: ['[Incluido 1]', '[Incluido 2]', '[Incluido 3]'],
    precioBase: 0,
    tipo: 'exclusivo',
    capacidadMin: null,
    capacidadMax: 60, // [confirmar cupo]
    duracion: '[X horas]',
    esExtra: false,
    imagenUrl: null,
  },
  {
    id: 6,
    slug: 'cuatrimoto',
    nombre: 'Renta de cuatrimoto',
    descripcion: 'Adicional para cualquier paquete. Recorre la granja sobre ruedas.',
    incluye: [],
    precioBase: 0,
    tipo: 'por_cupo',
    capacidadMin: null,
    capacidadMax: 1,
    duracion: '[X min]',
    esExtra: true,
    imagenUrl: null,
  },
];

export const TESTIMONIOS_DEMO: TestimonioPublico[] = [
  { id: 1, nombre: '[Nombre del cliente]', texto: '[Reseña real del cliente, con su permiso para publicarla.]', estrellas: 5, origen: 'google' },
  { id: 2, nombre: '[Nombre del cliente]', texto: '[Reseña real del cliente, con su permiso para publicarla.]', estrellas: 5, origen: 'instagram' },
  { id: 3, nombre: '[Nombre del cliente]', texto: '[Reseña real del cliente, con su permiso para publicarla.]', estrellas: 5, origen: 'web' },
];

export const NUMEROS = [
  { valor: '1.3', unidad: 'ha', texto: 'de área entre nogales' },
  { valor: '30', unidad: 'personas', texto: 'en el Paquete Nogal' },
  { valor: '6', unidad: 'horas', texto: 'de festejo por reserva' },
  { valor: '[X]', unidad: 'familias', texto: '[han celebrado con nosotros]' },
];

export const FAQ = [
  { p: '¿Cómo aparto mi fecha?', r: 'Revisa el calendario, elige paquete y fecha y envíanos la solicitud por WhatsApp o con el formulario. Nosotros confirmamos contigo y apartamos la fecha.' },
  { p: '¿Qué debo llevar?', r: '[Comida, bebidas, hielo, carbón… definir con la granja.]' },
  { p: '¿Se permiten mascotas?', r: '[Definir política de mascotas.]' },
  { p: '¿Qué pasa si llueve?', r: '[Definir: área techada, cambio de fecha, etc.]' },
  { p: '¿Cuál es la política de cancelación?', r: '[Definir anticipo y reembolsos.]' },
  { p: '¿Puedo llegar antes para decorar?', r: '[Definir si hay tiempo de montaje incluido.]' },
];

export const DIRECCION = '[Dirección completa], El Charco, Chihuahua';

export const RUTAS = [
  { desde: 'Chihuahua (centro)', tiempo: '[X min]', via: '[Carretera]', referencia: '[Referencia visible en el camino]' },
  { desde: '[Ciudad 2]', tiempo: '[X min]', via: '[Carretera]', referencia: '[Referencia visible en el camino]' },
  { desde: '[Ciudad 3]', tiempo: '[X min]', via: '[Carretera]', referencia: '[Referencia visible en el camino]' },
];

export const NOTAS_LLEGADA = ['[Estacionamiento: sí/no, capacidad]', '[Tipo de camino: pavimento/terracería]', '[Señal de celular]'];

export const CONTACTO_EMAIL = 'granjacarmelitachco@gmail.com';
