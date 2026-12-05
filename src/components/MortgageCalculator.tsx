import React, { useState, useMemo } from 'react';
import { Calculator, ArrowRight, RefreshCw, DollarSign, Percent, Clock } from 'lucide-react';
import { Property } from '../types/property';

interface MortgageCalculatorProps {
  properties: Property[];
  selectedProperty?: Property | null;
  onScheduleViewingForProperty?: (property: Property) => void;
}

export const MortgageCalculator: React.FC<MortgageCalculatorProps> = ({
  properties,
  selectedProperty,
  onScheduleViewingForProperty
}) => {
  const [homePrice, setHomePrice] = useState<number>(selectedProperty?.price || 18450000);
  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(20);
  const [interestRate, setInterestRate] = useState<number>(6.25);
  const [loanTermYears, setLoanTermYears] = useState<number>(30);
  const [annualTaxRate, setAnnualTaxRate] = useState<number>(1.1);
  const [annualInsuranceRate, setAnnualInsuranceRate] = useState<number>(0.35);
  const [monthlyHOA, setMonthlyHOA] = useState<number>(selectedProperty?.hoaMonthly || 1200);

  // Sync if selectedProperty changes
  React.useEffect(() => {
    if (selectedProperty) {
      setHomePrice(selectedProperty.price);
      setMonthlyHOA(selectedProperty.hoaMonthly);
      if (selectedProperty.annualTax && selectedProperty.price > 0) {
        setAnnualTaxRate(Number(((selectedProperty.annualTax / selectedProperty.price) * 100).toFixed(2)));
      }
    }
  }, [selectedProperty]);

  const downPaymentAmount = Math.round(homePrice * (downPaymentPercent / 100));
  const loanAmount = homePrice - downPaymentAmount;

  const calculations = useMemo(() => {
    const monthlyRate = interestRate / 100 / 12;
    const totalPayments = loanTermYears * 12;

    let monthlyPrincipalAndInterest = 0;
    if (monthlyRate > 0 && loanAmount > 0) {
      monthlyPrincipalAndInterest =
        (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments))) /
        (Math.pow(1 + monthlyRate, totalPayments) - 1);
    }

    const monthlyTaxes = (homePrice * (annualTaxRate / 100)) / 12;
    const monthlyInsurance = (homePrice * (annualInsuranceRate / 100)) / 12;
    const totalMonthly = monthlyPrincipalAndInterest + monthlyTaxes + monthlyInsurance + monthlyHOA;

    const totalLoanCost = monthlyPrincipalAndInterest * totalPayments;
    const totalInterestPaid = Math.max(0, totalLoanCost - loanAmount);

    return {
      monthlyPrincipalAndInterest: Math.round(monthlyPrincipalAndInterest),
      monthlyTaxes: Math.round(monthlyTaxes),
      monthlyInsurance: Math.round(monthlyInsurance),
      monthlyHOA: Math.round(monthlyHOA),
      totalMonthly: Math.round(totalMonthly),
      totalInterestPaid: Math.round(totalInterestPaid),
      totalLoanCost: Math.round(totalLoanCost)
    };
  }, [homePrice, downPaymentPercent, interestRate, loanTermYears, annualTaxRate, annualInsuranceRate, monthlyHOA, loanAmount]);

  const handleSelectPropertyPreset = (propId: string) => {
    const prop = properties.find((p) => p.id === propId);
    if (prop) {
      setHomePrice(prop.price);
      setMonthlyHOA(prop.hoaMonthly);
      const taxRate = Number(((prop.annualTax / prop.price) * 100).toFixed(2));
      setAnnualTaxRate(taxRate);
    }
  };

  const piPct = Math.round((calculations.monthlyPrincipalAndInterest / calculations.totalMonthly) * 100) || 70;
  const taxPct = Math.round((calculations.monthlyTaxes / calculations.totalMonthly) * 100) || 20;
  const insPct = Math.round((calculations.monthlyInsurance / calculations.totalMonthly) * 100) || 5;
  const hoaPct = 100 - piPct - taxPct - insPct;

  return (
    <section id="calculator" className="py-16 lg:py-24 bg-[#F5F3EC] border-t border-[#E5E2D9]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <div className="text-xs uppercase tracking-[0.2em] font-semibold text-[#826E4B] mb-2">
            Wilowin Private Advisory
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#17181C]">
            Financing & Investment Capital Estimator
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#61636C]">
            Model comprehensive carrying scenarios for luxury acquisitions, tailored for private family offices and liquidity management.
          </p>
        </div>

        {/* Main Grid: Controls + Breakdown Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column (7 cols) */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E2DFD7] p-6 sm:p-8 space-y-6 shadow-xs">
            {/* Quick Property Preset Picker */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#EFECE6]">
              <span className="text-xs uppercase tracking-wider font-semibold text-[#17181C]">
                Select Wilowin Residence:
              </span>
              <select
                onChange={(e) => handleSelectPropertyPreset(e.target.value)}
                defaultValue={selectedProperty?.id || ''}
                className="text-xs font-medium bg-[#FAF9F5] border border-[#E2DFD7] rounded-lg px-3 py-2 text-[#17181C] focus:outline-hidden max-w-sm truncate"
              >
                <option value="">Custom Capital Model</option>
                {properties.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title} ({p.formattedPrice})
                  </option>
                ))}
              </select>
            </div>

            {/* Home Price Input & Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="mortgage-home-price" className="text-xs uppercase tracking-wider font-semibold text-[#73757D]">
                  Acquisition / Home Price
                </label>
                <div className="text-lg font-serif font-bold text-[#17181C] font-mono tabular-nums">
                  ${homePrice.toLocaleString()}
                </div>
              </div>
              <input
                id="mortgage-home-price"
                type="range"
                min="5000000"
                max="50000000"
                step="250000"
                value={homePrice}
                onChange={(e) => setHomePrice(Number(e.target.value))}
                className="w-full accent-[#17181C] cursor-pointer"
                aria-label="Home acquisition price"
              />
              <div className="flex justify-between text-[11px] text-[#8E9097] mt-1 font-mono">
                <span>$5M</span>
                <span>$25M</span>
                <span>$50M</span>
              </div>
            </div>

            {/* Down Payment ($ and %) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="down-payment-pct" className="text-xs uppercase tracking-wider font-semibold text-[#73757D] block mb-1">
                  Down Payment %
                </label>
                <div className="relative">
                  <input
                    id="down-payment-pct"
                    type="number"
                    min="10"
                    max="80"
                    step="5"
                    value={downPaymentPercent}
                    onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#FAF9F5] border border-[#E2DFD7] rounded-lg text-[#17181C] focus:outline-hidden"
                  />
                  <Percent className="w-3.5 h-3.5 text-[#8E9097] absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div>
                <label className="text-xs uppercase tracking-wider font-semibold text-[#73757D] block mb-1">
                  Down Payment Cash
                </label>
                <div className="px-3 py-2 text-sm font-mono tabular-nums bg-[#FAF9F5] border border-[#E2DFD7] rounded-lg text-[#17181C]">
                  ${downPaymentAmount.toLocaleString()}
                </div>
              </div>
            </div>

            {/* Interest Rate & Loan Term */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="mortgage-interest-rate" className="text-xs uppercase tracking-wider font-semibold text-[#73757D] block mb-1">
                  Interest Rate (APR)
                </label>
                <div className="relative">
                  <input
                    id="mortgage-interest-rate"
                    type="number"
                    min="2"
                    max="15"
                    step="0.05"
                    value={interestRate}
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#FAF9F5] border border-[#E2DFD7] rounded-lg text-[#17181C] focus:outline-hidden"
                  />
                  <Percent className="w-3.5 h-3.5 text-[#8E9097] absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div>
                <span className="text-xs uppercase tracking-wider font-semibold text-[#73757D] block mb-1">
                  Loan Duration
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setLoanTermYears(30)}
                    className={`py-2 text-xs font-semibold rounded-lg border transition-colors ${
                      loanTermYears === 30
                        ? 'bg-[#17181C] text-white border-[#17181C]'
                        : 'bg-[#FAF9F5] text-[#54565C] border-[#E2DFD7] hover:bg-white'
                    }`}
                  >
                    30 Years
                  </button>
                  <button
                    type="button"
                    onClick={() => setLoanTermYears(15)}
                    className={`py-2 text-xs font-semibold rounded-lg border transition-colors ${
                      loanTermYears === 15
                        ? 'bg-[#17181C] text-white border-[#17181C]'
                        : 'bg-[#FAF9F5] text-[#54565C] border-[#E2DFD7] hover:bg-white'
                    }`}
                  >
                    15 Years
                  </button>
                </div>
              </div>
            </div>

            {/* Property Tax Rate & Monthly HOA */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#EFECE6]">
              <div>
                <label htmlFor="mortgage-annual-tax-rate" className="text-xs uppercase tracking-wider font-semibold text-[#73757D] block mb-1">
                  Annual Property Tax Rate (%)
                </label>
                <input
                  id="mortgage-annual-tax-rate"
                  type="number"
                  min="0.2"
                  max="4"
                  step="0.05"
                  value={annualTaxRate}
                  onChange={(e) => setAnnualTaxRate(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#FAF9F5] border border-[#E2DFD7] rounded-lg text-[#17181C] focus:outline-hidden"
                />
              </div>

              <div>
                <label htmlFor="mortgage-monthly-hoa" className="text-xs uppercase tracking-wider font-semibold text-[#73757D] block mb-1">
                  Monthly HOA / Maintenance ($)
                </label>
                <input
                  id="mortgage-monthly-hoa"
                  type="number"
                  min="0"
                  max="15000"
                  step="100"
                  value={monthlyHOA}
                  onChange={(e) => setMonthlyHOA(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm font-mono tabular-nums bg-[#FAF9F5] border border-[#E2DFD7] rounded-lg text-[#17181C] focus:outline-hidden"
                />
              </div>
            </div>
          </div>

          {/* Breakdown Column (5 cols) */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E2DFD7] p-6 sm:p-8 space-y-6 shadow-xs">
            <div>
              <div className="text-xs uppercase tracking-wider font-semibold text-[#826E4B] mb-1">
                Estimated Commitment
              </div>
              <div className="text-4xl font-serif font-bold text-[#17181C] font-mono tabular-nums">
                ${calculations.totalMonthly.toLocaleString()}
                <span className="text-sm font-sans font-normal text-[#73757D] ml-1">/ month</span>
              </div>
              <div className="text-xs text-[#73757D] mt-1 font-mono">
                Financing Principal: ${loanAmount.toLocaleString()}
              </div>
            </div>

            {/* Visual Breakdown Bar */}
            <div className="space-y-2">
              <div className="h-3 rounded-full overflow-hidden flex bg-[#EAE7DF]">
                <div style={{ width: `${piPct}%` }} className="bg-[#17181C]" title={`Principal & Interest: ${piPct}%`} />
                <div style={{ width: `${taxPct}%` }} className="bg-[#826E4B]" title={`Property Taxes: ${taxPct}%`} />
                <div style={{ width: `${insPct}%` }} className="bg-[#A7A9B0]" title={`Home Insurance: ${insPct}%`} />
                <div style={{ width: `${Math.max(0, hoaPct)}%` }} className="bg-[#D8D5CC]" title={`HOA Fees: ${hoaPct}%`} />
              </div>
            </div>

            {/* Detailed Itemized Rows */}
            <div className="space-y-3 pt-2 text-xs font-mono tabular-nums">
              <div className="flex items-center justify-between pb-2 border-b border-[#EFECE6]">
                <div className="flex items-center gap-2 font-sans text-[#484A52]">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#17181C]" />
                  <span>Principal & Interest</span>
                </div>
                <span className="font-semibold text-[#17181C]">
                  ${calculations.monthlyPrincipalAndInterest.toLocaleString()}
                </span>
              </div>

              <div className="flex items-center justify-between pb-2 border-b border-[#EFECE6]">
                <div className="flex items-center gap-2 font-sans text-[#484A52]">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#826E4B]" />
                  <span>Property Taxes ({annualTaxRate}%)</span>
                </div>
                <span className="font-semibold text-[#17181C]">
                  ${calculations.monthlyTaxes.toLocaleString()}
                </span>
              </div>

              <div className="flex items-center justify-between pb-2 border-b border-[#EFECE6]">
                <div className="flex items-center gap-2 font-sans text-[#484A52]">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#A7A9B0]" />
                  <span>Homeowners Hazard Insurance</span>
                </div>
                <span className="font-semibold text-[#17181C]">
                  ${calculations.monthlyInsurance.toLocaleString()}
                </span>
              </div>

              <div className="flex items-center justify-between pb-2 border-b border-[#EFECE6]">
                <div className="flex items-center gap-2 font-sans text-[#484A52]">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#D8D5CC]" />
                  <span>Monthly HOA & Grounds Maintenance</span>
                </div>
                <span className="font-semibold text-[#17181C]">
                  ${calculations.monthlyHOA.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Lifetime Interest summary */}
            <div className="bg-[#FAF9F5] border border-[#E5E2D9] rounded-xl p-4 text-xs font-mono tabular-nums text-[#61636C]">
              <div className="flex justify-between mb-1">
                <span className="font-sans">Total Interest ({loanTermYears} yrs):</span>
                <span className="text-[#17181C] font-semibold">${calculations.totalInterestPaid.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-sans">Total Payments:</span>
                <span className="text-[#17181C] font-semibold">${calculations.totalLoanCost.toLocaleString()}</span>
              </div>
            </div>

            {/* Consultation Action */}
            <div className="pt-2">
              <a
                href="#about"
                className="w-full py-3 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wider text-white bg-[#17181C] rounded-lg hover:bg-[#2C2E35] transition-colors"
              >
                Connect with Private Wealth Partner
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
