import { ExternalLink, MapPin } from 'lucide-react';
import { datosMapa } from '../../lib/mapas';

/** Vista previa de un enlace de Google Maps. Tocar la dirección abre Google Maps en esa ubicación. */
export function MapaPreview({ url }: { url: string }) {
  const { nombre, embed } = datosMapa(url);
  return (
    <div className="overflow-hidden rounded-xl border border-borde bg-tarjeta">
      {embed && (
        <iframe title={`Mapa de ${nombre}`} src={embed} className="h-32 w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      )}
      <a href={url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-3 py-2.5 text-sm font-semibold text-indigo hover:bg-superficie">
        <MapPin size={16} className="shrink-0" aria-hidden="true" />
        <span className="min-w-0 flex-1 truncate underline">{nombre}</span>
        <ExternalLink size={14} className="shrink-0" aria-hidden="true" />
      </a>
    </div>
  );
}
