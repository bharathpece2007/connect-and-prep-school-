import React, { useState } from 'react';
import { mockBackend } from '../../services/mockBackend';
import { useAuth } from '../../context/useAuth';
import { Download, User, Star, Clock, BookOpen, AlertCircle } from 'lucide-react';
import folderIconImg from '../../assets/foldericon/foldericon.png';
import './FeatureStyles.css';

const Notes = () => {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('notes'); // 'notes' or 'pyqs'
    const { studyMaterials, pyqs } = mockBackend;

    const teacherNotes = studyMaterials.filter(n => n.category === 'Teacher Note');
    const studentNotes = studyMaterials.filter(n => n.category === 'Best Student Note');

    const handleDownloadPDF = (title, author) => {
        const studentName = user?.name || user?.email?.split('@')[0] || 'Student';
        
        // Generate dynamic HTML document for print/download as PDF
        const pdfContent = `
            <!DOCTYPE html>
            <html>
            <head>
                <title>${title} - ${studentName}</title>
                <style>
                    body {
                        font-family: 'Helvetica Neue', Arial, sans-serif;
                        padding: 40px;
                        background: #fcfcfc;
                        color: #111;
                    }
                    .header {
                        border-bottom: 3.5px solid #FFD600;
                        padding-bottom: 16px;
                        margin-bottom: 30px;
                    }
                    .greeting {
                        font-size: 24px;
                        font-weight: bold;
                        color: #000;
                        margin-bottom: 6px;
                    }
                    .subject {
                        font-size: 18px;
                        color: #555;
                        text-transform: uppercase;
                        letter-spacing: 1px;
                    }
                    .badge {
                        display: inline-block;
                        background: #FFD600;
                        color: #000;
                        font-weight: 800;
                        padding: 4px 10px;
                        margin-top: 10px;
                        font-size: 12px;
                        border-radius: 3px;
                    }
                    .body-content {
                        margin-top: 30px;
                        font-size: 15px;
                        line-height: 1.8;
                        background: #fff;
                        padding: 24px;
                        border: 1px solid #e2e8f0;
                        border-radius: 8px;
                    }
                    .footer {
                        margin-top: 50px;
                        font-size: 12px;
                        color: #888;
                        text-align: center;
                        border-top: 1px solid #eee;
                        padding-top: 16px;
                    }
                </style>
            </head>
            <body>
                <div class="header">
                    <div class="greeting">Hello ${studentName}! 👋</div>
                    <div class="subject">Subject: ${title}</div>
                    <div class="badge">CONNECT & PREP OFFICIAL NOTE</div>
                </div>

                <div class="body-content">
                    <h3>📘 Study Material Overview</h3>
                    <p>Welcome to your study package for <strong>${title}</strong>, prepared by <em>${author}</em>.</p>
                    <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
                    <h4>Key Topics Covered:</h4>
                    <ul>
                        <li>Core Principles & Mathematical/Conceptual Foundations</li>
                        <li>Step-by-Step Problem Solving & Formula Summaries</li>
                        <li>High-Yield Examination Questions & Revision Roadmaps</li>
                    </ul>
                    <p>Keep revising regularly and use Prep Box AI whenever you run into tough doubts!</p>
                </div>

                <div class="footer">
                    Generated for ${studentName} • Connect & Prep Portal © 2026
                </div>
                <script>
                    window.onload = function() { window.print(); }
                </script>
            </body>
            </html>
        `;

        const printWindow = window.open('', '_blank');
        if (printWindow) {
            printWindow.document.write(pdfContent);
            printWindow.document.close();
        }
    };

    return (
        <div className="feature-container">
            {activeTab === 'notes' ? (
                <div className="feature-content" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {/* Section 1: Teacher's Curated Notes */}
                    <div style={{ background: '#111116', border: '1.5px solid rgba(255, 255, 255, 0.12)', padding: '1.5rem', borderRadius: '8px' }}>
                        <h3 style={{ margin: '0 0 1.25rem 0', fontFamily: 'var(--font-mono)', color: '#FFD600', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.2rem' }}>
                            <BookOpen size={20} color="#FFD600" />
                            Teacher's Curated Notes
                        </h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
                            {teacherNotes.map((item) => (
                                <div key={item.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', margin: 0, padding: '1rem 1.25rem' }}>
                                    <div style={{ width: '48px', height: '48px', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.04)', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.1)' }}>
                                        <img src={folderIconImg} alt="Folder" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
                                    </div>
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <h4 style={{ margin: '0 0 4px 0', fontSize: '1rem', color: '#FFFFFF', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.title}</h4>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>By {item.author}</div>
                                    </div>
                                    <button onClick={() => handleDownloadPDF(item.title, item.author)} className="hw-submit-btn" style={{ margin: 0, padding: '6px 12px', fontSize: '0.75rem', flexShrink: 0 }}>
                                        <Download size={14} /> PDF
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Section 2: Best Student Short Notes */}
                    <div style={{ background: '#111116', border: '1.5px solid rgba(255, 255, 255, 0.12)', padding: '1.5rem', borderRadius: '8px' }}>
                        <h3 style={{ margin: '0 0 1.25rem 0', fontFamily: 'var(--font-mono)', color: '#FFD600', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.2rem' }}>
                            <Star size={20} color="#FFD600" />
                            Best Student Short Notes & Mindmaps
                        </h3>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
                            {studentNotes.map((item) => (
                                <div key={item.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', margin: 0, padding: '1rem 1.25rem', borderColor: 'rgba(245, 158, 11, 0.3)' }}>
                                    <div style={{ width: '48px', height: '48px', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(245, 158, 11, 0.08)', borderRadius: '6px', border: '1px solid rgba(245, 158, 11, 0.2)' }}>
                                        <img src={folderIconImg} alt="Folder" style={{ width: '36px', height: '36px', objectFit: 'contain' }} />
                                    </div>
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <h4 style={{ margin: '0 0 4px 0', fontSize: '1rem', color: '#FFFFFF', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.title}</h4>
                                        <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>
                                            By {item.author}
                                            <span style={{ display: 'block', fontSize: '0.72rem', color: '#4ade80', marginTop: '2px' }}>
                                                Verified by {item.verifiedBy}
                                            </span>
                                        </div>
                                    </div>
                                    <button onClick={() => handleDownloadPDF(item.title, item.author)} className="hw-submit-btn" style={{ margin: 0, padding: '6px 12px', fontSize: '0.75rem', flexShrink: 0 }}>
                                        <Download size={14} /> PDF
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            ) : (
                <div className="pyq-list">
                    {pyqs.map((q, idx) => (
                        <div key={q.id} className="card" style={{
                            padding: '1.5rem',
                            marginBottom: '1rem',
                            display: 'flex',
                            gap: '1rem',
                            alignItems: 'start'
                        }}>
                            <div style={{ flex: 1 }}>
                                <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.1rem' }}>{q.question}</h3>
                                <span style={{
                                    background: '#333',
                                    padding: '2px 8px',
                                    borderRadius: '4px',
                                    fontSize: '0.8rem',
                                    color: '#ccc'
                                }}>
                                    {q.subject}
                                </span>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', justifyContent: 'flex-end', maxWidth: '150px' }}>
                                    {q.yearsAsked.map(year => (
                                        <span key={year} style={{
                                            background: 'rgba(248, 113, 113, 0.2)',
                                            color: '#f87171',
                                            padding: '2px 6px',
                                            borderRadius: '4px',
                                            fontSize: '0.75rem',
                                            fontWeight: 'bold'
                                        }}>
                                            {year}
                                        </span>
                                    ))}
                                </div>
                                <small style={{ color: '#666', marginTop: '4px', display: 'block' }}>Years Asked</small>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Notes;
