import { NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export interface EnterpriseProject {
  id: string;
  title: string;
  slug: string;
  description: string;
  category: string;
  status: string;
  technologies: string[];
  features?: string[];
  isFeatured?: boolean;
}

export async function GET(request: Request) {
  const cookieStore = await cookies();

  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      return NextResponse.json({ projects: [] });
    }

    const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll() {},
      },
    });

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    let projects: EnterpriseProject[] = [];

    try {
      const { data, error } = await supabase
        .from('projects')
        .select('id, title, slug, description, category, status, technologies, features, is_featured')
        .eq('is_published', true)
        .order('display_order', { ascending: true });

      if (!error && data && data.length > 0) {
        projects = data.map((p) => ({
          id: p.id,
          title: p.title,
          slug: p.slug,
          description: p.description,
          category: p.category,
          status: p.status,
          technologies: Array.isArray(p.technologies) ? p.technologies : [],
          features: Array.isArray(p.features) ? p.features : [],
          isFeatured: Boolean(p.is_featured),
        }));
      }
    } catch (e) {
      console.warn('Error fetching projects from DB:', e);
    }

    // Default BharatSetu AI fallback if DB is empty
    if (projects.length === 0) {
      projects = [
        {
          id: 'bharatsetu-ai',
          title: 'BharatSetu AI',
          slug: 'bharatsetu-ai',
          description:
            'An AI-powered digital initiative focused on intelligent citizen services, digital accessibility, and technology-driven governance solutions.',
          category: 'Artificial Intelligence',
          status: 'development',
          technologies: ['Python', 'AI/ML', 'React', 'Node.js', 'PostgreSQL'],
          features: [
            'AI-powered citizen services',
            'Digital accessibility features',
            'Intelligent query resolution',
            'Multi-language support',
            'Data-driven governance insights',
          ],
          isFeatured: true,
        },
      ];
    }

    return NextResponse.json({ projects });
  } catch (error) {
    console.error('Error fetching user projects:', error);
    return NextResponse.json({ projects: [] });
  }
}
