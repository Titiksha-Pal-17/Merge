 
import {io} from 'socket.io-client'
const server = io("http://localhost:5000");
//url of backend server

import {BrowserRouter , Routes , Route} from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';
import Chats from './pages/Chats';
import Navbar from './components/Navbar';
import Footer from './components/Footer';


const App = () => {
   
  return (
    <>
      <BrowserRouter>
      <Navbar/>
      
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/chats" element={<Chats />} />
        </Routes>
        <Footer/>
      </BrowserRouter>

    </>
  )
}

export default App
