import React from 'react';
import { PROFESSIONALS } from '../constants';
import { MapPin, Star, Briefcase, Building } from 'lucide-react';

const ProfessionalsPage: React.FC = () => {
  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white">Our Beauty Experts</h1>
          <p className="mt-4 text-xl text-gray-500 dark:text-gray-400">
            Highly trained professionals ready to serve you at your doorstep.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {PROFESSIONALS.map((pro) => (
            <div key={pro.id} className="flex flex-col rounded-2xl shadow-lg overflow-hidden bg-gray-50 dark:bg-gray-800 transition-transform hover:-translate-y-2">
              <div className="flex-shrink-0 h-48 w-full relative">
                <img className="h-full w-full object-cover" src={pro.image} alt={pro.name} />
                <div className="absolute top-4 right-4 bg-white/90 dark:bg-black/70 backdrop-blur px-3 py-1 rounded-full text-sm font-bold flex items-center shadow-sm">
                  <Star className="w-4 h-4 text-yellow-400 mr-1 fill-current" />
                  <span className="text-gray-900 dark:text-white">{pro.rating}</span>
                </div>
              </div>
              <div className="flex-1 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{pro.name}</h3>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${pro.isAvailable ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'}`}>
                      {pro.isAvailable ? 'Available' : 'Busy'}
                    </span>
                  </div>
                  
                  <div className="flex items-center mt-2 text-gray-700 dark:text-gray-200 font-medium">
                     <Building className="h-4 w-4 mr-2 text-pink-500" />
                     {pro.city}
                  </div>

                  <div className="flex items-start mt-4 text-gray-600 dark:text-gray-300">
                    <MapPin className="h-5 w-5 mr-2 text-pink-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Areas Covered:</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{pro.areas.join(', ')}</p>
                    </div>
                  </div>

                  <div className="flex items-center mt-4 text-gray-600 dark:text-gray-300">
                    <Briefcase className="h-5 w-5 mr-2 text-pink-500 flex-shrink-0" />
                    <span className="text-sm">{pro.jobsCompleted}+ Jobs Completed</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfessionalsPage;