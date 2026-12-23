export default function DecisionTools() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6" style={{ color: '#5df2c4' }}>
        Decision Tools
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-lg" style={{ background: '#121936', border: '1px solid rgba(93, 242, 196, 0.2)' }}>
          <h3 className="text-xl font-bold text-white mb-4">Priority Framework</h3>
          <div className="space-y-3">
            <div className="p-3 rounded" style={{ background: 'rgba(93, 242, 196, 0.1)' }}>
              <p style={{ color: '#5df2c4', fontWeight: '600' }}>1. Scholarship Value</p>
              <p className="text-sm text-gray-400">Highest financial aid</p>
            </div>
            <div className="p-3 rounded" style={{ background: 'rgba(93, 242, 196, 0.1)' }}>
              <p style={{ color: '#5df2c4', fontWeight: '600' }}>2. Program Quality</p>
              <p className="text-sm text-gray-400">Top rankings</p>
            </div>
            <div className="p-3 rounded" style={{ background: 'rgba(93, 242, 196, 0.1)' }}>
              <p style={{ color: '#5df2c4', fontWeight: '600' }}>3. Location</p>
              <p className="text-sm text-gray-400">Close to home or new experience</p>
            </div>
          </div>
        </div>
        <div className="p-6 rounded-lg" style={{ background: '#121936', border: '1px solid rgba(93, 242, 196, 0.2)' }}>
          <h3 className="text-xl font-bold text-white mb-4">Country Comparison</h3>
          <div className="space-y-3">
            <div><span style={{ color: '#5df2c4' }}>UAE:</span> <span className="text-gray-400">Close, good scholarships</span></div>
            <div><span style={{ color: '#5df2c4' }}>Qatar:</span> <span className="text-gray-400">Top programs, PR potential</span></div>
            <div><span style={{ color: '#5df2c4' }}>Canada:</span> <span className="text-gray-400">Global rankings, higher cost</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
