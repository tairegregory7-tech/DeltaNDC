import React from 'react';
import { Container, Card, Badge } from '../components/Primitives';
import { Shield, FileText, Mail, Phone, MapPin } from 'lucide-react';
import { useDatabase } from '../context/DatabaseContext';

export default function About() {
  const { organizations } = useDatabase();
  const org = organizations?.[0];

  if (!org) {
    return (
      <Container size="lg" className="py-12">
        <div className="text-center text-gray-500 py-20 font-mono text-sm uppercase tracking-widest">
          Organization Profile Not Found
        </div>
      </Container>
    );
  }

  return (
    <Container size="lg" className="py-12">
      {/* Header */}
      <div className="text-center mb-16">
        <Badge variant="success" className="font-mono text-[9px] tracking-widest py-1 px-3 mb-3">
          {org.name ? org.name.toUpperCase() : 'ORGANIZATION'} CONSTITUTION
        </Badge>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-gray-950 dark:text-neutral-50 mb-3 tracking-tight">
          About Our Initiative
        </h1>
        <p className="text-sm sm:text-base text-gray-500 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed">
          {org.description || 'No description published.'}
        </p>
      </div>

      {/* Security and Transparency */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16 text-left">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-2 mb-4 text-brand-green">
            <Shield className="w-5 h-5" />
            <h3 className="text-lg font-display font-bold text-gray-950 dark:text-neutral-100">
              The Transparency & Privacy Promise
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-neutral-400 leading-relaxed mb-4">
            We are dedicated to safeguarding all personal data logged in our supporter networks. {org.name} does not sell or distribute personal supporter information. Every registration is securely isolated inside our multi-tenant PostgreSQL container clusters on Supabase.
          </p>
          <div className="flex gap-4">
            <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-gray-400">
              <FileText className="w-4 h-4 text-brand-green" />
              <span>RLS ENFORCED</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-gray-400">
              <Shield className="w-4 h-4 text-brand-green" />
              <span>GDPR COMPLIANT</span>
            </div>
          </div>
        </div>

        {/* Contact info */ }
        <div className="lg:col-span-5">
          <Card className="border-gray-100/50 p-6">
            <h4 className="text-xs font-mono font-bold tracking-wider text-gray-400 dark:text-neutral-500 uppercase mb-4">
              CONNECT WITH US
            </h4>
            <div className="flex flex-col gap-4">
              {org.contact_email && (
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-brand-green flex-shrink-0" />
                  <span className="text-xs text-gray-600 dark:text-neutral-400">{org.contact_email}</span>
                </div>
              )}
              {org.contact_phone && (
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-brand-green flex-shrink-0" />
                  <span className="text-xs text-gray-600 dark:text-neutral-400">{org.contact_phone}</span>
                </div>
              )}
              {org.website && (
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-brand-green flex-shrink-0" />
                  <span className="text-xs text-gray-600 dark:text-neutral-400">{org.website}</span>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </Container>
  );
}
