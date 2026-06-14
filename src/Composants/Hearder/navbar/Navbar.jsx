import React from 'react'
import './Navbar.css'

export default function Navbar () {
    const Navbar=[
        {id:0, nameli:'Accueil'},
        {id:1, nameli:'Nos Services'},
        {id:2, nameli:'A Propos'},
        {id:3, nameli:'Contact'},]
  return (
    <>
        <div className='Nav w-[50vw]'>
            <ul className='nav-ul flex justify-between items-center  '>
              {Navbar.map((Navbars)=> (
                <li key={Navbars.id }>
                    <a href="#">{Navbars.nameli}</a>
                </li>))}
            </ul>

            

        </div>
    </>
  )
}
