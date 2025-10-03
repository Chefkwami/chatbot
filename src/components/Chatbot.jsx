import React from 'react'
import style from "../components/Chatbot.module.css"

function Chatbot() {
  return (
    <div className={style.container}>
      <input  className={style.input}  placeholder='Send a message to chatbot'/>
      <button className={style.button}>Send</button>
    </div>
  )
}

export default Chatbot