import { Plus } from 'lucide-react';
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

export default function ProgressCharts() {
  const { user } = useAuth();
  const [scores, setScores] = useState<any[]>([]);
  const [newScore, setNewScore] = useState({ type: 'sat', score: '', date: '' });

  const addScore = async () => {
    if (!newScore.score || !newScore.date || !user) return;
    
    const updatedScores = [...scores, { date: newScore.date, score: parseFloat(newScore.score) }];
    
    await supabase.from('progress_data').upsert({
      user_id: user.id,
      data_type: newScore.type,
      scores: updatedScores,
      updated_at: new Date().toISOString()
    }, { onConflict: 'user_id,data_type' });
    
    setNewScore({ type: 'sat', score: '', date: '' });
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
            onClick={addScore}
            className="flex items-center gap-2 px-4 py-2 rounded-lg hover:opacity-80 transition-all"
            style={{ background: '#5df2c4', color: '#0b1020', fontWeight: '600' }}
          >
            <Plus className="w-4 h-4" />
            Add
          </button>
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
