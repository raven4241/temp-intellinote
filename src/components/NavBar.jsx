import { useLocation, Link } from 'react-router-dom';
// import '../styles/NavBar.css';
import { useAuth } from '../hooks/AuthContext';
import Profile from './Profile';

function NavBar() {
  const location = useLocation();
  const { isAuthenticated, user } = useAuth();

  return (
    <nav className='flex justify-between py-[10px]'>
      <Link className="logo no-txt-decoration box-shadow-light" to="/">intelliNote</Link>
      <ul className='nav-links'>
        {/* Show Login/Signup only on the homepage and when logged out */}
        {location.pathname === '/' && (
          <>
            <li><Link to='/login' className="no-txt-decoration">Login</Link></li>
          </>
        )}

        {/* Show Profile icon only on profile pages and when logged in */}
        {isAuthenticated && user && location.pathname.startsWith('/profile/') && (
          <>
            <Profile />
          </>
        )}
      </ul>
    </nav>
  )
}

export default NavBar