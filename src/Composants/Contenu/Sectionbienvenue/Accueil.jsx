import React, { useEffect } from 'react'
import './Accueil.css'
import { useState } from 'react'



export default function Accueil() {
  const [indexpiture, setIndexpiture]= useState(0);
  const Images=[
    {image:"/image (5).jpg", title:"Bienvenue chez nous",description:"Nous proposons des solutions innovantes. " },
    {image:"/image (3).jpg", title:"Des experts à votre service",description:"Une équipe qualifiée pour vos projets." },
    {image:"/image (1).jpg", title:"Partenaires de Confiance",description:"Plusieurs années d'expérience." },
  ]
  
    useEffect(()=>{
      const interval=setInterval(() => {
        setIndexpiture((prev)=>(prev +1) % Images.length);

      },5000);
      return()=> clearInterval(interval)
    },[Images.length]);
    
   return (
    <>
      <div className=" flex justify-center h-[80vh] items-center bg-cover bg-center transition-all duration-800 ease-in-out  text-white" style={{backgroundImage: `url("${(Images[indexpiture].image)}")` }}>
        <div className="accueil-contener flex flex-col   rounded-lg shadow-lg bg-black/40 justify-center items-center w-[500px] h-[200px]" >
          <h1 className='text-4xl font-bold mb-2 text-white-800 '>{Images[indexpiture].title}</h1>
          <p>{Images[indexpiture].description}</p>
        </div>
        
        
  
      </div>

    </>
  )
}
