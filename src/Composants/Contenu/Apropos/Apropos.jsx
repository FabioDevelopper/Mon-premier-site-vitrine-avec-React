import React from 'react'
import Articleleft from '../Apropos/Articleleft/Articleleft'
import Articlerigth from './Articlerigth/Articlerigth'


function Apropos() {
  return (
    <>
        <div className="article flex justify-center items-center py-5 flex-wrap">
            <Articleleft/>
            <Articlerigth/>
         </div>
    </>
  )
 
}

export default Apropos