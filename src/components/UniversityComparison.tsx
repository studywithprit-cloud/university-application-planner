import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Plus, Trash2, Save } from 'lucide-react';

interface Comparison {
  id: string;
  university_name: string;
  country: string;
  ranking: string;
  program: string;
  tuition_fee: string;
  deadline: string;
  requirements: string;
  notes: string;
  sort_order: number;
}

export default function UniversityComparison() {
  const { user } = useAuth();
  const [comparisons, setComparisons] = useState<Comparison[]>([]);
  const [newRow, setNewRow] = useState({
    university_name: '',
    country: '',
    ranking: '',
    program: '',
    tuition_fee: '',
    deadline: '',
    requirements: '',
    notes: ''
  });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<Partial<Comparison>>({});

  useEffect(() => {
    if (user) {
      loadComparisons();
    }
  }, [user]);

  const loadComparisons = async () => {
    try {
      const { data, error } = await supabase
        .from('university_comparisons')
        .select('*')
        .eq('user_id', user!.id)
        .order('sort_order', { ascending: true });

      if (error) throw error;
      setComparisons(data || []);
    } catch (error) {
      console.error('Error loading comparisons:', error);
    }
  };

  const addRow = async () => {
    if (!newRow.university_name) return;

    try {
      const { error } = await supabase
        .from('university_comparisons')
        .insert({
          user_id: user!.id,
          ...newRow,
          sort_order: comparisons.length
        });

      if (error) throw error;

      setNewRow({
        university_name: '',
        country: '',
        ranking: '',
        program: '',
        tuition_fee: '',
        deadline: '',
        requirements: '',
        notes: ''
      });
      await loadComparisons();
    } catch (error) {
      console.error('Error adding comparison:', error);
    }
  };

  const startEdit = (row: Comparison) => {
    setEditingId(row.id);
    setEditValues({ ...row });
  };

  const saveEdit = async () => {
    if (!editingId) return;

    try {
      const { error } = await supabase
        .from('university_comparisons')
        .update(editValues)
        .eq('id', editingId);

      if (error) throw error;

      setEditingId(null);
      setEditValues({});
      await loadComparisons();
    } catch (error) {
      console.error('Error updating comparison:', error);
    }
  };

  const deleteRow = async (id: string) => {
    try {
      const { error } = await supabase
        .from('university_comparisons')
        .delete()
        .eq('id', id);

      if (error) throw error;
      await loadComparisons();
    } catch (error) {
      console.error('Error deleting comparison:', error);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6" style={{ color: '#5df2c4' }}>
        University Comparison Table
      </h2>

      <div className="mb-6 p-6 rounded-lg" style={{ background: '#121936', border: '1px solid rgba(93, 242, 196, 0.2)' }}>
        <h3 className="text-lg font-bold text-white mb-4">Add University</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <input
            type="text"
            placeholder="University Name"
            value={newRow.university_name}
            onChange={(e) => setNewRow({ ...newRow, university_name: e.target.value })}
            className="px-4 py-2 rounded-lg outline-none"
            style={{ background: '#0b1020', border: '1px solid rgba(93, 242, 196, 0.3)', color: 'white' }}
          />
          <input
            type="text"
            placeholder="Country"
            value={newRow.country}
            onChange={(e) => setNewRow({ ...newRow, country: e.target.value })}
            className="px-4 py-2 rounded-lg outline-none"
            style={{ background: '#0b1020', border: '1px solid rgba(93, 242, 196, 0.3)', color: 'white' }}
          />
          <input
            type="text"
            placeholder="Ranking"
            value={newRow.ranking}
            onChange={(e) => setNewRow({ ...newRow, ranking: e.target.value })}
            className="px-4 py-2 rounded-lg outline-none"
            style={{ background: '#0b1020', border: '1px solid rgba(93, 242, 196, 0.3)', color: 'white' }}
          />
          <input
            type="text"
            placeholder="Program"
            value={newRow.program}
            onChange={(e) => setNewRow({ ...newRow, program: e.target.value })}
            className="px-4 py-2 rounded-lg outline-none"
            style={{ background: '#0b1020', border: '1px solid rgba(93, 242, 196, 0.3)', color: 'white' }}
          />
          <input
            type="text"
            placeholder="Tuition Fee"
            value={newRow.tuition_fee}
            onChange={(e) => setNewRow({ ...newRow, tuition_fee: e.target.value })}
            className="px-4 py-2 rounded-lg outline-none"
            style={{ background: '#0b1020', border: '1px solid rgba(93, 242, 196, 0.3)', color: 'white' }}
          />
          <input
            type="text"
            placeholder="Deadline"
            value={newRow.deadline}
            onChange={(e) => setNewRow({ ...newRow, deadline: e.target.value })}
            className="px-4 py-2 rounded-lg outline-none"
            style={{ background: '#0b1020', border: '1px solid rgba(93, 242, 196, 0.3)', color: 'white' }}
          />
          <input
            type="text"
            placeholder="Requirements"
            value={newRow.requirements}
            onChange={(e) => setNewRow({ ...newRow, requirements: e.target.value })}
            className="px-4 py-2 rounded-lg outline-none"
            style={{ background: '#0b1020', border: '1px solid rgba(93, 242, 196, 0.3)', color: 'white' }}
          />
          <input
            type="text"
            placeholder="Notes"
            value={newRow.notes}
            onChange={(e) => setNewRow({ ...newRow, notes: e.target.value })}
            className="px-4 py-2 rounded-lg outline-none"
            style={{ background: '#0b1020', border: '1px solid rgba(93, 242, 196, 0.3)', color: 'white' }}
          />
        </div>
        <button
          onClick={addRow}
          className="flex items-center gap-2 px-4 py-2 rounded-lg hover:opacity-80 transition-all"
          style={{ background: '#5df2c4', color: '#0b1020', fontWeight: '600' }}
        >
          <Plus className="w-4 h-4" />
          Add University
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg" style={{ background: '#121936', border: '1px solid rgba(93, 242, 196, 0.2)' }}>
        <table className="w-full">
          <thead style={{ background: 'rgba(93, 242, 196, 0.1)' }}>
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold" style={{ color: '#5df2c4' }}>University</th>
              <th className="px-4 py-3 text-left text-sm font-semibold" style={{ color: '#5df2c4' }}>Country</th>
              <th className="px-4 py-3 text-left text-sm font-semibold" style={{ color: '#5df2c4' }}>Ranking</th>
              <th className="px-4 py-3 text-left text-sm font-semibold" style={{ color: '#5df2c4' }}>Program</th>
              <th className="px-4 py-3 text-left text-sm font-semibold" style={{ color: '#5df2c4' }}>Tuition</th>
              <th className="px-4 py-3 text-left text-sm font-semibold" style={{ color: '#5df2c4' }}>Deadline</th>
              <th className="px-4 py-3 text-left text-sm font-semibold" style={{ color: '#5df2c4' }}>Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: 'rgba(93, 242, 196, 0.1)' }}>
            {comparisons.map((row, idx) => (
              <tr key={row.id} style={{ background: idx % 2 === 0 ? 'transparent' : 'rgba(93, 242, 196, 0.05)' }}>
                {editingId === row.id ? (
                  <>
                    <td className="px-4 py-3">
                      <input
                        type="text"
                        value={editValues.university_name || ''}
                        onChange={(e) => setEditValues({ ...editValues, university_name: e.target.value })}
                        className="w-full px-2 py-1 rounded text-sm outline-none"
                        style={{ background: '#0b1020', border: '1px solid rgba(93, 242, 196, 0.3)', color: 'white' }}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="text"
                        value={editValues.country || ''}
                        onChange={(e) => setEditValues({ ...editValues, country: e.target.value })}
                        className="w-full px-2 py-1 rounded text-sm outline-none"
                        style={{ background: '#0b1020', border: '1px solid rgba(93, 242, 196, 0.3)', color: 'white' }}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="text"
                        value={editValues.ranking || ''}
                        onChange={(e) => setEditValues({ ...editValues, ranking: e.target.value })}
                        className="w-full px-2 py-1 rounded text-sm outline-none"
                        style={{ background: '#0b1020', border: '1px solid rgba(93, 242, 196, 0.3)', color: 'white' }}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="text"
                        value={editValues.program || ''}
                        onChange={(e) => setEditValues({ ...editValues, program: e.target.value })}
                        className="w-full px-2 py-1 rounded text-sm outline-none"
                        style={{ background: '#0b1020', border: '1px solid rgba(93, 242, 196, 0.3)', color: 'white' }}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="text"
                        value={editValues.tuition_fee || ''}
                        onChange={(e) => setEditValues({ ...editValues, tuition_fee: e.target.value })}
                        className="w-full px-2 py-1 rounded text-sm outline-none"
                        style={{ background: '#0b1020', border: '1px solid rgba(93, 242, 196, 0.3)', color: 'white' }}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="text"
                        value={editValues.deadline || ''}
                        onChange={(e) => setEditValues({ ...editValues, deadline: e.target.value })}
                        className="w-full px-2 py-1 rounded text-sm outline-none"
                        style={{ background: '#0b1020', border: '1px solid rgba(93, 242, 196, 0.3)', color: 'white' }}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={saveEdit}
                        className="text-sm flex items-center gap-1" style={{ color: '#5df2c4' }}
                      >
                        <Save className="w-4 h-4" />
                        Save
                      </button>
                    </td>
                  </>
                ) : (
                  <>
                    <td className="px-4 py-3 text-white">{row.university_name}</td>
                    <td className="px-4 py-3 text-gray-400">{row.country}</td>
                    <td className="px-4 py-3 text-gray-400">{row.ranking}</td>
                    <td className="px-4 py-3 text-gray-400">{row.program}</td>
                    <td className="px-4 py-3 text-gray-400">{row.tuition_fee}</td>
                    <td className="px-4 py-3 text-gray-400">{row.deadline}</td>
                    <td className="px-4 py-3 flex gap-2">
                      <button
                        onClick={() => startEdit(row)}
                        className="text-sm px-3 py-1 rounded hover:opacity-80 transition-all"
                        style={{ background: 'rgba(93, 242, 196, 0.2)', color: '#5df2c4' }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteRow(row.id)}
                        className="text-sm px-3 py-1 rounded hover:opacity-80 transition-all text-red-400"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
