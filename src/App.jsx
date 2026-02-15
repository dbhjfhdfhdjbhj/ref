import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Cards from './components/Cards'
import { Square } from 'ldrs/react'
import 'ldrs/react/Square.css'

export default function App() {
 
 let [links, setLinks]=useState(['Home', 'About', 'News', 'Work'])
 let[users, setUsers]=useState(null) 

useEffect(()=>{

fetch('https://dummyjson.com/users')
.then(res => res.json())
.then(result=> setUsers(result.users));

},[])



  return (
  <>

   
  <Navbar links={links} logo='LOGO' />
<div className="users">
  {users && users.map((user)=><Cards key={user.id} user={user}/>)}
  {!users&&
  <div className="louder">
  <Square
  size="35"
  stroke="5"
  strokeLength="0.25"
  bgOpacity="0.1"
  speed="1.2"
  color="red" 
/>
</div>}
   </div>
  </>
  )
}
