import React from 'react'
import './Footer.css'
import Logo from '../Hearder/Logo/Logo'



function Footer() {
  return (
    <>
        <div className="allfoot bg-blue-50 mt-2">
          <div className="cal-foot  flex flex-wrap gap-3 grid grid-cols-4">
            <div className="para-foot flex flex-col   p-10 items-start ">
              <Logo className="text-2xl"/>
              <p className='my-2'>Très avançé dans les technologies pour le developpement web. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quas, inventore. Officia ut perferendis praesentium, harum necessitatibus vero sequi illum obcaecati debitis. Ipsa quod pariatur assumenda voluptate sint, tenetur eaque nulla. </p>
            </div>
            <div className="links flex flex-col   p-4 items-start ">
              <h3 className='text-3xl'><a href="#">Liens utiles</a></h3>
              <a href="#"className='my-2'>Accueil</a>
              <a href="#"className='my-2'>Nos Services</a>
              <a href="#"className='my-2'>A propos</a>
              <a href="#"className='my-2'>Contact</a>
            </div>
            <div className="linknet flex flex-col    p-4 items-start ">
              <h3 className='text-3xl'><a href="#">Nos réseaux</a></h3>
              <a href="#" className='my-2'>Whatsapp</a>
              <a href="#"className='my-2'>Facebook</a>
              <a href="#"className='my-2'>Instargram</a>
              <a href="#"className='my-2'>Lomé,adidogomé rue LoLo</a>


            </div>
            <div className="newletters flex flex-col    p-4 items-start ">
              <h3 className=' text-3xl'><a href="#">Newletters</a></h3>
              <form data-netlify="true" action="#" name="Contact" className='flex flex-col   items-start'>
                <div className="input-label">
                  <label htmlFor="name">Nom complet <span className='text-red-500'>*</span></label>
                  <input type="text" id='name' name="nom"className='my-2 px-4 outline-none  w-3/4  border-1 h-8 rounded-xl'   required/>
                </div>
                <div className="input-label">
                  <label htmlFor="email">Adresse email<span className='text-red-500 '>*</span></label>
                  <input type="email" id="email" name="email" className=' my-2  px-4 outline-none  w-3/4  border-1 h-8 rounded-xl' placeholder='fabrigaskpogo1427@gmail.com' required/>
                </div>
                <input type="submit" name="submit" value="Envoyez" className=' my-2 cursor-pointer  w-3/4 border-1 h-8 rounded-xl bg-red-400 ' />
              </form>

            </div>
          </div>
          <hr />
          <div className="copyright flex justify-center items-center my-4">
            <p className='text-sm p-3'> &copy; Copyright {new Date().getFullYear()} &bull; Conçu et développé par Fabiodeltech. Tous droits réservés.</p>
          </div>
        </div>
        
    </>
  )
}

export default Footer