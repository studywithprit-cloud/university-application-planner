import { Plus } from 'lucide-react';
import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

export default function ProgressCharts() {
  const { user } = useAuth();
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [newScore, setNewScore] = useState({ type: 'sat', score: '', date: '' });

  const addScore = async () => {
    if (saving || !newScore.score || !newScore.date || !user) return;
    setSaving(true);
    setMessage('');
    try {
      const { data, error } = await supabase.from('progress_data')
        .select('scores, updated_at').eq('user_id', user.id)
        .eq('data_type', newScore.type).maybeSingle();
      if (error || (data && !Array.isArray(data.scores))) throw new Error();
      const scores = [...(data?.scores ?? []), { date: newScore.date, score: Number(newScore.score) }];
      const change = { scores, updated_at: new Date().toISOString() };
      const result = data
        ? await supabase.from('progress_data').update(change).eq('user_id', user.id)
            .eq('data_type', newScore.type).eq('updated_at', data.updated_at).select().single()
        : await supabase.from('progress_data').insert({ ...change, user_id: user.id, data_type: newScore.type });
      if (result.error) throw result.error;
      setMessage('Score saved.');
      setNewScore(current => current === newScore ? { ...current, score: '', date: '' } : current);
    } catch {
      setMessage('Could not confirm save. Check existing scores before retrying.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6" style={{ color: '#5df2c4' }}>
        Test Score Progress
      </h2>

      <div className="p-6 rounded-lg mb-6" style={{ background: '#121936', border: '1px solid rgba(93, 242, 196, 0.2)' }}>
        <h3 className="text-lg font-bold text-white mb-4">Add New Score</h3>
        <div className="flex flex-wrap gap-4">
          <select
            value={newScore.type}
            onChange={(e) => setNewScore({ ...newScore, type: e.target.value })}
            className="px-4 py-2 rounded-lg outline-none"
            style={{ background: '#0b1020', border: '1px solid rgba(93, 242, 196, 0.3)', color: 'white' }}
          >
            <option value="sat">SAT</option>
            <option value="ielts">IELTS</option>
          </select>
          <input
            type="number"
            placeholder="Score"
            value={newScore.score}
            onChange={(e) => setNewScore({ ...newScore, score: e.target.value })}
            className="px-4 py-2 rounded-lg outline-none"
            style={{ background: '#0b1020', border: '1px solid rgba(93, 242, 196, 0.3)', color: 'white' }}
          />
          <input
            type="date"
            value={newScore.date}
            onChange={(e) => setNewScore({ ...newScore, date: e.target.value })}
            className="px-4 py-2 rounded-lg outline-none"
            style={{ background: '#0b1020', border: '1px solid rgba(93, 242, 196, 0.3)', color: 'white' }}
          />
          <button
            disabled={saving}
            onClick={addScore}
            className="flex items-center gap-2 px-4 py-2 rounded-lg hover:opacity-80 transition-all"
            style={{ background: '#5df2c4', color: '#0b1020', fontWeight: '600' }}
          >
            <Plus className="w-4 h-4" />
            Add
          </button>
          <p role="status">{message}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-lg" style={{ background: '#121936', border: '1px solid rgba(93, 242, 196, 0.2)' }}>
          <h3 className="text-lg font-bold text-white mb-4">SAT Progress</h3>
          <p className="text-gray-400 text-center py-8">Chart visualization coming soon</p>
        </div>
        <div className="p-6 rounded-lg" style={{ background: '#121936', border: '1px solid rgba(93, 242, 196, 0.2)' }}>
          <h3 className="text-lg font-bold text-white mb-4">IELTS Progress</h3>
          <p className="text-gray-400 text-center py-8">Chart visualization coming soon</p>
        </div>
      </div>
    </div>
  );
}
