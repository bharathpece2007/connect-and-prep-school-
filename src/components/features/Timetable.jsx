import React, { useState } from 'react';
import { Clock, Plus, CheckSquare, Square, Calendar, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/useAuth';
import { mockBackend } from '../../services/mockBackend';
import '../features/FeatureStyles.css';

const Timetable = () => {
    const { user } = useAuth();
    const [mainTab, setMainTab] = useState('school'); // 'school', 'personal', 'todo'
    const [viewMode, setViewMode] = useState('daily'); // 'daily', 'weekly'
    const [selectedDay, setSelectedDay] = useState(0); // 0 = Mon

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

    // Mock Personal Study Timetable data (School Level)
    const [selfStudy] = useState({
        periods: ['Slot 1 (5:30 - 6:30 PM)', 'Slot 2 (7:00 - 8:30 PM)', 'Slot 3 (9:00 - 10:00 PM)'],
        schedule: [
            { day: 'Monday', slots: [{ period: 1, subject: 'Mathematics', goal: 'Algebra Exercise 3.2', span: 1 }, { period: 2, subject: 'Science', goal: 'Physics Laws of Motion Problems', span: 2 }] },
            { day: 'Tuesday', slots: [{ period: 1, subject: 'English', goal: 'Grammar & Essay Practice', span: 1 }, { period: 2, subject: 'Social Studies', goal: 'History Chapter 5 Notes', span: 1 }, { period: 3, subject: 'Mathematics', goal: 'Geometry Theorem Proofs', span: 1 }] },
            { day: 'Wednesday', slots: [{ period: 1, subject: 'Weekly Test Revision', goal: 'Full Revision for Thursday Quiz', span: 3 }] },
            { day: 'Thursday', slots: [{ period: 1, subject: 'Science', goal: 'Chemistry Periodic Table Quiz Prep', span: 2 }, { period: 3, subject: 'Computer Science', goal: 'Python Looping Exercises', span: 1 }] },
            { day: 'Friday', slots: [{ period: 1, subject: 'Social Studies', goal: 'Geography Map Marking', span: 1 }, { period: 2, subject: 'Mathematics', goal: 'Trigonometry Formula Practice', span: 2 }] },
            { day: 'Saturday', slots: [{ period: 1, subject: 'Self Assessment', goal: 'Solving Model Question Paper', span: 3 }] }
        ]
    });

    // Mock To-Do tasks (School Level)
    const [todos, setTodos] = useState([
        { id: 1, text: 'Complete Math Homework - Ex 5.1 Q1 to Q10', done: false, category: 'Mathematics', priority: 'high' },
        { id: 2, text: 'Submit Science Lab Record (Experiment 3)', done: true, category: 'Science', priority: 'high' },
        { id: 3, text: 'Read English Literature Chapter 4 & write summary', done: false, category: 'English', priority: 'medium' },
        { id: 4, text: 'Practice Computer Science Python Loop programs', done: false, category: 'Computer Science', priority: 'medium' },
        { id: 5, text: 'Draw Map of India for Social Studies Homework', done: false, category: 'Social Studies', priority: 'low' }
    ]);
    const [newTask, setNewTask] = useState('');

    const toggleTodo = (id) => {
        setTodos(todos.map(t => t.id === id ? { ...t, done: !t.done } : t));
    };

    const handleAddTodo = () => {
        if (!newTask.trim()) return;
        setTodos([...todos, { id: Date.now(), text: newTask, done: false, category: 'General', priority: 'medium' }]);
        setNewTask('');
    };

    // Modern Grid Schedule for School
    const schoolSchedule = {
        Monday: [
            { period: 1, code: 'MATH301', title: 'Mathematics', teacher: 'Dr. Anita Roy', time: '8:00 - 8:45', type: 'LECTURE', assignment: 'Ch 7 Ex 4.2' },
            { period: 2, code: 'PHYS204', title: 'Science', teacher: 'Prof. Vikram Shah', time: '8:45 - 9:30', type: 'LECTURE' },
            { period: 3, code: 'ENG102', title: 'English', teacher: 'Dr. Meera Sen', time: '9:30 - 10:15', type: 'LECTURE', assignment: 'Sonnet Essay Draft' },
            { period: 0, code: 'BREAK', title: 'RECESS', teacher: '', time: '10:15 - 10:30', type: 'RECESS' },
            { period: 4, code: 'SST101', title: 'Social Studies', teacher: 'Mr. Khan', time: '10:30 - 11:15', type: 'LECTURE' },
            { period: 5, code: 'CS201', title: 'Computer Science', teacher: 'Er. Rajesh Kumar', time: '11:15 - 12:00', type: 'LAB' }
        ],
        Tuesday: [
            { period: 1, code: 'PHYS204', title: 'Science', teacher: 'Prof. Vikram Shah', time: '8:00 - 8:45', type: 'LECTURE', assignment: 'Lab Report Exp 3' },
            { period: 2, code: 'MATH301', title: 'Mathematics', teacher: 'Dr. Anita Roy', time: '8:45 - 9:30', type: 'LECTURE' },
            { period: 3, code: 'CS201', title: 'Computer Science', teacher: 'Er. Rajesh Kumar', time: '9:30 - 10:15', type: 'LAB' },
            { period: 0, code: 'BREAK', title: 'RECESS', teacher: '', time: '10:15 - 10:30', type: 'RECESS' },
            { period: 4, code: 'ENG102', title: 'English', teacher: 'Dr. Meera Sen', time: '10:30 - 11:15', type: 'LECTURE' },
            { period: 5, code: 'SST101', title: 'Social Studies', teacher: 'Mr. Khan', time: '11:15 - 12:00', type: 'LECTURE' }
        ],
        Wednesday: [
            { period: 1, code: 'ENG102', title: 'English', teacher: 'Dr. Meera Sen', time: '8:00 - 8:45', type: 'LECTURE' },
            { period: 2, code: 'MATH301', title: 'Mathematics', teacher: 'Dr. Anita Roy', time: '8:45 - 9:30', type: 'LECTURE' },
            { period: 3, code: 'PHYS204', title: 'Science', teacher: 'Prof. Vikram Shah', time: '9:30 - 10:15', type: 'LECTURE' },
            { period: 0, code: 'BREAK', title: 'RECESS', teacher: '', time: '10:15 - 10:30', type: 'RECESS' },
            { period: 4, code: 'CS201', title: 'Computer Science', teacher: 'Er. Rajesh Kumar', time: '10:30 - 11:15', type: 'LAB' },
            { period: 5, code: 'SST101', title: 'Social Studies', teacher: 'Mr. Khan', time: '11:15 - 12:00', type: 'LECTURE' }
        ],
        Thursday: [
            { period: 1, code: 'MATH301', title: 'Mathematics', teacher: 'Dr. Anita Roy', time: '8:00 - 8:45', type: 'LECTURE' },
            { period: 2, code: 'ENG102', title: 'English', teacher: 'Dr. Meera Sen', time: '8:45 - 9:30', type: 'LECTURE' },
            { period: 3, code: 'PHYS204', title: 'Science', teacher: 'Prof. Vikram Shah', time: '9:30 - 10:15', type: 'LAB' },
            { period: 0, code: 'BREAK', title: 'RECESS', teacher: '', time: '10:15 - 10:30', type: 'RECESS' },
            { period: 4, code: 'SST101', title: 'Social Studies', teacher: 'Mr. Khan', time: '10:30 - 11:15', type: 'LECTURE' },
            { period: 5, code: 'CS201', title: 'Computer Science', teacher: 'Er. Rajesh Kumar', time: '11:15 - 12:00', type: 'LECTURE' }
        ],
        Friday: [
            { period: 1, code: 'PHYS204', title: 'Science', teacher: 'Prof. Vikram Shah', time: '8:00 - 8:45', type: 'LECTURE' },
            { period: 2, code: 'ENG102', title: 'English', teacher: 'Dr. Meera Sen', time: '8:45 - 9:30', type: 'LECTURE' },
            { period: 3, code: 'MATH301', title: 'Mathematics', teacher: 'Dr. Anita Roy', time: '9:30 - 10:15', type: 'LECTURE' },
            { period: 0, code: 'BREAK', title: 'RECESS', teacher: '', time: '10:15 - 10:30', type: 'RECESS' },
            { period: 4, code: 'CS201', title: 'Computer Science', teacher: 'Er. Rajesh Kumar', time: '10:30 - 11:15', type: 'LAB' },
            { period: 5, code: 'SST101', title: 'Social Studies', teacher: 'Mr. Khan', time: '11:15 - 12:00', type: 'LECTURE' }
        ],
        Saturday: [
            { period: 1, code: 'MATH301', title: 'Mathematics', teacher: 'Dr. Anita Roy', time: '8:00 - 8:45', type: 'LECTURE' },
            { period: 2, code: 'PHYS204', title: 'Science', teacher: 'Prof. Vikram Shah', time: '8:45 - 9:30', type: 'LECTURE' },
            { period: 3, code: 'ENG102', title: 'English', teacher: 'Dr. Meera Sen', time: '9:30 - 10:15', type: 'LECTURE' }
        ]
    };

    return (
        <div className="feature-container" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Top Bar Navigation Pills */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ display: 'flex', background: '#111116', border: '1.5px solid rgba(255, 255, 255, 0.12)', padding: '4px', borderRadius: '8px', gap: '4px' }}>
                    <button
                        onClick={() => setMainTab('school')}
                        style={{
                            background: mainTab === 'school' ? '#3b82f6' : 'transparent',
                            color: mainTab === 'school' ? '#FFFFFF' : 'var(--text-tertiary)',
                            border: 'none',
                            padding: '8px 20px',
                            fontWeight: '800',
                            fontFamily: 'var(--font-mono)',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            transition: 'all 0.2s'
                        }}
                    >
                        SCHOOL
                    </button>
                    <button
                        onClick={() => setMainTab('personal')}
                        style={{
                            background: mainTab === 'personal' ? '#3b82f6' : 'transparent',
                            color: mainTab === 'personal' ? '#FFFFFF' : 'var(--text-tertiary)',
                            border: 'none',
                            padding: '8px 20px',
                            fontWeight: '800',
                            fontFamily: 'var(--font-mono)',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            transition: 'all 0.2s'
                        }}
                    >
                        PERSONAL
                    </button>
                    <button
                        onClick={() => setMainTab('todo')}
                        style={{
                            background: mainTab === 'todo' ? '#3b82f6' : 'transparent',
                            color: mainTab === 'todo' ? '#FFFFFF' : 'var(--text-tertiary)',
                            border: 'none',
                            padding: '8px 20px',
                            fontWeight: '800',
                            fontFamily: 'var(--font-mono)',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            transition: 'all 0.2s'
                        }}
                    >
                        TODO
                    </button>
                </div>
            </div>

            {/* TAB 1: SCHOOL TIMETABLE */}
            {mainTab === 'school' && (
                <div style={{ background: '#111116', border: '1.5px solid rgba(255, 255, 255, 0.12)', padding: '1.5rem', borderRadius: '12px', overflowX: 'auto', boxShadow: '4px 4px 0px #000000' }}>
                    {/* Header Bar inside card */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3 style={{ margin: 0, fontFamily: 'var(--font-mono)', color: '#FFD600', textTransform: 'uppercase', fontSize: '1.1rem' }}>
                            Weekly Class Timetable
                        </h3>

                        {user?.role === 'teacher' && (
                            <button className="action-btn" style={{ fontSize: '0.75rem', padding: '6px 12px' }}>
                                <Plus size={14} /> Add Class Slot
                            </button>
                        )}
                    </div>

                    {/* Matrix Grid Layout exactly matching screenshot */}
                    <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr 1fr 24px 1fr 1fr 24px 1fr 1fr', gap: '10px', minWidth: '920px', alignItems: 'stretch' }}>
                        {/* Matrix Header Row */}
                        <div style={{ padding: '12px', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#FFD600', fontWeight: '900', textAlign: 'center', textTransform: 'uppercase' }}>
                            DAY
                        </div>
                        <div style={{ padding: '12px', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-tertiary)', fontWeight: '800', textAlign: 'center' }}>1</div>
                        <div style={{ padding: '12px', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-tertiary)', fontWeight: '800', textAlign: 'center' }}>2</div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)', writingMode: 'vertical-rl' }}>BREAK</div>
                        <div style={{ padding: '12px', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-tertiary)', fontWeight: '800', textAlign: 'center' }}>3</div>
                        <div style={{ padding: '12px', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-tertiary)', fontWeight: '800', textAlign: 'center' }}>4</div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)', writingMode: 'vertical-rl' }}>LUNCH</div>
                        <div style={{ padding: '12px', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-tertiary)', fontWeight: '800', textAlign: 'center' }}>5</div>
                        <div style={{ padding: '12px', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-tertiary)', fontWeight: '800', textAlign: 'center' }}>6</div>

                        {/* MONDAY */}
                        <div style={{ padding: '14px', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', fontWeight: '900', color: '#FFFFFF', display: 'flex', flexDirection: 'column', gap: '4px', justifyContent: 'center' }}>
                            MONDAY
                            <span style={{ fontSize: '0.65rem', background: 'rgba(255,214,0,0.15)', color: '#FFD600', padding: '2px 6px', borderRadius: '3px', width: 'fit-content', border: '1px solid rgba(255,214,0,0.3)' }}>TODAY</span>
                        </div>
                        {/* Slot 1-2 Span */}
                        <div style={{ gridColumn: 'span 2', background: 'rgba(255,214,0,0.06)', border: '1px solid rgba(255,214,0,0.3)', borderRadius: '8px', padding: '12px 16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '75px' }}>
                            <div style={{ fontWeight: '800', fontSize: '0.95rem', color: '#FFFFFF' }}>CSE-H</div>
                            <span style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', fontWeight: '900', color: '#FFD600', background: 'rgba(255,214,0,0.2)', padding: '2px 6px', borderRadius: '3px', width: 'fit-content' }}>LECTURE</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', color: '#444', fontFamily: 'var(--font-mono)' }}>|</div>
                        {/* Slot 3 */}
                        <div style={{ gridColumn: 'span 2', background: 'rgba(16, 185, 129, 0.06)', border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: '8px', padding: '12px 16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                            <div style={{ fontWeight: '800', fontSize: '0.95rem', color: '#FFFFFF' }}>ECE-A</div>
                            <span style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', fontWeight: '900', color: '#10B981', background: 'rgba(16, 185, 129, 0.2)', padding: '2px 6px', borderRadius: '3px', width: 'fit-content' }}>LAB</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', color: '#444', fontFamily: 'var(--font-mono)' }}>|</div>
                        {/* Slot 5-6 */}
                        <div style={{ gridColumn: 'span 2', background: 'rgba(59, 130, 246, 0.06)', border: '1px solid rgba(59, 130, 246, 0.3)', borderRadius: '8px', padding: '12px 16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                            <div style={{ fontWeight: '800', fontSize: '0.95rem', color: '#FFFFFF' }}>AIML-C</div>
                            <span style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', fontWeight: '900', color: '#3B82F6', background: 'rgba(59, 130, 246, 0.2)', padding: '2px 6px', borderRadius: '3px', width: 'fit-content' }}>LECTURE</span>
                        </div>

                        {/* TUESDAY */}
                        <div style={{ padding: '14px', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', fontWeight: '900', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center' }}>
                            TUESDAY
                        </div>
                        <div style={{ background: 'rgba(255,214,0,0.06)', border: '1px solid rgba(255,214,0,0.2)', borderRadius: '8px', padding: '12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '75px' }}>
                            <div style={{ fontWeight: '800', fontSize: '0.85rem', color: '#FFFFFF' }}>EEE-B</div>
                            <span style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', fontWeight: '800', color: '#FFD600' }}>LECTURE</span>
                        </div>
                        <div style={{ background: 'rgba(239, 68, 68, 0.06)', border: '1px solid rgba(239, 68, 68, 0.2)', borderRadius: '8px', padding: '12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                            <div style={{ fontWeight: '800', fontSize: '0.85rem', color: '#FFFFFF' }}>ME-D</div>
                            <span style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', fontWeight: '800', color: '#EF4444' }}>LECTURE</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', color: '#444', fontFamily: 'var(--font-mono)' }}>|</div>
                        <div style={{ background: 'rgba(16, 185, 129, 0.06)', border: '1px solid rgba(16, 185, 129, 0.2)', borderRadius: '8px', padding: '12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                            <div style={{ fontWeight: '800', fontSize: '0.85rem', color: '#FFFFFF' }}>CV-A</div>
                            <span style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', fontWeight: '800', color: '#10B981' }}>LECTURE</span>
                        </div>
                        <div style={{ background: '#14141A', border: '1px dashed rgba(255,255,255,0.06)', borderRadius: '8px' }} />
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', color: '#444', fontFamily: 'var(--font-mono)' }}>|</div>
                        <div style={{ gridColumn: 'span 2', background: 'rgba(255,214,0,0.06)', border: '1px solid rgba(255,214,0,0.2)', borderRadius: '8px', padding: '12px 16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                            <div style={{ fontWeight: '800', fontSize: '0.95rem', color: '#FFFFFF' }}>CSE-H</div>
                            <span style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', fontWeight: '900', color: '#FFD600', background: 'rgba(255,214,0,0.2)', padding: '2px 6px', borderRadius: '3px', width: 'fit-content' }}>LAB</span>
                        </div>

                        {/* WEDNESDAY */}
                        <div style={{ padding: '14px', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', fontWeight: '900', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center' }}>
                            WEDNESDAY
                        </div>
                        <div style={{ gridColumn: 'span 2', background: '#14141A', border: '1px dashed rgba(255,255,255,0.06)', borderRadius: '8px' }} />
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', color: '#444', fontFamily: 'var(--font-mono)' }}>|</div>
                        <div style={{ background: 'rgba(16, 185, 129, 0.06)', border: '1px solid rgba(16, 185, 129, 0.2)', borderRadius: '8px', padding: '12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '75px' }}>
                            <div style={{ fontWeight: '800', fontSize: '0.85rem', color: '#FFFFFF' }}>ECE-A</div>
                            <span style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', fontWeight: '800', color: '#10B981' }}>LECTURE</span>
                        </div>
                        <div style={{ background: '#14141A', border: '1px dashed rgba(255,255,255,0.06)', borderRadius: '8px' }} />
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', color: '#444', fontFamily: 'var(--font-mono)' }}>|</div>
                        <div style={{ gridColumn: 'span 2', background: 'rgba(59, 130, 246, 0.06)', border: '1px solid rgba(59, 130, 246, 0.2)', borderRadius: '8px', padding: '12px 16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                            <div style={{ fontWeight: '800', fontSize: '0.95rem', color: '#FFFFFF' }}>AIML-C</div>
                            <span style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', fontWeight: '900', color: '#3B82F6', background: 'rgba(59, 130, 246, 0.2)', padding: '2px 6px', borderRadius: '3px', width: 'fit-content' }}>LAB</span>
                        </div>

                        {/* THURSDAY */}
                        <div style={{ padding: '14px', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', fontWeight: '900', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center' }}>
                            THURSDAY
                        </div>
                        <div style={{ gridColumn: 'span 2', background: 'rgba(255,214,0,0.06)', border: '1px solid rgba(255,214,0,0.2)', borderRadius: '8px', padding: '12px 16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '75px' }}>
                            <div style={{ fontWeight: '800', fontSize: '0.95rem', color: '#FFFFFF' }}>EEE-B</div>
                            <span style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', fontWeight: '900', color: '#FFD600', background: 'rgba(255,214,0,0.2)', padding: '2px 6px', borderRadius: '3px', width: 'fit-content' }}>TUTORIAL</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', color: '#444', fontFamily: 'var(--font-mono)' }}>|</div>
                        <div style={{ background: '#14141A', border: '1px dashed rgba(255,255,255,0.06)', borderRadius: '8px' }} />
                        <div style={{ background: 'rgba(239, 68, 68, 0.06)', border: '1px solid rgba(239, 68, 68, 0.2)', borderRadius: '8px', padding: '12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                            <div style={{ fontWeight: '800', fontSize: '0.85rem', color: '#FFFFFF' }}>ME-D</div>
                            <span style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', fontWeight: '800', color: '#EF4444' }}>LECTURE</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', color: '#444', fontFamily: 'var(--font-mono)' }}>|</div>
                        <div style={{ background: 'rgba(16, 185, 129, 0.06)', border: '1px solid rgba(16, 185, 129, 0.2)', borderRadius: '8px', padding: '12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                            <div style={{ fontWeight: '800', fontSize: '0.85rem', color: '#FFFFFF' }}>CV-A</div>
                            <span style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', fontWeight: '800', color: '#10B981' }}>LECTURE</span>
                        </div>
                        <div style={{ background: 'rgba(255,214,0,0.06)', border: '1px solid rgba(255,214,0,0.2)', borderRadius: '8px', padding: '12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                            <div style={{ fontWeight: '800', fontSize: '0.85rem', color: '#FFFFFF' }}>CSE-H</div>
                            <span style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', fontWeight: '800', color: '#FFD600' }}>LECTURE</span>
                        </div>

                        {/* FRIDAY */}
                        <div style={{ padding: '14px', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', fontWeight: '900', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center' }}>
                            FRIDAY
                        </div>
                        <div style={{ background: 'rgba(16, 185, 129, 0.06)', border: '1px solid rgba(16, 185, 129, 0.2)', borderRadius: '8px', padding: '12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '75px' }}>
                            <div style={{ fontWeight: '800', fontSize: '0.85rem', color: '#FFFFFF' }}>ECE-A</div>
                            <span style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', fontWeight: '800', color: '#10B981' }}>LECTURE</span>
                        </div>
                        <div style={{ background: 'rgba(59, 130, 246, 0.06)', border: '1px solid rgba(59, 130, 246, 0.2)', borderRadius: '8px', padding: '12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                            <div style={{ fontWeight: '800', fontSize: '0.85rem', color: '#FFFFFF' }}>AIML-C</div>
                            <span style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', fontWeight: '800', color: '#3B82F6' }}>LECTURE</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', color: '#444', fontFamily: 'var(--font-mono)' }}>|</div>
                        <div style={{ gridColumn: 'span 2', background: 'rgba(255,214,0,0.06)', border: '1px solid rgba(255,214,0,0.2)', borderRadius: '8px', padding: '12px 16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                            <div style={{ fontWeight: '800', fontSize: '0.95rem', color: '#FFFFFF' }}>EEE-B</div>
                            <span style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', fontWeight: '900', color: '#FFD600', background: 'rgba(255,214,0,0.2)', padding: '2px 6px', borderRadius: '3px', width: 'fit-content' }}>TUTORIAL</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', color: '#444', fontFamily: 'var(--font-mono)' }}>|</div>
                        <div style={{ background: '#14141A', border: '1px dashed rgba(255,255,255,0.06)', borderRadius: '8px' }} />
                        <div style={{ background: 'rgba(239, 68, 68, 0.06)', border: '1px solid rgba(239, 68, 68, 0.2)', borderRadius: '8px', padding: '12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                            <div style={{ fontWeight: '800', fontSize: '0.85rem', color: '#FFFFFF' }}>ME-D</div>
                            <span style={{ fontSize: '0.65rem', fontFamily: 'var(--font-mono)', fontWeight: '800', color: '#EF4444' }}>LECTURE</span>
                        </div>
                    </div>
                </div>
            )}

            {/* TAB 2: PERSONAL SELF-STUDY TIMETABLE */}
            {mainTab === 'personal' && (
                <div style={{ background: '#111116', border: '1.5px solid rgba(255, 255, 255, 0.12)', padding: '1.5rem', borderRadius: '8px' }}>
                    <h3 style={{ margin: '0 0 1.25rem 0', fontFamily: 'var(--font-mono)', color: '#FFD600', textTransform: 'uppercase' }}>
                        Self-Study Evening Timetable
                    </h3>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ background: '#18181F', borderBottom: '1.5px solid rgba(255,255,255,0.12)' }}>
                                    <th style={{ padding: '12px 16px', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#FFD600' }}>DAY</th>
                                    {selfStudy.periods.map((p, i) => (
                                        <th key={i} style={{ padding: '12px 16px', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>{p}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {selfStudy.schedule.map((dayObj) => (
                                    <tr key={dayObj.day} style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                                        <td style={{ padding: '14px 16px', fontFamily: 'var(--font-mono)', fontWeight: '800', color: '#FFFFFF' }}>{dayObj.day}</td>
                                        {dayObj.slots.map((s, idx) => (
                                            <td key={idx} colSpan={s.span || 1} style={{ padding: '8px 10px' }}>
                                                <div style={{ background: 'rgba(59, 130, 246, 0.15)', border: '1px solid #3b82f6', padding: '10px 12px', borderRadius: '6px' }}>
                                                    <div style={{ fontWeight: '700', fontSize: '0.85rem', color: '#FFFFFF' }}>{s.subject}</div>
                                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '2px' }}>{s.goal}</div>
                                                </div>
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* TAB 3: TO-DO LIST */}
            {mainTab === 'todo' && (
                <div style={{ background: '#111116', border: '1.5px solid rgba(255, 255, 255, 0.12)', padding: '1.5rem', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <h3 style={{ margin: 0, fontFamily: 'var(--font-mono)', color: '#FFD600', textTransform: 'uppercase' }}>
                        Study Tasks & Homework To-Do
                    </h3>

                    {/* New Task Bar */}
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <input
                            type="text"
                            placeholder="Add a new study task or homework reminder..."
                            value={newTask}
                            onChange={e => setNewTask(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && handleAddTodo()}
                            style={{ flex: 1, background: '#18181F', border: '1px solid rgba(255,255,255,0.12)', padding: '10px 14px', borderRadius: '6px', color: '#FFFFFF', outline: 'none' }}
                        />
                        <button onClick={handleAddTodo} className="action-btn">
                            <Plus size={16} /> Add Task
                        </button>
                    </div>

                    {/* Task Item List */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {todos.map(task => (
                            <div
                                key={task.id}
                                onClick={() => toggleTodo(task.id)}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    background: '#18181F',
                                    border: '1px solid rgba(255,255,255,0.08)',
                                    padding: '12px 16px',
                                    borderRadius: '6px',
                                    cursor: 'pointer',
                                    opacity: task.done ? 0.5 : 1
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    {task.done ? <CheckSquare size={20} color="#10B981" /> : <Square size={20} color="var(--text-tertiary)" />}
                                    <span style={{ fontSize: '0.9rem', color: '#FFFFFF', textDecoration: task.done ? 'line-through' : 'none' }}>{task.text}</span>
                                </div>
                                <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(255,214,0,0.1)', color: '#FFD600', padding: '2px 8px', borderRadius: '4px' }}>
                                    {task.category}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Timetable;
