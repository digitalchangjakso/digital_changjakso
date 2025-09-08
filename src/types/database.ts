export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            profiles: {
                Row: {
                    id: string
                    email: string
                    name: string
                    phone: string | null
                    age: number | null
                    interests: string[] | null
                    skill_level: 'beginner' | 'intermediate' | 'advanced' | null
                    bio: string | null
                    avatar_url: string | null
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id: string
                    email: string
                    name: string
                    phone?: string | null
                    age?: number | null
                    interests?: string[] | null
                    skill_level?: 'beginner' | 'intermediate' | 'advanced' | null
                    bio?: string | null
                    avatar_url?: string | null
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    email?: string
                    name?: string
                    phone?: string | null
                    age?: number | null
                    interests?: string[] | null
                    skill_level?: 'beginner' | 'intermediate' | 'advanced' | null
                    bio?: string | null
                    avatar_url?: string | null
                    created_at?: string
                    updated_at?: string
                }
            }
            courses: {
                Row: {
                    id: string
                    title: string
                    description: string
                    category: '3d_modeling' | 'web_dev' | 'data_analysis' | 'mobile_app' | 'web_design' | 'ai_ml'
                    level: 'beginner' | 'intermediate' | 'advanced'
                    duration_weeks: number
                    max_participants: number
                    current_participants: number
                    instructor_id: string | null
                    start_date: string | null
                    end_date: string | null
                    status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled'
                    price: number
                    image_url: string | null
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id?: string
                    title: string
                    description: string
                    category: '3d_modeling' | 'web_dev' | 'data_analysis' | 'mobile_app' | 'web_design' | 'ai_ml'
                    level: 'beginner' | 'intermediate' | 'advanced'
                    duration_weeks: number
                    max_participants?: number
                    current_participants?: number
                    instructor_id?: string | null
                    start_date?: string | null
                    end_date?: string | null
                    status?: 'upcoming' | 'ongoing' | 'completed' | 'cancelled'
                    price?: number
                    image_url?: string | null
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    title?: string
                    description?: string
                    category?: '3d_modeling' | 'web_dev' | 'data_analysis' | 'mobile_app' | 'web_design' | 'ai_ml'
                    level?: 'beginner' | 'intermediate' | 'advanced'
                    duration_weeks?: number
                    max_participants?: number
                    current_participants?: number
                    instructor_id?: string | null
                    start_date?: string | null
                    end_date?: string | null
                    status?: 'upcoming' | 'ongoing' | 'completed' | 'cancelled'
                    price?: number
                    image_url?: string | null
                    created_at?: string
                    updated_at?: string
                }
            }
            projects: {
                Row: {
                    id: string
                    title: string
                    description: string
                    category: 'web_dev' | 'mobile_app' | 'data_analysis' | 'vr_ar' | '3d_modeling' | 'ai_ml'
                    status: 'planning' | 'in_progress' | 'completed' | 'on_hold'
                    start_date: string | null
                    end_date: string | null
                    max_participants: number
                    current_participants: number
                    leader_id: string | null
                    technologies: string[] | null
                    github_url: string | null
                    demo_url: string | null
                    image_url: string | null
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id?: string
                    title: string
                    description: string
                    category: 'web_dev' | 'mobile_app' | 'data_analysis' | 'vr_ar' | '3d_modeling' | 'ai_ml'
                    status?: 'planning' | 'in_progress' | 'completed' | 'on_hold'
                    start_date?: string | null
                    end_date?: string | null
                    max_participants?: number
                    current_participants?: number
                    leader_id?: string | null
                    technologies?: string[] | null
                    github_url?: string | null
                    demo_url?: string | null
                    image_url?: string | null
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    title?: string
                    description?: string
                    category?: 'web_dev' | 'mobile_app' | 'data_analysis' | 'vr_ar' | '3d_modeling' | 'ai_ml'
                    status?: 'planning' | 'in_progress' | 'completed' | 'on_hold'
                    start_date?: string | null
                    end_date?: string | null
                    max_participants?: number
                    current_participants?: number
                    leader_id?: string | null
                    technologies?: string[] | null
                    github_url?: string | null
                    demo_url?: string | null
                    image_url?: string | null
                    created_at?: string
                    updated_at?: string
                }
            }
            posts: {
                Row: {
                    id: string
                    title: string
                    content: string
                    author_id: string
                    category: 'general' | 'project' | 'course' | 'festival' | 'announcement'
                    tags: string[] | null
                    is_pinned: boolean
                    view_count: number
                    created_at: string
                    updated_at: string
                }
                Insert: {
                    id?: string
                    title: string
                    content: string
                    author_id: string
                    category?: 'general' | 'project' | 'course' | 'festival' | 'announcement'
                    tags?: string[] | null
                    is_pinned?: boolean
                    view_count?: number
                    created_at?: string
                    updated_at?: string
                }
                Update: {
                    id?: string
                    title?: string
                    content?: string
                    author_id?: string
                    category?: 'general' | 'project' | 'course' | 'festival' | 'announcement'
                    tags?: string[] | null
                    is_pinned?: boolean
                    view_count?: number
                    created_at?: string
                    updated_at?: string
                }
            }
            festival_registrations: {
                Row: {
                    id: string
                    user_id: string | null
                    name: string
                    email: string
                    phone: string | null
                    age: number | null
                    preferred_activities: string[] | null
                    registration_date: string
                    status: 'pending' | 'confirmed' | 'cancelled'
                    notes: string | null
                }
                Insert: {
                    id?: string
                    user_id?: string | null
                    name: string
                    email: string
                    phone?: string | null
                    age?: number | null
                    preferred_activities?: string[] | null
                    registration_date?: string
                    status?: 'pending' | 'confirmed' | 'cancelled'
                    notes?: string | null
                }
                Update: {
                    id?: string
                    user_id?: string | null
                    name?: string
                    email?: string
                    phone?: string | null
                    age?: number | null
                    preferred_activities?: string[] | null
                    registration_date?: string
                    status?: 'pending' | 'confirmed' | 'cancelled'
                    notes?: string | null
                }
            }
        }
        Views: {
            [_ in never]: never
        }
        Functions: {
            [_ in never]: never
        }
        Enums: {
            [_ in never]: never
        }
        CompositeTypes: {
            [_ in never]: never
        }
    }
}
