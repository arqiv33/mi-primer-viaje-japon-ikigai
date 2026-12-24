/** Caracteres permitidos en el código: sin 0, O, 1, I ni L, para evitar confusiones al leerlo. */
const ALFABETO = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

function bloque(longitud: number): string {
  let texto = '';
  for (let i = 0; i < longitud; i++) {
    texto += ALFABETO[Math.floor(Math.random() * ALFABETO.length)];
  }
  return texto;
}

/** Genera un código de itinerario con el formato IKG-XXXX-XXXX. */
export function generarCodigo(): string {
  return `IKG-${bloque(4)}-${bloque(4)}`;
}

/** Revisa que el código tenga el formato correcto. */
export function esCodigoValido(codigo: string): boolean {
  return /^IKG-[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{4}-[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{4}$/.test(codigo);
}
