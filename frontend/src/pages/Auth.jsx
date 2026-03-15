import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase/config';

export default function AuthPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const unsub = auth.onAuthStateChanged((user) => {
      if (user) navigate('/dashboard');
    });
    return unsub;
  }, [navigate]);

  const handleLogin = async () => {
    await signInWithPopup(auth, googleProvider);
    navigate('/dashboard');
  };

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-3xl font-bold">Sign in</h1>
      <p className="text-slate-400">Use your Google account to continue.</p>
      <button
        onClick={handleLogin}
        className="rounded-xl bg-indigo-500 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-400"
      >
        Continue with Google
      </button>
    </div>
  );
}
