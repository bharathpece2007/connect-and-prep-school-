import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import { useTheme } from '../../context/ThemeContext';
import { mockBackend } from '../../services/mockBackend';
import * as LucideIcons from 'lucide-react';
import { ChevronDown, LogOut } from 'lucide-react';
import { ROLE_BLUEPRINTS } from '../../config/rolesConfig';
import * as Placeholders from '../features/RolePlaceholderComponents';
import cpLogo from '../../assets/cp-logo.png';
import './DashboardLayout.css';

// Map of standard routes configured in App.jsx.
// If a tab ID is in this list, it renders the App.jsx subroute via <Outlet />.
// Otherwise, it automatically renders the dynamic placeholder component.
const REGISTERED_ROUTES = ['homework', 'attendance', 'timetable', 'doubts', 'report-card', 'notices', 'help-care', 'prep-box'];

const DashboardLayout = () => {
    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();
    const location = useLocation();
    const [notifOpen, setNotifOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const userRole = user?.role || 'student';
    const activeBlueprint = ROLE_BLUEPRINTS[userRole] || ROLE_BLUEPRINTS.student;

    // Helper to get active tab path
    const getTabPath = (tabId) => {
        return tabId === 'overview' ? '/dashboard' : `/dashboard/${tabId}`;
    };

    // Helper to extract current active tab from pathname
    const getCurrentTab = () => {
        if (location.pathname === '/dashboard' || location.pathname === '/dashboard/') {
            return activeBlueprint.find(tab => tab.id === 'overview');
        }
        return activeBlueprint.find(tab => tab.id && location.pathname.endsWith(tab.id));
    };

    const currentTab = getCurrentTab();
    const currentLabel = currentTab?.label || 'Dashboard';

    const notifications = mockBackend.notifications || [];
    const unreadCount = notifications.filter(n => !n.read).length;

    // Helper to render Lucide icons by string name dynamically
    const getIconComponent = (iconName) => {
        const IconComponent = LucideIcons[iconName];
        return IconComponent ? <IconComponent size={20} /> : <LucideIcons.HelpCircle size={20} />;
    };

    // Resolve the placeholder component if the current tab is not a registered route
    const isRegistered = currentTab ? REGISTERED_ROUTES.includes(currentTab.id) : false;
    const DynamicPlaceholder = (currentTab && !isRegistered && currentTab.id !== 'overview') 
        ? Placeholders[currentTab.component] 
        : null;

    return (
        <div className="dashboard-container">
            <aside className="sidebar">
                <div className="sidebar-header">
                    <div className="logo-area">
                        <img src={cpLogo} alt="Connect & Prep" className="sidebar-logo-img" />
                    </div>
                </div>
                <nav className="sidebar-nav">
                    {activeBlueprint.map((item, idx) => {
                        if (item.type === 'divider') {
                            return <div key={`divider-${idx}`} className="nav-divider" />;
                        }
                        const targetPath = getTabPath(item.id);
                        const isActive = location.pathname === targetPath;
                        return (
                            <div
                                key={item.id}
                                className={`nav-item ${isActive ? 'active' : ''}`}
                                onClick={() => navigate(targetPath)}
                            >
                                <div className="icon-container">{getIconComponent(item.icon)}</div>
                                <span className="sidebar-text">{item.label}</span>
                            </div>
                        );
                    })}
                </nav>
            </aside>

            <main className="main-content">
                <header className="top-bar">
                    <h2>{currentLabel}</h2>
                    <div className="header-right-section">
                        <button
                            className="header-icon-btn"
                            onClick={toggleTheme}
                            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                        >
                            {theme === 'dark' ? <LucideIcons.Sun size={20} /> : <LucideIcons.Moon size={20} />}
                        </button>

                        <div className="notif-wrapper">
                            <button className="header-icon-btn" onClick={() => setNotifOpen(!notifOpen)}>
                                <LucideIcons.Bell size={20} />
                                {unreadCount > 0 && <span className="notif-badge">{unreadCount}</span>}
                            </button>
                            {notifOpen && (
                                <>
                                    <div className="notif-dropdown">
                                        <div className="notif-dropdown-header">
                                            <h4>Notifications</h4>
                                            <span className="notif-count">{unreadCount} unread</span>
                                        </div>
                                        <div className="notif-list">
                                            {notifications.map(n => (
                                                <div key={n.id} className={`notif-item ${n.read ? 'read' : 'unread'}`}>
                                                    <div className="notif-icon-wrap">
                                                        <LucideIcons.Bell size={14} />
                                                    </div>
                                                    <div className="notif-body">
                                                        <strong>{n.title}</strong>
                                                        <p>{n.message}</p>
                                                        <span className="notif-time">{n.time}</span>
                                                    </div>
                                                    {!n.read && <div className="unread-dot" />}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="backdrop" onClick={() => setNotifOpen(false)} />
                                </>
                            )}
                        </div>

                        <div className="profile-dropdown-container">
                            <ProfileMenu user={user} logout={handleLogout} />
                        </div>
                    </div>
                </header>
                <div className="content-area" style={{ position: 'relative' }}>
                    {DynamicPlaceholder ? (
                        <DynamicPlaceholder />
                    ) : (
                        <Outlet />
                    )}
                </div>
            </main>
        </div>
    );
};

const ProfileMenu = ({ user, logout }) => {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    return (
        <div className="profile-menu-wrapper">
            <button className="profile-btn" onClick={() => setIsOpen(!isOpen)}>
                <div className="avatar-circle">
                    {user?.name?.charAt(0) || 'U'}
                </div>
                <div className="user-text">
                    <span className="name">{user?.name || 'User'}</span>
                    <span className="role">{user?.role || 'Student'}</span>
                </div>
                <ChevronDown size={16} className={`chevron ${isOpen ? 'open' : ''}`} />
            </button>
            {isOpen && (
                <div className="dropdown-menu">
                    <div className="dropdown-header">
                        <p className="d-name">{user?.name}</p>
                        <p className="d-role">{user?.role}</p>
                    </div>
                    <div className="dropdown-item logout" onClick={logout}>
                        <LogOut size={16} /> Sign Out
                    </div>
                </div>
            )}
            {isOpen && <div className="backdrop" onClick={() => setIsOpen(false)} />}
        </div>
    );
};

export default DashboardLayout;
