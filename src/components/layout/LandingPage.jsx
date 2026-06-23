import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
    LogIn, Bot, HelpCircle, Flame, BarChart2,
    CheckCircle2, BookOpen, User,
    Sparkles, Target, TrendingUp, Zap, ArrowRight
} from 'lucide-react';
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
                    <span className="nav-dot" />
                    <span className="nav-logo-text">C&P</span>
                </div>
                <div className="nav-links">
                </div>
                <button className="login-tab" onClick={() => navigate('/login')}>
                    <LogIn size={16} />
                    LOGIN
                </button>
            </nav>

            {/* ── HERO ─────────────────────────────────── */}
            <section className="hero-section">
                <div className="hero-left">
                    <div className="hero-eyebrow scroll-reveal">
                        <span className="tag-nexus">TECH NEXUS</span>
                        <span className="tag-live"><span className="live-dot" />LIVE PLATFORM</span>
                    </div>
                    <h1 className="hero-h1 scroll-reveal">
                        CONNECT<br />
                        <span className="h1-accent">&amp;</span><br />
                        PREP
                    </h1>
                    <p className="hero-desc scroll-reveal">
                        Experience unified peer-mentorship and resource sharing in a seamless,
                        zero-clutter environment. Welcome to the future of academic collaboration.
                    </p>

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
                    {/* Cinematic classroom illustration */}
                    <div className="classroom-scene scroll-reveal">
                        <div className="scene-glow" />
                        {/* Chalkboard */}
                        <div className="chalkboard">
                            <div className="chalk-header">Advanced Particle Physics</div>
                            <div className="chalk-formula">E = mc²</div>
                            <div className="chalk-line" />
                            <div className="chalk-notes">
                                <div className="chalk-note-line w-80" />
                                <div className="chalk-note-line w-60" />
                                <div className="chalk-note-line w-70" />
                            </div>
                        </div>
                        {/* Mentor figure */}
                        <div className="mentor-figure">
                            <div className="mentor-body">
                                <div className="mentor-head" />
                                <div className="mentor-torso" />
                            </div>
                            <div className="mentor-desk">
                                <div className="desk-top" />
                                <div className="desk-laptop">
                                    <div className="laptop-screen">
                                        <div className="laptop-line" />
                                        <div className="laptop-line short" />
                                        <div className="laptop-bar" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Floating UI elements */}
                        <div className="float-card float-card-1">
                            <Sparkles size={14} color="#FF5F15" />
                            <span>AI Insight Ready</span>
                        </div>
                        <div className="float-card float-card-2">
                            <TrendingUp size={14} color="#4ade80" />
                            <span>Score ↑ 24%</span>
                        </div>
                        <div className="float-card float-card-3">
                            <Target size={14} color="#a78bfa" />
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
                        Connect &amp; Prep eliminates the gap between <em>knowing</em> and <em>achieving</em>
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

                <div className="feature-grid-2x2">
                    <div className="feature-grid-card card-ai scroll-reveal">
                        <div className="card-top-row">
                            <div className="card-icon-wrapper"><Bot size={28} /></div>
                            <span className="card-badge">AI-POWERED</span>
                        </div>
                        <div className="card-content">
                            <h3>Prep Box AI</h3>
                            <p>Your 24/7 AI Study Companion. Get instant, personalized study materials, summaries, and smart flashcards tailored to your curriculum.</p>
                        </div>
                        <div className="card-footer-link">Explore <ArrowRight size={14} /></div>
                    </div>

                    <div className="feature-grid-card card-doubt scroll-reveal">
                        <div className="card-top-row">
                            <div className="card-icon-wrapper"><HelpCircle size={28} /></div>
                            <span className="card-badge">INSTANT</span>
                        </div>
                        <div className="card-content">
                            <h3>Doubt Solving</h3>
                            <p>Stuck on a problem? Snap, upload, and solve. Get step-by-step interactive breakdowns for complex equations instantly.</p>
                        </div>
                        <div className="card-footer-link">Explore <ArrowRight size={14} /></div>
                    </div>

                    <div className="feature-grid-card card-streak scroll-reveal">
                        <div className="card-top-row">
                            <div className="card-icon-wrapper"><Flame size={28} /></div>
                            <span className="card-badge">GAMIFIED</span>
                        </div>
                        <div className="card-content">
                            <h3>Study Streams</h3>
                            <p>Gamify your daily learning. Track your homework streaks, complete pending tasks, and level up your academic consistency.</p>
                        </div>
                        <div className="card-footer-link">Explore <ArrowRight size={14} /></div>
                    </div>

                    <div className="feature-grid-card card-analytics scroll-reveal">
                        <div className="card-top-row">
                            <div className="card-icon-wrapper"><BarChart2 size={28} /></div>
                            <span className="card-badge">SMART</span>
                        </div>
                        <div className="card-content">
                            <h3>Performance Analytics</h3>
                            <p>Visualizing your success. Dive into deep insights, track your subject strengths, and watch your progress climb.</p>
                        </div>
                        <div className="card-footer-link">Explore <ArrowRight size={14} /></div>
                    </div>
                </div>
            </section>

            {/* ── SOCIAL PROOF STRIP ──────────────────── */}
            <section className="proof-strip scroll-reveal">
                <div className="proof-item"><CheckCircle2 size={16} color="#4ade80" /><span>Verified Student Community</span></div>
                <div className="proof-dot" />
                <div className="proof-item"><BookOpen size={16} color="#FF5F15" /><span>University-Aligned Curriculum</span></div>
                <div className="proof-dot" />
                <div className="proof-item"><User size={16} color="#a78bfa" /><span>Peer Mentor Network</span></div>
                <div className="proof-dot" />
                <div className="proof-item"><Sparkles size={16} color="#FF5F15" /><span>AI-Powered Predictions</span></div>
            </section>

            {/* ── CTA FOOTER ──────────────────────────── */}
            <section className="cta-footer scroll-reveal">
                <div className="cta-glow" />
                <span className="section-eyebrow">READY TO ELEVATE?</span>
                <h2 className="cta-h2">Stop Studying Harder.<br /><span className="accent-text">Start Studying Smarter.</span></h2>
                <p className="cta-sub">
                    Join thousands of students who have already lifted their academic performance with Connect &amp; Prep.
                </p>

            </section>

        </div>
    );
};

export default LandingPage;
