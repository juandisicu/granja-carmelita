# Auditoría "se ve vibecoded": Granja Carmelita

Fecha: 2026-10-05. Revisé `src/` (sitio público; el panel /admin solo cuando importa).
No se cambió código. Rutas relativas a `src/`.

Leyenda: 🚩 **Sí aplica** · ⚠️ **Parecido / leve** · ✅ **No aplica**

## Resumen

| # | Punto | Veredicto |
|---|-------|-----------|
| 1 | Degradado morado a azul | ✅ |
| 2 | Texto del hero con degradado | ✅ |
| 3 | Emojis en títulos | ✅ |
| 4 | Inter en todas partes | 🚩 |
| 5 | Tarjetas con borde de color | ⚠️ |
| 6 | Tarjetas glassmorphism | ⚠️ |
| 7 | Modo oscuro de bajo contraste | ✅ (detalle menor) |
| 8 | Tres cajas con iconos en fila | 🚩 |
| 9 | Badge encima del titular | ⚠️ (como kicker en itálica) |
| 10 | Iconos Lucide en todas partes | ⚠️ |
| 11 | shadcn sin personalizar | ✅ |
| 12 | Fade-in al hacer scroll | 🚩 |
| 13 | Luz que sigue al cursor | 🚩 |
| 14 | Botones que se desvanecen en hover | ✅ |
| 15 | Espaciado inconsistente | ⚠️ |
| 16 | Em dashes por todos lados | ✅ |
| 17 | Textos genéricos con palabras de moda | ⚠️ |
| 18 | Acentos en serif itálica | 🚩 |
| 19 | Space Grotesk + Instrument Serif | ✅ (pero la misma fórmula con Fraunces + Inter) |
| 20 | Grano sobre degradado | ✅ |

**Los 5 que más delatan:** 18 (itálica), 12 (fade-in), 13 (spotlight), 4 (Inter) y 8 (tres cajas). Extra: los 5 componentes de React Bits (ver final).

---

## Detalle

### 1. Degradado de morado a azul ✅
No hay. Los degradados que existen son de la paleta vino/verde:
- `app/globals.css:34` `--hero-overlay` (oscuro a vino, encima del video del hero).
- `app/globals.css:35-36` `--ph` / `--ph-alt` (verde y rosa a vino) para los *placeholders* de foto y `.slide-blob` (`globals.css:620`). Desaparecen cuando haya fotos reales.

### 2. Texto del hero con degradado ✅
El `h1` es blanco sólido (`globals.css:242`). No hay `background-clip: text` en ningún lado.

### 3. Emojis en títulos ✅
Ningún título tiene emoji. Lo único parecido son los glifos `▶` / `❚❚` del botón "Pausar movimiento" de la galería (`components/home/GaleriaPestanas.tsx:60`), que no es un título.

### 4. Inter en todas partes 🚩
- `app/layout.tsx:2,9` carga Inter; `globals.css:44` `--font-body` = Inter, y `body` la usa (`globals.css:104`). Todo el texto que no es título es Inter (párrafos, botones, chips, formularios, menú, footer, admin).

### 5. Tarjetas con borde de color ⚠️
No está el clásico borde izquierdo de color, pero sí marcos de color:
- `globals.css:599` `.slider-frame { border: 10px solid var(--section-alt) }`: marco rosa grueso alrededor del slider de paquetes.
- `globals.css:643` `.ficha { border: 1px solid var(--line) }` y `globals.css:629` `.chip` con borde verde.
Al venir del Wix original de la granja es más "estilo de marca" que tic de IA, pero el marco rosa de 10px es lo que más se acerca.

### 6. Glassmorphism ⚠️
No hay tarjetas de vidrio, pero sí un botón con ese efecto:
- `globals.css:164` `.btn--light` (blanco 14% + `backdrop-filter: blur(4px)` + borde blanco): el botón "Conocer los paquetes" del hero (`components/home/Hero.tsx:34`).
- `globals.css:483` fondo del modal de privacidad con `blur(2px)` (es normal, no cuenta mucho).

### 7. Modo oscuro de bajo contraste ✅ (detalle menor)
Medí los tokens de `globals.css:58-97`: texto apagado sobre fondo 9.7:1, primario sobre fondo 6.1:1, footer 10.2:1. Pasa bien.
Lo único flojo: `--border` sobre `--surface` 1.25:1 (las tarjetas casi no tienen borde visible en oscuro), `--line` 2.9:1 (líneas de la ficha y slider) y días ocupados del calendario 3.2:1 (`--busy-text`, a propósito apagado).

### 8. Tres cajas con iconos en fila 🚩
- **Contacto** (`components/home/Contacto.tsx:17-26`, estilos `globals.css:432-437`): tres tarjetas iguales en fila, cada una con icono de color arriba + título + texto (WhatsApp / Instagram / Correo), y además suben al hover. Es exactamente el patrón.
- **Pasos de /reservas** (`app/(sitio)/reservas/page.tsx:16-44`, `globals.css:585-588`): tres cajas en fila con "01 / 02 / 03" en itálica en vez de icono. Variante del mismo patrón.

### 9. Badge encima del titular ⚠️
No hay *pill badge* sobre los titulares públicos (la clase `.badge` solo se usa en /admin). Pero el sitio usa en **todas** las secciones un "kicker" en itálica encima del `h2`, que cumple la misma función:
- `ServiciosSlider.tsx:43` "elige tu día", `Galeria.tsx:12` "así se vive", `Testimonios.tsx:13` "lo que dicen", `ComoLlegar.tsx:19` "te esperamos", `ReservaCta.tsx:9` y `reservas/page.tsx:32` "tu fecha", `Historia.tsx:18` "desde 2017", `not-found.tsx:11` "uy…".
- Hero: línea en mayúsculas espaciadas "Naturaleza • Convivencia • Armonía" encima del h1 (`Hero.tsx:17-24`, `globals.css:241`).
- Legales: `.eyebrow` "Legal" (`privacidad/page.tsx:15`, `cookies/page.tsx:40`).

### 10. Iconos Lucide en todas partes ⚠️
No se instala `lucide-react`, pero `components/icons.tsx` son SVG con la firma exacta de Lucide (viewBox 24, trazo 2, puntas redondas, `icons.tsx:5`) y varios trazos son idénticos a Lucide (`Users`, `ChevronLeft/Right`, `Close`, `Copy`, `Mail`). Se ven como Lucide.
Además las estrellas de reseñas usan Hugeicons (`components/PeekRating.tsx:7-8`). Uso moderado, no "en todas partes".

### 11. shadcn UI sin personalizar ✅
No hay shadcn, Radix ni Tailwind (`package.json`). Todo es CSS propio con tokens.

### 12. Fade-in al hacer scroll 🚩
Es el patrón más extendido del sitio:
- `components/Reveal.tsx` (IntersectionObserver) + `globals.css:528-540` (opacidad 0 y desplazamiento de 24px, 100px en escritorio, 1.25s).
- `data-reveal` en prácticamente cada encabezado y bloque: Servicios, Números (escalonado), Historia (entra de lado), Galería, Reseñas (escalonado), Reserva, FAQ, Cómo llegar (mapa y rutas de lado), Contacto (escalonado), pasos de /reservas, ficha del paquete.
- Se suma la entrada palabra por palabra del hero (`globals.css:518-522`) y el Ken Burns del fondo (`globals.css:543`).

### 13. Haz de luz que sigue al cursor 🚩
- `components/SpotlightCard.tsx` + `SpotlightCard.css:14` (gradiente radial que sigue al mouse), aplicado a las tarjetas de reseñas (`components/home/Testimonios.tsx:18`). Es literalmente el efecto de la lista.
- Parientes: `GlareHover` (destello diagonal al pasar el mouse sobre la imagen del paquete, `GlareHover.css:14`) y el muro 3D de la galería que se inclina siguiendo el puntero (`components/DriftWall.tsx:167,372`).

### 14. Botones que se desvanecen en hover ✅
Los botones suben 1px y ganan sombra (`globals.css:159`); el CTA del hero se oscurece (`StarBorder.css:41`). Nada baja la opacidad al hacer hover.

### 15. Espaciado inconsistente ⚠️
Las secciones sí son consistentes (`.section` 72/104px, `globals.css:144-145`), pero no hay escala de espaciado: hay tokens de color y radio, no de espacio.
- Rellenos de tarjetas distintos para piezas equivalentes: `.service-body` 22px, `.review` 26px, `.panel` 20/28px, `.route-card` 16px 18px, `.contact-card` 22px, `.extra` 18px 22px, `.faq summary` 18px 20px.
- Gaps: 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 28, 32, 40, 48, 56px.
- Márgenes en línea: `Testimonios.tsx:28,30` (28 y 18), `Footer.tsx:17` (12), `not-found.tsx:10` (16), y el ajuste `margin-top: -10px` de `globals.css:577`.

### 16. Em dashes por todos lados ✅
Ningún texto visible del sitio público tiene "—". Solo aparecen en comentarios de código, en el correo interno de solicitudes (`api/solicitudes/route.ts:51-54`) y en una tabla del admin (`admin/(panel)/dia/[fecha]/page.tsx:18`) como "sin dato". Los rangos usan guion medio "–" (1–30 personas), que es correcto.

### 17. Textos genéricos con palabras de moda ⚠️
La mayoría del contenido es concreto (hectáreas, precios, horas, qué incluye cada paquete). Lo genérico está en pocos lugares, todos en `content/sitio.ts`:
- `:159` lema "Naturaleza • Convivencia • Armonía".
- `:162` "Desconéctate y aprovecha lo que la naturaleza te puede ofrecer."
- `:169` "…compartir, disfrutar de la naturaleza y crear nuevos recuerdos juntos."
- `Numeros.tsx:9` "Por qué Carmelita" + franja de cifras con contador animado (`components/Contador.tsx`), muy de plantilla. Y la cifra `:178` "[X] familias" sigue de placeholder.
- `Contacto.tsx:15` "Cuéntanos y armamos tu día."
Si el lema viene del Instagram/Wix de la granja, vale la pena conservarlo; lo demás se puede aterrizar con detalles reales.

### 18. Acentos en serif itálica 🚩
Es el sello visual del sitio, y muy repetido:
- `globals.css:139` `.script` = Fraunces itálica, usada en todos los kickers (punto 9) y en el subtítulo del hero "un día en el campo, a tu manera" (`Hero.tsx:29`, `globals.css:243`).
- Firma "Hugo y Edgar Ortega" en itálica (`globals.css:576`).
- Números de pasos "01 02 03" en itálica (`globals.css:587`).
- Unidades de las cifras "ha", "personas" en itálica (`globals.css:279`).

### 19. Space Grotesk + Instrument Serif ✅
No se usan. Pero la fórmula equivalente sí está: serif display con itálica (Fraunces) + Inter (`app/layout.tsx:8-9`), que es la otra combinación "segura" que más se ve en sitios generados.

### 20. Grano sobre un degradado ✅
No hay textura de ruido, `feTurbulence` ni imagen de grano.

---

## Extra que no está en la lista pero delata
Cinco componentes son copias adaptadas de **React Bits**, una librería que se ha vuelto marca de sitio hecho con IA:
- `StarBorder` (borde con destello animado en el CTA principal del hero, `Hero.tsx:33`)
- `SpotlightCard` (reseñas)
- `GlareHover` (imagen de paquetes)
- `DriftWall` (muro 3D de la galería)
- `PeekRating` (estrellas de reseñas)

Juntos con el contador animado y el Ken Burns, el sitio tiene más efectos de los que una granja familiar necesita.
