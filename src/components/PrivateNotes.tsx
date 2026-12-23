import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Save, FileText } from 'lucide-react';

export default function PrivateNotes() {
  const { user } = useAuth();
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      loadNotes();
    }
  }, [user]);

  const loadNotes = async () => {
    const { data } = await supabase
      .from('private_notes')
      .select('*')
      .eq('user_id', user!.id)
      .maybeSingle();
    if (data) setNotes(data.content);
  };

  const saveNotes = async () => {
    setSaving(true);
    await supabase
      .from('private_notes')
      .upsert({
        user_id: user!.id,
        content: notes,
        updated_at: new Date().toISOString()
      }, {
        onConflict: 'user_id'
      });
    setSaving(false);
  };

  return (
    <div className="p-6 rounded-lg" style={{ background: '#121936', border: '1px solid rgba(93, 242, 196, 0.2)' }}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5" style={{ color: '#5df2c4' }} />
          <h2 className="text-xl font-bold" style={{ color: '#5df2c4' }}>
            Private Notes
          </h2>
        </div>
        <button
          onClick={saveNotes}
          disabled={saving}
          className="flex items-center gap-2 px-4 py-2 rounded-lg hover:opacity-80 transition-all disabled:opacity-50"
          style={{ background: '#5df2c4', color: '#0b1020', fontWeight: '600' }}
        >
          <Save className="w-4 h-4" />
          {saving ? 'Saving...' : 'Save'}
        </button>
      </div>
      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Write your private notes here..."
        rows={10}
        className="w-full px-4 py-3 rounded-lg outline-none resize-none"
        style={{
          background: '#0b1020',
          border: '1px solid rgba(93, 242, 196, 0.3)',
          color: 'white'
        }}
      />
    </div>
  );
}
