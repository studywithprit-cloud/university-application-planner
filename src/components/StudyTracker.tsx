import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Plus, Trash2 } from 'lucide-react';

interface StudyEntry {
  id: string;
  subject: string;
  hours_studied: number;
  study_date: string;
  notes: string;
}

export default function StudyTracker() {
  const { user } = useAuth();
  const [entries, setEntries] = useState<StudyEntry[]>([]);
  const [newEntry, setNewEntry] = useState({
    subject: '',
    hours_studied: '',
    study_date: new Date().toISOString().split('T')[0],
    notes: ''
  });

  useEffect(() => {
    if (user) {
      loadEntries();
    }
  }, [user]);

  const loadEntries = async () => {
    try {
      const { data, error } = await supabase
        .from('study_tracker')
        .select('*')
        .eq('user_id', user!.id)
        .order('study_date', { ascending: false });

      if (error) throw error;
      setEntries(data || []);
    } catch (error) {
      console.error('Error loading study entries:', error);
    }
  };

  const addEntry = async () => {
    if (!newEntry.subject || !newEntry.hours_studied) return;

    try {
      const { error } = await supabase
        .from('study_tracker')
        .insert({
          user_id: user!.id,
          subject: newEntry.subject,
          hours_studied: parseFloat(newEntry.hours_studied),
          study_date: newEntry.study_date,
          notes: newEntry.notes
        });

      if (error) throw error;

      setNewEntry({
        subject: '',
        hours_studied: '',
        study_date: new Date().toISOString().split('T')[0],
        notes: ''
      });
      await loadEntries();
    } catch (error) {
      console.error('Error adding entry:', error);
    }
  };

  const deleteEntry = async (id: string) => {
    try {
      const { error } = await supabase
        .from('study_tracker')
        .delete()
        .eq('id', id);

      if (error) throw error;
      await loadEntries();
    } catch (error) {
      console.error('Error deleting entry:', error);
    }
  };

  const totalHours = entries.reduce((sum, entry) => sum + entry.hours_studied, 0);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6" style={{ color: '#5df2c4' }}>
        Study Tracker
      </h2>

      <div className="mb-6 p-6 rounded-lg" style={{ background: '#121936', border: '1px solid rgba(93, 242, 196, 0.2)' }}>
        <h3 className="text-lg font-bold text-white mb-4">Log Study Session</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <input
            type="text"
            placeholder="Subject (SAT, IELTS, etc.)"
            value={newEntry.subject}
            onChange={(e) => setNewEntry({ ...newEntry, subject: e.target.value })}
            className="px-4 py-2 rounded-lg outline-none"
            style={{ background: '#0b1020', border: '1px solid rgba(93, 242, 196, 0.3)', color: 'white' }}
          />
          <input
            type="number"
            placeholder="Hours Studied"
            value={newEntry.hours_studied}
            onChange={(e) => setNewEntry({ ...newEntry, hours_studied: e.target.value })}
            className="px-4 py-2 rounded-lg outline-none"
            style={{ background: '#0b1020', border: '1px solid rgba(93, 242, 196, 0.3)', color: 'white' }}
            step="0.5"
            min="0"
          />
          <input
            type="date"
            value={newEntry.study_date}
            onChange={(e) => setNewEntry({ ...newEntry, study_date: e.target.value })}
            className="px-4 py-2 rounded-lg outline-none"
            style={{ background: '#0b1020', border: '1px solid rgba(93, 242, 196, 0.3)', color: 'white' }}
          />
          <input
            type="text"
            placeholder="Notes (optional)"
            value={newEntry.notes}
            onChange={(e) => setNewEntry({ ...newEntry, notes: e.target.value })}
            className="px-4 py-2 rounded-lg outline-none"
            style={{ background: '#0b1020', border: '1px solid rgba(93, 242, 196, 0.3)', color: 'white' }}
          />
        </div>
        <button
          onClick={addEntry}
          className="flex items-center gap-2 px-4 py-2 rounded-lg hover:opacity-80 transition-all"
          style={{ background: '#5df2c4', color: '#0b1020', fontWeight: '600' }}
        >
          <Plus className="w-4 h-4" />
          Log Session
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="p-6 rounded-lg text-center" style={{ background: '#121936', border: '1px solid rgba(93, 242, 196, 0.2)' }}>
          <p className="text-gray-400 text-sm mb-2">Total Hours Studied</p>
          <p className="text-3xl font-bold" style={{ color: '#5df2c4' }}>{totalHours.toFixed(1)}</p>
        </div>
        <div className="p-6 rounded-lg text-center" style={{ background: '#121936', border: '1px solid rgba(93, 242, 196, 0.2)' }}>
          <p className="text-gray-400 text-sm mb-2">Study Sessions</p>
          <p className="text-3xl font-bold" style={{ color: '#5df2c4' }}>{entries.length}</p>
        </div>
        <div className="p-6 rounded-lg text-center" style={{ background: '#121936', border: '1px solid rgba(93, 242, 196, 0.2)' }}>
          <p className="text-gray-400 text-sm mb-2">Average per Session</p>
          <p className="text-3xl font-bold" style={{ color: '#5df2c4' }}>
            {entries.length > 0 ? (totalHours / entries.length).toFixed(1) : '0'}
          </p>
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg" style={{ background: '#121936', border: '1px solid rgba(93, 242, 196, 0.2)' }}>
        <table className="w-full">
          <thead style={{ background: 'rgba(93, 242, 196, 0.1)' }}>
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold" style={{ color: '#5df2c4' }}>Date</th>
              <th className="px-6 py-3 text-left text-sm font-semibold" style={{ color: '#5df2c4' }}>Subject</th>
              <th className="px-6 py-3 text-left text-sm font-semibold" style={{ color: '#5df2c4' }}>Hours</th>
              <th className="px-6 py-3 text-left text-sm font-semibold" style={{ color: '#5df2c4' }}>Notes</th>
              <th className="px-6 py-3 text-left text-sm font-semibold" style={{ color: '#5df2c4' }}>Action</th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: 'rgba(93, 242, 196, 0.1)' }}>
            {entries.map((entry) => (
              <tr key={entry.id} style={{ background: 'transparent' }}>
                <td className="px-6 py-4 text-gray-400">{new Date(entry.study_date).toLocaleDateString()}</td>
                <td className="px-6 py-4 text-white font-medium">{entry.subject}</td>
                <td className="px-6 py-4 text-white">{entry.hours_studied}h</td>
                <td className="px-6 py-4 text-gray-400">{entry.notes}</td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => deleteEntry(entry.id)}
                    className="text-red-400 hover:text-red-300 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
