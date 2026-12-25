import { useState } from 'react';

export type EstadoGuardado = 'reposo' | 'guardando' | 'guardado' | 'error' | 'clave';

interface Props {
  codigo: string;
  espejo: boolean;
  guardado: EstadoGuardado;
  conBackend: boolean;
  enlaceCliente: string;
  copiado: string;
  onCrear: () => void;
  onCopiar: (texto: string, etiqueta: string) => void;
}

const TEXTO_ESTADO: Record<EstadoGuardado, string> = {
  reposo: 'Cambios guardados',
  guardando: 'Guardando…',
  guardado: 'Guardado',
  error: 'No se pudo guardar. Revisa tu conexión.',
  clave: 'Clave incorrecta. Los cambios no se guardaron.',
};

/** Barra superior con el código del itinerario, el estado de guardado y los enlaces. */
export function BarraItinerario({
  codigo,
  espejo,
  guardado,
  conBackend,
  enlaceCliente,
  copiado,
  onCrear,
  onCopiar,
}: Props) {
  const [confirmando, setConfirmando] = useState(false);

  if (!codigo) {
    return (
      <div className="flex items-center justify-between gap-3 border-b border-borde bg-superficie px-4 py-2 text-xs text-tinta2">
        <span>Modo prueba: los cambios no se guardan.</span>
        <button
          type="button"
          onClick={onCrear}
          className="rounded-lg bg-indigo px-3 py-1.5 font-semibold text-indigo-texto"
        >
          Crear itinerario
        </button>
      </div>
    );
  }

  if (espejo) {
    return (
      <div className="border-b border-borde bg-superficie px-4 py-2 text-xs text-tinta2">
        <span className="font-semibold text-indigo">Vista para el cliente</span> · puedes registrar tus gastos · código {codigo}
      </div>
    );
  }

  return (
    <div className="space-y-2 border-b border-borde bg-superficie px-4 py-2 text-xs">
      <div className="flex items-center justify-between gap-2">
        <span className="font-semibold text-indigo">Itinerario {codigo}</span>
        <span className={guardado === 'error' || guardado === 'clave' ? 'font-semibold text-acento' : 'text-tinta2'}>
          {TEXTO_ESTADO[guardado]}
        </span>
      </div>

      {!conBackend && <p className="text-tinta2">Guardado solo en este dispositivo.</p>}

      <div className="flex flex-wrap gap-2">
        {confirmando ? (
          <>
            <button
              type="button"
              onClick={() => {
                setConfirmando(false);
                onCrear();
              }}
              className="rounded-lg bg-acento px-3 py-1.5 font-semibold text-acento-texto"
            >
              Sí, crear nuevo
            </button>
            <button
              type="button"
              onClick={() => setConfirmando(false)}
              className="rounded-lg border border-borde bg-tarjeta px-3 py-1.5 font-semibold text-tinta"
            >
              Cancelar
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmando(true)}
            className="rounded-lg border border-borde bg-tarjeta px-3 py-1.5 font-semibold text-tinta"
          >
            Nuevo itinerario
          </button>
        )}
        <button
          type="button"
          onClick={() => onCopiar(enlaceCliente, 'cliente')}
          className="rounded-lg bg-indigo px-3 py-1.5 font-semibold text-indigo-texto"
        >
          {copiado === 'cliente' ? 'Enlace copiado' : 'Enlace para el cliente'}
        </button>
      </div>
    </div>
  );
}
