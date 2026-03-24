import React from 'react'
import { useState } from 'react';

function ToDo() {
    let [Data,setData] = useState([
        {id:1,topic:"html",status:true},
        {id:2,topic:"css",status:true},
        {id:3,topic:"javascript",status:false},
        {id:4,topic:"react",status:false},
    ])
    function handleChange(id){
        let list=Data.map((obj1)=>
            obj1.id === id ? {...obj1, status:!obj1.status} : obj1
        )
        setData(list);
    }
    function hand(){
        let list
    }
  return (
    <div>
        <h1>ToDo List</h1>
    <ul>
        {
            Data.map((obj)=>
            <li key={obj.id}> 
                <h1>{obj.topic}</h1>
                <input type="checkbox" checked={obj.status}
                onChange={() => {handleChange(obj.id)}} />
                <button> Delete </button>
            </li>
            )
        }
    </ul>
    </div>
  )

}

export default ToDo