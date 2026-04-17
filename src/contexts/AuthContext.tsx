import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth, db } from '../lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

interface AuthContextType {
  user: User | null;
  userProfile: any | null;
  loading: boolean;
  isAdmin: boolean;
  isAuthReady: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      
      if (currentUser) {
        // Fetch custom user profile from Firestore
        try {
          const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
          if (userDoc.exists()) {
            setUserProfile(userDoc.data());
          } else {
            // Create initial profile if it doesn't exist
            const adminEmail = 'alokkumarguptabst@gmail.com';
            const newProfile = {
              uid: currentUser.uid,
              email: currentUser.email,
              displayName: currentUser.displayName || '',
              role: currentUser.email === adminEmail ? 'admin' : 'patient',
              createdAt: new Date().toISOString()
            };
            try {
              await setDoc(doc(db, 'users', currentUser.uid), newProfile);
              setUserProfile(newProfile);
            } catch (writeError: any) {
              console.error("Error creating initial user profile:", writeError.message);
            }
          }
        } catch (error: any) {
          if (error.message.includes('client is offline')) {
            console.error("Firestore connection failed: The client is offline. This usually means the Firebase Project ID is incorrect or Firestore has not been initialized in the Firebase Console.");
          } else {
            console.error("Error fetching user profile:", error.message);
          }
        }
      } else {
        setUserProfile(null);
      }
      
      setLoading(false);
      setIsAuthReady(true);
    });

    return () => unsubscribe();
  }, []);

  const isAdmin = userProfile?.role === 'admin' || user?.email === 'alokkumarguptabst@gmail.com';

  return (
    <AuthContext.Provider value={{ user, userProfile, loading, isAdmin, isAuthReady }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
