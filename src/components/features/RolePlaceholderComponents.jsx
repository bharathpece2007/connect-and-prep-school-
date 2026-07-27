import React, { useState } from 'react';
import { Folder } from 'lucide-react';
import { BookOpen, Clock, Users, CheckCircle, AlertCircle, Calendar, MessageSquare, Wallet, FileText, Plus, Search, Filter, ArrowUpRight, Award, ShieldCheck } from 'lucide-react';

// Common Card wrapper for placeholder styling
const PlaceholderCard = ({ title, description, children }) => {
  return (
    <div className="card" style={{ position: 'relative', overflow: 'hidden', marginBottom: '24px' }}>
      <div className="brutal-accent-square" style={{ top: '10px', right: '-30px', width: '120px', height: '120px', opacity: 0.5 }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h2 style={{ fontFamily: 'var(--font-mono)', color: '#FFD600', textTransform: 'uppercase', margin: 0, fontSize: '1.25rem' }}>
          {title}
        </h2>
        <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-tertiary)', border: '1px solid rgba(255,255,255,0.1)', padding: '4px 8px' }}>
          ROLE BLUEPRINT MODULE
        </span>
      </div>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '20px' }}>
        {description}
      </p>
      {children}
    </div>
  );
};

// ── STUDENT COMPONENTS ──

export const StudentOverview = () => (
  <PlaceholderCard 
    title="Student Overview / Home" 
    description="Your daily academic hub summarizing study streak, pending assignments, and weekly study schedule progress." 
  />
);

export const StudentCourses = () => {
  const [courses] = useState([
    { id: 1, title: 'Class 10 Mathematics — Algebra & Geometry', instructor: 'Dr. Anita Roy', progress: 85, code: 'MATH10', color: '#FFD600', modules: 12 },
    { id: 2, title: 'General Science — Physics & Chemistry', instructor: 'Prof. Vikram Shah', progress: 72, code: 'SCI10', color: '#10B981', modules: 14 },
    { id: 3, title: 'Social Studies — History & Civics', instructor: 'Mr. Khan', progress: 90, code: 'SST10', color: '#3B82F6', modules: 10 },
    { id: 4, title: 'English Literature & Grammar', instructor: 'Dr. Meera Sen', progress: 88, code: 'ENG10', color: '#EC4899', modules: 8 },
    { id: 5, title: 'Computer Science — Web & Digital Basics', instructor: 'Er. Rajesh Kumar', progress: 94, code: 'CS10', color: '#A78BFA', modules: 10 },
  ]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontFamily: 'var(--font-mono)', color: '#FFD600', fontSize: '1.5rem', textTransform: 'uppercase', margin: 0 }}>
          My Enrolled Courses ({courses.length})
        </h1>
        <button className="action-btn">
          <BookOpen size={16} /> Explore Electives
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
        {courses.map(course => (
          <div key={course.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <Folder size={16} className="subject-folder-icon" style={{ marginRight: '4px' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: '800', background: course.color, color: '#000', padding: '3px 8px', borderRadius: '2px' }}>
                {course.code}
              </span>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>
                {course.modules} Modules
              </span>
            </div>
            
            <h3 style={{ fontFamily: 'var(--font-mono)', color: '#FFFFFF', fontSize: '1.1rem', margin: 0 }}>
              {course.title}
            </h3>
            
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Instructor: {course.instructor}
            </span>

            {/* Progress Bar */}
            <div style={{ marginTop: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontFamily: 'var(--font-mono)', marginBottom: '6px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Syllabus Covered</span>
                <span style={{ color: course.color, fontWeight: '800' }}>{course.progress}%</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: `${course.progress}%`, height: '100%', background: course.color, transition: 'width 0.4s ease' }} />
              </div>
            </div>

            <button className="hw-submit-btn" style={{ marginTop: '12px', justifyContent: 'center' }}>
              Resume Learning <ArrowUpRight size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export const StudentAssignments = () => (
  <PlaceholderCard 
    title="Assignments Hub" 
    description="View homework prompts, submission deadlines, teacher feedback, and grade details." 
  />
);

export const StudentGrades = () => (
  <PlaceholderCard 
    title="Grades & Progress" 
    description="Full academic transcript, term report cards, GPA projections, and performance charts." 
  />
);

export const StudentAttendance = () => (
  <PlaceholderCard 
    title="Student Attendance Records" 
    description="Track your monthly present/absent logs, leave requests, and overall attendance stats." 
  />
);

export const StudentAnnouncements = () => (
  <PlaceholderCard 
    title="Student Announcements" 
    description="Important notices, school bulletins, emergency alerts, and community posts." 
  />
);


// ── TEACHER COMPONENTS ──

export const TeacherOverview = () => (
  <PlaceholderCard 
    title="Teacher Overview" 
    description="Summary of your ongoing class schedule, student grading status, and class aggregates." 
  />
);

export const TeacherClasses = () => {
  const [classes] = useState([
    { id: 1, name: 'Grade 8 - Section A', subject: 'Physics', students: 38, room: 'Lab 3', timing: '09:00 AM - 10:30 AM' },
    { id: 2, name: 'Grade 9 - Section B', subject: 'Advanced Mechanics', students: 42, room: 'Hall 102', timing: '11:00 AM - 12:30 PM' },
    { id: 3, name: 'Grade 10 - Section C', subject: 'Thermodynamics', students: 35, room: 'Room 204', timing: '02:00 PM - 03:30 PM' },
  ]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontFamily: 'var(--font-mono)', color: '#FFD600', fontSize: '1.5rem', textTransform: 'uppercase', margin: 0 }}>
          Managed Batches & Classes ({classes.length})
        </h1>
        <button className="action-btn">
          <Plus size={16} /> Create New Batch
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
        {classes.map(c => (
          <div key={c.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <Folder size={16} className="subject-folder-icon" style={{ marginRight: '4px' }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: '800', background: '#FFD600', color: '#000', padding: '3px 8px', width: 'fit-content' }}>
              {c.subject}
            </span>
            <h3 style={{ fontFamily: 'var(--font-mono)', color: '#FFFFFF', fontSize: '1.1rem', margin: 0 }}>
              {c.name}
            </h3>
            <div style={{ display: 'flex', gap: '16px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              <span><Users size={14} /> {c.students} Students</span>
              <span><Clock size={14} /> {c.room}</span>
            </div>
            <div style={{ fontSize: '0.8rem', color: '#A0A0B2', fontFamily: 'var(--font-mono)' }}>
              Timing: {c.timing}
            </div>
            <button className="action-btn" style={{ marginTop: '8px', justifyContent: 'center' }}>
              Manage Roster
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export const TeacherGrading = () => (
  <PlaceholderCard 
    title="Grading & Evaluation" 
    description="Create assignments, evaluate student submissions, leave feedback, and publish marks." 
  />
);

export const TeacherRoster = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSection, setSelectedSection] = useState('All');
  
  const [roster] = useState([
    { id: 1, name: 'Aarav Sharma', usn: '4VV25EC001', grade: '8A', attendance: '96%', email: 'aarav@school.edu', status: 'Active', gpa: '3.9' },
    { id: 2, name: 'Bhavna Patel', usn: '4VV25EC002', grade: '8A', attendance: '92%', email: 'bhavna@school.edu', status: 'Active', gpa: '3.8' },
    { id: 3, name: 'Chetan Verma', usn: '4VV25EC003', grade: '8B', attendance: '88%', email: 'chetan@school.edu', status: 'Active', gpa: '3.5' },
    { id: 4, name: 'Divya Nair', usn: '4VV25EC004', grade: '8A', attendance: '98%', email: 'divya@school.edu', status: 'Active', gpa: '4.0' },
    { id: 5, name: 'Eshan Gupta', usn: '4VV25EC005', grade: '8B', attendance: '91%', email: 'eshan@school.edu', status: 'Active', gpa: '3.7' },
    { id: 6, name: 'Farhan Ali', usn: '4VV25EC006', grade: '9A', attendance: '84%', email: 'farhan@school.edu', status: 'Notice Sent', gpa: '3.2' },
  ]);

  const filteredRoster = roster.filter(st => {
    const matchesSearch = st.name.toLowerCase().includes(searchTerm.toLowerCase()) || st.usn.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSection = selectedSection === 'All' || st.grade === selectedSection;
    return matchesSearch && matchesSection;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Title & Top Action Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-mono)', color: '#FFD600', fontSize: '1.5rem', textTransform: 'uppercase', margin: 0 }}>
            STUDENT ROSTER & DIRECTORY
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', margin: '4px 0 0 0' }}>
            Manage student profiles, performance files, and class registers across sections.
          </p>
        </div>
        <button className="action-btn">
          <Plus size={16} /> Enroll New Student
        </button>
      </div>

      {/* Roster Quick Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
        <div className="card" style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '42px', height: '42px', borderRadius: '4px', background: 'rgba(255, 214, 0, 0.12)', border: '1px solid #FFD600', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFD600' }}>
            <Users size={20} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-tertiary)' }}>TOTAL ENROLLED</div>
            <div style={{ fontSize: '1.25rem', fontFamily: 'var(--font-mono)', color: '#FFFFFF', fontWeight: '800' }}>{roster.length} Students</div>
          </div>
        </div>

        <div className="card" style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '42px', height: '42px', borderRadius: '4px', background: 'rgba(16, 185, 129, 0.12)', border: '1px solid #10B981', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10B981' }}>
            <ShieldCheck size={20} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-tertiary)' }}>AVG ATTENDANCE</div>
            <div style={{ fontSize: '1.25rem', fontFamily: 'var(--font-mono)', color: '#10B981', fontWeight: '800' }}>93.1%</div>
          </div>
        </div>

        <div className="card" style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '42px', height: '42px', borderRadius: '4px', background: 'rgba(59, 130, 246, 0.12)', border: '1px solid #3B82F6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3B82F6' }}>
            <Award size={20} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-tertiary)' }}>CLASS GPA AVERAGE</div>
            <div style={{ fontSize: '1.25rem', fontFamily: 'var(--font-mono)', color: '#3B82F6', fontWeight: '800' }}>3.68 / 4.0</div>
          </div>
        </div>
      </div>

      {/* Controls Bar: Search & Section Filters */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', background: '#111116', padding: '12px 16px', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '4px' }}>
        {/* Search Bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#18181F', border: '1px solid rgba(255,255,255,0.12)', padding: '6px 12px', width: '280px' }}>
          <Search size={16} color="var(--text-tertiary)" />
          <input 
            type="text" 
            placeholder="Search by name or USN..." 
            value={searchTerm} 
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ background: 'transparent', border: 'none', color: '#FFFFFF', outline: 'none', width: '100%', fontSize: '0.85rem' }}
          />
        </div>

        {/* Section Filter Pills */}
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)', color: 'var(--text-tertiary)' }}>Section:</span>
          {['All', '8A', '8B', '9A'].map(sec => (
            <button
              key={sec}
              onClick={() => setSelectedSection(sec)}
              style={{
                background: selectedSection === sec ? '#FFD600' : 'rgba(255,255,255,0.05)',
                color: selectedSection === sec ? '#000000' : '#FFFFFF',
                border: selectedSection === sec ? '1px solid #FFD600' : '1px solid rgba(255,255,255,0.1)',
                padding: '4px 12px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                fontWeight: selectedSection === sec ? '800' : '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              {sec}
            </button>
          ))}
        </div>
      </div>

      {/* Styled Student Table / Card Grid */}
      <div style={{ background: '#111116', border: '1.5px solid rgba(255,255,255,0.12)', boxShadow: '4px 4px 0px #000000', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: '#18181F', borderBottom: '1.5px solid rgba(255,255,255,0.12)' }}>
              <th style={{ padding: '14px 16px', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#FFD600', textTransform: 'uppercase' }}>USN Badge</th>
              <th style={{ padding: '14px 16px', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#FFD600', textTransform: 'uppercase' }}>Student Name</th>
              <th style={{ padding: '14px 16px', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#FFD600', textTransform: 'uppercase' }}>Section</th>
              <th style={{ padding: '14px 16px', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#FFD600', textTransform: 'uppercase' }}>Attendance</th>
              <th style={{ padding: '14px 16px', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#FFD600', textTransform: 'uppercase' }}>GPA</th>
              <th style={{ padding: '14px 16px', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#FFD600', textTransform: 'uppercase' }}>Status</th>
              <th style={{ padding: '14px 16px', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#FFD600', textTransform: 'uppercase', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRoster.length > 0 ? (
              filteredRoster.map((st, idx) => (
                <tr key={st.id} style={{ borderBottom: idx !== filteredRoster.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none', transition: 'background 0.2s' }}>
                  <td style={{ padding: '14px 16px' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: '800', background: '#FFD600', color: '#000000', padding: '3px 8px' }}>
                      {st.usn}
                    </span>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontFamily: 'var(--font-mono)', fontSize: '0.85rem' }}>
                        {st.name.charAt(0)}
                      </div>
                      <div>
                        <div style={{ color: '#FFFFFF', fontWeight: '700', fontSize: '0.9rem' }}>{st.name}</div>
                        <div style={{ color: 'var(--text-tertiary)', fontSize: '0.75rem' }}>{st.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '14px 16px', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                    Section {st.grade}
                  </td>
                  <td style={{ padding: '14px 16px', fontFamily: 'var(--font-mono)', color: '#10B981', fontWeight: '800', fontSize: '0.9rem' }}>
                    {st.attendance}
                  </td>
                  <td style={{ padding: '14px 16px', fontFamily: 'var(--font-mono)', color: '#3B82F6', fontWeight: '700', fontSize: '0.85rem' }}>
                    {st.gpa}
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <span style={{
                      fontSize: '0.7rem',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: '800',
                      padding: '3px 8px',
                      textTransform: 'uppercase',
                      background: st.status === 'Active' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                      color: st.status === 'Active' ? '#10B981' : '#EF4444',
                      border: st.status === 'Active' ? '1px solid #10B981' : '1px solid #EF4444'
                    }}>
                      {st.status}
                    </span>
                  </td>
                  <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                    <button className="hw-submit-btn" style={{ margin: 0, padding: '4px 12px', fontSize: '0.75rem' }}>
                      Profile
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" style={{ padding: '30px', textAlign: 'center', color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>
                  No students found matching "{searchTerm}".
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const TeacherAttendance = () => (
  <PlaceholderCard 
    title="Attendance Marker" 
    description="Take roll call, check daily check-ins, approve student leave requests, and export registers." 
  />
);

export const TeacherAnnouncements = () => (
  <PlaceholderCard 
    title="Teacher Announcements" 
    description="Publish class notices, email updates to parents, or broadcast important updates." 
  />
);


// ── PARENT COMPONENTS ──

export const ParentOverview = () => (
  <PlaceholderCard 
    title="Child Overview" 
    description="General dashboard containing child attendance summary, latest teacher remarks, and pending items." 
  />
);

export const ParentProgress = () => (
  <PlaceholderCard 
    title="Academic Progress & Report Card" 
    description="Review report cards, test outcomes, teacher comments, and performance curves." 
  />
);

export const ParentAttendance = () => (
  <PlaceholderCard 
    title="Attendance Summary" 
    description="Check your child's present logs, monthly history, and total absent counts." 
  />
);

export const ParentComms = () => {
  const [messages] = useState([
    { id: 1, teacher: 'Dr. Anita Roy (Maths)', date: 'Today, 10:15 AM', subject: 'Great improvement in Algebra test!', unread: true },
    { id: 2, teacher: 'Prof. Vikram Shah (Physics)', date: 'Yesterday', subject: 'Lab report submission reminder for Friday.', unread: false },
  ]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontFamily: 'var(--font-mono)', color: '#FFD600', fontSize: '1.5rem', textTransform: 'uppercase', margin: 0 }}>
          Teacher Communications
        </h1>
        <button className="action-btn">
          <MessageSquare size={16} /> Send Message to Teacher
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {messages.map(msg => (
          <div key={msg.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderLeft: msg.unread ? '4px solid #FFD600' : '1.5px solid rgba(255,255,255,0.1)' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                <span style={{ fontFamily: 'var(--font-mono)', color: '#FFD600', fontWeight: '800', fontSize: '0.9rem' }}>{msg.teacher}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>{msg.date}</span>
              </div>
              <p style={{ margin: 0, color: '#FFFFFF', fontSize: '0.95rem' }}>{msg.subject}</p>
            </div>
            <button className="action-btn">
              Reply
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export const ParentFees = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontFamily: 'var(--font-mono)', color: '#FFD600', fontSize: '1.5rem', textTransform: 'uppercase', margin: 0 }}>
          Tuition & School Fee Statements
        </h1>
        <button className="action-btn">
          <Wallet size={16} /> Make Online Payment
        </button>
      </div>

      <div className="card" style={{ borderLeft: '4px solid #FFD600' }}>
        <h3 style={{ fontFamily: 'var(--font-mono)', color: '#FFD600', margin: '0 0 10px 0' }}>Term 2 Tuition Fee Due</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', margin: '0 0 15px 0' }}>
          Amount Pending: <strong style={{ color: '#FFFFFF', fontSize: '1.2rem' }}>₹15,000</strong> — Due by June 10, 2026
        </p>
        <button className="action-btn">
          Pay ₹15,000 Now
        </button>
      </div>
    </div>
  );
};
