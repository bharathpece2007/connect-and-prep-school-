// ═══════════════════════════════════════════════════
// ROLE-BASED DASHBOARD TABS BLUEPRINT CONFIGURATION
// ═══════════════════════════════════════════════════
// You can edit these arrays to add, remove, or modify tabs for each user role.
// Any tab added here will automatically render in the sidebar and main view.
// If the tab 'id' matches a path registered in App.jsx (e.g. 'homework', 'attendance'),
// it will load the fully interactive system page. Otherwise, it loads its placeholder.

export const ROLE_BLUEPRINTS = {
  student: [
    // SECTION 1: Core Academic Workspace
    { 
      id: 'overview', 
      label: 'Overview / Home', 
      icon: 'Layout', 
      component: 'StudentOverview' 
    },
    { 
      id: 'courses', 
      label: 'My Courses', 
      icon: 'BookOpen', 
      component: 'StudentCourses' 
    },
    { 
      id: 'timetable', 
      label: 'Timetable', 
      icon: 'Clock', 
      component: 'StudentOverview' 
    },
    { 
      id: 'attendance', 
      label: 'Attendance List', 
      icon: 'Calendar', 
      component: 'StudentAttendance' 
    },
    { 
      id: 'report-card', 
      label: 'Report Card', 
      icon: 'BarChart2', 
      component: 'StudentGrades' 
    },
    
    // SECTION SEPARATOR
    { type: 'divider' },
    
    // SECTION 2: AI Tools, Support & Notices
    { 
      id: 'homework', 
      label: 'Homework Hub', 
      icon: 'BookOpenCheck', 
      component: 'StudentAssignments' 
    },
    { 
      id: 'prep-box', 
      label: 'Prep Box AI', 
      icon: 'Bot', 
      component: 'StudentOverview' 
    },
    { 
      id: 'doubts', 
      label: 'Doubt Solving', 
      icon: 'MessageSquare', 
      component: 'StudentOverview' 
    },
    { 
      id: 'notices', 
      label: 'Notice Board', 
      icon: 'Megaphone', 
      component: 'StudentAnnouncements' 
    },
    { 
      id: 'notes', 
      label: 'Notes', 
      icon: 'StickyNote', 
      component: 'Notes'  
    },
    { 
      id: 'help-care', 
      label: 'Help & Care Box', 
      icon: 'Heart', 
      component: 'StudentOverview' 
    },
  ],
  
  teacher: [
    // SECTION 1: Core Class Management
    { 
      id: 'overview', 
      label: 'Teacher Dashboard', 
      icon: 'Layout', 
      component: 'TeacherOverview' 
    },
    { 
      id: 'manage-classes', 
      label: 'Manage Classes', 
      icon: 'BookOpen', 
      component: 'TeacherClasses' 
    },
    { 
      id: 'timetable', 
      label: 'Class Scheduler', 
      icon: 'Clock', 
      component: 'TeacherOverview' 
    },
    { 
      id: 'attendance', 
      label: 'Attendance Tracker', 
      icon: 'Calendar', 
      component: 'TeacherAttendance' 
    },
    { 
      id: 'roster', 
      label: 'Student Roster', 
      icon: 'Users', 
      component: 'TeacherRoster' 
    },
    { 
      id: 'report-card', 
      label: 'Gradebook & Analytics', 
      icon: 'BarChart2', 
      component: 'TeacherOverview' 
    },
    
    // SECTION SEPARATOR
    { type: 'divider' },
    
    // SECTION 2: Evaluation, AI Tools & Communications
    { 
      id: 'homework', 
      label: 'Assignment Manager', 
      icon: 'BookOpenCheck', 
      component: 'TeacherGrading' 
    },
    { 
      id: 'prep-box', 
      label: 'AI Lesson Builder', 
      icon: 'Bot', 
      component: 'TeacherOverview' 
    },
    { 
      id: 'doubts', 
      label: 'Doubt Resolution Center', 
      icon: 'MessageSquare', 
      component: 'TeacherOverview' 
    },
    { 
      id: 'notices', 
      label: 'Announcement Broadcaster', 
      icon: 'Megaphone', 
      component: 'TeacherAnnouncements' 
    },
    { 
      id: 'help-care', 
      label: 'Student Wellness Monitor', 
      icon: 'Heart', 
      component: 'TeacherOverview' 
    },
  ],
  
  parent: [
    // SECTION 1: Academic Summary
    { 
      id: 'overview', 
      label: 'Child Overview', 
      icon: 'Layout', 
      component: 'ParentOverview' 
    },
    { 
      id: 'report-card', 
      label: 'Grades & Progress', 
      icon: 'BarChart2', 
      component: 'ParentProgress' 
    },
    { 
      id: 'attendance', 
      label: 'Attendance Summary', 
      icon: 'Calendar', 
      component: 'ParentAttendance' 
    },
    { 
      id: 'timetable', 
      label: 'Timetable', 
      icon: 'Clock', 
      component: 'ParentOverview' 
    },
    
    // SECTION SEPARATOR
    { type: 'divider' },
    
    // SECTION 2: Support, Notices & Financials
    { 
      id: 'teacher-comms', 
      label: 'Teacher Communications', 
      icon: 'MessageSquare', 
      component: 'ParentComms' 
    },
    { 
      id: 'fees', 
      label: 'Fee Statements', 
      icon: 'Wallet', 
      component: 'ParentFees' 
    },
    { 
      id: 'notices', 
      label: 'Notice Board', 
      icon: 'Megaphone', 
      component: 'ParentOverview' 
    },
    { 
      id: 'help-care', 
      label: 'Help & Care Box', 
      icon: 'Heart', 
      component: 'ParentOverview' 
    },
  ]
};
