import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Container, Section, Card, Badge, Avatar } from '../components/Primitives';
import { Trophy, Award, Users, MapPin, Sparkles, School } from 'lucide-react';
import { useDatabase } from '../context/DatabaseContext';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

interface LeaderboardRow {
  rank: number;
  name: string;
  meta: string;
  score: string;
}

export default function Leaderboard() {
  const [segment, setSegment] = useState<'volunteers' | 'campuses' | 'lgas'>('volunteers');
  const { educationalInstitutions, lgas, organizations } = useDatabase();
  const org = organizations?.[0];
  const [volunteers, setVolunteers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchVolunteers() {
      if (isSupabaseConfigured()) {
        try {
          const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('status', 'active');
          if (!error && data) {
            setVolunteers(data);
          }
        } catch (e) {
          console.error('Error fetching volunteers:', e);
        }
      }
      setLoading(false);
    }
    fetchVolunteers();
  }, []);

  const volunteerRows: LeaderboardRow[] = volunteers.map((v, idx) => ({
    rank: idx + 1,
    name: v.full_name || 'Anonymous Supporter',
    meta: v.phone ? `Phone: ${v.phone}` : 'Grassroots Supporter',
    score: '0 XP'
  }));

  const campusRows: LeaderboardRow[] = educationalInstitutions.map((inst, idx) => ({
    rank: idx + 1,
    name: inst.name,
    meta: `${inst.ownership} • ${inst.institution_type}`.toUpperCase(),
    score: '0 XP'
  }));

  const lgaRows: LeaderboardRow[] = lgas.map((l, idx) => ({
    rank: idx + 1,
    name: l.name,
    meta: `${org?.name || 'Initiative'} LGA`,
    score: '0 XP'
  }));

  const boards = {
    volunteers: volunteerRows,
    campuses: campusRows,
    lgas: lgaRows
  };

  const activeData = boards[segment];

  return (
    <Container size="lg" className="py-12">
      {/* Page Header */}
      <div className="text-center mb-12">
        <Badge variant="success" className="font-mono text-[9px] tracking-widest py-1 px-3 mb-3">
          VERIFIED PILOT PERFORMANCE LEADERBOARD
        </Badge>
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-gray-950 dark:text-neutral-50 mb-3">
          Leaderboard
        </h1>
        <p className="text-sm text-gray-500 dark:text-neutral-400 max-w-md mx-auto">
          Honoring the top performing volunteers, progressive campus chapters, and active Local Government Areas in {org?.name || 'our region'}.
        </p>
      </div>

      {/* Segment Selector Tabs */}
      <div className="flex gap-2 justify-center mb-10 max-w-md mx-auto bg-gray-100 dark:bg-neutral-900 p-1.5 rounded-xl border border-gray-100/50 dark:border-neutral-800">
        <button
          onClick={() => setSegment('volunteers')}
          className={`flex-1 px-3 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer
            ${segment === 'volunteers' 
              ? 'bg-white dark:bg-neutral-800 text-brand-green shadow-sm' 
              : 'text-gray-500 hover:text-gray-900 dark:hover:text-neutral-300'}`}
        >
          Top Volunteers
        </button>
        <button
          onClick={() => setSegment('campuses')}
          className={`flex-1 px-3 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer
            ${segment === 'campuses' 
              ? 'bg-white dark:bg-neutral-800 text-brand-green shadow-sm' 
              : 'text-gray-500 hover:text-gray-900 dark:hover:text-neutral-300'}`}
        >
          Top Campuses
        </button>
        <button
          onClick={() => setSegment('lgas')}
          className={`flex-1 px-3 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer
            ${segment === 'lgas' 
              ? 'bg-white dark:bg-neutral-800 text-brand-green shadow-sm' 
              : 'text-gray-500 hover:text-gray-900 dark:hover:text-neutral-300'}`}
        >
          Top LGAs
        </button>
      </div>

      {/* Leaderboard Table Card */}
      <div className="max-w-3xl mx-auto">
        <Card className="border-gray-100/50 p-0 overflow-hidden text-left">
          
          {/* Header Row */}
          <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-gray-50 dark:bg-neutral-900/60 border-b border-gray-100 dark:border-neutral-800 text-xs font-mono font-bold text-gray-400 dark:text-neutral-500">
            <span className="col-span-2 text-center">RANK</span>
            <span className="col-span-7">NAME & LOCAL AREA</span>
            <span className="col-span-3 text-right">TOTAL SCORE</span>
          </div>

          {/* Data Rows */}
          <div className="divide-y divide-gray-100 dark:divide-neutral-800/60">
            {activeData.length === 0 ? (
              <div className="p-12 text-center text-xs text-gray-400 dark:text-neutral-500 font-mono">
                NO VERIFIED RECORDS REGISTERED IN DATABASE
              </div>
            ) : (
              activeData.map((row) => (
              <div key={row.rank} className="grid grid-cols-12 gap-4 px-6 py-5 items-center hover:bg-gray-50/50 dark:hover:bg-neutral-900/10 transition-colors">
                
                {/* Rank Badge */}
                <div className="col-span-2 flex justify-center">
                  {row.rank === 1 ? (
                    <div className="h-7 w-7 rounded-full bg-amber-50 dark:bg-amber-950/20 text-amber-500 border border-amber-200 dark:border-amber-900/30 flex items-center justify-center">
                      <Trophy className="w-3.5 h-3.5" />
                    </div>
                  ) : row.rank === 2 ? (
                    <div className="h-7 w-7 rounded-full bg-slate-50 dark:bg-neutral-800 text-slate-500 border border-slate-200 dark:border-neutral-700 flex items-center justify-center">
                      <Award className="w-3.5 h-3.5" />
                    </div>
                  ) : (
                    <span className="font-mono font-bold text-xs text-gray-400 dark:text-neutral-600">
                      {row.rank.toString().padStart(2, '0')}
                    </span>
                  )}
                </div>

                {/* Profile Avatar / Name Info */}
                <div className="col-span-7 flex items-center gap-3">
                  {segment === 'volunteers' ? (
                    <Avatar name={row.name} size="sm" />
                  ) : segment === 'campuses' ? (
                    <div className="h-8 w-8 rounded-lg bg-gray-100 dark:bg-neutral-800 text-gray-400 flex items-center justify-center">
                      <School className="w-4 h-4" />
                    </div>
                  ) : (
                    <div className="h-8 w-8 rounded-lg bg-gray-100 dark:bg-neutral-800 text-gray-400 flex items-center justify-center">
                      <MapPin className="w-4 h-4" />
                    </div>
                  )}
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-gray-900 dark:text-neutral-100 leading-snug">
                      {row.name}
                    </span>
                    <span className="text-[10px] font-mono text-gray-400 dark:text-neutral-500 uppercase tracking-wider mt-0.5">
                      {row.meta}
                    </span>
                  </div>
                </div>

                {/* Score */}
                <div className="col-span-3 text-right">
                  <span className="font-mono font-bold text-xs text-brand-green">
                    {row.score}
                  </span>
                </div>

              </div>
            ))
          )}
          </div>

        </Card>
      </div>

    </Container>
  );
}
