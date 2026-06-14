import React from 'react'
import './Seach.css'
import { FaSearch } from "react-icons/fa";

function Seach() {
  return (
     <> 
        <div className='inputfath relative'>
            <FaSearch className='absolute left-3 top-3' />
            <input type="text" placeholder='Rechercher....' className='inputtext '
            />
            

        </div>
    </>
  )
}

export default Seach