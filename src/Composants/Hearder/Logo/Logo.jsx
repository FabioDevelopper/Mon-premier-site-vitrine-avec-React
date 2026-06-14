import React from 'react'
import './Logo.css'

export default function Logo({children,  className=""}) {
    const Image={image:"/image (1).jpg",title:"Fabiodel"}
  return (
    <>
       <div className={ ` flex logodiv items-center justify-center gap-4 w-[10vw] ${className}`}  >
          <img src={Image.image} alt={Image.title} className="logo"/>
          <h1 className="">{Image.title}</h1>
         </div>
    </>
  )
}
