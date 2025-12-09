import { NavLink } from "react-router";


export default function 

() {
  return (
   <>
   
   
   <nav className="navbar navbar-expand-lg  bg-Blue-Gray fixed-top p-4 ">
  <div className="container">
    <NavLink className="navbar-brand fs-1 fw-bold text-white " to="#">Start Framework</NavLink>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <NavLink className="nav-link  text-uppercase fw-bold   px-3 fs-6 text-white " aria-current="page" to="/about">About</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link text-uppercase fw-bold px-3 fs-6 text-white " aria-current="page" to="/portfoilo">Fortfoilo</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link text-uppercase fw-bold px-3 fs-6  text-white " aria-current="page" to="/contact">contact</NavLink>
        </li>
        
      
     
     
      </ul>
      
    </div>
  </div>
</nav>

   </>
  )
}
