import { useEffect, useMemo, useState } from 'react';
import ReactFlow, { Background, Controls, MiniMap } from 'reactflow';
import 'reactflow/dist/style.css';
import confetti from 'canvas-confetti';
import { api } from '../lib/api/client';

const initialNodes = [
  {
    id: '1',
    position: { x: 0, y: 0 },
    data: { label: 'Frontend (Vite + React)' }
  },
  {
    id: '2',
    position: { x: 250, y: 0 },
    data: { label: 'FastAPI Backend' }
  },
  {
    id: '3',
    position: { x: 500, y: 0 },
    data: { label: 'PostgreSQL + pgvector' }
  }
];

const initialEdges = [
  { id: 'e1-2', source: '1', target: '2', label: 'REST /api' },
  { id: 'e2-3', source: '2', target: '3', label: 'SQLAlchemy async' }
];

export default function Dashboard() {
  const [status, setStatus] = useState('');
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const nodes = useMemo(() => initialNodes, []);
  const edges = useMemo(() => initialEdges, []);

  useEffect(() => {
    const load = async () => {
      try {
        const [healthRes, notesRes] = await Promise.all([
          api.health(),
          api.notes()
        ]);
        setStatus(healthRes.data?.status ?? 'ok');
        setNotes(notesRes.data?.items ?? []);
        confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
      } catch (error) {
        setStatus(error?.response?.data?.detail ?? 'offline');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-400">Backend status</p>
            <p className="text-xl font-semibold text-indigo-200">{status || 'Checking...'}</p>
          </div>
          <span className="rounded-full bg-green-500/20 px-3 py-1 text-xs font-semibold text-green-200">
            {loading ? 'Connecting' : 'Live'}
          </span>
        </div>
        <div className="h-72 rounded-xl border border-slate-800">
          <ReactFlow nodes={nodes} edges={edges} fitView>
            <MiniMap pannable zoomable />
            <Controls />
            <Background gap={12} color="#1e293b" />
          </ReactFlow>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow">
        <div className="flex items-center justify-between pb-4">
          <h2 className="text-lg font-semibold text-slate-100">Sample pgvector-backed notes</h2>
          <span className="text-xs text-slate-400">Fetched via /api/items</span>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {notes.length === 0 && <p className="text-slate-400">No notes yet.</p>}
          {notes.map((note) => (
            <div key={note.id} className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
              <p className="text-sm text-slate-200">{note.title}</p>
              <p className="mt-1 text-xs text-slate-500">Embedding dim: {note.embedding?.length ?? 0}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
