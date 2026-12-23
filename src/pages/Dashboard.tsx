import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import {
  GraduationCap,
  LogOut,
  Target,
  DollarSign,
  FileText,
  CheckSquare,
  Calendar,
  TrendingUp,
  Book
} from 'lucide-react';
import UniversityList from '../components/UniversityList';
import ScholarshipList from '../components/ScholarshipList';
import ApplicationFees from '../components/ApplicationFees';
import Checklist from '../components/Checklist';
import DecisionTools from '../components/DecisionTools';
import UniversityComparison from '../components/UniversityComparison';
import OffersLog from '../components/OffersLog';
import StudyTracker from '../components/StudyTracker';
import PrivateNotes from '../components/PrivateNotes';
import ProgressCharts from '../components/ProgressCharts';
import CostCalculator from '../components/CostCalculator';
import DocumentVault from '../components/DocumentVault';
import Deadlines from '../components/Deadlines';

export default function Dashboard() {
  const { user, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  const handleLogout = async () => {
    await signOut();
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Target },
    { id: 'universities', label: 'Universities', icon: GraduationCap },
    { id: 'scholarships', label: 'Scholarships', icon: DollarSign },
    { id: 'applications', label: 'Applications', icon: FileText },
    { id: 'progress', label: 'Progress', icon: TrendingUp },
    { id: 'tools', label: 'Tools', icon: CheckSquare },
  ];

  return (
    <div className="min-h-screen" style={{ background: '#0b1020', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <header className="sticky top-0 z-50 shadow-lg" style={{ background: '#121936', borderBottom: '2px solid #5df2c4' }}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #5df2c4, #3498db)' }}>
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-white">Prit's University Control Panel</h1>
                <p className="text-sm text-gray-400">{user?.email}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-lg hover:opacity-80 transition-all"
              style={{ background: '#5df2c4', color: '#0b1020', fontWeight: '600' }}
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>

          <nav className="flex gap-2 mt-4 overflow-x-auto pb-2">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-all"
                  style={{
                    background: activeTab === tab.id ? '#5df2c4' : 'rgba(93, 242, 196, 0.1)',
                    color: activeTab === tab.id ? '#0b1020' : '#5df2c4',
                    border: `1px solid ${activeTab === tab.id ? '#5df2c4' : 'rgba(93, 242, 196, 0.3)'}`
                  }}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <StatCard title="Target Countries" value="UAE, Qatar, Canada" icon={Target} />
              <StatCard title="Applications" value="Track Progress" icon={FileText} />
              <StatCard title="Deadlines" value="Stay on Track" icon={Calendar} />
            </div>
            <ProgressCharts />
            <Deadlines />
            <PrivateNotes />
          </div>
        )}

        {activeTab === 'universities' && (
          <div className="space-y-6">
            <UniversityList />
            <UniversityComparison />
          </div>
        )}

        {activeTab === 'scholarships' && (
          <div className="space-y-6">
            <ScholarshipList />
            <ApplicationFees />
          </div>
        )}

        {activeTab === 'applications' && (
          <div className="space-y-6">
            <Checklist />
            <OffersLog />
            <DocumentVault />
          </div>
        )}

        {activeTab === 'progress' && (
          <div className="space-y-6">
            <ProgressCharts />
            <StudyTracker />
          </div>
        )}

        {activeTab === 'tools' && (
          <div className="space-y-6">
            <DecisionTools />
            <CostCalculator />
          </div>
        )}
      </main>
    </div>
  );
}

function StatCard({ title, value, icon: Icon }: { title: string; value: string; icon: any }) {
  return (
    <div className="p-6 rounded-lg" style={{ background: '#121936', border: '1px solid rgba(93, 242, 196, 0.2)' }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-gray-400 text-sm">{title}</h3>
        <Icon className="w-5 h-5" style={{ color: '#5df2c4' }} />
      </div>
      <p className="text-2xl font-bold text-white">{value}</p>
    </div>
  );
}
