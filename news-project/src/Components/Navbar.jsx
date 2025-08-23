import { useState } from "react"
import React from "react";
  
  
function Navbar({setCategory}) {
    const [input,setinput]=useState(""); 
 
  
  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-body-tertiary" data-bs-theme="dark">
      <div className="container-fluid">
      <a className="navbar-brand" href="#"><span className='badge bg-light text-dark fs-4'>NewsMag</span></a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
     <span className="navbar-toggler-icon"></span>
      </button>
    <div className="collapse navbar-collapse" id="navbarNavAltMarkup">
      <div className="navbar-nav">
        <form className="d-flex" role="search">
        <input className="form-control me-2" type="search" placeholder="Search for caterogy" aria-label="Search" onChange={(event)=>{setinput(event.target.value)}} />
        <button onClick={()=>{
           setCategory(input);
        }} className="btn btn-outline-success" type="submit">Search</button>
      </form>
      </div>
    </div>
  </div>
</nav>
    </div>
  )
}

export default Navbar