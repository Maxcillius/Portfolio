'use client';

import Image from 'next/image';

import technocracy from '../../public/avartan.png';

export default function CollegeClubs() {
  const clubs = [
    {
      title: 'Technocracy | Technical Coordinator',
      description:
        'Led a backend team of 5 developers and managed repository workflows to ensure zero merge conflicts.',
      logo: technocracy,
    },
    {
      title: 'Technocracy | Technical executive',
      description:
        'Deployed a real-time PostgreSQL platform to track 20+ events for 500+ participants.',
      logo: technocracy,
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-white mb-12">
        College Clubs & Activities
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {clubs.map((club, index) => (
          <div
            key={index}
            className="bg-gray-800/60 border border-gray-700 rounded-xl p-6 shadow-lg hover:border-orange-500 transition-all duration-300"
          >
            {/* Header: Logo + Title */}
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 relative">
                <Image
                  src={club.logo}
                  alt={club.title}
                  fill
                  className="object-contain rounded-md"
                />
              </div>
              <h3 className="text-2xl font-semibold text-white">
                {club.title}
              </h3>
            </div>

            {/* Description */}
            <p className="text-gray-400 leading-relaxed">
              {club.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
