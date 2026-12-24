/** Redes sociales de Ikigai. Los enlaces abren en una pestaña nueva. */
export const REDES = [
  { id: 'tiktok', nombre: 'TikTok', url: 'https://www.tiktok.com/@ikigai.travel.japan' },
  { id: 'instagram', nombre: 'Instagram', url: 'https://www.instagram.com/ikigai.travel.japan/' },
  { id: 'facebook', nombre: 'Facebook', url: 'https://www.facebook.com/ikigai.travel.japan' },
  {
    id: 'comunidad',
    nombre: 'Comunidad de Facebook',
    url: 'https://www.facebook.com/groups/702675962530514/?ref=share&mibextid=NSMWBT',
  },
] as const;

export type IdRed = (typeof REDES)[number]['id'];
