import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/AuthContext';

const ProtectedRoute = () => {
    const { isAuthenticated, isLoading } = useAuth()
    if (isLoading) {
        return <div style={{textAlign: 'center'}}>Loading...</div>;
    }

    return isAuthenticated ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoute;