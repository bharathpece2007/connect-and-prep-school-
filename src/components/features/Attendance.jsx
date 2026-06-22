import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Calendar, Upload, Gift, TrendingUp, CalendarDays } from 'lucide-react';
import '../features/FeatureStyles.css';
import {
    getHolidaysForMonth,
    getAttendanceForMonth,
    computeAttendanceStats,
    getUpcomingHolidays,
    getOverallAttendance,
} from '../../services/attendanceData';

const Attendance = () => {
    const today = new Date();
    const [currentMonth, setCurrentMonth] = useState(today.getMonth());
    const [currentYear] = useState(today.getFullYear());
    const [selectedAbsentDay, setSelectedAbsentDay] = useState(null);
    const [selectedHolidayDay, setSelectedHolidayDay] = useState(null);
    const [uploadedDocuments, setUploadedDocuments] = useState({});
    const absentFileInputRef = useRef(null);

    // ── Data state (Supabase-ready: all fed from service layer) ──
    const [attendanceRecord, setAttendanceRecord] = useState({});
    const [monthHolidays, setMonthHolidays] = useState([]);
    const [upcomingHolidays, setUpcomingHolidays] = useState([]);
    const [overallStats, setOverallStats] = useState({ percentage: '0.0' });
    const [loading, setLoading] = useState(true);

    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

    // ── Fetch attendance + holidays when month changes ──
    useEffect(() => {
        let cancelled = false;
        const load = async () => {
            setLoading(true);
            const holidays = await getHolidaysForMonth(currentYear, currentMonth);
            const record = await getAttendanceForMonth(currentYear, currentMonth, holidays);
            if (!cancelled) {
                setMonthHolidays(holidays);
                setAttendanceRecord(record);
                setLoading(false);
            }
        };
        load();
        return () => { cancelled = true; };
    }, [currentMonth, currentYear]);

    // ── Fetch upcoming holidays + overall stats once on mount ──
    useEffect(() => {
        let cancelled = false;
        const load = async () => {
            const upcoming = await getUpcomingHolidays(6);
            const overall = await getOverallAttendance(currentYear);
            if (!cancelled) {
                setUpcomingHolidays(upcoming);
                setOverallStats(overall);
            }
        };
        load();
        return () => { cancelled = true; };
    }, [currentYear]);

    // ── Computed stats for current month ──
    const monthStats = useMemo(() => computeAttendanceStats(attendanceRecord), [attendanceRecord]);

    // ── Holiday reason helper ──
    const getHolidayReason = (day) => {
        const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const match = monthHolidays.find(h => h.date === dateStr);
        if (match) return `${match.name} — Official holiday.`;

        const date = new Date(currentYear, currentMonth, day);
        if (date.getDay() === 0) {
            return 'Weekly Sunday Holiday — Time to relax, recharge, and prepare for the academic week ahead!';
        }
        return 'Official School Holiday.';
    };

    // ── File upload for absent day ──
    const handleAbsentFileChange = (e) => {
        const file = e.target.files[0];
        if (file && selectedAbsentDay) {
            setUploadedDocuments(prev => ({
                ...prev,
                [selectedAbsentDay]: file.name
            }));
            alert(`🎉 Leave certificate "${file.name}" uploaded successfully for ${monthNames[currentMonth]} ${selectedAbsentDay}!`);
            setSelectedAbsentDay(null);
        }
    };

    const triggerAbsentFileInput = () => {
        absentFileInputRef.current.click();
    };

    // ── Calendar grid generation ──
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const calendarDays = [];
    for (let i = 0; i < firstDay; i++) calendarDays.push(null);
    for (let i = 1; i <= daysInMonth; i++) calendarDays.push(i);

    // ── Format a date string nicely ──
    const formatHolidayDate = (dateStr) => {
        const d = new Date(dateStr + 'T00:00:00');
        const day = d.getDate();
        const month = monthNames[d.getMonth()].slice(0, 3);
        const weekday = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()];
        return `${weekday}, ${month} ${day}`;
    };

    // ── Days until a holiday ──
    const daysUntil = (dateStr) => {
        const target = new Date(dateStr + 'T00:00:00');
        const now = new Date();
        now.setHours(0, 0, 0, 0);
        const diff = Math.ceil((target - now) / (1000 * 60 * 60 * 24));
        if (diff === 0) return 'Today!';
        if (diff === 1) return 'Tomorrow';
        return `in ${diff} days`;
    };

    return (
        <div className="feature-container">
            {/* ═══ TOP STAT BOXES ═══ */}
            <div className="att-stats-row att-stats-row-2col">
                <div className="card att-stat att-stat-overall">
                    <div className="att-stat-icon-wrap att-stat-icon-overall">
                        <TrendingUp size={20} />
                    </div>
                    <div className="att-stat-info">
                        <span className="att-stat-label">Overall Attendance</span>
                        <span className="att-stat-value" style={{ color: '#FFC229' }}>{overallStats.percentage}%</span>
                    </div>
                </div>
                <div className="card att-stat att-stat-monthly">
                    <div className="att-stat-icon-wrap att-stat-icon-monthly">
                        <CalendarDays size={20} />
                    </div>
                    <div className="att-stat-info">
                        <span className="att-stat-label">{monthNames[currentMonth]} Attendance</span>
                        <span className="att-stat-value" style={{ color: '#4ade80' }}>{monthStats.percentage}%</span>
                    </div>
                    <span className="att-stat-sub">{monthStats.present}/{monthStats.totalWorking} days</span>
                </div>
            </div>

            {/* ═══ MAIN: Calendar (left) + Upcoming Holidays (right) ═══ */}
            <div className="att-main-grid att-main-grid-2col">
                {/* Calendar */}
                <div className="card att-calendar-card">
                    <div className="att-cal-header">
                        <button className="att-nav-btn" onClick={() => setCurrentMonth(p => Math.max(0, p - 1))}>‹</button>
                        <h3>{monthNames[currentMonth]} {currentYear}</h3>
                        <button className="att-nav-btn" onClick={() => setCurrentMonth(p => Math.min(11, p + 1))}>›</button>
                    </div>

                    <div className="att-calendar-grid">
                        {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(d => (
                            <div key={d} className="att-cal-day-header">{d}</div>
                        ))}
                        {calendarDays.map((day, i) => {
                            const status = day ? attendanceRecord[day] : null;
                            const isVerified = status === 'absent' && uploadedDocuments[day];
                            const isToday = day === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear();
                            return (
                                <div
                                    key={i}
                                    className={`att-cal-day ${!day ? 'empty' : ''} ${status || ''} ${isVerified ? 'verified' : ''} ${isToday ? 'today' : ''}`}
                                    onClick={() => {
                                        if (status === 'absent') setSelectedAbsentDay(day);
                                        if (status === 'holiday') setSelectedHolidayDay(day);
                                    }}
                                >
                                    {day && (
                                        <>
                                            <span className="att-day-num">{day}</span>
                                            {status === 'present' && <div className="att-dot present" />}
                                            {status === 'absent' && (
                                                isVerified ? (
                                                    <span style={{ fontSize: '0.62rem', color: '#4ade80', fontWeight: '800', marginTop: '2px' }}>Verified</span>
                                                ) : (
                                                    <div className="att-dot absent" />
                                                )
                                            )}
                                            {status === 'holiday' && <div className="att-dot holiday" />}
                                        </>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    <div className="att-legend">
                        <span><div className="att-dot present" /> Present</span>
                        <span><div className="att-dot absent" /> Absent</span>
                        <span><div className="att-dot holiday" /> Holiday</span>
                        <span><div className="att-dot today-dot" /> Today</span>
                    </div>
                </div>

                {/* Upcoming Holidays */}
                <div className="card att-holidays-card">
                    <div className="att-holidays-header">
                        <Gift size={18} className="att-holidays-icon" />
                        <h3>Upcoming Holidays</h3>
                    </div>
                    <div className="att-holidays-list">
                        {upcomingHolidays.length === 0 && (
                            <p className="att-holidays-empty">No upcoming holidays found.</p>
                        )}
                        {upcomingHolidays.map((h, idx) => (
                            <div key={idx} className="att-holiday-item">
                                <div className="att-holiday-date-badge">
                                    <span className="att-holiday-day-num">{new Date(h.date + 'T00:00:00').getDate()}</span>
                                    <span className="att-holiday-month-abbr">{monthNames[new Date(h.date + 'T00:00:00').getMonth()].slice(0, 3).toUpperCase()}</span>
                                </div>
                                <div className="att-holiday-info">
                                    <span className="att-holiday-name">{h.name}</span>
                                    <span className="att-holiday-when">{formatHolidayDate(h.date)} · {daysUntil(h.date)}</span>
                                </div>
                                <span className={`att-holiday-type-tag ${h.type}`}>
                                    {h.type === 'national' ? '🏛️' : '🏫'}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ═══ MODALS (unchanged logic) ═══ */}
            {selectedAbsentDay !== null && (
                <div className="att-modal-overlay" onClick={() => setSelectedAbsentDay(null)}>
                    <div className="att-modal" onClick={e => e.stopPropagation()}>
                        <h3>Submit Absence Verification</h3>
                        <p>Upload a supporting document (medical certificate or parent note) for the absence on <strong>{monthNames[currentMonth]} {selectedAbsentDay}, {currentYear}</strong>.</p>
                        
                        <div className="att-modal-actions">
                            <button className="att-modal-btn" onClick={triggerAbsentFileInput}>
                                <Upload size={18} /> Upload Document
                            </button>
                            <button className="att-modal-close" onClick={() => setSelectedAbsentDay(null)}>
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {selectedHolidayDay !== null && (
                <div className="att-modal-overlay" onClick={() => setSelectedHolidayDay(null)}>
                    <div className="att-modal att-modal-holiday" onClick={e => e.stopPropagation()}>
                        <h3>School Holiday Information</h3>
                        <div style={{ margin: '15px 0', fontSize: '2.5rem' }}>🎉</div>
                        <p style={{ fontSize: '1rem', color: '#3b82f6', fontWeight: '850', margin: '5px 0' }}>
                            {monthNames[currentMonth]} {selectedHolidayDay}, {currentYear}
                        </p>
                        <p style={{ margin: '1.25rem 0 2rem', color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.6' }}>
                            {getHolidayReason(selectedHolidayDay)}
                        </p>
                        <div className="att-modal-actions">
                            <button className="att-modal-btn att-modal-btn-holiday" onClick={() => setSelectedHolidayDay(null)}>
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <input
                type="file"
                ref={absentFileInputRef}
                onChange={handleAbsentFileChange}
                style={{ display: 'none' }}
                accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
            />
        </div>
    );
};

export default Attendance;
