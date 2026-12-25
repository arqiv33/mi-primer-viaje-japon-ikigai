import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { PageHeader } from '../../components/ui/Typography';
import { Button } from '../../components/ui/Button';
import { Tarjeta } from '../../components/ui/Typography';
import type { Frase } from '../../types/trip';
import { hablarJapones } from '../../services/voz';

interface Props {
  frases: Frase[];
}

/** ことば: frases clave en japonés, con romaji y audio. */
export function TranslateScreen({ frases }: Props) {
  const [aviso, setAviso] = useState('');

  function escuchar(frase: Frase) {
    const resultado = hablarJapones(frase.jp);
    if (resultado === 'ok') setAviso('');
    else if (resultado === 'sin-voz')
      setAviso('Tu dispositivo no tiene una voz en japonés. Descárgala en los ajustes de voz de tu celular.');
    else setAviso('Este navegador no puede reproducir audio. Prueba desde Safari o Chrome.');
  }

  return (
    <div>
      <PageHeader titulo="ことば (kotoba)" subtitulo="Frases clave para moverte en Japón. Toca ESCUCHAR para oír la frase." />

      <ul className="space-y-4 px-5 pb-8">
        {frases.map((f) => (
          <li key={f.jp}>
            <Tarjeta className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-tinta2">{f.es}</p>
              <p className="jp text-2xl font-bold leading-snug text-indigo">{f.jp}</p>
              <p className="text-base text-tinta2">{f.romaji}</p>
              <Button variante="indigo" bloque icono={<Volume2 size={18} />} onClick={() => escuchar(f)}>
                ESCUCHAR
              </Button>
            </Tarjeta>
          </li>
        ))}
      </ul>

      {aviso && <p className="mx-5 mb-8 text-sm font-semibold text-acento">{aviso}</p>}
    </div>
  );
}
