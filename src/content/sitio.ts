// Contenido de ejemplo. Lo que va entre [corchetes] es PLACEHOLDER:
// antes de publicar en main, buscar "[" en el sitio (GIT.md §6).
// Servicios y testimonios viven en la base de datos (editables en /admin);
// este archivo es el seed inicial y el respaldo cuando no hay base de datos.

export type ExtraPublico = {
  slug: string;
  nombre: string;
  monto: number | null; // null = precio pendiente
  unidad: string; // hora | persona | pieza
};

export type PrecioPaquete = { concepto: string; monto: number };

export type ServicioPublico = {
  id: number;
  slug: string;
  nombre: string;
  descripcion: string;
  historiaCorta: string | null;
  chips: string[];
  animal: string | null;
  animalImg: string | null;
  incluye: string[];
  precioBase: number; // "desde"; 0 = pendiente
  precios: PrecioPaquete[];
  tipo: 'exclusivo' | 'por_cupo';
  capacidadMin: number | null;
  capacidadMax: number | null;
  capacidadDetalle: string | null;
  duracion: string | null;
  imagenUrl: string | null;
  extras: ExtraPublico[];
};

export type TestimonioPublico = {
  id: number;
  nombre: string;
  texto: string;
  estrellas: number;
  origen: 'web' | 'google' | 'instagram';
};

// Datos reales del Instagram (oct 2026): inspo/paquetes/PAQUETES.md y
// servicios.seed.json. Lo que va entre [corchetes] sigue pendiente del cliente.
export const EXTRAS_DEMO: ExtraPublico[] = [
  { slug: 'cuatrimoto', nombre: 'Renta de cuatrimoto', monto: 250, unidad: 'hora' },
  { slug: 'persona-adicional', nombre: 'Persona adicional', monto: 250, unidad: 'persona' },
  { slug: 'casa-campana', nombre: 'Casa de campaña (2 personas)', monto: null, unidad: 'pieza' },
  { slug: 'colchon-inflable', nombre: 'Colchón inflable', monto: null, unidad: 'pieza' },
];

const extras = (...slugs: string[]) => EXTRAS_DEMO.filter((e) => slugs.includes(e.slug));

export const SERVICIOS_DEMO: ServicioPublico[] = [
  {
    id: 1,
    slug: 'nogal',
    nombre: 'Paquete Nogal',
    descripcion: 'Evento de 6 horas entre nogales.',
    historiaCorta: 'Nuestro paquete más pedido: el área de 1.3 hectáreas bajo los nogales, ideal para cumpleaños y reuniones familiares.',
    chips: ['1–30 personas', '6 horas', '$3,500'],
    animal: 'Oveja',
    animalImg: null,
    incluye: ['Mesas', 'Sillas', 'Bocina', 'Asador', 'Disco', 'Área de 1.3 hectáreas'],
    precioBase: 3500,
    precios: [{ concepto: 'Evento de 6 horas', monto: 3500 }],
    tipo: 'exclusivo',
    capacidadMin: 1,
    capacidadMax: 30,
    capacidadDetalle: null,
    duracion: '6 horas',
    imagenUrl: '/paquetes/nogal.webp',
    extras: extras('cuatrimoto'),
  },
  {
    id: 2,
    slug: 'bellota',
    nombre: 'Paquete Bellota',
    descripcion: 'Estancia en cabaña.',
    historiaCorta: 'Cabañas para dormir y 1.3 hectáreas para disfrutar, con trastes, asador, bocina, cobijas e internet.',
    chips: ['4–6 personas', 'Cabañas', 'Desde $3,500'],
    animal: 'Conejo',
    animalImg: null,
    incluye: ['Cabañas para dormir', '1.3 hectáreas para disfrutar', 'Trastes', 'Asador', 'Bocina', 'Cobijas', 'Artículos de higiene personal', 'Internet'],
    precioBase: 3500,
    precios: [
      { concepto: '1 cabaña · 2 personas', monto: 3500 },
      { concepto: '2 cabañas · 4 personas', monto: 6000 },
    ],
    tipo: 'exclusivo',
    capacidadMin: 4,
    capacidadMax: 6,
    capacidadDetalle: null,
    duracion: null,
    imagenUrl: '/paquetes/bellota.webp',
    extras: extras('cuatrimoto', 'persona-adicional', 'colchon-inflable'),
  },
  {
    id: 3,
    slug: 'camping',
    nombre: 'Paquete Camping',
    descripcion: 'Acampa bajo el cielo de Chihuahua.',
    historiaCorta: '24 horas en la granja con baños y calentón de leña. Trae tu casa de campaña o renta una con nosotros.',
    chips: ['1–15 personas', '24 horas', '$2,800'],
    animal: 'Lechuza',
    animalImg: null,
    incluye: ['1.3 hectáreas para disfrutar', 'Baños', 'Calentón de leña'],
    precioBase: 2800,
    precios: [{ concepto: 'Camping 24 horas', monto: 2800 }],
    tipo: 'exclusivo',
    capacidadMin: 1,
    capacidadMax: 15,
    capacidadDetalle: null,
    duracion: '24 horas',
    imagenUrl: '/paquetes/camping.webp',
    extras: extras('cuatrimoto', 'casa-campana'),
  },
  {
    id: 4,
    slug: 'carmelita-fest',
    nombre: 'Carmelita Fest',
    descripcion: 'Tu evento y cabañas para quedarte, 24 horas.',
    historiaCorta: 'Festeja con hasta 50 invitados y quédate a dormir en las cabañas: mesas, sillas, asador, bocina y calentón de leña incluidos.',
    chips: ['10–50 personas', '4–8 en cabañas', '24 horas', '$9,000'],
    animal: 'Ardilla',
    animalImg: null,
    incluye: ['Cabañas para dormir', 'Mesas', 'Sillas', 'Asador', 'Bocina', 'Calentón de leña'],
    precioBase: 9000,
    precios: [{ concepto: 'Evento + cabañas, 24 horas', monto: 9000 }],
    tipo: 'exclusivo',
    capacidadMin: 4,
    capacidadMax: 50,
    capacidadDetalle: '4–8 personas en cabañas · 10–50 en el evento',
    duracion: '24 horas',
    imagenUrl: '/paquetes/carmelita-fest.webp',
    extras: extras('cuatrimoto', 'persona-adicional'),
  },
];

export const TESTIMONIOS_DEMO: TestimonioPublico[] = [
  { id: 1, nombre: '[Nombre del cliente]', texto: '[Reseña real del cliente, con su permiso para publicarla.]', estrellas: 5, origen: 'google' },
  { id: 2, nombre: '[Nombre del cliente]', texto: '[Reseña real del cliente, con su permiso para publicarla.]', estrellas: 5, origen: 'instagram' },
  { id: 3, nombre: '[Nombre del cliente]', texto: '[Reseña real del cliente, con su permiso para publicarla.]', estrellas: 5, origen: 'web' },
];

// Textos editables desde /admin/contenido. Esto es el respaldo cuando la
// sección aún no se ha guardado en la base de datos (o no hay base).
export type ContenidoSitio = {
  hero: { lema: string[]; titulo: string; subtitulo: string; texto: string };
  historia: { etiqueta: string; titulo: string; parrafos: string[]; firma: string; rol: string };
  numeros: { valor: string; unidad: string; texto: string }[];
  faq: { p: string; r: string }[];
  llegada: { direccion: string; rutas: { desde: string; tiempo: string; via: string; referencia: string }[]; notas: string[] };
};

export const CONTENIDO_DEMO: ContenidoSitio = {
  hero: {
    lema: ['Naturaleza', 'Convivencia', 'Armonía'],
    titulo: 'Granja Carmelita',
    subtitulo: 'un día en el campo, a tu manera',
    texto: 'Desconéctate y aprovecha lo que la naturaleza te puede ofrecer. Eventos, cabaña y camping entre nogales en El Charco, Chihuahua.',
  },
  historia: {
    etiqueta: 'desde 2017',
    titulo: 'Nuestra historia',
    parrafos: [
      'Granja Carmelita nació del profundo cariño por la tierra de **Doña Carmen**, matriarca de nuestra familia, y por el pueblo que la vio crecer.',
      'Inspirados por su amor a este lugar, decidimos construir aquí un pedacito de nuestro hogar y convertirlo en un espacio para compartir, disfrutar de la naturaleza y crear nuevos recuerdos juntos.',
    ],
    firma: 'Hugo y Edgar Ortega',
    rol: 'Fundadores',
  },
  numeros: [
    { valor: '1.3', unidad: 'ha', texto: 'de área entre nogales' },
    { valor: '50', unidad: 'personas', texto: 'en tu evento con Carmelita Fest' },
    { valor: '4', unidad: 'paquetes', texto: 'para elegir tu plan' },
    { valor: '[X]', unidad: 'familias', texto: '[han celebrado con nosotros]' },
  ],
  faq: [
    { p: '¿Cómo aparto mi fecha?', r: 'Revisa el calendario, elige paquete y fecha y envíanos la solicitud por WhatsApp o con el formulario. Nosotros confirmamos contigo y apartamos la fecha.' },
    { p: '¿Qué debo llevar?', r: '[Comida, bebidas, hielo, carbón… definir con la granja.]' },
    { p: '¿Se permiten mascotas?', r: '[Definir política de mascotas.]' },
    { p: '¿Qué pasa si llueve?', r: '[Definir: área techada, cambio de fecha, etc.]' },
    { p: '¿Cuál es la política de cancelación?', r: '[Definir anticipo y reembolsos.]' },
    { p: '¿Puedo llegar antes para decorar?', r: '[Definir si hay tiempo de montaje incluido.]' },
  ],
  llegada: {
    direccion: '[Dirección completa], El Charco, Chihuahua',
    rutas: [
      { desde: 'Chihuahua (centro)', tiempo: '[X min]', via: '[Carretera]', referencia: '[Referencia visible en el camino]' },
      { desde: '[Ciudad 2]', tiempo: '[X min]', via: '[Carretera]', referencia: '[Referencia visible en el camino]' },
      { desde: '[Ciudad 3]', tiempo: '[X min]', via: '[Carretera]', referencia: '[Referencia visible en el camino]' },
    ],
    notas: ['[Estacionamiento: sí/no, capacidad]', '[Tipo de camino: pavimento/terracería]', '[Señal de celular]'],
  },
};

// video: si la foto es un cuadro de un video, el visor ofrece verlo.
export type FotoGaleria = { image: string; title: string; video?: string };
export type VideoGaleria = { src: string; poster: string; titulo: string; descripcion: string };

// Pestaña “Videos” de la galería (archivos optimizados en public/video).
export const VIDEOS_GALERIA: VideoGaleria[] = [
  { src: '/video/palapa-asador.mp4', poster: '/video/palapa-asador.webp', titulo: 'La palapa', descripcion: 'Mesas, asador y sombra de nogal para tu reunión.' },
  { src: '/video/hero-cuatrimoto.mp4', poster: '/video/hero-cuatrimoto.webp', titulo: 'Paseo en cuatrimoto', descripcion: 'Recorre la granja entre los nogales.' },
  { src: '/video/llegada.mp4', poster: '/video/llegada.webp', titulo: 'La llegada', descripcion: 'Estacionas dentro de la granja, entre los árboles.' },
];

// Respaldo de la galería (editable en /admin/galeria): cuadros de los videos
// de la granja y fotos de la familia, intercalados.
export const GALERIA_DEMO: FotoGaleria[] = [
  { image: '/galeria/nogales-cuatrimoto.webp', title: 'Paseo en cuatrimoto entre los nogales', video: '/video/hero-cuatrimoto.mp4' },
  { image: '/galeria/foto-boda-pareja.webp', title: 'Boda de la familia, foto de época' },
  { image: '/galeria/palapa-mesa.webp', title: 'Comida familiar junto a la palapa', video: '/video/palapa-asador.mp4' },
  { image: '/galeria/retrato-senora-collar-perlas.webp', title: 'Retrato de la familia' },
  { image: '/galeria/vista-cerros.webp', title: 'Vista de los cerros desde la granja', video: '/video/llegada.mp4' },
  { image: '/galeria/foto-antigua-tres-mujeres.webp', title: 'Fotografía antigua de la familia' },
  { image: '/galeria/palapa-asador.webp', title: 'La palapa con asador', video: '/video/palapa-asador.mp4' },
  { image: '/galeria/cuatrimoto-arboles.webp', title: 'Recorrido en cuatrimoto por la granja', video: '/video/hero-cuatrimoto.mp4' },
  { image: '/galeria/foto-familia-con-sacerdote.webp', title: 'Celebración familiar' },
  { image: '/galeria/camino-nogales.webp', title: 'Camino entre nogales', video: '/video/llegada.mp4' },
  { image: '/galeria/cuatrimoto-pasto.webp', title: 'Recorrido por el terreno de 1.3 hectáreas', video: '/video/hero-cuatrimoto.mp4' },
];

