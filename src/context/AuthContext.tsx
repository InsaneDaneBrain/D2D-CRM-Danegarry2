import { createContext, useContext, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  updateProfile,
  type User as FirebaseUser,
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import type { User } from '../types/user';

interface AuthContextType {
  currentUser: User | null;
  firebaseUser: FirebaseUser | null;
  loading: boolean;
  signUp: (email: string, password: string, displayName: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  usingMockAuth: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const MOCK_USER: User = {
  uid: 'demo-user-123',
  email: 'demo@example.com',
  displayName: 'Demo User',
  role: 'admin',
  createdAt: new Date(),
  updatedAt: new Date(),
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const usingMockAuth = !auth;

  useEffect(() => {
    if (!auth) {
      setCurrentUser(MOCK_USER);
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      
      if (user) {
        try {
          const userDoc = await getDoc(doc(db!, 'users', user.uid));
          if (userDoc.exists()) {
            setCurrentUser({
              uid: user.uid,
              email: user.email!,
              displayName: user.displayName || 'User',
              photoURL: user.photoURL || undefined,
              role: userDoc.data().role || 'sales',
              organizationId: userDoc.data().organizationId,
              createdAt: userDoc.data().createdAt?.toDate() || new Date(),
              updatedAt: userDoc.data().updatedAt?.toDate() || new Date(),
            });
          } else {
            const organizationId = 'default-org';
            const newUser: User = {
              uid: user.uid,
              email: user.email!,
              displayName: user.displayName || 'User',
              photoURL: user.photoURL || undefined,
              role: 'sales',
              organizationId,
              createdAt: new Date(),
              updatedAt: new Date(),
            };
            
            await setDoc(doc(db!, 'users', user.uid), {
              email: newUser.email,
              displayName: newUser.displayName,
              photoURL: newUser.photoURL,
              role: newUser.role,
              organizationId,
              createdAt: new Date(),
              updatedAt: new Date(),
            });
            
            setCurrentUser(newUser);
          }
        } catch (error) {
          console.error('Error fetching user profile:', error);
        }
      } else {
        setCurrentUser(null);
      }
      
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signUp = async (email: string, password: string, displayName: string) => {
    if (!auth || !db) {
      throw new Error('Authentication is not configured');
    }

    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(userCredential.user, { displayName });

    const organizationId = 'default-org';
    await setDoc(doc(db, 'users', userCredential.user.uid), {
      email,
      displayName,
      role: 'sales',
      organizationId,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  };

  const signIn = async (email: string, password: string) => {
    if (!auth) {
      throw new Error('Authentication is not configured');
    }
    await signInWithEmailAndPassword(auth, email, password);
  };

  const signOut = async () => {
    if (!auth) {
      throw new Error('Authentication is not configured');
    }
    await firebaseSignOut(auth);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        firebaseUser,
        loading,
        signUp,
        signIn,
        signOut,
        usingMockAuth,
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
