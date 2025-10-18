import React, { useContext } from 'react'
import { Link, useNavigate } from "react-router-dom"
import { store } from "./App"

const Nav = () => {
  const [token, setToken] = useContext(store);
  const navigate = useNavigate();

  const handleLogout = () => {
    setToken(null);
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <Link to="/" className="logo-link">
            <span className="logo-icon">🔐</span>
            AuthApp
          </Link>
        </div>
        
        <div className="nav-menu">
          {!token ? (
            <div className="nav-auth">
              <Link to="/register" className="nav-link">
                <span className="nav-icon">📝</span>
                Register
              </Link>  
              <Link to="/login" className="nav-link">
                <span className="nav-icon">🔑</span>
                Login
              </Link>  
            </div>
          ) : (
            <div className="nav-auth">
              <Link to="/myprofile" className="nav-link">
                <span className="nav-icon">👤</span>
                My Profile
              </Link>
              <button onClick={handleLogout} className="nav-link logout-btn">
                <span className="nav-icon">🚪</span>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Nav