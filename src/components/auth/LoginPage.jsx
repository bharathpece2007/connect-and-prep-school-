import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import { GraduationCap, ArrowRight, Eye, EyeOff, Zap, BookOpen, Users, Shield, UserPlus, LogIn, UserCheck } from 'lucide-react';
import cpLogoEmblem from '../../assets/cp-logo-emblem.png';
import './LoginPage.css';

const LoginPage = () => {
    const [isSignUp, setIsSignUp] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [role, setRole] = useState('student');

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const { login, register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        if (isSignUp) {
            if (!name.trim()) {
                setError('Full Name is required');
                setLoading(false);
                return;
            }
            if (!email.trim() || !password) {
                setError('Email and password are required');
                setLoading(false);
                return;
            }
            if (password !== confirmPassword) {
                setError('Passwords do not match');
                setLoading(false);
                return;
            }

            const result = await register({
                name,
                email,
                password,
                role
            });

            if (result.success) {
                navigate('/dashboard');
            } else {
                setError(result.error || 'Failed to create account');
            }
        } else {
            const cleanEmail = email.trim();
            const cleanPass = password.trim();

            if (cleanEmail === '1' || cleanEmail === '11') {
                const result = await login('1', '1', 'student');
                if (result.success) return navigate('/dashboard');
            } else if (cleanEmail === '2' || cleanEmail === '22') {
                const result = await login('2', '2', 'teacher');
                if (result.success) return navigate('/dashboard');
            } else if (cleanEmail === '3' || cleanEmail === '33') {
                const result = await login('3', '3', 'parent');
                if (result.success) return navigate('/dashboard');
            } else if (!cleanEmail) {
                const result = await login('1', '1', 'student');
                if (result.success) return navigate('/dashboard');
            }

            const result = await login(cleanEmail, cleanPass, role);

            if (result.success) {
                navigate('/dashboard');
            } else {
                setError(result.error || 'Failed to sign in');
            }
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

                    {/* Right: Form Block with Sign In / Sign Up Toggle */}
                    <div className="login-right-block">
                        <div className="login-form-box">

                            {/* Mode Toggle Tabs */}
                            <div className="auth-tab-switch">
                                <button
                                    type="button"
                                    className={`auth-tab ${!isSignUp ? 'active' : ''}`}
                                    onClick={() => { setIsSignUp(false); setError(''); }}
                                >
                                    <LogIn size={15} /> SIGN IN
                                </button>
                                <button
                                    type="button"
                                    className={`auth-tab ${isSignUp ? 'active' : ''}`}
                                    onClick={() => { setIsSignUp(true); setError(''); }}
                                >
                                    <UserPlus size={15} /> SIGN UP
                                </button>
                            </div>

                            <h2 className="form-box-title">
                                {isSignUp ? 'Create Account' : 'Sign In'}
                            </h2>
                            <p className="form-box-sub">
                                {isSignUp
                                    ? 'Join Connect & Prep school portal today'
                                    : 'Enter your credentials to continue'}
                            </p>

                            <form onSubmit={handleSubmit} className="login-form">

                                {isSignUp && (
                                    <>
                                        <div className="brutal-field">
                                            <label htmlFor="reg-name">FULL NAME</label>
                                            <input
                                                id="reg-name"
                                                type="text"
                                                placeholder="e.g. Rahul Sharma"
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                required
                                            />
                                        </div>

                                        <div className="brutal-field">
                                            <label htmlFor="reg-role">ACCOUNT ROLE</label>
                                            <div className="role-selector-grid">
                                                <button
                                                    type="button"
                                                    className={`role-select-btn ${role === 'student' ? 'selected' : ''}`}
                                                    onClick={() => setRole('student')}
                                                >
                                                    🎓 Student
                                                </button>
                                                <button
                                                    type="button"
                                                    className={`role-select-btn ${role === 'teacher' ? 'selected' : ''}`}
                                                    onClick={() => setRole('teacher')}
                                                >
                                                    👨‍🏫 Teacher
                                                </button>
                                                <button
                                                    type="button"
                                                    className={`role-select-btn ${role === 'parent' ? 'selected' : ''}`}
                                                    onClick={() => setRole('parent')}
                                                >
                                                    👨‍👩‍👧 Parent
                                                </button>
                                            </div>
                                        </div>
                                    </>
                                )}

                                <div className="brutal-field">
                                    <label htmlFor="login-email">
                                        {isSignUp ? 'EMAIL ADDRESS' : 'EMAIL / QUICK LOGIN'}
                                    </label>
                                    <input
                                        id="login-email"
                                        type="text"
                                        placeholder={isSignUp ? 'name@school.com' : 'Type 1, 2, or 3 for demo'}
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        autoComplete="username"
                                        required={isSignUp}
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
                                            autoComplete={isSignUp ? "new-password" : "current-password"}
                                            required={isSignUp}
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

                                {isSignUp && (
                                    <div className="brutal-field">
                                        <label htmlFor="confirm-password">CONFIRM PASSWORD</label>
                                        <input
                                            id="confirm-password"
                                            type="password"
                                            placeholder="••••••••"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            autoComplete="new-password"
                                            required
                                        />
                                    </div>
                                )}

                                {error && <div className="login-error">{error}</div>}

                                <button type="submit" className="login-submit-btn" disabled={loading}>
                                    {loading ? (
                                        <span className="login-loading">
                                            <span className="spinner" />
                                            {isSignUp ? 'Creating Account...' : 'Signing in...'}
                                        </span>
                                    ) : (
                                        <span className="login-btn-content">
                                            {isSignUp ? 'CREATE ACCOUNT' : 'ENTER'} <ArrowRight size={16} />
                                        </span>
                                    )}
                                </button>
                            </form>

                            {!isSignUp && (
                                <div className="login-quick-strip">
                                    <span>QUICK DEMO:</span>
                                    <kbd>1</kbd> Student (User: 1 / Pass: 1)
                                    <kbd>2</kbd> Teacher (User: 2 / Pass: 2)
                                    <kbd>3</kbd> Parent (User: 3 / Pass: 3)
                                </div>
                            )}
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

