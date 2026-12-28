import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Plus, Trash2, Calendar } from 'lucide-react';

interface Deadline {
  id: string;
  university: string;
  deadline_date: string;
  is_completed: boolean;
}

export default function Deadlines() {
  const { user } = useAuth();
  return user ? <UserDeadlines key={user.id} owner={user.id} /> : null;
}

function UserDeadlines({ owner }: { owner: string }) {
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState('');
  const [deadlines, setDeadlines] = useState<Deadline[]>([]);
  const [newDeadline, setNewDeadline] = useState({ university: '', deadline_date: '' });

  useEffect(() => {
    let active = true;
    supabase.from('deadlines').select('*').eq('user_id', owner).order('deadline_date')
      .then(({ data, error }) => {
        if (!active) return;
        if (error) setError('Could not load deadlines. Refresh to retry.');
        setDeadlines(data || []);
        setBusy(false);
      });
    return () => { active = false; };
  }, [owner]);

  const addDeadline = async () => {
    const university = newDeadline.university.trim();
    if (busy) return;
    if (!university || !newDeadline.deadline_date) return setError('Enter a university and deadline.');
    setBusy(true);
    setError('');
    const { data, error } = await supabase.from('deadlines')
      .insert({ ...newDeadline, university, user_id: owner, deadline_type: 'application' }).select().single();
    setBusy(false);
    if (error || !data) return setError('Could not save this deadline. Please retry.');
    setDeadlines(rows => [...rows, data].sort((a,b) => a.deadline_date.localeCompare(b.deadline_date)));
    setNewDeadline({ university: '', deadline_date: '' });
  };

  const deleteDeadline = async (id: string) => {
    if (busy) return;
    setBusy(true);
    setError('');
    const { error } = await supabase.from('deadlines').delete().eq('user_id', owner).eq('id', id).select('id').single();
    setBusy(false);
    if (error) return setError('Could not remove this deadline. Refresh to retry.');
    setDeadlines(rows => rows.filter(d => d.id !== id));
  };

  return (
    <div>
      <div className="flex items-center gap-2 mb-6">
        <Calendar className="w-6 h-6" style={{ color: '#5df2c4' }} />
        <h2 className="text-2xl font-bold" style={{ color: '#5df2c4' }}>Deadlines</h2>
      </div>

      <div className="mb-6 p-6 rounded-lg" style={{ background: '#121936', border: '1px solid rgba(93, 242, 196, 0.2)' }}>
        <div className="flex gap-4 mb-4">
          <input disabled={busy} type="text" placeholder="University" value={newDeadline.university} onChange={(e) => setNewDeadline({ ...newDeadline, university: e.target.value })} className="flex-1 px-4 py-2 rounded-lg outline-none" style={{ background: '#0b1020', border: '1px solid rgba(93, 242, 196, 0.3)', color: 'white' }} />
          <input disabled={busy} type="date" value={newDeadline.deadline_date} onChange={(e) => setNewDeadline({ ...newDeadline, deadline_date: e.target.value })} className="px-4 py-2 rounded-lg outline-none" style={{ background: '#0b1020', border: '1px solid rgba(93, 242, 196, 0.3)', color: 'white' }} />
          <button disabled={busy} onClick={addDeadline} className="flex items-center gap-2 px-4 py-2 rounded-lg" style={{ background: '#5df2c4', color: '#0b1020', fontWeight: '600' }}>
            <Plus className="w-4 h-4" />
            Add
          </button>
        </div>
      </div>

      {error && <p role="alert">{error}</p>}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {deadlines.map((deadline) => (
          <div key={deadline.id} className="p-6 rounded-lg" style={{ background: '#121936', border: '1px solid rgba(93, 242, 196, 0.2)' }}>
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-lg font-bold text-white">{deadline.university}</h3>
              <button disabled={busy} aria-label={`Remove deadline for ${deadline.university}`} onClick={() => deleteDeadline(deadline.id)} className="text-red-400">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <p className="text-gray-400 text-sm">
              {new Date(deadline.deadline_date + 'T00:00:00').toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
