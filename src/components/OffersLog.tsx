import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Plus, Trash2 } from 'lucide-react';

interface Offer {
  id: string;
  university: string;
  program: string;
  status: string;
  scholarship_amount: string;
}

export default function OffersLog() {
  const { user } = useAuth();
  const [offers, setOffers] = useState<Offer[]>([]);
  const [newOffer, setNewOffer] = useState({ university: '', program: '', status: 'pending', scholarship_amount: '' });

  const [error, setError] = useState('');
  const [version, refresh] = useState(0);
  useEffect(() => {
    let active = true;
    setOffers([]);
    if (user) {
      supabase.from('offers_log').select('*').eq('user_id', user.id)
        .then(({ data, error }) => {
          if (!active) return;
          setError(error ? 'Could not load offers.' : '');
          setOffers(data || []);
        });
    }
    return () => { active = false; };
  }, [user, version]);

  const addOffer = async () => {
    if (!newOffer.university || !user) return;
    const { error } = await supabase.from('offers_log').insert({ user_id: user.id, ...newOffer });
    if (error) return setError('Could not save this offer.');
    refresh(v => v + 1);
    setNewOffer({ university: '', program: '', status: 'pending', scholarship_amount: '' });
  };

  const deleteOffer = async (id: string) => {
    if (!user) return;
    const { error } = await supabase.from('offers_log').delete()
      .eq('id', id).eq('user_id', user.id).select('id').single();
    if (error) return setError('Could not delete this offer.');
    refresh(v => v + 1);
  };

  return (
    <div>
      {error && <p role="alert">{error}</p>}
      <h2 className="text-2xl font-bold mb-6" style={{ color: '#5df2c4' }}>
        Offers & Decisions
      </h2>

      <div className="mb-6 p-6 rounded-lg" style={{ background: '#121936', border: '1px solid rgba(93, 242, 196, 0.2)' }}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <input type="text" placeholder="University" value={newOffer.university} onChange={(e) => setNewOffer({ ...newOffer, university: e.target.value })} className="px-4 py-2 rounded-lg outline-none" style={{ background: '#0b1020', border: '1px solid rgba(93, 242, 196, 0.3)', color: 'white' }} />
          <input type="text" placeholder="Program" value={newOffer.program} onChange={(e) => setNewOffer({ ...newOffer, program: e.target.value })} className="px-4 py-2 rounded-lg outline-none" style={{ background: '#0b1020', border: '1px solid rgba(93, 242, 196, 0.3)', color: 'white' }} />
          <select value={newOffer.status} onChange={(e) => setNewOffer({ ...newOffer, status: e.target.value })} className="px-4 py-2 rounded-lg outline-none" style={{ background: '#0b1020', border: '1px solid rgba(93, 242, 196, 0.3)', color: 'white' }}>
            <option value="pending">Pending</option>
            <option value="accepted">Accepted</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
        <button onClick={addOffer} className="flex items-center gap-2 px-4 py-2 rounded-lg" style={{ background: '#5df2c4', color: '#0b1020', fontWeight: '600' }}>
          <Plus className="w-4 h-4" />
          Add Offer
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {offers.map((offer) => (
          <div key={offer.id} className="p-6 rounded-lg" style={{ background: '#121936', border: '1px solid rgba(93, 242, 196, 0.2)' }}>
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-lg font-bold text-white">{offer.university}</h3>
              <button onClick={() => deleteOffer(offer.id)} className="text-red-400">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <p className="text-gray-400 text-sm">{offer.program}</p>
            <p className="text-sm" style={{ color: '#5df2c4' }}>Status: {offer.status.toUpperCase()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
