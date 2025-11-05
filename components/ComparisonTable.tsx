
import React from 'react';
import { COMPARISON_DATA } from '../constants';

const ComparisonTable: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-slate-200">
      <div className="hidden md:grid md:grid-cols-3 font-bold text-slate-800 bg-slate-100">
        <div className="p-4 border-b border-r border-slate-200">구분</div>
        <div className="p-4 border-b border-r border-slate-200">조선 시대 (붕당)</div>
        <div className="p-4 border-b border-slate-200">현대 (정당)</div>
      </div>

      <div>
        {COMPARISON_DATA.map((item, index) => (
          <div key={index} className="md:grid md:grid-cols-3 group">
            {/* Mobile View */}
            <div className="p-4 border-b border-slate-200 md:hidden bg-slate-50 group-odd:bg-white">
              <h3 className="font-bold text-lg text-blue-600">{item.feature}</h3>
            </div>
            <div className="p-4 border-b border-slate-200 md:hidden group-odd:bg-white">
              <p className="font-semibold text-slate-500 mb-1">조선 시대 (붕당)</p>
              <p className="text-slate-700">{item.joseon}</p>
            </div>
            <div className="p-4 border-b border-slate-200 md:hidden group-odd:bg-white">
              <p className="font-semibold text-slate-500 mb-1">현대 (정당)</p>
              <p className="text-slate-700">{item.modern}</p>
            </div>
            
            {/* Desktop View */}
            <div className="hidden md:flex items-center p-4 font-bold bg-slate-50 text-slate-700 border-r border-slate-200 group-odd:bg-white">
              {item.feature}
            </div>
            <div className="hidden md:flex items-center p-4 text-slate-700 border-r border-slate-200 group-odd:bg-white">
              {item.joseon}
            </div>
            <div className="hidden md:flex items-center p-4 text-slate-700 group-odd:bg-white">
              {item.modern}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ComparisonTable;
