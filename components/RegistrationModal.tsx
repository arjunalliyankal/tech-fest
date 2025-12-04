import React, { useState } from 'react';
import { X, User, Mail, Phone, Users } from 'lucide-react';
import { EventData, ModalProps } from '../types';

interface RegistrationModalProps extends ModalProps {
  event: EventData | null;
}

const RegistrationModal: React.FC<RegistrationModalProps> = ({ isOpen, onClose, event }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    teamMembers: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen || !event) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      alert(`Successfully registered for ${event.title}! See you there.`);
      setIsSubmitting(false);
      setFormData({ name: '', email: '', phone: '', teamMembers: '' });
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative w-full max-w-md bg-slate-900 rounded-2xl border border-white/10 shadow-2xl p-6 md:p-8">
        <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white transition-colors"
        >
            <X size={24} />
        </button>

        <div className="mb-6">
            <h2 className="text-2xl font-tech font-bold text-white mb-1">Register Event</h2>
            <p className="text-tech-primary font-medium">{event.title} — ₹{event.price}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">Full Name</label>
                <div className="relative">
                    <User className="absolute left-3 top-3 text-gray-500" size={18} />
                    <input 
                        type="text"
                        name="name"
                        required
                        className="w-full bg-slate-800 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white focus:outline-none focus:border-tech-primary focus:ring-1 focus:ring-tech-primary transition-all"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                    />
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">Email Address</label>
                <div className="relative">
                    <Mail className="absolute left-3 top-3 text-gray-500" size={18} />
                    <input 
                        type="email"
                        name="email"
                        required
                        className="w-full bg-slate-800 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white focus:outline-none focus:border-tech-primary focus:ring-1 focus:ring-tech-primary transition-all"
                        placeholder="john@college.edu"
                        value={formData.email}
                        onChange={handleChange}
                    />
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-300">Phone Number</label>
                <div className="relative">
                    <Phone className="absolute left-3 top-3 text-gray-500" size={18} />
                    <input 
                        type="tel"
                        name="phone"
                        required
                        className="w-full bg-slate-800 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white focus:outline-none focus:border-tech-primary focus:ring-1 focus:ring-tech-primary transition-all"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={handleChange}
                    />
                </div>
            </div>

            {event.type === 'Team' && (
                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300">Team Members Names</label>
                    <div className="relative">
                        <Users className="absolute left-3 top-3 text-gray-500" size={18} />
                        <input 
                            type="text"
                            name="teamMembers"
                            required
                            className="w-full bg-slate-800 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white focus:outline-none focus:border-tech-primary focus:ring-1 focus:ring-tech-primary transition-all"
                            placeholder="Name 1, Name 2, Name 3"
                            value={formData.teamMembers}
                            onChange={handleChange}
                        />
                    </div>
                    <p className="text-xs text-gray-500">*Separate names with commas</p>
                </div>
            )}

            <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-6 py-3 bg-gradient-to-r from-tech-primary to-tech-secondary text-white font-bold rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
                {isSubmitting ? 'Processing...' : 'Confirm Registration'}
            </button>
        </form>

      </div>
    </div>
  );
};

export default RegistrationModal;