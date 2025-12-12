import React, { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [chats, setChats] = useState([]) // Empezamos vacíos
  const [selectedChatId, setSelectedChatId] = useState(null)
  const [inputText, setInputText] = useState('')

  // TU URL DE RENDER (La del Backend)
  const API_URL = 'https://oxigeno-backend.onrender.com'; 

  // 1. Función para pedir los mensajes reales al servidor
  const fetchMessages = async () => {
    try {
      const response = await fetch(`${API_URL}/whatsapp/messages`);
      const data = await response.json();
      
      // El backend ya devuelve los chats agrupados con mensajes
      if (Array.isArray(data)) {
        setChats(data);
      }
    } catch (error) {
      console.error("Error buscando mensajes:", error);
    }
  };

  // 2. Automáticamente pedir mensajes cada 3 segundos (Polling)
  useEffect(() => {
    fetchMessages(); // Pedir apenas carga
    const interval = setInterval(fetchMessages, 3000); // Pedir cada 3 segundos
    return () => clearInterval(interval);
  }, []);

  const activeChat = chats.find(c => c.id === selectedChatId)

  // Función para ENVIAR (Visualmente por ahora, luego conectaremos la API de envío)
  const handleSend = () => {
    if (inputText.trim() === '') return;
    // Aquí luego pondremos la lógica para enviar a Meta real
    setInputText(''); 
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleSend();
  }

  return (
    <div className="container">
      <div className="sidebar">
        <div className="sidebar-header">Oxígeno Inbox (En Vivo)</div>
        <div className="contact-list">
          {chats.length === 0 && (
            <div style={{padding: 20, color: '#666'}}>Esperando mensajes...</div>
          )}
          
          {chats.map((chat) => (
            <div 
              key={chat.id} 
              className="contact-item"
              style={{ backgroundColor: selectedChatId === chat.id ? '#e9edef' : '' }}
              onClick={() => setSelectedChatId(chat.id)}
            >
              <div className="contact-name">{chat.name}</div>
              <div className="contact-last-msg">
                {chat.messages[chat.messages.length - 1]?.text}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="chat-area">
        {activeChat ? (
          <>
            <div className="chat-header">{activeChat.name}</div>
            <div className="messages-box">
              {activeChat.messages.map((msg, index) => (
                <div 
                  key={index} 
                  className={`message-bubble ${msg.isMe ? 'my-message' : 'client-message'}`}
                >
                  {msg.text}
                </div>
              ))}
            </div>
            <div className="input-area">
              <input 
                type="text" 
                placeholder="Escribe un mensaje..." 
                className="chat-input"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={handleKeyPress}
              />
              <button className="send-btn" onClick={handleSend}>Enviar</button>
            </div>
          </>
        ) : (
          <div className="placeholder-text">
            {chats.length > 0 ? 'Selecciona un chat' : 'Esperando que alguien escriba...'}
          </div>
        )}
      </div>
    </div>
  )
}

export default App
