import { GraduationCap, Globe } from 'lucide-react';

export default function UniversityList() {
  const universities = [
    {
      country: 'UAE',
      list: [
        { name: 'Khalifa University', ranking: '#130 QS', program: 'BEng Mechanical', scholarship: 'Full' },
        { name: 'American University of Sharjah', ranking: '#351 QS', program: 'BS Computer Science', scholarship: 'Partial' },
        { name: 'University of Dubai', ranking: '#801-1000 QS', program: 'BBA Finance', scholarship: 'Merit-based' }
      ]
    },
    {
      country: 'Qatar',
      list: [
        { name: 'Qatar University', ranking: '#201-250 QS', program: 'BS Engineering', scholarship: 'Full' },
        { name: 'Carnegie Mellon Qatar', ranking: '#32 QS', program: 'BS Computer Science', scholarship: 'Merit-based' },
        { name: 'Northwestern Qatar', ranking: '#30 QS', program: 'BS School of Communication', scholarship: 'Partial' }
      ]
    },
    {
      country: 'Canada',
      list: [
        { name: 'University of Toronto', ranking: '#21 QS', program: 'BEng Engineering Science', scholarship: 'Merit-based' },
        { name: 'UBC Vancouver', ranking: '#34 QS', program: 'BSc Computer Science', scholarship: 'Merit-based' },
        { name: 'McGill University', ranking: '#31 QS', program: 'BSc Engineering', scholarship: 'Need-based' },
        { name: 'University of Waterloo', ranking: '#84 QS', program: 'BEng Mechanical', scholarship: 'Merit-based' }
      ]
    }
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6" style={{ color: '#5df2c4' }}>
        Target Universities
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {universities.map((country) => (
          <div
            key={country.country}
            className="p-6 rounded-lg"
            style={{ background: '#121936', border: '1px solid rgba(93, 242, 196, 0.2)' }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Globe className="w-5 h-5" style={{ color: '#5df2c4' }} />
              <h3 className="text-xl font-bold text-white">{country.country}</h3>
            </div>
            <div className="space-y-3">
              {country.list.map((uni, idx) => (
                <div key={idx} className="p-3 rounded" style={{ background: 'rgba(93, 242, 196, 0.05)' }}>
                  <p className="font-semibold text-white text-sm">{uni.name}</p>
                  <p className="text-xs text-gray-400 mt-1">{uni.ranking}</p>
                  <p className="text-xs text-gray-400">{uni.program}</p>
                  <div className="mt-2 inline-block px-2 py-1 rounded text-xs" style={{ background: 'rgba(93, 242, 196, 0.2)', color: '#5df2c4' }}>
                    {uni.scholarship}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
