import { supabase } from '../config/supabase';

export type ProjectStatus = 'completed' | 'ongoing';

export type Project = {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  full_description: string | null;
  status: ProjectStatus;
  location: string | null;
  cover_image: string | null;
  tags: string[];
  featured: boolean;
  created_at: string;
};

export async function getWebsiteProjects() {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data as Project[];
}

export async function getProjectsByStatus(status: ProjectStatus) {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('status', status)
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data as Project[];
}
