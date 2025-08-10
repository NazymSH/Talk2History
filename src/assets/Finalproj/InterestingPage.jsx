
import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './InterestingPage.css';


const AudioPlayer = ({ src, title }) => {
  const audioRef = useRef(null);

  
  return (
    <div>
      {title && <p><strong>{title}</strong></p>}
      <audio ref={audioRef} controls>
        <source src={src} type="audio/mpeg" />
        Сіздің браузер бұл аудионы қолдамайды.
      </audio> 
    </div>
  );
};

const people = [
  {
    id: 'abai',
    name: "Абай Құнанбаев",
    fact: "Абай Ибраһим деген шын атымен емес, ел арасында Абай — яғни сақ, байыпты деген лақап атымен танымал болған.🧾 Ол өз заманында философиялық трактаттар жазып, өлеңдерін араб әрпімен жазған.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgPM2WFVhvP4ArWIcoiqx9DqFi6B2uV2mQ5w&s",
    audio: "/abai.mp3",
    iframe: "https://www.youtube.com/embed/w6jeu5kfW4A",
    post: "Ғылым таппай мақтанба, орын таппай баптанба..."
  },
  {
    id: 'farabi',
    name: "Әл-Фараби",
    fact: "🧪 Ол музыкалық аспап — «Қанун» жасаған делінеді.🌍 Ол Бағдадта тұрған кезінде араб тілінде философиялық еңбектер жазған және өзінің туған тілінде жазба қалдырмаған",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRkArrMllPoIQCdXkOlvVDt68w6lMQXlPa3A&s",
    audio: "/farabi.mp3",
    iframe :'https://www.youtube.com/embed/QXzwVkuGIzk',
    post: "Адамға ең бірінші білім емес, тәрбие берілуі керек."
  },
  {
    id: 'aliya',
    name: "Әлия Молдағұлова",
    fact: "Әлия – 78 фашисті жойған батыр қазақ мергені.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwbS60IZ-GaqhvnVX7KNmdjDbGg9GmJa3bUA&s",
    audio: "/Alia.mp3",
    iframe:'https://www.youtube.com/embed/XuFV0yVMkOo',
    post: "Отан үшін жан пида!"
  },
  {
    id: 'bauyrzhan',
    name: "Бауыржан Момышұлы",
    fact: "Бауыржан – аңызға айналған батыр, жазушы әрі әскери стратег.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsxAmzGbANIqddp0b_KAt7qCIOQZa3lmbOQw&s",
    audio: "/bauyrzhan.mp3",
    iframe:"https://www.youtube.com/embed/TAA6rf-hGY0" ,
    post: "Тәртіпке бағынған ел құл болмайды."
  },
  {
    id: 'kenesary',
    name: "Кенесары хан",
    fact: "Кенесары – қазақтың соңғы ханы, Ресей отарына қарсы күрескен.",
    img: "https://upload.wikimedia.org/wikipedia/kk/a/a8/Ulyhanblack.jpg",
    audio: "/kenesary.mp3",
    iframe:"https://www.youtube.com/embed/X-s1cW7HFlg",
    post: "Тәуелсіздік жолында жан аямай күрестік."
  },
  {
    id: 'napoleon',
    name: "Наполеон Бонапарт",
    fact: "Наполеон — Франция императоры, Еуропаға реформа енгізген қолбасшы.",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCegkJ9YvDGqQqHvr008VJVJIdYVYE7k8ReQ&s",
    audio: "/Napoleon.mp3",
    iframe:"https://www.youtube.com/embed/yfiLDfwp2xY",
    post: "Мүмкін емес — ақымақтың сөздігіне ғана тән сөз."
  },
  
  {
    id: 'shokan',
    name: "Шоқан Уәлиханов",
    fact: "Шоқан – қазақтың тұңғыш ағартушысы, ғалым және саяхатшы.",
    img: "/images/shokan.jpg",
    audio: "/audio/shokan.mp3",
    iframe:"https://www.youtube.com/embed/RIXMmapSc0o?si=J_4cPAvOlCxtVmxd",
    post: "Ғылым – адамзаттың шамшырағы."
  },
  {
    id: 'ybyrai',
    name: "Ыбырай Алтынсарин",
    fact: "Ыбырай – қазақ даласына алғашқы мектеп ашқан ұстаз.",
    img: "/images/ybyrai.jpg",
    audio: "/audio/ybyrai.mp3",
    iframe:"https://www.youtube.com/embed/mS2DR2uBb2s?si=dNNmKdl5sD4AHAYP",
    post: "Кел, балалар, оқылық!"
  },
 
];

function InterestingPage() {
  return (
 <> <Link to="/Chatpage" >
       <img src="https://cdn-icons-png.freepik.com/512/3114/3114883.png" alt="" width={40} height={40} />
      </Link>
    <div className="interesting-container">
     
   




      
      {people.map((person) => (
        
        
        <div className='interesperson'
         key={person.id}> 
          <div className={`card person-${person.id}`}>
            <h2>{person.name}</h2>
            <p><strong>📘 Қызықты факт:</strong> {person.fact}</p>

            <div className="media-block">
              <AudioPlayer src={person.audio} title={person.name} />

              {person.iframe && (
                <iframe
                  src={person.iframe}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title={person.name}
                ></iframe>
              )}

              <div className="insta-post">
                <img src={person.img} alt={person.name} />
                <p><strong>@{person.id}_official</strong> {person.post}</p>
              </div>
            </div>
          </div>
        </div>
        
      ))}
    </div>
  </>
  );
}
export default InterestingPage