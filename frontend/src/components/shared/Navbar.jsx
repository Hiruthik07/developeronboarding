import { Link, useNavigate } from 'react-router-dom';
import { LogIn, LogOut, Route } from 'lucide-react';
import { signInWithPopup, signOut } from 'firebase/auth';
import { auth, googleProvider } from '../../lib/firebase/config';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsub = auth.onAuthStateChanged((next) => setUser(next));
    return unsub;
  }, []);

  const handleSignIn = async () => {
    await signInWithPopup(auth, googleProvider);
    navigate('/dashboard');
  };

  const handleSignOut = async () => {
    await signOut(auth);
    navigate('/');
  };

  return (
    <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3 font-semibold">
          <Route className="h-5 w-5 text-indigo-400" />
          <Link to="/">Dev Onboarding</Link>
        </div>
        <nav className="flex items-center gap-6 text-sm font-medium text-slate-200">
          <Link to="/">Home</Link>
          <Link to="/dashboard">Dashboard</Link>
          {user ? (
            <button
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-700"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </button>
          ) : (
            <button
              onClick={handleSignIn}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-500 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-400"
            >
              <LogIn className="h-4 w-4" />
              Sign in with Google
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
