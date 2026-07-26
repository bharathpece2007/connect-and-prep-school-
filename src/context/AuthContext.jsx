import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';
import { mockBackend } from '../services/mockBackend';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check local storage for persisted session
        const checkAuth = async () => {
            try {
                const storedUser = localStorage.getItem('cp_user');
                const token = localStorage.getItem('cp_token');

                if (storedUser && token) {
                    // Verify token is still valid
                    try {
                        const userData = await authAPI.getMe();
                        setUser(userData);
                    } catch {
                        // Token expired or invalid
                        localStorage.removeItem('cp_user');
                        localStorage.removeItem('cp_token');
                    }
                }
            } catch (error) {
                console.error("Failed to check auth", error);
            } finally {
                setLoading(false);
            }
        };

        checkAuth();
    }, []);

    // ═══════════════════════════════════════════════════
    // SUPABASE INTEGRATION HANDLER PROVISIONS
    // ═══════════════════════════════════════════════════
    // Swap this AuthProvider state to use Supabase Auth and database clients later.
    // 
    // To set up Supabase client:
    //   1. Run: npm install @supabase/supabase-js
    //   2. Create src/services/supabaseClient.js containing:
    //      import { createClient } from '@supabase/supabase-js';
    //      export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    //
    // Example Supabase Auth listener:
    //   useEffect(() => {
    //     const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
    //       if (session) {
    //         const { data: profile } = await supabase.from('profiles').select('*').eq('id', session.user.id).single();
    //         setUser({
    //           id: session.user.id,
    //           email: session.user.email,
    //           role: profile?.role || 'student',
    //           profile_data: profile?.profile_data || {}
    //         });
    //       } else {
    //         setUser(null);
    //       }
    //       setLoading(false);
    //     });
    //     return () => subscription.unsubscribe();
    //   }, []);

    const login = async (email, password, type) => {
        // Simplified Login for Demo/Testing (retaining local state for dynamic views)
        // Feel free to replace this section with:
        //   const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        //   if (error) return { success: false, error: error.message };
        //   return { success: true };
        
        if ((email === '1' || email === '11') && type === 'student') {
            const mockStudent = {
                id: 'mock-student-uuid-1111-2222',
                name: 'Demo Student',
                email: 'student@test.com',
                role: 'student',
                profile_data: { usn: '4VV25EC001', customTabPreferences: {} }
            };
            setUser(mockStudent);
            localStorage.setItem('cp_user', JSON.stringify(mockStudent));
            localStorage.setItem('cp_token', 'mock-token-student');
            return { success: true };
        }

        if ((email === '2' || email === '22') && type === 'teacher') {
            const mockTeacher = {
                id: 'mock-teacher-uuid-3333-4444',
                name: 'Demo Teacher',
                email: 'teacher@test.com',
                role: 'teacher',
                profile_data: { department: 'Electronics', customTabPreferences: {} }
            };
            setUser(mockTeacher);
            localStorage.setItem('cp_user', JSON.stringify(mockTeacher));
            localStorage.setItem('cp_token', 'mock-token-teacher');
            return { success: true };
        }

        if ((email === '3' || email === '33') && type === 'parent') {
            const mockParent = {
                id: 'mock-parent-uuid-5555-6666',
                name: 'Demo Parent',
                email: 'parent@test.com',
                role: 'parent',
                profile_data: { childName: 'Ravi Kumar', customTabPreferences: {} }
            };
            setUser(mockParent);
            localStorage.setItem('cp_user', JSON.stringify(mockParent));
            localStorage.setItem('cp_token', 'mock-token-parent');
            return { success: true };
        }

        try {
            // Try Real API first (or fall back to Mock Backend)
            const data = await authAPI.login(email, password, type);
            const userData = {
                id: data._id,
                name: data.name,
                email: data.email,
                role: data.role,
                profile_data: { usn: data.usn || '4VV25EC032', customTabPreferences: {} }
            };
            setUser(userData);
            localStorage.setItem('cp_user', JSON.stringify(userData));
            localStorage.setItem('cp_token', data.token);
            return { success: true };
        } catch (error) {
            // Fallback to Mock Backend for Demo
            console.warn("API Login failed, using Mock Backend fallback", error.message);
            try {
                const mockResult = await mockBackend.login(email, password, type);
                const userData = {
                    id: mockResult.user.id,
                    name: mockResult.user.name,
                    email: mockResult.user.email,
                    role: mockResult.user.role,
                    profile_data: { customTabPreferences: {} }
                };
                setUser(userData);
                localStorage.setItem('cp_user', JSON.stringify(userData));
                localStorage.setItem('cp_token', mockResult.token);
                return { success: true };
            } catch (mockError) {
                return { success: false, error: mockError.message };
            }
        }
    };

    const register = async (userData) => {
        // Registering with Supabase template:
        //   const { data, error } = await supabase.auth.signUp({ email: userData.email, password: userData.password });
        //   if (error) return { success: false, error: error.message };
        //   await supabase.from('profiles').insert({ id: data.user.id, role: userData.role, profile_data: {} });
        
        try {
            const data = await authAPI.register(userData);
            setUser({
                id: data._id,
                name: data.name,
                email: data.email,
                role: data.role,
                profile_data: {}
            });
            localStorage.setItem('cp_user', JSON.stringify(data));
            localStorage.setItem('cp_token', data.token);
            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        }
    };

    const logout = () => {
        // To log out from Supabase:
        //   await supabase.auth.signOut();
        
        setUser(null);
        localStorage.removeItem('cp_user');
        localStorage.removeItem('cp_token');
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};


