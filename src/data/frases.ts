import type { FraseCategoria } from '../types/trip';

/** Frases de una sola vía para turistas, agrupadas por situación. Hiragana y katakana, con romaji. */
export const FRASES_POR_SITUACION: FraseCategoria[] = [
  {
    titulo: 'Cortesía básica y supervivencia',
    frases: [
      { es: 'Disculpe / Con permiso (para llamar la atención o pasar)', jp: 'すみません', romaji: 'Sumimasen' },
      { es: 'Muchas gracias', jp: 'ありがとうございます', romaji: 'Arigatō gozaimasu' },
      { es: 'Por favor (al señalar o pedir algo)', jp: 'おねがいします', romaji: 'Onegai shimasu' },
      { es: 'No entiendo japonés', jp: 'にほんご が わかりません', romaji: 'Nihongo ga wakarimasen' },
      { es: 'Disculpe las molestias (muy útil si chocas con alguien)', jp: 'ごめんなさい', romaji: 'Gomen nasai' },
      { es: 'Está bien / No hace falta (por ejemplo, si te ofrecen bolsa)', jp: 'だいじょうぶ です', romaji: 'Daijōbu desu' },
    ],
  },
  {
    titulo: 'En tiendas y restaurantes',
    frases: [
      { es: 'Esto, por favor (señalando el menú o producto)', jp: 'これ を おねがいします', romaji: 'Kore o onegai shimasu' },
      { es: 'La cuenta, por favor', jp: 'おかいけい を おねがいします', romaji: 'Okaikei o onegai shimasu' },
      { es: 'Con tarjeta, por favor', jp: 'カード で おねがいします', romaji: 'Kādo de onegai shimasu' },
      { es: 'En efectivo, por favor', jp: 'げんきん で おねがいします', romaji: 'Genkin de onegai shimasu' },
      { es: 'Para llevar, por favor', jp: 'テイクアウト で おねがいします', romaji: 'Teikuauto de onegai shimasu' },
      { es: 'No necesito bolsa, gracias', jp: 'ふくろ は だいじょうぶ です', romaji: 'Fukuro wa daijōbu desu' },
      { es: 'Delicioso (al terminar o probar algo)', jp: 'おいしい です', romaji: 'Oishii desu' },
      { es: 'Gracias por la comida (al retirarte del local)', jp: 'ごちそうさまでした', romaji: 'Gochisōsama deshita' },
    ],
  },
  {
    titulo: 'Transporte y calles',
    frases: [
      { es: 'Con permiso, voy a bajar (en trenes o autobuses llenos)', jp: 'おります', romaji: 'Orimasu' },
      { es: 'Con permiso, déjeme pasar', jp: 'すみません、とおります', romaji: 'Sumimasen, tōrimasu' },
      { es: 'Aquí, por favor (al bajar de un taxi)', jp: 'ここ で おねがいします', romaji: 'Koko de onegai shimasu' },
    ],
  },
  {
    titulo: 'Alojamiento y servicios',
    frases: [
      { es: 'Check-in, por favor', jp: 'チェックイン を おねがいします', romaji: 'Chekkuin o onegai shimasu' },
      { es: 'Check-out, por favor', jp: 'チェックアウト を おねがいします', romaji: 'Chekkuauto o onegai shimasu' },
      { es: '¿Me toma una foto? (señalando tu cámara)', jp: 'しゃしん を おねがいします', romaji: 'Shashin o onegai shimasu' },
    ],
  },
];
