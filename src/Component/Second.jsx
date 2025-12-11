import React, { useState,useRef,useContext } from 'react'
import {Todoitemconstext} from '../Store/Datastore'
const Second = () => {
  const todoitemm =useContext(Todoitemconstext)
  const onevent = todoitemm.addnewitem
  const refitem = useRef()
  const refdate = useRef()
  // const [additem,setitem]=useState()
  // const[duedate,setduedate] = useState()
//   const handlenamechane = (event)=>{
//    setitem(event.target.value)

//   }
//   const handleduedate =(event)=>{
// setduedate(event.target.value)

//   }
 const handlebuttonclick = ()=>{
  const additem = refitem.current.value
  const duedate = refdate.current.value
  onevent(additem,duedate)
  refitem.current.value = ''
  refdate.current.value=''

  // setitem("");
  // setduedate("");
 }
  return (
<div>
    <div className="row kg-row">
    <div className="col-5">
      <input ref ={refitem}type="text" placeholder='Enter task'
      // value={additem} 
      // onChange={handlenamechane}
         />
    </div>
    <div className="col-3">
      <input ref ={refdate} type="date"
      //  onChange={handleduedate}
      //  value={duedate}
       />
    </div>
    <div className="col-2">
      <button type="button" className="btn btn-success"
      onClick={handlebuttonclick}>ADD</button>
    </div>
</div>
</div>
  )
}

export default Second