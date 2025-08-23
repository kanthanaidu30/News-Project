 import { useState } from 'react'
import Navbar from './Components/Navbar'
import Newsboard from './Components/Newsboard'
 
 function App(){
  const [category,setCaterogy]=useState("general");
  
   
   return (
     <div>
        <Navbar setCaterogy={setCaterogy}/>
        <Newsboard category={category}/>
     </div>
   )
 }
 
 export default App