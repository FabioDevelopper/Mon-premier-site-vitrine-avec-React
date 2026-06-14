import React from 'react'
import { useState,useEffect } from 'react'
import './Seachimage.css'
import { FaRegHeart } from "react-icons/fa";
import { IoShareSocial } from "react-icons/io5";
import { CiMenuKebab } from "react-icons/ci";

function Seachimage() {
    const [category,setCategory]=useState("Tous");
    const Images=
    [
        {id:0,title:"Salon meublé", image:"/image (1).jpg", category:"Santé",status:"Disponible"},
        {id:1,title:"Confiance absolue", image:"/image (4).jpg", category:"Informatique",status:" Non disponible"},
        {id:2,title:"Menu de qualité", image:"/image (3).jpg", category:"Informatique",status:"Disponible"},
        {id:3,title:"Appareils de haute gamme", image:"/image (5).jpg", category:"Service",status:"Non disponible"},
        {id:4,title:"Votre meilleur technicien ", image:"/image (10).jpg", category:"Service",status:"Disponible"},
        {id:5,title:"Pour  le Bien-être", image:"/image (12).jpg", category:"Santé",status:" Non disponible"}
    ]
    const FilterImage= category==="Tous"? Images : Images.filter((prefect)=> prefect.category===category)
  return (
        <>
            <div className="carte">
                <div className="categorytype flex justify-between items-center h-15 px-10 bg-blue-50">
                
                    <button onClick={()=> setCategory("Tous")} className='bg-red-400  cursor-pointer py-1 text-xl  text-white rounded-lg px-5  font-semibold  transition-all duration-300 hover:bg-gray-300 hover:text-black '>Tous</button>
                    <button onClick={()=> setCategory("Informatique")} className='bg-red-400  cursor-pointer py-1 text-xl  text-white rounded-lg px-5  font-semibold  transition-all duration-300 hover:bg-gray-300 hover:text-black' > Informatique</button>
                    <button onClick={()=> setCategory("Service")} className='bg-red-400  cursor-pointer py-1 text-xl  text-white rounded-lg px-5  font-semibold  transition-all duration-300 hover:bg-gray-300 hover:text-black' >Services</button>
                    <button onClick={()=> setCategory("Santé")} className='bg-red-400  cursor-pointer py-1 text-xl  text-white rounded-lg px-5  font-semibold  transition-all duration-300 hover:bg-gray-300 hover:text-black'>Santé</button>
                </div>
                <div className="imageall flex gap-3 justify-center items-center flex-wrap">
                    {FilterImage.map((prefect)=> (
                        <div className='prefet shadow-md hover:shadox-xl transition duration-300' key={prefect.id}>
                            <div className="photo"><img src={prefect.image} alt={prefect.title}  className='w-[400px] cursor-pointer mypiture '/></div>
                            
                            <p className='text-xl font-semibold mt-2 px-[10px]'>{prefect.title}</p>
                        <div className="details flex justify-between items-center mt-2 px-[10px]">
                            <p className={`statut text-lg ${prefect.status === "Disponible" ? "text-green-600" : "text-red-600"}`}> {prefect.status} </p>
                            <p className="loveicon flex justify-between items-center gap-5">
                                
                                <span className='icon'><FaRegHeart /></span>
                                <span><IoShareSocial /></span>
                                <span><CiMenuKebab /></span>
                                
                            </p>
                        </div>
                        </div>
                        )
                        
                    )}
                </div>
            
            </div>

       </>
  )
}

export default Seachimage