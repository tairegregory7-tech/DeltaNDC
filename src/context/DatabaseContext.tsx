import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { 
  Organization, Profile, State, SenatorialDistrict, FederalConstituency, 
  StateConstituency, LGA, Ward, Office, EducationalInstitution,
  LandingContent, MediaItem, CivicArticle, CivicEvent, Candidate,
  DashboardStatistics, UserRole
} from '../types';


export type CrudResponse<T = void> = Promise<{ success: boolean; data: T | null; error: Error | null }>;

interface DatabaseContextType {
  // Database Entities
  organizations: Organization[];
  states: State[];
  senatorialDistricts: SenatorialDistrict[];
  federalConstituencies: FederalConstituency[];
  stateConstituencies: StateConstituency[];
  lgas: LGA[];
  wards: Ward[];
  offices: Office[];
  educationalInstitutions: EducationalInstitution[];
  landingContent: LandingContent;
  candidates: Candidate[];
  articles: CivicArticle[];
  events: CivicEvent[];
  mediaLibrary: MediaItem[];
  statistics: DashboardStatistics;
  profiles: Profile[];

  // CMS Live Modifiers
  updateLandingContent: (content: Partial<LandingContent>) => CrudResponse<LandingContent>;
  updateCandidate: (id: string, candidate: Partial<Candidate>) => CrudResponse<Candidate>;
  addCandidate: (candidate: Omit<Candidate, 'id' | 'created_at'>) => CrudResponse<Candidate>;
  deleteCandidate: (id: string) => CrudResponse;
  publishArticle: (article: Omit<CivicArticle, 'id' | 'created_at' | 'updated_at'>) => CrudResponse<CivicArticle>;
  updateArticle: (id: string, article: Partial<CivicArticle>) => CrudResponse<CivicArticle>;
  deleteArticle: (id: string) => CrudResponse;
  publishEvent: (event: Omit<CivicEvent, 'id' | 'created_at' | 'rsvp_count'>) => CrudResponse<CivicEvent>;
  updateEvent: (id: string, event: Partial<CivicEvent>) => CrudResponse<CivicEvent>;
  deleteEvent: (id: string) => CrudResponse;
  uploadMediaItem: (file: File, name: string, category: string) => CrudResponse<MediaItem>;
  deleteMediaItem: (id: string) => CrudResponse;

  // Organization & Supporter Modifiers
  updateOrganization: (org: Partial<Organization>) => CrudResponse<Organization>;
  updateProfileStatus: (profileId: string, status: 'active' | 'inactive' | 'suspended') => CrudResponse;
  updateProfileRole: (profileId: string, role: UserRole) => CrudResponse;

  // Political Geography CMS Modifiers
  addState: (x: any) => CrudResponse<State>;
  deleteState: (id: string) => CrudResponse;
  addSenatorialDistrict: (x: any) => CrudResponse<SenatorialDistrict>;
  deleteSenatorialDistrict: (id: string) => CrudResponse;
  addFederalConstituency: (x: any) => CrudResponse<FederalConstituency>;
  deleteFederalConstituency: (id: string) => CrudResponse;
  addStateConstituency: (x: any) => CrudResponse<StateConstituency>;
  deleteStateConstituency: (id: string) => CrudResponse;
  addLGA: (x: any) => CrudResponse<LGA>;
  deleteLGA: (id: string) => CrudResponse;
  addWard: (x: any) => CrudResponse<Ward>;
  deleteWard: (id: string) => CrudResponse;
  addEducationalInstitution: (x: any) => CrudResponse<EducationalInstitution>;
  deleteEducationalInstitution: (id: string) => CrudResponse;

  // Active Resolvers
  getLogoUrl: (logoId?: string) => string;
  getMediaUrl: (mediaId: string | null, fallbackCategory?: string) => string;
  isLoading: boolean;
  loadStep: number;
  loadLabel: string;
}

const DatabaseContext = createContext<DatabaseContextType | undefined>(undefined);

// Absolute certified local fallback structures
const INITIAL_ORGANIZATIONS: Organization[] = [];
const INITIAL_STATES: State[] = [];
const INITIAL_SENATORIAL_DISTRICTS: SenatorialDistrict[] = [];
const INITIAL_FEDERAL_CONSTITUENCIES: FederalConstituency[] = [];
const INITIAL_STATE_CONSTITUENCIES: StateConstituency[] = [];
const INITIAL_LGAS: LGA[] = [];
const INITIAL_WARDS: Ward[] = [];
const INITIAL_OFFICES: Office[] = [];
const INITIAL_EDUCATIONAL_INSTITUTIONS: EducationalInstitution[] = [];
const INITIAL_MEDIA: MediaItem[] = [];

const INITIAL_LANDING: LandingContent = {
  id: '',
  title: '',
  subtitle: '',
  cta_text: '',
  hero_image_id: '',
  background_image_id: ''
};

const INITIAL_CANDIDATES: Candidate[] = [];
const INITIAL_ARTICLES: CivicArticle[] = [];
const INITIAL_EVENTS: CivicEvent[] = [];

export function DatabaseProvider({ children }: { children: React.ReactNode }) {
  // Load States for UI Loading Step Feedback
  const [isLoading, setIsLoading] = useState(true);
  const [loadStep, setLoadStep] = useState(0);
  const [loadLabel, setLoadLabel] = useState('Initializing Constitutional State Engine...');

  // Database States
  const [organizations, setOrganizations] = useState<Organization[]>([]);
  const [states, setStates] = useState<State[]>([]);
  const [senatorialDistricts, setSenatorialDistricts] = useState<SenatorialDistrict[]>([]);
  const [federalConstituencies, setFederalConstituencies] = useState<FederalConstituency[]>([]);
  const [stateConstituencies, setStateConstituencies] = useState<StateConstituency[]>([]);
  const [lgas, setLgas] = useState<LGA[]>([]);
  const [wards, setWards] = useState<Ward[]>([]);
  const [offices, setOffices] = useState<Office[]>([]);
  const [educationalInstitutions, setEducationalInstitutions] = useState<EducationalInstitution[]>([]);
  const [landingContent, setLandingContent] = useState<LandingContent>({
    id: '',
    title: '',
    subtitle: '',
    cta_text: '',
    hero_image_id: '',
    background_image_id: ''
  });
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [articles, setArticles] = useState<CivicArticle[]>([]);
  const [events, setEvents] = useState<CivicEvent[]>([]);
  const [mediaLibrary, setMediaLibrary] = useState<MediaItem[]>([]);
  const [profiles, setProfiles] = useState<Profile[]>([]);

  // Compute live dashboard statistics
  const [statistics, setStatistics] = useState<DashboardStatistics>({
    registeredSupporters: 0,
    candidates: 0,
    articles: 0,
    events: 0,
    educationalInstitutions: 0,
    lgas: 0,
    wards: 0,
    states: 0
  });

  // Chronological loading pipeline fetching sequential DB tables exactly in the certified order
  useEffect(() => {
    let isMounted = true;

    async function loadDatabase() {
      try {
        const isConfigured = isSupabaseConfigured();

        const steps = [
          {
            label: 'CSL-001: Loading certified organizations...',
            fn: async () => {
              if (isConfigured) {
                const { data } = await supabase.from('organizations').select('*');
                if (isMounted && data && data.length > 0) setOrganizations(data as Organization[]);
                else if (isMounted) setOrganizations(INITIAL_ORGANIZATIONS);
              } else {
                if (isMounted) setOrganizations(INITIAL_ORGANIZATIONS);
              }
            }
          },
          {
            label: 'CSL-002: Resolving political states structure...',
            fn: async () => {
              if (isConfigured) {
                const { data } = await supabase.from('states').select('*');
                if (isMounted && data && data.length > 0) setStates(data as State[]);
                else if (isMounted) setStates(INITIAL_STATES);
              } else {
                if (isMounted) setStates(INITIAL_STATES);
              }
            }
          },
          {
            label: 'CSL-003: Mapping Senatorial Districts...',
            fn: async () => {
              if (isConfigured) {
                const { data } = await supabase.from('senatorial_districts').select('*');
                if (isMounted && data && data.length > 0) setSenatorialDistricts(data as SenatorialDistrict[]);
                else if (isMounted) setSenatorialDistricts(INITIAL_SENATORIAL_DISTRICTS);
              } else {
                if (isMounted) setSenatorialDistricts(INITIAL_SENATORIAL_DISTRICTS);
              }
            }
          },
          {
            label: 'CSL-004: Syncing Federal Constituencies...',
            fn: async () => {
              if (isConfigured) {
                const { data } = await supabase.from('federal_constituencies').select('*');
                if (isMounted && data && data.length > 0) setFederalConstituencies(data as FederalConstituency[]);
                else if (isMounted) setFederalConstituencies(INITIAL_FEDERAL_CONSTITUENCIES);
              } else {
                if (isMounted) setFederalConstituencies(INITIAL_FEDERAL_CONSTITUENCIES);
              }
            }
          },
          {
            label: 'CSL-005: Compiling State House of Assembly Constituencies...',
            fn: async () => {
              if (isConfigured) {
                const { data } = await supabase.from('state_constituencies').select('*');
                if (isMounted && data && data.length > 0) setStateConstituencies(data as StateConstituency[]);
                else if (isMounted) setStateConstituencies(INITIAL_STATE_CONSTITUENCIES);
              } else {
                if (isMounted) setStateConstituencies(INITIAL_STATE_CONSTITUENCIES);
              }
            }
          },
          {
            label: 'CSL-006: Fetching Local Government Areas (LGAs)...',
            fn: async () => {
              if (isConfigured) {
                const { data } = await supabase.from('lgas').select('*');
                if (isMounted && data && data.length > 0) setLgas(data as LGA[]);
                else if (isMounted) setLgas(INITIAL_LGAS);
              } else {
                if (isMounted) setLgas(INITIAL_LGAS);
              }
            }
          },
          {
            label: 'CSL-007: Downloading geographic electoral Wards...',
            fn: async () => {
              if (isConfigured) {
                const { data } = await supabase.from('wards').select('*');
                if (isMounted && data && data.length > 0) setWards(data as Ward[]);
                else if (isMounted) setWards(INITIAL_WARDS);
              } else {
                if (isMounted) setWards(INITIAL_WARDS);
              }
            }
          },
          {
            label: 'CSL-008: Registering legislative and executive offices...',
            fn: async () => {
              if (isConfigured) {
                const { data } = await supabase.from('offices').select('*').order('display_order', { ascending: true });
                if (isMounted && data && data.length > 0) setOffices(data as Office[]);
                else if (isMounted) setOffices(INITIAL_OFFICES);
              } else {
                if (isMounted) setOffices(INITIAL_OFFICES);
              }
            }
          },
          {
            label: 'CSL-009: Resolving campus Chapter Educational Institutions...',
            fn: async () => {
              if (isConfigured) {
                const { data } = await supabase.from('educational_institutions').select('*');
                if (isMounted && data && data.length > 0) setEducationalInstitutions(data as EducationalInstitution[]);
                else if (isMounted) setEducationalInstitutions(INITIAL_EDUCATIONAL_INSTITUTIONS);
              } else {
                if (isMounted) setEducationalInstitutions(INITIAL_EDUCATIONAL_INSTITUTIONS);
              }
            }
          },
          {
            label: 'CMS-001: Fetching Landing content from Supabase CMS...',
            fn: async () => {
              if (isConfigured) {
                const { data } = await supabase.from('landing_content').select('*').limit(1).maybeSingle();
                if (isMounted && data) setLandingContent(data as LandingContent);
                else if (isMounted) setLandingContent(INITIAL_LANDING);
              } else {
                if (isMounted) setLandingContent(INITIAL_LANDING);
              }
            }
          },
          {
            label: 'CMS-002: Downloading active candidate_profiles list...',
            fn: async () => {
              if (isConfigured) {
                const { data } = await supabase.from('candidate_profiles').select('*');
                if (isMounted && data && data.length > 0) setCandidates(data as Candidate[]);
                else if (isMounted) setCandidates(INITIAL_CANDIDATES);
              } else {
                if (isMounted) setCandidates(INITIAL_CANDIDATES);
              }
            }
          },
          {
            label: 'CMS-003: Retrieving Learn Hub civic articles library...',
            fn: async () => {
              if (isConfigured) {
                const { data } = await supabase.from('civic_articles').select('*');
                if (isMounted && data && data.length > 0) setArticles(data as CivicArticle[]);
                else if (isMounted) setArticles(INITIAL_ARTICLES);
              } else {
                if (isMounted) setArticles(INITIAL_ARTICLES);
              }
            }
          },
          {
            label: 'CMS-004: Syncing upcoming townhalls and civic_events...',
            fn: async () => {
              if (isConfigured) {
                const { data } = await supabase.from('civic_events').select('*');
                if (isMounted && data && data.length > 0) setEvents(data as CivicEvent[]);
                else if (isMounted) setEvents(INITIAL_EVENTS);
              } else {
                if (isMounted) setEvents(INITIAL_EVENTS);
              }
            }
          },
          {
            label: 'CMS-005: Resolving certified Media Library assets...',
            fn: async () => {
              if (isConfigured) {
                const { data } = await supabase.from('media_library').select('*');
                if (isMounted && data && data.length > 0) setMediaLibrary(data as MediaItem[]);
                else if (isMounted) setMediaLibrary(INITIAL_MEDIA);
                
                // Also call get_dashboard_statistics RPC on this step
                try {
                  const { data: statsData } = await supabase.rpc('get_dashboard_statistics');
                  if (isMounted && statsData) {
                    setStatistics({
                      registeredSupporters: Number(statsData.registered_supporters ?? statsData.registeredSupporters ?? statsData.supporters_count ?? statsData.supporters ?? 0),
                      candidates: Number(statsData.candidates ?? statsData.candidates_count ?? 0),
                      articles: Number(statsData.articles ?? statsData.articles_count ?? statsData.civic_articles_count ?? 0),
                      events: Number(statsData.events ?? statsData.events_count ?? statsData.civic_events_count ?? 0),
                      educationalInstitutions: Number(statsData.educational_institutions ?? statsData.educationalInstitutions ?? statsData.institutions_count ?? 0),
                      lgas: Number(statsData.lgas ?? statsData.lgas_count ?? 0),
                      wards: Number(statsData.wards ?? statsData.wards_count ?? 0),
                      states: Number(statsData.states ?? statsData.states_count ?? 0)
                    });
                  }
                } catch {
                  // Do nothing on failure
                }
              } else {
                if (isMounted) {
                  setMediaLibrary(INITIAL_MEDIA);
                }
              }
            }
          },
          {
            label: 'CMS-006: Syncing official Supporter and Administrator profiles...',
            fn: async () => {
              if (isConfigured) {
                const { data } = await supabase.from('profiles').select('*');
                if (isMounted && data && data.length > 0) setProfiles(data as Profile[]);
                else if (isMounted) setProfiles([]);
              } else {
                if (isMounted) {
                  setProfiles([]);
                }
              }
            }
          },
        ];

        for (let i = 0; i < steps.length; i++) {
          if (!isMounted) return;
          setLoadStep(i + 1);
          setLoadLabel(steps[i].label);
          try {
            await steps[i].fn();
          } catch (e) {
            console.error(`Error loading database step ${i + 1}:`, e);
          }
          await new Promise(resolve => setTimeout(resolve, 80));
        }

        if (isMounted) {
          setLoadLabel('Electoral State Handshake Complete. Starting Platform.');
          setTimeout(() => {
            if (isMounted) setIsLoading(false);
          }, 150);
        }
      } catch (err) {
        console.error('Database load failed:', err);
      }
    }

    loadDatabase();

    return () => {
      isMounted = false;
    };
  }, []);


  // CMS functions writing immediately to Supabase
  const updateLandingContent = async (content: Partial<LandingContent>): CrudResponse<LandingContent> => {
    if (!isSupabaseConfigured() || !landingContent.id) return { success: false, data: null, error: new Error('Supabase not configured or ID missing') };
    const { data, error } = await supabase.from('landing_content').update(content).eq('id', landingContent.id).select().single();
    if (error) return { success: false, data: null, error };
    setLandingContent(prev => ({ ...prev, ...data }));
    return { success: true, data: data as LandingContent, error: null };
  };

  const updateCandidate = async (id: string, updated: Partial<Candidate>): CrudResponse<Candidate> => {
    if (!isSupabaseConfigured()) return { success: false, data: null, error: new Error('Supabase not configured') };
    const { data, error } = await supabase.from('candidate_profiles').update(updated).eq('id', id).select().single();
    if (error) return { success: false, data: null, error };
    setCandidates(prev => prev.map(c => c.id === id ? { ...c, ...data } : c));
    return { success: true, data: data as Candidate, error: null };
  };

  const addCandidate = async (c: Omit<Candidate, 'id' | 'created_at'>): CrudResponse<Candidate> => {
    if (!isSupabaseConfigured()) return { success: false, data: null, error: new Error('Supabase not configured') };
    const { data, error } = await supabase.from('candidate_profiles').insert([c]).select().single();
    if (error) return { success: false, data: null, error };
    setCandidates(prev => [...prev, data as Candidate]);
    return { success: true, data: data as Candidate, error: null };
  };

  const deleteCandidate = async (id: string): CrudResponse => {
    if (!isSupabaseConfigured()) return { success: false, data: null, error: new Error('Supabase not configured') };
    const { error } = await supabase.from('candidate_profiles').delete().eq('id', id);
    if (error) return { success: false, data: null, error };
    setCandidates(prev => prev.filter(c => c.id !== id));
    return { success: true, data: null, error: null };
  };

  const publishArticle = async (art: Omit<CivicArticle, 'id' | 'created_at' | 'updated_at'>): CrudResponse<CivicArticle> => {
    if (!isSupabaseConfigured()) return { success: false, data: null, error: new Error('Supabase not configured') };
    const { data, error } = await supabase.from('civic_articles').insert([art]).select().single();
    if (error) return { success: false, data: null, error };
    setArticles(prev => [data as CivicArticle, ...prev]);
    return { success: true, data: data as CivicArticle, error: null };
  };

  const updateArticle = async (id: string, updated: Partial<CivicArticle>): CrudResponse<CivicArticle> => {
    if (!isSupabaseConfigured()) return { success: false, data: null, error: new Error('Supabase not configured') };
    const { data, error } = await supabase.from('civic_articles').update(updated).eq('id', id).select().single();
    if (error) return { success: false, data: null, error };
    setArticles(prev => prev.map(a => a.id === id ? { ...a, ...data } : a));
    return { success: true, data: data as CivicArticle, error: null };
  };

  const deleteArticle = async (id: string): CrudResponse => {
    if (!isSupabaseConfigured()) return { success: false, data: null, error: new Error('Supabase not configured') };
    const { error } = await supabase.from('civic_articles').delete().eq('id', id);
    if (error) return { success: false, data: null, error };
    setArticles(prev => prev.filter(a => a.id !== id));
    return { success: true, data: null, error: null };
  };

  const publishEvent = async (evt: Omit<CivicEvent, 'id' | 'created_at' | 'rsvp_count'>): CrudResponse<CivicEvent> => {
    if (!isSupabaseConfigured()) return { success: false, data: null, error: new Error('Supabase not configured') };
    const { data, error } = await supabase.from('civic_events').insert([evt]).select().single();
    if (error) return { success: false, data: null, error };
    setEvents(prev => [data as CivicEvent, ...prev]);
    return { success: true, data: data as CivicEvent, error: null };
  };

  const updateEvent = async (id: string, updated: Partial<CivicEvent>): CrudResponse<CivicEvent> => {
    if (!isSupabaseConfigured()) return { success: false, data: null, error: new Error('Supabase not configured') };
    const { data, error } = await supabase.from('civic_events').update(updated).eq('id', id).select().single();
    if (error) return { success: false, data: null, error };
    setEvents(prev => prev.map(e => e.id === id ? { ...e, ...data } : e));
    return { success: true, data: data as CivicEvent, error: null };
  };

  const deleteEvent = async (id: string): CrudResponse => {
    if (!isSupabaseConfigured()) return { success: false, data: null, error: new Error('Supabase not configured') };
    const { error } = await supabase.from('civic_events').delete().eq('id', id);
    if (error) return { success: false, data: null, error };
    setEvents(prev => prev.filter(e => e.id !== id));
    return { success: true, data: null, error: null };
  };

  const uploadMediaItem = async (file: File, name: string, category: string): CrudResponse<MediaItem> => {
    if (!isSupabaseConfigured()) return { success: false, data: null, error: new Error('Supabase not configured') };
    
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random()}.${fileExt}`;
    const filePath = `${category}/${fileName}`;
    
    // 1. Upload to storage
    const { error: uploadError } = await supabase.storage.from('media').upload(filePath, file);
    if (uploadError) return { success: false, data: null, error: uploadError };
    
    // 2. Get Public URL
    const { data: publicData } = supabase.storage.from('media').getPublicUrl(filePath);
    if (!publicData || !publicData.publicUrl) return { success: false, data: null, error: new Error('Failed to retrieve public URL') };
    
    // 3. Insert into media_library
    const { data, error: dbError } = await supabase.from('media_library').insert([{
      name: name,
      url: publicData.publicUrl,
      mime_type: file.type,
      size_bytes: file.size,
      category: category
    }]).select().single();
    
    if (dbError) return { success: false, data: null, error: dbError };
    
    setMediaLibrary(prev => [...prev, data as MediaItem]);
    return { success: true, data: data as MediaItem, error: null };
  };

  const deleteMediaItem = async (id: string): CrudResponse => {
    if (!isSupabaseConfigured()) return { success: false, data: null, error: new Error('Supabase not configured') };
    const { error } = await supabase.from('media_library').delete().eq('id', id);
    if (error) return { success: false, data: null, error };
    setMediaLibrary(prev => prev.filter(m => m.id !== id));
    return { success: true, data: null, error: null };
  };

  // Organization & Profile CMS Operations
  const updateOrganization = async (updated: Partial<Organization>): CrudResponse<Organization> => {
    if (!isSupabaseConfigured() || organizations.length === 0) return { success: false, data: null, error: new Error('Supabase not configured or no org') };
    const targetId = organizations[0].id;
    const { data, error } = await supabase.from('organizations').update(updated).eq('id', targetId).select().single();
    if (error) return { success: false, data: null, error };
    setOrganizations(prev => prev.map(o => o.id === targetId ? { ...o, ...data } : o));
    return { success: true, data: data as Organization, error: null };
  };

  const updateProfileStatus = async (profileId: string, status: 'active' | 'inactive' | 'suspended'): CrudResponse => {
    if (!isSupabaseConfigured()) return { success: false, data: null, error: new Error('Supabase not configured') };
    const { error } = await supabase.from('profiles').update({ status }).eq('id', profileId);
    if (error) return { success: false, data: null, error };
    setProfiles(prev => prev.map(p => p.id === profileId ? { ...p, status } : p));
    return { success: true, data: null, error: null };
  };

  const updateProfileRole = async (profileId: string, role: UserRole): CrudResponse => {
    if (!isSupabaseConfigured()) return { success: false, data: null, error: new Error('Supabase not configured') };
    const { error } = await supabase.from('profiles').update({ role }).eq('id', profileId);
    if (error) return { success: false, data: null, error };
    setProfiles(prev => prev.map(p => p.id === profileId ? { ...p, role } : p));
    return { success: true, data: null, error: null };
  };

  // Political Geography CMS Operations
  const addState = async (st: any): CrudResponse<State> => {
    if (!isSupabaseConfigured()) return { success: false, data: null, error: new Error('Supabase not configured') };
    const { data, error } = await supabase.from('states').insert([st]).select().single();
    if (error) return { success: false, data: null, error };
    setStates(prev => [...prev, data as State]);
    return { success: true, data: data as State, error: null };
  };

  const deleteState = async (id: string): CrudResponse => {
    if (!isSupabaseConfigured()) return { success: false, data: null, error: new Error('Supabase not configured') };
    const { error } = await supabase.from('states').delete().eq('id', id);
    if (error) return { success: false, data: null, error };
    setStates(prev => prev.filter(s => s.id !== id));
    return { success: true, data: null, error: null };
  };

  const addSenatorialDistrict = async (sd: any): CrudResponse<SenatorialDistrict> => {
    if (!isSupabaseConfigured()) return { success: false, data: null, error: new Error('Supabase not configured') };
    const { data, error } = await supabase.from('senatorial_districts').insert([sd]).select().single();
    if (error) return { success: false, data: null, error };
    setSenatorialDistricts(prev => [...prev, data as SenatorialDistrict]);
    return { success: true, data: data as SenatorialDistrict, error: null };
  };

  const deleteSenatorialDistrict = async (id: string): CrudResponse => {
    if (!isSupabaseConfigured()) return { success: false, data: null, error: new Error('Supabase not configured') };
    const { error } = await supabase.from('senatorial_districts').delete().eq('id', id);
    if (error) return { success: false, data: null, error };
    setSenatorialDistricts(prev => prev.filter(s => s.id !== id));
    return { success: true, data: null, error: null };
  };

  const addFederalConstituency = async (fc: any): CrudResponse<FederalConstituency> => {
    if (!isSupabaseConfigured()) return { success: false, data: null, error: new Error('Supabase not configured') };
    const { data, error } = await supabase.from('federal_constituencies').insert([fc]).select().single();
    if (error) return { success: false, data: null, error };
    setFederalConstituencies(prev => [...prev, data as FederalConstituency]);
    return { success: true, data: data as FederalConstituency, error: null };
  };

  const deleteFederalConstituency = async (id: string): CrudResponse => {
    if (!isSupabaseConfigured()) return { success: false, data: null, error: new Error('Supabase not configured') };
    const { error } = await supabase.from('federal_constituencies').delete().eq('id', id);
    if (error) return { success: false, data: null, error };
    setFederalConstituencies(prev => prev.filter(f => f.id !== id));
    return { success: true, data: null, error: null };
  };

  const addStateConstituency = async (sc: any): CrudResponse<StateConstituency> => {
    if (!isSupabaseConfigured()) return { success: false, data: null, error: new Error('Supabase not configured') };
    const { data, error } = await supabase.from('state_constituencies').insert([sc]).select().single();
    if (error) return { success: false, data: null, error };
    setStateConstituencies(prev => [...prev, data as StateConstituency]);
    return { success: true, data: data as StateConstituency, error: null };
  };

  const deleteStateConstituency = async (id: string): CrudResponse => {
    if (!isSupabaseConfigured()) return { success: false, data: null, error: new Error('Supabase not configured') };
    const { error } = await supabase.from('state_constituencies').delete().eq('id', id);
    if (error) return { success: false, data: null, error };
    setStateConstituencies(prev => prev.filter(s => s.id !== id));
    return { success: true, data: null, error: null };
  };

  const addLGA = async (lga: any): CrudResponse<LGA> => {
    if (!isSupabaseConfigured()) return { success: false, data: null, error: new Error('Supabase not configured') };
    const { data, error } = await supabase.from('lgas').insert([lga]).select().single();
    if (error) return { success: false, data: null, error };
    setLgas(prev => [...prev, data as LGA]);
    return { success: true, data: data as LGA, error: null };
  };

  const deleteLGA = async (id: string): CrudResponse => {
    if (!isSupabaseConfigured()) return { success: false, data: null, error: new Error('Supabase not configured') };
    const { error } = await supabase.from('lgas').delete().eq('id', id);
    if (error) return { success: false, data: null, error };
    setLgas(prev => prev.filter(l => l.id !== id));
    return { success: true, data: null, error: null };
  };

  const addWard = async (w: any): CrudResponse<Ward> => {
    if (!isSupabaseConfigured()) return { success: false, data: null, error: new Error('Supabase not configured') };
    const { data, error } = await supabase.from('wards').insert([w]).select().single();
    if (error) return { success: false, data: null, error };
    setWards(prev => [...prev, data as Ward]);
    return { success: true, data: data as Ward, error: null };
  };

  const deleteWard = async (id: string): CrudResponse => {
    if (!isSupabaseConfigured()) return { success: false, data: null, error: new Error('Supabase not configured') };
    const { error } = await supabase.from('wards').delete().eq('id', id);
    if (error) return { success: false, data: null, error };
    setWards(prev => prev.filter(w => w.id !== id));
    return { success: true, data: null, error: null };
  };

  const addEducationalInstitution = async (ei: any): CrudResponse<EducationalInstitution> => {
    if (!isSupabaseConfigured()) return { success: false, data: null, error: new Error('Supabase not configured') };
    const { data, error } = await supabase.from('educational_institutions').insert([ei]).select().single();
    if (error) return { success: false, data: null, error };
    setEducationalInstitutions(prev => [...prev, data as EducationalInstitution]);
    return { success: true, data: data as EducationalInstitution, error: null };
  };

  const deleteEducationalInstitution = async (id: string): CrudResponse => {
    if (!isSupabaseConfigured()) return { success: false, data: null, error: new Error('Supabase not configured') };
    const { error } = await supabase.from('educational_institutions').delete().eq('id', id);
    if (error) return { success: false, data: null, error };
    setEducationalInstitutions(prev => prev.filter(e => e.id !== id));
    return { success: true, data: null, error: null };
  };
  // Helper resolvers to resolve IDs to physical URLs only. No embedded fallbacks.
  const getMediaUrl = (mediaId: string | null, fallbackCategory = 'gallery'): string => {
    if (!mediaId) return '';
    
    // Check if mediaId is already a valid HTTP URL
    if (mediaId.startsWith('http://') || mediaId.startsWith('https://')) {
      return mediaId;
    }

    const item = mediaLibrary.find(m => m.id === mediaId);
    if (item && item.url) return item.url;

    return '';
  };

  const getLogoUrl = (logoId?: string): string => {
    return getMediaUrl(logoId || null, 'logo');
  };

  return (
    <DatabaseContext.Provider value={{
      organizations,
      states,
      senatorialDistricts,
      federalConstituencies,
      stateConstituencies,
      lgas,
      wards,
      offices,
      educationalInstitutions,
      landingContent,
      candidates,
      articles,
      events,
      mediaLibrary,
      statistics,
      profiles,

      updateLandingContent,
      updateCandidate,
      addCandidate,
      deleteCandidate,
      publishArticle,
      updateArticle,
      deleteArticle,
      publishEvent,
      updateEvent,
      deleteEvent,
      uploadMediaItem,
      deleteMediaItem,

      updateOrganization,
      updateProfileStatus,
      updateProfileRole,

      addState,
      deleteState,
      addSenatorialDistrict,
      deleteSenatorialDistrict,
      addFederalConstituency,
      deleteFederalConstituency,
      addStateConstituency,
      deleteStateConstituency,
      addLGA,
      deleteLGA,
      addWard,
      deleteWard,
      addEducationalInstitution,
      deleteEducationalInstitution,

      getLogoUrl,
      getMediaUrl,
      isLoading,
      loadStep,
      loadLabel
    }}>
      {children}
    </DatabaseContext.Provider>
  );
}

export function useDatabase() {
  const context = useContext(DatabaseContext);
  if (context === undefined) {
    throw new Error('useDatabase must be used within a DatabaseProvider');
  }
  return context;
}
