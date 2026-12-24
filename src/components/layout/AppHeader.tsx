import logo from '../../assets/logo-ikigai-marca.png';

/** Barra superior con el logotipo de Ikigai. */
export function AppHeader() {
  return (
    <header className="flex items-center justify-between border-b border-borde bg-tarjeta px-5 py-3">
      <img src={logo} alt="Ikigai" className="h-14 w-auto" />
      <p className="text-right text-xs font-semibold uppercase tracking-[0.14em] text-tinta2">
        Mi primer viaje
        <br />a Japón
      </p>
    </header>
  );
}
