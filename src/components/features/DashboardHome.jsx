import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
    PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
    BarChart, Bar, XAxis, YAxis, CartesianGrid
} from 'recharts';
import { Calendar, CheckCircle, Clock, AlertCircle, TrendingUp, Target, Flame, BarChart2, BookOpen, Wallet, FileText } from 'lucide-react';
import { useAuth } from '../../context/useAuth';
import './DashboardHome.css';

const DashboardHome = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const isTeacher = user?.role === 'teacher';
    const parentView = user?.role === 'parent';

    const today = new Date();
    const hours = today.getHours();
    const greeting = hours < 12 ? 'Good morning' : hours < 17 ? 'Good afternoon' : 'Good evening';
    const dateString = today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

    const pendingTasks = [
        { id: 1, title: 'Math Homework - Ch 7 Exercises', due: 'Today', priority: 'high' },
        { id: 2, title: 'Science Lab Report Submission', due: 'Tomorrow', priority: 'high' },
        { id: 3, title: 'English Essay Draft', due: 'In 3 days', priority: 'medium' },
        { id: 4, title: 'History Assignment - French Rev', due: 'In 5 days', priority: 'low' },
    ];

    const attendanceData = [
        { name: 'Present', value: 92, color: 'oklch(62% 0.15 155)' },
        { name: 'Absent', value: 8, color: 'oklch(58% 0.16 25)' }
    ];

    const weeklyStudy = [
        { day: 'Mon', hours: 4 },
        { day: 'Tue', hours: 3 },
        { day: 'Wed', hours: 5 },
        { day: 'Thu', hours: 2 },
        { day: 'Fri', hours: 6 },
        { day: 'Sat', hours: 4 },
        { day: 'Sun', hours: 1 },
    ];

    // Parent view data
    const childOverview = {
        name: 'Ravi Kumar',
        grade: '8th Grade - Section B',
        attendance: '92%',
        homework: '85% completed',
        behavior: 'Excellent',
        lastRemark: 'Active participation in Science class. Great improvement in Mathematics.',
        upcomingFees: '₹15,000 due by June 10',
    };

    const chartTooltipStyle = {
        background: 'var(--bg-tertiary)',
        border: '1px solid var(--border-color)',
        borderRadius: '10px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        fontSize: '0.85rem'
    };

    return (
        <div className="dashboard-home-container">
            {/* Welcome Section */}
            <div className="dh-welcome animate-enter">
                <div>
                    <h2 className="dh-greeting">
                        {isTeacher
                            ? `${greeting}, ${user?.name || 'Teacher'}`
                            : parentView
                                ? `${childOverview.name}'s Overview`
                                : `${greeting}, ${user?.name || 'Student'}`
                        }
                    </h2>
                    <p className="dh-subtitle">
                        {isTeacher
                            ? 'Your centralized portal for class management and analytics.'
                            : parentView
                                ? childOverview.grade
                                : 'Your centralized hub for academic excellence.'
                        }
                    </p>
                </div>
                <div className="dh-welcome-right" style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <div className="dh-live-pulse-badge">
                        <span className="pulse-dot" />
                        <span>
                            {isTeacher ? '3 BATCHES ACTIVE' : parentView ? 'ACADEMIC FEED LIVE' : '12-DAY STREAK ACTIVE'}
                        </span>
                    </div>
                    <div className="dh-date-badge">
                        <Calendar size={14} />
                        <span>{dateString}</span>
                    </div>
                </div>
            </div>

            {/* Divider */}
            <div className="dh-divider" />

            {!parentView && !isTeacher ? (
                <>
                    <div className="brutal-accent-square pos-student-1" />
                    <div className="brutal-accent-square pos-student-2" />
                    <div className="brutal-accent-square pos-student-3" />
                    {/* Student Stats Row */}
                    <div className="dh-stats-row">
                        <div className="dh-stat-card animate-enter delay-100">
                            <div className="dh-stat-icon" style={{ background: 'oklch(78% 0.16 75 / 0.12)' }}>
                                <Flame size={22} color="oklch(72% 0.16 65)" />
                            </div>
                            <div className="dh-stat-body">
                                <span className="dh-stat-label">STUDY STREAK</span>
                                <span className="dh-stat-value">12 Days</span>
                                <span className="dh-stat-sub">Keep it up!</span>
                            </div>
                        </div>

                        <div className="dh-stat-card animate-enter delay-200" style={{ cursor: 'pointer' }} onClick={() => navigate('/dashboard/homework')}>
                            <div className="dh-stat-icon" style={{ background: 'oklch(55% 0.10 240 / 0.12)' }}>
                                <AlertCircle size={22} color="oklch(55% 0.10 240)" />
                            </div>
                            <div className="dh-stat-body">
                                <span className="dh-stat-label">TASKS PENDING</span>
                                <span className="dh-stat-value">7</span>
                                <span className="dh-stat-sub">Assignments</span>
                            </div>
                        </div>

                        <div className="dh-stat-card animate-enter delay-300" style={{ cursor: 'pointer' }} onClick={() => navigate('/dashboard/notices')}>
                            <div className="dh-stat-icon" style={{ background: 'oklch(62% 0.15 155 / 0.12)' }}>
                                <Clock size={22} color="oklch(62% 0.15 155)" />
                            </div>
                            <div className="dh-stat-body">
                                <span className="dh-stat-label">NEXT EVENT</span>
                                <span className="dh-stat-value dh-event-name">Annual Day</span>
                                <span className="dh-stat-sub">May 15, 2026</span>
                            </div>
                        </div>
                    </div>

                    {/* AI Study Goal Banner */}
                    <div className="dh-roadmap-banner animate-enter delay-300" style={{ cursor: 'pointer' }} onClick={() => navigate('/dashboard/prep-box')}>
                        <div className="dh-roadmap-left">
                            <div className="dh-roadmap-icon">
                                <Target size={24} />
                            </div>
                            <div>
                                <h3>AI Study Goal: Mastering Calculus</h3>
                                <p>You have 2 topics left to revise for your upcoming 2024 Exam.</p>
                            </div>
                        </div>
                        <button className="dh-roadmap-btn" onClick={(e) => { e.stopPropagation(); navigate('/dashboard/prep-box'); }}>Resume Roadmap</button>
                    </div>

                    {/* Pending Tasks */}
                    <div className="dh-section-title animate-enter delay-400">Pending Tasks</div>
                    <div className="dh-tasks-card animate-enter delay-400">
                        {pendingTasks.map(task => (
                            <div key={task.id} className="dh-task-item">
                                <div className={`task-priority-bar ${task.priority}`} />
                                <div className="task-info">
                                    <span className="task-title">{task.title}</span>
                                    <span className="task-due">
                                        <Clock size={12} /> {task.due}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Charts Row */}
                    <div className="dh-charts-row">
                        <div className="dh-chart-card animate-enter delay-400">
                            <h3>Overall Attendance</h3>
                            <div className="chart-wrapper">
                                <ResponsiveContainer width="100%" height={200}>
                                    <PieChart>
                                        <Pie data={attendanceData} cx="50%" cy="50%" innerRadius={55} outerRadius={75} paddingAngle={5} dataKey="value">
                                            {attendanceData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip contentStyle={chartTooltipStyle} />
                                    </PieChart>
                                </ResponsiveContainer>
                                <div className="chart-center-text">
                                    <span className="percentage">92%</span>
                                    <span className="label">Present</span>
                                </div>
                            </div>
                        </div>

                        <div className="dh-chart-card dh-wide-chart animate-enter delay-500">
                            <h3>Study Hours This Week</h3>
                            <div className="chart-wrapper bar-chart-wrapper">
                                <ResponsiveContainer width="100%" height={200}>
                                    <BarChart data={weeklyStudy} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-subtle)" />
                                        <XAxis dataKey="day" tick={{ fill: 'var(--text-tertiary)', fontSize: 12 }} axisLine={false} tickLine={false} />
                                        <YAxis tick={{ fill: 'var(--text-tertiary)', fontSize: 12 }} axisLine={false} tickLine={false} />
                                        <Tooltip contentStyle={chartTooltipStyle} />
                                        <Bar dataKey="hours" fill="var(--color-primary)" radius={[6, 6, 0, 0]} barSize={28} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                </>
            ) : isTeacher ? (
                <>
                    <div className="brutal-accent-square pos-teacher-1" />
                    <div className="brutal-accent-square pos-teacher-2" />
                    {/* Teacher Stats Row */}
                    <div className="dh-stats-row">
                        <div className="dh-stat-card animate-enter delay-100">
                            <div className="dh-stat-icon" style={{ background: 'oklch(78% 0.16 75 / 0.12)' }}>
                                <TrendingUp size={22} color="oklch(72% 0.16 65)" />
                            </div>
                            <div className="dh-stat-body">
                                <span className="dh-stat-label">CLASS AVG GRADE</span>
                                <span className="dh-stat-value">B+</span>
                                <span className="dh-stat-sub">85% Aggregate</span>
                            </div>
                        </div>

                        <div className="dh-stat-card animate-enter delay-200" style={{ cursor: 'pointer' }} onClick={() => navigate('/dashboard/attendance')}>
                            <div className="dh-stat-icon" style={{ background: 'oklch(62% 0.15 155 / 0.12)' }}>
                                <Calendar size={22} color="oklch(62% 0.15 155)" />
                            </div>
                            <div className="dh-stat-body">
                                <span className="dh-stat-label">OVERALL ATTENDANCE</span>
                                <span className="dh-stat-value">94%</span>
                                <span className="dh-stat-sub">Across all batches</span>
                            </div>
                        </div>

                        <div className="dh-stat-card animate-enter delay-300" style={{ cursor: 'pointer' }} onClick={() => navigate('/dashboard/homework')}>
                            <div className="dh-stat-icon" style={{ background: 'oklch(55% 0.10 240 / 0.12)' }}>
                                <AlertCircle size={22} color="oklch(55% 0.10 240)" />
                            </div>
                            <div className="dh-stat-body">
                                <span className="dh-stat-label">NEEDS GRADING</span>
                                <span className="dh-stat-value">28</span>
                                <span className="dh-stat-sub">Pending Submissions</span>
                            </div>
                        </div>
                    </div>

                    {/* Action Required */}
                    <div className="dh-roadmap-banner dh-banner-warning animate-enter delay-300" style={{ cursor: 'pointer' }} onClick={() => navigate('/dashboard/doubts')}>
                        <div className="dh-roadmap-left">
                            <div className="dh-roadmap-icon dh-icon-warning">
                                <AlertCircle size={24} />
                            </div>
                            <div>
                                <h3>Action Required: 5 Unanswered Doubts</h3>
                                <p>Calculus integration doubts pending from Section B.</p>
                            </div>
                        </div>
                        <button className="dh-roadmap-btn dh-btn-warning" onClick={(e) => { e.stopPropagation(); navigate('/dashboard/doubts'); }}>Resolve Now</button>
                    </div>

                    {/* Today's Schedule */}
                    <div className="dh-section-title animate-enter delay-400">Today's Schedule</div>
                    <div className="dh-tasks-card animate-enter delay-400">
                        <div className="dh-task-item dh-task-with-action">
                            <div className="dh-task-left">
                                <div className="task-priority-bar high" />
                                <div className="task-info">
                                    <span className="task-title">10:00 AM - Physics (Section A)</span>
                                    <span className="task-due"><Clock size={12} /> Ongoing</span>
                                </div>
                            </div>
                            <button className="dh-task-action-btn">Start Live Class</button>
                        </div>
                        <div className="dh-task-item">
                            <div className="task-priority-bar medium" />
                            <div className="task-info">
                                <span className="task-title">1:30 PM - Advanced Mechanics (Section B)</span>
                                <span className="task-due"><Clock size={12} /> Upcoming</span>
                            </div>
                        </div>
                        <div className="dh-task-item">
                            <div className="task-priority-bar low" />
                            <div className="task-info">
                                <span className="task-title">3:00 PM - Faculty Meeting</span>
                                <span className="task-due"><Clock size={12} /> Upcoming</span>
                            </div>
                        </div>
                    </div>
                </>
            ) : (
                /* Parent Overview */
                <>
                    <div className="brutal-accent-square pos-parent-1" />
                    <div className="brutal-accent-square pos-parent-2" />
                    <div className="parent-overview-grid">
                        <div className="dh-parent-card animate-enter delay-100">
                            <div className="parent-card-header">
                                <BarChart2 size={20} />
                                <h3>Academic Summary</h3>
                            </div>
                            <div className="parent-stat-row">
                                <span className="parent-label">Attendance</span>
                                <span className="parent-val accent">{childOverview.attendance}</span>
                            </div>
                            <div className="parent-stat-row">
                                <span className="parent-label">Homework</span>
                                <span className="parent-val">{childOverview.homework}</span>
                            </div>
                            <div className="parent-stat-row">
                                <span className="parent-label">Behavior</span>
                                <span className="parent-val success">{childOverview.behavior}</span>
                            </div>
                        </div>
                        <div className="dh-parent-card animate-enter delay-200">
                            <div className="parent-card-header">
                                <FileText size={20} />
                                <h3>Teacher Remarks</h3>
                            </div>
                            <p className="remark-text">{childOverview.lastRemark}</p>
                        </div>
                        <div className="dh-parent-card animate-enter delay-300">
                            <div className="parent-card-header">
                                <Wallet size={20} />
                                <h3>Fee Status</h3>
                            </div>
                            <p className="fee-text">{childOverview.upcomingFees}</p>
                            <button className="dh-roadmap-btn" style={{ marginTop: 'var(--space-md)' }}>Pay Now</button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default DashboardHome;
