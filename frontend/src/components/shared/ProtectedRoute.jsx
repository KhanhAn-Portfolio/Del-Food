import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext';
import { toast } from 'react-toastify';

const ProtectedRoute = ({ children, requiredRole }) => {
    const { token, userRole } = useContext(StoreContext);
    const location = useLocation();

    // Not logged in
    if (!token) {
        // We don't toast here to avoid spamming on initial load/refresh 
        // usually LoginPopup will show up
        return <Navigate to="/" state={{ from: location }} replace />;
    }

    // Role check
    if (requiredRole && userRole !== requiredRole) {
        toast.error(`Access denied. ${requiredRole.charAt(0).toUpperCase() + requiredRole.slice(1)} rights required.`);
        return <Navigate to="/" replace />;
    }

    return children;
};

export default ProtectedRoute;
