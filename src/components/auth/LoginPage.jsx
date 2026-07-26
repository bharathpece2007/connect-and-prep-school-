import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import { GraduationCap, ArrowRight, Eye, EyeOff, BookOpen, Users, Sparkles } from 'lucide-react';
import cpLogo from '../../assets/cp-logo.png';
import './LoginPage.css';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        let role = 'student';
        let demoEmail = email;
        let demoPass = password || 'password';

        if (email === '1') {
            role = 'student';
            demoEmail = 'student@test.com';
            demoPass = 'password';
        } else if (email === '2') {
            role = 'teacher';
            demoEmail = 'teacher@test.com';
            demoPass = 'password';
        } else if (email === '3') {
            role = 'parent';
            demoEmail = 'parent@test.com';
            demoPass = 'password';
        } else if (!email) {
            demoEmail = 'student@test.com';
        }

        const loginEmail = demoEmail || 'student@test.com';
        const loginPass = demoPass || 'password';

        const result = await login(loginEmail, loginPass, role);

        if (result.success) {
            navigate('/dashboard');
        } else {
            setError(result.error);
        }
        setLoading(false);
    };

    return (
        <div className="login-page">
            {/* Left side — brand panel */}
            <div className="login-brand-panel">
                <div className="brand-content">
                    <div className="brand-icon">
                        <img src={cpLogo} alt="Connect & Prep" className="brand-logo-img" />
                    </div>
                    <h1 className="brand-title">Connect & Prep</h1>
                    <p className="brand-tagline">
                        Where academic excellence meets intelligent collaboration.
                    </p>

                    <div className="brand-features">
                        <div className="brand-feature-item">
                            <BookOpen size={18} />
                            <span>AI-powered study tools</span>
                        </div>
                        <div className="brand-feature-item">
                            <Users size={18} />
                            <span>Peer mentorship network</span>
                        </div>
                        <div className="brand-feature-item">
                            <Sparkles size={18} />
                            <span>Smart performance analytics</span>
                        </div>
                    </div>
                </div>

                {/* Decorative elements */}
                <div className="brand-deco brand-deco-1" />
                <div className="brand-deco brand-deco-2" />
                <div className="brand-deco brand-deco-3" />
            </div>

            {/* Right side — login form */}
            <div className="login-form-panel">
                <div className="login-form-container">
                    <div className="login-form-header">
                        <h2>Welcome back</h2>
                        <p>Sign in to your account to continue</p>
                    </div>

                    <form onSubmit={handleLogin} className="login-form">
                        <div className="form-field">
                            <label htmlFor="login-email">Email or Quick Login</label>
                            <input
                                id="login-email"
                                type="text"
                                placeholder="Enter 1 (Student), 2 (Teacher), 3 (Parent)"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                autoComplete="username"
                            />
                        </div>

                        <div className="form-field">
                            <label htmlFor="login-password">Password</label>
                            <div className="password-input-wrapper">
                                <input
                                    id="login-password"
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    autoComplete="current-password"
                                />
                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                    tabIndex={-1}
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        {error && <div className="login-error">{error}</div>}

                        <button type="submit" className="login-submit-btn" disabled={loading}>
                            {loading ? (
                                <span className="login-loading">
                                    <span className="spinner" />
                                    Signing in...
                                </span>
                            ) : (
                                <span className="login-btn-content">
                                    Sign In
                                    <ArrowRight size={18} />
                                </span>
                            )}
                        </button>
                    </form>

                    <div className="login-hint">
                        Quick access: type <strong>1</strong>, <strong>2</strong>, or <strong>3</strong> for demo accounts
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
