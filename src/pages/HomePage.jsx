import '../styles/HomePage.css';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <main className='home-container'>
      <div className="hero">
        <div className="hero-top">
          Intelligent
        </div>
        <div className="hero-bottom">
          Workspace Your Notes Deserve.
          <Link className='explore-btn' to='/signup'>Explore</Link>
        </div>
        
      </div>
    </main>
  )
}

export default HomePage