
import React, { useState } from "react";
import { Link } from "react-router-dom";
import './MapPage.css';

const figures = [
  {
    name: "Абай Құнанбаев",
    birthPlace: "Семей, Шығыс Қазақстан",
    lifespan: "1845–1904",
    works: "Қара сөздер, Өлеңдер",
    mentions: 120,
    map:'https://www.google.com/maps/d/embed?mid=1kBx6IwMhHj-3fh7eUfttbsIa9MOaE8Q&ehbc=2E312F'
  },
  {
    name: "Ыбырай Алтынсарин",
    birthPlace: "Қостанай өңірі",
    lifespan: "1841–1889",
    works: "Кел, балалар, оқылық!",
    mentions: 95,
    map:'https://www.google.com/maps/d/embed?mid=105uAEpTOLSlOdoUqMGOU3fNm1jDIT1w&ehbc=2E312F'
  },
  {
    name: "Шоқан Уәлиханов",
    birthPlace: "Құсмұрын, Қостанай",
    lifespan: "1835–1865",
    works: "Қырғыздар туралы жазбалар",
    mentions: 85,
    map:'https://www.google.com/maps/d/embed?mid=1qt9e37iEMKLhvRDAtaf1jrcvmGKxqDQ&usp=sharing'
  },
  {
      name: "Бауыржан Момышұлы",
birthPlace: "Жамбыл облысы, Жуалы ауданы",
lifespan: "1910–1982",
works: "Москва үшін шайқас",
mentions: 120,
map:'https://www.google.com/maps/d/embed?mid=1oqMsX3VA3hvGWJr0mfJkm9A0_RqHT6s&ehbc=2E312F',
  },
  {name: "Әлия Молдағұлова",
birthPlace: "Ақтөбе облысы, Қобда ауданы",
lifespan: "1925–1944",
works: "Кеңес Одағының Батыры",
mentions: 110,
map:'https://www.google.com/maps/d/embed?mid=1LDxlRIUAJw5PULp2FsjaWAfUHo2_4J8&ehbc=2E312F' 
 },
 {name: "Кенесары Қасымұлы",
birthPlace: "Көкшетау өңірі",
lifespan: "1802–1847",
works: "Ұлт-азаттық қозғалыс басшысы",
mentions: 90,
map:'https://www.google.com/maps/d/embed?mid=1INL7aFVTHlrdSRQb3fleL49aS_7sq6s&ehbc=2E312F'
 },{
  name: "Әлихан Бөкейхан",
birthPlace: "Семей облысы, Қарқаралы уезі",
lifespan: "1866–1937",
works: "Алаш қозғалысының жетекшісі",
mentions: 85,
map:'https://www.google.com/maps/d/embed?mid=1Drof0lMDmrhOtY6kytPoy5kyW_fxyos&ehbc=2E312F'
 },
 {
name: "Қаныш Имантайұлы Сәтбаев",
birthPlace: "Павлодар облысы, Баянауыл ауданы",
lifespan: "1899–1964",
works: "Қазақстан геологиясының негізін қалаушы, ғалым",
mentions: 95,
map:'https://www.google.com/maps/d/embed?mid=1Bfau5uEEodAKXdbjbcBFHcdjlNdu0jU&ehbc=2E312F'
 },{
  name: "Әбу Насыр Әл-Фараби",
birthPlace: "Қазіргі Отырар, Түркістан облысы",
lifespan: "872–950",
works: "Философ, ғалым, исламдық ортағасырлық мәдениет классигі",
mentions: 88,
map:'https://www.google.com/maps/d/embed?mid=1aWVC82l_OFfJ8rVcpbl3CJNrAU5gLLw&ehbc=2E312'
 },
{ name: "Мұхтар Әуезов",
birthPlace: "Шығыс Қазақстан облысы, Семей қаласы",
lifespan: "1897–1961",
works: "Қазақтың ұлы жазушысы, ғалым, қоғам қайраткері",
mentions: 75,
map:'https://www.google.com/maps/d/embed?mid=1GnvP63Scrv5dDkxm7075GTP1t6sdCiw&ehbc=2E312F'
},
  {
    name: "Ғабит Мүсірепов",
birthPlace: "Қарағанды облысы, Бұқар жырау ауданы",
lifespan: "1902–1985",
works: "Қазақтың көрнекті жазушысы, драматургі",
mentions: 70,
map:'https://www.google.com/maps/d/embed?mid=1i246oDccdYp_hpmNMEmWu-HOHylmseU&ehbc=2E312'
  },
   {
    name: "Жамбыл Жабаев",
    birthPlace: "Жамбыл облысы, Шу ауданы",
    lifespan: "1846–1945",
    works: "Қазақтың халық ақыны, жырау",
    mentions: 110,
    map: "https://www.google.com/maps/d/embed?mid=1kRXtppeyTzROBF-7yk6rAiNUEwp46YY&ehbc=2E312F"
  },
{
    name: "Қадыр Мырза Әли",
    birthPlace: "Ақтөбе облысы",
    lifespan: "1953–",
    works: "Қазақтың белгілі ақыны және жазушысы",
    mentions: 75,
    map: "https://www.google.com/maps/d/embed?mid=1xOOoX3rncf1_SFxruVatEeFKuTSEerU&ehbc=2E312F"
  },
  {
    name: "Мәншүк Мәметова",
    birthPlace: "Шығыс Қазақстан облысы",
    lifespan: "1922–1943",
    works: "Екінші дүниежүзілік соғыс қаһарманы",
    mentions: 90,
    map: "https://www.google.com/maps/d/embed?mid=1X8Pe63FNOjqntyJhEtxI_LAFunI78n4&ehbc=2E312F"
  },
  {
  name: "Дулат Исабеков",
  birthPlace: "Алматы қаласы",
  lifespan: "1947–",
  works: "Қазақтың көрнекті жазушысы, драматург",
  mentions: 65,
  map: "https://www.google.com/maps/d/embed?mid=1HO485IgmvVyQ_3UWIPdKuW7tLVn9eUU&ehbc=2E312F"
},
{
  name: "Абылай хан",
  birthPlace: "Қазақ хандығы, Шу ауданы",
  lifespan: "1711–1781",
  works: "Қазақ хандығының мемлекет және әскери қайраткері",
  mentions: 110,
  map: "https://www.google.com/maps/d/embed?mid=1vLhdPcmZaOZJmtsgi4x92pKqyFvQhrE&ehbc=2E312F"
},
{
  name: "Алаш Орда басшылары",
  birthPlace: "Қарқаралы өңірі",
  lifespan: "XX ғасыр басы",
  works: "Қазақ халқының ұлттық азаттық қозғалысының көшбасшылары",
  mentions: 105,
  map: "https://www.google.com/maps/d/embed?mid=1Io7lnokI2z0nMOIfpCZSkYEPAEVqr8Q&ehbc=2E312F"
}



];

function MapPage() {
  const [selectedFigure, setSelectedFigure] = useState(figures[0]);
const [show, setShow] = useState(false);
  return (
    <div className="history-container">
  <Link to="/Chatpage" >
       <img src="https://cdn-icons-png.freepik.com/512/3114/3114883.png" alt="" width={40} height={40} />
      </Link>

      <h1 className="main-title">📍 Қазақ тұлғалары – Тарихпен сырлас</h1>

      <div className="stats-grid">
        <div className="stat-card">
          <h2>📚 {figures.length}</h2>
          <p>Тұлғалар дерегі</p>
        </div>
        <div className="stat-card">
          <h2>+15%  </h2>
          <p>Қызығушылық өсімі</p>
        </div>
        <div className="stat-card">
          <h2>🔎 300+</h2>
          <p>AI талдаулар</p>
        </div>
        <div className="stat-card">
          <h2>🧭 1800+</h2>
          <p>Тарихи дерек</p>
        </div>
      </div>

      <div className="selector-block">
        <label htmlFor="figures">📖 Тұлғаны таңдаңыз:</label>
        <select
          id="figures"
          onChange={(e) =>
            setSelectedFigure(figures.find(f => f.name === e.target.value))
          }
          value={selectedFigure.name}
        >
          {figures.map((f) => (
            <option key={f.name} value={f.name}>{f.name}</option>
          ))}
        </select>
      </div>

      <div className="profile-card">
        <h2>{selectedFigure.name}</h2>
        <p><strong>📍 Туған жері:</strong> {selectedFigure.birthPlace}</p>
        <p><strong>🕰 Өмір сүрген жылдары:</strong> {selectedFigure.lifespan}</p>
        <p><strong>✍️ Еңбектері:</strong> {selectedFigure.works}</p>
        <p><strong>🗣 Шығармалар саны:</strong> {selectedFigure.mentions} рет</p>
        <button  className="explore-btn" onClick={()=>setShow(!show)}>
          🔍 Зерттеуді бастау
         
        </button>
      </div>

      <div className="map-frame"> {show &&(
            <iframe src={selectedFigure.map} frameborder="0" className="map"></iframe>
          )}
     
      </div>
    </div>
  );
}

export default MapPage;
