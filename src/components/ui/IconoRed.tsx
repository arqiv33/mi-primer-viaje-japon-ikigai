import type { IdRed } from '../../data/redes';

/** Íconos sencillos de cada red social (SVG en línea, sin dependencias). */
export function IconoRed({ red }: { red: IdRed }) {
  if (red === 'tiktok') {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
        <path d="M12.5 3h3c.2 2.6 2 4.6 4.5 4.8v3.1c-1.7 0-3.3-.5-4.5-1.4v6.2a5.5 5.5 0 1 1-5.5-5.5c.3 0 .6 0 .9.1v3.2a2.4 2.4 0 1 0 1.6 2.2V3z" />
      </svg>
    );
  }
  if (red === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  // Facebook y la comunidad de Facebook usan la misma letra.
  return (
    <span className="text-[17px] font-black leading-none" aria-hidden="true">
      f
    </span>
  );
}
