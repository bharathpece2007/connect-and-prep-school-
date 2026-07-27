import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';
import { mockBackend } from '../services/mockBackend';
import { supabase } from '../services/supabaseClient';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let mounted = true;

        const initAuth = async () => {
            try {
                // Check if user session is active in Supabase
                if (supabase) {
                    const { data: { session } } = await supabase.auth.getSession();
                    if (session?.user && mounted) {
                        await fetchAndSetSupabaseProfile(session.user);
                        setLoading(false);
                        return;
                    }
                }

                // Fallback to local storage for demo sessions
                const storedUser = localStorage.getItem('cp_user');
                const token = localStorage.getItem('cp_token');

                if (storedUser && mounted) {
                    setUser(JSON.parse(storedUser));
                }
            } catch (error) {
                console.error("Failed to check auth session", error);
            } finally {
                if (mounted) setLoading(false);
            }
        };

        initAuth();

        // Listen to Supabase auth state changes (sign in, sign out)
        let authSubscription = null;
        if (supabase) {
            const { data } = supabase.auth.onAuthStateChange(async (event, session) => {
                if (session?.user) {
                    await fetchAndSetSupabaseProfile(session.user);
                } else if (event === 'SIGNED_OUT') {
                    setUser(null);
                    localStorage.removeItem('cp_user');
                    localStorage.removeItem('cp_token');
                }
            });
            authSubscription = data?.subscription;
        }

        return () => {
            mounted = false;
            if (authSubscription) authSubscription.unsubscribe();
        };
    }, []);

    // Helper to fetch user profile from Supabase 'profiles' table
    const fetchAndSetSupabaseProfile = async (supabaseUser) => {
        let role = 'student';
        let name = supabaseUser.user_metadata?.full_name || supabaseUser.email?.split('@')[0] || 'User';

        if (supabase) {
            try {
                const { data: profile } = await supabase
                    .from('profiles')
                    .select('*')
                    .eq('id', supabaseUser.id)
                    .single();

                if (profile) {
                    if (profile.role) role = profile.role;
                    if (profile.full_name) name = profile.full_name;
                }
            } catch (err) {
                console.warn("Could not fetch profile from Supabase profiles table", err);
            }
        }

        const userData = {
            id: supabaseUser.id,
            name: name,
            email: supabaseUser.email,
            role: role,
            profile_data: { usn: '4VV25EC001', customTabPreferences: {} }
        };

        setUser(userData);
        localStorage.setItem('cp_user', JSON.stringify(userData));
        localStorage.setItem('cp_token', supabaseUser.id);
        return userData;
    };

    const login = async (email, password, type) => {
        // ── Quick Demo Login Shortcuts (1, 2, 3) ──
        if ((email === '1' || email === '11')) {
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

        if ((email === '2' || email === '22')) {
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

        if ((email === '3' || email === '33')) {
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

        // ── Real Supabase Auth Login ──
        if (supabase) {
            try {
                const { data, error } = await supabase.auth.signInWithPassword({
                    email,
                    password
                });

                if (error) {
                    return { success: false, error: error.message };
                }

                if (data?.user) {
                    await fetchAndSetSupabaseProfile(data.user);
                    return { success: true };
                }
            } catch (sbError) {
                console.warn("Supabase auth error, trying fallback", sbError);
            }
        }

        // Fallback to Mock Backend for Demo
        try {
            const mockResult = await mockBackend.login(email, password, type || 'student');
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
    };

    const register = async (userData) => {
        const { name, email, password, role } = userData;

        if (supabase) {
            try {
                const { data, error } = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        data: {
                            full_name: name,
                            role: role || 'student'
                        }
                    }
                });

                if (error) {
                    return { success: false, error: error.message };
                }

                if (data?.user) {
                    // Save extra profile info in 'profiles' table
                    await supabase.from('profiles').insert([{
                        id: data.user.id,
                        full_name: name,
                        email: email,
                        role: role || 'student'
                    }]);

                    await fetchAndSetSupabaseProfile(data.user);
                    return { success: true };
                }
            } catch (sbErr) {
                return { success: false, error: sbErr.message };
            }
        }

        // Fallback registration
        try {
            const data = await authAPI.register(userData);
            setUser({
                id: data._id,
                name: data.name,
                email: data.email,
                role: data.role,
                profile_data: {}
            });
            return { success: true };
        } catch (error) {
            return { success: false, error: error.message };
        }
    };

    const logout = async () => {
        if (supabase) {
            try {
                await supabase.auth.signOut();
            } catch (err) {
                console.warn("Supabase signOut error", err);
            }
        }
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



