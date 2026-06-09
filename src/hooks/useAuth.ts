import { useState, useEffect } from 'react';
import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

GoogleSignin.configure({
  webClientId: '186320525343-1p65085nna3if06ha5i7ipdo1gpqhmh4.apps.googleusercontent.com',
});

export function useAuth() {
  const [user, setUser] = useState<FirebaseAuthTypes.User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth().onAuthStateChanged((u) => {
      setUser(u);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const signInWithEmail = (email: string, password: string) =>
    auth().signInWithEmailAndPassword(email, password);

  const signUpWithEmail = async (name: string, email: string, password: string) => {
    const cred = await auth().createUserWithEmailAndPassword(email, password);
    await cred.user.updateProfile({ displayName: name });
    return cred;
  };

  const signInWithGoogle = async () => {
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
    const response = await GoogleSignin.signIn();
    // v16 API returns { type: 'success' | 'cancelled' | 'noSavedCredentialFound', data: ... }
    if (response.type !== 'success') {
      throw new Error('Google sign-in was cancelled or failed');
    }
    const idToken = response.data?.idToken;
    if (!idToken) throw new Error('No ID token returned from Google');
    const credential = auth.GoogleAuthProvider.credential(idToken);
    return auth().signInWithCredential(credential);
  };

  const signInAnonymously = () => auth().signInAnonymously();

  const updateDisplayName = async (name: string) => {
    const currentUser = auth().currentUser;
    if (currentUser) await currentUser.updateProfile({ displayName: name });
    setUser(auth().currentUser);
  };

  const signOut = async () => {
    await auth().signOut();
    try {
      const current = GoogleSignin.getCurrentUser();
      if (current) await GoogleSignin.signOut();
    } catch {}
  };

  return {
    user,
    loading,
    signInWithEmail,
    signUpWithEmail,
    signInWithGoogle,
    signInAnonymously,
    updateDisplayName,
    signOut,
  };
}
