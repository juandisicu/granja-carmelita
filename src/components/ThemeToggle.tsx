'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { Auto, Moon, Sun } from './icons';

const OPCIONES = [
  { valor: 'light', etiqueta: 'Modo claro', Icono: Sun },
  { valor: 'system', etiqueta: 'Según el dispositivo', Icono: Auto },
  { valor: 'dark', etiqueta: 'Modo oscuro', Icono: Moon },
] as const;

// Claro · Automático · Oscuro (REFERENCIAS_WEB.md, "Modo claro / oscuro").
export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [montado, setMontado] = useState(false);
  useEffect(() => setMontado(true), []);

  return (
    <div className="theme-toggle" role="group" aria-label="Tema de color">
      {OPCIONES.map(({ valor, etiqueta, Icono }) => (
        <button
          key={valor}
          type="button"
          aria-label={etiqueta}
          title={etiqueta}
          aria-pressed={montado ? theme === valor : undefined}
          onClick={() => setTheme(valor)}
        >
          <Icono />
        </button>
      ))}
    </div>
  );
}
