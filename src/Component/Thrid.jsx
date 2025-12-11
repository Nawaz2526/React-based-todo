import React, { useContext } from 'react'
import {Todoitemconstext} from '../Store/Datastore'


const Thrid = () => {
const todoitemm =useContext(Todoitemconstext)
 const todoitem = todoitemm.todoitem
 const  ondeleteclick = todoitemm.deleteitem
  console.log(todoitem)
  return (
    <div>
      {todoitem.map((t, index) => (
        <div key={index} className="row kg-row">
          <div className="col-5">{t.item}</div>
          <div className="col-3">{t.date}</div>
          <div className="col-2">
            <button type="button" className="btn btn-danger" onClick={()=>ondeleteclick(t.item,index)}>DELETE</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Thrid;