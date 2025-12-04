import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EventCard from './components/EventCard';
import EventModal from './components/EventModal';
import RegistrationModal from './components/RegistrationModal';
import Footer from './components/Footer';
import { EVENTS } from './constants';
import { EventData, EventType } from './types';
import { Filter, Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [filter, setFilter] = useState<'All' | EventType>('All');
  const [selectedEvent, setSelectedEvent] = useState<EventData | null>(null);
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [registerModalOpen, setRegisterModalOpen] = useState(false);

  const filteredEvents = filter === 'All' 
    ? EVENTS 
    : EVENTS.filter(event => event.type === filter);

  const handleOpenDetails = (event: EventData) => {
    setSelectedEvent(event);
    setDetailsModalOpen(true);
  };

  const handleOpenRegister = (event: EventData) => {
    setSelectedEvent(event);
    setRegisterModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white selection:bg-tech-primary selection:text-black">
      <Navbar />
      <Hero />

      {/* Events Section */}
      <section id="events" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-tech font-bold text-white mb-4">
                EVENT <span className="text-tech-primary">LINEUP</span>
              </h2>
              <p className="text-gray-400 max-w-xl">
                Choose your battlefield. From coding challenges to creative pursuits, we have something for every tech enthusiast.
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex p-1 bg-slate-900/80 border border-white/10 rounded-lg backdrop-blur-sm">
              {['All', 'Individual', 'Team'].map((type) => (
                <button
                  key={type}
                  onClick={() => setFilter(type as any)}
                  className={`px-6 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                    filter === type 
                      ? 'bg-tech-primary text-black shadow-lg' 
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((event) => (
              <EventCard 
                key={event.id} 
                event={event} 
                onClick={handleOpenDetails}
                onRegister={handleOpenRegister}
              />
            ))}
          </div>

          {filteredEvents.length === 0 && (
             <div className="text-center py-20">
               <Filter className="mx-auto h-12 w-12 text-gray-600 mb-4" />
               <p className="text-gray-500">No events found in this category.</p>
             </div>
          )}

        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-tech-primary/5 to-transparent pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-tech font-bold mb-6">WHY PARTICIPATE?</h2>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-tech-secondary/20 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="text-tech-secondary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Showcase Talent</h3>
                    <p className="text-gray-400">Put your skills to the test against the best minds from across the region.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-tech-primary/20 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="text-tech-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Win Big</h3>
                    <p className="text-gray-400">Cash prizes, certificates, and exclusive goodies await the winners.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-tech-accent/20 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="text-tech-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Network</h3>
                    <p className="text-gray-400">Connect with industry experts, mentors, and fellow tech enthusiasts.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-tech-primary to-tech-secondary rounded-2xl opacity-20 blur-xl"></div>
              <img 
                src="https://images.unsplash.com/photo-1504384308090-c54be3855833?auto=format&fit=crop&q=80&w=800" 
                alt="Tech Fest Crowd" 
                className="relative rounded-2xl border border-white/10 shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* Modals */}
      <EventModal 
        isOpen={detailsModalOpen} 
        onClose={() => setDetailsModalOpen(false)} 
        event={selectedEvent}
        onRegister={(e) => {
          setDetailsModalOpen(false);
          handleOpenRegister(e);
        }}
      />
      
      <RegistrationModal 
        isOpen={registerModalOpen} 
        onClose={() => setRegisterModalOpen(false)} 
        event={selectedEvent} 
      />
      
    </div>
  );
};

export default App;