import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Container, Section, Card, Badge, Input, Modal, Button } from '../components/Primitives';
import { useDatabase } from '../context/DatabaseContext';
import { CivicArticle } from '../types';
import { Search, Book, ShieldAlert, Award, Landmark, HelpCircle, ArrowUpRight, Clock, Calendar } from 'lucide-react';

export default function Learn() {
  const { articles, getMediaUrl } = useDatabase();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [selectedArticle, setSelectedArticle] = useState<CivicArticle | null>(null);

  const categories = [
    { id: 'all', label: 'All Guides' },
    { id: 'constitution', label: 'Constitution' },
    { id: 'pvc', label: 'PVC & Elections' },
    { id: 'youth', label: 'Youth Power' },
    { id: 'women', label: 'Women & Inclusion' },
    { id: 'news', label: 'Official Updates' }
  ];

  const faqs = [
    { q: 'How do I find my current registration Ward?', a: 'You can verify your ward and polling unit on your PVC card or check online via the INEC Voter Verification Portal.' },
    { q: 'Can I vote if I am a student living on campus?', a: 'Yes! You can transfer your voter registration to your campus ward, enabling you to participate in local campus-chapter voting blocks.' },
    { q: 'What is the role of a Ward Coordinator?', a: 'Ward Coordinators lead grassroots mobilization, organize constitutional teach-ins, and run local town halls in their respective communities.' }
  ];

  const filteredArticles = articles.filter((art) => {
    const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          art.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === 'all' || art.category === activeTab;
    return matchesSearch && matchesTab;
  });

  return (
    <Container size="lg" className="py-12">
      {/* Page Header */}
      <div className="text-center mb-12">
        <Badge variant="success" className="font-mono text-[9px] tracking-widest py-1 px-3 mb-3">
          NDV STRUCTURED CIVIC LEARNING HUB
        </Badge>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-gray-950 dark:text-neutral-50 mb-3 tracking-tight">
          Civic Education
        </h1>
        <p className="text-sm text-gray-500 dark:text-neutral-400 max-w-md mx-auto leading-relaxed">
          Equipping young Nigerians with clear, accessible, and certified knowledge about human rights, the Nigerian Constitution, and electoral systems.
        </p>
      </div>

      {/* Interactive Search & Tab Filters */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-8">
        {/* Search */}
        <div className="w-full md:max-w-sm text-left">
          <Input
            id="search-learn"
            placeholder="Search guides, rights, constitution..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            leftIcon={<Search className="w-4 h-4 text-gray-400" />}
          />
        </div>

        {/* Tab Filters */}
        <div className="flex gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
          {categories.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors
                ${activeTab === tab.id 
                  ? 'bg-brand-green text-white shadow-sm' 
                  : 'bg-gray-100 dark:bg-neutral-800 text-gray-600 dark:text-neutral-400 hover:bg-gray-200 dark:hover:bg-neutral-700'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Articles */}
      {filteredArticles.length === 0 ? (
        <div className="py-16 text-center border border-dashed border-gray-200 dark:border-neutral-800 rounded-2xl mb-16">
          <Book className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-sm font-mono text-gray-400 dark:text-neutral-600 uppercase">
            NO GUIDES FOUND MATCHING "{searchQuery.toUpperCase()}"
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredArticles.map((art) => {
            const wordCount = art.content.split(/\s+/).length;
            const readTime = Math.max(1, Math.ceil(wordCount / 150)) + ' min read';
            const featuredImageUrl = getMediaUrl(art.featured_image_id, 'gallery');

            return (
              <Card key={art.id} hoverable className="flex flex-col text-left border-gray-100/50" onClick={() => setSelectedArticle(art)}>
                {featuredImageUrl && (
                  <div className="relative w-full h-36 rounded-lg mb-3 overflow-hidden bg-gray-100 dark:bg-neutral-800">
                    <img src={featuredImageUrl} alt={art.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                )}
                <div className="flex items-center justify-between mb-3.5">
                  <Badge variant="neutral" className="font-mono text-[9px] uppercase px-2 py-0.5">
                    {art.category}
                  </Badge>
                  <span className="text-[10px] font-mono text-gray-400 dark:text-neutral-500 font-bold flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {readTime}
                  </span>
                </div>

                <h3 className="text-base font-bold text-gray-950 dark:text-neutral-50 tracking-tight leading-snug mb-2 hover:text-brand-green transition-colors cursor-pointer">
                  {art.title}
                </h3>

                <p className="text-xs text-gray-500 dark:text-neutral-400 leading-relaxed mb-6 line-clamp-3">
                  {art.content}
                </p>

                <div className="mt-auto flex items-center gap-1.5 text-xs font-bold text-brand-green group cursor-pointer">
                  <span>Read Full Guide</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Infographics & Frequently Asked Questions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Infographic block */}
        <div className="lg:col-span-1 rounded-2xl bg-gradient-to-br from-brand-green-dark/10 to-brand-green/5 border border-brand-green/10 dark:border-brand-green/20 p-6 flex flex-col justify-between text-left">
          <div>
            <Landmark className="w-8 h-8 text-brand-green mb-4" />
            <h3 className="text-lg font-bold text-gray-950 dark:text-neutral-50 mb-2">
              Infographic Database
            </h3>
            <p className="text-xs text-gray-500 dark:text-neutral-400 leading-relaxed mb-4">
              Download clean, highly accessible vector-styled PDF infographics explaining the voting process, polling safety laws, and local budget allocation frameworks.
            </p>
          </div>
          <button className="text-xs font-bold text-brand-green flex items-center gap-1 mt-4 cursor-pointer">
            Browse Visual Gallery →
          </button>
        </div>

        {/* FAQs */}
        <div className="lg:col-span-2 text-left">
          <div className="flex items-center gap-2 mb-4">
            <HelpCircle className="w-5 h-5 text-brand-green" />
            <h3 className="text-lg font-bold text-gray-950 dark:text-neutral-50 font-display">
              Civic Frequently Asked Questions
            </h3>
          </div>
          <div className="flex flex-col gap-3">
            {faqs.map((faq, idx) => (
              <Card key={idx} className="border-gray-100/50 p-4">
                <h4 className="text-xs font-bold text-gray-950 dark:text-neutral-100 mb-1.5 font-mono text-left">
                  Q: {faq.q}
                </h4>
                <p className="text-xs text-gray-500 dark:text-neutral-400 leading-relaxed text-left">
                  {faq.a}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Full Article Reader Modal */}
      {selectedArticle && (
        <Modal
          isOpen={!!selectedArticle}
          onClose={() => setSelectedArticle(null)}
          title="Civic Guide Reader"
        >
          <div className="flex flex-col gap-4 text-left">
            <div className="flex items-center justify-between">
              <Badge variant="success" className="font-mono text-[9px] uppercase px-2 py-0.5">
                {selectedArticle.category}
              </Badge>
              <div className="flex items-center gap-3 text-[10px] font-mono text-gray-400">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {Math.max(1, Math.ceil(selectedArticle.content.split(/\s+/).length / 150))} min read
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> {new Date(selectedArticle.created_at || Date.now()).toLocaleDateString('en-NG')}
                </span>
              </div>
            </div>

            <h2 className="text-xl sm:text-2xl font-display font-bold text-gray-950 dark:text-neutral-50 leading-tight">
              {selectedArticle.title}
            </h2>

            {selectedArticle.featured_image_id && (
              <div className="w-full h-48 sm:h-64 rounded-xl overflow-hidden bg-gray-100 dark:bg-neutral-800">
                <img 
                  src={getMediaUrl(selectedArticle.featured_image_id, 'gallery')} 
                  alt={selectedArticle.title} 
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer"
                />
              </div>
            )}

            <hr className="border-gray-100 dark:border-neutral-800" />

            {/* Render formatted content with whitespace pre-line */}
            <p className="text-sm text-gray-600 dark:text-neutral-300 leading-relaxed whitespace-pre-line font-sans">
              {selectedArticle.content}
            </p>

            <div className="flex justify-end gap-2 mt-6 pt-4 border-t border-gray-100 dark:border-neutral-800">
              <Button variant="outline" size="sm" onClick={() => setSelectedArticle(null)}>
                Finish Reading
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </Container>
  );
}

