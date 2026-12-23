export default function ApplicationFees() {
  const fees = [
    { university: 'American University of Sharjah', fee: 'AED 500 (~\$136)' },
    { university: 'University of Dubai', fee: 'AED 300 (~\$82)' },
    { university: 'Khalifa University', fee: 'Free' },
    { university: 'Qatar University', fee: 'QAR 200 (~\$55)' },
    { university: 'Carnegie Mellon Qatar', fee: '\$75' },
    { university: 'University of Toronto', fee: 'CAD \$155' },
    { university: 'UBC Vancouver', fee: 'CAD \$126' },
    { university: 'McGill University', fee: 'CAD \$120' },
    { university: 'University of Waterloo', fee: 'CAD \$145' },
    { university: 'CSS Profile', fee: '\$25 + \$16 per school' }
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6" style={{ color: '#5df2c4' }}>
        Application Fees
      </h2>
      <div className="rounded-lg overflow-hidden" style={{ background: '#121936', border: '1px solid rgba(93, 242, 196, 0.2)' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead style={{ background: 'rgba(93, 242, 196, 0.1)' }}>
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold" style={{ color: '#5df2c4' }}>University/Service</th>
                <th className="px-6 py-3 text-left text-sm font-semibold" style={{ color: '#5df2c4' }}>Fee</th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: 'rgba(93, 242, 196, 0.1)' }}>
              {fees.map((item, idx) => (
                <tr key={idx} style={{ background: idx % 2 === 0 ? 'transparent' : 'rgba(93, 242, 196, 0.05)' }}>
                  <td className="px-6 py-4 text-white">{item.university}</td>
                  <td className="px-6 py-4 text-gray-400">{item.fee}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
