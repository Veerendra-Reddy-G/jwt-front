// import React,{useState,useContext} from 'react'
// import axios from "axios" 
// import {store} from "./App"
// import { Navigate } from 'react-router';

// const Login = () => {

//     const[token, setToken]=useContext(store);
//     const [formData, setFormData] = useState({
         
//         email: '',
//         password: '',
       
//       });
//       const {email,password} = formData;
  
//   const onChange = (e) =>
//   setFormData({ ...formData, [e.target.name]: e.target.value });

//     const onSubmit = async (e) => {
//     e.preventDefault();
//    axios.post("http://localhost:5000/login",formData).then(
   
//        res=>setToken(res.data.token)
       
       
//    )
//     };

//     if(token){
//         return <Navigate  to="/myprofile" />
//     }
    
//     return (
          
//             <div>
//                 <center>
//             <div class="card-header">
//                 Login
//             </div>
//             <div class="card-body mr-auto ml-auto">

//             <form onSubmit={onSubmit} autoComplete="on">
                
//             <div class="form-row">
//                 <div class="form-group col-md-12">
//                 <label for="inputEmail4">Email</label>
//                 <input type="email" class="form-control"  name='email' value={email} onChange={onChange} id="inputEmail4" placeholder="Email" />
//                 </div>
//             </div>

//             <div class="form-row">
                
//             <div class="form-group col-md-6">
//                 <label for="inputPassword4">Password</label>
//                 <input type="password" class="form-control"  name='password' value={password} onChange={onChange} id="inputPassword4" placeholder="Password" />
//                 </div>
                 
//             </div>

//            <div class="form-group">
//                 <div class="form-check">
//                 <button type="submit"  value="login">Login</button>

//                 </div>
//             </div>
//              </form>

//             </div>
//             </center>
//             </div>
            
        
//     )
// }

// export default Login

 
import React, { useState, useContext } from 'react'
import axios from "axios" 
import { store } from "./App"
import { Navigate } from 'react-router';

const Login = () => {
    const [token, setToken] = useContext(store);
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const { email, password } = formData;

    const validateForm = () => {
        const newErrors = {};

        // Email validation
        if (!email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = 'Email is invalid';
        }

        // Password validation
        if (!password) {
            newErrors.password = 'Password is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const onChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        // Clear error when user starts typing
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: '' });
        }
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }

        setLoading(true);

        try {
            const response = await axios.post(
                `${process.env.REACT_APP_API_URL}/login`, 
                formData
                ); setToken(response.data.token);
        } catch (error) {
            alert(error.response?.data || 'Login failed');
            setErrors({ 
                submit: error.response?.data || 'Invalid credentials' 
            });
        } finally {
            setLoading(false);
        }
    };

    if (token) {
        return <Navigate to="/myprofile" />
    }

    return (
        <div className="container">
            <div className="card" style={{ maxWidth: '500px' }}>
                <div className="card-header">
                    Welcome Back
                </div>
                <div className="card-body">
                    {errors.submit && (
                        <div className="alert alert-error">
                            {errors.submit}
                        </div>
                    )}
                    <form onSubmit={onSubmit} autoComplete="on" className="form-container">
                        <div className="form-group">
                            <label className="form-label">Email</label>
                            <input 
                                type="email" 
                                className={`form-control ${errors.email ? 'error' : ''}`}
                                name='email' 
                                value={email} 
                                onChange={onChange}
                                placeholder="Enter your email" 
                            />
                            {errors.email && <span className="error-message">{errors.email}</span>}
                        </div>

                        <div className="form-group">
                            <label className="form-label">Password</label>
                            <input 
                                type="password" 
                                className={`form-control ${errors.password ? 'error' : ''}`}
                                name='password' 
                                value={password} 
                                onChange={onChange}
                                placeholder="Enter your password" 
                            />
                            {errors.password && <span className="error-message">{errors.password}</span>}
                        </div>
                         <button 
                            type="submit" 
                            className="btn btn-primary" 
                            disabled={loading}
                        >
                            {loading && <div className="loading"></div>}
                            {loading ? 'Signing In...' : 'Sign In'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Login;