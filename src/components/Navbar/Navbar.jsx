import './Navbar.css'

const Navbar = () => {

  return (
    <div className="navbar">

        <div> 
          <p>Aldriech.v </p>
        </div>

        <div className="nav-links">
          <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#contact">Contact Me</a></li>
          </ul>
        </div>
    </div>
  )
  
}

export default Navbar