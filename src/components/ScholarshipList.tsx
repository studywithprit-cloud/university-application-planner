export default function ScholarshipList() {
  const scholarships = [
    { name: 'Khalifa University Merit Scholarship', value: '100%', coverage: 'Full Tuition' },
    { name: 'AUS Dean\'s Scholarship', value: '50-100%', coverage: 'Partial Tuition' },
    { name: 'Qatar University Scholarship', value: '100%', coverage: 'Full Tuition + Living' },
    { name: 'Carnegie Mellon Qatar Merit', value: 'Varies', coverage: 'Merit-based' },
    { name: 'University of Toronto Admission Scholarship', value: '$1,000-5,000', coverage: 'Annual' },
    { name: 'UBC International Entrance Scholarship', value: '$10,000-36,000', coverage: 'Over 4 years' },
    { name: 'McGill Entrance Scholarship', value: '$2,000-12,000', coverage: 'Annual' },
    { name: 'Waterloo International Scholarship', value: '$500-2,500', coverage: 'Annual' }
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6" style={{ color: '#5df2c4' }}>
        Available Scholarships
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {scholarships.map((scholarship, idx) => (
          <div
            key={idx}
            className="p-6 rounded-lg hover:shadow-lg transition-all"
            style={{ background: '#121936', border: '1px solid rgba(93, 242, 196, 0.2)' }}
          >
            <h3 className="text-lg font-bold text-white mb-3">{scholarship.name}</h3>
            <div className="space-y-2">
              <p className="text-sm text-gray-400">
                <span style={{ color: '#5df2c4' }}>Amount:</span>{' '}
                <span className="font-semibold" style={{ color: '#5df2c4' }}>{scholarship.value}</span>
              </p>
              <p className="text-sm text-gray-400">
                <span style={{ color: '#5df2c4' }}>Covers:</span> {scholarship.coverage}
              </p>
            </div>
            <button
              className="mt-4 w-full py-2 px-4 rounded-lg text-sm font-medium transition-all hover:opacity-80"
              style={{ background: 'rgba(93, 242, 196, 0.2)', color: '#5df2c4', border: '1px solid rgba(93, 242, 196, 0.4)' }}
            >
              Learn More
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
