import { useState } from 'react';
import { DollarSign } from 'lucide-react';

export default function CostCalculator() {
  const [tuition, setTuition] = useState('');
  const [livingExpenses, setLivingExpenses] = useState('');
  const [scholarship, setScholarship] = useState('');
  const [inrRate, setInrRate] = useState('75');

  const tuitionNum = parseFloat(tuition) || 0;
  const livingNum = parseFloat(livingExpenses) || 0;
  const scholarshipNum = parseFloat(scholarship) || 0;
  const inrRateNum = parseFloat(inrRate) || 75;

  const totalUSD = tuitionNum + livingNum - scholarshipNum;
  const totalINR = totalUSD * inrRateNum;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6" style={{ color: '#5df2c4' }}>
        Cost Calculator & Currency Converter
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-lg" style={{ background: '#121936', border: '1px solid rgba(93, 242, 196, 0.2)' }}>
          <div className="flex items-center gap-2 mb-6">
            <DollarSign className="w-5 h-5" style={{ color: '#5df2c4' }} />
            <h3 className="text-xl font-bold text-white">Cost Breakdown</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: '#5df2c4' }}>
                Annual Tuition Fee (USD)
              </label>
              <input
                type="number"
                value={tuition}
                onChange={(e) => setTuition(e.target.value)}
                placeholder="0"
                className="w-full px-4 py-2 rounded-lg outline-none"
                style={{ background: '#0b1020', border: '1px solid rgba(93, 242, 196, 0.3)', color: 'white' }}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: '#5df2c4' }}>
                Living Expenses (USD/year)
              </label>
              <input
                type="number"
                value={livingExpenses}
                onChange={(e) => setLivingExpenses(e.target.value)}
                placeholder="0"
                className="w-full px-4 py-2 rounded-lg outline-none"
                style={{ background: '#0b1020', border: '1px solid rgba(93, 242, 196, 0.3)', color: 'white' }}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: '#5df2c4' }}>
                Scholarship/Aid (USD/year)
              </label>
              <input
                type="number"
                value={scholarship}
                onChange={(e) => setScholarship(e.target.value)}
                placeholder="0"
                className="w-full px-4 py-2 rounded-lg outline-none"
                style={{ background: '#0b1020', border: '1px solid rgba(93, 242, 196, 0.3)', color: 'white' }}
              />
            </div>

            <div className="p-4 rounded-lg" style={{ background: 'rgba(93, 242, 196, 0.1)', border: '1px solid rgba(93, 242, 196, 0.3)' }}>
              <p className="text-sm text-gray-400">Net Annual Cost (USD)</p>
              <p className="text-3xl font-bold mt-2" style={{ color: '#5df2c4' }}>
                ${totalUSD.toFixed(2)}
              </p>
            </div>

            <div className="p-4 rounded-lg" style={{ background: 'rgba(93, 242, 196, 0.1)', border: '1px solid rgba(93, 242, 196, 0.3)' }}>
              <p className="text-sm text-gray-400">4-Year Total Cost (USD)</p>
              <p className="text-3xl font-bold mt-2" style={{ color: '#5df2c4' }}>
                ${(totalUSD * 4).toFixed(2)}
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-lg" style={{ background: '#121936', border: '1px solid rgba(93, 242, 196, 0.2)' }}>
          <h3 className="text-xl font-bold text-white mb-6">USD → INR Converter</h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: '#5df2c4' }}>
                Exchange Rate (USD to INR)
              </label>
              <input
                type="number"
                value={inrRate}
                onChange={(e) => setInrRate(e.target.value)}
                placeholder="75"
                className="w-full px-4 py-2 rounded-lg outline-none"
                style={{ background: '#0b1020', border: '1px solid rgba(93, 242, 196, 0.3)', color: 'white' }}
              />
              <p className="text-xs text-gray-400 mt-1">Current rate: 1 USD = {inrRateNum} INR</p>
            </div>

            <div className="p-4 rounded-lg" style={{ background: 'rgba(93, 242, 196, 0.1)', border: '1px solid rgba(93, 242, 196, 0.3)' }}>
              <p className="text-sm text-gray-400">Net Annual Cost (INR)</p>
              <p className="text-3xl font-bold mt-2" style={{ color: '#5df2c4' }}>
                ₹{totalINR.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </p>
            </div>

            <div className="p-4 rounded-lg" style={{ background: 'rgba(93, 242, 196, 0.1)', border: '1px solid rgba(93, 242, 196, 0.3)' }}>
              <p className="text-sm text-gray-400">4-Year Total Cost (INR)</p>
              <p className="text-3xl font-bold mt-2" style={{ color: '#5df2c4' }}>
                ₹{(totalINR * 4).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
              </p>
            </div>

            <div className="p-4 rounded-lg" style={{ background: 'rgba(93, 242, 196, 0.05)', border: '1px solid rgba(93, 242, 196, 0.2)' }}>
              <p className="text-xs text-gray-400 mb-2">Quick Conversion Examples:</p>
              <div className="text-xs text-gray-400 space-y-1">
                <p>$1,000 = ₹{(1000 * inrRateNum).toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
                <p>$10,000 = ₹{(10000 * inrRateNum).toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
                <p>$50,000 = ₹{(50000 * inrRateNum).toLocaleString('en-IN', { maximumFractionDigits: 0 })}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
