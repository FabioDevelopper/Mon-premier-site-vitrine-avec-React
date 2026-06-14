import React from 'react'
import Compteuranime from '../compteur-anime/Compteuranime'
import { FaBriefcase, FaGlobe, FaBuilding, FaCalendar} from "react-icons/fa";

function Allcompteur() {
  return (
    <div className='flex justify-center items-center h-[300px] bg-blue-50'>
        
      <Compteuranime  icon={FaBriefcase}  starts={250} title={"Experiences"}/>
      <Compteuranime   icon={FaGlobe} starts={200} title={"sites déployés"}/>
      <Compteuranime   icon={FaBuilding} starts={300} title={"Centres "}/>
      <Compteuranime   icon={FaCalendar} starts={11} title={" Ans de carrière"}/>
    </div>
         
        
  )
}

export default Allcompteur