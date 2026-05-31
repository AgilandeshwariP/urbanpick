import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function SignIn({ setIsLoggedIn }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault(); 
        if (email && password) {
            alert("Login Successful! 🎉 Welcome to UrbanPick.");
            setIsLoggedIn(true); 
            navigate('/'); 
        } else {
            alert("Please enter a valid Email and Password.");
        }
    };

    return (
        <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '70vh' }}>
            <div className="card shadow-lg border-0 rounded-4" style={{ width: '100%', maxWidth: '450px', padding: '40px' }}>
                <div className="text-center mb-4">
                    <img src='/urbanlogo.png' alt='logo' style={{ width: '50px', height: '50px', objectFit: 'contain', marginBottom: '10px' }} />
                    <h3 className="fw-bold" style={{ color: '#3643BA' }}>Welcome Back</h3>
                    <p className="text-muted">Sign in to continue to UrbanPick</p>
                </div>

                <form onSubmit={handleLogin}>
                    <div className="mb-3">
                        <label className="form-label fw-bold" style={{ fontSize: '14px' }}>Email Address</label>
                        <input 
                            type="email" 
                            className="form-control p-2 shadow-none" 
                            placeholder="Enter your email" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <div className="d-flex justify-content-between align-items-center">
                            <label className="form-label fw-bold m-0" style={{ fontSize: '14px' }}>Password</label>
                            <span style={{ fontSize: '12px', color: '#3643BA', cursor: 'pointer', fontWeight: '600' }}>Forgot Password?</span>
                        </div>
                        <input 
                            type="password" 
                            className="form-control p-2 shadow-none mt-2" 
                            placeholder="Enter your password" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button 
                        type="submit" 
                        className="btn w-100 text-white fw-bold py-2 mb-3" 
                        style={{ backgroundColor: '#3643BA', borderRadius: '8px' }}
                    >
                        Sign In
                    </button>

                    <div className="text-center">
                        <span className="text-muted" style={{ fontSize: '14px' }}>Don't have an account? </span>
                        <span className="fw-bold" style={{ color: '#3643BA', cursor: 'pointer', fontSize: '14px' }}>Sign Up</span>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default SignIn;