/**
 * Delta State NDC 5/5 Support Initiative - Certified Entity Schema Types
 * Derived from House of Oroh Constitutional Schema Library (CSL)
 * Immutable Foundation Layer Contracts
 */

export enum UserRole {
  PLATFORM_ADMIN = 'platform_admin',
  ORGANIZATION_ADMIN = 'organization_admin',
  CAMPAIGN_MANAGER = 'campaign_manager',
  CONTENT_EDITOR = 'content_editor',
  VOLUNTEER_COORDINATOR = 'volunteer_coordinator',
  CAMPUS_AMBASSADOR = 'campus_ambassador',
  SUPPORTER = 'supporter',
}

export enum OrganizationStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended',
  ARCHIVED = 'archived',
}

export enum PVCStatus {
  REGISTERED_WITH_PVC = 'registered_with_pvc',
  REGISTERED_NO_PVC = 'registered_no_pvc',
  NOT_REGISTERED = 'not_registered',
}

// CSL-001: Organizations
export interface Organization {
  id: string; // UUID Primary Key
  name: string;
  short_name: string | null;
  slug: string; // Unique URL Slug
  organization_type: string; // Party, NGO, Campaign, Student Union, etc.
  description: string | null;
  logo_url: string | null;
  website: string | null;
  primary_color: string | null; // Defaults to #008751 (Nigeria Green)
  secondary_color: string | null; // Defaults to #FFFFFF
  contact_email: string | null;
  contact_phone: string | null;
  status: OrganizationStatus;
  created_at: string;
  updated_at: string;
}

// CSL-002: Profiles
export interface Profile {
  id: string; // References auth.users(id)
  organization_id: string; // References organizations(id)
  full_name: string;
  phone: string | null;
  avatar_url: string | null;
  role: UserRole;
  status: 'active' | 'inactive' | 'suspended';
  created_at: string;
  updated_at: string;
}

// CSL-003: States
export interface State {
  id: string; // UUID Primary Key
  name: string; // e.g., Delta State
  code: string; // e.g., DT
  description: string | null;
  created_at: string;
  updated_at: string;
}

// CSL-004: Senatorial Districts
export interface SenatorialDistrict {
  id: string;
  state_id: string; // References states(id)
  name: string; // e.g., Delta North
  code: string; // e.g., DN
  description: string | null;
  created_at: string;
  updated_at: string;
}

// CSL-005: Federal Constituencies
export interface FederalConstituency {
  id: string;
  state_id: string; // References states(id)
  senatorial_district_id: string; // References senatorial_districts(id)
  name: string;
  code: string;
  description: string | null;
  created_at: string;
  updated_at: string;
}

// CSL-006: State Constituencies
export interface StateConstituency {
  id: string;
  state_id: string; // References states(id)
  federal_constituency_id: string; // References federal_constituencies(id)
  name: string;
  code: string;
  description: string | null;
  created_at: string;
  updated_at: string;
}

// CSL-007: LGAs (Local Government Areas)
export interface LGA {
  id: string;
  state_id: string; // References states(id)
  senatorial_district_id: string; // References senatorial_districts(id)
  name: string;
  code: string;
  description: string | null;
  created_at: string;
  updated_at: string;
}

// CSL-008: Wards
export interface Ward {
  id: string;
  state_id: string; // References states(id)
  lga_id: string; // References lgas(id)
  name: string;
  code: string;
  description: string | null;
  created_at: string;
  updated_at: string;
}

// CSL-009: Offices
export interface Office {
  id: string;
  name: string; // Official Office Name (President, Governor, Senator, Representative, Chairman, Councillor)
  code: string; // Short Office Code (PRES, GOV, SEN, REP, HOA, CHAIR, COUN)
  level: 'national' | 'state' | 'senatorial' | 'federal_constituency' | 'state_constituency' | 'lga' | 'ward';
  scope: 'government' | 'party' | 'association';
  description: string | null;
  display_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// CSL-010: Educational Institutions
export interface EducationalInstitution {
  id: string;
  state_id: string; // References states(id)
  lga_id: string; // References lgas(id)
  ward_id: string | null; // Optional references wards(id)
  name: string;
  code: string; // Unique school code
  institution_type: 'university' | 'polytechnic' | 'college_of_education' | 'secondary' | 'other';
  ownership: 'federal' | 'state' | 'private';
  address: string | null;
  latitude: number | null;
  longitude: number | null;
  website: string | null;
  email: string | null;
  phone: string | null;
  description: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// Civic Engagement Primitives
export interface Candidate {
  id: string;
  organization_id: string;
  office_id: string;
  full_name: string;
  photo_url: string | null;
  biography: string | null;
  manifesto: string | null;
  achievements: string[] | null;
  videos: string[] | null;
  is_active: boolean;
  created_at: string;
}

export interface CivicEvent {
  id: string;
  organization_id: string;
  title: string;
  description: string | null;
  category: string; // Town Hall, Campus, Rally, Training, etc.
  start_time: string;
  end_time: string;
  location: string;
  coordinates: { latitude: number; longitude: number } | null;
  rsvp_count: number;
  capacity: number | null;
  created_at: string;
}

export interface QuizCategory {
  id: string;
  name: string;
  description: string | null;
  icon: string | null;
}

export interface QuizQuestion {
  id: string;
  category_id: string;
  question_text: string;
  question_type: 'multiple_choice' | 'true_false' | 'image' | 'scenario' | 'timed';
  points: number;
  explanation: string | null;
  options: { id: string; option_text: string; is_correct: boolean }[];
}

export interface LeaderboardEntry {
  profile_id: string;
  full_name: string;
  avatar_url: string | null;
  xp_points: number;
  badges_count: number;
  rank: number;
  category: 'volunteers' | 'campuses' | 'lgas' | 'referrers' | 'quiz';
}

export interface LandingContent {
  id: string;
  title: string;
  subtitle: string;
  cta_text: string;
  hero_image_id: string;
  background_image_id: string;
}

export interface MediaItem {
  id: string;
  name: string;
  url: string;
  mime_type: string;
  size_bytes: number;
  category: 'logo' | 'hero' | 'gallery' | 'document' | 'general';
  created_at: string;
}

export interface CivicArticle {
  id: string;
  title: string;
  slug: string;
  content: string;
  category: 'constitution' | 'pvc' | 'youth' | 'women' | 'news';
  featured_image_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface DashboardStatistics {
  registeredSupporters: number;
  candidates: number;
  articles: number;
  events: number;
  educationalInstitutions: number;
  lgas: number;
  wards: number;
  states: number;
}

