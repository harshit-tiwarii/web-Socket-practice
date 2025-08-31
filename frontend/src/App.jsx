import { useState, useEffect } from 'react'
import { io } from 'socket.io-client'
import './App.css'

const socket = io('http://localhost:3001')

function App() {
  const [inputValue, setInputValue] = useState('')
  const [message, setMessage] = useState([])

  useEffect(()=>{
    socket.on('receive_message', (message) => {
      setMessage(prev => [...prev, message])
    })
  },[])

  function sendMessage(){
    if(inputValue.trim()){
      socket.emit("send_message", inputValue)
      setInputValue("") 
    }
  } 

  return (
    <div>
      <input 
        type='text' 
        value={inputValue} 
        onChange={(e)=> setInputValue(e.target.value)}
      />
      <br/>
      <button onClick={sendMessage}>Send message</button>
      <div>
        { message.map((msg,index)=> <p key={index}>{msg}</p>) }
      </div>
    </div>
  )
}

export default App
