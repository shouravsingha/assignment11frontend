import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithPopup } from 'firebase/auth';
import React, { createContext, useEffect, useState } from 'react';
import auth from '../Firebase/Firebase.config';
import axios from 'axios';


// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext();

const googleProvider = new GoogleAuthProvider
const AuthProvider = ({children}) => {

    const [loading, setLoading] = useState(true)
    const [roleLoading, setRoleLoading] = useState(true)
    const [user, setUser] = useState(null)
    const [role, setRole] = useState('')
    const [userStatus, setUserStatus] = useState('')


    const registerWithEmailPassword = (email, password)=>{
        
        
        return createUserWithEmailAndPassword(auth, email, password)
    }

     const handleGoogleSignIn = () => {
            return signInWithPopup(auth, googleProvider)   
    }

    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth, (currentUser)=>{
            setUser(currentUser)
            setLoading(false)
            console.log(currentUser);
            
        })
        return () =>{
            unsubscribe()
        }
    },[])

    useEffect(() => {
        if(!user) return
        axios.get(`https://assignment11backend.vercel.app/users/role/${user.email}`)
            .then(res => {
                setRole(res.data.role);
                setUserStatus(res.data.status)
                setRoleLoading(false)

            })
    },[user])

    const authData = {
        registerWithEmailPassword,
        setUser,
        user,
        loading,
        setLoading,
        handleGoogleSignIn,
        role,
        roleLoading,
        userStatus
    }
    return (
        <AuthContext value={authData}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;