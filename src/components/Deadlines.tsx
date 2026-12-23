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
  const [deadlines, setDeadlines] = useState<Deadline[]>([]);
  const [newDeadline, setNewDeadline] = useState({ university: '', deadline_date: '' });

  useEffect(() => {
    if (user) {
      supabase.from('deadlines').select('*').eq('user_id', user.id).then(({ data }) => setDeadlines(data || []));
    }
  }, [user]);

  const addDeadline = async () => {
    if (!newDeadline.university || !newDeadline.deadline_date || !user) return;
    await supabase.from('deadlines').insert({ user_id: user.id, ...newDeadline, deadline_type: 'application' });
    setNewDeadline({ university: '', deadline_date: '' });
  };

  const deleteDeadline = async (id: string) => {
    await supabase.from('deadlines').delete().eq('id', id);
    setDeadlines(deadlines.filter(d => d.id !== id));
  };

  return (
    <div>
      <div className="flex items-center gap-2 mb-6">
        <Calendar className="w-6 h-6" style={{ color: '#5df2c4' }} />
        <h2 className="text-2xl font-bold" style={{ color: '#5df2c4' }}>Deadlines</h2>
      </div>

      <div className="mb-6 p-6 rounded-lg" style={{ background: '#121936', border: '1px solid rgba(93, 242, 196, 0.2)' }}>
        <div className="flex gap-4 mb-4">
          <input type="text" placeholder="University" value={newDeadline.university} onChange={(e) => setNewDeadline({ ...newDeadline, university: e.target.value })} className="flex-1 px-4 py-2 rounded-lg outline-none" style={{ background: '#0b1020', border: '1px solid rgba(93, 242, 196, 0.3)', color: 'white' }} />
          <input type="date" value={newDeadline.deadline_date} onChange={(e) => setNewDeadline({ ...newDeadline, deadline_date: e.target.value })} className="px-4 py-2 rounded-lg outline-none" style={{ background: '#0b1020', border: '1px solid rgba(93, 242, 196, 0.3)', color: 'white' }} />
          <button onClick={addDeadline} className="flex items-center gap-2 px-4 py-2 rounded-lg" style={{ background: '#5df2c4', color: '#0b1020', fontWeight: '600' }}>
            <Plus className="w-4 h-4" />
            Add
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {deadlines.map((deadline) => (
          <div key={deadline.id} className="p-6 rounded-lg" style={{ background: '#121936', border: '1px solid rgba(93, 242, 196, 0.2)' }}>
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-lg font-bold text-white">{deadline.university}</h3>
              <button onClick={() => deleteDeadline(deadline.id)} className="text-red-400">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <p className="text-gray-400 text-sm">
              {new Date(deadline.deadline_date).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
