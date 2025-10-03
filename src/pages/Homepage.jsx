import React from 'react'
import Chatbot from '../components/Chatbot'
import ChatMessage from '../components/ChatMessage'

function Homepage() {
  return (
    <div>
      <Chatbot />
      <ChatMessage message="Hello" sender="user" />
      <ChatMessage message="Hi, how are you doing?" sender="robot" />
      <ChatMessage message="Very fine" sender="user" />
       <ChatMessage message="Good" sender="robot" />
    </div>
  )
}

export default Homepage