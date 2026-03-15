import { Sparkles, ShieldCheck, GitBranch } from 'lucide-react';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase/config';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  const handleSignIn = async () => {
    await signInWithPopup(auth, googleProvider);
    navigate('/dashboard');
  };

  return (
    <section className="space-y-10">
      <div className="rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-900/40 p-10 shadow-xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-indigo-200">
              <Sparkles className="h-4 w-4" />
              Full-stack starter
            </div>
            <h1 className="text-4xl font-bold text-slate-50">
              Ship onboarding tools faster.
            </h1>
            <p className="max-w-2xl text-lg text-slate-300">
              React + Vite frontend, FastAPI backend, Firebase auth, and a pgvector-ready database layer so you can focus on product, not plumbing.
            </p>
            <div className="flex gap-3">
              <button
                onClick={handleSignIn}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-400"
              >
                Get started
              </button>
              <a
                href="https://fastapi.tiangolo.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-3 text-sm font-semibold text-slate-200 hover:border-slate-500"
              >
                Learn FastAPI
              </a>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 text-sm text-slate-200 md:w-80">
            {[{
              icon: <ShieldCheck className="h-4 w-4" />, title: 'Firebase-secured APIs', body: 'Backend verifies ID tokens on every request.'
            }, {
              icon: <GitBranch className="h-4 w-4" />, title: 'React Flow UI', body: 'Visualize workflows with graph components.'
            }].map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
                <div className="flex items-center gap-2 font-semibold text-indigo-200">
                  {item.icon}
                  {item.title}
                </div>
                <p className="mt-2 text-slate-400">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
