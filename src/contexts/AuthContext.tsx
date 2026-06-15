import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  User as FirebaseUser,
  onAuthStateChanged,
} from 'firebase/auth';
import { auth } from '@/lib/firebase';
import api from '@/lib/axios';
import type { UserProfile } from '@/types';

interface AuthContextType {
  user: UserProfile | null;
  loading: boolean;
  loginWithGoogle: () => Promise<void>;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (email: string, password: string, name?: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: { name?: string; avatar?: string }) => Promise<UserProfile>;
  resetPassword: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const syncProfile = async (fbUser: FirebaseUser, name?: string): Promise<UserProfile> => {
  const token = await fbUser.getIdToken(false);
  const body: Record<string, string> = {};
  if (name) body.name = name;
  const res = await api.post('/auth/me', body, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (res.data?.success && res.data?.data) {
    return res.data.data;
  }
  throw new Error('Invalid response from server');
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        try {
          const profile = await syncProfile(fbUser);
          setUser(profile);
        } catch (err) {
          console.error('Failed to sync existing Firebase session', err);
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const loginWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    const profile = await syncProfile(result.user);
    setUser(profile);
  };

  const loginWithEmail = async (email: string, password: string) => {
    const result = await signInWithEmailAndPassword(auth, email, password);
    const profile = await syncProfile(result.user);
    setUser(profile);
  };

  const signUpWithEmail = async (email: string, password: string, name?: string) => {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    const profile = await syncProfile(result.user, name);
    setUser(profile);
  };

  const resetPassword = async (email: string) => {
    const origin = window.location.origin;
    if (origin.includes('localhost') || origin.includes('127.0.0.1')) {
      await sendPasswordResetEmail(auth, email);
    } else {
      await sendPasswordResetEmail(auth, email, {
        url: `${origin}/login`,
        handleCodeInApp: false,
      });
    }
  };

  const logout = async () => {
    setUser(null);
    try {
      await signOut(auth);
    } catch (err) {
      console.error('Error signing out from Firebase', err);
    }
  };

  const updateProfile = async (data: { name?: string; avatar?: string }): Promise<UserProfile> => {
    const res = await api.put<{ success: boolean; data: UserProfile }>('/auth/profile', data);
    if (res.data?.success && res.data?.data) {
      setUser(res.data.data);
      return res.data.data;
    }
    throw new Error('Failed to update profile');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        loginWithGoogle,
        loginWithEmail,
        signUpWithEmail,
        logout,
        updateProfile,
        resetPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
