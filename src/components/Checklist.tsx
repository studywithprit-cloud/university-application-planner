import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { CheckSquare, Square } from 'lucide-react';

export default function Checklist() {
  const { user } = useAuth();
  const [checklist, setChecklist] = useState<{ [key: string]: boolean }>({});

  const items = [
    'Research Universities',
    'Prepare SAT/IELTS',
    'Complete SAT Exam',
    'Complete IELTS Exam',
    'Write Essays',
    'Prepare Resume',
    'Request Teacher Recommendations',
    'Collect Recommendation Letters',
    'Prepare CSS Profile',
    'Fill University Applications',
    'Pay Application Fees',
    'Submit Applications',
    'Monitor Application Status',
    'Receive Admission Decisions',
    'Compare Offers',
    'Make Final Decision',
    'Arrange Visa (if international)',
    'Prepare for University'
  ];

  useEffect(() => {
    if (user) {
      loadChecklist();
    }
  }, [user]);

  const loadChecklist = async () => {
    try {
      const { data, error } = await supabase
        .from('checklist_items')
        .select('*')
        .eq('user_id', user!.id)
        .eq('section', 'application_checklist');

      if (error) throw error;

      const itemsMap: { [key: string]: boolean } = {};
      data?.forEach(item => {
        itemsMap[item.item_key] = item.is_completed;
      });
      setChecklist(itemsMap);
    } catch (error) {
      console.error('Error loading checklist:', error);
    }
  };

  const toggleItem = async (itemKey: string) => {
    const newValue = !checklist[itemKey];
    setChecklist(prev => ({ ...prev, [itemKey]: newValue }));

    try {
      const { error } = await supabase
        .from('checklist_items')
        .upsert({
          user_id: user!.id,
          section: 'application_checklist',
          item_key: itemKey,
          is_completed: newValue,
          updated_at: new Date().toISOString()
        }, {
          onConflict: 'user_id,section,item_key'
        });

      if (error) throw error;
    } catch (error) {
      console.error('Error updating checklist:', error);
      setChecklist(prev => ({ ...prev, [itemKey]: !newValue }));
    }
  };

  const completedCount = Object.values(checklist).filter(Boolean).length;
  const progress = Math.round((completedCount / items.length) * 100);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6" style={{ color: '#5df2c4' }}>
        Application Checklist
      </h2>

      <div className="mb-6 p-6 rounded-lg" style={{ background: '#121936', border: '1px solid rgba(93, 242, 196, 0.2)' }}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-white">Progress</h3>
          <span className="text-2xl font-bold" style={{ color: '#5df2c4' }}>
            {completedCount}/{items.length}
          </span>
        </div>
        <div className="w-full h-3 rounded-full" style={{ background: 'rgba(93, 242, 196, 0.2)' }}>
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{ background: '#5df2c4', width: `${progress}%` }}
          ></div>
        </div>
        <p className="text-sm text-gray-400 mt-2">{progress}% Complete</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((item, idx) => {
          const itemKey = `checklist-${idx}`;
          const isChecked = checklist[itemKey] || false;
          return (
            <button
              key={itemKey}
              onClick={() => toggleItem(itemKey)}
              className="flex items-center gap-3 p-4 rounded-lg hover:bg-opacity-50 transition-all text-left"
              style={{
                background: isChecked ? 'rgba(93, 242, 196, 0.15)' : 'rgba(93, 242, 196, 0.05)',
                border: `1px solid ${isChecked ? 'rgba(93, 242, 196, 0.4)' : 'rgba(93, 242, 196, 0.2)'}`
              }}
            >
              {isChecked ? (
                <CheckSquare className="w-5 h-5 flex-shrink-0" style={{ color: '#5df2c4' }} />
              ) : (
                <Square className="w-5 h-5 flex-shrink-0 text-gray-500" />
              )}
              <span className={isChecked ? 'text-gray-400 line-through' : 'text-white'}>
                {item}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
