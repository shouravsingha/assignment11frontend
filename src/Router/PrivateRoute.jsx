import React, { useContext } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import { Navigate, useLocation } from "react-router-dom";

const PrivateRoute = ({children}) => {
    const {user, loading, roleLoading, userStatus} = useContext(AuthContext)
    const location = useLocation()
    
    
    if (loading || roleLoading) {
        return <div className="flex justify-center mt-20">
            <span className="loading loading-spinner loading-lg"></span>
        </div>
    }

    if (!user || !userStatus == 'blocked') {
        return <Navigate state={location.pathname} to="/login"></Navigate>;
    }

    return children;
};

export default PrivateRoute;