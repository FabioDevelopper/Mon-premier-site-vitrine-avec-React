import React from 'react'
import './Compteuranime.css'
import { useEffect,useState } from 'react'

function Compteuranime({starts,title, icon: Icon}) {
  const [count,setCount]=useState(0);
  
  useEffect(()=>{
    
    const interval = setInterval(()=>{
      setCount((prev)=>{
        if(prev>=starts){
    clearInterval(interval);
    return starts;
  }
  return prev + 1;})
},20);
return ()=> clearInterval(interval);
},[]);

  return (
    <>
     
        <div className="compteur-paras w-[300px] h-[200px]  cursor-pointer m-5 flex gap-5  flex-col justify-center items-center"> 

            <span className='text-7xl text-red-400'>+ {count} </span>
            
            <p className="text-3xl flex justify-center gap-5 items-center">
              <Icon className='text-red-400 text-5xl' size={40}/>
              <strong>{title}</strong>
            </p> 
            
        </div>
     
        
    </>
  )
}

export default Compteuranime