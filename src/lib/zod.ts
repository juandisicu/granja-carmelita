import { z } from 'zod';

// Mensajes de validación por defecto en español (F2: nada de "Invalid input:
// expected string"). Los mensajes propios de cada esquema siguen ganando.
// Importa `z` desde aquí, no desde 'zod', para que el idioma ya esté puesto.
z.config(z.locales.es());

export { z };
