import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Card, Badge, Button, Input } from '../components/Primitives';
import { useDatabase } from '../context/DatabaseContext';
import { useAuth } from '../context/AuthContext';
import { UserRole, State, SenatorialDistrict, FederalConstituency, StateConstituency, LGA, Ward, EducationalInstitution } from '../types';
import { 
  Users, Award, Calendar, FileText, Settings, Sparkles, 
  Trash2, Plus, Edit3, Globe, CheckCircle, Info, ShieldCheck,
  QrCode, ExternalLink, Bookmark, HelpCircle, Trophy, LogOut,
  Image, Search, ShieldAlert, Map, MapPin, School, Mail, Phone
} from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();
  const { 
    statistics, landingContent, candidates, articles, events, mediaLibrary,
    organizations, states, senatorialDistricts, federalConstituencies, stateConstituencies,
    lgas, wards, offices, educationalInstitutions, profiles,
    updateLandingContent, addCandidate, deleteCandidate, updateCandidate,
    publishArticle, deleteArticle, updateArticle,
    publishEvent, deleteEvent, updateEvent,
    uploadMediaItem, deleteMediaItem, getMediaUrl, getLogoUrl,
    updateOrganization, updateProfileStatus, updateProfileRole,
    addState, deleteState,
    addSenatorialDistrict, deleteSenatorialDistrict,
    addFederalConstituency, deleteFederalConstituency,
    addStateConstituency, deleteStateConstituency,
    addLGA, deleteLGA,
    addWard, deleteWard,
    addEducationalInstitution, deleteEducationalInstitution
  } = useDatabase();

  const { user, profile, role, signOut } = useAuth();
  
  const org = organizations?.[0];
  
  // Fully expanded tab type supporting all requested CMS modules
  const [activeTab, setActiveTab] = useState<
    'stats' | 'landing' | 'media' | 'candidates' | 'articles' | 'events' | 'supporters' | 'org_settings' | 'political_geography'
  >('stats');

  // Form states for CMS Live updates
  const [heroTitle, setHeroTitle] = useState(landingContent?.title || '');
  const [heroSubtitle, setHeroSubtitle] = useState(landingContent?.subtitle || '');
  const [heroCta, setHeroCta] = useState(landingContent?.cta_text || '');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Form states for adding Candidate
  const [candidateName, setCandidateName] = useState('');
  const [candidateOffice, setCandidateOffice] = useState('');
  const [candidateBio, setCandidateBio] = useState('');
  const [candidateManifesto, setCandidateManifesto] = useState('');

  // Form states for publishing Article
  const [articleTitle, setArticleTitle] = useState('');
  const [articleCategory, setArticleCategory] = useState<'constitution' | 'pvc' | 'youth' | 'women' | 'news'>('pvc');
  const [articleBody, setArticleBody] = useState('');

  // Form states for publishing Event
  const [eventTitle, setEventTitle] = useState('');
  const [eventLocation, setEventLocation] = useState('');
  const [eventDate, setEventDate] = useState('');

  // Media Library upload states
  const [mediaName, setMediaName] = useState('');
  const [mediaFile, setMediaFile] = useState<File | null>(null);
  const [mediaCategory, setMediaCategory] = useState<'logo' | 'hero' | 'gallery'>('gallery');
  const [mediaUploadSuccess, setMediaUploadSuccess] = useState(false);

  // Supporter Directory search/filter states
  const [supporterSearch, setSupporterSearch] = useState('');
  const [supporterRoleFilter, setSupporterRoleFilter] = useState<string>('ALL');
  const [supporterStatusFilter, setSupporterStatusFilter] = useState<string>('ALL');

  // Organization Settings states
  const [orgName, setOrgName] = useState('');
  const [orgShortName, setOrgShortName] = useState('');
  const [orgDescription, setOrgDescription] = useState('');
  const [orgWebsite, setOrgWebsite] = useState('');
  const [orgEmail, setOrgEmail] = useState('');
  const [orgPhone, setOrgPhone] = useState('');
  const [orgPrimary, setOrgPrimary] = useState('');
  const [orgSecondary, setOrgSecondary] = useState('');
  const [orgSaveSuccess, setOrgSaveSuccess] = useState(false);

  // Political Geography CMS states
  const [geoTab, setGeoTab] = useState<'state' | 'district' | 'federal' | 'state_const' | 'lga' | 'ward' | 'campus'>('state');
  
  // State Addition
  const [newStateName, setNewStateName] = useState('');
  const [newStateCode, setNewStateCode] = useState('');
  const [newStateDesc, setNewStateDesc] = useState('');

  // Senatorial District Addition
  const [newDistStateId, setNewDistStateId] = useState('');
  const [newDistName, setNewDistName] = useState('');
  const [newDistCode, setNewDistCode] = useState('');
  const [newDistDesc, setNewDistDesc] = useState('');

  // Federal Constituency Addition
  const [newFedStateId, setNewFedStateId] = useState('');
  const [newFedDistId, setNewFedDistId] = useState('');
  const [newFedName, setNewFedName] = useState('');
  const [newFedCode, setNewFedCode] = useState('');

  // State Constituency Addition
  const [newScStateId, setNewScStateId] = useState('');
  const [newScFedId, setNewScFedId] = useState('');
  const [newScName, setNewScName] = useState('');
  const [newScCode, setNewScCode] = useState('');

  // LGA Addition
  const [newLgaStateId, setNewLgaStateId] = useState('');
  const [newLgaDistId, setNewLgaDistId] = useState('');
  const [newLgaName, setNewLgaName] = useState('');
  const [newLgaCode, setNewLgaCode] = useState('');
  const [newLgaDesc, setNewLgaDesc] = useState('');

  // Ward Addition
  const [newWardStateId, setNewWardStateId] = useState('');
  const [newWardLgaId, setNewWardLgaId] = useState('');
  const [newWardName, setNewWardName] = useState('');
  const [newWardCode, setNewWardCode] = useState('');

  // Educational Institution Campus Addition
  const [newEduStateId, setNewEduStateId] = useState('');
  const [newEduLgaId, setNewEduLgaId] = useState('');
  const [newEduWardId, setNewEduWardId] = useState('');
  const [newEduName, setNewEduName] = useState('');
  const [newEduCode, setNewEduCode] = useState('');
  const [newEduType, setNewEduType] = useState<'university' | 'polytechnic' | 'college_of_education' | 'secondary' | 'other'>('university');
  const [newEduOwnership, setNewEduOwnership] = useState<'federal' | 'state' | 'private'>('state');
  const [newEduAddress, setNewEduAddress] = useState('');
  const [newEduEmail, setNewEduEmail] = useState('');
  const [newEduPhone, setNewEduPhone] = useState('');
  const [newEduDesc, setNewEduDesc] = useState('');

  // Sync Landing Content copy on load
  useEffect(() => {
    if (landingContent) {
      setHeroTitle(landingContent.title);
      setHeroSubtitle(landingContent.subtitle);
      setHeroCta(landingContent.cta_text);
    }
  }, [landingContent]);

  // Sync Organization Settings copy on load
  useEffect(() => {
    if (organizations && organizations.length > 0) {
      const org = organizations[0];
      setOrgName(org.name || '');
      setOrgShortName(org.short_name || '');
      setOrgDescription(org.description || '');
      setOrgWebsite(org.website || '');
      setOrgEmail(org.contact_email || '');
      setOrgPhone(org.contact_phone || '');
      setOrgPrimary(org.primary_color || '');
      setOrgSecondary(org.secondary_color || '');
    }
  }, [organizations]);

  // Set default dropdown selectors for geography forms on load
  useEffect(() => {
    if (states && states.length > 0) {
      setNewDistStateId(states[0].id);
      setNewFedStateId(states[0].id);
      setNewScStateId(states[0].id);
      setNewLgaStateId(states[0].id);
      setNewWardStateId(states[0].id);
      setNewEduStateId(states[0].id);
    }
    if (senatorialDistricts && senatorialDistricts.length > 0) {
      setNewFedDistId(senatorialDistricts[0].id);
      setNewLgaDistId(senatorialDistricts[0].id);
    }
    if (federalConstituencies && federalConstituencies.length > 0) {
      setNewScFedId(federalConstituencies[0].id);
    }
    if (lgas && lgas.length > 0) {
      setNewWardLgaId(lgas[0].id);
      setNewEduLgaId(lgas[0].id);
    }
    if (wards && wards.length > 0) {
      setNewEduWardId(wards[0].id);
    }
  }, [states, senatorialDistricts, federalConstituencies, lgas, wards]);

  // Route guard: Redirect if not logged in
  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user || !profile) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="animate-spin h-8 w-8 border-4 border-brand-green border-t-transparent rounded-full mb-4"></div>
        <p className="text-xs font-mono text-gray-500">Securing workspace session...</p>
      </div>
    );
  }

  // ----------------- FORM HANDLERS -----------------
  const handleUpdateLanding = async (e: React.FormEvent) => {
    e.preventDefault();
    const { success, error } = await updateLandingContent({
      title: heroTitle,
      subtitle: heroSubtitle,
      cta_text: heroCta
    });
    if (success) {
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } else {
      alert('Error updating landing content: ' + error?.message);
    }
  };

  const handleCreateCandidate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!candidateName) return;
    const { success, error } = await addCandidate({
      organization_id: org?.id || '',
      office_id: candidateOffice,
      full_name: candidateName,
      biography: candidateBio,
      manifesto: candidateManifesto,
      achievements: ['Certified Advocate for Democracy'],
      photo_url: 'media-cand-new',
      videos: [],
      is_active: true
    });
    if (success) {
      setCandidateName('');
      setCandidateBio('');
      setCandidateManifesto('');
    } else {
      alert('Error adding candidate: ' + error?.message);
    }
  };

  const handlePublishArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!articleTitle || !articleBody) return;
    
    const generatedSlug = articleTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');

    const { success, error } = await publishArticle({
      title: articleTitle,
      slug: generatedSlug,
      content: articleBody,
      category: articleCategory,
      featured_image_id: 'media-civic-new'
    });
    if (success) {
      setArticleTitle('');
      setArticleBody('');
    } else {
      alert('Error publishing article: ' + error?.message);
    }
  };

  const handlePublishEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventTitle || !eventLocation || !eventDate) return;
    
    const formattedDate = new Date(eventDate).toISOString();
    
    const { success, error } = await publishEvent({
      organization_id: org?.id || '',
      title: eventTitle,
      description: 'Mobilizing active citizens for representation and democratic discussions.',
      category: 'General Event',
      start_time: formattedDate,
      end_time: formattedDate,
      location: eventLocation,
      coordinates: null,
      capacity: 250
    });
    if (success) {
      setEventTitle('');
      setEventLocation('');
      setEventDate('');
    } else {
      alert('Error scheduling event: ' + error?.message);
    }
  };

  const handleUploadMedia = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mediaName || !mediaFile) return;
    const { success, error } = await uploadMediaItem(mediaFile, mediaName, mediaCategory);
    if (success) {
      setMediaName('');
      setMediaFile(null);
      
      // Reset the file input element visually
      const fileInput = document.getElementById('media-file') as HTMLInputElement;
      if (fileInput) fileInput.value = '';

      setMediaUploadSuccess(true);
      setTimeout(() => setMediaUploadSuccess(false), 3000);
    } else {
      alert('Error uploading media: ' + error?.message);
    }
  };

  const handleUpdateOrg = async (e: React.FormEvent) => {
    e.preventDefault();
    const { success, error } = await updateOrganization({
      name: orgName,
      short_name: orgShortName,
      description: orgDescription,
      website: orgWebsite,
      contact_email: orgEmail,
      contact_phone: orgPhone,
      primary_color: orgPrimary,
      secondary_color: orgSecondary
    });
    if (success) {
      setOrgSaveSuccess(true);
      setTimeout(() => setOrgSaveSuccess(false), 3000);
    } else {
      alert('Error updating organization: ' + error?.message);
    }
  };

  // Political Geography Submissions
  const handleAddStateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStateName || !newStateCode) return;
    const { success, error } = await addState({ name: newStateName, code: newStateCode, description: newStateDesc || null });
    if (success) {
    setNewStateName('');
    setNewStateCode('');
    setNewStateDesc('');
    } else {
      alert('Error: ' + error?.message);
    }
  };

  const handleAddDistrictSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDistName || !newDistCode || !newDistStateId) return;
    const { success, error } = await addSenatorialDistrict({
      state_id: newDistStateId,
      name: newDistName,
      code: newDistCode,
      description: newDistDesc || null
    });
    if (success) {
    setNewDistName('');
    setNewDistCode('');
    setNewDistDesc('');
    } else {
      alert('Error: ' + error?.message);
    }
  };

  const handleAddFederalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFedName || !newFedCode || !newFedStateId || !newFedDistId) return;
    const { success, error } = await addFederalConstituency({
      state_id: newFedStateId,
      senatorial_district_id: newFedDistId,
      name: newFedName,
      code: newFedCode,
      description: null
    });
    if (success) {
    setNewFedName('');
    setNewFedCode('');
    } else {
      alert('Error: ' + error?.message);
    }
  };

  const handleAddStateConstSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newScName || !newScCode || !newScStateId || !newScFedId) return;
    const { success, error } = await addStateConstituency({
      state_id: newScStateId,
      federal_constituency_id: newScFedId,
      name: newScName,
      code: newScCode,
      description: null
    });
    if (success) {
    setNewScName('');
    setNewScCode('');
    } else {
      alert('Error: ' + error?.message);
    }
  };

  const handleAddLgaSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLgaName || !newLgaCode || !newLgaStateId || !newLgaDistId) return;
    const { success, error } = await addLGA({
      state_id: newLgaStateId,
      senatorial_district_id: newLgaDistId,
      name: newLgaName,
      code: newLgaCode,
      description: newLgaDesc || null
    });
    if (success) {
    setNewLgaName('');
    setNewLgaCode('');
    setNewLgaDesc('');
    } else {
      alert('Error: ' + error?.message);
    }
  };

  const handleAddWardSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWardName || !newWardCode || !newWardStateId || !newWardLgaId) return;
    const { success, error } = await addWard({
      state_id: newWardStateId,
      lga_id: newWardLgaId,
      name: newWardName,
      code: newWardCode,
      description: null
    });
    if (success) {
    setNewWardName('');
    setNewWardCode('');
    } else {
      alert('Error: ' + error?.message);
    }
  };

  const handleAddEduSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEduName || !newEduCode || !newEduStateId || !newEduLgaId) return;
    const { success, error } = await addEducationalInstitution({
      state_id: newEduStateId,
      lga_id: newEduLgaId,
      ward_id: newEduWardId || null,
      name: newEduName,
      code: newEduCode,
      institution_type: newEduType,
      ownership: newEduOwnership,
      address: newEduAddress || '',
      latitude: null,
      longitude: null,
      website: newEduEmail || null,
      email: newEduEmail || null,
      phone: newEduPhone || null,
      description: newEduDesc || null,
      is_active: true
    });
    if (success) {
    setNewEduName('');
    setNewEduCode('');
    setNewEduAddress('');
    setNewEduEmail('');
    setNewEduPhone('');
    setNewEduDesc('');
    } else {
      alert('Error: ' + error?.message);
    }
  };

  const isAdmin = role !== UserRole.SUPPORTER;

  return (
    <div className="flex flex-col gap-6 text-left">
      
      {/* ----------------- SUPPORTER VIEW ----------------- */}
      {!isAdmin ? (
        <div className="flex flex-col gap-6 animate-fadeIn">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-100 dark:border-neutral-900 pb-5">
            <div>
              <h1 className="text-2xl font-display font-extrabold text-gray-950 dark:text-neutral-50 tracking-tight">
                Supporter Dashboard
              </h1>
              <p className="text-xs text-gray-500 dark:text-neutral-400 mt-1">
                Welcome back, {profile.full_name}. Thank you for powering the {organizations?.[0]?.name || 'Initiative'} pilot.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="success" className="font-mono text-[9px] tracking-widest uppercase">
                Supporter Profile Verified
              </Badge>
              <Button
                id="btn-sign-out"
                variant="outline"
                size="sm"
                onClick={() => signOut()}
                className="text-red-500 hover:text-red-600 border-red-100 dark:border-red-950 flex items-center gap-1.5"
              >
                <LogOut className="w-3.5 h-3.5" /> Sign Out
              </Button>
            </div>
          </div>

          {/* Supporter Stats & Details */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            
            {/* Left Column: Digital Supporter ID Card */}
            <div className="md:col-span-5 flex flex-col gap-4">
              <div className="w-full bg-gradient-to-br from-brand-green to-emerald-950 border-0 p-6 text-white text-left relative overflow-hidden rounded-2xl shadow-xl">
                {/* Overlay graphics */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none" />
                <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-brand-red/10 rounded-full blur-xl pointer-events-none" />
                
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-2">
                    <img src="/input_file_0.png" alt="Logo" className="h-6 w-6 object-contain" />
                    <span className="font-display text-[11px] font-extrabold tracking-wider uppercase">
                      Advocate Card
                    </span>
                  </div>
                  <Badge variant="success" className="bg-white/25 text-white border-0 text-[8px] font-mono tracking-widest">
                    OFFICIAL
                  </Badge>
                </div>

                {/* ID Identifier */}
                <div className="mb-10">
                  <p className="text-[9px] font-mono text-white/50 uppercase tracking-widest leading-none">
                    SUPPORTER SERIAL
                  </p>
                  <h2 className="text-xl font-mono font-bold tracking-wider mt-1.5">
                    NDV-{profile.id.substring(0, 8).toUpperCase()}
                  </h2>
                </div>

                {/* Name Details */}
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[9px] font-mono text-white/50 uppercase tracking-widest leading-none">
                      ADVOCATE NAME
                    </p>
                    <p className="text-xs font-semibold font-sans mt-1.5 uppercase tracking-wide">
                      {profile.full_name}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] font-mono text-white/50 uppercase tracking-widest leading-none">
                      REG DATE
                    </p>
                    <p className="text-[11px] font-mono mt-1.5 text-white/80">
                      {new Date(profile.created_at).toLocaleDateString('en-NG')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Supporter Actions card */}
              <Card className="p-5 flex flex-col gap-3.5">
                <h4 className="text-xs font-mono font-bold text-gray-400 dark:text-neutral-500 uppercase tracking-widest border-b border-gray-50 dark:border-neutral-800 pb-2">
                  Advocate Quicklinks
                </h4>
                <div className="flex flex-col gap-2.5">
                  <Button 
                    id="lnk-start-quiz"
                    variant="primary" 
                    size="sm" 
                    className="w-full text-center"
                    onClick={() => navigate('/quiz')}
                    leftIcon={<Trophy className="w-4 h-4" />}
                  >
                    Take Civic Quiz
                  </Button>
                  <Button 
                    id="lnk-view-candidates"
                    variant="outline" 
                    size="sm" 
                    className="w-full"
                    onClick={() => navigate('/candidates')}
                  >
                    Browse Candidates
                  </Button>
                </div>
              </Card>
            </div>

            {/* Right Column: Supporter Dashboard Overview & Achievements */}
            <div className="md:col-span-7 flex flex-col gap-6">
              
              {/* Stats highlights */}
              <div className="grid grid-cols-2 gap-4">
                <Card className="p-4 flex items-center gap-3">
                  <div className="h-9 w-9 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center flex-shrink-0">
                    <Trophy className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <p className="text-[9px] font-mono text-gray-400 dark:text-neutral-500 uppercase">QUIZ XP EARNED</p>
                    <p className="text-base font-mono font-bold text-gray-950 dark:text-neutral-50">350 XP</p>
                  </div>
                </Card>

                <Card className="p-4 flex items-center gap-3">
                  <div className="h-9 w-9 rounded-lg bg-brand-green/10 text-brand-green flex items-center justify-center flex-shrink-0">
                    <QrCode className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <p className="text-[9px] font-mono text-gray-400 dark:text-neutral-500 uppercase">REFERRED ADVOCATES</p>
                    <p className="text-base font-mono font-bold text-gray-950 dark:text-neutral-50">0 SUPPORTERS</p>
                  </div>
                </Card>
              </div>

              {/* Referrals & PVC Guide Info */}
              <Card className="p-5 flex flex-col gap-3">
                <h3 className="text-sm font-bold text-gray-950 dark:text-neutral-50 font-display">
                  Your Unique Referral Code
                </h3>
                <p className="text-xs text-gray-500 dark:text-neutral-400 leading-normal">
                  Share this link with your peers in {organizations?.[0]?.name || 'your region'} to register them as official supporters. Every signup boosts your standing on the leaderboards!
                </p>
                <div className="flex gap-2 mt-1">
                  <input
                    type="text"
                    readOnly
                    value={`${window.location.origin}/#/register?ref=REF-${profile.id.substring(0,6).toUpperCase()}`}
                    className="flex-1 rounded-lg border border-gray-200 dark:border-neutral-800 bg-gray-50 dark:bg-neutral-950 px-3 py-1.5 text-xs text-gray-600 dark:text-neutral-400 focus:outline-none font-mono"
                  />
                  <Button 
                    id="copy-ref-link"
                    variant="outline" 
                    size="sm" 
                    onClick={() => {
                      navigator.clipboard.writeText(`${window.location.origin}/#/register?ref=REF-${profile.id.substring(0,6).toUpperCase()}`);
                      alert('Referral link copied to clipboard!');
                    }}
                  >
                    Copy Link
                  </Button>
                </div>
              </Card>

              {/* Upcoming RSVP Calendar */}
              <Card className="p-5 flex flex-col gap-4">
                <div className="flex justify-between items-center border-b border-gray-50 dark:border-neutral-800 pb-3">
                  <h3 className="text-sm font-bold text-gray-950 dark:text-neutral-50 font-display">
                    Upcoming Townhalls
                  </h3>
                  <Button id="all-events" variant="ghost" size="sm" onClick={() => navigate('/events')} className="text-[11px] text-brand-green font-bold">
                    View Calendar
                  </Button>
                </div>
                
                {events.length === 0 ? (
                  <p className="text-xs text-gray-400 dark:text-neutral-500 py-3 text-center">No upcoming events listed.</p>
                ) : (
                  <div className="flex flex-col gap-3">
                    {events.slice(0, 2).map((evt) => (
                      <div key={evt.id} className="flex justify-between items-start border-b border-gray-50 dark:border-neutral-800/50 pb-3 last:border-0 last:pb-0">
                        <div>
                          <h4 className="text-xs font-bold text-gray-900 dark:text-neutral-100">{evt.title}</h4>
                          <p className="text-[10px] text-gray-400 mt-0.5">{evt.location}</p>
                        </div>
                        <Badge variant="neutral" className="font-mono text-[9px]">
                          {new Date(evt.start_time).toLocaleDateString('en-NG', { day: 'numeric', month: 'short' })}
                        </Badge>
                      </div>
                    ))}
                  </div>
                )}
              </Card>

            </div>
          </div>
        </div>
      ) : (
        
        // ----------------- ADMINISTRATOR VIEW -----------------
        <div className="animate-fadeIn">
          {/* Banner */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-100 dark:border-neutral-900 pb-5">
            <div>
              <h1 className="text-2xl font-display font-extrabold text-gray-950 dark:text-neutral-50 tracking-tight flex items-center gap-2">
                <ShieldCheck className="text-brand-green w-7 h-7" />
                Administrator Console
              </h1>
              <p className="text-xs text-gray-500 dark:text-neutral-400 mt-1">
                Sovereign constitutional control plane. Updates made here commit directly to Supabase storage tables.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="success" className="font-mono text-[9px] tracking-widest uppercase px-2.5 py-1">
                ROLE: {profile.role.toUpperCase()}
              </Badge>
              <Button
                id="btn-admin-signout"
                variant="outline"
                size="sm"
                onClick={() => signOut()}
                className="text-red-500 hover:text-red-600 border-red-100 dark:border-red-950 flex items-center gap-1.5"
              >
                <LogOut className="w-3.5 h-3.5" /> Sign Out
              </Button>
            </div>
          </div>

          {/* Expanded Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2 border-b border-gray-100 dark:border-neutral-900 mt-4 scrollbar-thin">
            {[
              { id: 'stats', label: 'SYS_METRICS', icon: Sparkles },
              { id: 'landing', label: 'LANDING_CMS', icon: Globe },
              { id: 'media', label: 'MEDIA_LIBRARY', icon: Image },
              { id: 'candidates', label: 'CANDIDATES', icon: Users },
              { id: 'articles', label: 'CIVIC_ARTICLES', icon: FileText },
              { id: 'events', label: 'EVENTS_CMS', icon: Calendar },
              { id: 'supporters', label: 'SUPPORTERS_DB', icon: Users },
              { id: 'org_settings', label: 'ORG_SETTINGS', icon: Settings },
              { id: 'political_geography', label: 'POLITICAL_GEOGRAPHY', icon: Map }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-2 text-xs font-bold font-mono rounded-lg transition-all border whitespace-nowrap cursor-pointer flex items-center gap-2
                    ${activeTab === tab.id 
                      ? 'bg-brand-green/10 text-brand-green border-brand-green/30 shadow-sm' 
                      : 'border-transparent text-gray-500 hover:text-gray-950 dark:hover:text-neutral-200'}`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab Contents */}
          <div className="mt-6">
            
            {/* 1. METRICS PANEL */}
            {activeTab === 'stats' && (
              <div className="flex flex-col gap-6 animate-fadeIn">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Card className="p-5 flex items-center gap-4">
                    <div className="h-10 w-10 rounded-xl bg-brand-green/10 text-brand-green flex items-center justify-center flex-shrink-0">
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono text-gray-400 dark:text-neutral-500 uppercase tracking-wider leading-none">
                        SUPPORTERS REGISTERED
                      </p>
                      <p className="text-xl font-mono font-bold text-gray-950 dark:text-neutral-50 mt-1">
                        {profiles.length.toLocaleString()}
                      </p>
                    </div>
                  </Card>

                  <Card className="p-5 flex items-center gap-4">
                    <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center flex-shrink-0">
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono text-gray-400 dark:text-neutral-500 uppercase tracking-wider leading-none">
                        ACTIVE CANDIDATES
                      </p>
                      <p className="text-xl font-mono font-bold text-gray-950 dark:text-neutral-50 mt-1">
                        {candidates.length.toLocaleString()}
                      </p>
                    </div>
                  </Card>

                  <Card className="p-5 flex items-center gap-4">
                    <div className="h-10 w-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center flex-shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono text-gray-400 dark:text-neutral-500 uppercase tracking-wider leading-none">
                        CIVIC ARTICLES
                      </p>
                      <p className="text-xl font-mono font-bold text-gray-950 dark:text-neutral-50 mt-1">
                        {articles.length}
                      </p>
                    </div>
                  </Card>

                  <Card className="p-5 flex items-center gap-4">
                    <div className="h-10 w-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono text-gray-400 dark:text-neutral-500 uppercase tracking-wider leading-none">
                        UPCOMING EVENTS
                      </p>
                      <p className="text-xl font-mono font-bold text-gray-950 dark:text-neutral-50 mt-1">
                        {events.length}
                      </p>
                    </div>
                  </Card>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="p-6 border-dashed border-gray-200 dark:border-neutral-800 flex flex-col gap-3">
                    <div className="flex items-start gap-3">
                      <Info className="w-5 h-5 text-brand-green flex-shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-sm font-bold text-gray-900 dark:text-neutral-100">
                          Sovereign Schema Audit: OK
                        </h3>
                        <p className="text-xs text-gray-500 dark:text-neutral-400 mt-1 leading-relaxed">
                          All entity layers matching Foundation pack specifications are currently hydrated in virtual memory storage. Realtime subscriptions are prepared on connection interfaces.
                        </p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6 border border-gray-100 dark:border-neutral-900 flex flex-col gap-2">
                    <h3 className="text-xs font-mono font-bold text-gray-400 dark:text-neutral-500 uppercase tracking-wider">
                      Constitutional DB Diagnostics
                    </h3>
                    <div className="grid grid-cols-2 gap-y-1 text-xs font-mono text-gray-600 dark:text-neutral-400 mt-2">
                      <span>States Loaded:</span> <span className="font-bold text-gray-950 dark:text-neutral-50">{states.length}</span>
                      <span>Senatorial Districts:</span> <span className="font-bold text-gray-950 dark:text-neutral-50">{senatorialDistricts.length}</span>
                      <span>Federal Constituencies:</span> <span className="font-bold text-gray-950 dark:text-neutral-50">{federalConstituencies.length}</span>
                      <span>State Constituencies:</span> <span className="font-bold text-gray-950 dark:text-neutral-50">{stateConstituencies.length}</span>
                      <span>Local Government Areas:</span> <span className="font-bold text-gray-950 dark:text-neutral-50">{lgas.length}</span>
                      <span>Wards Certified:</span> <span className="font-bold text-gray-950 dark:text-neutral-50">{wards.length}</span>
                      <span>Educational Campuses:</span> <span className="font-bold text-gray-950 dark:text-neutral-50">{educationalInstitutions.length}</span>
                    </div>
                  </Card>
                </div>
              </div>
            )}

            {/* 2. LANDING PAGE COPY */}
            {activeTab === 'landing' && (
              <Card className="p-6 sm:p-8 max-w-2xl animate-fadeIn">
                <h2 className="text-base font-bold text-gray-900 dark:text-neutral-100 mb-4 font-display flex items-center gap-2">
                  <Globe className="w-5 h-5 text-brand-green" /> Update Landing Page Copy
                </h2>

                <form onSubmit={handleUpdateLanding} className="flex flex-col gap-4">
                  <Input
                    id="hero-title-input"
                    label="Hero Main Title"
                    placeholder="Title copy"
                    value={heroTitle}
                    onChange={(e) => setHeroTitle(e.target.value)}
                  />

                  <div className="flex flex-col gap-1.5 text-left">
                    <label className="text-xs font-medium text-gray-700 dark:text-neutral-300">
                      Hero Subtitle
                    </label>
                    <textarea
                      value={heroSubtitle}
                      onChange={(e) => setHeroSubtitle(e.target.value)}
                      rows={3}
                      className="w-full rounded-lg border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3.5 py-2 text-sm text-gray-900 dark:text-neutral-100 placeholder-gray-400 focus:border-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green/20"
                    />
                  </div>

                  <Input
                    id="hero-cta-input"
                    label="CTA Button Label"
                    placeholder="e.g. Join the Movement"
                    value={heroCta}
                    onChange={(e) => setHeroCta(e.target.value)}
                  />

                  <div className="flex items-center justify-between gap-4 mt-2">
                    <Button type="submit" variant="primary">
                      Apply Updates
                    </Button>

                    {saveSuccess && (
                      <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                        <CheckCircle className="w-4 h-4" /> Live Landing Hydrated!
                      </span>
                    )}
                  </div>
                </form>
              </Card>
            )}

            {/* 3. MEDIA LIBRARY */}
            {activeTab === 'media' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fadeIn text-left">
                <div className="lg:col-span-4">
                  <Card className="p-6">
                    <h3 className="text-sm font-bold text-gray-950 dark:text-neutral-50 mb-4 font-display flex items-center gap-2">
                      <Plus className="w-4 h-4 text-brand-green" /> Register Asset
                    </h3>
                    <form onSubmit={handleUploadMedia} className="flex flex-col gap-4">
                      <Input
                        id="media-name"
                        label="Asset Name"
                        required
                        placeholder="e.g. Governor Profile Pic"
                        value={mediaName}
                        onChange={(e) => setMediaName(e.target.value)}
                      />
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="media-file" className="text-xs font-medium text-gray-700 dark:text-neutral-300">File Upload</label>
                        <input
                          id="media-file"
                          type="file"
                          required
                          onChange={(e) => setMediaFile(e.target.files?.[0] || null)}
                          className="w-full rounded-lg border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3.5 py-2 text-sm text-gray-900 dark:text-neutral-100"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-medium text-gray-700 dark:text-neutral-300">Category Scope</label>
                        <select
                          value={mediaCategory}
                          onChange={(e) => setMediaCategory(e.target.value as any)}
                          className="w-full rounded-lg border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3.5 py-2 text-sm text-gray-900 dark:text-neutral-100 placeholder-gray-400 focus:border-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green/20"
                        >
                          <option value="gallery">Photo Gallery</option>
                          <option value="logo">Brand Logos</option>
                          <option value="hero">Hero Illustrations</option>
                        </select>
                      </div>

                      <Button type="submit" variant="primary" className="w-full">
                        Register Image Asset
                      </Button>

                      {mediaUploadSuccess && (
                        <div className="text-xs text-emerald-600 font-semibold text-center flex items-center justify-center gap-1">
                          <CheckCircle className="w-3.5 h-3.5" /> Registered successfully!
                        </div>
                      )}
                    </form>
                  </Card>
                </div>

                <div className="lg:col-span-8 flex flex-col gap-4">
                  <div className="flex justify-between items-center px-1">
                    <h3 className="text-xs font-mono font-bold text-gray-400 dark:text-neutral-500 uppercase tracking-widest">
                      Registered Graphics Library ({mediaLibrary.length} Items)
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {mediaLibrary.map(item => (
                      <Card key={item.id} className="p-4 flex flex-col justify-between gap-3 overflow-hidden">
                        <div className="flex gap-3">
                          <img 
                            src={item.url} 
                            alt={item.name} 
                            className="w-16 h-16 rounded-lg object-cover bg-neutral-100 dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 flex-shrink-0"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=200&q=80';
                            }}
                          />
                          <div className="min-w-0">
                            <h4 className="text-xs font-bold text-gray-900 dark:text-neutral-100 truncate">{item.name}</h4>
                            <p className="text-[10px] font-mono text-neutral-500 truncate mt-1">{item.url}</p>
                            <Badge variant="neutral" className="text-[8px] font-mono uppercase mt-2">
                              {item.category}
                            </Badge>
                          </div>
                        </div>

                        <div className="flex gap-2 border-t border-gray-50 dark:border-neutral-900 pt-2.5">
                          <Button 
                            id={`copy-url-${item.id}`}
                            variant="ghost" 
                            size="sm" 
                            className="flex-1 text-[10px] font-mono"
                            onClick={() => {
                              navigator.clipboard.writeText(item.url);
                              alert('Direct URL copied to clipboard!');
                            }}
                          >
                            Copy URL
                          </Button>
                          <button
                            onClick={() => deleteMediaItem(item.id)}
                            className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* 4. CANDIDATES */}
            {activeTab === 'candidates' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fadeIn">
                {/* Form to add candidate */}
                <div className="lg:col-span-5">
                  <Card className="p-6">
                    <h3 className="text-sm font-bold text-gray-950 dark:text-neutral-50 mb-4 font-display">
                      Register Certified Candidate
                    </h3>
                    <form onSubmit={handleCreateCandidate} className="flex flex-col gap-4">
                      <Input
                        id="cand-name"
                        label="Candidate Name"
                        required
                        placeholder="Enter name"
                        value={candidateName}
                        onChange={(e) => setCandidateName(e.target.value)}
                      />
                      <div className="flex flex-col gap-1.5 text-left">
                        <label className="text-xs font-medium text-gray-700 dark:text-neutral-300">Office Scope</label>
                        <select
                          value={candidateOffice}
                          onChange={(e) => setCandidateOffice(e.target.value)}
                          className="w-full rounded-lg border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3.5 py-2 text-sm text-gray-900 dark:text-neutral-100 placeholder-gray-400 focus:border-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green/20"
                        >
                          <option value="" disabled>Select Office</option>
                          {offices.map((office) => (
                            <option key={office.id} value={office.id}>
                              {office.name} ({office.level})
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-medium text-gray-700 dark:text-neutral-300">Biography Summary</label>
                        <textarea
                          value={candidateBio}
                          onChange={(e) => setCandidateBio(e.target.value)}
                          rows={2}
                          className="w-full rounded-lg border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3.5 py-2 text-sm text-gray-900 dark:text-neutral-100 placeholder-gray-400 focus:border-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green/20"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-medium text-gray-700 dark:text-neutral-300">Campaign Manifesto Pledge</label>
                        <textarea
                          value={candidateManifesto}
                          onChange={(e) => setCandidateManifesto(e.target.value)}
                          rows={2}
                          className="w-full rounded-lg border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3.5 py-2 text-sm text-gray-900 dark:text-neutral-100 placeholder-gray-400 focus:border-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green/20"
                        />
                      </div>

                      <Button type="submit" variant="primary" className="w-full">
                        Commit Candidate Profile
                      </Button>
                    </form>
                  </Card>
                </div>

                {/* List and manage candidates */}
                <div className="lg:col-span-7 flex flex-col gap-3 text-left">
                  <h3 className="text-xs font-mono font-bold text-gray-400 dark:text-neutral-500 uppercase tracking-widest px-1">
                    Active Profiles ({candidates.length})
                  </h3>
                  {candidates.map((cand) => (
                    <Card key={cand.id} className="p-4 flex justify-between items-center gap-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={getMediaUrl(cand.photo_url, 'portrait')}
                          alt={cand.full_name}
                          referrerPolicy="no-referrer"
                          className="h-10 w-10 rounded-full object-cover bg-gray-100 border border-gray-100 dark:border-neutral-800"
                        />
                        <div>
                          <h4 className="text-xs font-bold text-gray-950 dark:text-neutral-50">
                            {cand.full_name}
                          </h4>
                          <Badge variant="neutral" className="text-[9px] font-mono mt-0.5">
                            {offices.find(o => o.id === cand.office_id)?.name || 'State Office'}
                          </Badge>
                        </div>
                      </div>
                      <button
                        onClick={() => deleteCandidate(cand.id)}
                        className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg cursor-pointer transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* 5. CIVIC ARTICLES */}
            {activeTab === 'articles' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fadeIn">
                {/* Create article */}
                <div className="lg:col-span-5">
                  <Card className="p-6">
                    <h3 className="text-sm font-bold text-gray-950 dark:text-neutral-50 mb-4 font-display">
                      Publish Civic Article
                    </h3>
                    <form onSubmit={handlePublishArticle} className="flex flex-col gap-4">
                      <Input
                        id="art-title"
                        label="Article Title"
                        required
                        placeholder="Enter article title"
                        value={articleTitle}
                        onChange={(e) => setArticleTitle(e.target.value)}
                      />
                      <div className="flex flex-col gap-1.5 text-left">
                        <label className="text-xs font-medium text-gray-700 dark:text-neutral-300">Category Tag</label>
                        <select
                          value={articleCategory}
                          onChange={(e) => setArticleCategory(e.target.value as any)}
                          className="w-full rounded-lg border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3.5 py-2 text-sm text-gray-900 dark:text-neutral-100 placeholder-gray-400 focus:border-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green/20"
                        >
                          <option value="constitution">The Constitution</option>
                          <option value="pvc">PVC Voter Guide</option>
                          <option value="youth">Youth Participation</option>
                          <option value="women">Women & Demographics</option>
                          <option value="news">Local Press Bulletin</option>
                        </select>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-medium text-gray-700 dark:text-neutral-300">Article Content</label>
                        <textarea
                          value={articleBody}
                          onChange={(e) => setArticleBody(e.target.value)}
                          rows={5}
                          required
                          placeholder="Type civic article paragraphs..."
                          className="w-full rounded-lg border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3.5 py-2 text-sm text-gray-900 dark:text-neutral-100 placeholder-gray-400 focus:border-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green/20"
                        />
                      </div>

                      <Button type="submit" variant="primary" className="w-full">
                        Publish to Civic Hub
                      </Button>
                    </form>
                  </Card>
                </div>

                {/* List articles */}
                <div className="lg:col-span-7 flex flex-col gap-3 text-left">
                  <h3 className="text-xs font-mono font-bold text-gray-400 dark:text-neutral-500 uppercase tracking-widest px-1">
                    Published Articles ({articles.length})
                  </h3>
                  {articles.map((art) => (
                    <Card key={art.id} className="p-4 flex justify-between items-center gap-4">
                      <div>
                        <h4 className="text-xs font-bold text-gray-950 dark:text-neutral-50">
                          {art.title}
                        </h4>
                        <span className="text-[10px] font-mono text-gray-400 mt-1 block">
                          Category: <span className="uppercase text-brand-green font-semibold">{art.category}</span>
                        </span>
                      </div>
                      <button
                        onClick={() => deleteArticle(art.id)}
                        className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg cursor-pointer transition-colors flex-shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* 6. EVENTS SCHEDULER */}
            {activeTab === 'events' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fadeIn">
                {/* Create event */}
                <div className="lg:col-span-5">
                  <Card className="p-6">
                    <h3 className="text-sm font-bold text-gray-950 dark:text-neutral-50 mb-4 font-display">
                      Schedule Civic Event
                    </h3>
                    <form onSubmit={handlePublishEvent} className="flex flex-col gap-4">
                      <Input
                        id="evt-title"
                        label="Event Title"
                        required
                        placeholder={`e.g. ${organizations?.[0]?.name || 'Local'} Chapter Town Hall`}
                        value={eventTitle}
                        onChange={(e) => setEventTitle(e.target.value)}
                      />
                      <Input
                        id="evt-location"
                        label="Location / Meeting Link"
                        required
                        placeholder={`e.g. ${organizations?.[0]?.name || 'Regional'} Civic Center, or Zoom Link`}
                        value={eventLocation}
                        onChange={(e) => setEventLocation(e.target.value)}
                      />
                      <Input
                        id="evt-date"
                        label="Date and Time"
                        required
                        type="datetime-local"
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                      />

                      <Button type="submit" variant="primary" className="w-full">
                        Schedule and Broadcast
                      </Button>
                    </form>
                  </Card>
                </div>

                {/* List events */}
                <div className="lg:col-span-7 flex flex-col gap-3 text-left">
                  <h3 className="text-xs font-mono font-bold text-gray-400 dark:text-neutral-500 uppercase tracking-widest px-1">
                    Upcoming Events ({events.length})
                  </h3>
                  {events.map((evt) => (
                    <Card key={evt.id} className="p-4 flex justify-between items-center gap-4">
                      <div>
                        <h4 className="text-xs font-bold text-gray-950 dark:text-neutral-50">
                          {evt.title}
                        </h4>
                        <span className="text-[10px] font-mono text-gray-400 mt-1 block">
                          {evt.location} • {new Date(evt.start_time).toLocaleDateString('en-NG')}
                        </span>
                      </div>
                      <button
                        onClick={() => deleteEvent(evt.id)}
                        className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg cursor-pointer transition-colors flex-shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {/* 7. SUPPORTERS DIRECTORY */}
            {activeTab === 'supporters' && (
              <div className="flex flex-col gap-6 animate-fadeIn text-left">
                {/* Search & Filter bar */}
                <Card className="p-4 flex flex-col md:flex-row gap-4 justify-between items-center bg-gray-50/50 dark:bg-neutral-900/40">
                  <div className="relative w-full md:w-96">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 pointer-events-none">
                      <Search className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      placeholder="Search advocates by name or phone..."
                      value={supporterSearch}
                      onChange={(e) => setSupporterSearch(e.target.value)}
                      className="w-full pl-9 rounded-lg border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 px-3 py-2 text-xs text-gray-900 dark:text-neutral-100 placeholder-gray-400 focus:border-brand-green focus:outline-none"
                    />
                  </div>

                  <div className="flex gap-2.5 w-full md:w-auto">
                    <select
                      value={supporterRoleFilter}
                      onChange={(e) => setSupporterRoleFilter(e.target.value)}
                      className="rounded-lg border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 px-3 py-1.5 text-xs text-gray-900 dark:text-neutral-100 focus:outline-none cursor-pointer"
                    >
                      <option value="ALL">All Roles</option>
                      <option value={UserRole.SUPPORTER}>Supporters Only</option>
                      <option value={UserRole.VOLUNTEER_COORDINATOR}>Campus Coordinators</option>
                      <option value={UserRole.PLATFORM_ADMIN}>Super Administrators</option>
                    </select>

                    <select
                      value={supporterStatusFilter}
                      onChange={(e) => setSupporterStatusFilter(e.target.value)}
                      className="rounded-lg border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 px-3 py-1.5 text-xs text-gray-900 dark:text-neutral-100 focus:outline-none cursor-pointer"
                    >
                      <option value="ALL">All Statuses</option>
                      <option value="active">Active Accounts</option>
                      <option value="suspended">Suspended Accounts</option>
                    </select>
                  </div>
                </Card>

                {/* Supporters Listing */}
                <div className="flex flex-col gap-3">
                  {profiles
                    .filter(p => {
                      const matchesSearch = p.full_name?.toLowerCase().includes(supporterSearch.toLowerCase()) || 
                                            p.phone?.includes(supporterSearch);
                      const matchesRole = supporterRoleFilter === 'ALL' || p.role === supporterRoleFilter;
                      const matchesStatus = supporterStatusFilter === 'ALL' || p.status === supporterStatusFilter;
                      return matchesSearch && matchesRole && matchesStatus;
                    })
                    .map(supp => (
                      <Card key={supp.id} className="p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div className="flex items-start gap-3">
                          <div className="h-9 w-9 rounded-full bg-brand-green/10 text-brand-green flex items-center justify-center font-bold text-sm uppercase">
                            {supp.full_name?.substring(0, 2)}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="text-xs font-bold text-gray-900 dark:text-neutral-100">{supp.full_name}</h4>
                              <Badge variant={supp.role === UserRole.SUPPORTER ? 'neutral' : 'success'} className="text-[8px] font-mono uppercase tracking-wider">
                                {supp.role}
                              </Badge>
                              {supp.status === 'suspended' && (
                                <Badge variant="neutral" className="bg-red-500/10 text-red-500 border-red-500/20 text-[8px] font-mono">
                                  SUSPENDED
                                </Badge>
                              )}
                            </div>
                            <p className="text-[10px] font-mono text-gray-400 mt-1">
                              Phone: {supp.phone || 'N/A'} • Joined: {new Date(supp.created_at).toLocaleDateString('en-NG')}
                            </p>
                          </div>
                        </div>

                        {/* Supporter controls */}
                        <div className="flex items-center gap-2 w-full sm:w-auto border-t sm:border-t-0 pt-2 sm:pt-0">
                          {supp.role === UserRole.SUPPORTER ? (
                            <Button
                              id={`promote-${supp.id}`}
                              variant="outline"
                              size="sm"
                              className="text-[10px] font-mono"
                              onClick={() => updateProfileRole(supp.id, UserRole.VOLUNTEER_COORDINATOR)}
                            >
                              PROMOTE_TO_COORDINATOR
                            </Button>
                          ) : (
                            <Button
                              id={`demote-${supp.id}`}
                              variant="outline"
                              size="sm"
                              className="text-[10px] font-mono"
                              onClick={() => updateProfileRole(supp.id, UserRole.SUPPORTER)}
                            >
                              DEMOTE_TO_SUPPORTER
                            </Button>
                          )}

                          {supp.status === 'active' ? (
                            <button
                              onClick={() => updateProfileStatus(supp.id, 'suspended')}
                              className="px-2.5 py-1 text-[10px] font-mono font-bold border border-red-200 dark:border-red-950/40 hover:bg-red-50 dark:hover:bg-red-950/10 text-red-500 rounded-lg cursor-pointer transition-colors"
                            >
                              SUSPEND
                            </button>
                          ) : (
                            <button
                              onClick={() => updateProfileStatus(supp.id, 'active')}
                              className="px-2.5 py-1 text-[10px] font-mono font-bold border border-emerald-200 dark:border-emerald-950/40 hover:bg-emerald-50 dark:hover:bg-emerald-950/10 text-emerald-500 rounded-lg cursor-pointer transition-colors"
                            >
                              ACTIVATE
                            </button>
                          )}
                        </div>
                      </Card>
                    ))}
                </div>
              </div>
            )}

            {/* 8. ORGANIZATION SETTINGS */}
            {activeTab === 'org_settings' && (
              <div className="max-w-2xl animate-fadeIn text-left">
                <Card className="p-6 sm:p-8">
                  <h2 className="text-base font-bold text-gray-900 dark:text-neutral-100 mb-5 font-display flex items-center gap-2">
                    <Settings className="w-5 h-5 text-brand-green" /> Organization Configuration
                  </h2>

                  <form onSubmit={handleUpdateOrg} className="flex flex-col gap-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Input
                        id="org-full-name"
                        label="Organization Legal Name"
                        required
                        value={orgName}
                        onChange={(e) => setOrgName(e.target.value)}
                      />
                      <Input
                        id="org-short-name"
                        label="Abbreviation / Code"
                        required
                        value={orgShortName}
                        onChange={(e) => setOrgShortName(e.target.value)}
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-medium text-gray-700 dark:text-neutral-300">Mission Description</label>
                      <textarea
                        rows={3}
                        value={orgDescription}
                        onChange={(e) => setOrgDescription(e.target.value)}
                        className="w-full rounded-lg border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3.5 py-2 text-sm text-gray-900 dark:text-neutral-100 placeholder-gray-400 focus:border-brand-green focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <Input
                        id="org-website"
                        label="Official Website URL"
                        placeholder="https://..."
                        value={orgWebsite}
                        onChange={(e) => setOrgWebsite(e.target.value)}
                      />
                      <Input
                        id="org-email"
                        label="Support Email"
                        value={orgEmail}
                        onChange={(e) => setOrgEmail(e.target.value)}
                      />
                      <Input
                        id="org-phone"
                        label=" горячая линия (Hotline Phone)"
                        value={orgPhone}
                        onChange={(e) => setOrgPhone(e.target.value)}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Input
                        id="org-primary-color"
                        label="Primary Palette Hex"
                        value={orgPrimary}
                        onChange={(e) => setOrgPrimary(e.target.value)}
                      />
                      <Input
                        id="org-secondary-color"
                        label="Secondary Palette Hex"
                        value={orgSecondary}
                        onChange={(e) => setOrgSecondary(e.target.value)}
                      />
                    </div>

                    <div className="flex items-center justify-between gap-4 mt-2">
                      <Button type="submit" variant="primary">
                        Commit Org Configuration
                      </Button>

                      {orgSaveSuccess && (
                        <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 animate-pulse">
                          <CheckCircle className="w-4 h-4" /> Live settings updated!
                        </span>
                      )}
                    </div>
                  </form>
                </Card>
              </div>
            )}

            {/* 9. POLITICAL GEOGRAPHY CMS */}
            {activeTab === 'political_geography' && (
              <div className="flex flex-col gap-6 animate-fadeIn text-left">
                
                {/* Geographic selector bar */}
                <div className="flex gap-1 overflow-x-auto pb-1.5 border-b border-gray-100 dark:border-neutral-900">
                  {[
                    { id: 'state', label: 'STATES', icon: MapPin },
                    { id: 'district', label: 'SEN_DISTRICTS', icon: Map },
                    { id: 'federal', label: 'FED_CONSTITUENCIES', icon: Award },
                    { id: 'state_const', label: 'STATE_CONSTITUENCIES', icon: Award },
                    { id: 'lga', label: 'LGAS', icon: MapPin },
                    { id: 'ward', label: 'WARD_DISTRICTS', icon: Map },
                    { id: 'campus', label: 'CAMPUS_CHAPTERS', icon: School }
                  ].map(tab => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setGeoTab(tab.id as any)}
                        className={`px-3 py-1.5 text-[11px] font-bold font-mono rounded-lg transition-all border whitespace-nowrap cursor-pointer flex items-center gap-1.5
                          ${geoTab === tab.id 
                            ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 border-transparent' 
                            : 'border-transparent text-gray-500 hover:text-gray-950 dark:hover:text-neutral-200'}`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* Grid container with Form in left col, Records list in right col */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* LEFT COLUMN: ADDITION FORM */}
                  <div className="lg:col-span-4">
                    <Card className="p-5 flex flex-col gap-4">
                      <h3 className="text-xs font-mono font-bold text-gray-400 dark:text-neutral-500 uppercase tracking-widest border-b border-gray-50 dark:border-neutral-900 pb-2 flex items-center gap-1.5">
                        <Plus className="w-4 h-4 text-brand-green" /> ADD_NEW_{geoTab.toUpperCase()}
                      </h3>

                      {geoTab === 'state' && (
                        <form onSubmit={handleAddStateSubmit} className="flex flex-col gap-4">
                          <Input id="st-name" label="State Name" required placeholder="State Name" value={newStateName} onChange={(e) => setNewStateName(e.target.value)} />
                          <Input id="st-code" label="ISO Code" required placeholder="e.g. ISO-01" value={newStateCode} onChange={(e) => setNewStateCode(e.target.value)} />
                          <Input id="st-desc" label="Description" placeholder="Pilot territory" value={newStateDesc} onChange={(e) => setNewStateDesc(e.target.value)} />
                          <Button type="submit" variant="primary" className="w-full">Register State</Button>
                        </form>
                      )}

                      {geoTab === 'district' && (
                        <form onSubmit={handleAddDistrictSubmit} className="flex flex-col gap-4">
                          <div className="flex flex-col gap-1 text-xs">
                            <label className="font-semibold text-gray-700 dark:text-neutral-300">Parent State</label>
                            <select value={newDistStateId} onChange={(e) => setNewDistStateId(e.target.value)} className="rounded-lg border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-2 text-sm text-gray-900 dark:text-neutral-100">
                              {states.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                            </select>
                          </div>
                          <Input id="dist-name" label="District Name" required placeholder="North" value={newDistName} onChange={(e) => setNewDistName(e.target.value)} />
                          <Input id="dist-code" label="District Code" required placeholder="e.g. DIST-1" value={newDistCode} onChange={(e) => setNewDistCode(e.target.value)} />
                          <Input id="dist-desc" label="Description" placeholder="Senator district" value={newDistDesc} onChange={(e) => setNewDistDesc(e.target.value)} />
                          <Button type="submit" variant="primary" className="w-full">Register District</Button>
                        </form>
                      )}

                      {geoTab === 'federal' && (
                        <form onSubmit={handleAddFederalSubmit} className="flex flex-col gap-4">
                          <div className="flex flex-col gap-1 text-xs">
                            <label className="font-semibold text-gray-700 dark:text-neutral-300">Parent State</label>
                            <select value={newFedStateId} onChange={(e) => setNewFedStateId(e.target.value)} className="rounded-lg border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-2 text-sm text-gray-900 dark:text-neutral-100">
                              {states.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                            </select>
                          </div>
                          <div className="flex flex-col gap-1 text-xs">
                            <label className="font-semibold text-gray-700 dark:text-neutral-300">Parent Senatorial District</label>
                            <select value={newFedDistId} onChange={(e) => setNewFedDistId(e.target.value)} className="rounded-lg border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-2 text-sm text-gray-900 dark:text-neutral-100">
                              {senatorialDistricts.map(sd => <option key={sd.id} value={sd.id}>{sd.name}</option>)}
                            </select>
                          </div>
                          <Input id="fed-name" label="Federal Constituency Name" required placeholder="Oshimili Federal Constituency" value={newFedName} onChange={(e) => setNewFedName(e.target.value)} />
                          <Input id="fed-code" label="Constituency Code" required placeholder="FED-OSH" value={newFedCode} onChange={(e) => setNewFedCode(e.target.value)} />
                          <Button type="submit" variant="primary" className="w-full">Register Federal Constituency</Button>
                        </form>
                      )}

                      {geoTab === 'state_const' && (
                        <form onSubmit={handleAddStateConstSubmit} className="flex flex-col gap-4">
                          <div className="flex flex-col gap-1 text-xs">
                            <label className="font-semibold text-gray-700 dark:text-neutral-300">Parent State</label>
                            <select value={newScStateId} onChange={(e) => setNewScStateId(e.target.value)} className="rounded-lg border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-2 text-sm text-gray-900 dark:text-neutral-100">
                              {states.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                            </select>
                          </div>
                          <div className="flex flex-col gap-1 text-xs">
                            <label className="font-semibold text-gray-700 dark:text-neutral-300">Parent Federal Constituency</label>
                            <select value={newScFedId} onChange={(e) => setNewScFedId(e.target.value)} className="rounded-lg border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-2 text-sm text-gray-900 dark:text-neutral-100">
                              {federalConstituencies.map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
                            </select>
                          </div>
                          <Input id="sc-name" label="State Constituency Name" required placeholder="Oshimili South Constituency" value={newScName} onChange={(e) => setNewScName(e.target.value)} />
                          <Input id="sc-code" label="Constituency Code" required placeholder="e.g. SC-01" value={newScCode} onChange={(e) => setNewScCode(e.target.value)} />
                          <Button type="submit" variant="primary" className="w-full">Register State Assembly</Button>
                        </form>
                      )}

                      {geoTab === 'lga' && (
                        <form onSubmit={handleAddLgaSubmit} className="flex flex-col gap-4">
                          <div className="flex flex-col gap-1 text-xs">
                            <label className="font-semibold text-gray-700 dark:text-neutral-300">Parent State</label>
                            <select value={newLgaStateId} onChange={(e) => setNewLgaStateId(e.target.value)} className="rounded-lg border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-2 text-sm text-gray-900 dark:text-neutral-100">
                              {states.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                            </select>
                          </div>
                          <div className="flex flex-col gap-1 text-xs">
                            <label className="font-semibold text-gray-700 dark:text-neutral-300">Senatorial District</label>
                            <select value={newLgaDistId} onChange={(e) => setNewLgaDistId(e.target.value)} className="rounded-lg border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-2 text-sm text-gray-900 dark:text-neutral-100">
                              {senatorialDistricts.map(sd => <option key={sd.id} value={sd.id}>{sd.name}</option>)}
                            </select>
                          </div>
                          <Input id="lga-name" label="LGA Name" required placeholder="Oshimili South" value={newLgaName} onChange={(e) => setNewLgaName(e.target.value)} />
                          <Input id="lga-code" label="LGA Code" required placeholder="e.g. LGA-01" value={newLgaCode} onChange={(e) => setNewLgaCode(e.target.value)} />
                          <Input id="lga-desc" label="Description" placeholder="Regional LGA" value={newLgaDesc} onChange={(e) => setNewLgaDesc(e.target.value)} />
                          <Button type="submit" variant="primary" className="w-full">Register LGA</Button>
                        </form>
                      )}

                      {geoTab === 'ward' && (
                        <form onSubmit={handleAddWardSubmit} className="flex flex-col gap-4">
                          <div className="flex flex-col gap-1 text-xs">
                            <label className="font-semibold text-gray-700 dark:text-neutral-300">Parent State</label>
                            <select value={newWardStateId} onChange={(e) => setNewWardStateId(e.target.value)} className="rounded-lg border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-2 text-sm text-gray-900 dark:text-neutral-100">
                              {states.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                            </select>
                          </div>
                          <div className="flex flex-col gap-1 text-xs">
                            <label className="font-semibold text-gray-700 dark:text-neutral-300">Parent LGA</label>
                            <select value={newWardLgaId} onChange={(e) => setNewWardLgaId(e.target.value)} className="rounded-lg border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-2 text-sm text-gray-900 dark:text-neutral-100">
                              {lgas.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                            </select>
                          </div>
                          <Input id="ward-name" label="Ward Name" required placeholder="e.g. Ward 01" value={newWardName} onChange={(e) => setNewWardName(e.target.value)} />
                          <Input id="ward-code" label="Ward Number/Code" required placeholder="05" value={newWardCode} onChange={(e) => setNewWardCode(e.target.value)} />
                          <Button type="submit" variant="primary" className="w-full">Register Ward</Button>
                        </form>
                      )}

                      {geoTab === 'campus' && (
                        <form onSubmit={handleAddEduSubmit} className="flex flex-col gap-4">
                          <div className="grid grid-cols-2 gap-3">
                            <div className="flex flex-col gap-1 text-[10px]">
                              <label className="font-semibold text-gray-700 dark:text-neutral-300">LGA Parent</label>
                              <select value={newEduLgaId} onChange={(e) => setNewEduLgaId(e.target.value)} className="rounded-lg border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-2 text-xs text-gray-900 dark:text-neutral-100">
                                {lgas.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                              </select>
                            </div>
                            <div className="flex flex-col gap-1 text-[10px]">
                              <label className="font-semibold text-gray-700 dark:text-neutral-300">Ward Parent</label>
                              <select value={newEduWardId} onChange={(e) => setNewEduWardId(e.target.value)} className="rounded-lg border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-2 text-xs text-gray-900 dark:text-neutral-100">
                                {wards.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
                              </select>
                            </div>
                          </div>
                          <Input id="edu-name" label="Institution Campus Name" required placeholder="State University (Main Campus)" value={newEduName} onChange={(e) => setNewEduName(e.target.value)} />
                          <Input id="edu-code" label="Institution Code" required placeholder="e.g. EDU-01" value={newEduCode} onChange={(e) => setNewEduCode(e.target.value)} />
                          <div className="grid grid-cols-2 gap-3 text-[10px]">
                            <div className="flex flex-col gap-1">
                              <label className="font-semibold text-gray-700 dark:text-neutral-300">Type</label>
                              <select value={newEduType} onChange={(e) => setNewEduType(e.target.value as any)} className="rounded-lg border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-2 text-xs text-gray-900 dark:text-neutral-100">
                                <option value="university">University</option>
                                <option value="polytechnic">Polytechnic</option>
                                <option value="college_of_education">College of Edu</option>
                              </select>
                            </div>
                            <div className="flex flex-col gap-1">
                              <label className="font-semibold text-gray-700 dark:text-neutral-300">Ownership</label>
                              <select value={newEduOwnership} onChange={(e) => setNewEduOwnership(e.target.value as any)} className="rounded-lg border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-2 text-xs text-gray-900 dark:text-neutral-100">
                                <option value="state">State</option>
                                <option value="federal">Federal</option>
                                <option value="private">Private</option>
                              </select>
                            </div>
                          </div>
                          <Input id="edu-addr" label="Street Address" placeholder="Koka Junction Expressway" value={newEduAddress} onChange={(e) => setNewEduAddress(e.target.value)} />
                          <Input id="edu-desc" label="Short Description" placeholder="Active Campus Chapter" value={newEduDesc} onChange={(e) => setNewEduDesc(e.target.value)} />
                          <Button type="submit" variant="primary" className="w-full">Register Chapter Campus</Button>
                        </form>
                      )}
                    </Card>
                  </div>

                  {/* RIGHT COLUMN: ACTIVE DATABASE LISTING */}
                  <div className="lg:col-span-8 flex flex-col gap-3">
                    <h4 className="text-xs font-mono font-bold text-gray-400 dark:text-neutral-500 uppercase tracking-widest px-1">
                      ACTIVE_{geoTab.toUpperCase()}_RECORDS
                    </h4>

                    {geoTab === 'state' && (
                      <div className="flex flex-col gap-2">
                        {states.map(st => (
                          <Card key={st.id} className="p-3.5 flex justify-between items-center text-xs">
                            <div>
                              <p className="font-bold text-gray-900 dark:text-neutral-100">{st.name}</p>
                              <p className="font-mono text-[10px] text-gray-400 mt-1">Code: {st.code} • ID: {st.id}</p>
                            </div>
                            <button onClick={() => deleteState(st.id)} className="p-1 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded cursor-pointer">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </Card>
                        ))}
                      </div>
                    )}

                    {geoTab === 'district' && (
                      <div className="flex flex-col gap-2">
                        {senatorialDistricts.map(sd => (
                          <Card key={sd.id} className="p-3.5 flex justify-between items-center text-xs">
                            <div>
                              <p className="font-bold text-gray-900 dark:text-neutral-100">{sd.name}</p>
                              <p className="font-mono text-[10px] text-gray-400 mt-1">District Code: {sd.code} • State Ref: {sd.state_id}</p>
                            </div>
                            <button onClick={() => deleteSenatorialDistrict(sd.id)} className="p-1 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded cursor-pointer">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </Card>
                        ))}
                      </div>
                    )}

                    {geoTab === 'federal' && (
                      <div className="flex flex-col gap-2">
                        {federalConstituencies.map(fc => (
                          <Card key={fc.id} className="p-3.5 flex justify-between items-center text-xs">
                            <div>
                              <p className="font-bold text-gray-900 dark:text-neutral-100">{fc.name}</p>
                              <p className="font-mono text-[10px] text-gray-400 mt-1">Constituency Code: {fc.code} • State Ref: {fc.state_id}</p>
                            </div>
                            <button onClick={() => deleteFederalConstituency(fc.id)} className="p-1 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded cursor-pointer">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </Card>
                        ))}
                      </div>
                    )}

                    {geoTab === 'state_const' && (
                      <div className="flex flex-col gap-2">
                        {stateConstituencies.map(sc => (
                          <Card key={sc.id} className="p-3.5 flex justify-between items-center text-xs">
                            <div>
                              <p className="font-bold text-gray-900 dark:text-neutral-100">{sc.name}</p>
                              <p className="font-mono text-[10px] text-gray-400 mt-1">Assembly Code: {sc.code} • Federal Constituency Ref: {sc.federal_constituency_id}</p>
                            </div>
                            <button onClick={() => deleteStateConstituency(sc.id)} className="p-1 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded cursor-pointer">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </Card>
                        ))}
                      </div>
                    )}

                    {geoTab === 'lga' && (
                      <div className="flex flex-col gap-2">
                        {lgas.map(l => (
                          <Card key={l.id} className="p-3.5 flex justify-between items-center text-xs">
                            <div>
                              <p className="font-bold text-gray-900 dark:text-neutral-100">{l.name}</p>
                              <p className="font-mono text-[10px] text-gray-400 mt-1">LGA Code: {l.code} • Senatorial district Ref: {l.senatorial_district_id}</p>
                            </div>
                            <button onClick={() => deleteLGA(l.id)} className="p-1 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded cursor-pointer">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </Card>
                        ))}
                      </div>
                    )}

                    {geoTab === 'ward' && (
                      <div className="flex flex-col gap-2">
                        {wards.map(w => (
                          <Card key={w.id} className="p-3.5 flex justify-between items-center text-xs">
                            <div>
                              <p className="font-bold text-gray-900 dark:text-neutral-100">{w.name}</p>
                              <p className="font-mono text-[10px] text-gray-400 mt-1">Ward Number/Code: {w.code} • LGA Parent: {w.lga_id}</p>
                            </div>
                            <button onClick={() => deleteWard(w.id)} className="p-1 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded cursor-pointer">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </Card>
                        ))}
                      </div>
                    )}

                    {geoTab === 'campus' && (
                      <div className="flex flex-col gap-2">
                        {educationalInstitutions.map(ei => (
                          <Card key={ei.id} className="p-3.5 flex justify-between items-center text-xs">
                            <div>
                              <p className="font-bold text-gray-900 dark:text-neutral-100 flex items-center gap-1.5">
                                <School className="w-4 h-4 text-brand-green" />
                                {ei.name}
                              </p>
                              <p className="font-mono text-[10px] text-gray-400 mt-1">
                                Campus Code: {ei.code} • Ownership: <span className="uppercase text-brand-green font-semibold">{ei.ownership}</span> • LGA parent: {ei.lga_id}
                              </p>
                              {ei.address && <p className="text-[10px] text-gray-400 mt-1 italic">Address: {ei.address}</p>}
                            </div>
                            <button onClick={() => deleteEducationalInstitution(ei.id)} className="p-1 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded cursor-pointer">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </Card>
                        ))}
                      </div>
                    )}

                  </div>

                </div>

              </div>
            )}

          </div>
        </div>
      )}
    </div>
  );
}
