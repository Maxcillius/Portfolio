'use client';

import { Trophy, Languages } from 'lucide-react';

export default function ExtracurricularActivities() {
  const activities = [
    {
      title: 'Volunteer',
      icon: Trophy,
      points: [
        'Structural Design: Constructed a detailed ISS model with a 5-member team, applying structural principles to drive event engagement.',
      ],
    },
    {
      title: 'Japanese',
      icon: Languages,
      points: [
        'N4 level of reading and writing proficiency in japanese',
      ],
    },
  ];

  return (
    <div className="max-w-6xl mx-auto mt-24">
      <h2 className="text-4xl font-bold text-white mb-12">
        Extracurricular Activities
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {activities.map((activity, index) => {
          const Icon = activity.icon;

          return (
            <div
              key={index}
              className="bg-gray-800/60 border border-gray-700 rounded-xl p-6 shadow-lg hover:border-orange-500 transition-all duration-300"
            >
              {/* Header */}
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 rounded-lg bg-orange-600/10 text-orange-500">
                  <Icon size={28} />
                </div>
                <h3 className="text-2xl font-semibold text-white">
                  {activity.title}
                </h3>
              </div>

              {/* Points */}
              <ul className="list-disc list-inside space-y-2 text-gray-400">
                {activity.points.map((point, pIndex) => (
                  <li key={pIndex}>{point}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
