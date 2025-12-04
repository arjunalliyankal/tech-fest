import React from 'react';
import { X, CheckCircle2, Trophy, Clock } from 'lucide-react';
import { EventData, ModalProps } from '../types';

interface EventModalProps extends ModalProps {
  event: EventData | null;
  onRegister: (event: EventData) => void;
}

const EventModal: React.FC<EventModalProps> = ({ isOpen, onClose, event, onRegister }) => {
  if (!isOpen || !event) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative w-full max-w-2xl bg-slate-900 rounded-2xl border border-white/10 shadow-2xl overflow-hidden animate-float">
        
        {/* Header Image */}
        <div className="h-48 relative">
            <img src={event.imageUrl} alt={event.title} className="w-full h-full object-cover opacity-50" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
            <button 
                onClick={onClose}
                className="absolute top-4 right-4 p-2 bg-black/40 hover:bg-white/20 rounded-full text-white transition-colors"
            >
                <X size={24} />
            </button>
            <div className="absolute bottom-6 left-6">
                <h2 className="text-3xl font-tech font-bold text-white mb-2">{event.title}</h2>
                <div className="flex gap-3">
                    <span className="px-3 py-1 bg-tech-primary/20 border border-tech-primary/30 text-tech-primary text-xs font-bold rounded-full uppercase">
                        {event.type}
                    </span>
                    <span className="px-3 py-1 bg-tech-secondary/20 border border-tech-secondary/30 text-tech-secondary text-xs font-bold rounded-full uppercase">
                        ₹{event.price} Entry Fee
                    </span>
                </div>
            </div>
        </div>

        <div className="p-6 md:p-8 max-h-[60vh] overflow-y-auto">
            <div className="space-y-6">
                
                {/* Description */}
                <div>
                    <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                        <Trophy className="text-yellow-500" size={20} />
                        Overview
                    </h3>
                    <p className="text-gray-300 leading-relaxed">
                        {event.description}
                    </p>
                </div>

                {/* Rules */}
                <div>
                    <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                        <CheckCircle2 className="text-green-500" size={20} />
                        Rules & Regulations
                    </h3>
                    <ul className="space-y-3">
                        {event.rules.map((rule, idx) => (
                            <li key={idx} className="flex gap-3 text-gray-400 text-sm">
                                <span className="w-1.5 h-1.5 rounded-full bg-tech-primary mt-2 flex-shrink-0" />
                                {rule}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Additional Info (Mock) */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-slate-800 rounded-lg">
                            <Clock size={20} className="text-blue-400" />
                        </div>
                        <div>
                            <p className="text-xs text-gray-500">Duration</p>
                            <p className="text-sm font-semibold text-white">1 - 2 Hours</p>
                        </div>
                    </div>
                     <div className="flex items-center gap-3">
                        <div className="p-2 bg-slate-800 rounded-lg">
                            <Trophy size={20} className="text-purple-400" />
                        </div>
                        <div>
                            <p className="text-xs text-gray-500">Prize Pool</p>
                            <p className="text-sm font-semibold text-white">Exciting Goodies</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>

        {/* Footer Action */}
        <div className="p-6 border-t border-white/10 bg-slate-900/50 flex justify-end gap-3">
            <button 
                onClick={onClose}
                className="px-6 py-2.5 rounded-lg border border-white/10 text-white font-medium hover:bg-white/5 transition-colors"
            >
                Close
            </button>
            <button 
                onClick={() => {
                    onClose();
                    onRegister(event);
                }}
                className="px-8 py-2.5 rounded-lg bg-tech-primary hover:bg-cyan-500 text-slate-900 font-bold shadow-lg shadow-cyan-500/20 transition-all transform hover:scale-105"
            >
                Register Now
            </button>
        </div>

      </div>
    </div>
  );
};

export default EventModal;