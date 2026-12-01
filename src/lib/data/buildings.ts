export interface TimelinePhoto {
  /** Heading shown above the photo (timeline-image-heading) */
  title: string;
  image: string;
  /** Full-size image opened in the lightbox, when different from `image` */
  lightboxImage?: string;
  /** Caption shown below the photo (timeline-text) */
  caption?: string;
  /** External source link shown after the caption (Źródło) */
  source?: { label: string; href: string };
  /** Render the photo at half column width (the 1925 statut scan) */
  halfWidth?: boolean;
}

export interface TimelineItem {
  year: string;
  /** Editorial quote shown under the year, left of the spine */
  quote?: string;
  photos: TimelinePhoto[];
}

/**
 * Timeline items extracted from historia.html — one item per
 * timeline-item grid in the original page. Years with two photos
 * (1960, 1968, 1969, 1976) share a single item and spine dot.
 */
export const timelineItems: TimelineItem[] = [
  {
    year: "1925",
    quote:
      "Na czele organizacji stanęli ludzie cieszący się powszechnym szacunkiem. Pierwszym prezesem zarządu był inż. Adam Kaniowski, sekretarzem dr Wiktor Horodyski, skarbnikiem Lucjan Pełczyński. W skład Rady Nadzorczej Stowarzyszenia wchodzili: Stanisław Mostowski, Bronisław Szwarczyk, Roman Skalski, Stanisław Szramowicz i inni.",
    photos: [
      {
        title: "Tak to się zaczęło...",
        image: "/images/historia/statut-framed.avif",
        lightboxImage: "/images/historia/statut-1.jpg",
        caption:
          "Skan pierwszej strony oryginalnego Statutu Spółdzielczego Stowarzyszenia Budowlano-Mieszkaniowego Urzędników Państwowych w Lublinie z 1925 r. - Dokument pochodzi ze zbiorów bibliotecznych.",
        source: {
          label: "Źródło",
          href: "https://polona.pl/preview/a1b52a03-14dc-4ead-980b-ff00953f30aa",
        },
        halfWidth: true,
      },
    ],
  },
  {
    year: "1927",
    photos: [
      {
        title: "Narutowicza 71",
        image: "/images/historia/narutowicza-71__2025.jpg",
        caption:
          "W czasie II wojny światowej mieszkania w kamienicy zostały doszczętnie zniszczone przez pożar. Ogień nie naruszył jednak konstrukcji budynku, którego wnętrze poddano w 1950 roku generalnemu remontowi i wkrótce potem oddano do użytku.",
      },
    ],
  },
  {
    year: "1930",
    photos: [
      {
        title: "Solna 5",
        image: "/images/historia/solna-5__2025.jpg",
        caption:
          "Budynek przy ul. Solnej 5 rozpoczęto we wrześniu 1927 r., a zakończono w marcu 1930 r. Na budowę tego domu BGK przyznał kredyt na pokrycie 65 proc. kosztów budowy. Członkowie wpłacali wkłady w wysokości 20 proc. ceny kosztorysowej. Resztę kosztów budowy sfinansowano z pieniędzy nabywców parcel na „Dziesiątej” pod Lublinem i w Rudzie Czechowskiej pod Puławami. Ogólny koszt budowy wyniósł 429.108 zł.",
      },
    ],
  },
  {
    year: "1933",
    quote:
      "Rozwój Spółdzielni został brutalnie przerwany przez wybuch II wojny światowej, a następnie przez okres stalinowski, który nie sprzyjał niezależnym inicjatywom spółdzielczym.",
    photos: [
      {
        title: "Chopina 8",
        image: "/images/historia/chopina-8__2025.jpg",
        caption:
          "Budowę domu przy ul. Chopina 8 rozpoczęto w maju 1930 r. i do lipca 1931 r. wybudowano tylko parter z powody braku środków finansowych. W sierpniu 1932 r. wznowiono budowę, którą zakończono całkowicie w sierpniu 1933 r. Ogólny koszt budowy wyniósł 611.600 zł. BGK przyznał kredyt w wysokości 440.000 zł, czyli 72 proc. kosztów budowy. Wzniesiono czteropiętrowy budynek z 25. mieszkaniami.",
      },
    ],
  },
  {
    year: "1960",
    quote:
      "W nowej rzeczywistości politycznej, Spółdzielnia nie została znacjonalizowana ani wchłonięta przez komunalne zasoby kwaterunkowe w stopniu całkowitym, choć musiała funkcjonować w ramach gospodarki nakazowo-rozdzielczej.",
    photos: [
      {
        title: "Środkowa 9",
        image: "/images/historia/srodkowa-9__2025.jpg",
      },
      {
        title: "Narutowicza 44",
        image: "/images/historia/narutowicza-44__2025.jpg",
      },
    ],
  },
  {
    year: "1966",
    photos: [
      {
        title: "Solna 4",
        image: "/images/historia/solna-4__2025.jpg",
      },
    ],
  },
  {
    year: "1968",
    quote:
      "Fakt, że Spółdzielnia przetrwała okres stalinowski i dotrwała jako odrębny byt prawny, stanowi o sile jej struktur organizacyjnych.",
    photos: [
      {
        title: "Narutowicza 43",
        image: "/images/historia/narutowicza-43__2025.jpg",
      },
      {
        title: "Skłodowskiej 38",
        image: "/images/historia/sklodowskiej-38__2025.jpg",
      },
    ],
  },
  {
    year: "1969",
    quote:
      "Prawie wszystkie budynki Spółdzielni znajdują się w śródmieściu Lublina, co do dziś stanowi o ich unikalnej wartości.",
    photos: [
      {
        title: "Narutowicza 49",
        image: "/images/historia/narutowicza-49__2025.jpg",
      },
      {
        title: "Uniwersytecka 8",
        image: "/images/historia/uniwersytecka-8__2025.jpg",
      },
    ],
  },
  {
    year: "1970",
    photos: [
      {
        title: "Narutowicza 38-42",
        image: "/images/historia/narutowicza-38-42__2025.jpg",
        caption:
          "Jest to jeden z najbardziej charakterystycznych budynków w zasobach Spółdzielni. Obiekt ten, oznaczony numeracją łączoną, stanowi przykład powojennej architektury uzupełniającej (plombowej).",
      },
    ],
  },
  {
    year: "1972",
    photos: [
      {
        title: "Orla 5",
        image: "/images/historia/orla-5__2025.jpg",
      },
    ],
  },
  {
    year: "1976",
    photos: [
      {
        title: "Konopnicka 9",
        image: "/images/historia/konopnicka-9__2025.jpg",
      },
      {
        title: "Godebskiego 6",
        image: "/images/historia/godebskiego-6__2025.jpg",
      },
    ],
  },
  {
    year: "1983",
    photos: [
      {
        title: "Orla 3",
        image: "/images/historia/orla-3__2025.jpg",
      },
    ],
  },
  {
    year: "1986",
    photos: [
      {
        title: "Narutowicza 31",
        image: "/images/historia/narutowicza-31__2025.jpg",
      },
    ],
  },
  {
    year: "1987",
    photos: [
      {
        title: "Narutowicza 33",
        image: "/images/historia/narutowicza-33__2025.jpg",
        caption:
          "Budynek ten stał się w ostatnich latach wizytówką modernizacyjnych ambicji SBMPP. Położony w ścisłym centrum, podlega presji konserwatorskiej, a mimo to stał się obiektem inwestycji w Odnawialne Źródła Energii (OZE). W 2024 roku wytypowany do montażu instalacji fotowoltaicznej.",
      },
    ],
  },
  {
    year: "1993",
    photos: [
      {
        title: "Solna 1",
        image: "/images/historia/solna-1__2025.jpg",
      },
    ],
  },
  {
    year: "1995",
    photos: [
      {
        title: "Kalinowszczyzna 66",
        image: "/images/historia/kalinowszczyzna-66__2025.jpg",
      },
    ],
  },
  {
    year: "1999",
    photos: [
      {
        title: "Graniczna 17",
        image: "/images/historia/graniczna-17__2025.jpg",
      },
    ],
  },
  {
    year: "2000",
    photos: [
      {
        title: "Graniczna 23",
        image: "/images/historia/graniczna-23__2025.jpg",
        caption:
          "Budynek przy ul. Granicznej 23 pełni podwójną rolę: jest częściowo obiektem mieszkalnym, ale przede wszystkim mieści siedzibę Zarządu Spółdzielni.",
      },
    ],
  },
];

/**
 * Editorial paragraph opening the bottom-of-page map section.
 */
export const bottomDescription =
  "Zasoby SBMPP wyraźnie koncentrują się wzdłuż ulicy Prezydenta Gabriela Narutowicza oraz przyległej ulicy Granicznej. Jest to obszar o strategicznym znaczeniu dla urbanistyki Lublina, łączący Plac Litewski z dzielnicami uniwersyteckimi.";

/**
 * Map image shown at the bottom of the historia page.
 */
export const mapImage = {
  src: "/images/historia/mapa-zasobow.png",
  alt: "Poglądowa mapa rozmieszczenia zasobów Spółdzielni na terenie Lublina.",
};

/** Small caption rendered directly below the map. */
export const mapCaption =
  "Poglądowa mapa rozmieszczenia zasobów Spółdzielni na terenie Lublina.";
