import { createClient } from '@supabase/supabase-js'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

// Browser client (for client components)
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Admin client with service role (for server-side operations)
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
})

// Server client (for server components and route handlers)
export async function createServerSupabaseClient() {
  const cookieStore = await cookies()
  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll()
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          )
        } catch {
          // Read-only in Server Components
        }
      },
    },
  })
}

// Database type definitions
export type Database = {
  public: {
    Tables: {
      pages: {
        Row: {
          id: string
          title: string
          slug: string
          category: string
          layout_type: string
          content_json: PageContentJson
          meta_title: string
          meta_description: string
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['pages']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['pages']['Insert']>
      }
      blogs: {
        Row: {
          id: string
          title: string
          slug: string
          content_json: unknown
          category: string
          featured_image: string
          excerpt: string
          author: string
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['blogs']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['blogs']['Insert']>
      }
      contacts: {
        Row: {
          id: string
          name: string
          email: string
          phone: string
          message: string
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['contacts']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['contacts']['Insert']>
      }
    }
  }
}

export type PageContentJson = {
  meta: {
    title: string
    description: string
  }
  layoutType: 'story' | 'grid' | 'split' | 'dark-ai' | 'case-study' | 'minimal'
  sections: PageSection[]
}

export type PageSection = {
  type: 'hero' | 'two-column' | 'stats' | 'features-grid' | 'faq' | 'cta' | 'testimonials' | 'case-study-strip'
  data: Record<string, unknown>
}
