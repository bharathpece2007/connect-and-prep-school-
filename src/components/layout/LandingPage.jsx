import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
    LogIn, Bot, HelpCircle, Flame, BarChart2,
    CheckCircle2, BookOpen, User,
    Sparkles, Target, TrendingUp, Zap, ArrowRight,
    GraduationCap, Clock, Shield, Users
} from 'lucide-react';
import cpLogo from '../../assets/cp-logo.png';
import './LandingPage.css';

const LandingPage = () => {
    const navigate = useNavigate();

    React.useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -8% 0px',
            threshold: 0.02
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        const revealElements = document.querySelectorAll('.scroll-reveal');
        revealElements.forEach(el => observer.observe(el));

        return () => {
            revealElements.forEach(el => observer.unobserve(el));
        };
    }, []);

    return (
        <div className="landing-container">

            {/* ── NAV ─────────────────────────────────── */}
            <nav className="landing-nav">
                <div className="nav-brand">
                    <img src={cpLogo} alt="Connect & Prep Logo" className="nav-brand-logo-img" />
                    <span className="nav-logo-text">Connect & Prep</span>
                </div>
                <div className="nav-links">
                    <a href="#about" className="nav-link">About</a>
                    <a href="#features" className="nav-link">Features</a>
                </div>
                <button className="login-tab" onClick={() => navigate('/login')}>
                    <LogIn size={16} />
                    Sign In
                </button>
            </nav>

            {/* ── HERO ─────────────────────────────────── */}
            <section className="hero-section">
                <div className="hero-left">
                    <div className="hero-eyebrow scroll-reveal">
                        <span className="tag-nexus">ACADEMIC PLATFORM</span>
                        <span className="tag-live"><span className="live-dot" />NOW LIVE</span>
                    </div>
                    <h1 className="hero-h1 scroll-reveal">
                        Study Smarter,<br />
                        <span className="h1-accent">Together.</span>
                    </h1>
                    <p className="hero-desc scroll-reveal">
                        Experience unified peer-mentorship and AI-powered resource sharing in a seamless,
                        zero-clutter environment. The future of academic collaboration is here.
                    </p>

                    <div className="hero-actions scroll-reveal">
                        <button className="hero-cta-primary" onClick={() => navigate('/login')}>
                            Get Started
                            <ArrowRight size={18} />
                        </button>
                        <a href="#features" className="hero-cta-secondary">
                            Explore Features
                        </a>
                    </div>

                    <div className="hero-stats scroll-reveal">
                        <div className="stat-item">
                            <span className="stat-num">2k+</span>
                            <span className="stat-label">Students</span>
                        </div>
                        <div className="stat-divider" />
                        <div className="stat-item">
                            <span className="stat-num">98%</span>
                            <span className="stat-label">Success Rate</span>
                        </div>
                        <div className="stat-divider" />
                        <div className="stat-item">
                            <span className="stat-num">24/7</span>
                            <span className="stat-label">AI Support</span>
                        </div>
                    </div>
                </div>

                <div className="hero-right">
                    <div className="hero-visual scroll-reveal">
                        {/* Abstract dashboard preview */}
                        <div className="visual-card visual-card-main">
                            <div className="vc-header">
                                <div className="vc-dots">
                                    <span /><span /><span />
                                </div>
                                <span className="vc-title">Dashboard</span>
                            </div>
                            <div className="vc-body">
                                <div className="vc-metric">
                                    <span className="vc-metric-value">92%</span>
                                    <span className="vc-metric-label">Attendance</span>
                                </div>
                                <div className="vc-bars">
                                    <div className="vc-bar" style={{ height: '60%' }} />
                                    <div className="vc-bar" style={{ height: '80%' }} />
                                    <div className="vc-bar" style={{ height: '45%' }} />
                                    <div className="vc-bar" style={{ height: '90%' }} />
                                    <div className="vc-bar" style={{ height: '70%' }} />
                                </div>
                            </div>
                        </div>

                        {/* Floating cards */}
                        <div className="float-card float-card-1">
                            <Sparkles size={14} />
                            <span>AI Insight Ready</span>
                        </div>
                        <div className="float-card float-card-2">
                            <TrendingUp size={14} />
                            <span>Score Up 24%</span>
                        </div>
                        <div className="float-card float-card-3">
                            <Target size={14} />
                            <span>Goal: 95%</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── PHILOSOPHY STRIP ───────────────────── */}
            <section className="philosophy-strip" id="about">
                <div className="philosophy-inner scroll-reveal">
                    <div className="philosophy-tag"><Zap size={14} /> OUR PHILOSOPHY</div>
                    <p className="philosophy-text">
                        We believe every student deserves access to institutional-grade intelligence.
                        Connect & Prep eliminates the gap between <em>knowing</em> and <em>achieving</em>
                        by pairing AI precision with peer-driven momentum — giving your academics the
                        lift they deserve.
                    </p>
                </div>
            </section>

            {/* ── FEATURES GRID ───────────────────────── */}
            <section className="features-section" id="features">
                <div className="features-header scroll-reveal">
                    <span className="section-eyebrow">PLATFORM CAPABILITIES</span>
                    <h2 className="section-h2">Built to <span className="accent-text">Elevate</span> Every Student</h2>
                </div>

                <div className="feature-grid-bento">
                    <div className="feature-bento-card bento-large card-ai scroll-reveal">
                        <div className="bento-card-icon">
                            <Bot size={28} />
                        </div>
                        <span className="bento-badge">AI-POWERED</span>
                        <h3>Prep Box AI</h3>
                        <p>Your 24/7 AI Study Companion. Get instant, personalized study materials, summaries, and smart flashcards tailored to your curriculum.</p>
                        <div className="bento-link">Explore <ArrowRight size={14} /></div>
                    </div>

                    <div className="feature-bento-card card-doubt scroll-reveal">
                        <div className="bento-card-icon">
                            <HelpCircle size={24} />
                        </div>
                        <span className="bento-badge">INSTANT</span>
                        <h3>Doubt Solving</h3>
                        <p>Snap, upload, and solve. Get step-by-step interactive breakdowns for complex equations.</p>
                        <div className="bento-link">Explore <ArrowRight size={14} /></div>
                    </div>

                    <div className="feature-bento-card card-streak scroll-reveal">
                        <div className="bento-card-icon">
                            <Flame size={24} />
                        </div>
                        <span className="bento-badge">GAMIFIED</span>
                        <h3>Study Streams</h3>
                        <p>Gamify your daily learning. Track homework streaks and level up your consistency.</p>
                        <div className="bento-link">Explore <ArrowRight size={14} /></div>
                    </div>

                    <div className="feature-bento-card bento-wide card-analytics scroll-reveal">
                        <div className="bento-card-icon">
                            <BarChart2 size={28} />
                        </div>
                        <span className="bento-badge">SMART</span>
                        <h3>Performance Analytics</h3>
                        <p>Dive into deep insights, track subject strengths, and watch your progress climb with beautiful visualizations.</p>
                        <div className="bento-link">Explore <ArrowRight size={14} /></div>
                    </div>
                </div>
            </section>

            {/* ── SOCIAL PROOF STRIP ──────────────────── */}
            <section className="proof-strip scroll-reveal">
                <div className="proof-item"><CheckCircle2 size={16} /><span>Verified Student Community</span></div>
                <div className="proof-dot" />
                <div className="proof-item"><BookOpen size={16} /><span>University-Aligned Curriculum</span></div>
                <div className="proof-dot" />
                <div className="proof-item"><Users size={16} /><span>Peer Mentor Network</span></div>
                <div className="proof-dot" />
                <div className="proof-item"><Shield size={16} /><span>Safe & Secure Platform</span></div>
            </section>

            {/* ── CTA FOOTER ──────────────────────────── */}
            <section className="cta-footer scroll-reveal">
                <span className="section-eyebrow">READY TO ELEVATE?</span>
                <h2 className="cta-h2">Stop Studying Harder.<br /><span className="accent-text">Start Studying Smarter.</span></h2>
                <p className="cta-sub">
                    Join thousands of students who have already elevated their academic performance.
                </p>
                <button className="cta-btn" onClick={() => navigate('/login')}>
                    Get Started Today
                    <ArrowRight size={18} />
                </button>
            </section>

        </div>
    );
};

export default LandingPage;
