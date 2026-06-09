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
    const result = await GoogleSignin.signIn();
    const idToken = result.data?.idToken ?? (result as any).idToken;
    if (!idToken) throw new Error('No ID token from Google');
    const credential = auth.GoogleAuthProvider.credential(idToken);
    return auth().signInWithCredential(credential);
  };

  const signOut = async () => {
    await auth().signOut();
    try {
      const current = await GoogleSignin.getCurrentUser();
      if (current) await GoogleSignin.signOut();
    } catch {}
  };

  return { user, loading, signInWithEmail, signUpWithEmail, signInWithGoogle, signOut };
}
