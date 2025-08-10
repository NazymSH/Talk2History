
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Onepage.css";

const timelineData = [
  {
    year: 1845,
    events: [
      {
        person: "Абай Құнанбайұлы",
        event: "Туған жылы, Шыңғыстау",
        media: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Abai_Kunanbaev_1888.jpg/220px-Abai_Kunanbaev_1888.jpg",
        description:
          "Абай — қазақтың ұлы ақыны, философы, ағартушысы. Оның шығармалары қазақ әдебиетінің алтын қоры саналады.",
      },
    ],
  },
  {
  year: 1910,
  events: [
    {
      person: "Бауыржан Момышұлы",
      event: "Туған жылы, Алматы облысы",
      media: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Baurzhan_Momyshuly_1942.jpg/220px-Baurzhan_Momyshuly_1942.jpg",
      description:
        "Бауыржан Момышұлы — қазақтың ұлы әскери қолбасшысы, батыр, Кеңес Одағының батыры. Ол Ұлы Отан соғысында ерекше ерлік көрсеткен және өзінің тактикалық шеберлігімен танымал болды.",
    },
  ],
},

  {
    year: 1867,
    events: [
      {
        person: "Абай Құнанбайұлы",
        event: "Жазушылық және ағартушылық қызмет басталды",
        media: null,
        description:
          "Абай өз еңбектерінде білім мен ағартушылықты дәріптеді.",
      },
    ],
  },
  {
    year: 1904,
    events: [
      {
        person: "Абай Құнанбайұлы",
        event: "Өлімі",
        media: null,
        description:
          "Абай Құнанбайұлы дүниеден өтті, бірақ оның мұрасы қазақ халқы үшін мәңгілік.",
      },
    ],
  },
  {
    year: 1394,
    events: [
      {
        person: "Ұлықбек",
        event: "Туған жылы",
        media: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Ulugh_Beg_miniature.jpg/220px-Ulugh_Beg_miniature.jpg",
        description: "Ұлықбек — Орта Азияның көрнекті ғалымы және астрономы.",
      },
    ],
  },
  {
    year: 1428,
    events: [
      {
        person: "Ұлықбек",
        event: "Университет құрды",
        media: null,
        description:
          "Ұлықбек Самарқандта университет құрып, ғылым дамуына үлкен үлес қосты.",
      },
    ],
  },
  {
    year: 1449,
    events: [
      {
        person: "Ұлықбек",
        event: "Өлімі",
        media: null,
        description:
          "Ұлықбек дүниеден өтіп, бірақ оның ғылыми мұрасы ұрпаққа жетті.",
      },
    ],
  },
  
  
  {
    year: 1705,
    events: [
      {
        person: "Қабанбай батыр",
        event: "Туған жылы",
        media: null,
        description:
          "Қабанбай батыр — қазақ халқының ұлы қолбасшысы әрі ержүрек батыр. Ол XVIII ғасырда қазақ халқын жоңғар шапқыншылығына қарсы қорғауда ерекше ерлік көрсетті. Қабанбай батырдың есімі халық арасында батылдық пен әділдіктің символына айналған. Оның әскери шеберлігі мен әділдігі қазақ даласында бейбітшілік пен тұрақтылық орнатуға ықпал етті. Батырдың өмірі мен ерліктері қазақ халқының ұлттық рухын нығайтуда маңызды рөл атқарды.",
      }
    ],
  },
  {
    year: 1750,
    events: [
      {
        person: "Қабанбай батыр",
        event: "Жоңғарларға қарсы соғыстағы ерлігі",
        media: null,
        description:
          "1750 жылдары Қабанбай батыр жоңғарларға қарсы күресте ерекше ерлікпен танылды. Ол қазақ әскерін басқарып, жауға қарсы бірнеше маңызды жеңістерге жетті. Батырдың батылдығы мен әскери стратегиясы қазақ халқын жоңғар басқыншылығынан қорғауда шешуші рөл атқарды. Оның есімі қазақ тарихында ерлік пен жанқиярлықтың үлгісі ретінде сақталып қалды.",
      }
    ],
  },
  {
    year: 1835,
    events: [
      {
        person: "Шоқан Уәлиханов",
        event: "Туған жылы",
        media: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Ualikhanov.jpg/220px-Ualikhanov.jpg",
        description:
          "Шоқан Уәлиханов — қазақтың ұлы ғалымы, этнографы, тарихшысы және географы. Ол қазақ халқының тарихы мен мәдениетін зерттеуге зор үлес қосты. Шоқанның ғылыми еңбектері Орталық Азия мен қазақ даласының этнографиясы мен географиясын түсінуге мүмкіндік берді. Ол сонымен қатар саяхатшы әрі жазушы ретінде танылды, өзінің зерттеу сапарлары арқылы қазақ халқының дәстүрі мен тұрмыс-тіршілігін терең суреттеді. Шоқанның шығармашылығы қазақ ғылымы мен мәдениетінің дамуына ерекше ықпал етті.",
      }
    ],
  },
  {
    year: 1865,
    events: [
      {
        person: "Шоқан Уәлиханов",
        event: "Өлімі",
        media: null,
        description:
          "1865 жылы қазақ халқының ұлы ғалымы және саяхатшысы Шоқан Уәлиханов өмірден өтті. Оның қайтыс болуы қазақ ғылымы мен мәдениеті үшін үлкен шығын болды. Шоқанның ғылыми еңбектері бүгінгі күнге дейін қазақ тарихы мен этнографиясын зерттеуде маңызды ресурс болып табылады. Ол қазақ халқының ұлттық сана-сезімін оятуда ерекше рөл атқарды және өз заманының көрнекті ойшылы ретінде мәңгі есте қалды.",
      }
    ],
  },
  {
    year: 1936,
    events: [
      {
        person: "Әлихан Бөкейханов",
        event: "Қазақ ұлт-азаттық қозғалысының жетекшісі",
        media: null,
        description:
          "Әлихан Бөкейханов — қазақ ұлт-азаттық қозғалысының көрнекті қайраткері және мемлекет қайраткері. Ол қазақ мемлекеттілігін құруға атсалысып, қазақ халқының саяси және мәдени дамуына үлкен үлес қосты. Әлихан Бөкейхановтың еңбектері қазақ ұлтшылдығының негізін қалауға және халықтың саяси санасын оятуға бағытталған. Ол сондай-ақ қазақ тілін дамыту мен білім беру саласында да маңызды жұмыстар атқарды.",
      }
    ],
  },
  {
    year: 1941,
    events: [
      {
        person: "Қанағат Махамбетұлы",
        event: "Ұлы Отан соғысына қатысуы",
        media: null,
        description:
          "Қанағат Махамбетұлы — қазақтың әйгілі жауынгері және батырларының бірі. Ұлы Отан соғысы кезінде ол жауға қарсы ерлікпен күресіп, бірнеше мәрте мемлекеттік наградалармен марапатталды. Оның ерлігі мен патриоттығы қазақ халқының рухын көтеріп, елдің тәуелсіздігі мен тыныштығын сақтау жолындағы ұлы күрестің үлгісі болды.",
      }
    ],
  },
  {
    year: 1986,
    events: [
      {
        person: "Желтоқсан оқиғасы",
        event: "Алматыдағы жастар көтерілісі",
        media: null,
        description:
          "1986 жылы желтоқсанда Алматы қаласында жастар мен студенттердің Кеңес үкіметінің ұлттық саясатына қарсы ұйымдастырған көтерілісі өтті. Бұл оқиға қазақ халқының тәуелсіздік пен ұлттық сана-сезімін оятуда маңызды кезең болды. Желтоқсан оқиғасы Қазақстан тарихында халықтың өзіндік құқығы мен мәдениетін қорғауға ұмтылысының символы ретінде есте қалды. Бұл көтеріліс кейінгі тәуелсіздік жолындағы маңызды қадамдардың бірі болды.",
      }
    ],
  },
{
  year: 1922,
  events: [
    {
      person: "Маншүк Мәметова",
      event: "Туған жылы, Қызылорда облысы",
      media: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Manshuk_Mametova_1943.jpg/220px-Manshuk_Mametova_1943.jpg",
      description:
        "Маншүк Мәметова — қазақтың тұңғыш әйел-қаһарманы, Ұлы Отан соғысында ерлікпен шайқасқан жауынгер.",
    },
  ],
},
{
  year: -540,  
  events: [
    {
      person: "Томирис",
      event: "Қаһарлы скиф патшайымы",
      media: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Tomyris.jpg/220px-Tomyris.jpg",
      description:
        "Томирис — ежелгі сак тайпаларының патшайымы, жауларымен ерлікпен күрескен тарихи тұлға.",
    },
  ],
},
{
  year: 1931,
  events: [
    {
      person: "Мұқағали Мақатаев",
      event: "Туған жылы, Жамбыл облысы",
      media: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Mukagali_Makatayev_1.jpg/220px-Mukagali_Makatayev_1.jpg",
      description:
        "Мұқағали Мақатаев — қазақтың көрнекті ақыны, лирик, ұлттық поэзияның дамуына зор үлес қосқан талант.",
    },
  ],
},
{
  year: 872,
  events: [
    {
      person: "Әл-Фараби",
      event: "Туған жылы, Отырар өңірі",
      media: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Al-Farabi_2.jpg/220px-Al-Farabi_2.jpg",
      description:
        "Әл-Фараби — ұлы философ, математик және ғалым, ислам әлемінің тұңғыш энциклопедисі.",
    },
  ],
},
{
  year: 950,
  events: [
    {
      person: "Әл-Фараби",
      event: "Өлімі және мұрасы",
      media: null,
      description:
        "Әл-Фараби қайтыс болды, бірақ оның философия және ғылымға қосқан үлесі ұрпаққа мәңгілік сабақ болып қалды.",
    },
  ],
},
{
  year: 1899,
  events: [
    {
      person: "Қаныш Сәтпаев",
      event: "Туған жылы, Семей облысы",
      media: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Kanysh_Satpayev_1957.jpg/220px-Kanysh_Satpayev_1957.jpg",
      description:
        "Қаныш Сәтпаев — қазақтың тұңғыш академигі, геолог, Қазақстандағы пайдалы қазбаларды зерттеуші ғалым.",
    },
  ],
},
{
  year: 1964,
  events: [
    {
      person: "Қаныш Сәтпаев",
      event: "Өлімі және ғылыми мұрасы",
      media: null,
      description:
        "Қаныш Сәтпаев дүниеден өтті, бірақ оның геология ғылымына қосқан үлесі Қазақстанның дамуында маңызды болды.",
    },
  ],
},


  
];


export default function OnePage() {
  const [selectedYear, setSelectedYear] = useState("");

  
  const years = timelineData.map((item) => item.year).sort((a, b) => a - b);

  const selectedEvents = timelineData.find(
    (item) => item.year.toString() === selectedYear
  );

  return (
    <div className="containerAA"> 
    <Link to="/Chatpage" >
             <img src="https://cdn-icons-png.freepik.com/512/3114/3114883.png" alt="" width={40} height={40} />
            </Link>
    <div className="containerA">
      
      <h1 className="title">Интерактивті Уақыт Сызығы</h1>

      <div className="selector-wrapper">
        <label htmlFor="yearSelect" className="label">
          Жыл таңдаңыз:
        </label>
        <select
          id="yearSelect"
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
          className="year-select"
        >
          <option value="">-- Жылды таңдаңыз --</option>
          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>

      {selectedEvents ? (
        <div className="events-wrapper">
          <h2 className="year-title">{selectedEvents.year} жылғы оқиғалар</h2>
          {selectedEvents.events.map((evt, idx) => (
            <div key={idx} className="event-card">
              <h3 className="event-person">{evt.person}</h3>
              <p className="event-desc">
                <strong>Оқиға:</strong> {evt.event}
              </p>
              <p className="event-desc">{evt.description}</p>
              {evt.media && (
                <img
                  src={evt.media}
                  alt={evt.person}
                  className="event-media"
                  loading="lazy"
                />
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="no-selection">Жылды таңдаңыз, оқиғалар осында шығады.</p>
      )}
    </div>
    </div>
  );
}
