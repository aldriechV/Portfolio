import { Link } from 'react-router-dom';
import './Landing.css';
import landingImage from '../../assets/image.jpg';

const Landing = () => {
  return (
    <section className="home">
      <div className="homeGrid">
        {/* Left: Intro, buttons, and social links */}
        <div className="homeContent">
          <div className="homeHeading">
            <h1>Hey, I'm Aldriech.</h1>
            <p className="homeRole">Full Stack Developer</p>
          </div>

          <p className="homeBio">
            I like designing practical apps, working with backend APIs, and
            managing and scaling systems cleanly.
          </p>

          <div className="homeButtons">
            <Link to="/projects" className="btn buttonPrimary">
              See my projects →
            </Link>
            <Link to="/contact" className="btn buttonSecondary">
              Say Hi!
            </Link>
          </div>

          <div className="homeSocials">
            <a
              href="https://github.com/aldriechV"
              target="_blank"
              rel="noreferrer"
            >
              github
            </a>
            <a
              href="https://www.linkedin.com/in/aldriech-villamor/"
              target="_blank"
              rel="noreferrer"
            >
              linkedin
            </a>
            <span>·</span>
            <span>santa ana, ca</span>
          </div>
        </div>
 
        {/* Right: Framed 4:5 portrait */}
        <figure className="homePhoto">
          <div className="homePhotoFrame">
            <img src={landingImage} alt="Aldriech at Osaka Castle" />
          </div>
          <figcaption>Osaka Castle, Japan</figcaption>
        </figure>
      </div>
    </section>
  );
};

export default Landing;