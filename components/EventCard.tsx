import React from 'react';
import { EventData } from '../types';
import * as LucideIcons from 'lucide-react';

interface EventCardProps {
  event: EventData;
  onClick: (event: EventData) => void;
  onRegister: (event: EventData) => void;
}

const EventCard: React.FC<EventCardProps> = ({ event, onClick, onRegister }) => {
  // Dynamically get the icon component
  const IconComponent = (LucideIcons as any)[event.iconName] || LucideIcons.HelpCircle;

  return (
    <div className="group relative bg-slate-800/50 rounded-xl overflow-hidden border border-white/5 hover:border-tech-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] flex flex-col h-full">
      {/* Image Banner */}
      <div className="h-48 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent z-10 opacity-90" />
        <img 
          src={event.imageUrl} 
          alt={event.title} 
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 filter grayscale group-hover:grayscale-0"
        />
        <div className="absolute top-4 right-4 z-20 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
          <span className={`text-xs font-bold uppercase tracking-wider ${event.type === 'Team' ? 'text-tech-secondary' : 'text-tech-primary'}`}>
            {event.type}
          </span>
        </div>
        <div className="absolute top-4 left-4 z-20">
            <div className="p-2 bg-slate-900/80 rounded-lg border border-white/10 text-white group-hover:text-tech-primary transition-colors">
                <IconComponent size={24} />
            </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-grow flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-2">
             <h3 className="text-xl font-tech font-bold text-white group-hover:text-tech-primary transition-colors">
              {event.title}
            </h3>
            <span className="text-lg font-bold text-white">₹{event.price}</span>
          </div>
         
          <p className="text-gray-400 text-sm mb-4 line-clamp-2">
            {event.description}
          </p>

          {event.participants && (
            <div className="flex items-center gap-2 text-xs text-gray-500 mb-4">
              <LucideIcons.Users size={14} />
              <span>{event.participants}</span>
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-4">
          <button 
            onClick={() => onClick(event)}
            className="flex-1 py-2 px-4 rounded-lg bg-white/5 hover:bg-white/10 text-sm font-semibold text-white transition-colors border border-white/10"
          >
            Details
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); onRegister(event); }}
            className="flex-1 py-2 px-4 rounded-lg bg-tech-primary hover:bg-cyan-600 text-sm font-bold text-slate-900 transition-colors shadow-lg shadow-cyan-500/20"
          >
            Register
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;