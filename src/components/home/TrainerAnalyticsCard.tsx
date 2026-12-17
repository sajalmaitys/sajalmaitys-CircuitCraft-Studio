'use client';

import React, { useState } from 'react';

interface TraineeScore {
  id: string;
  name: string;
  score: number;
  time: string;
  missedSteps?: string;
  status: 'passed' | 'warning' | 'distinction';
}

const TRAINEES: TraineeScore[] = [
  { id: 'T01', name: 'Rohan Sharma', score: 78, time: '03:12', status: 'passed' },
  { id: 'T02', name: 'Pooja Patil', score: 88, time: '02:45', status: 'passed' },
  { id: 'T03', name: 'Amit Deshmukh', score: 72, time: '03:30', missedSteps: 'Delay in isolation', status: 'passed' },
  { id: 'T04', name: 'Sneha More', score: 92, time: '02:15', status: 'distinction' },
  { id: 'T05', name: 'Kiran Jadhav', score: 66, time: '03:44', missedSteps: 'Skipped test dead', status: 'warning' },
  { id: 'T06', name: 'Ganesh Gaikwad', score: 90, time: '02:22', status: 'distinction' },
  { id: 'T07', name: 'Rahul Shinde', score: 86, time: '02:41', status: 'passed' },
  { id: 'T08', name: 'Ananya Varma', score: 96, time: '01:58', status: 'distinction' },
  { id: 'T09', name: 'Vikas Kadam', score: 74, time: '03:20', status: 'passed' },
  { id: 'T10', name: 'Sunita Chavan', score: 88, time: '02:30', status: 'passed' },
  { id: 'T11', name: 'Nikhil Pawar', score: 82, time: '02:50', status: 'passed' },
  { id: 'T12', name: 'Praveen Joshi', score: 94, time: '02:08', status: 'distinction' },
];

export const TrainerAnalyticsCard: React.FC = () => {
  const [selectedTrainee, setSelectedTrainee] = useState<TraineeScore>(TRAINEES[4]); // T05 highlighted as in Image 1

  return (
    <div className="bg-white border border-[#E4E4E7] rounded-3xl p-6 shadow-xl flex flex-col justify-between">
      {/* Card Header */}
      <div>
        <div className="flex items-center justify-between text-[11px] font-mono text-neutral-500 uppercase tracking-wider mb-1">
          <span>TRAINER VIEW • ITI NASHIK - BATCH 14</span>
          <span className="font-bold text-neutral-800">IS 732 / IEC 60364</span>
        </div>

        <div className="flex items-baseline justify-between mb-6">
          <h3 className="text-xl sm:text-2xl font-display font-extrabold text-[#111214] tracking-tight">
            Drill 14 scores, by trainee
          </h3>
          <div className="text-right">
            <span className="text-3xl sm:text-4xl font-display font-extrabold text-[#111214] tracking-tight">
              81
            </span>
            <div className="text-[10px] font-mono text-neutral-500 uppercase -mt-1">
              batch average
            </div>
          </div>
        </div>
      </div>

      {/* Bar Chart Container */}
      <div className="py-4">
        <div className="h-44 sm:h-48 flex items-end justify-between gap-1.5 sm:gap-2 px-1 border-b border-neutral-200 pb-2">
          {TRAINEES.map((t) => {
            const isT05 = t.id === 'T05';
            const isSelected = selectedTrainee.id === t.id;
            const barHeightPercent = Math.max(20, (t.score / 100) * 100);

            return (
              <div
                key={t.id}
                onClick={() => setSelectedTrainee(t)}
                className="flex-1 flex flex-col items-center cursor-pointer group relative"
              >
                {/* Score Pill Tooltip on T05 or Selected */}
                {(isT05 || isSelected) && (
                  <div
                    className={`absolute -top-7 text-[10px] font-mono font-extrabold px-1.5 py-0.5 rounded shadow-sm z-20 whitespace-nowrap ${
                      isT05
                        ? 'bg-[#111214] text-white'
                        : 'bg-neutral-800 text-white'
                    }`}
                  >
                    {t.score}
                  </div>
                )}

                {/* Bar */}
                <div
                  style={{ height: `${barHeightPercent}%` }}
                  className={`w-full rounded-xs transition-all duration-300 ${
                    isT05
                      ? 'bg-[#F2471C] group-hover:brightness-110 shadow-sm'
                      : isSelected
                      ? 'bg-[#111214]'
                      : t.status === 'distinction'
                      ? 'bg-neutral-900 group-hover:bg-neutral-700'
                      : 'bg-neutral-300 group-hover:bg-neutral-400'
                  }`}
                />

                {/* Trainee ID Label */}
                <span
                  className={`text-[9px] sm:text-[10px] font-mono mt-2 transition-colors ${
                    isT05
                      ? 'font-extrabold text-[#F2471C]'
                      : isSelected
                      ? 'font-bold text-[#111214]'
                      : 'text-neutral-500'
                  }`}
                >
                  {t.id}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Trainee Inspector & Missed Step Insight Note */}
      <div className="pt-3 border-t border-neutral-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#F2471C]" />
          <span className="text-neutral-700 font-medium">
            Most missed step:{' '}
            <strong className="text-neutral-900 font-bold">Test dead</strong>, skipped by 4 of 12
          </span>
        </div>

        {selectedTrainee && (
          <div className="text-[11px] font-mono text-neutral-500 bg-neutral-100 px-2.5 py-1 rounded-full self-start sm:self-auto">
            {selectedTrainee.id}: {selectedTrainee.name} • {selectedTrainee.score}/100 ({selectedTrainee.time})
          </div>
        )}
      </div>
    </div>
  );
};

