import React from 'react'
import './Contact.css'
import { FaWhatsapp, FaLocationDot  } from "react-icons/fa6";
import { MdOutlineFacebook , MdAttachEmail } from "react-icons/md";
import { FaTiktok, FaInstagram } from "react-icons/fa";
import { TbWorld } from "react-icons/tb";
import { LuPhoneCall } from "react-icons/lu";


function Contact() {
  return (
    <>  
         <h3 className='text-xl text-center py-4 px-4'>Appelez-nous, envoyez-nous un message ? ou retrouvez-nous sur les réseaux sociaux</h3>
                
        <div className="sectioncontact flex gap-5 justify-center items-center">
            <div className=" w-1/2 cursor-pointer  m-2 rounded-xl flex gap-5  flex-col justify-center items-center"> 

                
                <p className="text-xl flex justify-center flex-col border-1 py-4 px-5 rounded-xl gap-5 items-center w-full">
                    <FaLocationDot className='text-5xl text-red-400' />
                    <strong>Adresse</strong>
                  <span>Adidogomé,Amadahomé, Togo</span>
                </p>
                <div className="calmail flex justify-center gap-5 items-center">
                    <p className="text-xl flex justify-center rounded-xl flex-col border-1 py-4 px-5 gap-5 items-center">
                       <LuPhoneCall className='text-5xl text-red-400' />
                       <strong>Appellez-nous</strong>
                       <span>93 66 15 85 / 99 36 90 62</span>
                    </p>
                    <p className="text-xl flex justify-center rounded-xl flex-col border-1 py-4 px-5 gap-5 items-center">
                    <TbWorld className='text-5xl text-red-400' />
                    <strong>Réseaux sociaux</strong>
                  <span className='flex justify-center gap-5 items-center'> <a href="#"><FaWhatsapp className='text-4xl text-green-600' /></a> <a href="#"><MdOutlineFacebook className='text-4xl text-blue-600'  /> </a> <a href="#"><FaTiktok  className='text-4xl text-rose-600' /></a> <a href="#"><FaInstagram className='text-4xl text-orange-600'  /></a></span>
                  </p>
                    
                </div>
                
                
                <p className="text-xl flex justify-center rounded-xl flex-col border-1 py-4 px-5 gap-5 items-center w-full">
                        <MdAttachEmail className='text-5xl text-red-400' />
                        <strong>Email</strong>
                        <span>fabrigaskpogo1427@gmail.com</span>
                </p> 
            
            
           </div>

            <div className="form-cart w-1/2 m-2 rounded-xl">
                    <h2 className="h2 text-5xl py-3 m-0">Ecrivez-nous ici</h2>
                    <p className='text-red-400 text-xl py-1'>Les informations suivantes sont requises</p>
                    <form className="formulaire "  data-netlify="true" action="#" name="Contact">
                        <label htmlFor="name" className='text-black py-3'>Votre Nom complet<span className='text-red-500 '> * </span></label>
                        <input type="text" id="name" placeholder="Exemple: Fabio Dell" required/>
                        <label htmlFor="email" className='text-black py-3'>Votre votre adresse email<span className='text-red-500 '> * </span> </label>
                        <input type="email" id="email" placeholder="exemple@gmail.com" required/>
                        <label htmlFor="text" className='text-black py-3'>Objet <span className='text-red-500 '> * </span></label>
                        <input type="text" id="text" placeholder="Demande de renseignement sur la societé"/>
                        <label htmlFor="message" className='text-black py-3'>Votre Message  <span className='text-red-500 '> * </span></label>
                        <textarea name="message" id="message" placeholder="Bonjour.............." required></textarea>
                        <input type="submit" id="send" value="Envoyer " className=' my-2 cursor-pointer  w-full border-1 h-8 rounded-xl bg-red-400 '/>
                    </form>
            </div>
        </div>
    </>
  )
}

export default Contact