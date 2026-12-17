import './index.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
// Component Imports
import Navbar from './components/Navbar/Navbar'
import Card from './components/ProjectCards/Card'
import { projects } from './components/ProjectCards/Projects'
import Contact from './components/ContactMe/Contact'
import Landing from './components/Landing/Landing'

function HomePage() {
  return (
    <div className='home' id='home'>
      <Landing />
    </div>
  )
}

function ProjectsPage() {
  return (
    <div>
      <h1 className='projects' align='center' id='projects'>Projects</h1>
      <div className='projects-grid'> 
        {projects.map((project, index) => (
          <Card key = {index} experience={project} />
        ))}
      </div>
    </div>
  );
}

function ContactPage() {
  return (
    <div>
      <h1 className="contact" align="center" id="contact">Contact Me</h1>
      <Contact />
    </div>
  );
}

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;