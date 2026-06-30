import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Container, Section, Card, Badge, Button } from '../components/Primitives';
import { useDatabase } from '../context/DatabaseContext';
import { CivicEvent } from '../types';
import { Calendar, MapPin, Users, Heart, GraduationCap, ChevronRight, CheckCircle } from 'lucide-react';

export default function Events() {
  const { events } = useDatabase();
  const [activeCategory, setActiveTab] = useState('all');
  const [rsvpState, setRsvpState] = useState<Record<string, boolean>>({});

  const categories = [
    { id: 'all', label: 'All Events' },
    { id: 'Town Hall Meeting', label: 'Town Halls' },
    { id: 'Campus Event', label: 'Campus Chapters' },
    { id: 'Volunteer Training', label: 'Volunteer Training' }
  ];

  const handleRsvp = (id: string) => {
    setRsvpState((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredEvents = events.filter((evt) => {
    return activeCategory === 'all' || evt.category === activeCategory;
  });

  return (
    <Container size="lg" className="py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <Badge variant="success" className="font-mono text-[9px] tracking-widest py-1 px-3 mb-3">
          CIVIL CALENDAR & MEETUPS
        </Badge>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-gray-950 dark:text-neutral-50 mb-3 tracking-tight">
          Upcoming Events
        </h1>
        <p className="text-sm text-gray-500 dark:text-neutral-400 max-w-md mx-auto leading-relaxed">
          Participate in physical town halls, active campus tours, and volunteer training sessions in your LGA.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1.5 overflow-x-auto pb-2 justify-center mb-8 border-b border-gray-100 dark:border-neutral-900">
        {categories.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors relative
              ${activeCategory === tab.id 
                ? 'text-brand-green border-b-2 border-brand-green font-bold' 
                : 'text-gray-500 dark:text-neutral-400 hover:text-gray-800'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Events List */}
      <div className="flex flex-col gap-6 max-w-4xl mx-auto text-left">
        {filteredEvents.length === 0 ? (
          <div className="text-center p-12 border border-dashed border-gray-200 dark:border-neutral-800 rounded-2xl">
            <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-sm font-mono text-gray-400 uppercase">NO EVENTS FOUND IN CATEGORY</p>
          </div>
        ) : (
          filteredEvents.map((evt) => {
            const isRsvped = !!rsvpState[evt.id];
            
            // Dynamic date block calculation
            const startDate = new Date(evt.start_time);
            const endDate = new Date(evt.end_time);
            const day = startDate.getDate();
            const month = startDate.toLocaleString('en-NG', { month: 'short' }).toUpperCase();
            
            const timeRange = startDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + 
              ' - ' + 
              endDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            return (
              <Card key={evt.id} className="border-gray-100/50 p-6 flex flex-col md:flex-row gap-6 items-start">
                {/* Event Date Block Accent */}
                <div className="flex flex-col items-center justify-center h-16 w-16 bg-brand-green-light dark:bg-brand-green-dark/20 text-brand-green-dark dark:text-brand-green-light rounded-xl font-mono text-center flex-shrink-0">
                  <span className="text-lg font-bold leading-none">{day}</span>
                  <span className="text-[10px] font-bold tracking-widest uppercase mt-1">{month}</span>
                </div>

                {/* Event Content */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <Badge variant="neutral" className="text-[9px] uppercase font-mono tracking-wider py-0.5 px-2">
                      {evt.category}
                    </Badge>
                    <span className="text-[11px] text-gray-400 dark:text-neutral-500 font-mono">
                      {timeRange}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-gray-950 dark:text-neutral-50 tracking-tight leading-snug mb-2">
                    {evt.title}
                  </h3>

                  <p className="text-xs text-gray-500 dark:text-neutral-400 leading-relaxed mb-4">
                    {evt.description}
                  </p>

                  {/* Location metadata */}
                  <div className="flex flex-wrap gap-4 text-xs font-medium text-gray-500 dark:text-neutral-400 mb-2">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-gray-400" />
                      <span>{evt.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-gray-400" />
                      <span>{(evt.rsvp_count + (isRsvped ? 1 : 0)).toLocaleString()} RSVPs</span>
                    </div>
                  </div>
                </div>

                {/* RSVP Action */}
                <div className="w-full md:w-auto md:self-center flex-shrink-0">
                  <Button
                    id={`btn-rsvp-${evt.id}`}
                    variant={isRsvped ? 'secondary' : 'primary'}
                    size="sm"
                    className="w-full md:w-auto"
                    onClick={() => handleRsvp(evt.id)}
                    leftIcon={isRsvped ? <CheckCircle className="w-4 h-4" /> : undefined}
                  >
                    {isRsvped ? 'RSVP Confirmed' : 'RSVP Now'}
                  </Button>
                </div>
              </Card>
            );
          })
        )}
      </div>
    </Container>
  );
}

