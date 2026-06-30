/**
 * Delta State NDC 5/5 Support Initiative - Supabase Integration Bootstrap
 * Prepares the secure bridge to the Machine 02 Supabase Constitutional Data Engine.
 */

import { createClient } from '@supabase/supabase-js';
import { Organization, Profile, State, SenatorialDistrict, LGA, Ward, Office, EducationalInstitution } from '../types';

// Safe checking for Supabase environment credentials without startup crashing
const supabaseUrl = (import.meta as any).env?.VITE_SUPABASE_URL || '';
const supabaseAnonKey = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || '';

// Initialize client with fallback placeholder values to ensure startup safety
export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-anon-key'
);

export const isSupabaseConfigured = (): boolean => {
  return (
    typeof supabaseUrl === 'string' &&
    supabaseUrl.length > 0 &&
    !supabaseUrl.includes('placeholder') &&
    typeof supabaseAnonKey === 'string' &&
    supabaseAnonKey.length > 0 &&
    !supabaseAnonKey.includes('placeholder')
  );
};

/**
 * Clean Service Interfaces matching Foundation Layer certified schemas.
 * Ensures strict TypeScript compliance and contract preservation.
 */
export interface IDatabaseService {
  getOrganizations(): Promise<Organization[]>;
  getProfiles(): Promise<Profile[]>;
  getStates(): Promise<State[]>;
  getSenatorialDistricts(stateId?: string): Promise<SenatorialDistrict[]>;
  getLGAs(stateId?: string): Promise<LGA[]>;
  getWards(lgaId?: string): Promise<Ward[]>;
  getOffices(): Promise<Office[]>;
  getEducationalInstitutions(stateId?: string): Promise<EducationalInstitution[]>;
}

/**
 * Elegant Supabase connection provider.
 * Keeps Machine 01 functional under any connectivity state.
 */
class DatabaseService implements IDatabaseService {
  async getOrganizations(): Promise<Organization[]> {
    if (isSupabaseConfigured()) {
      const { data, error } = await supabase.from('organizations').select('*');
      if (!error && data) return data as Organization[];
    }
    return [];
  }

  async getProfiles(): Promise<Profile[]> {
    if (isSupabaseConfigured()) {
      const { data, error } = await supabase.from('profiles').select('*');
      if (!error && data) return data as Profile[];
    }
    return [];
  }

  async getStates(): Promise<State[]> {
    if (isSupabaseConfigured()) {
      const { data, error } = await supabase.from('states').select('*');
      if (!error && data) return data as State[];
    }
    return [];
  }

  async getSenatorialDistricts(stateId?: string): Promise<SenatorialDistrict[]> {
    if (isSupabaseConfigured()) {
      let query = supabase.from('senatorial_districts').select('*');
      if (stateId) query = query.eq('state_id', stateId);
      const { data, error } = await query;
      if (!error && data) return data as SenatorialDistrict[];
    }
    return [];
  }

  async getLGAs(stateId?: string): Promise<LGA[]> {
    if (isSupabaseConfigured()) {
      let query = supabase.from('lgas').select('*');
      if (stateId) query = query.eq('state_id', stateId);
      const { data, error } = await query;
      if (!error && data) return data as LGA[];
    }
    return [];
  }

  async getWards(lgaId?: string): Promise<Ward[]> {
    if (isSupabaseConfigured()) {
      let query = supabase.from('wards').select('*');
      if (lgaId) query = query.eq('lga_id', lgaId);
      const { data, error } = await query;
      if (!error && data) return data as Ward[];
    }
    return [];
  }

  async getOffices(): Promise<Office[]> {
    if (isSupabaseConfigured()) {
      const { data, error } = await supabase.from('offices').select('*').order('display_order', { ascending: true });
      if (!error && data) return data as Office[];
    }
    return [];
  }

  async getEducationalInstitutions(stateId?: string): Promise<EducationalInstitution[]> {
    if (isSupabaseConfigured()) {
      let query = supabase.from('educational_institutions').select('*');
      if (stateId) query = query.eq('state_id', stateId);
      const { data, error } = await query;
      if (!error && data) return data as EducationalInstitution[];
    }
    return [];
  }
}

export const dbService: IDatabaseService = new DatabaseService();
