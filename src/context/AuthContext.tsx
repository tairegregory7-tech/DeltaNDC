import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { Profile, UserRole } from '../types';

interface AuthContextType {
  user: any | null;
  profile: Profile | null;
  role: UserRole | null;
  session: any | null;
  loading: boolean;

  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signUp: (email: string, password: string, additionalData: {
    fullName: string;
    phone: string;
    stateId?: string;
    lgaId?: string;
    wardId?: string;
    eduId?: string;
    referralCode?: string;
    role?: UserRole;
    organizationId: string;
  }) => Promise<{ error: any; emailNeedsVerification?: boolean; userId?: string }>;
  signOut: () => Promise<void>;
  forgotPassword: (email: string) => Promise<{ error: any; success: boolean }>;
  resetPassword: (password: string) => Promise<{ error: any; success: boolean }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [role, setRole] = useState<UserRole | null>(null);
  const [session, setSession] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      setLoading(false);
      return;
    }

    // Initial session retrieval
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchProfile(session.user.id);
      } else {
        setLoading(false);
      }
    });

    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        await fetchProfile(session.user.id);
      } else {
        setProfile(null);
        setRole(null);
        setLoading(false);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const fetchProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();

      if (!error && data) {
        setProfile(data as Profile);
        setRole(data.role as UserRole);
      } else {
        setProfile(null);
        setRole(null);
      }
    } catch (e) {
      console.error('Error fetching profile:', e);
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email: string, password: string): Promise<{ error: any }> => {
    if (!isSupabaseConfigured()) {
      return { error: new Error('Authentication is unavailable without a Supabase connection.') };
    }

    const { error, data } = await supabase.auth.signInWithPassword({ email, password });
    return { error };
  };

  const signUp = async (
    email: string,
    password: string,
    additionalData: {
      fullName: string;
      phone: string;
      stateId?: string;
      lgaId?: string;
      wardId?: string;
      eduId?: string;
      referralCode?: string;
      role?: UserRole;
      organizationId: string;
    }
  ): Promise<{ error: any; emailNeedsVerification?: boolean; userId?: string }> => {
    if (!isSupabaseConfigured()) {
      return { error: new Error('Authentication is unavailable without a Supabase connection.'), emailNeedsVerification: false };
    }

    // Call real Supabase Auth Sign Up
    const { data: signUpData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: additionalData.fullName,
          phone: additionalData.phone,
        }
      }
    });

    if (authError) return { error: authError };

    if (signUpData?.user) {
      // Create user profile row
      const { error: profileError } = await supabase.from('profiles').insert([{
        id: signUpData.user.id,
        organization_id: additionalData.organizationId,
        full_name: additionalData.fullName,
        phone: additionalData.phone,
        role: additionalData.role ?? UserRole.SUPPORTER,
        status: 'active'
      }]);

      if (profileError) {
        console.error('Error inserting profile row:', profileError);
        return { error: profileError };
      }
    }

    // Check if session exists immediately (e.g. email verification disabled)
    const sessionExists = !!signUpData?.session;
    return { 
      error: null, 
      emailNeedsVerification: !sessionExists,
      userId: signUpData?.user?.id
    };
  };

  const signOut = async () => {
    if (!isSupabaseConfigured()) {
      setUser(null);
      setProfile(null);
      setRole(null);
      return;
    }

    await supabase.auth.signOut();
  };

  const forgotPassword = async (email: string): Promise<{ error: any; success: boolean }> => {
    if (!isSupabaseConfigured()) {
      return { error: new Error('Authentication is unavailable.'), success: false };
    }
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin + '/#/reset-password'
    });
    return { error, success: !error };
  };

  const resetPassword = async (password: string): Promise<{ error: any; success: boolean }> => {
    if (!isSupabaseConfigured()) {
      return { error: new Error('Authentication is unavailable.'), success: false };
    }
    const { error } = await supabase.auth.updateUser({ password });
    return { error, success: !error };
  };

  return (
    <AuthContext.Provider value={{
      user,
      profile,
      role,
      session,
      loading,
      signIn,
      signUp,
      signOut,
      forgotPassword,
      resetPassword
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
