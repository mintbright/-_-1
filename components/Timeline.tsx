
import React from 'react';
import { TIMELINE_DATA } from '../constants';
import { TimelineEvent } from '../types';

const Timeline: React.FC = () => {
  return (
    <div className="relative">
      <div className="absolute left-1/2 -translate-x-1/2 h-full w-0.5 bg-slate-300 hidden md:block" aria-hidden="true"></div>
      <div className="absolute left-4 top-0 h-full w-0.5 bg-slate-300 md:hidden" aria-hidden="true"></div>
      
      {TIMELINE_DATA.map((item: TimelineEvent, index: number) => (
        <div key={index} className="relative mb-12">
          {/* Timeline Item Circle */}
          <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 bg-white border-4 border-blue-500 rounded-full top-1/2 hidden md:block"></div>
          <div className="absolute left-4 -translate-x-1/2 w-5 h-5 bg-white border-4 border-blue-500 rounded-full top-1 md:hidden"></div>

          <div className="md:grid md:grid-cols-2 md:gap-x-12">
            {/* Year part */}
            <div className={`flex items-center ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start md:col-start-2'}`}>
              <div className={`md:text-right ${index % 2 === 0 ? '' : 'md:text-left'} pl-10 md:pl-0`}>
                <p className="font-bold text-lg text-blue-600">{item.year}</p>
              </div>
            </div>

            {/* Content part */}
            <div className={`md:mt-0 ${index % 2 === 0 ? '' : 'md:col-start-1 md:row-start-1'}`}>
              <div className="relative pl-10 md:pl-0">
                <div className="bg-white p-6 rounded-lg shadow-lg border border-slate-200 ml-4 md:ml-0">
                  <h3 className="text-xl font-semibold text-slate-800 mb-2">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Timeline;
