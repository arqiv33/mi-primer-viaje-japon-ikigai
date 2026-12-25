import { fechaEtiqueta } from '../../lib/format';
import iki from '../../assets/iki.webp';

interface Props {
  numeroDia: number;
  fecha: string;
  ciudad: string;
  jp: string;
  /** Texto pequeño opcional, por ejemplo "Llegada a Japón". */
  etiqueta?: string;
}

/** Cabecera del día en Azul Índigo: día, fecha, ciudad y la mascota Iki. */
export function StationSign({ numeroDia, fecha, ciudad, jp, etiqueta }: Props) {
  return (
    <section className="relative overflow-hidden bg-indigo px-5 pb-7 pt-6 text-indigo-texto" aria-label="Día actual">
      <div className="flex flex-wrap gap-2">
        <span className="rounded bg-acento px-2 py-1 text-xs font-bold uppercase text-acento-texto">Día {numeroDia}</span>
        <span className="rounded border border-white/30 px-2 py-1 text-xs font-semibold text-white/90">
          {fechaEtiqueta(fecha)}
        </span>
      </div>

      {etiqueta && <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#C7D0DC]">{etiqueta}</p>}
      <h1 className={`${etiqueta ? 'mt-1' : 'mt-5'} pr-24 text-[34px] leading-tight text-white`}>{ciudad}</h1>
      <p className="jp mt-1 text-lg text-[#C7D0DC]">{jp}</p>

      <img
        src={iki}
        alt="Iki, la mascota de Ikigai"
        className="absolute right-4 top-5 h-20 w-20 rounded-full border-2 border-white/80 object-cover shadow-md"
        style={{ objectPosition: '50% 30%', transform: 'scale(1.35)' }}
      />
    </section>
  );
}
