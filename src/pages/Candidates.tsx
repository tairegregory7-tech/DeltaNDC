import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Container, Section, Card, Badge, Button, Modal } from '../components/Primitives';
import { useDatabase } from '../context/DatabaseContext';
import { Candidate } from '../types';
import { User, Award, BookOpen, ThumbsUp, Heart, Play, Share2 } from 'lucide-react';

export function CandidateCard({ 
  candidate, 
  onSelect 
}: { 
  candidate: Candidate; 
  onSelect: (c: Candidate) => void;
}) {
  const { offices, getMediaUrl } = useDatabase();
  const navigate = useNavigate();

  const office = offices.find(o => o.id === candidate.office_id);
  const officeName = office ? office.name : 'State Candidate';
  const officeCode = office ? office.code : 'PILOT';
  const photoUrl = getMediaUrl(candidate.photo_url, 'gallery');

  return (
    <Card hoverable className="flex flex-col h-full border-gray-100/50 p-6 text-left">
      {/* Profile Photo */}
      <div className="relative w-full h-56 bg-gray-100 dark:bg-neutral-800 rounded-xl mb-4 overflow-hidden flex items-center justify-center text-gray-400">
        {photoUrl ? (
          <img 
            src={photoUrl} 
            alt={candidate.full_name} 
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105" 
            referrerPolicy="no-referrer"
          />
        ) : (
          <User className="w-16 h-16 opacity-30" />
        )}
        <div className="absolute top-3 left-3">
          <Badge variant="success" className="font-mono tracking-widest text-[9px] uppercase py-1 px-2.5">
            {officeCode}
          </Badge>
        </div>
      </div>

      {/* Office Badging & Name */}
      <div className="mb-3 text-left">
        <span className="text-[10px] font-mono font-bold tracking-wider text-brand-green uppercase">
          {officeName}
        </span>
        <h3 className="text-xl font-bold text-gray-950 dark:text-neutral-50 tracking-tight mt-0.5">
          {candidate.full_name}
        </h3>
      </div>

      {/* Brief bio text */}
      <p className="text-xs text-gray-500 dark:text-neutral-400 line-clamp-3 text-left mb-6 leading-relaxed">
        {candidate.biography}
      </p>

      {/* Action Buttons */}
      <div className="mt-auto grid grid-cols-2 gap-2">
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => onSelect(candidate)} 
          leftIcon={<BookOpen className="w-4 h-4" />}
        >
          Manifesto
        </Button>
        <Button 
          variant="secondary" 
          size="sm" 
          leftIcon={<Heart className="w-4 h-4" />}
          onClick={() => navigate(`/register?ref=${encodeURIComponent(candidate.full_name)}`)}
        >
          Volunteer
        </Button>
      </div>
    </Card>
  );
}

export default function Candidates() {
  const { candidates, offices, organizations } = useDatabase();
  const org = organizations?.[0];
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);

  const selectedOffice = selectedCandidate 
    ? offices.find(o => o.id === selectedCandidate.office_id)
    : null;

  return (
    <div className="relative">
      <Container size="lg" className="py-12">
        <div className="text-center mb-12">
          <Badge variant="success" className="font-mono text-[9px] tracking-widest py-1 px-3 mb-3">
            VERIFIED DEMOCRATIC PILOT candidates
          </Badge>
          <h1 className="text-3xl sm:text-5xl font-display font-bold text-gray-950 dark:text-neutral-50 mb-3 tracking-tight">
            Candidates Hub
          </h1>
          <p className="text-sm text-gray-500 dark:text-neutral-400 max-w-md mx-auto leading-relaxed">
            Explore the progressive manifestos, bios, and verified grassroots achievements of our {org?.name || 'Initiative'} candidates.
          </p>
        </div>

        {candidates.length === 0 ? (
          <div className="text-center p-12 border border-dashed border-gray-200 dark:border-neutral-800 rounded-2xl">
            <User className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-sm text-gray-500 dark:text-neutral-400">No candidates available in the database.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {candidates.map((candidate) => (
              <CandidateCard
                key={candidate.id}
                candidate={candidate}
                onSelect={(c) => setSelectedCandidate(c)}
              />
            ))}
          </div>
        )}
      </Container>

      {/* Manifesto & Profile Modal Details */}
      {selectedCandidate && (
        <Modal
          isOpen={!!selectedCandidate}
          onClose={() => setSelectedCandidate(null)}
          title="Candidate Profile & Manifesto"
        >
          <div className="flex flex-col gap-4 text-left">
            <div>
              <span className="text-[10px] font-mono font-bold tracking-wider text-brand-green uppercase">
                {selectedOffice ? selectedOffice.name : 'State Office'}
              </span>
              <h2 className="text-xl font-display font-extrabold text-gray-900 dark:text-neutral-100">
                {selectedCandidate.full_name}
              </h2>
            </div>

            <hr className="border-gray-100 dark:border-neutral-800" />

            {/* Manifesto */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-neutral-500 mb-1 flex items-center gap-1.5 font-mono">
                <BookOpen className="w-3.5 h-3.5 text-brand-green" /> Core Manifesto & Agenda
              </h4>
              <p className="text-xs text-gray-600 dark:text-neutral-300 leading-relaxed bg-gray-50 dark:bg-neutral-950 p-4 rounded-lg border border-gray-100/50 dark:border-neutral-900/30 font-sans whitespace-pre-line">
                {selectedCandidate.manifesto}
              </p>
            </div>

            {/* Achievements */}
            {selectedCandidate.achievements && selectedCandidate.achievements.length > 0 && (
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-neutral-500 mb-2 flex items-center gap-1.5 font-mono">
                  <Award className="w-3.5 h-3.5 text-brand-green" /> Verified Civic Achievements
                </h4>
                <ul className="flex flex-col gap-2">
                  {selectedCandidate.achievements.map((ach, idx) => (
                    <li key={idx} className="text-xs text-gray-600 dark:text-neutral-300 flex items-start gap-2">
                      <span className="text-brand-green mt-0.5">•</span>
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Video Pitch section if exists */}
            {selectedCandidate.videos && selectedCandidate.videos.length > 0 && (
              <div className="mt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-neutral-500 mb-2 flex items-center gap-1.5 font-mono">
                  <Play className="w-3.5 h-3.5 text-brand-green" /> Candidate Video Address
                </h4>
                <div className="relative aspect-video rounded-lg overflow-hidden border border-gray-200 dark:border-neutral-800 bg-black">
                  <iframe 
                    src={selectedCandidate.videos[0]} 
                    title="Candidate Video Manifesto" 
                    className="absolute inset-0 w-full h-full"
                    allowFullScreen
                  />
                </div>
              </div>
            )}

            {/* Social Share & Close */}
            <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100 dark:border-neutral-800">
              <Button 
                variant="outline" 
                size="sm" 
                className="flex-1" 
                leftIcon={<Share2 className="w-4 h-4" />}
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  alert('Manifesto link copied to clipboard!');
                }}
              >
                Share Card
              </Button>
              <Button variant="primary" size="sm" onClick={() => setSelectedCandidate(null)}>
                Close
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
