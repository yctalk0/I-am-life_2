
"use client";

import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, User, getRedirectResult } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter, usePathname } from 'next/navigation';

interface FirebaseAuthContextType {
  user: User | null;
  loading: boolean;
}

const FirebaseAuthContext = createContext<FirebaseAuthContextType>({
  user: null,
  loading: true,
});

export const FirebaseAuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Promise that resolves once the redirect result has been handled.
    const redirectResultPromise = getRedirectResult(auth).catch(error => {
      console.error("AuthProvider: Error processing redirect result.", error);
    });

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      console.log("AuthProvider: onAuthStateChanged received user:", user ? user.uid : 'null');
      setUser(user);

      // Wait until the redirect processing is done before we declare the auth state final.
      redirectResultPromise.finally(() => {
        console.log("AuthProvider: Redirect check complete. Setting loading to false.");
        setLoading(false);
      });
    });

    return () => {
      console.log("AuthProvider: Cleaning up auth state listener.");
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (loading) {
      return; // Wait until loading is false before running routing logic.
    }

    const isAuthPage = pathname.startsWith('/login') || pathname === '/welcome';

    if (!user && !isAuthPage) {
      console.log("AuthProvider Router: No user, not on auth page. Redirecting to /welcome.");
      router.push('/welcome');
    } else if (user && isAuthPage) {
      console.log("AuthProvider Router: User is logged in, but on auth page. Redirecting to /.");
      router.push('/');
    }
  }, [user, loading, pathname, router]);

  return (
    <FirebaseAuthContext.Provider value={{ user, loading }}>
      {children}
    </FirebaseAuthContext.Provider>
  );
};

export const useFirebaseAuth = () => useContext(FirebaseAuthContext);
