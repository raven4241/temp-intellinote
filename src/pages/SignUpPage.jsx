import '../styles/LoginPage.css'
import Divider from '../components/Divider'
import { Link, useNavigate } from 'react-router-dom'
import { X } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { useAuth } from '../hooks/AuthContext'
import { signInWithPopup } from 'firebase/auth';
import { gauth, googleProvider } from '../firebase_config/f_config'

function SignUpPage() {
    const SERVER = import.meta.env.VITE_API_BASE_URL
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleOauth = async (event) => {
        event.preventDefault();
        setLoading(true);

        const response = await signInWithPopup(gauth, googleProvider)
        if (response) {
            try {
                const resp_tok = await fetch(`${SERVER}/api/auth/checktoken/${response['user']['accessToken']}`)
                const data = await resp_tok.json();
                login(data)
                if (resp_tok.ok) {
                    navigate(`/profile/${data.id}`)
                    toast.success('Login successful!');
                }
            } catch (e) {
                console.error(e)
                navigate('/login')
                toast.error('Login failed. Please try again.');
            } finally {
                setLoading(false)
            }
        }
    }

    const handleSubmit = async (event) => {

        event.preventDefault();

        setLoading(true);

        if (!email || !password) {
            toast.error('Please enter both email and password.');
            setLoading(false);
            return;
        }

        try {
            const response = await fetch(`${SERVER}/api/auth/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify({ email, password }),
            })
            const data = await response.json();
            if (response.status == 409) {
                toast.error(data.message || 'User Already Exists.');
                setLoading(false);
                return;
            }
            if (response.ok) {
                login(data);
                toast.success(data.message || 'Registration successful!');
                navigate(`/profile/${data.id}`)
            } else {
                toast.error(data.message || 'Registration failed.');
            }
        } catch (error) {
            toast.error('Failed to connect to the server. Please check your connection or try again later.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            <Link to='/' className="close-btn">
                <X />
            </Link>
            <div className="login-page">
                <div className="login-main">
                    <h3 className="title">Sign Up</h3>
                    <Divider />
                    <form  >
                        <div className="form-group">
                            <label htmlFor="email" >Email:</label>
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                placeholder="Enter your email"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="password" >Password:</label>
                            <input
                                type="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                placeholder="Enter your password"
                            />
                        </div>
                        <button type="submit" onClick={handleSubmit} disabled={loading} className="login-button">
                            Sign Up
                        </button>
                        <span className="signup-link">
                            Already have an account? <Link to='/login'>Login</Link>
                        </span>
                    </form>
                    <Divider />
                    <button onClick={handleOauth} disabled={loading} className="oauth-button">
                        Sign in with Google
                        <svg
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M15.68 8.18182C15.68 7.61455 15.6291 7.06909 15.5345 6.54545H8V9.64364H12.3055C12.1164 10.64 11.5491 11.4836 10.6982 12.0509V14.0655H13.2945C14.8073 12.6691 15.68 10.6182 15.68 8.18182Z"
                                fill="#4285F4"
                            />
                            <path
                                d="M8 16C10.16 16 11.9709 15.2873 13.2945 14.0655L10.6982 12.0509C9.98545 12.5309 9.07636 12.8218 8 12.8218C5.92 12.8218 4.15273 11.4182 3.52 9.52727H0.858182V11.5927C2.17455 14.2036 4.87273 16 8 16Z"
                                fill="#34A853"
                            />
                            <path
                                d="M3.52 9.52C3.36 9.04 3.26545 8.53091 3.26545 8C3.26545 7.46909 3.36 6.96 3.52 6.48V4.41455H0.858182C0.312727 5.49091 0 6.70545 0 8C0 9.29455 0.312727 10.5091 0.858182 11.5855L2.93091 9.97091L3.52 9.52Z"
                                fill="#FBBC05"
                            />
                            <path
                                d="M8 3.18545C9.17818 3.18545 10.2255 3.59273 11.0618 4.37818L13.3527 2.08727C11.9636 0.792727 10.16 0 8 0C4.87273 0 2.17455 1.79636 0.858182 4.41455L3.52 6.48C4.15273 4.58909 5.92 3.18545 8 3.18545Z"
                                fill="#EA4335"
                            />
                        </svg>
                    </button>
                </div>
            </div>
        </>
    )
}

export default SignUpPage