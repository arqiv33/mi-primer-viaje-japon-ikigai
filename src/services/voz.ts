/**
 * Lee una frase en japonés con la voz del dispositivo. Funciona sin conexión
 * siempre que el celular o la computadora tenga instalada una voz en japonés.
 */
export type ResultadoVoz = 'ok' | 'sin-soporte' | 'sin-voz';

export function hablarJapones(texto: string): ResultadoVoz {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return 'sin-soporte';

  const sintesis = window.speechSynthesis;
  const voces = sintesis.getVoices();
  const vozJaponesa = voces.find((v) => v.lang.toLowerCase().startsWith('ja'));
  if (voces.length > 0 && !vozJaponesa) return 'sin-voz';

  sintesis.cancel();
  const mensaje = new SpeechSynthesisUtterance(texto);
  mensaje.lang = 'ja-JP';
  mensaje.rate = 0.9;
  if (vozJaponesa) mensaje.voice = vozJaponesa;
  sintesis.speak(mensaje);
  return 'ok';
}
