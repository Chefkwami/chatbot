import React from 'react'
import user from "../assets/user.png"
import robot from "../assets/robot.png"
import style from "../components/ChatMessage.module.css"

function ChatMessage({message, sender}) {
  if(sender === "robot"){
    return <div className={style.messageConRobot }>
      <p className={style.para}>{message}</p>
      <img className={style.image}   src={robot} alt='user-photo' />
    </div>
  }
  return (
    <div className={style.messageConUser}>
      <p className={style.para}>{message}</p>
      <img className={style.image}   src={user} alt='user-photo' />
    </div>
  )
}

export default ChatMessage