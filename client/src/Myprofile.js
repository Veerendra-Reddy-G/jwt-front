// import React,{useState, useContext,useEffect} from 'react'
// import {store} from "./App"
// import { Navigate } from 'react-router';
// import axios from 'axios';

// const Myprofile = () => {
//   const[token, setToken]=useContext(store);
//   const[data, setData]=useState(null)
// useEffect(()=>{

//   axios.get("http://localhost:5000/myprofile",{
//     headers:{
//       'x-token': token
//     }
//   }).then(res=>setData(res.data)).catch((err)=>console.log(err))

// },[]);

//   if(!token){
//     return <Navigate  to="/login" />
// }
//   return (
//     <div>
//       { data &&
//       <center>Welcome user: {data.username}</center>
//     }
//     </div>
//   )
// }

// export default Myprofile



import React, { useState, useContext, useEffect } from 'react'
import { store } from "./App"
import { Navigate } from 'react-router';
import axios from 'axios';

const Myprofile = () => {
    const [token, setToken] = useContext(store);
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_URL}/myprofile`, {
                    headers: {
                        'x-token': token
                    }
                });
                setData(response.data);
            } catch (err) {
                setError('Failed to load profile');
                console.log(err);
            } finally {
                setLoading(false);
            }
        };

        if (token) {
            fetchProfile();
        }
    }, [token]);

    if (!token) {
        return <Navigate to="/login" />
    }

    const getInitials = (name) => {
        return name ? name.split(' ').map(n => n[0]).join('').toUpperCase() : 'U';
    };

    return (
        <div className="container">
            <div className="profile-container">
                <h1 className="welcome-message">Welcome to Your Profile</h1>
                <div className="user-info">
                    {loading ? (
                        <div className="loading" style={{ margin: '20px auto' }}></div>
                    ) : error ? (
                        <div className="alert alert-error">{error}</div>
                    ) : data ? (
                        <>
                            <div className="user-avatar">
                                {getInitials(data.username)}
                            </div>
                            <div className="user-name">{data.username}</div>
                            <div className="user-email">{data.email}</div>
                            <div>
                            </div>
                        </>
                    ) : (
                        <div className="alert alert-error">No user data found</div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Myprofile;