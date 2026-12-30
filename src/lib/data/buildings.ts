export interface House {
  /** Anchor on /historia and name of the files in public/images/domy */
  id: string;
  title: string;
  /** Text below the photo on the timeline */
  caption?: string;
  /** Sentence below the strip on the home page */
  summary?: string;
  /** Part of the photo that stays in the frame (CSS object-position), the centre if missing */
  focus?: string;
  /** Aspect ratio of the frame on the timeline, 1.25 if missing */
  ratio?: number;
  /** Largest file that the repository has for this house */
  lightbox: { src: string; width: number; height: number };
}

export interface TimelineItem {
  year: number;
  /** Text below the photos about the whole period */
  quote?: string;
  houses: House[];
}

/** The scan that opens the timeline */
export const statute = {
  year: 1925,
  title: "Tak to się zaczęło...",
  name: "Statut z 1925 roku",
  image: "/images/historia/statut-framed.avif",
  lightbox: { src: "/images/historia/statut-1.jpg", width: 1725, height: 2516 },
  caption:
    "Skan pierwszej strony oryginalnego Statutu Spółdzielczego Stowarzyszenia Budowlano-Mieszkaniowego Urzędników Państwowych w Lublinie z 1925 r. Dokument pochodzi ze zbiorów bibliotecznych.",
  source: {
    label: "Zobacz w Polonie",
    href: "https://polona.pl/preview/a1b52a03-14dc-4ead-980b-ff00953f30aa",
  },
  summary:
    "16 czerwca 1925 r. urzędnicy lubelskich urzędów powołali do życia Spółdzielcze Stowarzyszenie Budowlano-Mieszkaniowe Urzędników Państwowych w Lublinie.",
};

/** The first sentence stands out as a quote */
export const founders = {
  quote: "Na czele organizacji stanęli ludzie cieszący się powszechnym szacunkiem.",
  text:
    "Pierwszym prezesem zarządu był inż. Adam Kaniowski, sekretarzem dr Wiktor Horodyski, skarbnikiem Lucjan Pełczyński. W skład Rady Nadzorczej Stowarzyszenia wchodzili: Stanisław Mostowski, Bronisław Szwarczyk, Roman Skalski, Stanisław Szramowicz i inni.",
};

/** Stands in the gap of the axis between 1933 and 1960 */
export const warYears =
  "Rozwój Spółdzielni został brutalnie przerwany przez wybuch II wojny światowej, a następnie przez okres stalinowski, który nie sprzyjał niezależnym inicjatywom spółdzielczym.";

/** Years with two houses share one entry of the axis */
export const timelineItems: TimelineItem[] = [
  {
    year: 1927,
    houses: [
      {
        id: "narutowicza-71",
        title: "Narutowicza 71",
        caption:
          "W czasie II wojny światowej mieszkania w kamienicy zostały doszczętnie zniszczone przez pożar. Ogień nie naruszył jednak konstrukcji budynku, którego wnętrze poddano w 1950 roku generalnemu remontowi i wkrótce potem oddano do użytku.",
        summary:
          "Pierwszy dom Spółdzielni. W czasie wojny mieszkania strawił pożar, ale mury ocalały.",
        focus: "46% 50%",
        lightbox: { src: "/images/historia/narutowicza-71__2025.jpg", width: 1200, height: 746 },
      },
    ],
  },
  {
    year: 1930,
    houses: [
      {
        id: "solna-5",
        title: "Solna 5",
        caption:
          "Budynek przy ul. Solnej 5 rozpoczęto we wrześniu 1927 r., a zakończono w marcu 1930 r. Na budowę tego domu BGK przyznał kredyt na pokrycie 65 proc. kosztów budowy. Członkowie wpłacali wkłady w wysokości 20 proc. ceny kosztorysowej. Resztę kosztów budowy sfinansowano z pieniędzy nabywców parcel na „Dziesiątej” pod Lublinem i w Rudzie Czechowskiej pod Puławami. Ogólny koszt budowy wyniósł 429.108 zł.",
        summary: "Budowa trwała od września 1927 do marca 1930 roku i kosztowała 429 108 zł.",
        focus: "50% 30%",
        ratio: 1.35,
        lightbox: { src: "/images/domy/solna-5.webp", width: 1140, height: 1040 },
      },
    ],
  },
  {
    year: 1933,
    houses: [
      {
        id: "chopina-8",
        title: "Chopina 8",
        caption:
          "Budowę domu przy ul. Chopina 8 rozpoczęto w maju 1930 r. i do lipca 1931 r. wybudowano tylko parter z powodu braku środków finansowych. W sierpniu 1932 r. wznowiono budowę, którą zakończono całkowicie w sierpniu 1933 r. Ogólny koszt budowy wyniósł 611.600 zł. BGK przyznał kredyt w wysokości 440.000 zł, czyli 72 proc. kosztów budowy. Wzniesiono czteropiętrowy budynek z 25. mieszkaniami.",
        summary:
          "Cztery piętra, 25 mieszkań i ponad rok przerwy w budowie, gdy zabrakło pieniędzy.",
        lightbox: { src: "/images/historia/chopina-8__2025.jpg", width: 1205, height: 911 },
      },
    ],
  },
  {
    year: 1960,
    quote:
      "W nowej rzeczywistości politycznej, Spółdzielnia nie została znacjonalizowana ani wchłonięta przez komunalne zasoby kwaterunkowe w stopniu całkowitym, choć musiała funkcjonować w ramach gospodarki nakazowo-rozdzielczej.",
    houses: [
      {
        id: "srodkowa-9",
        title: "Środkowa 9",
        summary: "Jeden z dwóch pierwszych domów oddanych po wojnie.",
        ratio: 1.2,
        lightbox: { src: "/images/historia/srodkowa-9__2025.jpg", width: 2400, height: 1792 },
      },
      {
        id: "narutowicza-44",
        title: "Narutowicza 44",
        summary: "Jeden z dwóch pierwszych domów oddanych po wojnie.",
        ratio: 1.2,
        lightbox: { src: "/images/domy/narutowicza-44.webp", width: 1200, height: 1008 },
      },
    ],
  },
  {
    year: 1966,
    houses: [
      {
        id: "solna-4",
        title: "Solna 4",
        focus: "50% 35%",
        ratio: 1.35,
        lightbox: { src: "/images/domy/solna-4.webp", width: 1140, height: 936 },
      },
    ],
  },
  {
    year: 1968,
    quote:
      "Fakt, że Spółdzielnia przetrwała okres stalinowski i dotrwała jako odrębny byt prawny, stanowi o sile jej struktur organizacyjnych.",
    houses: [
      {
        id: "narutowicza-43",
        title: "Narutowicza 43",
        focus: "50% 32%",
        ratio: 1,
        lightbox: { src: "/images/historia/narutowicza-43__2025.jpg", width: 1792, height: 2368 },
      },
      {
        id: "sklodowskiej-38",
        title: "Skłodowskiej 38",
        focus: "50% 34%",
        ratio: 1,
        lightbox: { src: "/images/domy/sklodowskiej-38.webp", width: 1140, height: 1068 },
      },
    ],
  },
  {
    year: 1969,
    quote:
      "Prawie wszystkie budynki Spółdzielni znajdują się w śródmieściu Lublina, co do dziś stanowi o ich unikalnej wartości.",
    houses: [
      {
        id: "narutowicza-49",
        title: "Narutowicza 49",
        ratio: 1.2,
        lightbox: { src: "/images/domy/narutowicza-49.webp", width: 1100, height: 800 },
      },
      {
        id: "uniwersytecka-8",
        title: "Uniwersytecka 8",
        focus: "50% 45%",
        ratio: 1.2,
        lightbox: { src: "/images/historia/uniwersytecka-8__2025.jpg", width: 1983, height: 1971 },
      },
    ],
  },
  {
    year: 1970,
    houses: [
      {
        id: "narutowicza-38-42",
        title: "Narutowicza 38–42",
        caption:
          "Jest to jeden z najbardziej charakterystycznych budynków w zasobach Spółdzielni. Obiekt ten, oznaczony numeracją łączoną, stanowi przykład powojennej architektury uzupełniającej (plombowej).",
        summary: "Jeden z najbardziej charakterystycznych budynków Spółdzielni.",
        focus: "42% 50%",
        ratio: 1.8,
        lightbox: { src: "/images/historia/narutowicza-38-42__2025.jpg", width: 1600, height: 672 },
      },
    ],
  },
  {
    year: 1972,
    houses: [
      {
        id: "orla-5",
        title: "Orla 5",
        ratio: 1.35,
        lightbox: { src: "/images/domy/orla-5.webp", width: 1136, height: 988 },
      },
    ],
  },
  {
    year: 1976,
    houses: [
      {
        id: "konopnicka-9",
        title: "Konopnicka 9",
        focus: "50% 60%",
        ratio: 1.1,
        lightbox: { src: "/images/domy/konopnicka-9.webp", width: 1140, height: 1132 },
      },
      {
        id: "godebskiego-6",
        title: "Godebskiego 6",
        ratio: 1.1,
        lightbox: { src: "/images/historia/godebskiego-6__2025.jpg", width: 1200, height: 817 },
      },
    ],
  },
  {
    year: 1983,
    houses: [
      {
        id: "orla-3",
        title: "Orla 3",
        focus: "50% 62%",
        ratio: 1.35,
        lightbox: { src: "/images/domy/orla-3.webp", width: 1136, height: 1032 },
      },
    ],
  },
  {
    year: 1986,
    houses: [
      {
        id: "narutowicza-31",
        title: "Narutowicza 31",
        focus: "50% 22%",
        ratio: 1.35,
        lightbox: { src: "/images/historia/narutowicza-31__2025.jpg", width: 2330, height: 2321 },
      },
    ],
  },
  {
    year: 1987,
    houses: [
      {
        id: "narutowicza-33",
        title: "Narutowicza 33",
        caption:
          "Budynek ten stał się w ostatnich latach wizytówką modernizacyjnych ambicji SBMPP. Położony w ścisłym centrum, podlega presji konserwatorskiej, a mimo to stał się obiektem inwestycji w Odnawialne Źródła Energii (OZE). W 2024 roku wytypowany do montażu instalacji fotowoltaicznej.",
        summary: "W 2024 roku wytypowany do montażu instalacji fotowoltaicznej.",
        focus: "62% 50%",
        lightbox: { src: "/images/historia/narutowicza-33__2025.jpg", width: 2876, height: 1637 },
      },
    ],
  },
  {
    year: 1993,
    houses: [
      {
        id: "solna-1",
        title: "Solna 1",
        focus: "50% 45%",
        ratio: 1.35,
        lightbox: { src: "/images/domy/solna-1.webp", width: 1140, height: 1120 },
      },
    ],
  },
  {
    year: 1995,
    houses: [
      {
        id: "kalinowszczyzna-66",
        title: "Kalinowszczyzna 66",
        ratio: 1.35,
        lightbox: { src: "/images/historia/kalinowszczyzna-66__2025.jpg", width: 1200, height: 805 },
      },
    ],
  },
  {
    year: 1999,
    houses: [
      {
        id: "graniczna-17",
        title: "Graniczna 17",
        focus: "50% 12%",
        ratio: 1.35,
        lightbox: { src: "/images/domy/graniczna-17.webp", width: 1140, height: 1212 },
      },
    ],
  },
  {
    year: 2000,
    houses: [
      {
        id: "graniczna-23",
        title: "Graniczna 23",
        caption:
          "Budynek przy ul. Granicznej 23 pełni podwójną rolę: jest częściowo obiektem mieszkalnym, ale przede wszystkim mieści siedzibę Zarządu Spółdzielni.",
        summary: "Dom mieszkalny i siedziba Zarządu Spółdzielni.",
        focus: "50% 8%",
        ratio: 1.2,
        lightbox: { src: "/images/domy/graniczna-23.webp", width: 1136, height: 1124 },
      },
    ],
  },
];

export const houses = timelineItems.flatMap((item) =>
  item.houses.map((house) => ({ ...house, year: item.year })),
);

export const mapDescription =
  "Zasoby SBMPP wyraźnie koncentrują się wzdłuż ulicy Prezydenta Gabriela Narutowicza oraz przyległej ulicy Granicznej. Jest to obszar o strategicznym znaczeniu dla urbanistyki Lublina, łączący Plac Litewski z dzielnicami uniwersyteckimi.";

/** Houses that stand outside the drawn map, or outside its part that a phone shows */
export const distantHouseIds = [
  "uniwersytecka-8",
  "sklodowskiej-38",
  "godebskiego-6",
  "kalinowszczyzna-66",
];
