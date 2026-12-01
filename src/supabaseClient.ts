import {createClient, type SupabaseClient} from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

const noopQuery = {
  select: () => noopQuery,
  eq: () => noopQuery,
  maybeSingle: async () => ({data: null, error: null}),
  upsert: async () => ({data: null, error: {message: 'Supabase not configured'}}),
  delete: () => ({
    eq: async () => ({data: null, error: {message: 'Supabase not configured'}}),
  }),
};

const mockSupabase = {
  auth: {
    getSession: async () => ({data: {session: null}, error: null}),
    onAuthStateChange: () => ({
      data: {subscription: {unsubscribe: () => {}}},
    }),
    signInWithPassword: async () => ({
      data: {session: null, user: null},
      error: {message: 'Supabase is not configured.'},
    }),
    signOut: async () => ({error: null}),
  },
  from: () => noopQuery,
} as unknown as SupabaseClient;

export const supabase: SupabaseClient = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : mockSupabase;

