import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import { GraduationCap, X } from 'lucide-react';
import './LoginModal.css';

const LoginModal = ({ isOpen, onClose }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    if (!isOpen) return null;

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        let role = 'student';
        let demoEmail = email;
        let demoPass = password || 'password';

        // Same demo logic from original LoginPage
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
            onClose(); // Close modal first
            navigate('/dashboard');
        } else {
            setError(result.error);
        }
        setLoading(false);
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="login-modal-container" onClick={(e) => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose}>
                    <X size={24} />
                </button>

                <div className="modal-header">
                    <div className="modal-logo-icon">
                        <img src={cpLogo} alt="Connect & Prep" className="modal-logo-img" />
                    </div>
                    <h1>CONNECT & PREP</h1>
                </div>

                <form onSubmit={handleLogin} className="modal-form">
                    <div className="modal-form-group">
                        <label>USERNAME (USN)</label>
                        <div className="modal-input-wrapper">
                            <input
                                type="text"
                                placeholder="Enter 1 (Student), 2 (Teacher), 3 (Parent)"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="modal-form-group">
                        <label>PASSWORD</label>
                        <div className="modal-input-wrapper">
                            <input
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    {error && <div className="modal-error-message">{error}</div>}

                    <button type="submit" className="modal-login-btn" disabled={loading}>
                        {loading ? 'AUTHENTICATING...' : 'SIGN IN'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LoginModal;
