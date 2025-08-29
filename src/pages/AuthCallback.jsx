import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

function AuthCallback() {
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const error = params.get('error');

        if (error) {
            console.error('OAuth Error during callback:', error);
            toast.error(error || 'Login failed.')
            navigate('/login?error=' + error);
        } else {
            toast.success('Login Successful.')
            navigate('/'); 
        }
    }, [location, navigate]); 

    return (
        <div>
            <p>Processing login...</p>
        </div>
    );
}

export default AuthCallback;