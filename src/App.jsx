import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Sidebar } from './components/sidebar/Sidebar'
import { Navbar } from './components/navbar/Navbar'
import ChatScreen from './components/chatscreen/Chatscreen'
import ChatHistorycard from './components/chathistorycard/Chathistorycard'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className="body flex justify-start h-screen w-screen text-white bg-black/90"> 
        <div className="leftside w-1/4">
        <Sidebar/>
        </div>
    <div className="rightside">
        <Navbar/>
        <ChatScreen/>
      
      </div> 
    </div>
  
    </>
  )
}

export default App
