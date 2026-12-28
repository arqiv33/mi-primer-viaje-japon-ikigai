/** Recomendaciones de dinero para el viaje a Japón. Texto de Ikigai. */
export interface RecomendacionDinero {
  emoji: string;
  texto: string;
  nota?: string;
}

export const RECOMENDACIONES_DINERO: RecomendacionDinero[] = [
  {
    emoji: '💵',
    texto:
      'Llevar en efectivo, por tema de emergencia, mínimo $100 USD (dólares americanos). Es por si algún plástico no pasa o alguna terminal falla, para poder comprar el boleto de tren del aeropuerto de llegada a la ciudad destino, algún snack, etc.',
    nota: 'No usarlo; déjalo como emergencia.',
  },
  {
    emoji: '💰',
    texto:
      'No llevar divisas del país de procedencia: el tipo de cambio no es tan conveniente. Si quieres llevar alguna divisa en efectivo, que sean USD o EUR (dólares americanos o euros).',
  },
  {
    emoji: '🏧',
    texto:
      'Puedes llevar dinero en tarjeta de débito y retirar desde los cajeros Seven Bank (de casi cualquier Seven Eleven). Tienen un buen tipo de cambio. Te recomendamos retirar el máximo permitido por tu tarjeta para pagar menos comisiones.',
  },
  {
    emoji: '💴',
    texto:
      'En muchas tiendas y restaurantes aceptan pago con tarjeta. En cambio, en santuarios y templos solo algunos aceptan este medio de pago, así que conviene llevar efectivo en yenes.',
  },
  {
    emoji: '👤',
    texto:
      'El pasaporte te servirá para el TAX FREE, en comercios donde lo especifiquen, ya sea que te reintegren en efectivo o te escaneen el pasaporte.',
    nota: 'Cuídalo y llévalo contigo.',
  },
  {
    emoji: '💳',
    texto:
      'Tu IC CARD también funciona como método de pago. Sirve para pagar el transporte (bus, tren y metro) y también puedes pagar en algunos restaurantes, konbinis y máquinas expendedoras. (IC CARD = Pasmo o Suica, por ejemplo.)',
  },
];
