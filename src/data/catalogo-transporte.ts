/**
 * Catálogo maestro de líneas y estaciones de Tokio, Osaka, Kioto, Nagoya e Hiroshima.
 * Generado desde los archivos CATALOGO_MAESTRO_LINEAS_Y_ESTACIONES_*.xlsx.
 * Las claves se conservan tal como vienen en el catálogo. Una clave puede repetirse
 * entre líneas, por eso cada línea tiene su propio id y las estaciones se referencian por posición.
 */

export type CiudadCatalogo = 'tokio' | 'osaka' | 'kioto' | 'nagoya' | 'hiroshima';
export type GrupoLinea = 'metro' | 'tren-jr' | 'tren-privado' | 'ferry';

export interface EstacionCatalogo {
  clave: string;
  nombre: string;
}

export interface LineaCatalogo {
  /** Identificador único: ciudad y posición en el catálogo. */
  id: string;
  ciudad: CiudadCatalogo;
  /** Categoría original del catálogo (Metro, Tren JR, Shinkansen…). */
  categoria: string;
  grupo: GrupoLinea;
  operadora: string;
  /** Clave oficial de la línea (G, M, JY…). */
  clave: string;
  nombre: string;
  /** Color oficial de la línea, tomado del Excel. */
  color: string;
  colorNombre: string;
  estaciones: EstacionCatalogo[];
}

export const CATALOGO_TRANSPORTE: Record<CiudadCatalogo, LineaCatalogo[]> = {
  tokio: [
    {
      id: "tokio-0", ciudad: "tokio", categoria: "Metro", grupo: "metro",
      operadora: "Tokyo Metro", clave: "G", nombre: "Ginza",
      color: "#FF9500", colorNombre: "Naranja",
      estaciones: [{ clave: "G-01", nombre: "Shibuya" }, { clave: "G-02", nombre: "Omotesando" }, { clave: "G-03", nombre: "Gaiemmae" }, { clave: "G-04", nombre: "Aoyama-itchome" }, { clave: "G-05", nombre: "Akasaka-mitsuke" }, { clave: "G-06", nombre: "Tameike-sanno" }, { clave: "G-07", nombre: "Toranomon" }, { clave: "G-08", nombre: "Shimbashi" }, { clave: "G-09", nombre: "Ginza" }, { clave: "G-10", nombre: "Kyobashi" }, { clave: "G-11", nombre: "Nihombashi" }, { clave: "G-12", nombre: "Mitsukoshimae" }, { clave: "G-13", nombre: "Kanda" }, { clave: "G-14", nombre: "Suehirocho" }, { clave: "G-15", nombre: "Ueno-hirokoji" }, { clave: "G-16", nombre: "Ueno" }, { clave: "G-17", nombre: "Inaricho" }, { clave: "G-18", nombre: "Tawaramachi" }, { clave: "G-19", nombre: "Asakusa" }],
    },
    {
      id: "tokio-1", ciudad: "tokio", categoria: "Metro", grupo: "metro",
      operadora: "Tokyo Metro", clave: "M", nombre: "Marunouchi",
      color: "#F62E36", colorNombre: "Rojo",
      estaciones: [{ clave: "M-01", nombre: "Ogikubo" }, { clave: "M-02", nombre: "Minami-asagaya" }, { clave: "M-03", nombre: "Shin-koenji" }, { clave: "M-04", nombre: "Higashi-koenji" }, { clave: "M-05", nombre: "Shin-nakano" }, { clave: "M-06", nombre: "Nakano-sakaue" }, { clave: "M-07", nombre: "Nishi-shinjuku" }, { clave: "M-08", nombre: "Shinjuku" }, { clave: "M-09", nombre: "Shinjuku-sanchome" }, { clave: "M-10", nombre: "Shinjuku-gyoemmae" }, { clave: "M-11", nombre: "Yotsuya-sanchome" }, { clave: "M-12", nombre: "Yotsuya" }, { clave: "M-13", nombre: "Akasaka-mitsuke" }, { clave: "M-14", nombre: "Kokkai-gijidomae" }, { clave: "M-15", nombre: "Kasumigaseki" }, { clave: "M-16", nombre: "Ginza" }, { clave: "M-17", nombre: "Tokyo" }, { clave: "M-18", nombre: "Otemachi" }, { clave: "M-19", nombre: "Awajicho" }, { clave: "M-20", nombre: "Ochanomizu" }, { clave: "M-21", nombre: "Hongo-sanchome" }, { clave: "M-22", nombre: "Korakuen" }, { clave: "M-23", nombre: "Myogadani" }, { clave: "M-24", nombre: "Shin-otsuka" }, { clave: "M-25", nombre: "Ikebukuro" }, { clave: "Mb-03", nombre: "Honancho (Ramal)" }, { clave: "Mb-04", nombre: "Nakano-fujimicho (Ramal)" }, { clave: "Mb-05", nombre: "Nakano-shimbashi (Ramal)" }],
    },
    {
      id: "tokio-2", ciudad: "tokio", categoria: "Metro", grupo: "metro",
      operadora: "Tokyo Metro", clave: "H", nombre: "Hibiya",
      color: "#B5B5AC", colorNombre: "Plata / Gris",
      estaciones: [{ clave: "H-01", nombre: "Naka-meguro" }, { clave: "H-02", nombre: "Ebisu" }, { clave: "H-03", nombre: "Hiro-o" }, { clave: "H-04", nombre: "Roppongi" }, { clave: "H-05", nombre: "Kamiyacho" }, { clave: "H-06", nombre: "Toranomon Hills" }, { clave: "H-07", nombre: "Kasumigaseki" }, { clave: "H-08", nombre: "Hibiya" }, { clave: "H-09", nombre: "Ginza" }, { clave: "H-10", nombre: "Higashi-ginza" }, { clave: "H-11", nombre: "Tsukiji" }, { clave: "H-12", nombre: "Hatchobori" }, { clave: "H-13", nombre: "Kayabacho" }, { clave: "H-14", nombre: "Ningyocho" }, { clave: "H-15", nombre: "Kodemmacho" }, { clave: "H-16", nombre: "Akihabara" }, { clave: "H-17", nombre: "Naka-okachimachi" }, { clave: "H-18", nombre: "Ueno" }, { clave: "H-19", nombre: "Iriya" }, { clave: "H-20", nombre: "Minowa" }, { clave: "H-21", nombre: "Minami-senju" }, { clave: "H-22", nombre: "Kita-senju" }],
    },
    {
      id: "tokio-3", ciudad: "tokio", categoria: "Metro", grupo: "metro",
      operadora: "Tokyo Metro", clave: "T", nombre: "Tozai",
      color: "#009BBF", colorNombre: "Azul Cielo",
      estaciones: [{ clave: "T-01", nombre: "Nakano" }, { clave: "T-02", nombre: "Ochiai" }, { clave: "T-03", nombre: "Takadanobaba" }, { clave: "T-04", nombre: "Waseda" }, { clave: "T-05", nombre: "Kagurazaka" }, { clave: "T-06", nombre: "Iidabashi" }, { clave: "T-07", nombre: "Kudanshita" }, { clave: "T-08", nombre: "Takebashi" }, { clave: "T-09", nombre: "Otemachi" }, { clave: "T-10", nombre: "Nihombashi" }, { clave: "T-11", nombre: "Kayabacho" }, { clave: "T-12", nombre: "Monzen-nakacho" }, { clave: "T-13", nombre: "Kiba" }, { clave: "T-14", nombre: "Toyocho" }, { clave: "T-15", nombre: "Minami-sunamachi" }, { clave: "T-16", nombre: "Nishi-kasai" }, { clave: "T-17", nombre: "Kasai" }, { clave: "T-18", nombre: "Urayasu" }, { clave: "T-19", nombre: "Minami-gyotoku" }, { clave: "T-20", nombre: "Gyotoku" }, { clave: "T-21", nombre: "Myoden" }, { clave: "T-22", nombre: "Baraki-nakayama" }, { clave: "T-23", nombre: "Nishi-funabashi" }],
    },
    {
      id: "tokio-4", ciudad: "tokio", categoria: "Metro", grupo: "metro",
      operadora: "Tokyo Metro", clave: "C", nombre: "Chiyoda",
      color: "#00BB85", colorNombre: "Verde",
      estaciones: [{ clave: "C-01", nombre: "Yoyogi-uehara" }, { clave: "C-02", nombre: "Yoyogi-koen" }, { clave: "C-03", nombre: "Meiji-jingumae (Harajuku)" }, { clave: "C-04", nombre: "Omotesando" }, { clave: "C-05", nombre: "Nogizaka" }, { clave: "C-06", nombre: "Akasaka" }, { clave: "C-07", nombre: "Kokkai-gijidomae" }, { clave: "C-08", nombre: "Kasumigaseki" }, { clave: "C-09", nombre: "Hibiya" }, { clave: "C-10", nombre: "Nijubashimae (Marunouchi)" }, { clave: "C-11", nombre: "Otemachi" }, { clave: "C-12", nombre: "Shin-ochanomizu" }, { clave: "C-13", nombre: "Yushima" }, { clave: "C-14", nombre: "Nezu" }, { clave: "C-15", nombre: "Sendagi" }, { clave: "C-16", nombre: "Nishi-nippori" }, { clave: "C-17", nombre: "Machiya" }, { clave: "C-18", nombre: "Kita-senju" }, { clave: "C-19", nombre: "Ayase" }, { clave: "C-20", nombre: "Kita-ayase" }],
    },
    {
      id: "tokio-5", ciudad: "tokio", categoria: "Metro", grupo: "metro",
      operadora: "Tokyo Metro", clave: "Y", nombre: "Yurakucho",
      color: "#C1A470", colorNombre: "Oro / Mostaza",
      estaciones: [{ clave: "Y-01", nombre: "Wakoshi" }, { clave: "Y-02", nombre: "Chikatetsu-narimasu" }, { clave: "Y-03", nombre: "Chikatetsu-akatsuka" }, { clave: "Y-04", nombre: "Heiwadai" }, { clave: "Y-05", nombre: "Hikawadai" }, { clave: "Y-06", nombre: "Kotake-mukaihara" }, { clave: "Y-07", nombre: "Senkawa" }, { clave: "Y-08", nombre: "Kanamecho" }, { clave: "Y-09", nombre: "Ikebukuro" }, { clave: "Y-10", nombre: "Higashi-ikebukuro" }, { clave: "Y-11", nombre: "Gokokuji" }, { clave: "Y-12", nombre: "Edogawabashi" }, { clave: "Y-13", nombre: "Iidabashi" }, { clave: "Y-14", nombre: "Ichigaya" }, { clave: "Y-15", nombre: "Kojimachi" }, { clave: "Y-16", nombre: "Nagatacho" }, { clave: "Y-17", nombre: "Sakuradamon" }, { clave: "Y-18", nombre: "Yurakucho" }, { clave: "Y-19", nombre: "Ginza-itchome" }, { clave: "Y-20", nombre: "Shintomicho" }, { clave: "Y-21", nombre: "Tsukishima" }, { clave: "Y-22", nombre: "Toyosu" }, { clave: "Y-23", nombre: "Tatsumi" }, { clave: "Y-24", nombre: "Shin-kiba" }],
    },
    {
      id: "tokio-6", ciudad: "tokio", categoria: "Metro", grupo: "metro",
      operadora: "Tokyo Metro", clave: "Z", nombre: "Hanzomon",
      color: "#8F76D6", colorNombre: "Púrpura",
      estaciones: [{ clave: "Z-01", nombre: "Shibuya" }, { clave: "Z-02", nombre: "Omotesando" }, { clave: "Z-03", nombre: "Aoyama-itchome" }, { clave: "Z-04", nombre: "Nagatacho" }, { clave: "Z-05", nombre: "Hanzomon" }, { clave: "Z-06", nombre: "Kudanshita" }, { clave: "Z-07", nombre: "Jimbocho" }, { clave: "Z-08", nombre: "Otemachi" }, { clave: "Z-09", nombre: "Mitsukoshimae" }, { clave: "Z-10", nombre: "Suitengumae" }, { clave: "Z-11", nombre: "Kiyosumi-shirakawa" }, { clave: "Z-12", nombre: "Sumiyoshi" }, { clave: "Z-13", nombre: "Kinshicho" }, { clave: "Z-14", nombre: "Oshiage (Skytree)" }],
    },
    {
      id: "tokio-7", ciudad: "tokio", categoria: "Metro", grupo: "metro",
      operadora: "Tokyo Metro", clave: "N", nombre: "Namboku",
      color: "#00AC9B", colorNombre: "Verde Esmeralda",
      estaciones: [{ clave: "N-01", nombre: "Meguro" }, { clave: "N-02", nombre: "Shirokanedai" }, { clave: "N-03", nombre: "Shirokane-takanawa" }, { clave: "N-04", nombre: "Azabu-juban" }, { clave: "N-05", nombre: "Roppongi-itchome" }, { clave: "N-06", nombre: "Tameike-sanno" }, { clave: "N-07", nombre: "Nagatacho" }, { clave: "N-08", nombre: "Yotsuya" }, { clave: "N-09", nombre: "Ichigaya" }, { clave: "N-10", nombre: "Iidabashi" }, { clave: "N-11", nombre: "Korakuen" }, { clave: "N-12", nombre: "Todaimae" }, { clave: "N-13", nombre: "Hon-komagome" }, { clave: "N-14", nombre: "Komagome" }, { clave: "N-15", nombre: "Nishigahara" }, { clave: "N-16", nombre: "Oji" }, { clave: "N-17", nombre: "Oji-kamiya" }, { clave: "N-18", nombre: "Shimo" }, { clave: "N-19", nombre: "Akabane-iwabuchi" }],
    },
    {
      id: "tokio-8", ciudad: "tokio", categoria: "Metro", grupo: "metro",
      operadora: "Tokyo Metro", clave: "F", nombre: "Fukutoshin",
      color: "#9C5E31", colorNombre: "Marrón",
      estaciones: [{ clave: "F-01", nombre: "Wakoshi" }, { clave: "F-02", nombre: "Chikatetsu-narimasu" }, { clave: "F-03", nombre: "Chikatetsu-akatsuka" }, { clave: "F-04", nombre: "Heiwadai" }, { clave: "F-05", nombre: "Hikawadai" }, { clave: "F-06", nombre: "Kotake-mukaihara" }, { clave: "F-07", nombre: "Senkawa" }, { clave: "F-08", nombre: "Kanamecho" }, { clave: "F-09", nombre: "Ikebukuro" }, { clave: "F-10", nombre: "Zoshigaya" }, { clave: "F-11", nombre: "Nishi-waseda" }, { clave: "F-12", nombre: "Higashi-shinjuku" }, { clave: "F-13", nombre: "Shinjuku-sanchome" }, { clave: "F-14", nombre: "Kitasando" }, { clave: "F-15", nombre: "Meiji-jingumae (Harajuku)" }, { clave: "F-16", nombre: "Shibuya" }],
    },
    {
      id: "tokio-9", ciudad: "tokio", categoria: "Metro", grupo: "metro",
      operadora: "Toei Subway", clave: "A", nombre: "Asakusa",
      color: "#E85298", colorNombre: "Rosa",
      estaciones: [{ clave: "A-01", nombre: "Nishi-magome" }, { clave: "A-02", nombre: "Magome" }, { clave: "A-03", nombre: "Nakanobu" }, { clave: "A-04", nombre: "Togoshi" }, { clave: "A-05", nombre: "Gotanda" }, { clave: "A-06", nombre: "Takanawadai" }, { clave: "A-07", nombre: "Sengakuji" }, { clave: "A-08", nombre: "Mita" }, { clave: "A-09", nombre: "Daimon" }, { clave: "A-10", nombre: "Shimbashi" }, { clave: "A-11", nombre: "Higashi-ginza" }, { clave: "A-12", nombre: "Takaracho" }, { clave: "A-13", nombre: "Nihombashi" }, { clave: "A-14", nombre: "Ningyocho" }, { clave: "A-15", nombre: "Higashi-nihombashi" }, { clave: "A-16", nombre: "Asakusabashi" }, { clave: "A-17", nombre: "Kuramae" }, { clave: "A-18", nombre: "Asakusa" }, { clave: "A-19", nombre: "Honjo-azumabashi" }, { clave: "A-20", nombre: "Oshiage (Skytree)" }],
    },
    {
      id: "tokio-10", ciudad: "tokio", categoria: "Metro", grupo: "metro",
      operadora: "Toei Subway", clave: "I", nombre: "Mita",
      color: "#0079C2", colorNombre: "Azul",
      estaciones: [{ clave: "I-01", nombre: "Meguro" }, { clave: "I-02", nombre: "Shirokanedai" }, { clave: "I-03", nombre: "Shirokane-takanawa" }, { clave: "I-04", nombre: "Mita" }, { clave: "I-05", nombre: "Shibakoen" }, { clave: "I-06", nombre: "Onarimon" }, { clave: "I-07", nombre: "Uchisaiwaicho" }, { clave: "I-08", nombre: "Hibiya" }, { clave: "I-09", nombre: "Otemachi" }, { clave: "I-10", nombre: "Jimbocho" }, { clave: "I-11", nombre: "Suidobashi" }, { clave: "I-12", nombre: "Kasuga" }, { clave: "I-13", nombre: "Hakusan" }, { clave: "I-14", nombre: "Sengoku" }, { clave: "I-15", nombre: "Sugamo" }, { clave: "I-16", nombre: "Nishi-sugamo" }, { clave: "I-17", nombre: "Shin-itabashi" }, { clave: "I-18", nombre: "Itabashi-kuyakushomae" }, { clave: "I-19", nombre: "Itabashi-honcho" }, { clave: "I-20", nombre: "Motohasunuma" }, { clave: "I-21", nombre: "Shimura-sakaue" }, { clave: "I-22", nombre: "Shimura-sanchome" }, { clave: "I-23", nombre: "Hasune" }, { clave: "I-24", nombre: "Nishidai" }, { clave: "I-25", nombre: "Takashimadaira" }, { clave: "I-26", nombre: "Shin-takashimadaira" }, { clave: "I-27", nombre: "Nishi-takashimadaira" }],
    },
    {
      id: "tokio-11", ciudad: "tokio", categoria: "Metro", grupo: "metro",
      operadora: "Toei Subway", clave: "S", nombre: "Shinjuku",
      color: "#6CBB5A", colorNombre: "Verde Hoja",
      estaciones: [{ clave: "S-01", nombre: "Shinjuku" }, { clave: "S-02", nombre: "Shinjuku-sanchome" }, { clave: "S-03", nombre: "Akebonobashi" }, { clave: "S-04", nombre: "Ichigaya" }, { clave: "S-05", nombre: "Kudanshita" }, { clave: "S-06", nombre: "Jimbocho" }, { clave: "S-07", nombre: "Ogawamachi" }, { clave: "S-08", nombre: "Iwamotocho" }, { clave: "S-09", nombre: "Bakuro-yokoyama" }, { clave: "S-10", nombre: "Hamacho" }, { clave: "S-11", nombre: "Morishita" }, { clave: "S-12", nombre: "Kikukawa" }, { clave: "S-13", nombre: "Sumiyoshi" }, { clave: "S-14", nombre: "Nishi-ojima" }, { clave: "S-15", nombre: "Ojima" }, { clave: "S-16", nombre: "Higashi-ojima" }, { clave: "S-17", nombre: "Funabori" }, { clave: "S-18", nombre: "Ichinoe" }, { clave: "S-19", nombre: "Mizue" }, { clave: "S-20", nombre: "Shinozaki" }, { clave: "S-21", nombre: "Motoyawata" }],
    },
    {
      id: "tokio-12", ciudad: "tokio", categoria: "Metro", grupo: "metro",
      operadora: "Toei Subway", clave: "E", nombre: "Oedo",
      color: "#B6007A", colorNombre: "Magenta",
      estaciones: [{ clave: "E-01", nombre: "Shinjuku-nishiguchi" }, { clave: "E-02", nombre: "Higashi-shinjuku" }, { clave: "E-03", nombre: "Wakamatsu-kawada" }, { clave: "E-04", nombre: "Ushigome-yanagicho" }, { clave: "E-05", nombre: "Ushigome-kagurazaka" }, { clave: "E-06", nombre: "Iidabashi" }, { clave: "E-07", nombre: "Kasuga" }, { clave: "E-08", nombre: "Hongo-sanchome" }, { clave: "E-09", nombre: "Ueno-okachimachi" }, { clave: "E-10", nombre: "Shin-okachimachi" }, { clave: "E-11", nombre: "Kuramae" }, { clave: "E-12", nombre: "Ryogoku" }, { clave: "E-13", nombre: "Morishita" }, { clave: "E-14", nombre: "Kiyosumi-shirakawa" }, { clave: "E-15", nombre: "Monzen-nakacho" }, { clave: "E-16", nombre: "Tsukishima" }, { clave: "E-17", nombre: "Kachidoki" }, { clave: "E-18", nombre: "Tsukijishijo" }, { clave: "E-19", nombre: "Shiodome" }, { clave: "E-20", nombre: "Daimon" }, { clave: "E-21", nombre: "Akabanebashi" }, { clave: "E-22", nombre: "Azabu-juban" }, { clave: "E-23", nombre: "Roppongi" }, { clave: "E-24", nombre: "Aoyama-itchome" }, { clave: "E-25", nombre: "Kokuritsu-kyogijo" }, { clave: "E-26", nombre: "Yoyogi" }, { clave: "E-27", nombre: "Shinjuku" }, { clave: "E-28", nombre: "Tochomae" }, { clave: "E-29", nombre: "Nishi-shinjuku-gochome" }, { clave: "E-30", nombre: "Nakano-sakaue" }, { clave: "E-31", nombre: "Higashi-nakano" }, { clave: "E-32", nombre: "Nakai" }, { clave: "E-33", nombre: "Ochiai-minami-nagasaki" }, { clave: "E-34", nombre: "Shin-egota" }, { clave: "E-35", nombre: "Nerima" }, { clave: "E-36", nombre: "Toshimaen" }, { clave: "E-37", nombre: "Nerima-kasugacho" }, { clave: "E-38", nombre: "Hikarigaoka" }],
    },
    {
      id: "tokio-13", ciudad: "tokio", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR East", clave: "JY", nombre: "Yamanote",
      color: "#9ACD32", colorNombre: "Verde Lima",
      estaciones: [{ clave: "JY-01", nombre: "Tokyo" }, { clave: "JY-02", nombre: "Kanda" }, { clave: "JY-03", nombre: "Akihabara" }, { clave: "JY-04", nombre: "Okachimachi" }, { clave: "JY-05", nombre: "Ueno" }, { clave: "JY-06", nombre: "Uguisudani" }, { clave: "JY-07", nombre: "Nippori" }, { clave: "JY-08", nombre: "Nishi-nippori" }, { clave: "JY-09", nombre: "Tabata" }, { clave: "JY-10", nombre: "Komagome" }, { clave: "JY-11", nombre: "Sugamo" }, { clave: "JY-12", nombre: "Otsuka" }, { clave: "JY-13", nombre: "Ikebukuro" }, { clave: "JY-14", nombre: "Mejiro" }, { clave: "JY-15", nombre: "Takadanobaba" }, { clave: "JY-16", nombre: "Shin-okubo" }, { clave: "JY-17", nombre: "Shinjuku" }, { clave: "JY-18", nombre: "Yoyogi" }, { clave: "JY-19", nombre: "Harajuku" }, { clave: "JY-20", nombre: "Shibuya" }, { clave: "JY-21", nombre: "Ebisu" }, { clave: "JY-22", nombre: "Meguro" }, { clave: "JY-23", nombre: "Gotanda" }, { clave: "JY-24", nombre: "Osaki" }, { clave: "JY-25", nombre: "Shinagawa" }, { clave: "JY-26", nombre: "Takanawa Gateway" }, { clave: "JY-27", nombre: "Tamachi" }, { clave: "JY-28", nombre: "Hamamatsucho" }, { clave: "JY-29", nombre: "Shimbashi" }, { clave: "JY-30", nombre: "Yurakucho" }],
    },
    {
      id: "tokio-14", ciudad: "tokio", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR East", clave: "JB", nombre: "Chuo-Sobu (Local)",
      color: "#FFD400", colorNombre: "Amarillo",
      estaciones: [{ clave: "JB-01", nombre: "Mitaka" }, { clave: "JB-02", nombre: "Kichijoji" }, { clave: "JB-03", nombre: "Nishi-ogikubo" }, { clave: "JB-04", nombre: "Ogikubo" }, { clave: "JB-05", nombre: "Asagaya" }, { clave: "JB-06", nombre: "Koenji" }, { clave: "JB-07", nombre: "Nakano" }, { clave: "JB-08", nombre: "Higashi-nakano" }, { clave: "JB-09", nombre: "Okubo" }, { clave: "JB-10", nombre: "Shinjuku" }, { clave: "JB-11", nombre: "Yoyogi" }, { clave: "JB-12", nombre: "Sendagaya" }, { clave: "JB-13", nombre: "Shinanomachi" }, { clave: "JB-14", nombre: "Yotsuya" }, { clave: "JB-15", nombre: "Ichigaya" }, { clave: "JB-16", nombre: "Iidabashi" }, { clave: "JB-17", nombre: "Suidobashi" }, { clave: "JB-18", nombre: "Ochanomizu" }, { clave: "JB-19", nombre: "Akihabara" }, { clave: "JB-20", nombre: "Asakusabashi" }, { clave: "JB-21", nombre: "Ryogoku" }, { clave: "JB-22", nombre: "Kinshicho" }, { clave: "JB-23", nombre: "Kameido" }, { clave: "JB-24", nombre: "Hirai" }, { clave: "JB-25", nombre: "Shin-koiwa" }, { clave: "JB-26", nombre: "Koiwa" }],
    },
    {
      id: "tokio-15", ciudad: "tokio", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR East", clave: "JC", nombre: "Chuo (Rápido)",
      color: "#F15A22", colorNombre: "Naranja",
      estaciones: [{ clave: "JC-01", nombre: "Tokyo" }, { clave: "JC-02", nombre: "Kanda" }, { clave: "JC-03", nombre: "Ochanomizu" }, { clave: "JC-04", nombre: "Yotsuya" }, { clave: "JC-05", nombre: "Shinjuku" }, { clave: "JC-06", nombre: "Nakano" }, { clave: "JC-07", nombre: "Koenji" }, { clave: "JC-08", nombre: "Asagaya" }, { clave: "JC-09", nombre: "Ogikubo" }, { clave: "JC-10", nombre: "Nishi-ogikubo" }, { clave: "JC-11", nombre: "Kichijoji" }, { clave: "JC-12", nombre: "Mitaka" }, { clave: "JC-16", nombre: "Kokubunji" }, { clave: "JC-19", nombre: "Tachikawa" }, { clave: "JC-22", nombre: "Hachioji" }, { clave: "JC-24", nombre: "Takao" }],
    },
    {
      id: "tokio-16", ciudad: "tokio", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR East", clave: "JK", nombre: "Keihin-Tohoku",
      color: "#00B2E5", colorNombre: "Azul Cielo",
      estaciones: [{ clave: "JK-19", nombre: "Kamata" }, { clave: "JK-20", nombre: "Omori" }, { clave: "JK-21", nombre: "Oimachi" }, { clave: "JK-22", nombre: "Shinagawa" }, { clave: "JK-23", nombre: "Takanawa Gateway" }, { clave: "JK-24", nombre: "Tamachi" }, { clave: "JK-25", nombre: "Hamamatsucho" }, { clave: "JK-26", nombre: "Shimbashi" }, { clave: "JK-27", nombre: "Yurakucho" }, { clave: "JK-28", nombre: "Tokyo" }, { clave: "JK-29", nombre: "Kanda" }, { clave: "JK-30", nombre: "Akihabara" }, { clave: "JK-31", nombre: "Okachimachi" }, { clave: "JK-32", nombre: "Ueno" }, { clave: "JK-33", nombre: "Uguisudani" }, { clave: "JK-34", nombre: "Nippori" }, { clave: "JK-35", nombre: "Nishi-nippori" }, { clave: "JK-36", nombre: "Tabata" }, { clave: "JK-37", nombre: "Kami-nakazato" }, { clave: "JK-38", nombre: "Oji" }, { clave: "JK-39", nombre: "Higashi-jujo" }, { clave: "JK-40", nombre: "Akabane" }, { clave: "JK-47", nombre: "Omiya" }],
    },
    {
      id: "tokio-17", ciudad: "tokio", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR East", clave: "JO", nombre: "Yokosuka / Sobu (Rápido)",
      color: "#0070B9", colorNombre: "Azul Marino",
      estaciones: [{ clave: "JO-17", nombre: "Shinagawa" }, { clave: "JO-18", nombre: "Shimbashi" }, { clave: "JO-19", nombre: "Tokyo" }, { clave: "JO-20", nombre: "Shin-nihombashi" }, { clave: "JO-21", nombre: "Bakurocho" }, { clave: "JO-22", nombre: "Kinshicho" }, { clave: "JO-23", nombre: "Shin-koiwa" }, { clave: "JO-24", nombre: "Ichikawa" }, { clave: "JO-28", nombre: "Chiba" }, { clave: "JO-37", nombre: "Narita Airport" }],
    },
    {
      id: "tokio-18", ciudad: "tokio", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR East", clave: "JS", nombre: "Shonan-Shinjuku",
      color: "#E21F26", colorNombre: "Rojo",
      estaciones: [{ clave: "JS-17", nombre: "Shin-kawasaki" }, { clave: "JS-18", nombre: "Nishi-oi" }, { clave: "JS-19", nombre: "Osaki" }, { clave: "JS-20", nombre: "Ebisu" }, { clave: "JS-21", nombre: "Shibuya" }, { clave: "JS-22", nombre: "Shinjuku" }, { clave: "JS-23", nombre: "Ikebukuro" }, { clave: "JS-24", nombre: "Akabane" }],
    },
    {
      id: "tokio-19", ciudad: "tokio", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR East", clave: "JA", nombre: "Saikyo / Kawagoe",
      color: "#00AC9A", colorNombre: "Verde Oscuro",
      estaciones: [{ clave: "JA-08", nombre: "Osaki" }, { clave: "JA-09", nombre: "Ebisu" }, { clave: "JA-10", nombre: "Shibuya" }, { clave: "JA-11", nombre: "Shinjuku" }, { clave: "JA-12", nombre: "Ikebukuro" }, { clave: "JA-13", nombre: "Itabashi" }, { clave: "JA-14", nombre: "Jujo" }, { clave: "JA-15", nombre: "Akabane" }, { clave: "JA-16", nombre: "Kita-akabane" }, { clave: "JA-17", nombre: "Ukima-funado" }, { clave: "JA-26", nombre: "Omiya" }],
    },
    {
      id: "tokio-20", ciudad: "tokio", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR East", clave: "JE", nombre: "Keiyo",
      color: "#C9242F", colorNombre: "Rojo Vino",
      estaciones: [{ clave: "JE-01", nombre: "Tokyo" }, { clave: "JE-02", nombre: "Hatchobori" }, { clave: "JE-03", nombre: "Etchujima" }, { clave: "JE-04", nombre: "Shiomi" }, { clave: "JE-05", nombre: "Shin-kiba" }, { clave: "JE-06", nombre: "Kasairinkai-koen" }, { clave: "JE-07", nombre: "Maihama (Disney Resort)" }, { clave: "JE-08", nombre: "Shin-urayasu" }, { clave: "JE-14", nombre: "Kaihinmakuhari" }, { clave: "JE-17", nombre: "Soga" }],
    },
    {
      id: "tokio-21", ciudad: "tokio", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR East", clave: "JT", nombre: "Tokaido",
      color: "#F68B1E", colorNombre: "Naranja",
      estaciones: [{ clave: "JT-01", nombre: "Tokyo" }, { clave: "JT-02", nombre: "Shimbashi" }, { clave: "JT-03", nombre: "Shinagawa" }, { clave: "JT-04", nombre: "Kawasaki" }, { clave: "JT-05", nombre: "Yokohama" }, { clave: "JT-16", nombre: "Odawara" }],
    },
    {
      id: "tokio-22", ciudad: "tokio", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR East", clave: "JU", nombre: "Utsunomiya / Takasaki / Ueno-Tokyo",
      color: "#F68B1E", colorNombre: "Naranja",
      estaciones: [{ clave: "JU-01", nombre: "Tokyo" }, { clave: "JU-02", nombre: "Ueno" }, { clave: "JU-03", nombre: "Oku" }, { clave: "JU-04", nombre: "Akabane" }, { clave: "JU-05", nombre: "Urawa" }, { clave: "JU-06", nombre: "Saitama-shintoshin" }, { clave: "JU-07", nombre: "Omiya" }],
    },
    {
      id: "tokio-23", ciudad: "tokio", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR East", clave: "JJ", nombre: "Joban (Rápido)",
      color: "#00B261", colorNombre: "Verde Esmeralda",
      estaciones: [{ clave: "JJ-01", nombre: "Ueno" }, { clave: "JJ-02", nombre: "Nippori" }, { clave: "JJ-03", nombre: "Mikawashima" }, { clave: "JJ-04", nombre: "Minami-senju" }, { clave: "JJ-05", nombre: "Kita-senju" }, { clave: "JJ-06", nombre: "Matsudo" }, { clave: "JJ-07", nombre: "Kashiwa" }],
    },
    {
      id: "tokio-24", ciudad: "tokio", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR East", clave: "JL", nombre: "Joban (Local)",
      color: "#808285", colorNombre: "Gris",
      estaciones: [{ clave: "JL-19", nombre: "Ayase" }, { clave: "JL-20", nombre: "Kameari" }, { clave: "JL-21", nombre: "Kanamachi" }, { clave: "JL-22", nombre: "Matsudo" }, { clave: "JL-28", nombre: "Kashiwa" }, { clave: "JL-32", nombre: "Toride" }],
    },
    {
      id: "tokio-25", ciudad: "tokio", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Keisei", clave: "KS", nombre: "Keisei (Main / Skyliner)",
      color: "#005BAC", colorNombre: "Azul",
      estaciones: [{ clave: "KS-01", nombre: "Keisei-Ueno" }, { clave: "KS-02", nombre: "Nippori" }, { clave: "KS-09", nombre: "Aoto" }, { clave: "KS-10", nombre: "Keisei-Takasago" }, { clave: "KS-41", nombre: "Airport Terminal 2-3 (Narita)" }, { clave: "KS-42", nombre: "Narita Airport Terminal 1" }],
    },
    {
      id: "tokio-26", ciudad: "tokio", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Keikyu", clave: "KK", nombre: "Keikyu (Main / Airport)",
      color: "#E8342E", colorNombre: "Rojo / Azul",
      estaciones: [{ clave: "KK-01", nombre: "Shinagawa" }, { clave: "KK-04", nombre: "Keikyu-Kamata" }, { clave: "KK-16", nombre: "Haneda Airport Terminal 3" }, { clave: "KK-17", nombre: "Haneda Airport Terminal 1-2" }, { clave: "KK-37", nombre: "Yokohama" }],
    },
    {
      id: "tokio-27", ciudad: "tokio", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Tokyo Monorail", clave: "MO", nombre: "Tokyo Monorail",
      color: "#0099CC", colorNombre: "Azul",
      estaciones: [{ clave: "MO-01", nombre: "Monorail Hamamatsucho" }, { clave: "MO-02", nombre: "Tennozu Isle" }, { clave: "MO-08", nombre: "Haneda Airport Terminal 3" }, { clave: "MO-10", nombre: "Haneda Airport Terminal 1" }, { clave: "MO-11", nombre: "Haneda Airport Terminal 2" }],
    },
    {
      id: "tokio-28", ciudad: "tokio", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Yurikamome", clave: "U", nombre: "Yurikamome",
      color: "#00B2E5", colorNombre: "Azul Claro",
      estaciones: [{ clave: "U-01", nombre: "Shimbashi" }, { clave: "U-02", nombre: "Shiodome" }, { clave: "U-03", nombre: "Takeshiba" }, { clave: "U-04", nombre: "Hinode" }, { clave: "U-05", nombre: "Shibaura-futo" }, { clave: "U-06", nombre: "Odaiba-kaihinkoen" }, { clave: "U-07", nombre: "Daiba" }, { clave: "U-08", nombre: "Tokyo International Cruise Terminal" }, { clave: "U-09", nombre: "Telecom Center" }, { clave: "U-10", nombre: "Aomi" }, { clave: "U-11", nombre: "Tokyo Big Sight" }, { clave: "U-12", nombre: "Ariake" }, { clave: "U-13", nombre: "Ariake-tennis-no-mori" }, { clave: "U-14", nombre: "Shijo-mae (Toyosu Market)" }, { clave: "U-15", nombre: "Shin-toyosu" }, { clave: "U-16", nombre: "Toyosu" }],
    },
    {
      id: "tokio-29", ciudad: "tokio", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "TWR", clave: "R", nombre: "Rinkai Line",
      color: "#00418E", colorNombre: "Azul Marino",
      estaciones: [{ clave: "R-01", nombre: "Shin-kiba" }, { clave: "R-02", nombre: "Shinonome" }, { clave: "R-03", nombre: "Kokusai-tenjijo" }, { clave: "R-04", nombre: "Tokyo Teleport" }, { clave: "R-05", nombre: "Tennozu Isle" }, { clave: "R-06", nombre: "Shinagawa Seaside" }, { clave: "R-07", nombre: "Oimachi" }, { clave: "R-08", nombre: "Osaki" }],
    },
    {
      id: "tokio-30", ciudad: "tokio", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Odakyu", clave: "OH", nombre: "Odakyu (Odawara Line)",
      color: "#2288CC", colorNombre: "Azul",
      estaciones: [{ clave: "OH-01", nombre: "Shinjuku" }, { clave: "OH-05", nombre: "Yoyogi-uehara" }, { clave: "OH-07", nombre: "Shimokitazawa" }, { clave: "OH-11", nombre: "Seijogakuen-mae" }, { clave: "OH-18", nombre: "Noborito" }, { clave: "OH-23", nombre: "Machida" }, { clave: "OH-47", nombre: "Odawara (Hakone)" }],
    },
    {
      id: "tokio-31", ciudad: "tokio", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Keio", clave: "KO", nombre: "Keio (Main Line)",
      color: "#DD0077", colorNombre: "Magenta",
      estaciones: [{ clave: "KO-01", nombre: "Shinjuku" }, { clave: "KO-04", nombre: "Meidaimae" }, { clave: "KO-06", nombre: "Chitose-karasuyama" }, { clave: "KO-18", nombre: "Chofu" }, { clave: "KO-34", nombre: "Kitano" }, { clave: "KO-53", nombre: "Takaosanguchi (Monte Takao)" }],
    },
    {
      id: "tokio-32", ciudad: "tokio", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Keio", clave: "IN", nombre: "Keio (Inokashira Line)",
      color: "#1D2088", colorNombre: "Azul Índigo",
      estaciones: [{ clave: "IN-01", nombre: "Shibuya" }, { clave: "IN-05", nombre: "Shimokitazawa" }, { clave: "IN-08", nombre: "Meidaimae" }, { clave: "IN-16", nombre: "Inokashira-koen" }, { clave: "IN-17", nombre: "Kichijoji" }],
    },
    {
      id: "tokio-33", ciudad: "tokio", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Tokyu", clave: "TY", nombre: "Tokyu (Toyoko Line)",
      color: "#DA0442", colorNombre: "Rojo",
      estaciones: [{ clave: "TY-01", nombre: "Shibuya" }, { clave: "TY-02", nombre: "Daikanyama" }, { clave: "TY-03", nombre: "Naka-meguro" }, { clave: "TY-07", nombre: "Jiyugaoka" }, { clave: "TY-09", nombre: "Den-en-chofu" }, { clave: "TY-11", nombre: "Musashi-kosugi" }, { clave: "TY-21", nombre: "Yokohama" }],
    },
    {
      id: "tokio-34", ciudad: "tokio", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Tokyu", clave: "DT", nombre: "Tokyu (Den-en-toshi Line)",
      color: "#20A288", colorNombre: "Verde",
      estaciones: [{ clave: "DT-01", nombre: "Shibuya" }, { clave: "DT-02", nombre: "Ikejiri-ohashi" }, { clave: "DT-03", nombre: "Sangenjaya" }, { clave: "DT-07", nombre: "Futako-tamagawa" }, { clave: "DT-10", nombre: "Mizonokuchi" }],
    },
    {
      id: "tokio-35", ciudad: "tokio", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Tokyu", clave: "MG", nombre: "Tokyu (Meguro Line)",
      color: "#009CD2", colorNombre: "Azul",
      estaciones: [{ clave: "MG-01", nombre: "Meguro" }, { clave: "MG-04", nombre: "Musashi-koyama" }, { clave: "MG-06", nombre: "Ookayama" }, { clave: "MG-08", nombre: "Den-en-chofu" }, { clave: "MG-11", nombre: "Musashi-kosugi" }],
    },
    {
      id: "tokio-36", ciudad: "tokio", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Tokyu", clave: "OM", nombre: "Tokyu (Oimachi Line)",
      color: "#F18C43", colorNombre: "Naranja",
      estaciones: [{ clave: "OM-01", nombre: "Oimachi" }, { clave: "OM-06", nombre: "Hatanodai" }, { clave: "OM-08", nombre: "Ookayama" }, { clave: "OM-10", nombre: "Jiyugaoka" }, { clave: "OM-15", nombre: "Futako-tamagawa" }],
    },
    {
      id: "tokio-37", ciudad: "tokio", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Tobu", clave: "TJ", nombre: "Tobu (Tojo Line)",
      color: "#004098", colorNombre: "Azul",
      estaciones: [{ clave: "TJ-01", nombre: "Ikebukuro" }, { clave: "TJ-10", nombre: "Narimasu" }, { clave: "TJ-11", nombre: "Wakoshi" }, { clave: "TJ-21", nombre: "Kawagoe" }, { clave: "TJ-22", nombre: "Kawagoeshi" }],
    },
    {
      id: "tokio-38", ciudad: "tokio", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Tobu", clave: "TS", nombre: "Tobu (Skytree Line)",
      color: "#0F6DB8", colorNombre: "Azul",
      estaciones: [{ clave: "TS-01", nombre: "Asakusa" }, { clave: "TS-02", nombre: "Tokyo Skytree" }, { clave: "TS-03", nombre: "Oshiage" }, { clave: "TS-04", nombre: "Hikifune" }, { clave: "TS-09", nombre: "Kita-senju" }],
    },
    {
      id: "tokio-39", ciudad: "tokio", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Seibu", clave: "SI", nombre: "Seibu (Ikebukuro Line)",
      color: "#EE7800", colorNombre: "Naranja",
      estaciones: [{ clave: "SI-01", nombre: "Ikebukuro" }, { clave: "SI-06", nombre: "Nerima" }, { clave: "SI-10", nombre: "Shakujii-koen" }, { clave: "SI-17", nombre: "Tokorozawa" }, { clave: "SI-36", nombre: "Seibu-Chichibu" }],
    },
    {
      id: "tokio-40", ciudad: "tokio", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Seibu", clave: "SS", nombre: "Seibu (Shinjuku Line)",
      color: "#00A7E1", colorNombre: "Azul",
      estaciones: [{ clave: "SS-01", nombre: "Seibu-Shinjuku" }, { clave: "SS-02", nombre: "Takadanobaba" }, { clave: "SS-08", nombre: "Saginomiya" }, { clave: "SS-22", nombre: "Tokorozawa" }, { clave: "SS-29", nombre: "Hon-Kawagoe" }],
    },
    {
      id: "tokio-41", ciudad: "tokio", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Toei", clave: "NT", nombre: "Nippori-Toneri Liner",
      color: "#FF69B4", colorNombre: "Rosa",
      estaciones: [{ clave: "NT-01", nombre: "Nippori" }, { clave: "NT-02", nombre: "Nishi-nippori" }, { clave: "NT-06", nombre: "Ogi-ohashi" }, { clave: "NT-13", nombre: "Minumadai-shinsuikoen" }],
    },
    {
      id: "tokio-42", ciudad: "tokio", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Toei", clave: "SA", nombre: "Tokyo Sakura Tram (Toden Arakawa)",
      color: "#F47BB0", colorNombre: "Rosa",
      estaciones: [{ clave: "SA-01", nombre: "Minowabashi" }, { clave: "SA-10", nombre: "Machiya-ekimae" }, { clave: "SA-16", nombre: "Oji-ekimae" }, { clave: "SA-23", nombre: "Otsuka-ekimae" }, { clave: "SA-30", nombre: "Waseda" }],
    },
    {
      id: "tokio-43", ciudad: "tokio", categoria: "Shinkansen", grupo: "tren-jr",
      operadora: "JR Central", clave: "Tokaido", nombre: "Tokaido Shinkansen",
      color: "#003399", colorNombre: "Azul",
      estaciones: [{ clave: "TK-01", nombre: "Tokyo" }, { clave: "TK-02", nombre: "Shinagawa" }, { clave: "TK-03", nombre: "Shin-Yokohama" }, { clave: "TK-04", nombre: "Odawara" }, { clave: "TK-09", nombre: "Shizuoka" }, { clave: "TK-13", nombre: "Nagoya" }, { clave: "TK-16", nombre: "Kyoto" }, { clave: "TK-17", nombre: "Shin-Osaka" }],
    },
    {
      id: "tokio-44", ciudad: "tokio", categoria: "Shinkansen", grupo: "tren-jr",
      operadora: "JR East", clave: "Tohoku", nombre: "Tohoku Shinkansen",
      color: "#008000", colorNombre: "Verde",
      estaciones: [{ clave: "TH-01", nombre: "Tokyo" }, { clave: "TH-02", nombre: "Ueno" }, { clave: "TH-03", nombre: "Omiya" }, { clave: "TH-08", nombre: "Utsunomiya" }, { clave: "TH-12", nombre: "Fukushima" }, { clave: "TH-14", nombre: "Sendai" }, { clave: "TH-19", nombre: "Morioka" }, { clave: "TH-23", nombre: "Shin-Aomori" }],
    },
    {
      id: "tokio-45", ciudad: "tokio", categoria: "Shinkansen", grupo: "tren-jr",
      operadora: "JR East", clave: "Joetsu", nombre: "Joetsu Shinkansen",
      color: "#E85298", colorNombre: "Verde / Franja Roja",
      estaciones: [{ clave: "JE-01", nombre: "Tokyo" }, { clave: "JE-02", nombre: "Ueno" }, { clave: "JE-03", nombre: "Omiya" }, { clave: "JE-06", nombre: "Takasaki" }, { clave: "JE-08", nombre: "Echigo-Yuzawa" }, { clave: "JE-08b", nombre: "Gala Yuzawa (Invierno)" }, { clave: "JE-12", nombre: "Niigata" }],
    },
    {
      id: "tokio-46", ciudad: "tokio", categoria: "Shinkansen", grupo: "tren-jr",
      operadora: "JR East", clave: "Hokuriku", nombre: "Hokuriku Shinkansen",
      color: "#0070B9", colorNombre: "Azul / Dorado",
      estaciones: [{ clave: "HK-01", nombre: "Tokyo" }, { clave: "HK-02", nombre: "Ueno" }, { clave: "HK-03", nombre: "Omiya" }, { clave: "HK-06", nombre: "Takasaki" }, { clave: "HK-08", nombre: "Karuizawa" }, { clave: "HK-11", nombre: "Nagano" }, { clave: "HK-14", nombre: "Toyama" }, { clave: "HK-16", nombre: "Kanazawa" }, { clave: "HK-22", nombre: "Tsuruga" }],
    },
    {
      id: "tokio-47", ciudad: "tokio", categoria: "Shinkansen", grupo: "tren-jr",
      operadora: "JR East", clave: "Yamagata", nombre: "Yamagata Shinkansen (Mini)",
      color: "#F15A22", colorNombre: "Naranja / Gris",
      estaciones: [{ clave: "YM-01", nombre: "Tokyo" }, { clave: "YM-02", nombre: "Ueno" }, { clave: "YM-03", nombre: "Omiya" }, { clave: "YM-05", nombre: "Fukushima" }, { clave: "YM-08", nombre: "Yamagata" }, { clave: "YM-13", nombre: "Shinjo" }],
    },
    {
      id: "tokio-48", ciudad: "tokio", categoria: "Shinkansen", grupo: "tren-jr",
      operadora: "JR East", clave: "Akita", nombre: "Akita Shinkansen (Mini)",
      color: "#C41E3A", colorNombre: "Rojo Carmesí",
      estaciones: [{ clave: "AK-01", nombre: "Tokyo" }, { clave: "AK-02", nombre: "Ueno" }, { clave: "AK-03", nombre: "Omiya" }, { clave: "AK-04", nombre: "Sendai" }, { clave: "AK-05", nombre: "Morioka" }, { clave: "AK-08", nombre: "Kakunodate" }, { clave: "AK-10", nombre: "Akita" }],
    },
  ],
  osaka: [
    {
      id: "osaka-0", ciudad: "osaka", categoria: "Metro", grupo: "metro",
      operadora: "Osaka Metro", clave: "M", nombre: "Midosuji",
      color: "#E5171F", colorNombre: "Rojo",
      estaciones: [{ clave: "M-11", nombre: "Esaka" }, { clave: "M-12", nombre: "Higashi-Mikuni" }, { clave: "M-13", nombre: "Shin-Osaka" }, { clave: "M-14", nombre: "Nishinakajima-Minamigata" }, { clave: "M-15", nombre: "Nakatsu" }, { clave: "M-16", nombre: "Umeda" }, { clave: "M-17", nombre: "Yodoyabashi" }, { clave: "M-18", nombre: "Hommachi" }, { clave: "M-19", nombre: "Shinsaibashi" }, { clave: "M-20", nombre: "Namba" }, { clave: "M-21", nombre: "Daikokucho" }, { clave: "M-22", nombre: "Dobutsuen-mae" }, { clave: "M-23", nombre: "Tennoji" }, { clave: "M-24", nombre: "Showacho" }, { clave: "M-25", nombre: "Nishitanabe" }, { clave: "M-26", nombre: "Nagai" }, { clave: "M-27", nombre: "Abiko" }, { clave: "M-28", nombre: "Kitahanada" }, { clave: "M-29", nombre: "Shinkanaoka" }, { clave: "M-30", nombre: "Nakamozu" }],
    },
    {
      id: "osaka-1", ciudad: "osaka", categoria: "Metro", grupo: "metro",
      operadora: "Osaka Metro", clave: "T", nombre: "Tanimachi",
      color: "#522886", colorNombre: "Púrpura",
      estaciones: [{ clave: "T-11", nombre: "Dainichi" }, { clave: "T-12", nombre: "Moriguchi" }, { clave: "T-13", nombre: "Taishibashi-Imaichi" }, { clave: "T-14", nombre: "Sembayashi-Omiya" }, { clave: "T-15", nombre: "Sekime-Takadono" }, { clave: "T-16", nombre: "Noe-Uchindai" }, { clave: "T-17", nombre: "Miyakojima" }, { clave: "T-18", nombre: "Tenjimbashisuji 6-chome" }, { clave: "T-19", nombre: "Nakazakicho" }, { clave: "T-20", nombre: "Higashi-Umeda" }, { clave: "T-21", nombre: "Minami-morimachi" }, { clave: "T-22", nombre: "Tenmabashi" }, { clave: "T-23", nombre: "Tanimachi 4-chome" }, { clave: "T-24", nombre: "Tanimachi 6-chome" }, { clave: "T-25", nombre: "Tanimachi 9-chome" }, { clave: "T-26", nombre: "Shitennoji-mae Yuhigaoka" }, { clave: "T-27", nombre: "Tennoji" }, { clave: "T-28", nombre: "Abeno" }, { clave: "T-29", nombre: "Fuminosato" }, { clave: "T-30", nombre: "Tanabe" }, { clave: "T-31", nombre: "Komagawa-Nakano" }, { clave: "T-32", nombre: "Hirano" }, { clave: "T-33", nombre: "Kire-Uriwari" }, { clave: "T-34", nombre: "Deto" }, { clave: "T-35", nombre: "Nagahara" }, { clave: "T-36", nombre: "Yaominami" }],
    },
    {
      id: "osaka-2", ciudad: "osaka", categoria: "Metro", grupo: "metro",
      operadora: "Osaka Metro", clave: "Y", nombre: "Yotsubashi",
      color: "#0078BA", colorNombre: "Azul",
      estaciones: [{ clave: "Y-11", nombre: "Nishi-Umeda" }, { clave: "Y-12", nombre: "Higobashi" }, { clave: "Y-13", nombre: "Hommachi" }, { clave: "Y-14", nombre: "Yotsubashi" }, { clave: "Y-15", nombre: "Namba" }, { clave: "Y-16", nombre: "Daikokucho" }, { clave: "Y-17", nombre: "Hanazonocho" }, { clave: "Y-18", nombre: "Kishinosato" }, { clave: "Y-19", nombre: "Tamade" }, { clave: "Y-20", nombre: "Kitakagaya" }, { clave: "Y-21", nombre: "Suminoekoen" }],
    },
    {
      id: "osaka-3", ciudad: "osaka", categoria: "Metro", grupo: "metro",
      operadora: "Osaka Metro", clave: "C", nombre: "Chuo",
      color: "#019A66", colorNombre: "Verde",
      estaciones: [{ clave: "C-09", nombre: "Yumeshima (Expo 2025)" }, { clave: "C-10", nombre: "Cosmo Square" }, { clave: "C-11", nombre: "Osakako (Kaiyukan)" }, { clave: "C-12", nombre: "Asashiobashi" }, { clave: "C-13", nombre: "Bentencho" }, { clave: "C-14", nombre: "Kujo" }, { clave: "C-15", nombre: "Awaza" }, { clave: "C-16", nombre: "Hommachi" }, { clave: "C-17", nombre: "Sakaisuji-Hommachi" }, { clave: "C-18", nombre: "Tanimachi 4-chome" }, { clave: "C-19", nombre: "Morinomiya" }, { clave: "C-20", nombre: "Midoribashi" }, { clave: "C-21", nombre: "Fukaebashi" }, { clave: "C-22", nombre: "Takaida" }, { clave: "C-23", nombre: "Nagata" }],
    },
    {
      id: "osaka-4", ciudad: "osaka", categoria: "Metro", grupo: "metro",
      operadora: "Osaka Metro", clave: "S", nombre: "Sennichimae",
      color: "#E44D93", colorNombre: "Rosa",
      estaciones: [{ clave: "S-11", nombre: "Nodahanshin" }, { clave: "S-12", nombre: "Tamagawa" }, { clave: "S-13", nombre: "Awaza" }, { clave: "S-14", nombre: "Nishi-Nagahori" }, { clave: "S-15", nombre: "Sakuragawa" }, { clave: "S-16", nombre: "Namba" }, { clave: "S-17", nombre: "Nipponbashi" }, { clave: "S-18", nombre: "Tanimachi 9-chome" }, { clave: "S-19", nombre: "Tsuruhashi" }, { clave: "S-20", nombre: "Imazato" }, { clave: "S-21", nombre: "Shin-Fukae" }, { clave: "S-22", nombre: "Shoji" }, { clave: "S-23", nombre: "Kita-Tatsumi" }, { clave: "S-24", nombre: "Minami-Tatsumi" }],
    },
    {
      id: "osaka-5", ciudad: "osaka", categoria: "Metro", grupo: "metro",
      operadora: "Osaka Metro", clave: "K", nombre: "Sakaisuji",
      color: "#814721", colorNombre: "Marrón",
      estaciones: [{ clave: "K-11", nombre: "Tenjimbashisuji 6-chome" }, { clave: "K-12", nombre: "Ogimachi" }, { clave: "K-13", nombre: "Minami-morimachi" }, { clave: "K-14", nombre: "Kitahama" }, { clave: "K-15", nombre: "Sakaisuji-Hommachi" }, { clave: "K-16", nombre: "Nagahoribashi" }, { clave: "K-17", nombre: "Nipponbashi" }, { clave: "K-18", nombre: "Ebisucho" }, { clave: "K-19", nombre: "Dobutsuen-mae" }, { clave: "K-20", nombre: "Tengachaya" }],
    },
    {
      id: "osaka-6", ciudad: "osaka", categoria: "Metro", grupo: "metro",
      operadora: "Osaka Metro", clave: "N", nombre: "Nagahori Tsurumi-ryokuchi",
      color: "#A9CC51", colorNombre: "Verde Lima",
      estaciones: [{ clave: "N-11", nombre: "Taisho" }, { clave: "N-12", nombre: "Dome-mae Chiyozaki" }, { clave: "N-13", nombre: "Nishi-Nagahori" }, { clave: "N-14", nombre: "Nishiohashi" }, { clave: "N-15", nombre: "Shinsaibashi" }, { clave: "N-16", nombre: "Nagahoribashi" }, { clave: "N-17", nombre: "Matsuyamachi" }, { clave: "N-18", nombre: "Tanimachi 6-chome" }, { clave: "N-19", nombre: "Tamatsukuri" }, { clave: "N-20", nombre: "Morinomiya" }, { clave: "N-21", nombre: "Osaka Business Park" }, { clave: "N-22", nombre: "Kyobashi" }, { clave: "N-23", nombre: "Gamo 4-chome" }, { clave: "N-24", nombre: "Imafuku-Tsurumi" }, { clave: "N-25", nombre: "Yokozutsumi" }, { clave: "N-26", nombre: "Tsurumi-ryokuchi" }, { clave: "N-27", nombre: "Kadoma-minami" }],
    },
    {
      id: "osaka-7", ciudad: "osaka", categoria: "Metro", grupo: "metro",
      operadora: "Osaka Metro", clave: "I", nombre: "Imazatosuji",
      color: "#EE7B1A", colorNombre: "Naranja",
      estaciones: [{ clave: "I-11", nombre: "Itakano" }, { clave: "I-12", nombre: "Zuiko 4-chome" }, { clave: "I-13", nombre: "Daido-Toyosato" }, { clave: "I-14", nombre: "Taishibashi-Imaichi" }, { clave: "I-15", nombre: "Shimizu" }, { clave: "I-16", nombre: "Shimmori-Furuichi" }, { clave: "I-17", nombre: "Sekime-Seiiku" }, { clave: "I-18", nombre: "Gamo 4-chome" }, { clave: "I-19", nombre: "Shigino" }, { clave: "I-20", nombre: "Midoribashi" }, { clave: "I-21", nombre: "Imazato" }],
    },
    {
      id: "osaka-8", ciudad: "osaka", categoria: "Metro", grupo: "metro",
      operadora: "Osaka Metro", clave: "P", nombre: "Nanko Port Town (New Tram)",
      color: "#00A0DE", colorNombre: "Azul Cielo",
      estaciones: [{ clave: "P-09", nombre: "Cosmo Square" }, { clave: "P-10", nombre: "Trade Center-mae" }, { clave: "P-11", nombre: "Nakafuto" }, { clave: "P-12", nombre: "Port Town-nishi" }, { clave: "P-13", nombre: "Port Town-higashi" }, { clave: "P-14", nombre: "Ferry Terminal" }, { clave: "P-15", nombre: "Nanko-higashi" }, { clave: "P-16", nombre: "Nankoguchi" }, { clave: "P-17", nombre: "Hirabayashi" }, { clave: "P-18", nombre: "Suminoekoen" }],
    },
    {
      id: "osaka-9", ciudad: "osaka", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR West", clave: "O", nombre: "Osaka Loop Line",
      color: "#E60012", colorNombre: "Rojo",
      estaciones: [{ clave: "JR-O01", nombre: "Tennoji" }, { clave: "JR-O02", nombre: "Teradacho" }, { clave: "JR-O03", nombre: "Momodani" }, { clave: "JR-O04", nombre: "Tsuruhashi" }, { clave: "JR-O05", nombre: "Tamatsukuri" }, { clave: "JR-O06", nombre: "Morinomiya (Castillo)" }, { clave: "JR-O07", nombre: "Osakajokoen" }, { clave: "JR-O08", nombre: "Kyobashi" }, { clave: "JR-O09", nombre: "Sakuranomiya" }, { clave: "JR-O10", nombre: "Temma" }, { clave: "JR-O11", nombre: "Osaka" }, { clave: "JR-O12", nombre: "Fukushima" }, { clave: "JR-O13", nombre: "Noda" }, { clave: "JR-O14", nombre: "Nishikujo" }, { clave: "JR-O15", nombre: "Bentencho" }, { clave: "JR-O16", nombre: "Taisho" }, { clave: "JR-O17", nombre: "Ashiharabashi" }, { clave: "JR-O18", nombre: "Imamiya" }, { clave: "JR-O19", nombre: "Shin-Imamiya" }],
    },
    {
      id: "osaka-10", ciudad: "osaka", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR West", clave: "P", nombre: "JR Yumesaki (Sakurajima)",
      color: "#003F87", colorNombre: "Azul Marino",
      estaciones: [{ clave: "JR-P14", nombre: "Nishikujo" }, { clave: "JR-P15", nombre: "Ajikawaguchi" }, { clave: "JR-P16", nombre: "Universal City (USJ)" }, { clave: "JR-P17", nombre: "Sakurajima" }],
    },
    {
      id: "osaka-11", ciudad: "osaka", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR West", clave: "S", nombre: "Kansai Airport Line",
      color: "#0072BC", colorNombre: "Azul",
      estaciones: [{ clave: "JR-S45", nombre: "Hineno" }, { clave: "JR-S46", nombre: "Rinku Town" }, { clave: "JR-S47", nombre: "Kansai Airport (KIX)" }],
    },
    {
      id: "osaka-12", ciudad: "osaka", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR West", clave: "R", nombre: "Hanwa Line",
      color: "#F15A22", colorNombre: "Naranja",
      estaciones: [{ clave: "JR-R20", nombre: "Tennoji" }, { clave: "JR-R21", nombre: "Bishoen" }, { clave: "JR-R22", nombre: "Minami-Tanabe" }, { clave: "JR-R28", nombre: "Sakai-shi" }, { clave: "JR-R37", nombre: "Izumi-Fuchu" }, { clave: "JR-R45", nombre: "Hineno" }, { clave: "JR-R54", nombre: "Wakayama" }],
    },
    {
      id: "osaka-13", ciudad: "osaka", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR West", clave: "Q", nombre: "Yamatoji Line",
      color: "#009944", colorNombre: "Verde",
      estaciones: [{ clave: "JR-Q17", nombre: "JR Namba" }, { clave: "JR-Q18", nombre: "Imamiya" }, { clave: "JR-Q19", nombre: "Shin-Imamiya" }, { clave: "JR-Q20", nombre: "Tennoji" }, { clave: "JR-Q28", nombre: "Kyuhoji" }, { clave: "JR-Q31", nombre: "Oji" }, { clave: "JR-Q36", nombre: "Nara" }],
    },
    {
      id: "osaka-14", ciudad: "osaka", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR West", clave: "A", nombre: "JR Kyoto / Kobe Line",
      color: "#0072BC", colorNombre: "Azul",
      estaciones: [{ clave: "JR-A31", nombre: "Kyoto" }, { clave: "JR-A38", nombre: "Takatsuki" }, { clave: "JR-A46", nombre: "Shin-Osaka" }, { clave: "JR-A47", nombre: "Osaka" }, { clave: "JR-A49", nombre: "Amagasaki" }, { clave: "JR-A61", nombre: "Sannomiya (Kobe)" }],
    },
    {
      id: "osaka-15", ciudad: "osaka", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR West", clave: "G", nombre: "JR Takarazuka Line",
      color: "#FFCC00", colorNombre: "Amarillo",
      estaciones: [{ clave: "JR-G47", nombre: "Osaka" }, { clave: "JR-G49", nombre: "Amagasaki" }, { clave: "JR-G52", nombre: "Itami" }, { clave: "JR-G56", nombre: "Takarazuka" }],
    },
    {
      id: "osaka-16", ciudad: "osaka", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR West", clave: "H", nombre: "JR Tozai / Gakkentoshi",
      color: "#E85298", colorNombre: "Rosa",
      estaciones: [{ clave: "JR-H49", nombre: "Amagasaki" }, { clave: "JR-H44", nombre: "Kitashinchi" }, { clave: "JR-H43", nombre: "Osaka-Temmangu" }, { clave: "JR-H41", nombre: "Kyobashi" }, { clave: "JR-H37", nombre: "Hanaten" }, { clave: "JR-H31", nombre: "Shijonawate" }],
    },
    {
      id: "osaka-17", ciudad: "osaka", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR West", clave: "F", nombre: "Osaka Higashi Line",
      color: "#4B7B9C", colorNombre: "Azul Grisáceo",
      estaciones: [{ clave: "JR-F01", nombre: "Osaka" }, { clave: "JR-F02", nombre: "Shin-Osaka" }, { clave: "JR-F08", nombre: "Hanaten" }, { clave: "JR-F15", nombre: "Kyuhoji" }],
    },
    {
      id: "osaka-18", ciudad: "osaka", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Nankai", clave: "NK", nombre: "Nankai (Main / Airport)",
      color: "#005BAC", colorNombre: "Azul / Naranja",
      estaciones: [{ clave: "NK-01", nombre: "Namba" }, { clave: "NK-03", nombre: "Shin-Imamiya" }, { clave: "NK-05", nombre: "Tengachaya" }, { clave: "NK-11", nombre: "Sakai" }, { clave: "NK-30", nombre: "Izumisano" }, { clave: "NK-31", nombre: "Rinku Town" }, { clave: "NK-32", nombre: "Kansai Airport (Rapi:t)" }],
    },
    {
      id: "osaka-19", ciudad: "osaka", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Hankyu", clave: "HK", nombre: "Hankyu (Kyoto / Kobe / Takarazuka)",
      color: "#660000", colorNombre: "Vino / Burdeos",
      estaciones: [{ clave: "HK-01", nombre: "Osaka-Umeda" }, { clave: "HK-03", nombre: "Juso" }, { clave: "HK-16", nombre: "Kobe-Sannomiya" }, { clave: "HK-56", nombre: "Takarazuka" }, { clave: "HK-86", nombre: "Kyoto-Kawaramachi" }],
    },
    {
      id: "osaka-20", ciudad: "osaka", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Hanshin", clave: "HS", nombre: "Hanshin (Main / Namba)",
      color: "#004098", colorNombre: "Azul / Naranja",
      estaciones: [{ clave: "HS-01", nombre: "Osaka-Umeda" }, { clave: "HS-09", nombre: "Amagasaki" }, { clave: "HS-14", nombre: "Koshien" }, { clave: "HS-32", nombre: "Kobe-Sannomiya" }, { clave: "HS-41", nombre: "Osaka-Namba" }],
    },
    {
      id: "osaka-21", ciudad: "osaka", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Kintetsu", clave: "A", nombre: "Kintetsu (Nara / Osaka)",
      color: "#CC0000", colorNombre: "Rojo",
      estaciones: [{ clave: "A-01", nombre: "Osaka-Namba" }, { clave: "A-02", nombre: "Kintetsu-Nippombashi" }, { clave: "A-03", nombre: "Osaka-Uehommachi" }, { clave: "A-04", nombre: "Tsuruhashi" }, { clave: "A-17", nombre: "Ikoma" }, { clave: "A-28", nombre: "Kintetsu-Nara" }],
    },
    {
      id: "osaka-22", ciudad: "osaka", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Kintetsu", clave: "F", nombre: "Kintetsu (Minami-Osaka)",
      color: "#008000", colorNombre: "Verde",
      estaciones: [{ clave: "F-01", nombre: "Osaka-Abenobashi (Tennoji)" }, { clave: "F-15", nombre: "Furuichi" }, { clave: "F-28", nombre: "Kashiharajingu-mae" }],
    },
    {
      id: "osaka-23", ciudad: "osaka", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Keihan", clave: "KH", nombre: "Keihan (Main Line)",
      color: "#006633", colorNombre: "Verde Oscuro",
      estaciones: [{ clave: "KH-01", nombre: "Yodoyabashi" }, { clave: "KH-02", nombre: "Kitahama" }, { clave: "KH-03", nombre: "Temmabashi" }, { clave: "KH-04", nombre: "Kyobashi" }, { clave: "KH-21", nombre: "Hirakatashi" }, { clave: "KH-39", nombre: "Gion-Shijo" }, { clave: "KH-40", nombre: "Sanjo" }],
    },
    {
      id: "osaka-24", ciudad: "osaka", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Osaka Monorail", clave: "OS", nombre: "Osaka Monorail",
      color: "#0079C2", colorNombre: "Azul",
      estaciones: [{ clave: "11", nombre: "Osaka Airport (Itami)" }, { clave: "15", nombre: "Senri-Chuo" }, { clave: "17", nombre: "Bampaku-kinen-koen (Expo '70)" }, { clave: "24", nombre: "Kadoma-shi" }],
    },
    {
      id: "osaka-25", ciudad: "osaka", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Hankai", clave: "HN", nombre: "Hankai Tramway",
      color: "#2E7D32", colorNombre: "Verde / Rojo",
      estaciones: [{ clave: "HN-01", nombre: "Tennoji-ekimae" }, { clave: "HN-51", nombre: "Ebisucho" }, { clave: "HN-10", nombre: "Sumiyoshi" }, { clave: "HN-11", nombre: "Sumiyoshi-toriimae (Taisha)" }, { clave: "HN-26", nombre: "Hamadera-ekimae" }],
    },
    {
      id: "osaka-26", ciudad: "osaka", categoria: "Shinkansen", grupo: "tren-jr",
      operadora: "JR Central", clave: "Tokaido", nombre: "Tokaido Shinkansen",
      color: "#003399", colorNombre: "Azul",
      estaciones: [{ clave: "TK-17", nombre: "Shin-Osaka" }, { clave: "TK-16", nombre: "Kyoto" }, { clave: "TK-13", nombre: "Nagoya" }, { clave: "TK-02", nombre: "Shinagawa" }, { clave: "TK-01", nombre: "Tokyo" }],
    },
    {
      id: "osaka-27", ciudad: "osaka", categoria: "Shinkansen", grupo: "tren-jr",
      operadora: "JR West", clave: "Sanyo", nombre: "Sanyo Shinkansen",
      color: "#005BAC", colorNombre: "Azul",
      estaciones: [{ clave: "SY-01", nombre: "Shin-Osaka" }, { clave: "SY-02", nombre: "Shin-Kobe" }, { clave: "SY-05", nombre: "Himeji" }, { clave: "SY-07", nombre: "Okayama" }, { clave: "SY-10", nombre: "Hiroshima" }, { clave: "SY-15", nombre: "Kokura" }, { clave: "SY-16", nombre: "Hakata (Fukuoka)" }],
    },
  ],
  kioto: [
    {
      id: "kioto-0", ciudad: "kioto", categoria: "Metro", grupo: "metro",
      operadora: "Kyoto Municipal Subway", clave: "K", nombre: "Karasuma Line",
      color: "#009944", colorNombre: "Verde",
      estaciones: [{ clave: "K01", nombre: "Kokusaikaikan" }, { clave: "K02", nombre: "Matsugasaki" }, { clave: "K03", nombre: "Kitayama" }, { clave: "K04", nombre: "Kitaoji" }, { clave: "K05", nombre: "Kuramaguchi" }, { clave: "K06", nombre: "Imadegawa" }, { clave: "K07", nombre: "Marutamachi" }, { clave: "K08", nombre: "Karasuma Oike" }, { clave: "K09", nombre: "Shijo" }, { clave: "K10", nombre: "Gojo" }, { clave: "K11", nombre: "Kyoto" }, { clave: "K12", nombre: "Kujo" }, { clave: "K13", nombre: "Jujo" }, { clave: "K14", nombre: "Kuinabashi" }, { clave: "K15", nombre: "Takeda" }],
    },
    {
      id: "kioto-1", ciudad: "kioto", categoria: "Metro", grupo: "metro",
      operadora: "Kyoto Municipal Subway", clave: "T", nombre: "Tozai Line",
      color: "#E8523A", colorNombre: "Bermellón / Naranja",
      estaciones: [{ clave: "T01", nombre: "Rokujizo" }, { clave: "T02", nombre: "Ishida" }, { clave: "T03", nombre: "Daigo" }, { clave: "T04", nombre: "Ono" }, { clave: "T05", nombre: "Nagitsuji" }, { clave: "T06", nombre: "Higashino" }, { clave: "T07", nombre: "Yamashina" }, { clave: "T08", nombre: "Misasagi" }, { clave: "T09", nombre: "Keage" }, { clave: "T10", nombre: "Higashiyama" }, { clave: "T11", nombre: "Sanjo Keihan" }, { clave: "T12", nombre: "Kyoto Shiyakusho-mae" }, { clave: "T13", nombre: "Karasuma Oike" }, { clave: "T14", nombre: "Nijojo-mae" }, { clave: "T15", nombre: "Nijo" }, { clave: "T16", nombre: "Nishioji Oike" }, { clave: "T17", nombre: "Uzumasa Tenjingawa" }],
    },
    {
      id: "kioto-2", ciudad: "kioto", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR West", clave: "A", nombre: "JR Kyoto Line",
      color: "#0072BC", colorNombre: "Azul",
      estaciones: [{ clave: "JR-A31", nombre: "Kyoto" }, { clave: "JR-A32", nombre: "Nishi-oji" }, { clave: "JR-A33", nombre: "Katsuragawa" }, { clave: "JR-A35", nombre: "Nagaokakyo" }, { clave: "JR-A38", nombre: "Takatsuki" }, { clave: "JR-A46", nombre: "Shin-Osaka" }, { clave: "JR-A47", nombre: "Osaka" }],
    },
    {
      id: "kioto-3", ciudad: "kioto", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR West", clave: "D", nombre: "Nara Line",
      color: "#A46B39", colorNombre: "Marrón",
      estaciones: [{ clave: "JR-D01", nombre: "Kyoto" }, { clave: "JR-D02", nombre: "Tofukuji" }, { clave: "JR-D03", nombre: "Inari (Fushimi Inari)" }, { clave: "JR-D04", nombre: "JR Fujinomori" }, { clave: "JR-D05", nombre: "Momoyama" }, { clave: "JR-D06", nombre: "Rokujizo" }, { clave: "JR-D09", nombre: "Uji" }, { clave: "JR-D21", nombre: "Nara" }],
    },
    {
      id: "kioto-4", ciudad: "kioto", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR West", clave: "E", nombre: "Sagano (San-in) Line",
      color: "#8F76D6", colorNombre: "Púrpura",
      estaciones: [{ clave: "JR-E01", nombre: "Kyoto" }, { clave: "JR-E02", nombre: "Umekoji-Kyotonishi" }, { clave: "JR-E03", nombre: "Tambaguchi" }, { clave: "JR-E04", nombre: "Nijo" }, { clave: "JR-E05", nombre: "Emmachi" }, { clave: "JR-E06", nombre: "Hanazono" }, { clave: "JR-E07", nombre: "Uzumasa" }, { clave: "JR-E08", nombre: "Saga-Arashiyama" }, { clave: "JR-E09", nombre: "Hozukyo" }, { clave: "JR-E10", nombre: "Umahori" }, { clave: "JR-E11", nombre: "Kameoka" }],
    },
    {
      id: "kioto-5", ciudad: "kioto", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR West", clave: "B", nombre: "Kosei Line",
      color: "#00A0DE", colorNombre: "Azul Cielo",
      estaciones: [{ clave: "JR-B31", nombre: "Kyoto" }, { clave: "JR-B30", nombre: "Yamashina" }, { clave: "JR-B29", nombre: "Otsu-kyo" }, { clave: "JR-B24", nombre: "Ogoto-onsen" }, { clave: "JR-B20", nombre: "Katata" }, { clave: "JR-B11", nombre: "Omi-Imazu" }],
    },
    {
      id: "kioto-6", ciudad: "kioto", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR West", clave: "A", nombre: "Biwako Line",
      color: "#0072BC", colorNombre: "Azul",
      estaciones: [{ clave: "JR-A31", nombre: "Kyoto" }, { clave: "JR-A30", nombre: "Yamashina" }, { clave: "JR-A29", nombre: "Otsu" }, { clave: "JR-A24", nombre: "Kusatsu" }, { clave: "JR-A12", nombre: "Maibara" }],
    },
    {
      id: "kioto-7", ciudad: "kioto", categoria: "Privada / Tranvía", grupo: "tren-privado",
      operadora: "Keihan", clave: "KH", nombre: "Keihan (Main / Oto Line)",
      color: "#006633", colorNombre: "Verde Oscuro",
      estaciones: [{ clave: "KH-32", nombre: "Tambabashi" }, { clave: "KH-33", nombre: "Fushimi-Momoyama" }, { clave: "KH-34", nombre: "Fushimi-Inari" }, { clave: "KH-36", nombre: "Tofukuji" }, { clave: "KH-37", nombre: "Shichijo" }, { clave: "KH-38", nombre: "Kiyomizu-Gojo" }, { clave: "KH-39", nombre: "Gion-Shijo" }, { clave: "KH-40", nombre: "Sanjo" }, { clave: "KH-41", nombre: "Jingu-Marutamachi" }, { clave: "KH-42", nombre: "Demachiyanagi" }],
    },
    {
      id: "kioto-8", ciudad: "kioto", categoria: "Privada / Tranvía", grupo: "tren-privado",
      operadora: "Hankyu", clave: "HK", nombre: "Hankyu (Kyoto Main Line)",
      color: "#660000", colorNombre: "Vino / Burdeos",
      estaciones: [{ clave: "HK-86", nombre: "Kyoto-Kawaramachi" }, { clave: "HK-85", nombre: "Karasuma" }, { clave: "HK-84", nombre: "Omiya" }, { clave: "HK-83", nombre: "Saiin" }, { clave: "HK-82", nombre: "Nishikyogoku" }, { clave: "HK-81", nombre: "Katsura" }, { clave: "HK-01", nombre: "Osaka-Umeda" }],
    },
    {
      id: "kioto-9", ciudad: "kioto", categoria: "Privada / Tranvía", grupo: "tren-privado",
      operadora: "Hankyu", clave: "HK", nombre: "Hankyu (Arashiyama Line)",
      color: "#660000", colorNombre: "Vino / Burdeos",
      estaciones: [{ clave: "HK-81", nombre: "Katsura" }, { clave: "HK-96", nombre: "Kami-Katsura" }, { clave: "HK-97", nombre: "Matsuo-taisha" }, { clave: "HK-98", nombre: "Arashiyama" }],
    },
    {
      id: "kioto-10", ciudad: "kioto", categoria: "Privada / Tranvía", grupo: "tren-privado",
      operadora: "Kintetsu", clave: "B", nombre: "Kintetsu (Kyoto Line)",
      color: "#EE7800", colorNombre: "Amarillo / Naranja",
      estaciones: [{ clave: "B01", nombre: "Kyoto" }, { clave: "B02", nombre: "Toji" }, { clave: "B03", nombre: "Jujo" }, { clave: "B05", nombre: "Takeda" }, { clave: "B08", nombre: "Kintetsu-Tambabashi" }, { clave: "B12", nombre: "Ogura" }, { clave: "B26", nombre: "Yamato-Saidaiji" }, { clave: "B28", nombre: "Kintetsu-Nara" }],
    },
    {
      id: "kioto-11", ciudad: "kioto", categoria: "Privada / Tranvía", grupo: "tren-privado",
      operadora: "Randen (Keifuku)", clave: "A", nombre: "Randen (Arashiyama Main)",
      color: "#6B3FA0", colorNombre: "Púrpura",
      estaciones: [{ clave: "A1", nombre: "Shijo-Omiya" }, { clave: "A2", nombre: "Sai" }, { clave: "A5", nombre: "Uzumasa-Koryuji" }, { clave: "A8", nombre: "Katabiranotsuji" }, { clave: "A12", nombre: "Randen-Saga" }, { clave: "A13", nombre: "Arashiyama" }],
    },
    {
      id: "kioto-12", ciudad: "kioto", categoria: "Privada / Tranvía", grupo: "tren-privado",
      operadora: "Randen (Keifuku)", clave: "B", nombre: "Randen (Kitano Line)",
      color: "#6B3FA0", colorNombre: "Púrpura",
      estaciones: [{ clave: "B1", nombre: "Kitano-Hakubaicho" }, { clave: "B2", nombre: "Tojiin" }, { clave: "B3", nombre: "Ryoanji" }, { clave: "B4", nombre: "Myoshinji" }, { clave: "B5", nombre: "Omuro-Ninnaji" }, { clave: "B9", nombre: "Katabiranotsuji" }],
    },
    {
      id: "kioto-13", ciudad: "kioto", categoria: "Privada / Tranvía", grupo: "tren-privado",
      operadora: "Eizan Electric Railway", clave: "E", nombre: "Eizan Main / Kurama Line",
      color: "#2E7D32", colorNombre: "Verde",
      estaciones: [{ clave: "E01", nombre: "Demachiyanagi" }, { clave: "E04", nombre: "Ichijoji" }, { clave: "E06", nombre: "Takaragaike" }, { clave: "E08", nombre: "Yase-Hieizanguchi (Monte Hiei)" }, { clave: "E16", nombre: "Kibuneguchi" }, { clave: "E17", nombre: "Kurama" }],
    },
    {
      id: "kioto-14", ciudad: "kioto", categoria: "Shinkansen", grupo: "tren-jr",
      operadora: "JR Central", clave: "Tokaido", nombre: "Tokaido Shinkansen",
      color: "#003399", colorNombre: "Azul",
      estaciones: [{ clave: "TK-01", nombre: "Tokyo" }, { clave: "TK-02", nombre: "Shinagawa" }, { clave: "TK-13", nombre: "Nagoya" }, { clave: "TK-16", nombre: "Kyoto" }, { clave: "TK-17", nombre: "Shin-Osaka" }],
    },
  ],
  nagoya: [
    {
      id: "nagoya-0", ciudad: "nagoya", categoria: "Metro", grupo: "metro",
      operadora: "Nagoya Municipal Subway", clave: "H", nombre: "Higashiyama Line",
      color: "#FAB123", colorNombre: "Amarillo",
      estaciones: [{ clave: "H01", nombre: "Takabata" }, { clave: "H02", nombre: "Hatta" }, { clave: "H03", nombre: "Iwatsuka" }, { clave: "H04", nombre: "Nakamura Koen" }, { clave: "H05", nombre: "Nakamura Nisseki" }, { clave: "H06", nombre: "Honjin" }, { clave: "H07", nombre: "Kamejima" }, { clave: "H08", nombre: "Nagoya" }, { clave: "H09", nombre: "Fushimi" }, { clave: "H10", nombre: "Sakae" }, { clave: "H11", nombre: "Shinsakae-machi" }, { clave: "H12", nombre: "Chikusa" }, { clave: "H13", nombre: "Imaike" }, { clave: "H14", nombre: "Ikeshita" }, { clave: "H15", nombre: "Kakuozan" }, { clave: "H16", nombre: "Motoyama" }, { clave: "H17", nombre: "Higashiyama Koen" }, { clave: "H18", nombre: "Hoshigaoka" }, { clave: "H19", nombre: "Issha" }, { clave: "H20", nombre: "Kamiyashiro" }, { clave: "H21", nombre: "Hongo" }, { clave: "H22", nombre: "Fujigaoka" }],
    },
    {
      id: "nagoya-1", ciudad: "nagoya", categoria: "Metro", grupo: "metro",
      operadora: "Nagoya Municipal Subway", clave: "M", nombre: "Meijo Line (Circular)",
      color: "#8F76D6", colorNombre: "Púrpura",
      estaciones: [{ clave: "M01", nombre: "Kanayama" }, { clave: "M02", nombre: "Higashi Betsuin" }, { clave: "M03", nombre: "Kamimaezu" }, { clave: "M04", nombre: "Yabacho" }, { clave: "M05", nombre: "Sakae" }, { clave: "M06", nombre: "Hisaya-odori" }, { clave: "M07", nombre: "Nagoyajo (Nagoya Castle)" }, { clave: "M08", nombre: "Meijo Koen" }, { clave: "M09", nombre: "Kurokawa" }, { clave: "M10", nombre: "Shiga-hondori" }, { clave: "M11", nombre: "Heian-dori" }, { clave: "M12", nombre: "Ozone" }, { clave: "M13", nombre: "Nagoya Dome-mae Yada" }, { clave: "M14", nombre: "Sunadabashi" }, { clave: "M15", nombre: "Chayagasaka" }, { clave: "M16", nombre: "Jiyugaoka" }, { clave: "M17", nombre: "Motoyama" }, { clave: "M18", nombre: "Nagoya Daigaku" }, { clave: "M19", nombre: "Yagoto Nisseki" }, { clave: "M20", nombre: "Yagoto" }, { clave: "M21", nombre: "Sogo Rihabiri Center" }, { clave: "M22", nombre: "Mizuho Undojo Higashi" }, { clave: "M23", nombre: "Aratama-bashi" }, { clave: "M24", nombre: "Myoon-dori" }, { clave: "M25", nombre: "Horita" }, { clave: "M26", nombre: "Atsuta Jingu Tenma-cho" }, { clave: "M27", nombre: "Atsuta Jingu Nishi" }, { clave: "M28", nombre: "Nishi Takakura" }],
    },
    {
      id: "nagoya-2", ciudad: "nagoya", categoria: "Metro", grupo: "metro",
      operadora: "Nagoya Municipal Subway", clave: "E", nombre: "Meiko Line",
      color: "#7E57C2", colorNombre: "Púrpura / Blanco",
      estaciones: [{ clave: "E01", nombre: "Kanayama" }, { clave: "E02", nombre: "Hibino" }, { clave: "E03", nombre: "Rokuban-cho" }, { clave: "E04", nombre: "Tokai-dori" }, { clave: "E05", nombre: "Minato Kuyakusho" }, { clave: "E06", nombre: "Tsukiji-guchi" }, { clave: "E07", nombre: "Nagoyako (Puerto de Nagoya)" }],
    },
    {
      id: "nagoya-3", ciudad: "nagoya", categoria: "Metro", grupo: "metro",
      operadora: "Nagoya Municipal Subway", clave: "T", nombre: "Tsurumai Line",
      color: "#009BBF", colorNombre: "Azul Cielo",
      estaciones: [{ clave: "T01", nombre: "Kami-Otai" }, { clave: "T02", nombre: "Shonai Ryokuchi Koen" }, { clave: "T03", nombre: "Shonai-dori" }, { clave: "T04", nombre: "Joshin" }, { clave: "T05", nombre: "Sengen-cho" }, { clave: "T06", nombre: "Marunouchi" }, { clave: "T07", nombre: "Fushimi" }, { clave: "T08", nombre: "Osu Kannon" }, { clave: "T09", nombre: "Kamimaezu" }, { clave: "T10", nombre: "Tsurumai" }, { clave: "T11", nombre: "Arahata" }, { clave: "T12", nombre: "Gokiso" }, { clave: "T13", nombre: "Kawana" }, { clave: "T14", nombre: "Irinaka" }, { clave: "T15", nombre: "Yagoto" }, { clave: "T16", nombre: "Shiogama-guchi" }, { clave: "T17", nombre: "Ueda" }, { clave: "T18", nombre: "Hara" }, { clave: "T19", nombre: "Hirabari" }, { clave: "T20", nombre: "Akaike" }],
    },
    {
      id: "nagoya-4", ciudad: "nagoya", categoria: "Metro", grupo: "metro",
      operadora: "Nagoya Municipal Subway", clave: "S", nombre: "Sakura-dori Line",
      color: "#C9242F", colorNombre: "Rojo",
      estaciones: [{ clave: "S01", nombre: "Taiko-dori" }, { clave: "S02", nombre: "Nagoya" }, { clave: "S03", nombre: "Kokusai Center" }, { clave: "S04", nombre: "Marunouchi" }, { clave: "S05", nombre: "Hisaya-odori" }, { clave: "S06", nombre: "Takaoka" }, { clave: "S07", nombre: "Kurumamichi" }, { clave: "S08", nombre: "Imaike" }, { clave: "S09", nombre: "Fukiage" }, { clave: "S10", nombre: "Gokiso" }, { clave: "S11", nombre: "Sakurayama" }, { clave: "S12", nombre: "Mizuho Kuyakusho" }, { clave: "S13", nombre: "Mizuho Undojo Nishi" }, { clave: "S14", nombre: "Aratamabashi" }, { clave: "S15", nombre: "Sakura-hommachi" }, { clave: "S16", nombre: "Tsurusato" }, { clave: "S17", nombre: "Nonami" }, { clave: "S18", nombre: "Naruko Kita" }, { clave: "S19", nombre: "Aioiyama" }, { clave: "S20", nombre: "Kamisawa" }, { clave: "S21", nombre: "Tokushige" }],
    },
    {
      id: "nagoya-5", ciudad: "nagoya", categoria: "Metro", grupo: "metro",
      operadora: "Nagoya Municipal Subway", clave: "K", nombre: "Kamiiida Line",
      color: "#E85298", colorNombre: "Rosa",
      estaciones: [{ clave: "K01", nombre: "Kamiiida" }, { clave: "K02", nombre: "Heian-dori" }],
    },
    {
      id: "nagoya-6", ciudad: "nagoya", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR Central", clave: "CA", nombre: "Tokaido Main Line",
      color: "#F15A22", colorNombre: "Naranja",
      estaciones: [{ clave: "CA42", nombre: "Toyohashi" }, { clave: "CA52", nombre: "Okazaki" }, { clave: "CA66", nombre: "Kanayama" }, { clave: "CA68", nombre: "Nagoya" }, { clave: "CA72", nombre: "Owari-Ichinomiya" }, { clave: "CA74", nombre: "Gifu" }, { clave: "CA77", nombre: "Ogaki" }],
    },
    {
      id: "nagoya-7", ciudad: "nagoya", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR Central", clave: "CF", nombre: "Chuo Main Line",
      color: "#0070B9", colorNombre: "Azul",
      estaciones: [{ clave: "CF00", nombre: "Nagoya" }, { clave: "CF01", nombre: "Kanayama" }, { clave: "CF02", nombre: "Tsurumai" }, { clave: "CF03", nombre: "Chikusa" }, { clave: "CF04", nombre: "Ozone" }, { clave: "CF08", nombre: "Kozoji" }, { clave: "CF12", nombre: "Tajimi" }, { clave: "CF19", nombre: "Nakatsugawa" }],
    },
    {
      id: "nagoya-8", ciudad: "nagoya", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR Central", clave: "CJ", nombre: "Kansai Main Line",
      color: "#009944", colorNombre: "Verde",
      estaciones: [{ clave: "CJ00", nombre: "Nagoya" }, { clave: "CJ01", nombre: "Hatta" }, { clave: "CJ07", nombre: "Kuwana" }, { clave: "CJ11", nombre: "Yokkaichi" }, { clave: "CJ17", nombre: "Kameyama" }],
    },
    {
      id: "nagoya-9", ciudad: "nagoya", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR Central", clave: "CG", nombre: "Takayama Main Line",
      color: "#8B4513", colorNombre: "Marrón",
      estaciones: [{ clave: "CG00", nombre: "Gifu" }, { clave: "CG07", nombre: "Mino-Ota" }, { clave: "CG16", nombre: "Gero" }, { clave: "CG25", nombre: "Takayama" }],
    },
    {
      id: "nagoya-10", ciudad: "nagoya", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Meitetsu", clave: "NH", nombre: "Meitetsu Nagoya Main Line",
      color: "#D5001C", colorNombre: "Rojo",
      estaciones: [{ clave: "NH01", nombre: "Toyohashi" }, { clave: "NH33", nombre: "Jingumae" }, { clave: "NH34", nombre: "Kanayama" }, { clave: "NH36", nombre: "Meitetsu-Nagoya" }, { clave: "NH47", nombre: "Konomiya" }, { clave: "NH50", nombre: "Meitetsu-Ichinomiya" }, { clave: "NH60", nombre: "Meitetsu-Gifu" }],
    },
    {
      id: "nagoya-11", ciudad: "nagoya", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Meitetsu", clave: "TA", nombre: "Meitetsu Tokoname / Airport",
      color: "#005BAC", colorNombre: "Azul",
      estaciones: [{ clave: "NH33", nombre: "Jingumae" }, { clave: "TA09", nombre: "Otagawa" }, { clave: "TA22", nombre: "Tokoname" }, { clave: "TA24", nombre: "Central Japan International Airport (NGO)" }],
    },
    {
      id: "nagoya-12", ciudad: "nagoya", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Meitetsu", clave: "IY", nombre: "Meitetsu Inuyama Line",
      color: "#008000", colorNombre: "Verde",
      estaciones: [{ clave: "NH36", nombre: "Meitetsu-Nagoya" }, { clave: "IY03", nombre: "Kami-Otai" }, { clave: "IY07", nombre: "Iwakura" }, { clave: "IY15", nombre: "Inuyama" }, { clave: "IY17", nombre: "Shin-Unuma" }],
    },
    {
      id: "nagoya-13", ciudad: "nagoya", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Aonami", clave: "AN", nombre: "Aonami Line",
      color: "#003399", colorNombre: "Azul Marino",
      estaciones: [{ clave: "AN01", nombre: "Nagoya" }, { clave: "AN02", nombre: "Sasashima-raibu" }, { clave: "AN04", nombre: "Arako" }, { clave: "AN11", nombre: "Kinjofuto (Legoland / SCMaglev)" }],
    },
    {
      id: "nagoya-14", ciudad: "nagoya", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Linimo", clave: "L", nombre: "Linimo (Maglev)",
      color: "#00A0DE", colorNombre: "Azul Cielo",
      estaciones: [{ clave: "L01", nombre: "Fujigaoka" }, { clave: "L06", nombre: "Ai-Chikyuhaku Kinen Koen (Ghibli Park)" }, { clave: "L09", nombre: "Yakusa" }],
    },
    {
      id: "nagoya-15", ciudad: "nagoya", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Kintetsu", clave: "E", nombre: "Kintetsu Nagoya Line",
      color: "#1D4ED8", colorNombre: "Azul / Rojo",
      estaciones: [{ clave: "E01", nombre: "Kintetsu-Nagoya" }, { clave: "E13", nombre: "Kuwana" }, { clave: "E21", nombre: "Kintetsu-Yokkaichi" }, { clave: "E39", nombre: "Tsu" }, { clave: "E61", nombre: "Ise-Nakagawa" }],
    },
    {
      id: "nagoya-16", ciudad: "nagoya", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Yutorito", clave: "Y", nombre: "Yutorito Line",
      color: "#2E7D32", colorNombre: "Verde",
      estaciones: [{ clave: "Y01", nombre: "Ozone" }, { clave: "Y02", nombre: "Nagoya Dome-mae Yada" }, { clave: "Y08", nombre: "Obata Ryokuchi" }, { clave: "Y09", nombre: "Kozoji" }],
    },
    {
      id: "nagoya-17", ciudad: "nagoya", categoria: "Privada / Especial", grupo: "tren-privado",
      operadora: "Aikan", clave: "TK", nombre: "Aichi Loop Line",
      color: "#65A30D", colorNombre: "Verde Lima",
      estaciones: [{ clave: "01", nombre: "Okazaki" }, { clave: "12", nombre: "Shin-Toyota" }, { clave: "18", nombre: "Yakusa" }, { clave: "23", nombre: "Kozoji" }],
    },
    {
      id: "nagoya-18", ciudad: "nagoya", categoria: "Shinkansen", grupo: "tren-jr",
      operadora: "JR Central", clave: "Tokaido", nombre: "Tokaido Shinkansen",
      color: "#003399", colorNombre: "Azul",
      estaciones: [{ clave: "TK-01", nombre: "Tokyo" }, { clave: "TK-02", nombre: "Shinagawa" }, { clave: "TK-03", nombre: "Shin-Yokohama" }, { clave: "TK-13", nombre: "Nagoya" }, { clave: "TK-16", nombre: "Kyoto" }, { clave: "TK-17", nombre: "Shin-Osaka" }],
    },
  ],
  hiroshima: [
    {
      id: "hiroshima-0", ciudad: "hiroshima", categoria: "Metro / AGT", grupo: "metro",
      operadora: "Hiroshima Rapid Transit", clave: "Astram", nombre: "Astram Line",
      color: "#FFD400", colorNombre: "Amarillo",
      estaciones: [{ clave: "AS-01", nombre: "Hondori" }, { clave: "AS-02", nombre: "Kencho-mae" }, { clave: "AS-03", nombre: "Johoku" }, { clave: "AS-04", nombre: "Shin-Hakushima" }, { clave: "AS-05", nombre: "Hakushima" }, { clave: "AS-06", nombre: "Ushita" }, { clave: "AS-07", nombre: "Fudoin-mae" }, { clave: "AS-08", nombre: "Gion-shinbashi-kita" }, { clave: "AS-09", nombre: "Nishihara" }, { clave: "AS-10", nombre: "Nakasuji" }, { clave: "AS-11", nombre: "Furuichi" }, { clave: "AS-12", nombre: "Omachi" }, { clave: "AS-18", nombre: "Chorakuji" }, { clave: "AS-22", nombre: "Koiki-koen-mae" }],
    },
    {
      id: "hiroshima-1", ciudad: "hiroshima", categoria: "Tranvía (Hiroden)", grupo: "tren-privado",
      operadora: "Hiroden", clave: "1", nombre: "Hiroden Line 1 (Ujina)",
      color: "#F15A22", colorNombre: "Naranja",
      estaciones: [{ clave: "M01", nombre: "Hiroshima Station" }, { clave: "M03", nombre: "Inarimachi" }, { clave: "M05", nombre: "Kanayamacho" }, { clave: "M07", nombre: "Hatchobori" }, { clave: "M09", nombre: "Kamiyacho-higashi" }, { clave: "U01", nombre: "Hondori" }, { clave: "U02", nombre: "Fukuro-machi" }, { clave: "U05", nombre: "Shiyakusho-mae" }, { clave: "U10", nombre: "Minami-machi 6-chome" }, { clave: "U18", nombre: "Hiroshima Port (Ujina)" }],
    },
    {
      id: "hiroshima-2", ciudad: "hiroshima", categoria: "Tranvía (Hiroden)", grupo: "tren-privado",
      operadora: "Hiroden", clave: "2", nombre: "Hiroden Line 2 (Miyajima)",
      color: "#E60012", colorNombre: "Rojo",
      estaciones: [{ clave: "M01", nombre: "Hiroshima Station" }, { clave: "M07", nombre: "Hatchobori" }, { clave: "M09", nombre: "Kamiyacho-higashi" }, { clave: "M10", nombre: "Kamiyacho-nishi" }, { clave: "M11", nombre: "Genbaku Dome-mae (Atomic Bomb Dome)" }, { clave: "M13", nombre: "Dobashi" }, { clave: "M19", nombre: "Hiroden-nishi-hiroshima" }, { clave: "M31", nombre: "Hatsukaichi-shiyakusho-mae" }, { clave: "M39", nombre: "Hiroden-Miyajimaguchi" }],
    },
    {
      id: "hiroshima-3", ciudad: "hiroshima", categoria: "Tranvía (Hiroden)", grupo: "tren-privado",
      operadora: "Hiroden", clave: "3", nombre: "Hiroden Line 3",
      color: "#0072BC", colorNombre: "Azul",
      estaciones: [{ clave: "M19", nombre: "Hiroden-nishi-hiroshima" }, { clave: "M13", nombre: "Dobashi" }, { clave: "M11", nombre: "Genbaku Dome-mae" }, { clave: "M10", nombre: "Kamiyacho-nishi" }, { clave: "U01", nombre: "Hondori" }, { clave: "U18", nombre: "Hiroshima Port (Ujina)" }],
    },
    {
      id: "hiroshima-4", ciudad: "hiroshima", categoria: "Tranvía (Hiroden)", grupo: "tren-privado",
      operadora: "Hiroden", clave: "5", nombre: "Hiroden Line 5 (Hijiyama)",
      color: "#009944", colorNombre: "Verde",
      estaciones: [{ clave: "M01", nombre: "Hiroshima Station" }, { clave: "H03", nombre: "Hijiyama-shita" }, { clave: "H05", nombre: "Minami-kuyakusho-mae" }, { clave: "U11", nombre: "Hiroshima Port (Ujina)" }],
    },
    {
      id: "hiroshima-5", ciudad: "hiroshima", categoria: "Tranvía (Hiroden)", grupo: "tren-privado",
      operadora: "Hiroden", clave: "6", nombre: "Hiroden Line 6 (Eba)",
      color: "#FFCC00", colorNombre: "Amarillo",
      estaciones: [{ clave: "M01", nombre: "Hiroshima Station" }, { clave: "M07", nombre: "Hatchobori" }, { clave: "M11", nombre: "Genbaku Dome-mae (Atomic Bomb Dome)" }, { clave: "M13", nombre: "Dobashi" }, { clave: "E01", nombre: "Funairi-machi" }, { clave: "E06", nombre: "Eba" }],
    },
    {
      id: "hiroshima-6", ciudad: "hiroshima", categoria: "Tranvía (Hiroden)", grupo: "tren-privado",
      operadora: "Hiroden", clave: "7", nombre: "Hiroden Line 7",
      color: "#8F76D6", colorNombre: "Púrpura",
      estaciones: [{ clave: "Y01", nombre: "Yokogawa Station" }, { clave: "Y05", nombre: "Tokaichi-machi" }, { clave: "M11", nombre: "Genbaku Dome-mae" }, { clave: "U01", nombre: "Hondori" }, { clave: "U08", nombre: "Hiroden-honsha-mae" }],
    },
    {
      id: "hiroshima-7", ciudad: "hiroshima", categoria: "Tranvía (Hiroden)", grupo: "tren-privado",
      operadora: "Hiroden", clave: "8", nombre: "Hiroden Line 8",
      color: "#E85298", colorNombre: "Rosa",
      estaciones: [{ clave: "Y01", nombre: "Yokogawa Station" }, { clave: "M13", nombre: "Dobashi" }, { clave: "E06", nombre: "Eba" }],
    },
    {
      id: "hiroshima-8", ciudad: "hiroshima", categoria: "Tranvía (Hiroden)", grupo: "tren-privado",
      operadora: "Hiroden", clave: "9", nombre: "Hiroden Line 9 (Hakushima)",
      color: "#9CA3AF", colorNombre: "Gris / Plata",
      estaciones: [{ clave: "M07", nombre: "Hatchobori" }, { clave: "W02", nombre: "Shukkeien-mae" }, { clave: "W05", nombre: "Hakushima" }],
    },
    {
      id: "hiroshima-9", ciudad: "hiroshima", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR West", clave: "R", nombre: "Sanyo Main Line (Oeste)",
      color: "#CC0000", colorNombre: "Rojo",
      estaciones: [{ clave: "JR-R01", nombre: "Hiroshima" }, { clave: "JR-R02", nombre: "Shin-Hakushima" }, { clave: "JR-R03", nombre: "Yokogawa" }, { clave: "JR-R04", nombre: "Nishi-Hiroshima" }, { clave: "JR-R08", nombre: "Itsukaichi" }, { clave: "JR-R11", nombre: "Miyajimaguchi" }, { clave: "JR-R15", nombre: "Iwakuni" }],
    },
    {
      id: "hiroshima-10", ciudad: "hiroshima", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR West", clave: "G", nombre: "Sanyo Main Line (Este)",
      color: "#008000", colorNombre: "Verde",
      estaciones: [{ clave: "JR-G01", nombre: "Hiroshima" }, { clave: "JR-G02", nombre: "Tenjin-gawa" }, { clave: "JR-G04", nombre: "Kaitaichi" }, { clave: "JR-G11", nombre: "Saijo" }, { clave: "JR-G19", nombre: "Mihara" }],
    },
    {
      id: "hiroshima-11", ciudad: "hiroshima", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR West", clave: "Y", nombre: "Kure Line",
      color: "#EAB308", colorNombre: "Amarillo",
      estaciones: [{ clave: "JR-Y01", nombre: "Hiroshima" }, { clave: "JR-Y04", nombre: "Kaitaichi" }, { clave: "JR-Y05", nombre: "Yano" }, { clave: "JR-Y14", nombre: "Kure" }, { clave: "JR-Y17", nombre: "Hiro" }],
    },
    {
      id: "hiroshima-12", ciudad: "hiroshima", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR West", clave: "B", nombre: "Kabe Line",
      color: "#0070B9", colorNombre: "Azul",
      estaciones: [{ clave: "JR-B01", nombre: "Hiroshima" }, { clave: "JR-B03", nombre: "Yokogawa" }, { clave: "JR-B04", nombre: "Mitaki" }, { clave: "JR-B07", nombre: "Omachi" }, { clave: "JR-B15", nombre: "Aki-Kameyama" }],
    },
    {
      id: "hiroshima-13", ciudad: "hiroshima", categoria: "Tren JR", grupo: "tren-jr",
      operadora: "JR West", clave: "P", nombre: "Geibi Line",
      color: "#7C3AED", colorNombre: "Púrpura",
      estaciones: [{ clave: "JR-P01", nombre: "Hiroshima" }, { clave: "JR-P02", nombre: "Yaga" }, { clave: "JR-P07", nombre: "Shiwaguchi" }, { clave: "JR-P20", nombre: "Miyoshi" }],
    },
    {
      id: "hiroshima-14", ciudad: "hiroshima", categoria: "Ferry", grupo: "ferry",
      operadora: "JR West Miyajima Ferry", clave: "JR", nombre: "JR West Miyajima Ferry",
      color: "#B91C1C", colorNombre: "Rojo / Azul",
      estaciones: [{ clave: "JR-F01", nombre: "Miyajimaguchi Pier" }, { clave: "JR-F02", nombre: "Miyajima Pier (Itsukushima)" }],
    },
    {
      id: "hiroshima-15", ciudad: "hiroshima", categoria: "Ferry", grupo: "ferry",
      operadora: "Miyajima Matsudai Kisen", clave: "MT", nombre: "Miyajima Matsudai Kisen",
      color: "#1D4ED8", colorNombre: "Azul",
      estaciones: [{ clave: "MT-01", nombre: "Miyajimaguchi Pier" }, { clave: "MT-02", nombre: "Miyajima Pier (Itsukushima)" }],
    },
    {
      id: "hiroshima-16", ciudad: "hiroshima", categoria: "Ferry", grupo: "ferry",
      operadora: "Aqua Net Hiroshima", clave: "SS", nombre: "World Heritage Sea Route",
      color: "#0284C7", colorNombre: "Azul Claro",
      estaciones: [{ clave: "SS-01", nombre: "Motoyasu Pier (Parque de la Paz)" }, { clave: "SS-02", nombre: "Miyajima Pier (Itsukushima)" }],
    },
    {
      id: "hiroshima-17", ciudad: "hiroshima", categoria: "Shinkansen", grupo: "tren-jr",
      operadora: "JR West", clave: "Sanyo", nombre: "Sanyo Shinkansen",
      color: "#005BAC", colorNombre: "Azul",
      estaciones: [{ clave: "SY-01", nombre: "Shin-Osaka" }, { clave: "SY-02", nombre: "Shin-Kobe" }, { clave: "SY-05", nombre: "Himeji" }, { clave: "SY-07", nombre: "Okayama" }, { clave: "SY-10", nombre: "Hiroshima" }, { clave: "SY-15", nombre: "Kokura" }, { clave: "SY-16", nombre: "Hakata (Fukuoka)" }],
    },
  ],
};
