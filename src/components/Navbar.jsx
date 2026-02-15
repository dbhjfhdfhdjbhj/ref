import React, { useEffect, useRef, useState } from 'react'

export default function Navbar({links, logo, }) {

  // useEffect((),=>{
/*useEffect- нужен для того чтобы наш елемент отабказился один раз они каждые*/
  //console.log(working)
  
  // })
   
  // useRef- нужен для того чтобы взать элемент из jsx- 
  return (
     <>

    <nav className="nav">
      <a href="" className="logo">{logo}</a>
  <ul className="list">
    {links.map((link, i)=><li key={i}><a href="#!">{link}</a></li>)}
</ul>
      </nav>

      
      </>
  )
}
