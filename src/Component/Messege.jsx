import React, { useContext } from 'react'
import {Todoitemconstext} from '../Store/Datastore'
import "../App.css"
function Messege() {
  const todoitemm =useContext(Todoitemconstext)
  const todoitem = todoitemm.todoitem

  return (
    
         todoitem.length === 0 && <  img classNameName='img' src="https://www.shutterstock.com/image-vector/enjoy-your-day-speech-bubble-260nw-1308628069.jpg" alt="" />

  )
}

export default Messege