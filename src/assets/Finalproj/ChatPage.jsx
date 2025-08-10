
import { useState } from "react";
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './Chatpage.css';

function ChatPage() {
  const navigate = useNavigate();
  const [Home, setHome] = useState(false);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState([]);

  function ask() {
    axios.post(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyAtOX-Yvymqz8ogViLD1EyzdqLPK85W3wQ`, {
      contents: [{ parts: [{ text: question }] }]
    },
      {
        headers: { 'Content-Type': 'application/json' }
      })
      .then(response => setAnswer([...answer, {
        answer: response.data.candidates?.[0]?.content?.parts?.[0]?.text,
        question: question
      }]));
  }

  return (
    <div className="chat-page-container">
     
      <div className="top-bar">
        <button className="menu-btn" onClick={() => setHome(!Home)}>
          <img
            className="icon-img"
            src="https://cdn-icons-png.flaticon.com/512/561/561184.png"
            alt="menu"
            width={28}
            height={28}
          />
        </button>
        <h1 className="logo-text">Talk2History</h1>
      </div>

      {Home && (
        <div className="side-menu">
          <button className="close-btn" onClick={() => setHome(false)}>×</button>

          <div className="profile-block">
            <img
              className="profile-pic"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZBOgWBt-CVyw3Hw1JbsaDf1hfcHL5aEyubA&s"
              alt="profile"
            />
            <h3>Сәлем, Тарихшы!</h3>
          </div>

          <nav className="menu-links">
            

            <Link to="/quizapp" className="menu-item">
              <img src="https://cdn-icons-png.flaticon.com/512/9068/9068663.png" alt="icon" />
              <span>Quiz</span>
            </Link>

            <Link to="/MapPage" className="menu-item">
              <img src="https://cdn-icons-png.flaticon.com/512/535/535137.png" alt="icon" />
              <span>Карта</span>
            </Link>
            
            <Link to="/Book" className="menu-item">
              <img src="https://cdn-icons-png.flaticon.com/512/9043/9043296.png" alt="icon" />
              <span>Library</span>
                </Link>
                
                  <Link to="/Onepage" className="menu-item">
              <img src="https://cdn-icons-png.flaticon.com/512/5776/5776862.png" alt="icon" />
              <span>Years</span>
            </Link>
             <Link to="/Messages" className="menu-item">
              <img src="https://cdn-icons-png.flaticon.com/512/5356/5356190.png" alt="icon" />
              <span>Тұлғалармен жеке  сұхпат</span>
            </Link>

                  <Link to="/interesting" className="menu-item">
              <img src="https://cdn-icons-png.flaticon.com/512/9060/9060280.png" alt="icon" />
              <span>reels</span>
            </Link>
                
            <Link to="/Login" className="menu-item">
              <img src="https://cdn-icons-png.flaticon.com/512/159/159707.png" alt="icon" />
              <span>Кіру</span>
            </Link>
             
          
          </nav>
        </div>
      )}

      <div className="chat-history">
        {answer.map((a, index) => (
          <div key={index} className="chat-bubble">
            <p className="user-question"><strong>-</strong> {a.question}</p>
            <p className="bot-answer"><strong>-</strong> {a.answer}</p>
          </div>
        ))}
      </div>

      <div className="chat-input">
        <input
          type="text"
          placeholder="Сұрақ қойыңыз..."
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && ask()}
        />
        <button className="send-btn" onClick={ask}>Жіберу</button>
      </div>
    </div>
  );
}

export default ChatPage;
