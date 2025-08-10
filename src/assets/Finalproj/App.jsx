
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";

import ChatPage from "./ChatPage"
import Messages from "./Messages";
import QuizApp from "./QuizApp";
import Onepage from "./Onepage";
import MapPage from "./MapPage";
import Login from "./Login";
import InterestingPage from "./InterestingPage";
import ProtectedRoute from './ProtectedRoute'
import Book from './Book'



function App(){
    const[isAuth,setAuth]=useState(false)




    
    return(
        <Router>
            <Routes>
                <Route path="/" element={<Login/>}/>
                 <Route path="/login" element={<Login setAuth={setAuth}/>}/>
       
                <Route path="/Chatpage" element={
                 < ProtectedRoute isAuth={isAuth}>
                   <ChatPage/>
                   </ProtectedRoute>
                    
                    }></Route>
                <Route path="/Messages" element={<Messages/>}></Route>
                <Route path="/Onepage" element={<Onepage/>}></Route>
                <Route path="/quizapp" element={<QuizApp/>}></Route>
                <Route path="/MapPage" element={<MapPage/>}></Route>
                <Route path="/Book" element={<Book/>}></Route>
                <Route path="/interesting" element={<InterestingPage/>}></Route>
                
                
            </Routes>
        </Router>
    )
}


export default App
