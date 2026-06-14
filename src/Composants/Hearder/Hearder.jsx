import React from 'react'
import Logo from './Logo/Logo'
import Navbar from './navbar/Navbar'
import Seach from './Seach/Seach'

export default function Hearder() {
  return (
    <>
        <div className="heard z-40 flex justify-between  sticky top-0 items-center bg-blue-50 h-[5rem]">
            <Logo/>
            <Seach/>
            <Navbar/>
        </div>
    </>
  )
}
