import '../styles/ProfilePage.css'
import { User, LogOut } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/AuthContext';
import toast from 'react-hot-toast';
import { signOut } from 'firebase/auth';
import { gauth } from '../firebase_config/f_config';

function Profile() {
    const { isAuthenticated, user } = useAuth();

    async function handlelogout() {
        if (isAuthenticated) {
            localStorage.removeItem('id');
            try {
                signOut(gauth);
                const response = await fetch('https://intellinote.atharvadeore.me/api/auth/logout', {
                    method: 'POST',
                    credentials: 'include',
                })
                const data = await response.json();
                if (response.ok) {
                    window.location.href = '/'
                    toast.success(data.message || 'Logged Out Successfully.')
                } else {
                    toast.error(data.message || 'Logout failed. Please check your credentials.');
                }
            } catch (error) {
                toast.error('Failed to connect to the server. Please check your connection or try again later.');
            }
        }
    }

    return (
        <>
            <Link to={`/profile/${user.id}`} className="profile-icon">
                <User />
            </Link>
            <button onClick={handlelogout} className="round-ico profile-icon">
                <LogOut />
            </button>
        </>
    )
}

export default Profile