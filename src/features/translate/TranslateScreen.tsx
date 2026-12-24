import { useState } from 'react';
import { Camera, Mic, Volume2 } from 'lucide-react';
import { PageHeader, Etiqueta } from '../../components/ui/Typography';
import { Button } from '../../components/ui/Button';
import type { Frase } from '../../types/trip';

type Direccion = 'es-ja' | 'ja-es';

interface Props {
  frases: Frase[];
}

/** Traductor de frases guardadas. Funciona sin internet. */
export function TranslateScreen({ frases }: Props) {
  const [direccion, setDireccion] = useState<Direccion>('es-ja');
  const [texto, setTexto] = useState('');
  const [resultado, setResultado] = useState<Frase | null>(null);
  const [aviso, setAviso] = useState('');
  const [enGrande, setEnGrande] = useState(false);

  /**
   * Busca primero en las frases guardadas (funciona sin internet).
   * La traducción libre con IA llegará en una fase posterior.
   */
  function traducir() {
    const limpio = texto.trim();
    if (!limpio) return;
    const coincidencia = frases.find((f) => f.es.toLowerCase() === limpio.toLowerCase());
    if (coincidencia) {
      setResultado(coincidencia);
      setAviso('');
    } else {
      setResultado(null);
      setAviso('Esa frase no está en tu guía. La traducción libre llegará con la conexión.');
    }
  }

  function usarFrase(f: Frase) {
    setTexto(f.es);
    setResultado(f);
    setAviso('');
  }

  return (
    <div>
      <PageHeader titulo="Traductor" subtitulo="Escribe, pega o toma una foto de un menú o letrero" />

      <div className="tarjeta-sombra mx-5 space-y-4 rounded-2xl border border-borde bg-tarjeta p-4">
        {/* Dirección */}
        <div role="radiogroup" aria-label="Dirección de la traducción" className="grid grid-cols-2 rounded-xl bg-superficie p-1">
          {(
            [
              ['es-ja', 'Español → 日本語'],
              ['ja-es', '日本語 → Español'],
            ] as [Direccion, string][]
          ).map(([id, label]) => {
            const activo = direccion === id;
            return (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={activo}
                onClick={() => setDireccion(id)}
                className="jp rounded-lg py-2 text-sm font-semibold transition"
                style={{
                  background: activo ? 'var(--indigo)' : 'transparent',
                  color: activo ? '#FFFFFF' : 'var(--tinta2)',
                }}
              >
                {label}
              </button>
            );
          })}
        </div>

        <label htmlFor="entrada" className="sr-only">
          Texto a traducir
        </label>
        <textarea
          id="entrada"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder={direccion === 'es-ja' ? 'Escribe o dicta lo que quieres decir' : '唐揚げ定食 · pega o dicta el japonés'}
          rows={3}
          className="w-full resize-none rounded-xl border border-borde bg-superficie p-3 text-base text-tinta placeholder:text-tinta2 focus:outline-none focus:ring-2 focus:ring-indigo"
        />

        <Button bloque variante="secundario" icono={<Mic size={18} />} disabled title="Próximamente">
          Hablar en español
        </Button>

        <div className="flex gap-2">
          <Button bloque onClick={traducir}>
            Traducir
          </Button>
          <Button variante="secundario" aria-label="Tomar foto del menú" disabled title="Próximamente" className="px-4">
            <Camera size={20} aria-hidden="true" />
          </Button>
        </div>
      </div>

      {aviso && <p className="mx-5 mt-3 text-sm text-tinta2">{aviso}</p>}

      {/* Resultado: bloque Azul Índigo con el japonés en grande */}
      {resultado && (
        <section className="mx-5 mt-4 space-y-4 rounded-2xl bg-indigo p-5 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C7D0DC]">
            Para decirlo en Japón · sin internet
          </p>
          <p className={`jp ${enGrande ? 'text-4xl' : 'text-2xl'} font-bold leading-snug`}>{resultado.jp}</p>
          <p className="text-base text-[#C7D0DC]">{resultado.romaji}</p>

          <div className="grid grid-cols-2 gap-2">
            <Button variante="secundario" icono={<Volume2 size={18} />} disabled title="Próximamente">
              Escuchar
            </Button>
            <Button variante="secundario" onClick={() => setEnGrande((v) => !v)}>
              {enGrande ? 'Reducir' : 'Mostrar en grande'}
            </Button>
          </div>
        </section>
      )}

      {/* Frases rápidas */}
      <section className="mt-8 space-y-3 px-5 pb-8">
        <Etiqueta>Frases que vas a usar</Etiqueta>
        <div className="flex flex-wrap gap-2">
          {frases.map((f) => (
            <button
              key={f.jp}
              type="button"
              onClick={() => usarFrase(f)}
              className="tarjeta-sombra rounded-lg border border-borde bg-tarjeta px-3 py-2 text-left text-sm text-tinta transition hover:bg-superficie"
            >
              {f.es}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
