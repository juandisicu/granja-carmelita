# Logos de los paquetes y logo de la granja

Cada paquete tiene ahora su propio logo de línea fina, con el mismo animal que tenía en Instagram. El logo de la ardilla de la granja ya está en la barra de navegación, el pie de página, el panel de admin y como ícono de la pestaña (favicon). Todo quedó en la rama `dev`.

| Nogal | Bellota | Camping | Carmelita Fest |
| --- | --- | --- | --- |
| ![Logo Nogal](public/logos/nogal.svg) | ![Logo Bellota](public/logos/bellota.svg) | ![Logo Camping](public/logos/camping.svg) | ![Logo Carmelita Fest](public/logos/carmelita-fest.svg) |
| Oveja + hojas de nogal | Conejo + bellota | Lechuza en una rama, luna y estrellas | Ardilla con bellota + banderitas de fiesta |

## Qué tomé del tablero de Pinterest

Abrí el tablero “EL CHARCO”, de Estefania Ortega. Tiene 69 pines, pero sin iniciar sesión Pinterest solo deja ver los primeros 24.

Lo que se repite en esos 24 y usé como guía:

- **Sellos y estampillas:** marcos de postal, timbres de correo y papel con bordes rasgados.
- **Marcas de línea fina,** como el logo de agave de la tequila “RASTRO”: un solo trazo delgado, sin rellenos, en un color.
- **Campo y vida al aire libre:** fogatas, milpas, picnics, perros con sombrero y comidas largas al aire libre.
- **Paleta natural:** verdes profundos, crema y toques de rosa.

## Por qué los dibujé y no los bajé de internet

Me pediste buscar logos parecidos de líneas para ponerlos. No bajé logos de otras marcas para usarlos en el sitio, por tres razones:

- Tienen derechos de autor.
- El sitio va a ser la base de muchos otros, así que ese problema se repetiría en cada uno.
- Ningún logo ajeno iba a tener los animales de los paquetes.

Con la libertad creativa que me diste, **los dibujé desde cero en SVG**, siguiendo ese estilo de sello con trazo fino:

- Un anillo doble con “GRANJA CARMELITA” arriba y el nombre del paquete abajo.
- El animal del paquete al centro.

Son 100 % propios y se pueden usar sin problema en el sitio, en Instagram o impresos.

## Dónde aparecen

| Lugar | Qué se ve |
| --- | --- |
| Slider de paquetes (inicio) | El logo grande en el lugar de la imagen; al pasar el mouse gira un poquito |
| Página de cada paquete (`/servicios/nogal`, etc.) | El logo como sello arriba de la descripción; el flyer de Instagram sigue más abajo |
| Barra de navegación, pie de página, panel de admin | La ardilla del logo original de la granja, recortada en círculo |
| Pestaña del navegador y acceso directo en el celular | La ardilla como favicon (`icon.png` y `apple-icon.png`) |

Los logos de paquetes toman el color del texto, así que se ven en verde en modo claro y en verde claro en modo oscuro. Los revisé en escritorio, celular y modo oscuro, y no hubo errores.

## Archivos

| Archivo | Para qué |
| --- | --- |
| `src/components/LogoServicio.tsx` | Los 4 logos dibujados; se muestran solos según el paquete |
| `public/logos/*.svg` | Los mismos logos como archivos sueltos (verde `#3F6B4E`), para Instagram o imprenta |
| `src/components/LogoGranja.tsx` | El logo de la ardilla en la barra, el pie y el panel |
| `public/logo/ardilla.webp`, `public/logo/granja-carmelita.webp` | Logo de la granja: recorte en círculo y versión completa |
| `src/app/icon.png`, `src/app/apple-icon.png` | Favicon e ícono para el celular |

**Si se agrega un paquete nuevo:** hasta que tenga su dibujo en `LogoServicio.tsx`, el slider muestra su imagen como antes. Para dibujarle uno, se agrega una entrada con su `slug` en ese archivo, siguiendo el mismo estilo de trazo.

## Cómo revertir

| Para quitar… | Comando |
| --- | --- |
| Logo de la granja en la barra, el pie y el favicon | `git revert --no-edit a95e4c3` |
| Logos de los paquetes | `git revert --no-edit 7266d84` |
| Los dos | `git revert --no-edit a95e4c3 7266d84` |

## Pendiente para revisar contigo

- [ ] ¿Te gustan los animales y el estilo? Puedo engrosar la línea, quitar el anillo de texto o probar otro marco (por ejemplo, de estampilla con bordes dentados, como en el tablero).
- [ ] El logo de la granja también es una ardilla, igual que el de Carmelita Fest. ¿Lo dejamos así o cambiamos el animal del Fest?
- [ ] Para ver los 69 pines del tablero necesito que inicies sesión en Pinterest, o que me pases capturas de los que faltan.
- [ ] Si tienen el logo en vector (`.ai`, `.svg` o `.pdf`), el favicon y la barra se verían todavía más nítidos.
