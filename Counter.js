import React from 'react'
import { useState } from 'react';

const Counter = () =>{
    let num=0;
function increment(){
    num++;
    console.log(num);
    setState(state+1);
}
let decrement =()=>{
    num--;
    console.log(num);
    setState(state-1);
}
let[state,setState]=useState(0);
  return (
    <div>
    <h1>{state}</h1>
    <button onClick={increment}>increment</button>
    <button onClick={decrement}>decrement</button>
    </div>
  )
}

export default  Counter