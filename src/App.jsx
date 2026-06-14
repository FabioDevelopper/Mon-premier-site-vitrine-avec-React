import { useState } from 'react'
import { OTPGenerator } from './Composants/Compteur/Compteur'
import Hearder from './Composants/Hearder/Hearder'
import Footer from './Composants/Footer/Footer'
import Allcompteur from './Composants/Compteur/Compteurs/Allcompteur'
import Accueil from './Composants/Contenu/Sectionbienvenue/Accueil'
import Seachimage from './Composants/Contenu/Seachimage/Seachimage'
import Apropos from './Composants/Contenu/Apropos/Apropos'

function App() {
 

  return (
    <>
      
      <Hearder/>
      <Accueil/>
      <Seachimage/> 
      <Apropos/>
      <Allcompteur/>
      <Footer/>
       

       
    </>
      
  )
}

export default App
