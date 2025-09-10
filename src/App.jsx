import { useState,useEffect } from 'react'
import './App.css'

function App() {
  let [color,setcolor]=useState(true)
  function changecolor(){
    setcolor(c=>c==="white"?"black":"white")
  }
  return(<div className='change' style={{background:color,height:"100vh",width:"100vw"}}>
    <button  onClick={changecolor}>change</button>
</div>
  );
}


export default App
