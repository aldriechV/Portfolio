import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';

export default function Navbar(){
  const linkClass = ({ isActive }) =>
    isActive ? 'nav-link active' : 'nav-link';

  return (
    <header className="navbar">
      <nav className="navbar-inner">
        <Link to="/" className='nav-brand'>
          aldriech.
        </Link>

          <div className="nav-links">
            <NavLink to="/" end className={linkClass}>
              home
            </NavLink>

             <NavLink to="/projects" end className={linkClass}>
              projects
            </NavLink>

             <NavLink to="/experience" end className={linkClass}>
              experience
            </NavLink>

             <NavLink to="/contact" end className={linkClass}>
              contact
            </NavLink>

             <a href="/resume.pdf"
             target="_blank"
             rel="noreferrer"
             className="nav-link"
             >
              resume
             </a>

          </div>
        </nav>
    </header>
  ); 
}