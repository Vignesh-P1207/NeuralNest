import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function HistoryLog({ refreshTrigger }) {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axios.get('http://localhost:3001/api/history');
        setHistory(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchHistory();
  }, [refreshTrigger]);

  return (
    <div className="z-10 w-full px-4 mt-6 pb-6">
      <h2 className="font-cinzel text-gold text-[13px] tracking-[2px] mb-4 text-center">LOG</h2>
      <div className="flex flex-col gap-4">
        {history.map((entry) => (
          <div key={entry.id} className="bg-[#0A0710] border border-[#3A2E5C] rounded-xl p-4">
            <div className="flex justify-between items-start mb-2">
              <div className="flex gap-2 items-center">
                <span className="font-space text-xs text-[#6B5FB0]">{entry.timestamp}</span>
                {entry.source && (
                  <span className={`font-space text-[8px] px-1.5 py-0.5 rounded border uppercase tracking-widest
                    ${entry.source === 'face' ? 'border-[#E94BD4] text-[#E94BD4]' : 'border-[#2EE6D6] text-[#2EE6D6]'}
                  `}>
                    {entry.source}
                  </span>
                )}
              </div>
              <span className={`font-space text-[10px] px-2 py-1 rounded-full uppercase tracking-wider
                ${entry.emotion === 'Anxiety' ? 'bg-[#E94BD4]/20 text-[#E94BD4]' : ''}
                ${entry.emotion === 'Calm' ? 'bg-[#6B5FB0]/20 text-[#6B5FB0]' : ''}
                ${entry.emotion === 'Focus' ? 'bg-[#2EE6D6]/20 text-[#2EE6D6]' : ''}
                ${entry.emotion === 'Stress' ? 'bg-[#E94BD4]/20 text-[#E94BD4]' : ''}
                ${!['Anxiety', 'Calm', 'Focus', 'Stress'].includes(entry.emotion) ? 'bg-[#3A2E5C] text-[#6B5FB0]' : ''}
              `}>
                {entry.emotion}
              </span>
            </div>
            <p className="font-cormorant italic text-[#F0EBFF] text-[16px] m-0">"{entry.text}"</p>
            {entry.triggers && entry.triggers.length > 0 && (
              <div className="flex gap-2 mt-3 flex-wrap">
                {entry.triggers.map((trigger, i) => (
                  <span key={i} className="font-space text-[9px] text-[#C9A24D] uppercase tracking-wider border border-[#C9A24D]/30 px-2 py-0.5 rounded">
                    {trigger}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
