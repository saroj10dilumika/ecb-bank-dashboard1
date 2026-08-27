'use client';

import { useState } from 'react';
import { isLastDayOfMonth } from '@/lib/utils';

export default function AddDataForm() {
  const [date, setDate] = useState('');
  const [isCRIActive, setIsCRIActive] = useState(false);
  const [formData, setFormData] = useState({
    branch: 'TISSAMAHARAMA',
    slip: 0,
    cri: 0,
    deposit: 0,
    withdrawal: 0,
  });

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedDate = e.target.value;
    setDate(selectedDate);
    setIsCRIActive(isLastDayOfMonth(selectedDate));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/entries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...formData, date, cri: isCRIActive ? formData.cri : 0 }),
    });
    alert('Daily Entry Added Successfully!');
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 bg-slate-900 text-white rounded-xl space-y-4 border border-slate-800">
      <h2 className="text-xl font-bold text-sky-400">➕ Daily Entry Form</h2>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm mb-1">Date</label>
          <input type="date" value={date} onChange={handleDateChange} className="w-full p-2 bg-slate-800 rounded border border-slate-700 text-white" required />
        </div>
        <div>
          <label className="block text-sm mb-1">Branch</label>
          <select 
            onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
            className="w-full p-2 bg-slate-800 rounded border border-slate-700 text-white"
          >
            <option value="TISSAMAHARAMA">Tissamaharama</option>
            <option value="DEBARWEWA">Debarwewa</option>
            <option value="HAMBANTOTA">Hambantota</option>
            <option value="AMBALANTOTA">Ambalantota</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm mb-1">SLIP</label>
          <input type="number" onChange={(e) => setFormData({ ...formData, slip: +e.target.value })} className="w-full p-2 bg-slate-800 rounded border border-slate-700" />
        </div>
        
        <div>
          <label className="block text-sm mb-1">CRI {!isCRIActive && <span className="text-red-400 text-xs block">(Month-End Only)</span>}</label>
          <input 
            type="number" 
            disabled={!isCRIActive} 
            value={isCRIActive ? formData.cri : 0}
            onChange={(e) => setFormData({ ...formData, cri: +e.target.value })} 
            className={`w-full p-2 rounded border ${isCRIActive ? 'bg-slate-800 border-sky-500' : 'bg-slate-700 border-slate-600 opacity-50 cursor-not-allowed'}`} 
          />
        </div>
      </div>

      <button type="submit" className="w-full py-2 bg-sky-500 hover:bg-sky-600 rounded font-bold transition">Submit Entry</button>
    </form>
  );
}
