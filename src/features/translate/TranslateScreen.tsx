import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { PageHeader, Etiqueta, Tarjeta } from '../../components/ui/Typography';
import { Button } from '../../components/ui/Button';
import type { FraseCategoria } from '../../types/trip';
import { hablarJapones } from '../../services/voz';

interface Props {
  categorias: FraseCategoria[];
}

/** ことば: frases de una sola vía, agrupadas por situación, con pronunciación. */
export function TranslateScreen({ categorias }: Props) {
  const [aviso, setAviso] = useState('');

  function escuchar(texto: string) {
    const resultado = hablarJapones(texto);
    if (resultado === 'ok') setAviso('');
    else if (resultado === 'sin-voz')
      setAviso('Tu dispositivo no tiene una voz en japonés. Descárgala en los ajustes de voz de tu celular.');
    else setAviso('Este navegador no puede reproducir audio. Prueba desde Safari o Chrome.');
  }

  return (
    <div>
      <PageHeader
        titulo="ことば (kotoba)"
        subtitulo="Frases de una sola vía para pedir, agradecer o disculparte sin conversar. Toca ESCUCHAR para oír la pronunciación."
      />

      <div className="mx-5 mb-6 space-y-2 rounded-2xl border border-indigo/30 bg-superficie p-4">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-indigo">Tip de pronunciación rápida</p>
        <p className="text-sm text-tinta">
          En el romaji, las vocales con macrón (como ō o ā) se pronuncian alargando un poco el sonido (por ejemplo, arigatō
          suena como arigatoo).
        </p>
      </div>

      {categorias.map((cat) => (
        <section key={cat.titulo} className="space-y-4 px-5 pb-8">
          <Etiqueta>{cat.titulo}</Etiqueta>
          <ul className="space-y-4">
            {cat.frases.map((f) => (
              <li key={f.jp}>
                <Tarjeta className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-tinta2">{f.es}</p>
                  <p className="jp text-2xl font-bold leading-snug text-indigo">{f.jp}</p>
                  <p className="text-base text-tinta2">{f.romaji}</p>
                  <Button variante="indigo" bloque icono={<Volume2 size={18} />} onClick={() => escuchar(f.jp)}>
                    ESCUCHAR
                  </Button>
                </Tarjeta>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {aviso && <p className="mx-5 mb-8 text-sm font-semibold text-acento">{aviso}</p>}
    </div>
  );
}
