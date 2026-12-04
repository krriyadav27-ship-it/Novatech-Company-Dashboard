import React from 'react';
import { 
  Download, 
  ArrowUpRight
} from 'lucide-react';
import { useApp } from '../../../context/AppContext';
import { SALES_PERIODS } from '../../../data/novatechData';

export const ReportsView: React.FC = () => {
  const { salesPeriod } = useApp();
  const data = SALES_PERIODS[salesPeriod] || SALES_PERIODS['Last 6 Months'];

  const handleExportCSV = () => {
    const headers = 'Month,Sales (Lakhs),Target (Lakhs),Growth,Orders\n';
    const rows = data.map((d) => `${d.month},${d.salesLakhs},${d.targetLakhs},${d.growth},${d.orders}`).join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'NovaTech_Financial_Report.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#1B1D36] tracking-tight">
            Revenue & Financial Analytics
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Detailed performance breakdown and fiscal projections
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#5046E5] hover:bg-[#4338CA] text-white text-xs font-semibold shadow-md shadow-indigo-600/30 transition-all cursor-pointer self-start sm:self-auto"
        >
          <Download className="w-4 h-4" />
          <span>Export CSV Report</span>
        </button>
      </div>

      {/* Highlights Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
          <span className="text-xs text-gray-500 font-medium">Total YTD Revenue</span>
          <div className="text-2xl font-extrabold text-gray-900 mt-1">₹24.5L</div>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 mt-2">
            <ArrowUpRight className="w-3.5 h-3.5" /> +8% vs last month
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
          <span className="text-xs text-gray-500 font-medium">Monthly Run Rate</span>
          <div className="text-2xl font-extrabold text-gray-900 mt-1">₹18.9L</div>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 mt-2">
            <ArrowUpRight className="w-3.5 h-3.5" /> +30% monthly peak
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
          <span className="text-xs text-gray-500 font-medium">Active Subscriptions</span>
          <div className="text-2xl font-extrabold text-gray-900 mt-1">1,017</div>
          <span className="text-[11px] text-gray-500 mt-2 block">Enterprise contracts</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
          <span className="text-xs text-gray-500 font-medium">Operating Margin</span>
          <div className="text-2xl font-extrabold text-emerald-600 mt-1">34.8%</div>
          <span className="text-[11px] text-gray-500 mt-2 block">Above target (+4.2%)</span>
        </div>
      </div>

      {/* Monthly Breakdown Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-bold text-gray-900 text-sm">Monthly Revenue Breakdown</h3>
          <span className="text-xs text-gray-400">Values in INR (Lakhs)</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-gray-50/70 text-gray-400 font-semibold uppercase text-[10px] tracking-wider border-b border-gray-100">
              <tr>
                <th className="px-5 py-3">Month</th>
                <th className="px-5 py-3">Actual Revenue</th>
                <th className="px-5 py-3">Target</th>
                <th className="px-5 py-3">Growth</th>
                <th className="px-5 py-3">Transactions</th>
                <th className="px-5 py-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data.map((d) => (
                <tr key={d.month} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-5 py-3.5 font-bold text-gray-800">{d.month}</td>
                  <td className="px-5 py-3.5 font-bold text-indigo-600">₹{d.salesLakhs}L</td>
                  <td className="px-5 py-3.5 text-gray-500">₹{d.targetLakhs}L</td>
                  <td className="px-5 py-3.5 font-semibold text-emerald-600">{d.growth}</td>
                  <td className="px-5 py-3.5 text-gray-600">{d.orders} orders</td>
                  <td className="px-5 py-3.5 text-right">
                    <span className="bg-emerald-50 text-emerald-700 font-semibold px-2.5 py-0.5 rounded-full text-[10px]">
                      Exceeded
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
