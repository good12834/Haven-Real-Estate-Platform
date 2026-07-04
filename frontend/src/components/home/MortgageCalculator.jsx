import { useState, useEffect } from 'react';
import { Calculator, DollarSign, Percent, Calendar } from 'lucide-react';

export default function MortgageCalculator() {
  const [amount, setAmount] = useState(300000);
  const [rate, setRate] = useState(6.5);
  const [years, setYears] = useState(30);
  const [monthly, setMonthly] = useState(0);

  useEffect(() => {
    const r = rate / 100 / 12;
    const n = years * 12;
    if (r === 0) { setMonthly(amount / n); return; }
    const payment = (amount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    setMonthly(payment || 0);
  }, [amount, rate, years]);

  return (
    <section className="bg-[#0d1117]">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-20">
        <div className="text-center mb-12">
          <p className="font-mono text-xs uppercase tracking-widest text-brass-500 mb-2">Calculator</p>
          <h2 className="font-display text-3xl md:text-4xl text-stone-50">Mortgage Calculator</h2>
          <p className="text-stone-400 mt-3 max-w-md mx-auto">Estimate your monthly mortgage payments instantly.</p>
        </div>

        <div className="max-w-lg mx-auto bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 md:p-8">
          <div className="space-y-5">
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-stone-300 mb-2">
                <DollarSign size={15} className="text-brass-500" /> Loan Amount
              </label>
              <input
                type="range"
                min={50000}
                max={2000000}
                step={10000}
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full accent-brass-500"
              />
              <div className="flex justify-between text-xs text-stone-500 font-mono mt-1">
                <span>$50k</span>
                <span className="text-stone-200 font-medium">${amount.toLocaleString()}</span>
                <span>$2M</span>
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-stone-300 mb-2">
                <Percent size={15} className="text-brass-500" /> Interest Rate
              </label>
              <input
                type="range"
                min={1}
                max={15}
                step={0.1}
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="w-full accent-brass-500"
              />
              <div className="flex justify-between text-xs text-stone-500 font-mono mt-1">
                <span>1%</span>
                <span className="text-stone-200 font-medium">{rate}%</span>
                <span>15%</span>
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-stone-300 mb-2">
                <Calendar size={15} className="text-brass-500" /> Loan Term
              </label>
              <input
                type="range"
                min={5}
                max={40}
                step={5}
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="w-full accent-brass-500"
              />
              <div className="flex justify-between text-xs text-stone-500 font-mono mt-1">
                <span>5 yr</span>
                <span className="text-stone-200 font-medium">{years} yr</span>
                <span>40 yr</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-white/10 text-center">
            <p className="text-xs text-stone-500 font-mono uppercase tracking-wider mb-1">Monthly Payment</p>
            <div className="text-4xl md:text-5xl font-display text-stone-50">
              ${Math.round(monthly).toLocaleString()}
              <span className="text-lg text-stone-400 font-body font-normal">/mo</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
