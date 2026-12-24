const MESES_CORTOS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const MESES_LARGOS = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
];
const DIAS_CORTOS = ['DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB'];

/** Convierte "AAAA-MM-DD" a Date local (evita desfases de zona horaria). */
export function fechaLocal(iso: string): Date {
  return new Date(`${iso}T00:00:00`);
}

export function diaSemana(iso: string): string {
  return DIAS_CORTOS[fechaLocal(iso).getDay()];
}

export function diaNumero(iso: string): number {
  return fechaLocal(iso).getDate();
}

/** Ejemplo: "8 may". */
export function fechaCorta(iso: string): string {
  const d = fechaLocal(iso);
  return `${d.getDate()} ${MESES_CORTOS[d.getMonth()]}`;
}

/** Ejemplo: "8 de mayo de 2027". */
export function fechaLarga(iso: string): string {
  const d = fechaLocal(iso);
  return `${d.getDate()} de ${MESES_LARGOS[d.getMonth()]} de ${d.getFullYear()}`;
}

/** Ejemplo: "SÁB 8 MAY". */
export function fechaEtiqueta(iso: string): string {
  return `${diaSemana(iso)} ${fechaCorta(iso)}`.toUpperCase();
}

/** Yenes: ¥35,000 */
export function yenes(n: number): string {
  return `¥${Math.round(n).toLocaleString('es-MX')}`;
}

/** Pesos mexicanos: $1,250 MXN (formato es-MX). */
export function mxn(n: number, decimales = 0): string {
  return `$${n.toLocaleString('es-MX', {
    minimumFractionDigits: decimales,
    maximumFractionDigits: decimales,
  })} MXN`;
}

/** Convierte yenes a pesos con la tasa (yenes por peso). */
export function yenAMxn(yen: number, tasaYenPorMxn: number): number {
  return tasaYenPorMxn > 0 ? yen / tasaYenPorMxn : 0;
}

/** Convierte pesos a yenes con la tasa (yenes por peso). */
export function mxnAYen(pesos: number, tasaYenPorMxn: number): number {
  return pesos * tasaYenPorMxn;
}
