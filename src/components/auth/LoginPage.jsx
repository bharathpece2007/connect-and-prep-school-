import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import { GraduationCap, ArrowRight, Eye, EyeOff, Zap, BookOpen, Users, Shield } from 'lucide-react';
import cpLogo from '../../assets/cp-logo.png';
import cpLogoEmblem from '../../assets/cp-logo-emblem.png';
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
            {/* Brutalist Center Block */}
            <div className="login-brutalist-frame">
                {/* Top Banner */}
                <div className="login-top-banner">
                    <img src={cpLogoEmblem} alt="Connect & Prep" className="login-banner-logo" />
                    <span className="login-banner-divider" />
                    <span className="login-banner-title">CONNECT & PREP</span>
                </div>

                <div className="login-split">
                    {/* Left: Branding */}
                    <div className="login-left-block">
                        <div className="login-badge-strip">
                            <Zap size={14} />
                            <span>SCHOOL PORTAL</span>
                        </div>
                        <h1 className="login-hero-title">
                            Learn.<br />
                            Build.<br />
                            <span className="hero-highlight">Excel.</span>
                        </h1>
                        <p className="login-hero-sub">
                            Your all-in-one academic hub for attendance, homework, timetable, and more.
                        </p>

                        <div className="login-feature-pills">
                            <div className="feature-pill">
                                <BookOpen size={14} />
                                <span>Smart Tools</span>
                            </div>
                            <div className="feature-pill">
                                <Users size={14} />
                                <span>Collaboration</span>
                            </div>
                            <div className="feature-pill">
                                <Shield size={14} />
                                <span>Secure</span>
                            </div>
                        </div>
                    </div>

                    {/* Right: Form */}
                    <div className="login-right-block">
                        <div className="login-form-box">
                            <h2 className="form-box-title">Sign In</h2>
                            <p className="form-box-sub">Enter your credentials to continue</p>

                            <form onSubmit={handleLogin} className="login-form">
                                <div className="brutal-field">
                                    <label htmlFor="login-email">EMAIL / QUICK LOGIN</label>
                                    <input
                                        id="login-email"
                                        type="text"
                                        placeholder="Type 1, 2, or 3 for demo"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        autoComplete="username"
                                    />
                                </div>

                                <div className="brutal-field">
                                    <label htmlFor="login-password">PASSWORD</label>
                                    <div className="password-wrap">
                                        <input
                                            id="login-password"
                                            type={showPassword ? 'text' : 'password'}
                                            placeholder="••••••••"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            autoComplete="current-password"
                                        />
                                        <button
                                            type="button"
                                            className="pw-toggle"
                                            onClick={() => setShowPassword(!showPassword)}
                                            tabIndex={-1}
                                        >
                                            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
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
                                            ENTER <ArrowRight size={16} />
                                        </span>
                                    )}
                                </button>
                            </form>

                            <div className="login-quick-strip">
                                <span>DEMO:</span>
                                <kbd>1</kbd> Student
                                <kbd>2</kbd> Teacher
                                <kbd>3</kbd> Parent
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="login-bottom-bar">
                    <GraduationCap size={14} />
                    <span>Connect & Prep School Portal — All Rights Reserved</span>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
