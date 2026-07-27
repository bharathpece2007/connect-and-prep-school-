import React, { useState } from 'react';
import { Megaphone, Calendar, CheckSquare, Square, AlertCircle, PartyPopper, Info } from 'lucide-react';
import '../features/FeatureStyles.css';

const NoticeBoard = () => {
    const [signedItems, setSignedItems] = useState({});

    const toggleSign = (id) => {
        setSignedItems(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const notices = [
        {
            id: 1, type: 'announcement', date: 'Jul 27, 2026',
            title: 'Independence Day Celebration Rehearsals',
            content: 'Preparation for Independence Day celebrations will begin from August 1st. Students participating in the parade, choir, or cultural programs must attend practice sessions after period 6.',
            requiresSignature: true, urgent: false
        },
        {
            id: 2, type: 'holiday', date: 'Jul 25, 2026',
            title: 'Upcoming Public Holiday Notice',
            content: 'School will remain closed on August 15th for Independence Day. Flag hoisting ceremony will take place at 8:00 AM. Attendance for Class 9 and 10 students is mandatory.',
            requiresSignature: false, urgent: false
        },
        {
            id: 3, type: 'event', date: 'Jul 24, 2026',
            title: 'Inter-House Science Exhibition 2026',
            content: 'The Inter-House Science Exhibition is scheduled for August 10th. Students must submit project proposals to their respective science teachers by August 2nd. Permission slip required.',
            requiresSignature: true, urgent: true
        },
        {
            id: 4, type: 'announcement', date: 'Jul 22, 2026',
            title: 'Parent Teacher Meeting (PTM) - Term 1',
            content: 'Term 1 PTM is scheduled for August 8th, Saturday, from 9:30 AM to 12:30 PM. Parents can discuss mid-term performance and review homework progress.',
            requiresSignature: false, urgent: false
        },
        {
            id: 5, type: 'event', date: 'Jul 20, 2026',
            title: 'District School Athletics Competition',
            content: 'Selected sports team members will represent the school at the District Sports Complex on August 12th. Practice sessions daily from 4:00 PM to 5:30 PM.',
            requiresSignature: true, urgent: false
        },
        {
            id: 6, type: 'announcement', date: 'Jul 18, 2026',
            title: 'First Term Examination Timetable Released',
            content: 'First Term Examinations will commence from September 1st, 2026. The detailed subject-wise timetable and syllabus coverage sheet has been posted on the student dashboard.',
            requiresSignature: true, urgent: false
        },
    ];

    const typeConfig = {
        announcement: { icon: <Megaphone size={18} />, color: '#FFC229', label: 'Announcement' },
        holiday: { icon: <PartyPopper size={18} />, color: '#4ade80', label: 'Holiday' },
        event: { icon: <Calendar size={18} />, color: '#a78bfa', label: 'Event' },
    };

    return (
        <div className="feature-container">
            <div className="nb-timeline">
                {notices.map((notice, i) => {
                    const config = typeConfig[notice.type];
                    return (
                        <div key={notice.id} className="nb-notice-item" style={{ animationDelay: `${i * 100}ms` }}>
                            <div className="nb-timeline-line">
                                <div className="nb-timeline-dot" style={{ background: config.color }} />
                                {i < notices.length - 1 && <div className="nb-timeline-connector" />}
                            </div>
                            <div className={`card nb-notice-card ${notice.urgent ? 'urgent' : ''}`}>
                                <div className="nb-notice-header">
                                    <div className="nb-type-badge" style={{ borderColor: config.color, color: config.color }}>
                                        {config.icon} {config.label}
                                    </div>
                                    <span className="nb-date">{notice.date}</span>
                                    {notice.urgent && (
                                        <span className="nb-urgent-tag">
                                            <AlertCircle size={12} /> URGENT
                                        </span>
                                    )}
                                </div>
                                <h3 className="nb-title">{notice.title}</h3>
                                <p className="nb-content">{notice.content}</p>

                                {notice.requiresSignature && (
                                    <div className="nb-signature-row" onClick={() => toggleSign(notice.id)}>
                                        {signedItems[notice.id] ?
                                            <CheckSquare size={18} color="#4ade80" /> :
                                            <Square size={18} color="#888" />
                                        }
                                        <span className={signedItems[notice.id] ? 'signed' : ''}>
                                            {signedItems[notice.id] ? 'Parent Signature Provided ✓' : 'Parent Signature Required'}
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default NoticeBoard;
