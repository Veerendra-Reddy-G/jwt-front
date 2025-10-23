// import React,{useState} from 'react'
// import axios from "axios" 

// const Register = () => {
//     const [data, setData] = useState({
//         username: '',
//         email: '',
//         password: '',
//        confirmpassword: ''
        
//       });
//       const {username,email,password,confirmpassword } = data;
  
   

//   const onChange = (e) =>
//   setData({ ...data, [e.target.name]: e.target.value });

//     const onSubmit = async (e) => {
//     e.preventDefault();
//    axios.post("http://localhost:5000/register",data).then(
//        res=>alert(res.data)
//    )
//     };
    
//     return (
        
//             <div>
//                 <center>
//             <div class="card-header">
//                 Register
//             </div>
//             <div class="card-body mr-auto ml-auto">

//             <form onSubmit={onSubmit} autoComplete="on">

//             <div class="form-row">
//                 <div class="form-group col-md-6">
//                 <label for="inputname4">Name</label>
//                 <input type="text" name='username' value={username} onChange={onChange} class="form-control" id="inputname4" placeholder="Full Name" />
//                 </div>
//             </div>
            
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
//                 <div class="form-group col-md-6">
//                 <label for="inputconfirmpassword4">Confirm Password</label>
//                 <input type="password" class="form-control"  name='confirmpassword' value={confirmpassword} onChange={onChange} id="inputconfirmpassword4" placeholder="Confirm Password" />
//                 </div>
//             </div>
          
//             <button type="submit" class="btn btn-primary">Register</button>
//             </form>

//             </div>
//             </center>
//             </div>
            
        
//     )
// }

// export default Register

import React, { useState } from 'react'
import axios from "axios" 

const Register = () => {
    const [data, setData] = useState({
        username: '',
        email: '',
        password: '',
        confirmpassword: ''
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState('');

    const { username, email, password, confirmpassword } = data;

    const validateForm = () => {
        const newErrors = {};

        // Username validation
        if (!username.trim()) {
            newErrors.username = 'Username is required';
        } else if (username.length < 3) {
            newErrors.username = 'Username must be at least 3 characters';
        }

        // Email validation
        if (!email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = 'Email is invalid';
        }

        // Password validation
        if (!password) {
            newErrors.password = 'Password is required';
        } else if (password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters';
        }

        // Confirm password validation
        if (!confirmpassword) {
            newErrors.confirmpassword = 'Please confirm your password';
        } else if (password !== confirmpassword) {
            newErrors.confirmpassword = 'Passwords do not match';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const onChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value });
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
        setSuccess('');

        try {
            const response = await axios.post(`${process.env.REACT_APP_API_URL}/register`, data);
            setSuccess('Registration successful!');
            alert(response.data);
            // Reset form
            setData({
                username: '',
                email: '',
                password: '',
                confirmpassword: ''
            });
        } catch (error) {
            alert(error.response?.data || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <div className="card" style={{ maxWidth: '600px' }}>
                <div className="card-header">
                    Create Your Account
                </div>
                <div className="card-body">
                    {success && (
                        <div className="alert alert-success">
                            {success}
                        </div>
                    )}
                    <form onSubmit={onSubmit} autoComplete="on" className="form-container">
                        <div className="form-group">
                            <label className="form-label">Full Name</label>
                            <input 
                                type="text" 
                                name='username' 
                                value={username} 
                                onChange={onChange} 
                                className={`form-control ${errors.username ? 'error' : ''}`}
                                placeholder="Enter your full name" 
                            />
                            {errors.username && <span className="error-message">{errors.username}</span>}
                        </div>
                        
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

                        <div className="form-row" style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                            <div className="form-group" style={{ flex: '1', minWidth: '200px' }}>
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
                            <div className="form-group" style={{ flex: '1', minWidth: '200px' }}>
                                <label className="form-label">Confirm Password</label>
                                <input 
                                    type="password" 
                                    className={`form-control ${errors.confirmpassword ? 'error' : ''}`}
                                    name='confirmpassword' 
                                    value={confirmpassword} 
                                    onChange={onChange}
                                    placeholder="Confirm your password" 
                                />
                                {errors.confirmpassword && <span className="error-message">{errors.confirmpassword}</span>}
                            </div>
                        </div>
                      
                        <button 
                            type="submit" 
                            className="btn btn-primary" 
                            disabled={loading}
                        >
                            {loading && <div className="loading"></div>}
                            {loading ? 'Registering...' : 'Create Account'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Register;
  