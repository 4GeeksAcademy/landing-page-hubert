import React from "react";

const footerStyle = {
  height: '200px'
}
const margin = {
  margin:'auto'
}


const Footer = () => {

    return (

   <nav className="navbar bg-body-secondary mt-4">
  <div className="container-fluid" style={footerStyle}>
    <span className="navbar-text fs-3" style={margin} >
      Navbar text with an inline element
    </span>
  </div>
</nav>

    )
}

export default Footer