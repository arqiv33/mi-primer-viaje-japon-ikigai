import logo from '../../assets/logo-ikigai-marca.png';
import { REDES } from '../../data/redes';
import { IconoRed } from '../ui/IconoRed';

/** Encabezado con el logotipo de Ikigai y sus redes sociales. */
export function AppHeader() {
  return (
    <header className="flex items-center justify-between gap-3 border-b border-borde bg-tarjeta px-4 py-2">
      <img src={logo} alt="Ikigai" className="h-14 w-auto" />

      <nav aria-label="Redes sociales de Ikigai" className="flex items-center gap-2">
        {REDES.map((red) => (
          <a
            key={red.id}
            href={red.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={red.nombre}
            title={red.nombre}
            className="flex h-9 w-9 items-center justify-center rounded-full text-white transition hover:brightness-110"
            style={{ background: red.id === 'comunidad' ? 'var(--acento)' : 'var(--indigo)' }}
          >
            <IconoRed red={red.id} />
          </a>
        ))}
      </nav>
    </header>
  );
}
