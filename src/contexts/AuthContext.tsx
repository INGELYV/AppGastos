import React, { createContext, useContext, useEffect, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';

interface UserProfile {
    id: string;
    email: string;
    role: 'admin' | 'employee';
    full_name: string | null;
}

interface AuthContextType {
    user: User | null;
    profile: UserProfile | null;
    loading: boolean;
    signOut: () => Promise<void>;
    mockLogin: (role: 'admin' | 'employee', email?: string) => void;
}

const AuthContext = createContext<AuthContextType>({
    user: null,
    profile: null,
    loading: true,
    signOut: async () => { },
    mockLogin: () => { },
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUser = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            setUser(session?.user ?? null);
            if (session?.user) {
                await fetchProfile(session.user.id);
            } else {
                setLoading(false);
            }
        };

        fetchUser();

        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            async (_event, session) => {
                setUser(session?.user ?? null);
                if (session?.user) {
                    await fetchProfile(session.user.id);
                } else {
                    setProfile(null);
                    setLoading(false);
                }
            }
        );

        return () => {
            subscription.unsubscribe();
        };
    }, []);

    const fetchProfile = async (userId: string) => {
        try {
            const { data, error } = await supabase
                .from('users')
                .select('*')
                .eq('id', userId)
                .single();

            // If user profile doesn't exist yet, we could use user metadata temporarily
            if (error && error.code !== 'PGRST116') {
                console.error('Error fetching profile:', error);
            }

            if (data) {
                setProfile(data as UserProfile);
            } else if (user) {
                // Fallback or while creating
                setProfile({
                    id: user.id,
                    email: user.email || '',
                    role: 'employee',
                    full_name: user.user_metadata?.full_name || null
                });
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const signOut = async () => {
        // Clear mock state if any
        setProfile(null);
        setUser(null);
        await supabase.auth.signOut();
    };

    const mockLogin = (role: 'admin' | 'employee', email: string = 'test@example.com') => {
        const fakeUserId = 'mock-user-id-' + Math.random().toString(36).substr(2, 9);
        const fakeUser = {
            id: fakeUserId,
            aud: 'authenticated',
            role: 'authenticated',
            email: email,
            app_metadata: {},
            user_metadata: { full_name: 'Usuario ' + (role === 'admin' ? 'Admin' : 'Empleado') },
            created_at: new Date().toISOString()
        } as User;

        const fakeProfile: UserProfile = {
            id: fakeUserId,
            email: email,
            role: role,
            full_name: 'Usuario ' + (role === 'admin' ? 'Admin' : 'Empleado')
        };

        setUser(fakeUser);
        setProfile(fakeProfile);
        setLoading(false);
    };

    return (
        <AuthContext.Provider value={{ user, profile, loading, signOut, mockLogin }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
