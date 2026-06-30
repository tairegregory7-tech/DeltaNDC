import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Container, Section, Button, Card, Badge } from '../components/Primitives';
import { useDatabase } from '../context/DatabaseContext';
import { 
  Users, Award, MapPin, Milestone, School, BookOpen, Calendar, Flag,
  ChevronRight, Heart, Globe, ArrowRight, ShieldCheck 
} from 'lucide-react';

export default function Landing() {
  const { landingContent, statistics, getMediaUrl, organizations } = useDatabase();
  const org = organizations?.[0];

  const heroImageUrl = getMediaUrl(landingContent.hero_image_id, 'hero');

  // Dynamically constructed stats block from the Supabase / CMS single source of truth
  const stats = [
    { label: 'States Registered', value: statistics.states, icon: Flag },
    { label: 'Local Gov Areas (LGAs)', value: statistics.lgas, icon: MapPin },
    { label: 'Wards Covered', value: statistics.wards, icon: Milestone },
    { label: 'Active Campus Chapters', value: statistics.educationalInstitutions, icon: School },
    { label: 'Civic Events Scheduled', value: statistics.events, icon: Calendar },
    { label: 'Certified Articles', value: statistics.articles, icon: BookOpen },
  ];

  return (
    <div className="relative overflow-hidden">
      
      {/* Visual Ambient Hero Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 -left-4 w-96 h-96 bg-brand-green/5 dark:bg-brand-green/10 rounded-full blur-3xl" />
        <div className="absolute top-20 right-0 w-80 h-80 bg-brand-red/5 dark:bg-brand-red/10 rounded-full blur-3xl" />
      </div>

      <Container size="lg" className="relative z-10">
        
        {/* HERO SECTION */}
        <Section py="lg" className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center mb-5"
          >
            <Badge variant="success" className="font-mono tracking-widest text-[10px] py-1 px-3">
              {org?.name ? `${org.name.toUpperCase()} PILOT IN PROGRESS` : 'PILOT IN PROGRESS'}
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold tracking-tight text-gray-950 dark:text-neutral-50 max-w-4xl mx-auto leading-tight"
          >
            {landingContent.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-base sm:text-xl text-gray-500 dark:text-neutral-400 max-w-3xl mx-auto font-sans leading-relaxed"
          >
            {landingContent.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 flex flex-wrap gap-4 justify-center"
          >
            <Link to="/register">
              <Button variant="primary" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                {landingContent.cta_text}
              </Button>
            </Link>
            <Link to="/learn">
              <Button variant="outline" size="lg">
                Explore Civic Hub
              </Button>
            </Link>
          </motion.div>

          {/* Dynamic Hero Image loaded from CMS */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-16 relative rounded-2xl overflow-hidden border border-gray-200/50 dark:border-neutral-800/60 shadow-2xl max-w-4xl mx-auto aspect-video"
          >
            <img 
              src={heroImageUrl} 
              alt={org?.name ? `${org.name} Dashboard` : 'Initiative Dashboard'} 
              className="object-cover w-full h-full filter brightness-[0.9] dark:brightness-[0.8]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950/40 via-transparent to-transparent" />
          </motion.div>
        </Section>

        {/* REALTIME COUNTER BLOCK */}
        <Section py="sm" className="border-y border-gray-100 dark:border-neutral-900 bg-white/40 dark:bg-neutral-950/10 rounded-2xl backdrop-blur-sm p-8 max-w-4xl mx-auto mb-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-brand-green/10 flex items-center justify-center text-brand-green">
                <Users className="w-6 h-6 animate-pulse" />
              </div>
              <div className="text-left">
                <h3 className="text-xs font-mono font-bold tracking-wider text-gray-400 dark:text-neutral-500 uppercase">
                  LIVE REGISTERED SUPPORTERS
                </h3>
                <p className="text-xs text-gray-500 dark:text-neutral-400 mt-0.5">
                  Realtime active database registrations verified across wards
                </p>
              </div>
            </div>
            
            {/* Supabase Subscription Count */}
            <div className="flex flex-col items-end">
              <span className="text-4xl sm:text-6xl font-mono font-bold tracking-tight text-brand-green">
                {statistics.registeredSupporters.toLocaleString()}
              </span>
              <span className="text-[10px] font-mono font-bold text-gray-400 dark:text-neutral-500 flex items-center gap-1.5 mt-1">
                <span className="h-2 w-2 rounded-full bg-brand-red inline-block animate-ping" />
                LIVE STREAM SYNC ACTIVE
              </span>
            </div>
          </div>
        </Section>

        {/* STATS OVERVIEW SECTION */}
        <Section py="md" className="mb-12">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-4xl font-display font-bold text-gray-950 dark:text-neutral-100 mb-3 tracking-tight">
              Constitutional Infrastructure Metrics
            </h2>
            <p className="text-sm text-gray-500 dark:text-neutral-400 max-w-md mx-auto">
              Our support model is structured native to the {org?.name || 'regional'} electoral blueprint, indexing campuses and local wards.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <Card key={i} hoverable className="text-center flex flex-col items-center justify-center p-6 border-gray-100/50">
                  <div className="p-3 rounded-lg bg-gray-50 dark:bg-neutral-800/40 text-brand-green mb-3">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-2xl sm:text-3xl font-mono font-bold text-gray-900 dark:text-neutral-100 leading-none">
                    {stat.value}
                  </span>
                  <span className="text-[11px] font-sans text-gray-500 dark:text-neutral-400 mt-2 font-medium">
                    {stat.label}
                  </span>
                </Card>
              );
            })}
          </div>
        </Section>

        {/* TRUST BANNER */}
        <Section py="sm" className="mb-20">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-6 rounded-xl border border-gray-100 dark:border-neutral-900 bg-white/50 dark:bg-neutral-950/20 max-w-4xl mx-auto">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-brand-green" />
              <div className="text-left col-span-2">
                <h4 className="text-sm font-bold text-gray-900 dark:text-neutral-200">
                  Transparency and Security Promise
                </h4>
                <p className="text-xs text-gray-500 dark:text-neutral-400">
                  User accounts and polling logs are isolated by row-level-security (RLS) within our secure Supabase database.
                </p>
              </div>
            </div>
            <Link to="/about">
              <Button variant="outline" size="sm" rightIcon={<ChevronRight className="w-4 h-4" />}>
                Transparency Code
              </Button>
            </Link>
          </div>
        </Section>

      </Container>
    </div>
  );
}

