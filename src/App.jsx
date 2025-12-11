import React, { use, useReducer, useState } from 'react'
import Second from './Component/Second'
import Thrid from './Component/Thrid'
import './App.css'
import Messege from './Component/Messege'
import {Todoitemconstext} from './Store/Datastore'
import First from './Component/First'

const todoappreducer = (currtodoitem,action)=>{
  
     let newadditem = currtodoitem
     console.log(currtodoitem)
   if(action.type=== 'NEW_ITEM'){
     newadditem = [...currtodoitem,{item:action.payload.additem,date:action.payload.duedate}]
    console.log(currtodoitem)
   }
   else if (action.type === "delete_item"){
     newadditem =currtodoitem.filter((itm) =>itm.item !== action.payload.additem 
   )
   }
    return newadditem
}
const App = () => {
 
  // const [todoapp,settodoapp] = useState([])
  const [todoapp,dispatchtodoitem]= useReducer(todoappreducer,[])

  const addnewitem = (additem,duedate)=>{
    const actionitem = {
      type : 'NEW_ITEM',
     payload:{
       additem:additem,
      duedate:duedate
     } 
    }
    dispatchtodoitem(actionitem)
  // const newadditem = [...todoapp,{item:additem,date:duedate}]
  // settodoapp(newadditem)
  }
  const deleteitem = (itemdelete,index)=>{
     const actiondelete = {
      type : 'delete_item',
     payload:{
       additem:itemdelete,
      
     } 
    }
    dispatchtodoitem(actiondelete)
  //   const newallitem = todoapp.filter((itm) =>itm.item !== itemdelete 

  // ) 
  // settodoapp(newallitem)
  }
  // const defultetodoitems = [{item:"lalu",date:"khh"}];
  return (
   
  <Todoitemconstext.Provider value={{todoitem:todoapp,addnewitem:addnewitem,deleteitem:deleteitem}}>
    <center classNameName='center'>
     <First/>
      <div classNameName="container">
   <div lassName='marg'>
        < Messege />
       <Second  />

      <Thrid  />
     
   </div>
</div>

<br />
  
    </center>
    
    </Todoitemconstext.Provider> 
  )
}

export default App