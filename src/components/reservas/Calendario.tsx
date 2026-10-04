'use client';

import { useEffect, useMemo, useState } from 'react';
import type { ServicioPublico } from '@/content/sitio';
import { whatsappLink } from '@/lib/public';
import { AvisoLink } from '../AvisoLink';
import { ChevronLeft, ChevronRight, WhatsApp } from '../icons';
import { useEnvio } from '../useEnvio';

type EstadoDia = 'libre' | 'casi_lleno' | 'ocupado' | 'pasado';
type Dia = { fecha: string; estado: EstadoDia };

const DOW = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
const ESTADO_TEXTO: Record<EstadoDia, string> = { libre: 'disponible', casi_lleno: 'pocos lugares', ocupado: 'ocupado', pasado: 'no disponible' };

function sumarMeses(mes: string, n: number) {
  const [y, m] = mes.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1 + n, 1)).toISOString().slice(0, 7);
}
// "octubre de 2026" → "Octubre de 2026" (solo la primera letra).
const nombreMes = (mes: string) => {
  const t = new Intl.DateTimeFormat('es-MX', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${mes}-01T00:00:00Z`));
  return t.charAt(0).toUpperCase() + t.slice(1);
};
const fechaLarga = (iso: string) =>
  new Intl.DateTimeFormat('es-MX', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));
const fechaCorta = (iso: string) => `${iso.slice(8)}/${iso.slice(5, 7)}`;

export function Calendario({
  servicios,
  servicioInicial,
  mesInicial,
  hoy,
  embebido = false,
}: {
  servicios: ServicioPublico[];
  servicioInicial: string;
  mesInicial: string;
  hoy: string;
  /** Dentro de /servicios/[slug]: sin sección propia ni selector de paquete. */
  embebido?: boolean;
}) {
  const [slug, setSlug] = useState(servicioInicial);
  const [mes, setMes] = useState(mesInicial);
  const [dias, setDias] = useState<Dia[]>([]);
  const [demo, setDemo] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [errorCarga, setErrorCarga] = useState(false);
  const [fecha, setFecha] = useState<string | null>(null);
  const [personas, setPersonas] = useState('');

  const servicio = servicios.find((s) => s.slug === slug) ?? servicios[0];

  useEffect(() => {
    const ctrl = new AbortController();
    setCargando(true);
    setErrorCarga(false);
    fetch(`/api/disponibilidad?mes=${mes}&servicio=${slug}`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(r)))
      .then((data) => {
        setDias(data.dias);
        setDemo(Boolean(data.demo));
      })
      .catch((e) => {
        if (e?.name !== 'AbortError') setErrorCarga(true);
      })
      .finally(() => setCargando(false));
    return () => ctrl.abort();
  }, [mes, slug]);

  // Si la fecha elegida deja de estar libre (otro paquete/mes), se limpia.
  useEffect(() => {
    if (fecha && !dias.some((d) => d.fecha === fecha && (d.estado === 'libre' || d.estado === 'casi_lleno'))) setFecha(null);
  }, [dias, fecha]);

  // Lunes = primera columna.
  const huecos = useMemo(() => (new Date(`${mes}-01T00:00:00Z`).getUTCDay() + 6) % 7, [mes]);
  const mesMin = hoy.slice(0, 7);
  const mesMax = sumarMeses(mesMin, 12);

  const mensajeWa = fecha
    ? `Hola, me interesa el ${servicio.nombre} para el ${fechaCorta(fecha)}${personas ? `, somos ${personas} personas` : ''}. ¿Me ayudan a apartar la fecha?`
    : `Hola, me interesa el ${servicio.nombre}. ¿Qué fechas tienen disponibles?`;

  const reveal = (lado: 'left' | 'right') => (embebido ? {} : { 'data-reveal': lado });

  const contenido = (
        <div className="booking">
          <div className="panel" {...reveal('right')}>
            {!embebido && (
              <div className="field">
                <label htmlFor="disp-servicio">Paquete</label>
                <select id="disp-servicio" value={slug} onChange={(e) => setSlug(e.target.value)}>
                  {servicios.map((s) => <option key={s.slug} value={s.slug}>{s.nombre}</option>)}
                </select>
              </div>
            )}

            <div className="cal-head">
              <div className="cal-title" aria-live="polite">{nombreMes(mes)}</div>
              <div className="cal-nav">
                <button type="button" className="icon-btn" aria-label="Mes anterior" disabled={mes <= mesMin} onClick={() => setMes(sumarMeses(mes, -1))}>
                  <ChevronLeft />
                </button>
                <button type="button" className="icon-btn" aria-label="Mes siguiente" disabled={mes >= mesMax} onClick={() => setMes(sumarMeses(mes, 1))}>
                  <ChevronRight />
                </button>
              </div>
            </div>

            <div className={`cal ${cargando ? 'is-loading' : ''}`} role="group" aria-busy={cargando} aria-label={`Disponibilidad de ${nombreMes(mes)}`}>
              {DOW.map((d, i) => <div key={i} className="cal-dow" aria-hidden>{d}</div>)}
              {Array.from({ length: huecos }, (_, i) => <div key={`h${i}`} aria-hidden />)}
              {dias.map((d) => {
                const elegible = d.estado === 'libre' || d.estado === 'casi_lleno';
                const sel = d.fecha === fecha;
                const clases = ['day', `day--${d.estado}`, sel && 'day--sel', d.fecha === hoy && 'day--hoy'].filter(Boolean).join(' ');
                return (
                  <button
                    key={d.fecha}
                    type="button"
                    className={clases}
                    disabled={!elegible}
                    aria-pressed={sel}
                    aria-label={`${fechaLarga(d.fecha)}: ${ESTADO_TEXTO[d.estado]}`}
                    onClick={() => setFecha(sel ? null : d.fecha)}
                  >
                    {Number(d.fecha.slice(8))}
                  </button>
                );
              })}
            </div>

            <div className="legend" aria-hidden>
              <span><i style={{ background: 'var(--free-bg)' }} />Disponible</span>
              {servicio.tipo === 'por_cupo' && <span><i style={{ background: 'var(--few-bg)' }} />Pocos lugares</span>}
              <span><i style={{ background: 'var(--busy-bg)' }} />Ocupado</span>
              <span><i style={{ background: 'var(--sel-bg)' }} />Tu elección</span>
            </div>
            {errorCarga && <p className="form-msg form-msg--err" role="alert" style={{ marginTop: 12 }}>No pudimos cargar el calendario. Escríbenos por WhatsApp.</p>}
            {demo && <p className="notice">Vista de ejemplo: el calendario real se conecta a la base de datos.</p>}
          </div>

          <div className="panel" {...reveal('left')}>
            <div className="summary" aria-live="polite">
              <span>{servicio.nombre}</span>
              <strong>{fecha ? fechaLarga(fecha) : 'Elige un día en el calendario'}</strong>
            </div>
            <div className="field" style={{ marginBottom: 14 }}>
              <label htmlFor="disp-personas">¿Cuántas personas?</label>
              <input
                id="disp-personas"
                type="number"
                inputMode="numeric"
                min={1}
                max={servicio.capacidadMax ?? undefined}
                value={personas}
                onChange={(e) => setPersonas(e.target.value)}
                placeholder={servicio.capacidadMax ? `Hasta ${servicio.capacidadMax}` : 'Número de personas'}
              />
            </div>
            <a className="btn btn--wa btn--block" href={whatsappLink(mensajeWa)} target="_blank" rel="noopener noreferrer">
              <WhatsApp /> Solicitar por WhatsApp
            </a>
            <p className="divider">o déjanos tus datos</p>
            <SolicitudForm servicio={servicio.slug} fecha={fecha} personas={personas} />
          </div>
        </div>
  );

  if (embebido) return contenido;
  return (
    <section id="calendario" className="section section--nature" aria-labelledby="cal-titulo">
      <div className="wrap">
        <h2 id="cal-titulo" className="sr-only">Calendario de disponibilidad</h2>
        {contenido}
      </div>
    </section>
  );
}

function SolicitudForm({ servicio, fecha, personas }: { servicio: string; fecha: string | null; personas: string }) {
  const { estado, enviar, error } = useEnvio('/api/solicitudes');

  if (estado.tipo === 'ok') {
    return <p className="form-msg form-msg--ok" role="status">¡Listo! Recibimos tu solicitud y te contactaremos pronto para confirmar la fecha.</p>;
  }

  return (
    <form
      className="form-stack"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        enviar({
          nombre: f.get('nombre'),
          telefono: f.get('telefono'),
          email: f.get('email'),
          mensaje: f.get('mensaje'),
          servicio,
          fecha: fecha ?? '',
          personas,
          aceptaAviso: f.get('aceptaAviso') === 'on',
          aceptaPromos: f.get('aceptaPromos') === 'on',
          empresa: f.get('empresa'),
        });
      }}
    >
      <div className="field">
        <label htmlFor="sol-nombre">Nombre</label>
        <input id="sol-nombre" name="nombre" autoComplete="name" aria-invalid={!!error('nombre')} />
        {error('nombre') && <span className="hint">{error('nombre')}</span>}
      </div>
      <div className="grid-2">
        <div className="field">
          <label htmlFor="sol-tel">WhatsApp / teléfono</label>
          <input id="sol-tel" name="telefono" type="tel" inputMode="tel" autoComplete="tel" aria-invalid={!!error('telefono')} />
          {error('telefono') && <span className="hint">{error('telefono')}</span>}
        </div>
        <div className="field">
          <label htmlFor="sol-email">Correo (opcional)</label>
          <input id="sol-email" name="email" type="email" autoComplete="email" aria-invalid={!!error('email')} />
          {error('email') && <span className="hint">{error('email')}</span>}
        </div>
      </div>
      <div className="field">
        <label htmlFor="sol-msg">Comentarios (opcional)</label>
        <textarea id="sol-msg" name="mensaje" placeholder="Tipo de evento, horario que prefieres…" />
      </div>
      {error('personas') && <span className="hint">Personas: {error('personas')}</span>}

      <p className="hint" style={{ fontSize: 13, color: 'var(--muted)' }}>
        Granja Carmelita usa tus datos para atender tu solicitud y contactarte. Con tu autorización, también para enviarte promociones.
        Consulta el <AvisoLink>Aviso de Privacidad</AvisoLink>.
      </p>
      <label className="check">
        <input type="checkbox" name="aceptaAviso" />
        <span>He leído y acepto el <AvisoLink>Aviso de Privacidad</AvisoLink> (obligatorio).</span>
      </label>
      {error('aceptaAviso') && <span className="hint">{error('aceptaAviso')}</span>}
      <label className="check"><input type="checkbox" name="aceptaPromos" /> Acepto recibir promociones (opcional).</label>
      <div className="hp" aria-hidden>
        <label>Empresa <input name="empresa" tabIndex={-1} autoComplete="off" /></label>
      </div>
      {estado.tipo === 'error' && <p className="form-msg form-msg--err" role="alert">{estado.mensaje}</p>}
      <button className="btn btn--primary btn--block" disabled={estado.tipo === 'enviando'}>
        {estado.tipo === 'enviando' ? 'Enviando…' : fecha ? `Solicitar el ${fechaCorta(fecha)}` : 'Enviar solicitud'}
      </button>
    </form>
  );
}
